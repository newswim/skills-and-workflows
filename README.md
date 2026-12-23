# Skills and workflows

Playbooks for people and coding agents. Each folder under [skills](skills) holds one complete workflow. Open its checklist to follow along, or give the same file to an agent with the project and scope.

## Catalog

| Workflow | Use it for | Shortcuts |
| --- | --- | --- |
| [Launch a Next.js app](skills/launch-next-app/SKILL.md) | Take an idea through a tested release on GitHub and Vercel with Supabase Auth, DNS and Resend. Resume at any stage. | [Diagram](skills/launch-next-app/SKILL.md#what-can-run-together) · [Launch record](skills/launch-next-app/assets/launch-record.md) · [DNS diagnostics](skills/launch-next-app/references/domains.md) · [Email flow](skills/launch-next-app/references/email.md) |
| [Review UX and visual design](skills/review-ux/SKILL.md) | Review a journey, critique a screenshot or compare revisions. Score UX and visual design with evidence. | [Rubric](skills/review-ux/references/rubric.md) · [Scenarios](skills/review-ux/references/scenarios.md) · [Controls](skills/review-ux/references/controls.md) · [Report](skills/review-ux/assets/report.md) |

## Run a workflow

**By hand** — Open the checklist. Copy the launch record or review template into a private workspace and fill in decisions, evidence and remaining work as you go. Keep real credentials and login links out of the record.

**With an agent** — Give it the path to `SKILL.md` and your target repo. Paths inside the skill are relative to its folder. Run project commands in the target repo. For a read-only review, try this prompt.

> Read ~/code/newswim/skills-and-workflows/skills/launch-next-app/SKILL.md. Assess ~/code/my-app for launch. Check existing resources, give me the first failing step and leave everything unchanged.

If your agent supports installed skills, copy the **whole folder** into its skills directory. Run this from the checkout to install a new copy for Codex.

```sh
skills_dir="${CODEX_HOME:-$HOME/.codex}/skills"
skill=review-ux  # or launch-next-app
mkdir -p "$skills_dir"
if [ ! -e "$skills_dir/$skill" ] && [ ! -L "$skills_dir/$skill" ]; then
  cp -R "skills/$skill" "$skills_dir/"
else
  echo "Already present. Compare the two folders before updating."
fi
```

Try `$review-ux` with “Review this signup flow using synthetic data. Report missing evidence.” Or ask `$launch-next-app` to “Verify only DNS and HTTPS for example.com.” A copied skill is a snapshot. Pull updates here and review the diff before replacing a local copy.

## Add a workflow

1. Create `skills/<verb-noun>/SKILL.md`. Use a lowercase, hyphenated name and start with YAML frontmatter. Match the folder name exactly.
2. Explain inputs, scope, ordered tasks, completion criteria and the result to return. Include an example someone can try. Give optional steps a clear trigger.
3. Keep supporting files beside the skill. Use `references/` for a rubric or detailed procedure, `assets/` for a blank report or template, `scripts/` for tested helpers and `agents/` for optional UI metadata.
4. Link the entry in the catalog. Check paths from a clean copy, render any Mermaid diagrams and walk through an example. Use fictional data and review the staged diff for private material before publishing.
