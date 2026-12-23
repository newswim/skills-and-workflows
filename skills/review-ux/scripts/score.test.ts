import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { score } from "./score.ts";

const template = readFileSync(new URL("../assets/report.md", import.meta.url), "utf8");
const control =
  "| C1 | Filter at 320px | 12px insets, 8px gap, centered | Longest fits | Open filter |";
const fixture = (rating: number) =>
  template
    .replace("| C1 | — | — | — | — |", control)
    .replaceAll("| unchecked | — |", "| pass | T1 |")
    .replace(/^(\| [UV]\d+ \| [^|]+)\| — \| — \| — \| — \|$/gm, (_, label) => {
      const evidence = /^\| V[68] /.test(label) ? "T1 C1" : "T1";
      return label + "| " + rating + " | human-unprompted | " + evidence + " | T2 |";
    });
const allFour = fixture(4);
const allThree = fixture(3);

test("blank report leaves every check and rating open", () => {
  const review = score(template);
  assert.equal(review.gaps.length, 17);
  assert.equal(review.total, null);
  assert.equal(review.result, "Partial");
});

test("sums both sections exactly once and treats zero as evidence", () => {
  assert.deepEqual(score(allFour), {
    ux: 70,
    visual: 30,
    total: 100,
    result: "A",
    blocked: [],
    gaps: [],
  });
  assert.equal(score(allThree).result, "B");
  assert.equal(score(fixture(0)).result, "F");
});

test("grade boundaries use exact points", () => {
  const set = (ratings: Record<string, number>) =>
    score(
      allFour.replace(
        /\| ([UV]\d+) \| ([^|]+)\| 4 \|/g,
        (_, id, label) => "| " + id + " | " + label + "| " + (ratings[id] ?? 4) + " |",
      ),
    );
  for (const [ratings, points, grade] of [
    [{ U1: 2, U4: 2 }, 90, "A"],
    [{ U1: 2, V3: 3, V8: 0 }, 89.75, "B"],
    [{ U1: 0, U4: 0, U6: 0 }, 75, "B"],
    [{ U1: 0, U2: 0, U4: 0, U6: 0 }, 60, "C"],
    [{ U1: 0, U2: 0, U3: 0, U5: 0 }, 40, "D"],
    [{ U1: 0, U2: 0, U3: 0, U5: 0, V8: 3 }, 39.5, "F"],
  ] as const) {
    const review = set(ratings);
    assert.equal(review.total, points);
    assert.equal(review.result, grade);
  }
});

test("critical failures override both complete and incomplete reviews", () => {
  assert.equal(score(allFour.replace("| pass |", "| fail |")).result, "Blocked");
  assert.equal(score(template.replace("unchecked | —", "fail | T2")).result, "Blocked");
  assert.equal(score(allThree.replace("| pass |", "| unchecked |")).result, "Partial");
});

test("a scripted review cannot claim top human-only ratings", () => {
  const review = score(allFour.replaceAll("human-unprompted", "scripted"));
  assert.deepEqual(review.gaps, ["U1", "U3"]);
  assert.equal(review.visual, 30);
  assert.equal(review.ux, null);
  assert.equal(review.total, null);
});

test("missing evidence or a missing harder case prevents grading", () => {
  assert.equal(score(allThree.replace(" | T1 | T2 |", " | — | T2 |")).result, "Partial");
  assert.equal(score(allFour.replace(" | T2 |", " | — |")).result, "Partial");
  assert.equal(score(allFour.replace(" | pass | T1 |", " | pass | — |")).result, "Partial");
});

test("rejects malformed or ambiguous ratings", () => {
  assert.throws(() => score(allFour + "\n| U1 | duplicate |"), /Duplicate/);
  assert.throws(() => score(allThree.replace(" | 3 |", " | 5 |")), /integer/);
  assert.throws(() => score(allThree.replace("| V8 |", "| V9 |")), /Unknown/);
});

test("worked example supports two ratings and one critical check", () => {
  const report = readFileSync(new URL("../references/example.md", import.meta.url), "utf8");
  const review = score(report);
  assert.equal(review.result, "Partial");
  assert.equal(review.gaps.length, 14);
  for (const id of ["K3", "U6", "V7"]) assert.equal(review.gaps.includes(id), false);
});

test("control inspection must be present, complete and cited by both rows", () => {
  for (const report of [
    allThree.replace(control, ""),
    allThree.replace("12px insets, 8px gap, centered", "—"),
    allThree.replaceAll("T1 C1", "T1"),
    allThree.replaceAll("T1 C1", "T1 C1 C2"),
  ]) {
    const review = score(report);
    assert.deepEqual(review.gaps, ["V6", "V8"]);
    assert.equal(review.visual, null);
    assert.equal(review.result, "Partial");
  }
  assert.deepEqual(score(allThree.replace("T1 C1", "T1")).gaps, ["V6"]);
  assert.throws(() => score(allThree + "\n" + control), /Duplicate/);
});

test("recorded defects and explained static surfaces can still be scored", () => {
  assert.equal(score(allThree.replace("Longest fits", "Arrow crowds border")).result, "B");
  const report = allThree.replace(
    control,
    "| C1 | Static print page | No controls in print | Headings align at 200% | Print preview |",
  );
  assert.equal(score(report).result, "B");
});

test("reports explicitly using edition 2.1 retain their scores", () => {
  const report = allThree.replace(control, "").replaceAll("T1 C1", "T1");
  assert.equal(score(report.replace("2.2", "2.1")).result, "B");
  assert.equal(score(report + "\nPrior general rubric 2.1").result, "Partial");
  const unspecified = report.replace(/^- Rubric .+$/m, "");
  assert.equal(score(unspecified).result, "Partial");
  assert.equal(score(unspecified + "\nReviewed with general rubric 2.1").result, "B");
});
