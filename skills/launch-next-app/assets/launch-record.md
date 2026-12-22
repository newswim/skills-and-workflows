# Launch record

Copy this into a private workspace. Record outcomes and sanitized references only. Omit credentials, addresses of test recipients, tokens, login links and raw logs.

| Target | Decision |
| --- | --- |
| Project, date and time zone | |
| Goal, requested stages and exclusions | |
| First journey and acceptance criteria | |
| Repo, visibility, branch and revision | |
| Runtime, package manager and CI | |
| Deployment project, release ID and working URL | |
| Data project and migration version | |
| Registrar, DNS provider, canonical and alternate hosts | |
| Approved local and production callbacks | |
| Sending domain and public sender name | |
| Authorized changes and test count | |
| Last working deployment and rollback owner | |

Use **live**, **simulated**, **pending**, **failed** or **skipped**. For each live check include when and where it was observed. For skipped checks give the reason.

| Stage | Check | State | Evidence or next action |
| --- | --- | --- | --- |
| 1 | Scope, scenarios and roadmap | | |
| 2 | Build, hook, UI and browser checks | | |
| 3 | Migration, owner isolation and conflict handling | | |
| 4 | Published revision matches local | | |
| 5 | Production identity, connected mode and private route | | |
| 5 | Push triggered a deployment | | |
| 6 | Authoritative delegation and retained services | | |
| 6 | Normal DNS, HTTPS and app content | | |
| 6 | Direct HTTPS and www redirect | | |
| 7 | Domain verified and mail routing preserved | | |
| 8 | SMTP, callbacks and both saved templates | | |
| 8 | New account email contents and delivery | | |
| 8 | Returning user email contents and delivery | | |
| 8 | Code sign-in | | |
| 8 | Link sign-in | | |
| 8 | Session restore, cross-device sync and sign-out | | |

## 9. Handoff

- Working URL and deployed revision —
- What a user can do now —
- What remains unverified or blocked —
- Next check, owner, earliest retry time and time zone —
- Rollback trigger and recovery steps —
