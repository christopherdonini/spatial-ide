# The second look batch: the captures at its base and at its head

Facts from the project's tester, gathered by the custodian. Nobody judges the look here. What each name shows, the comparisons and the measured values stand in `TESTER-PAGE.md`, the tester's own page, unchanged.

- **Base:** the first look batch, as main has it. **Head:** the three commits of the second batch, at `d45f286ef`. Windows with WebView2, a device pixel ratio of 1, the light and the dark system theme emulated.
- **`base/`** holds the views that the second batch added to the tester's script: `b2-base-V-…` and `b2-base-T-…`, and `b2-base-2-N-…` for the last views.
- **The base of the other views** (the six states of the window `S1` to `S6`, the close-ups `C-…`, Export at its lowest `L-…`) is the first batch's own head. It is filed already, in `state/consults/gates/2026-12-27-light-lane-the-first-look-batch-captures/head/`, and is not filed twice.
- **`head/`** holds `b2-final-…`, taken for the gate, and `b2-head-2-…`, the pictures of Export from the second preview. The product files of that preview and of the gated head are the same, so they count for the gate.
- **Two window sizes:** 1366 x 768 and 1280 x 800. In the repository the pictures of the second size stand only as a list of names and hashes, in `SECOND-WINDOW-SIZE.md`. The one exception is Export where the Tab key leaves it at that size: item 1 of the batch was made for that case.
- **Two pictures of the first size** are not here either, `b2-base-2-N-export-high-nofocus-1366-dark.png` and its light twin: the filing tool's privacy screen refused them for a chance match in their compressed pixels. They are listed at the end of `SECOND-WINDOW-SIZE.md` (ADV-2026-12-27-70).
- **The `.json` files** are the tester's readings: `boxes-…` and the `facts` files hold the place and size of each control, which the comparison of the boxes rests on. The readings of the second preview's Export pictures are not filed: the tester's page says that four of their fields were taken one row too low, and gives the values read again from the pictures.

## The comparison of the boxes

2626 compared, base against head: 276 of the window's states, 1674 of the added views and 676 of the last views. None moved, none changed its size, none stands on one side alone. The reviewer counted the last two again by a script of its own, with the same result.

## What is not here

The command list with the line that counts the fields not shown, and a field's name with its note, in no view: the tester found no file with so many fields. The reviewer answers for both from the rules.
