# 6. Route the domain

Pick the canonical HTTPS origin. These examples use `example.com` with a permanent redirect from `www.example.com`. Reverse the roles if the project uses www as canonical.

## Before a cutover

1. Identify the registrar, authoritative DNS provider, existing delegation, TTLs and rollback owner. Save a private record of existing web hosts, subdomains, mail routes, verification TXT records, SPF, DKIM, DMARC, CAA and DNSSEC settings. Public lookups alone cannot enumerate the zone.
2. [Attach both hosts](https://vercel.com/docs/domains/working-with-domains/add-a-domain) to the correct Vercel production project. Configure the alternate host as a **308** redirect to the canonical host. Use one redirect owner. A CNAME alone does not issue an HTTP redirect.
3. Choose one DNS path. Keep existing services unless the owner explicitly approved retiring them.

| Path | Action |
| --- | --- |
| Keep external DNS | Leave delegation in place. Apply the exact verification and routing records Vercel displays at the existing DNS provider. Resolve conflicting records at the affected hosts only. |
| Move DNS to Vercel | Enable the [Vercel DNS zone](https://vercel.com/docs/domains/working-with-nameservers) and confirm it accepts records. Stage required records including [sender verification](email.md#7-verify-the-sender). Check for a parent DS and arrange DNSSEC continuity before moving a signed zone. At Namecheap use **Domain → Nameservers → Custom DNS** with the assigned nameservers. Registration stays at Namecheap. |

Check the new zone before switching delegation. Keep the old zone available during propagation. If essential services fail at the new authority, repair missing records or coordinate rollback using the recorded delegation and DNSSEC state. A stale answer from one resolver alone is insufficient reason to change delegation again.

## Separate DNS, TLS and application behavior

From the skill directory, run the [read-only Node 26 check](../scripts/check-domain.ts) with a hostname and a distinctive string from the server-rendered homepage. It makes unauthenticated GET requests to the apex and a probe path on www. Use only hosts in scope.

```sh
node scripts/check-domain.ts example.com '<title>Example</title>'
# Optional third argument from this project's Vercel domain settings
node scripts/check-domain.ts example.com '<title>Example</title>' "${VERIFIED_EDGE_IP:?Set the verified address first}"
```

The optional address tests the same two hosts directly, retaining the original hostnames for TLS verification. Use it only when the address serves both. The check expects HTTP 200 with the marker in the first 512 KiB and a 308 preserving path and query. Exit codes are 0 for all checks passed, 1 for a failed check (including local failures) and 2 for invalid arguments. No machine settings change.

For propagation evidence, compare TTLs and responses. Use public DNS services only for public names. Substitute the actual domain and assigned authoritative server.

```sh
domain=example.com
dig +noall +answer "$domain" NS
dig +noall +answer "$domain" DS
dig +noall +answer "$domain" A
dig +noall +answer "$domain" AAAA
dig +noall +answer "www.$domain" A
dig +noall +answer @1.1.1.1 "$domain" A
dig +noall +answer @8.8.8.8 "$domain" A
dig +norecurse @"${AUTHORITATIVE_NS:?Set the assigned nameserver first}" "$domain" A
curl -sSIL --max-redirs 4 --max-time 15 "http://www.$domain/"
```

For the direct authority query, check the `aa` flag. A tunnel can intercept DNS queries. Cross-check the provider dashboard and independent resolvers. Different edge addresses can serve the same app.

| Observation | Next step |
| --- | --- |
| Direct HTTPS passes, ordinary lookup shows a parking page | Compare active resolver and authoritative records. Record observed TTL and time, then recheck after expiry. Keep the working deployment URL available. |
| An authoritative answer is wrong | Check the selected zone, exact host labels, delegation and DNSSEC. Repair only the affected record or delegation. |
| Only www fails TLS | Check the project attachment, verification, CAA and certificate issuance for www. The TLS handshake precedes the redirect. |
| The redirect loops or drops a query | Inspect forwarding at the registrar, platform and application. Keep one canonical rule. |
| HTTPS returns 200 with unexpected content | Check the marker, domain assignment, production alias and environment mode. Open the page and verify the real interaction. |

On macOS, compare `scutil --dns` and `dscacheutil -q host -a name example.com` with the upstream result. A [local flush](https://vercel.com/docs/domains/troubleshooting) cannot repair stale upstream records. Treat TTL as a recheck time. Avoid changing VPN, resolver or hosts settings without explicit approval.

Once the intended origin serves the working application, finish [authentication redirects](email.md#8-enable-email-sign-in).
