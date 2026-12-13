# The scale display (shell-scale-display), its main-in at 8e5dbb73: the custodian's resolution output, check and strings search

*Filed by the custodian. Three outputs of the custodian's own scripts, each byte for byte in its block: the resolution of the two conflicted files under ADV-2026-12-13-07 (3492 bytes, sha256 2345e8006ae850e8d8bd63b0c524c77d287a5ac8d665be953f8cbb2eefe99bb8, written at 2026-12-13T02:22:09Z by the file system); the check at fe0bfeed under ADV-2026-12-13-08 item 5 (1714 bytes, sha256 8f9e09fa4dc3831bfb2954f4c886627d7f767ab993ff802202fa6f208987645c, written at 2026-12-13T02:59:26Z by the file system); and the search of the strings table of ADV-2026-12-06-40 item 4 over the diff from main 8e5dbb73 to fe0bfeed (ADV-2026-12-13-06 item 3; 152 bytes, sha256 a25dc74e5944424e6d8be8bd143d226ee8d3d81f9b7a2cb9cb1c2d850efbfd72, written at 2026-12-13T02:59:27Z by the file system). The reviewer read the same three outputs in its narrow read, as copies equal to these by sha256. Nothing is changed.*

## The resolution output

```text
KL: item 80 block (5 lines with its blank) inserted before item 86; last items 79, 80, 86, 87
WT: twice already on main and unchanged by the merge: row ids [P1], Part letters [P]
WT: main file whole, then the branch Part (30 pieces split on newline), 18 AI to AJ in 15 lines; Part letters unique (36), row ids unique (237)
  - ## Part AI — the scale in the status bar: the length the bar spans in the dataset's own me
    + ## Part AJ — the scale in the status bar: the length the bar spans in the dataset's own me
  - This Part is the Operator gate of `governance/forms/frontends/SHELL-SCALE-DISPLAY-PREREGIS
    + This Part is the Operator gate of `governance/forms/frontends/SHELL-SCALE-DISPLAY-PREREGIS
  - **Before AI1 to AI5:** a dev build started with `npm run tauri dev` (the Prerequisites), w
    + **Before AJ1 to AJ5:** a dev build started with `npm run tauri dev` (the Prerequisites), w
  - | AI0 | Read the form's §10, the last amendment first. | Record the number of the last ame
    + | AJ0 | Read the form's §10, the last amendment first. | Record the number of the last ame
  - | AI1 | Open `filter-zoned.parquet`. When its features have appeared, zoom in and out with
    + | AJ1 | Open `filter-zoned.parquet`. When its features have appeared, zoom in and out with
  - | AI2 | Open compat-corpus file #8 (`C:\dev\spatial-ide\target\fixtures\compat-corpus\gdal
    + | AJ2 | Open compat-corpus file #8 (`C:\dev\spatial-ide\target\fixtures\compat-corpus\gdal
  - | AI3 | Open `100k-happy-path.parquet` and set the app's window to 1366 × 768. | The scale
    + | AJ3 | Open `100k-happy-path.parquet` and set the app's window to 1366 × 768. | The scale
  - | AI4 | The P6 sight of the four strings. The label and the title are in AI1, and the line
    + | AJ4 | The P6 sight of the four strings. The label and the title are in AJ1, and the line
  - | AI5 | At your own display scaling (record the percentage Windows shows for Scale), open 
    + | AJ5 | At your own display scaling (record the percentage Windows shows for Scale), open 
  - Fill in after running the rows above (the shell-scale-display Part AI).
    + Fill in after running the rows above (the shell-scale-display Part AJ).
  - - **AI1 (the lengths the steps showed; whether the title showed; felt):**
    + - **AJ1 (the lengths the steps showed; whether the title showed; felt):**
  - - **AI2 (what the status bar read, and whether a bar showed):**
    + - **AJ2 (what the status bar read, and whether a bar showed):**
  - - **AI3 (whether the scale was whole and readable; the other items showing):**
    + - **AJ3 (whether the scale was whole and readable; the other items showing):**
  - - **AI4 (for each string: the wording you want in its place, or "keep"):**
    + - **AJ4 (for each string: the wording you want in its place, or "keep"):**
  - - **AI5 (the display scaling percentage; the count of parcels between the marks):**
    + - **AJ5 (the display scaling percentage; the count of parcels between the marks):**
WORDS: frontends/shell/src/layout/scaleBar.ts line 29 (at the branch head): 2 AI to AJ; frontends/shell/e2e/README.md the E-SCALE line (746 at the branch head): 2 AI to AJ
KNOWN-LIMITATIONS.resolved.md 308309 8a3cdd68f68c39cca937c4933ed231c9089531f1bc78b06d4ddc8238c68c6d8e
MANUAL-WALKTHROUGH.resolved.md 414084 c1097478152d004b6472e73cf2ef67cd7a414d928b63e18a35a50f0a36076e4d
words-old-new.json 2936 76d3554521852a35e60024e0c7f80b3ad03817785841fac9e706a91714a6b713
RESOLVE-OK
```

## The check at fe0bfeed

```text
ok X given
ok origin branch at X
ok X on W on H
ok H parents S, M
ok H KNOWN-LIMITATIONS.md = the proposal 8a3cdd68
ok H MANUAL-WALKTHROUGH.md = the proposal c1097478
ok H differs from T in the two resolved files alone (so the five other shared files, and every other path, are git's merge)
ok W numstat 1 1 on the two words paths alone
ok W frontends/shell/src/layout/scaleBar.ts: one line, old to new as proposed
ok W frontends/shell/e2e/README.md: one line, old to new as proposed
ok X numstat 1 0 on StudioLayout.words.test.tsx alone
ok X adds "  \"status.scale\": null," after the sourceWatch line, nothing else
ok the same line stands once in StudioLayout.test.tsx
ok X frontends/shell/src/layout/StudioLayout.test.tsx lists the slots and names "status.scale"
ok X frontends/shell/src/layout/StudioLayout.words.test.tsx lists the slots and names "status.scale"
ok files listing the slots at X: frontends/shell/src/layout/StudioLayout.test.tsx, frontends/shell/src/layout/StudioLayout.words.test.tsx
ok X walkthrough: one Part AI (the recovery offer), one Part AJ (the scale)
ok X differs from M in 15 paths: KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/e2e/README.md, frontends/shell/e2e/layout.mjs, frontends/shell/src/App.scale.test.tsx, frontends/shell/src/App.tsx, frontends/shell/src/canvas/WorkingCanvas.tsx, frontends/shell/src/e2e-test-surface.ts, frontends/shell/src/layout/StudioLayout.test.tsx, frontends/shell/src/layout/StudioLayout.words.test.tsx, frontends/shell/src/layout/contributions.ts, frontends/shell/src/layout/regionParts.tsx, frontends/shell/src/layout/scaleBar.test.ts, frontends/shell/src/layout/scaleBar.ts, frontends/shell/src/styles.css
CHECK-OK
```

## The strings search at fe0bfeed

```text
rows 69, fragments 261; the diff from main 8e5dbb73 to fe0bfeed: 5 lines removed, 527 added
NO REMOVED OR ADDED LINE HOLDS A FRAGMENT OF A TABLE STRING
```
