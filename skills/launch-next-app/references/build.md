# From idea to tested app

## 1. Define the first release

Write the core loop as a sentence. Decide whether data lives on one device or follows an account, which external data is essential and how the app behaves offline. Put enhancements such as third-party imports on a dated roadmap or in a later release. Check provider access, costs, attribution, geographic coverage and commercial terms before committing to a feature.

If the app generator requires an empty directory, run the [scaffold step](#2-build-the-app) before initializing OpenSpec.

For [OpenSpec](https://github.com/Fission-AI/OpenSpec) projects, inspect the installed CLI and skill set. The CLI version and skill metadata can differ. Check how the CLI was installed before upgrading. Run `openspec version --check` when available. For the standalone CLI, `openspec install` installs the latest release. For a package-manager installation, use the same manager to update it. Preview changes with `openspec update --dry-run` and run `openspec update` to refresh generated instructions when requested. Preserve edited global skills.

```sh
openspec --version
openspec init --tools codex --scope project  # New project with project-scoped skills only
openspec list --json
```

Use the installed router (`$openspec`) or follow the same sequence manually. Explore tradeoffs, propose a change, review its proposal, scenarios, design and tasks, then implement. Validate with `openspec validate <change-name> --strict`. Attach evidence to completed tasks. Archive when the change is accepted.

Example scenario — Save an item on a phone. Reload on a laptop using the same account and confirm its order survives. Open a second account and confirm the item is inaccessible.

## 2. Build the app

For a new npm project, clone the intended remote first. Use the repo’s package manager for existing projects. In an empty app checkout, `npx create-next-app@latest . --ts --app --src-dir --use-npm` starts the [scaffold](https://nextjs.org/docs/app/api-reference/cli/create-next-app). Review the prompts for the desired compiler and lint settings before adding tooling. When converting an app, preserve its public routes, callbacks and fixtures, and compare behavior before retiring old entry points.

| Area | Starting configuration | Verify |
| --- | --- | --- |
| Runtime | Node 26 in `.nvmrc`, `engines.node` set to `26.x`, matching local, CI and [Vercel](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) settings | Check `node --version`, lockfile and deployment logs. Keep existing supported pins unless upgrading. |
| Next.js | App Router, TypeScript, `src/app` for routes, `components` and `hooks` for interactions, `lib` for pure logic and `server` for privileged work | Read installed Next.js docs. Mark secret-bearing modules server-only. Limit client boundaries to interactive code. |
| React | Install `babel-plugin-react-compiler`, enable [reactCompiler](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler) and keep [Strict Mode](https://react.dev/reference/react/StrictMode) | Compiler memoization leaves effect cleanup to the app. Cancel obsolete requests or ignore stale completions. Exercise mount, cleanup and remount. |
| TypeScript | Use [native TypeScript](https://nodejs.org/api/typescript.html) for scripts, tests and supported config files. Use erasable syntax, explicit relative `.ts` imports and type-only imports. Let Next compile JSX. | Run `next typegen` where available and `tsc --noEmit` separately. Node execution alone skips type checking. |
| UI | Cover system, light and dark themes, compact and comfortable density when useful, mobile and keyboard input, focus, contrast and favicon | Check first paint, loading, empty, error and signed-out states. Restore preferences without a theme or sign-in flash. |

### Formatting and commit checks

For a fresh setup, install `oxlint oxfmt @oxlint/plugins husky lint-staged` as dev dependencies. Have the package's prepare script run Husky. Use `npx --no-install lint-staged` in `.husky/pre-commit`. Merge with existing hooks. Copy [lint-staged.config.ts](../assets/lint-staged.config.ts) into the app root and exclude generated output in each tool.

For blank lines around declarations, copy [spacing.ts](../assets/spacing.ts) to `tooling/spacing.ts` and merge this into `.oxlintrc.json`. The rule handles the import boundary, functions, types, classes and exports. Oxfmt preserves these breaks.

```json
{
  "jsPlugins": ["./tooling/spacing.ts"],
  "rules": {
    "spacing/declarations": "error",
    "react/rules-of-hooks": "error",
    "react/exhaustive-deps": "warn"
  }
}
```

Enable the React plugin alongside existing plugins. Merge the following entries into `package.json` under `scripts` when using this toolchain.

```json
{
  "lint": "oxlint --deny-warnings",
  "format": "oxlint -A all -D spacing/declarations --fix && oxfmt --write",
  "format:check": "oxlint -A all -D spacing/declarations && oxfmt --check",
  "typecheck": "next typegen && tsc --noEmit",
  "test": "node --test tests/*.test.ts",
  "check": "npm run lint && npm run format:check && npm run typecheck && npm test"
}
```

Test a deliberately unspaced fixture in a disposable checkout. Confirm the hook rejects it, formatting fixes it and a second pass produces no diff. Run the same checks in CI.

### Optional Effect services

When adopting Effect, read the installed `node_modules/effect/AGENTS.md` if present. Match APIs to that version. Keep Zod schemas at input and storage boundaries and derive service types from them.

```ts
import { Effect as Ef } from "effect";
import { z } from "zod";

const item = z.object({ id: z.string(), title: z.string() });

type Item = z.output<typeof item>;

type Catalog = {
  readonly get: (id: string) => Ef.Effect<Item, "Unavailable" | "InvalidItem">;
};
```

Share stateless services per server instance. Create user-scoped database clients per request. Translate typed failures into HTTP responses at the route boundary. Bound concurrency, propagate cancellation and retry only safe transient reads within a deadline. Scope caches by every input affecting the result, including region. Keep private responses out of shared caches.

## 3. Connect data

1. Derive an environment allowlist from the actual configuration reader. Document variable **names** in `.env.example`. If supporting sample mode, enable it deliberately and label it. Reject partial configuration. Production should fail closed.
2. Confirm the Supabase project and migration history before applying versioned SQL. If the direct endpoint has no reachable IPv6 route, obtain the [session pooler](https://supabase.com/docs/guides/database/connecting-to-postgres) connection details from **Connect**. Keep database credentials out of app settings.
3. Verify grants, exposed schemas and [row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security). Test unauthenticated, owner and second-user reads, writes and attempted ownership changes using ordinary user roles. Test local migrations with a disposable database before an approved remote change.
4. Verify the session server-side. For shared state, use conditional writes and surface conflicts without losing drafts. Test two stale sessions, reload, sign-out, account switching and recovery from provider failures.
5. For a catalog such as TMDB, keep its read token on the server. Test missing artwork, empty results, regional availability, attribution and provider outages using fixtures. Record authorized live checks separately.

Continue to [publishing and deployment](release.md).
