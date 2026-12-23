# Inspect controls at two scales

**First inspect the full screen at normal size. Then inspect individual controls close up.** A tidy grid can hide an arrow touching a border. Check the painted result even when layout tests pass.

## Sample the controls

1. Inventory the distinct families on the journey. Include native inputs, selects, search and clear buttons, date and file pickers, split buttons, icons and repeated row actions where present. Include at least one of each family, every distinct dropdown treatment and the most constrained instance. Record gaps.
2. Compare the same data in the default layout and the narrowest supported layout. Repeat the riskiest cases with the longest real option, compact density, both themes and 200% enlargement where supported. Include right-to-left layouts when offered. Name the browser and distinguish CSS enlargement from browser zoom.
3. Inspect rest and visible keyboard focus. Open, change and dismiss the control. Check hover, disabled, busy, error and cleared states where relevant. Try a partial edit as well as a fully cleared value. Verify feedback against the saved result. Try the icon itself and the keyboard. Report untested states.

## Look inside the border

- Capture the entire border, surrounding space and focus ring. Inspect at 1× and enlarge the crop for diagnosis. Separate the gap **between** controls from the space **inside** each one.
- For a dropdown, trace **leading border → label → chevron → trailing border**. Record both internal insets, the smallest text-to-icon clearance and vertical centering. Compare the longest option and adjacent controls serving the same role. Include the icon’s click target, adjacent hit areas, and any clipped focus ring.
- For other controls, substitute the relevant elements, such as a search hint and clear button or a date and calendar. Check baseline, clipping, native status text and competing actions. Look for misleading text after a change, even if it fits.
- Measure in CSS pixels when possible. Label box measurements separately from visible ink. Divide screenshot distances by the known pixel scale. If the scale is unknown, record image pixels or relative distances. Native arrows and internal buttons can be absent from the DOM. Verify their actual rendering with a crop in the target browser.
- Use the product’s spacing rules and matching controls as the reference. Investigate crowding, collisions and unexplained asymmetry. A purposeful optical adjustment can pass with a reason. Do not impose one pixel minimum on every design.

## Record the decision

Use one C row per distinct treatment in the [report](../assets/report.md). Give the state, geometry or visual comparison, stress outcome and a crop or exact replay steps. Cite the relevant IDs in V6 and V8. A visible defect earns a finding even when the control still works. If a screenshot is all you have, limit claims to that state.

**Calibration example.** A selector has generous space before the label and about one tenth as much after the arrow. The arrow looks pinned to the edge. Flag the uneven inset even if text fits and the field opens. Retest with the same crop, the longest value and keyboard focus. Check that moving the arrow inward preserves a gap before it and keeps it clickable. For an automated regression test, pair a rendered comparison with assertions for the design’s inset, gap, centering and hit target. A width or overflow check alone misses this failure.
