---
name: review-ux
description: Review a screen, user journey or redesign for usability, accessibility and visual quality. Use for an evidence-based UX critique, a weighted scorecard or a comparison of product revisions. Return prioritized findings and retest steps.
---

# Review UX and visual design

Start with a goal a person cares about. End with what worked, what failed, what remains uncertain and what to fix first. Use the [rubric](references/rubric.md) and a private copy of the [report](assets/report.md). For a quick critique, return the relevant findings inline.

## Pick the right review

| Available evidence | What to do |
| --- | --- |
| Screenshot, recording or prototype | Inspect the visible states. Describe the limits of the artifact. Leave unseen interactions and outcomes open. |
| Working build | Walk through the journey, check the real result and try failure and recovery. Label scripted observations explicitly. |
| Observed human sessions | Separate new and practiced participants. Record prompts, assistance, errors and time without identifying participants. |
| Two versions | Replay the same tasks and compare evidence by criterion. Flag changes in conditions. |
| Source only | List hypotheses and a test plan. Leave experience ratings blank until the behavior is observable. |

## Review checklist

- [ ] **Frame the task.** Identify the user, goal, starting state, revision and intended result. Read project instructions and any product-specific success criteria. Respect the requested scope.
- [ ] **Prepare evidence.** Use synthetic or public fixtures, a safe environment and a private report. Keep accounts, telemetry and real transactions out of a review unless specifically authorized.
- [ ] **Run a baseline.** Give the goal without naming the controls. Check the result independently. Record active time, waiting, wrong turns, help and outcome errors.
- [ ] **Add a complication.** Try interruption, invalid input, delayed feedback or a stale result. Check whether the person can tell what happened, recover and continue.
- [ ] **Inspect the presentation.** Compare identical content at wide and narrow sizes, in quiet and busy states. Include keyboard use, zoom and supported themes. Record untested combinations.
- [ ] **Inspect individual controls.** Follow the [control inspection guide](references/controls.md). Compare the left and right inner spacing, label-to-icon gap, centering, focus ring and hit area in full views and close crops. Check every dropdown treatment, including native arrows and compact variants. Record the control evidence for V6 and V8.
- [ ] **Check critical failures.** Evaluate each [critical check](references/rubric.md#critical-checks) before grading, including during a partial review.
- [ ] **Rate and explain.** Tie each rating to evidence. Show UX and visual points separately. Use the [scoring rules](references/rubric.md#scoring) or the optional [calculator](scripts/score.ts).
- [ ] **Prioritize and retest.** Lead with blocked goals and misleading outcomes. Give each finding a stable ID, reproduction steps, user impact, a proposed change and a testable expected result. Keep implementation separate unless requested.

## Review decision

```mermaid
flowchart TD
    goal["Define goal and expected result"] --> observe["Observe tasks and visual states"]
    observe --> critical{"Any critical failure?"}
    critical -->|Yes| blocked["Blocked, even with missing evidence"]
    critical -->|None seen| evidence{"All 14 rows supported and all checks passed?"}
    evidence -->|No| partial["Partial review, no grade"]
    evidence -->|Yes| grade["Grade UX plus visual design once"]
    blocked --> report["Prioritize findings and specify retests"]
    partial --> report
    grade --> report
```

## Adapt the walkthrough

For a list app, try “Save an item for Friday and find it again after reopening.” Repeat with a slow connection and an existing item of the same name. Check which item changed and whether it persisted. For a read-only dashboard, try “Find last month’s busiest day and share the result.” Change a filter while an old request is pending and verify the final date and data against the fixture.

Use the [scenario guide](references/scenarios.md) for a full review or a comparison. For limited evidence, see the [worked example](references/example.md). A screenshot can support a finding about clipped text. It cannot establish that a save succeeded. A script can exercise a path. Only observed human behavior supports claims about unaided discovery.

**Example prompt** — “Use $review-ux to compare the current and proposed checkout on mobile. Use the sandbox, stop before payment, and show what remains untested.”
