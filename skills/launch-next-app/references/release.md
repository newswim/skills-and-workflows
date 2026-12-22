# From clean checkout to production

## 4. Publish the revision

Check ownership, visibility, the default branch, branch protection and remote history. If the remote exists, clone it first, even when empty. For an existing checkout inspect it before creating a remote or changing the branch.

```sh
git status --short --branch
git rev-parse --show-object-format
git ls-remote --symref origin HEAD
git diff --cached --stat
git diff --cached --check
```

- Inspect the staged diff and **all outgoing commits** locally. Check ignore rules for environment files, build output and provider metadata. Use a redacting scanner where available. Never paste credential-bearing diffs or remote URLs into a report. If a secret escaped, revoke or rotate it with the owner.
- Exercise a clean install, lint, formatting, type checking, unit and database tests, production build and browser checks. Use declared scripts. For the [npm example](build.md), run `npm ci`, `npm run check`, `npm run build` and the project’s browser suite. Install the matching Playwright browser if needed.
- Run connected tests with fixtures first. Include signed-out rejection, two accounts, offline behavior and phone and desktop views. Keep fixture results distinct from live service checks.
- Publish only the intended files and approved branch. After the push, compare `git rev-parse HEAD` with the hash from `git ls-remote origin refs/heads/main` (substitute the target branch). For PRs, identify the merged revision before verifying production.

### If Git rejects the object format

A new remote and an independently initialized checkout can use different object formats. Compare `git rev-parse --show-object-format` in both the local checkout and a fresh remote clone. If history exists on both sides, stop and plan reconciliation. Avoid a force push.

For an empty remote, preserve the original repository including Git metadata and uncommitted work. When history must be converted, confirm the commit ID changes first. Work in a separate clone using the remote format. Verify commit order, parent relationships, paths, file modes and file bytes at every revision. Check tags, signed commits, LFS and submodules individually if present. Retain the backup until the owner accepts the result.

## 5. Deploy on Vercel

1. Match the team, project, root directory, Next.js preset, production branch and Node major. Check `vercel --version` and `vercel whoami` if using the [CLI](https://vercel.com/docs/cli). When asked to update a global npm installation, use `npm install --global vercel@latest` under the intended Node version. A connector and the CLI can have different sessions.
2. Inspect the [GitHub connection](https://vercel.com/docs/git/vercel-for-github). If the installation restricts access, add only the intended repo with permission. Preserve existing selections. Leave identity verification to the account owner. Check the linked repo independently of a commit label in a deployment.
3. Configure [environment variables](https://vercel.com/docs/environment-variables/sensitive-environment-variables) for the approved targets. Use secure input or stdin and verify names and scopes without printing values. Deploy again after changing build-time values.

| Destination | Examples | Guardrail |
| --- | --- | --- |
| Browser configuration | Supabase URL and publishable key | Use RLS and a verified user session. Expose only the fields the app consumes. |
| Vercel server runtime | An upstream API read token | Use secret storage. Isolate previews, especially for forked contributions. |
| Migration environment | Database credentials | Supply only to authorized migration tooling. |
| Supabase custom SMTP | Domain-scoped Resend key | Transfer directly into the password field. |

4. Deploy the intended revision. If linking is blocked and a direct deployment is authorized, use a verified clean checkout and record the SHA and deployment ID. Keep continuous deployment marked pending until a push actually triggers it.
5. Verify the production alias, build and function runtime, public page, static assets, expected connected mode, and a signed-out request to a private route. Confirm sensitive settings are absent from client bundles and HTML. A successful HTTP status alone can hide a sample-data fallback or parking page.
6. Save the last working deployment before switching traffic. If a release fails, restore the known-good deployment within authorization and verify it. Reconcile migrations separately before reverting code that expects a different schema.

Continue to [domain routing](domains.md) and [sender verification](email.md).
