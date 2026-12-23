// Read the report directly. The rubric table owns the weights.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

function rows(markdown: string, pattern = /^[KUV]\d+$/) {
  const result = new Map<string, string[]>();
  for (const line of markdown.split(/\r?\n/)) {
    const cells = line
      .trim()
      .replace(/^\||\|$/g, "")
      .split(/(?<!\\)\|/)
      .map((cell) => cell.trim());
    const [id, ...values] = cells;
    if (!pattern.test(id)) continue;
    if (result.has(id)) throw new Error("Duplicate row " + id);
    result.set(id, values);
  }
  return result;
}

const rubric = rows(readFileSync(new URL("../references/rubric.md", import.meta.url), "utf8"));
const checks = ["K1", "K2", "K3"];
const methods = ["human-unprompted", "human-assisted", "scripted", "inspection"];
const missing = (text?: string) => !text || ["—", "-", "–"].includes(text);

export function score(markdown: string) {
  const report = rows(markdown);
  // The template declares the edition. Older reports sometimes cite it only in prose.
  const edition = markdown.match(/^- Rubric — UX and visual design (\d+\.\d+)\b/im)?.[1];
  const legacy = edition
    ? edition === "2.1"
    : /\brubric 2\.1\b/i.test(markdown) && !/\brubric 2\.2\b/i.test(markdown);
  const controls = rows(markdown, /^C[1-9]\d*$/);

  function hasControlEvidence(evidence: string) {
    const ids = evidence.match(/\bC[1-9]\d*\b/g);
    return ids?.every((id) => {
      const cells = controls.get(id);
      return cells?.length === 4 && !cells.some(missing);
    });
  }

  const gaps: string[] = [];
  const blocked: string[] = [];
  for (const id of report.keys()) {
    if (!rubric.has(id)) throw new Error("Unknown row " + id);
  }

  for (const id of checks) {
    const row = report.get(id);
    if (row && row.length !== 3) throw new Error(id + " needs four columns");
    const status = row?.[1]?.toLowerCase();
    if (!status || missing(status) || status === "unchecked") {
      gaps.push(id);
      continue;
    }
    if (!["pass", "fail"].includes(status)) throw new Error(id + " has an invalid status");
    if (status === "fail") blocked.push(id);
    if (missing(row?.[2])) gaps.push(id);
  }

  function subtotal(prefix: string, expected: number) {
    let weight = 0;
    let points = 0;
    for (const [id, [rawWeight]] of rubric) {
      if (!id.startsWith(prefix)) continue;
      const w = Number(rawWeight);
      weight += w;
      const row = report.get(id);
      if (row && row.length !== 5) throw new Error(id + " needs six columns");
      const [, rating, method, evidence, harder] = row ?? [];
      if (missing(rating)) {
        gaps.push(id);
        continue;
      }
      if (!/^[0-4]$/.test(rating)) throw new Error(id + " must be an integer from 0 to 4");
      if (
        !methods.includes(method) ||
        missing(evidence) ||
        (!legacy && (id === "V6" || id === "V8") && !hasControlEvidence(evidence)) ||
        (rating === "4" &&
          (missing(harder) || (["U1", "U3"].includes(id) && method !== "human-unprompted")))
      ) {
        gaps.push(id);
        continue;
      }
      points += (w * Number(rating)) / 4;
    }
    if (weight !== expected) throw new Error("Review the " + prefix + " rubric weights");
    return gaps.some((id) => id.startsWith(prefix)) ? null : points;
  }

  const ux = subtotal("U", 70);
  const visual = subtotal("V", 30);
  const total = ux === null || visual === null || gaps.length > 0 ? null : ux + visual;
  function verdict() {
    if (blocked.length) return "Blocked";
    if (total === null) return "Partial";
    if (total >= 90) return "A";
    if (total >= 75) return "B";
    if (total >= 60) return "C";
    if (total >= 40) return "D";
    return "F";
  }

  return { ux, visual, total, result: verdict(), blocked, gaps };
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node scripts/score.ts report.md");
    console.log(JSON.stringify(score(readFileSync(process.argv[2], "utf8")), null, 2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Could not score report");
    process.exitCode = 1;
  }
}
