# Worked example · booking a workshop

**Partial review.** A slow confirmation permits two requests for the same seat. Check the final booking count before concluding that two bookings were created.

This is a fictional walkthrough using the general edition of rubric 2.1. The reviewer used a scripted mobile viewport at 390 × 844, light mode and 100% zoom. The test double logged requests but had no payment or reservation backend.

## Observations

- **T1** — With an immediate response, selecting Saturday and pressing **Reserve** once displayed the expected date, seat and price.
- **T2** — With the same fixture and a three-second response delay, the button stayed enabled and unchanged. Pressing it again after one second sent a second request. The screen eventually displayed one confirmation.

## Critical checks

| ID | Check | Result | Evidence or gap |
| --- | --- | --- | --- |
| K1 | Accurate completion or save state | unchecked | T2 shows a confirmation. The fixture cannot prove persistence. |
| K2 | Correct or clearly qualified output | unchecked | Actual booking count is unknown. |
| K3 | Usable path through the primary task | pass | T1 and T2 reached the confirmation screen for this prototype task. |

## Ratings

| ID | Criterion | Rating | Method | Evidence and limitation | Harder case for 4 |
| --- | --- | --- | --- | --- | --- |
| U6 | Responsiveness | 2 | scripted | T1 completes. In T2, delayed feedback permits a repeat request. | — |
| V7 | Interaction states | 2 | inspection | In T2, compare Reserve immediately before the tap and one second later. The pending and available states look identical. | — |

U6 contributes 2.5 points and V7 contributes 2. Other rows remain open. Neither subtotal nor the overall grade is supported. The two observations measure distinct effects, the second request and the missing visual cue.

## UX-01 · High priority

**Proposed change** — Show progress on the first tap, suppress duplicate submissions and offer recovery after a timeout. Preserve the selected seat.

**Retest** — Repeat T2 in a sandbox with a verifiable booking ledger. Check that progress is announced, a rapid second tap creates no extra request and exactly one reservation appears. Repeat with an interrupted response and a retry. If one displayed confirmation hides two real bookings, mark K2 failed and report **Blocked**.
