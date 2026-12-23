# UX and visual design rubric 2.2 · General edition

Choose one journey and define success before testing. Rate the observed experience. Use this rubric separately from any code-quality assessment. Record the edition in each report.

## Critical checks

Try each check with a safe fixture. Mark **pass** with a demonstrated outcome, **fail** with a reproducible critical failure, or **unchecked** with the missing evidence. Adapt the outcome to the product. For a read-only view, persistence might mean the displayed filter or refresh state.

| ID | What to test | Failure that blocks a grade |
| --- | --- | --- |
| K1 | Compare the apparent state with reality after an interruption, retry or reload. | The interface leads a person to believe work is safe or an action completed when it did not. |
| K2 | Inspect what someone will receive, rely on or act on. Compare it with the intended result. | A materially incorrect outcome can be used or shared without a meaningful warning. |
| K3 | Try to finish the primary task and recover through a supported path. | The intended user has no usable route to complete the core task. |

A confirmed failure makes the result **Blocked**, even if the rest of the review is unfinished. Report the failure immediately. A suspected risk needs a test and stays unchecked.

## UX · 70 points

| ID | Weight | Criterion | Evidence to collect |
| --- | ---: | --- | --- |
| U1 | 15 | Task success and discovery | Can a first-time user find the starting point, finish, verify the result and explain what happened? Note every hint and wrong turn. |
| U2 | 15 | Trust and recovery | Compare pending, local, synchronized and final states where relevant. Interrupt the operation, retry and inspect the result for loss or duplication. |
| U3 | 15 | Task efficiency | Count active time, extra actions and revisits. Check whether context such as selection, focus, scroll position and filters survives interruptions. |
| U4 | 5 | Interaction consistency | Compare labels, keyboard commands and consequences for the same action across entry points. Describe observed confusion separately from a predicted risk. |
| U5 | 15 | Accessibility | Attempt keyboard completion and focus return. Check accessible names, status announcements, contrast, non-color cues and 200% zoom. Name the assistive technology used and any gaps. |
| U6 | 5 | Responsiveness | Exercise quick repeated input and long operations. Measure time to feedback. Look for double submission, apparent freezes and ambiguous progress. |

## Visual design · 30 points

Use a sanitized visual capture or an observation another reviewer can reproduce for **each** rated visual criterion. Include viewport, state and location. Inspect a busy state alongside the ordinary one.

| ID | Weight | Criterion | Evidence to collect |
| --- | ---: | --- | --- |
| V1 | 5 | Hierarchy | At first glance, what draws attention? Can the user locate the current context, next action and any urgent warning? |
| V2 | 5 | Typography | Read representative text, long names, numbers and small labels at normal and enlarged sizes. Inspect line length, spacing and legibility. |
| V3 | 3 | Density | Compare sparse and crowded views. Can someone scan enough information to decide without losing their place or scrolling unnecessarily? |
| V4 | 4 | Color | Compare status, selection and emphasis across supported appearances. Check that visually similar colors do not imply the wrong relationship. |
| V5 | 4 | Composition | Narrow the viewport and open a panel or on-screen keyboard. Check alignment, available working space and access to the primary action. |
| V6 | 3 | Component consistency | Compare matching controls across screens and densities. Check inner insets, borders, icon placement, size and emphasis separately from external spacing. |
| V7 | 4 | Interaction states | Combine focus, selection, validation and progress. Check hover where supported, pressed and disabled states, and whether overlapping cues remain distinct. |
| V8 | 2 | Craft and finish | Try long or localized labels and transitions. Inspect close crops for wrapping, clipping, baselines, icon clearance, focus and unexpected shifts. |

## Scoring

| Rating | Minimum evidence |
| ---: | --- |
| 0 | A demonstrated failure of the criterion. |
| 1 | A workaround or expert help is necessary to succeed. |
| 2 | The routine case works with a consequential limitation. |
| 3 | The behavior holds through a credible complication. |
| 4 | A second, harder case also succeeds repeatably. Identify the extra difficulty and evidence beyond 3. |
| — | Evidence is missing or insufficient. A missing test earns no rating. |

- In edition 2.2, V6 and V8 each require a reference to [control evidence](controls.md) in the report. Include a C row for each treatment inspected. A documented defect can be scored. Missing inspection leaves the affected rating open. For a surface without controls, cite a C row identifying the surface and explaining the absence, then judge the comparable visual elements. Weights are unchanged from 2.1.
- Use whole ratings. **U1 and U3 require observed, unprompted human performance for a 4.** Scripted success can support up to 3 with sufficient evidence. State the limits of inference. Use the highest supported level without treating a missing harder case as a demonstrated failure.
- For each row, multiply weight by rating and divide by four. Sum U1–U6 for UX and V1–V8 for visual design. Their sum is the overall score out of 100. For example, UX 54 and visual 24 produce 78, a B if all checks pass.
- Report a subtotal only for a fully evidenced section. Leave the overall result ungraded if any row or critical check is unsupported. Keep missing rows visible and keep their weights fixed. A confirmed critical failure overrides any grade.
- Use exact points for **A ≥ 90**, **B ≥ 75**, **C ≥ 60**, **D ≥ 40**, **F < 40**. A score of 89.75 remains a B. A grade describes this review and grants no release approval.
- For any disagreement of two or more rating levels, replay the same case before reconciling. Preserve unresolved differences. Follow the [comparison procedure](scenarios.md#compare-revisions) before interpreting trends.

### Optional calculator

From the skill directory, run `node scripts/score.ts /path/to/report.md` with Node 26. Use the [report tables](../assets/report.md) with their original IDs, column order and outer pipes. Keep each row on one line and escape literal pipes as `\|`. Use a dash for unknowns. Keep the template’s rubric line. The calculator checks structure, cited C rows and arithmetic. Reports declaring rubric 2.1 retain the earlier evidence rules. The reviewer judges whether the evidence warrants each rating. A null value means the evidence is incomplete. The gaps list names rows that need attention.

Try `node scripts/score.ts references/example.md` for a partial review. Run `node --test scripts/score.test.ts` after changing the rubric or calculator.
