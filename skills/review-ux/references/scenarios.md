# Repeatable walkthrough

Write down the expected outcome first. For example, a saved item should appear once under the selected date after reopening. Prepare a known fixture and reset it between independent attempts. Record the exact build, browser, device, input method, viewport, zoom, theme and starting state.

## Choose a task for each behavior

Pick one column or replace it with an equivalent journey. Use the narrowest scope that answers the review question. Mark unobserved checks explicitly.

| Behavior | Create or edit | Search or analyze | Book or transact in a sandbox |
| --- | --- | --- | --- |
| Discover and finish | Create an item and find it again | Locate a value for a specified period | Find an eligible option and check the total |
| Distinguish similar items | Rename one of two similar records | Filter two similar names by region | Choose between adjacent dates or times |
| Reverse a choice | Undo, redo and compare affected fields | Remove a filter and restore it | Change an option, then go back |
| Interrupt and recover | Fail a save, retry and reopen | Return an older response after a newer one | Delay confirmation and try again safely |
| Verify the outcome | Compare the reopened record with the fixture | Compare a shared view with the selected filters | Compare the test receipt with the intended order |

For a product with a specialized output, inspect the actual artifact. For example, change an input after generating a preview, then check whether the downloaded result reflects the change or warns that it is stale.

## Observe the experience

1. For discovery, give an outcome without naming controls. Record the first action, hesitation, mistakes and any help. Ask the participant to explain the result after the attempt. Separate first-time users from practiced users and automated walkthroughs.
2. Measure active time separately from required consumption time and system wait. Record unnecessary steps, repeat attempts, input errors and incorrect outcomes. Keep start and stop conditions consistent.
3. Compare the same content in wide and narrow layouts. Include empty, typical and crowded states, a warning overlapping another state and supported appearance modes. Check touch, keyboard, visible focus, 200% zoom and relevant assistive technology. Document which were actually used.
4. Run the [control inspection](controls.md) at both sizes. Compare how much room remains on each side of a label and its icon. Test the longest value, keyboard focus and the narrowest repeated row. Check a partially edited value before saving.
5. For a proposed 4, repeat a more demanding case and explain what it adds. A slow response followed by a successful retry is one complication. Switching records during a retry and verifying both results can be a harder second case.
6. Save sanitized evidence only. A useful citation gives the task, action, observed outcome and location, such as “T2, 390 × 844, compact view, two identical labels after truncation. Reopen the selector to reproduce.” Avoid collecting identifying data.

## Compare revisions

- Copy the [report](../assets/report.md) to a new file such as `YYYY-MM-DD-revision-scope.md` in the chosen review workspace. Link the prior report. Retain prior observations and stable finding IDs.
- Match tasks, expected outputs, fixtures, builds, viewports, methods and participant experience across runs. Note changes of reviewer or model. If a difference confounds the result, explain it and withhold the affected delta.
- When the rubric changes, version it and assess one common revision with both editions before comparing trends. Keep the visual subtotal visible even if overall UX improves.
- If two reviewers differ by two or more points on a row, replay it before resolving the difference. Retest each fix against the original failure, including the original viewport and input method.

See the [worked booking example](example.md) for a partial review with a high-priority finding and retest.
