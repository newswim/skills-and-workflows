# Skills and workflows

Playbooks for people and coding agents. Each folder under [skills](skills) holds one complete workflow. Open its checklist to follow along, or give the same file to an agent with the project and scope.

## Catalog

| Workflow | Use it for | Shortcuts |
| --- | --- | --- |
| [Launch a Next.js app](skills/launch-next-app/SKILL.md) | Take an idea through a tested release on GitHub and Vercel with Supabase Auth, DNS and Resend. Resume at any stage. | [Diagram](skills/launch-next-app/SKILL.md#what-can-run-together) · [Launch record](skills/launch-next-app/assets/launch-record.md) · [DNS diagnostics](skills/launch-next-app/references/domains.md) · [Email flow](skills/launch-next-app/references/email.md) |

## Run a workflow

**By hand** — Open the checklist. Copy the launch record into a private workspace and fill in decisions, evidence and remaining work as you go. Keep real credentials and login links out of the record.

**With an agent** — Give it the path to `SKILL.md` and your target repo. Paths inside the skill are relative to its folder. Run project commands in the target repo. For a read-only review, try this prompt.

> Read ~/code/newswim/skills-and-workflows/skills/launch-next-app/SKILL.md. Assess ~/code/my-app for launch. Check existing resources, give me the first failing step and leave everything unchanged.

If your agent supports installed skills, copy the **whole folder** into its skills directory. Run this from the checkout to install a new copy for Codex.

```sh
skills_dir="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$skills_dir"
if [ ! -e "$skills_dir/launch-next-app" ] && [ ! -L "$skills_dir/launch-next-app" ]; then
  cp -R skills/launch-next-app "$skills_dir/"
else
  echo "Already present. Compare the two folders before updating."
fi
```

Then try `$launch-next-app` with a goal such as “Verify only DNS and HTTPS for example.com.” A copied skill is a snapshot. Pull updates here and review the diff before replacing a local copy.

## Add a workflow

1. Create `skills/<verb-noun>/SKILL.md`. Use a lowercase, hyphenated name and start with YAML frontmatter. Match the folder name exactly.
2. Explain inputs, scope, ordered tasks, completion criteria and the result to return. Include an example someone can try. Give optional steps a clear trigger.
3. Keep supporting files beside the skill. Use `references/` for a rubric or detailed procedure, `assets/` for a blank report or template, `scripts/` for tested helpers and `agents/` for optional UI metadata.
4. Link the entry in the catalog. Check paths from a clean copy, render any Mermaid diagrams and walk through an example. Use fictional data and review the staged diff for private material before publishing.

A UX review could start with this frontmatter.

```yaml
---
name: review-ux
description: Review a screen or user journey against a UX rubric and return prioritized findings with evidence.
---
```

Keep the scoring rubric in one place and link it from the checklist. That lets both people and agents apply the same criteria.
