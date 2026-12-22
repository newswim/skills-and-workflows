// Read-only checks for the www -> apex convention. Requires Node 26.
import { lookup } from "node:dns/promises";
import { get } from "node:https";
import { isIP } from "node:net";
import { Buffer } from "node:buffer";

const [domain, marker, address, ...extra] = process.argv.slice(2);
const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
if (
  !domain ||
  domain.length > 249 ||
  !domain.includes(".") ||
  isIP(domain) ||
  !domain.split(".").every((part) => label.test(part)) ||
  !marker?.trim() ||
  (address !== undefined && !isIP(address)) ||
  extra.length
) {
  console.error("Usage: node check-domain.ts example.com '<title>Example</title>' [verified-ip]");
  process.exit(2);
}

const probe = "/launch-check?probe=1";

function check(host: string, ip?: string): Promise<string> {
  const redirect = host !== domain;
  return new Promise((resolve, reject) => {
    const request = get(
      {
        hostname: ip ?? host,
        servername: host,
        headers: { Host: host, "Accept-Encoding": "identity" },
        path: redirect ? probe : "/",
        signal: AbortSignal.timeout(10_000),
        agent: false,
      },
      (response) => {
        const status = response.statusCode;
        const origin = response.socket.remoteAddress;
        const info = host + " via " + origin + " HTTP " + status;
        if (redirect) {
          const matches =
            status === 308 && response.headers.location === "https://" + domain + probe;
          response.destroy();
          if (matches) resolve(info + " preserved path and query");
          else reject(new Error(info + " expected 308 to HTTPS apex with path and query"));
          return;
        }

        const chunks: Buffer[] = [];
        let remaining = 512 * 1024;
        function verify() {
          if (status === 200 && Buffer.concat(chunks).includes(marker))
            resolve(info + " matched app");
          else reject(new Error(info + " expected 200 and app marker in first 512 KiB"));
        }

        response.on("data", (chunk: Buffer) => {
          const part = chunk.subarray(0, remaining);
          chunks.push(part);
          remaining -= part.length;
          if (!remaining) {
            verify();
            response.destroy();
          }
        });
        response.once("end", verify);
        response.once("error", reject);
      },
    );
    request.once("error", reject);
  });
}

const hosts = [domain, "www." + domain];
for (const host of hosts) {
  const ips = await lookup(host, { all: true }).catch(() => []);
  console.log("System DNS", host, ips.map(({ address }) => address).join(", ") || "unavailable");
}

for (const ip of address ? [undefined, address] : [undefined]) {
  console.log(ip ? "Direct HTTPS to " + ip : "Normal HTTPS");
  const results = await Promise.allSettled(hosts.map((host) => check(host, ip)));
  results.forEach((result, i) => {
    if (result.status === "fulfilled") console.log("PASS", result.value);
    else {
      console.error("FAIL", hosts[i], result.reason.code ?? result.reason.message);
      process.exitCode = 1;
    }
  });
}
