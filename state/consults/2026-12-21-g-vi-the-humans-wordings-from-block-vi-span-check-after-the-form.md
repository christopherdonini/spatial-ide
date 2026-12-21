# Span check of the G-VI form (its §0.3), at the form's commit, by the custodian's script

The form read at main 99ac127a2064990b634bd252e4bc71ea26da0b74 (origin/main is 99ac127a2064990b634bd252e4bc71ea26da0b74; origin/release/v0.2 is 514f9e11f640ec9a53b3dcfa6528020263ee4bed). The Old words searched, each a fixed string from the form's Old texts: `MIXED_KINDS_DRAFT`, `MIXED_KINDS_SPAN`, `mix polygonal and point types`, `one kind per geometry column`, `mixed-kinds`, `batch schema names geometry encoding`, `refusing rather than walking the batch`, `pick ordinals (polygon parts`, `24-bit picking ceiling`. The class names, reported apart: `UnexpectedEncodingError`, `PickCeilingExceeded`. Ancestry by the exit code of git merge-base --is-ancestor.

**Step 0: the files of §0.3's table**

```text
engine/src/geoarrow.rs
engine/tests/geometry_admission.rs
kernel/tests/manual_walkthrough_fixtures.rs
frontends/shell/MANUAL-WALKTHROUGH.md
KNOWN-LIMITATIONS.md
frontends/shell/src/canvas/decodeBatch.ts
frontends/shell/src/canvas/decodeBatch.test.ts
frontends/shell/src/canvas/WorkingCanvas.tsx
frontends/shell/src/canvas/limits.ts
frontends/shell/src/canvas/limits.test.ts
frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx
frontends/shell/CANCELLATION-FACTS.md
docs/adr/ADR-010-render-frames-origins-boundaries.md
```

**Step 1: main at the form's commit, files holding an Old word (lines matched), 10 files; not a file of the table: none**

```text
KNOWN-LIMITATIONS.md 1
docs/adr/ADR-010-render-frames-origins-boundaries.md 1
engine/src/geoarrow.rs 9
engine/tests/geometry_admission.rs 6
frontends/shell/CANCELLATION-FACTS.md 1
frontends/shell/MANUAL-WALKTHROUGH.md 2
frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx 1
frontends/shell/src/canvas/decodeBatch.ts 2
frontends/shell/src/canvas/limits.ts 2
kernel/tests/manual_walkthrough_fixtures.rs 2
```

**Step 1: main at the form's commit, files holding a class name only, with no Old word**

```text
frontends/shell/src/App.test.ts 1
frontends/shell/src/App.tsx 1
frontends/shell/src/canvas/WorkingCanvas.tsx 3
frontends/shell/src/canvas/buildLayers.test.ts 5
frontends/shell/src/canvas/decodeBatch.test.ts 21
frontends/shell/src/canvas/limits.test.ts 5
frontends/shell/src/canvas/residentSet.test.ts 2
frontends/shell/src/canvas/residentSet.ts 1
frontends/shell/src/instrument/residencyInstrument.ts 1
frontends/shell/src/residency/candidateArmSession.test.ts 1
frontends/shell/src/streaming/viewportStreamManager.ts 1
```

**Step 1: main at the form's commit, files of the table holding neither**

```text
(none)
```

**Step 1: origin/release/v0.2, files holding an Old word (lines matched), 9 files; not a file of the table: none**

```text
KNOWN-LIMITATIONS.md 1
docs/adr/ADR-010-render-frames-origins-boundaries.md 1
engine/src/geoarrow.rs 9
engine/tests/geometry_admission.rs 6
frontends/shell/CANCELLATION-FACTS.md 1
frontends/shell/MANUAL-WALKTHROUGH.md 2
frontends/shell/src/canvas/decodeBatch.ts 2
frontends/shell/src/canvas/limits.ts 2
kernel/tests/manual_walkthrough_fixtures.rs 2
```

**Step 1: origin/release/v0.2, files holding a class name only, with no Old word**

```text
frontends/shell/src/App.test.ts 1
frontends/shell/src/App.tsx 1
frontends/shell/src/canvas/WorkingCanvas.tsx 5
frontends/shell/src/canvas/buildLayers.test.ts 5
frontends/shell/src/canvas/decodeBatch.test.ts 21
frontends/shell/src/canvas/limits.test.ts 4
frontends/shell/src/canvas/residentSet.test.ts 2
frontends/shell/src/canvas/residentSet.ts 1
frontends/shell/src/instrument/residencyInstrument.ts 1
frontends/shell/src/residency/candidateArmSession.test.ts 1
frontends/shell/src/streaming/viewportStreamManager.ts 1
```

**Step 1: origin/release/v0.2, files of the table holding neither**

```text
frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx
```

**Step 2: open pull requests, lines added or removed holding an Old word (three-dot from the base)**

```text
(none)
```

**Step 3a: remote branches changing a line holding an Old word: release/v0.2 itself and branches not merged into it**

```text
(none)
```

**Step 3b: such branches already merged into origin/release/v0.2 (their three-dot diff from main carries release/v0.2's own changes)**

```text
(none)
```

**Step 3c: remote branches changing a line holding a class name only**

```text
(none)
```

**Step 3d: live heads not read (the local ref differs)**

```text
(none)
```

Open pull requests changing an Old word: 0 of 0. Remote branches changing an Old word: 0 of 350 (0 in 3a, 0 in 3b). Heads not read: 0.
