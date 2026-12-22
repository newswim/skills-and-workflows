---
name: launch-next-app
description: Launch or resume a Next.js app on Vercel from GitHub with Supabase Auth, custom DNS and Resend SMTP. Use for release readiness, first deploys, domain cutovers, code-and-link email setup or troubleshooting this stack.
---

# Launch a Next.js app

Start with a product goal or an existing checkout. Finish with a verified release and a short [launch record](assets/launch-record.md) that another person or agent can resume.

**Choose the scope.** For an audit, inspect and report. For a launch, complete the requested stages. For a repair, jump to the relevant row and check its prerequisites. Read the target repo’s instructions, inspect the working tree and match existing provider resources before creating anything. Keep unrelated changes intact.

**Identify the target.** Collect the repo and branch, Vercel team and project, Supabase project, production and local origins, DNS operator, registrar, sending domain and sender as needed. Ask only for missing choices that affect the work. Use existing secret stores or local file paths. Keep secrets, email codes and sign-in URLs out of reports.

## Launch checklist

| Done | Stage | Exit check |
| :--: | --- | --- |
| ☐ | **1** [Define the first release](references/build.md#1-define-the-first-release) | One user journey, acceptance scenarios and deferred work are recorded. |
| ☐ | **2** [Build the app](references/build.md#2-build-the-app) | The chosen runtime, TypeScript, React, formatting and staged checks work from a clean install. |
| ☐ | **3** [Connect data](references/build.md#3-connect-data) | The migration is accounted for. Two users cannot read or modify each other’s data. |
| ☐ | **4** [Publish the revision](references/release.md#4-publish-the-revision) | Checks pass, secrets stay local and the remote branch matches the intended commit. |
| ☐ | **5** [Deploy on Vercel](references/release.md#5-deploy-on-vercel) | The intended revision serves the real app. Record Git integration separately. |
| ☐ | **6** [Route the domain](references/domains.md) | HTTPS loads the app. The alternate host returns the intended permanent redirect. |
| ☐ | **7** [Verify the sender](references/email.md#7-verify-the-sender) | Resend verifies the sending domain. Existing mail still works. |
| ☐ | **8** [Enable email sign-in](references/email.md#8-enable-email-sign-in) | Both templates and redirects are saved. Record which delivery and sign-in paths actually passed. |
| ☐ | **9** [Hand off](assets/launch-record.md) | Report live, simulated, pending and skipped checks separately, with the next action and owner. |

## What can run together

```mermaid
flowchart TD
    scope["1 · Define the release"] --> app["2 · Build and test"]
    app --> data["3 · Verify data isolation"]
    data --> git["4 · Publish the revision"]
    git --> deploy["5 · Verify Vercel deployment"]
    scope --> zone["Inventory DNS and mail"]
    deploy --> web["6 · Verify HTTPS and redirect"]
    zone --> web
    zone --> sender["7 · Verify Resend records"]
    sender --> smtp["Configure SMTP and templates"]
    web --> urls["Set production callbacks"]
    smtp --> auth["8 · Test sign-in"]
    urls --> auth
    auth --> record["9 · Record results and gaps"]
```

Stage DNS records wherever the zone will be authoritative. On a nameserver move, verify the new zone before switching. While caches expire, test on an approved working deployment origin and leave custom-domain sign-in pending.

## Execution rules

- Use the project’s stack and current provider guidance. The defaults in these guides suit a fresh app. Skip pieces outside the requested scope.
- Reuse the user’s authorizations for this project. Check before an unapproved public push, production deployment, database mutation, access grant, DNS cutover, new credential or real email. A prior project’s choices confer no access here.
- If a check fails, preserve the working path and isolate the cause before retrying. Finish independent checks. Record blockers and the exact next verification instead of creating duplicate resources.
- Keep project state in a private copy of the launch record. Leave this reusable checklist unchanged.

**Example** — “Production works on Vercel but the custom domain shows a parking page.” Start at [stage 6](references/domains.md). Compare normal and direct HTTPS results before editing records. Report which resolver returned the old address and when to recheck it.
