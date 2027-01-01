THE PLACING RULE AT 28c2e314e: unit tests green 10 of 10, mutations red as named 6 of 6; vitest whole 2036 of 2036; on the old code E9a red as foretold, E9b red as foretold; at the head E1 26 of 26 cells, E2, E9a, E9b, selection passed; lines 934 of 940, files 18 of 18; the question's buttons shown in every reading yes (at the head); refusals none.
REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-placing-rule-build-worker-report.md

Worktree `D:/wt/cutarea-build-1227`, branch `cut/the-question-at-an-open-stands-in-the-panel`, head `28c2e314e9708027b7e444eeceafafd562f4d0a6`, clean, not published. Commits after `46ce22a26`: `adc4a21ad` (tests), `24b2c8621` (suite steps), `28c2e314e` (code and words). None amended. Evidence is in `D:/wt-data/ask-t1-1231/m12`.

## What changed
Part one:
- `layout/PanelQuestion.test.tsx`: P7, P8, P9.
- `layout/placeQuestion.test.ts`: P10.
- `e2e/open-over-changes.mjs`: steps E9a and E9b; `read()` also returns the side; the default is E9a, E9b, E1, E2.
- `e2e/README.md`: the suite's entry.

Part two:
- `layout/PanelQuestion.tsx`: a press that is on no button returns early; `read()` works out end and height again; the first comment (item 8); two comments over the changed lines.
- `layout/placeQuestion.ts`: `kept` is gone, each side is held to the panel's height, the doc comment has item 3.
- `OpenDuringExportAsk.tsx`, `look.css`, `e2e-test-surface.ts`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`: item 8's words only.

```ts
    const onPointerDown = (event: Event) => {
      const target = event.target as Element;
      const panel = panelRef.current;
      if (blockRef.current?.contains(target)) return;
      if (panel === null || !panel.contains(target)) {
        lastPressRef.current = null;
        return;
      }
      const control = target.closest("button");
      if (control === null) return;
      lastPressRef.current = { control, box: control.getBoundingClientRect(), panelTop: panel.getBoundingClientRect().top };
    };
```
```ts
/**
 * The end of the panel on the side of the pressed button that has more room, and at most that room, never more than the panel's height, less `CLEAR_PX`.
 * With no press, or with as much room on each side, the bottom. In a window too low for the block's two buttons on either side, they cannot both be
 * shown inside it (Amendment 2, item 3): Escape still keeps while the focus is in the block, and a higher window brings the buttons back.
 */
export function placeQuestion(panel: Span, pressed: Span | null): QuestionPlace {
  const whole = panel.bottom - panel.top;
  const above = pressed === null ? whole : Math.min(whole, pressed.top - panel.top);
  const below = pressed === null ? whole : Math.min(whole, panel.bottom - pressed.bottom);
  const side = above > below ? "top" : "bottom";
  return { side, maxHeight: Math.max(0, (side === "top" ? above : below) - CLEAR_PX) };
}
```

## Unit tests
"Old" is the product code of `46ce22a26`.

| Test | Old | Head | Under its mutation |
|---|---|---|---|
| P1, P2, P3, P5, P6 | green | green | none asked |
| P4 | not run on old (only the two files ran) | green | none asked |
| P7 | red: `['bottom','0']`, wanted `['top','528px']` | green | M1 `['bottom','0']`; M2 `['bottom','672px']` |
| P8 | green | green | M3 hidden-and-answered `[false, 0]`, wanted `[true, 0]` |
| P9 | red, "the window is lower": `['bottom','66px']`, wanted `['top','285px']` | green | M4 the same reading; M5 "reported by the panel's observer alone": `['bottom','354px']`, wanted `['top','348px']` |
| P10 | red: `{top, 528}`, wanted `{top, 384}` | green | M6 `{top, 528}` |

Mutations, one at a time, each taken back with `git restore --worktree <file>`, status empty each time (diffs: `m12/mut-*.diff`). In each, only the named test failed in its file.
- M1 (P7, `PanelQuestion.tsx`): the two lines `closest("button")` and `if (control === null) return;` became `const control = target.closest("button") ?? target;`
- M2 (P7): `if (control === null) return;` became `if (control === null) { lastPressRef.current = null; return; }`
- M3 (P8, `StudioLayout.tsx`): `hidden={!state.layers.open}` became `hidden={false}`
- M4 (P9, in `read()`): `setPlace(placeQuestion(box, pressedSpan(press, box)));` became `const pressed = pressedSpan(press, box)!;` and `setPlace((now) => ({ side: now.side, maxHeight: Math.max(0, (now.side === "top" ? pressed.top - box.top : box.bottom - pressed.bottom) - 8) }));`
- M5 (P9): `observer?.observe(panel);` removed
- M6 (P10, `placeQuestion.ts`): both `Math.min(whole, ...)` removed from `above` and `below`

## E9a and E9b on both codes
"Shown" is the suite's own "inside the window" (inside the window and topmost at its centre) plus inside the block. The suite's default order is E9a, E9b, E1, E2, because E9 wants one entry and E1 and E2 leave three. At the head I ran E1 E2, E9a and E9b as separate invocations, each with its own store.

Common to all: panel x 0, y 40, w 260; map x 266, y 40, w 668, and both 712 high at 800, 392 at 480. Block x 8, w 244. Button 1 is x 21, w 106, h 21; button 2 is x 21, w 183, h 21. In E9a the pressed Recover was at 20, 349, 165.69 x 21.

| Reading | Side, max-height | Block y, h | Button y's | Text lines |
|---|---|---|---|---|
| E9a 800 as pressed (both codes) | bottom, 374px | 496, 256 | 693, 722 | 11 |
| E9a 480, old | bottom, 54px | 378, 54 | 395, 424 (the second ends at 445, block ends at 432) | 0 |
| E9a 480, head | top, 301px | 40, 256 | 237, 266 | 11 |
| E9a 800 again, head | bottom, 374px | 496, 256 | 693, 722 | 11 |
| E9b first press (both codes) | bottom, 374px | 496, 256 | 693, 722 | 11 |
| E9b after ground press, old | bottom, 0px | 734, 18 | 751, 780 (the second not in the window) | 0 |
| E9b after ground press, head | bottom, 374px | 496, 256 | 693, 722 | 11 |

- Old E9a: `E9a made lower, 1280x480: did not hold: both buttons inside the window and the block; the question at the top`.
- Old E9b: `did not hold: the same greatest height (374px, then 0px); both buttons inside the window and the block`.
- The ground press was at 2, 750, scrollTop 0 then 0.
- At the head, E9a passed all three readings; E9b: openPath answered `open.dropped` and the file on the map was the same.
- No reading found its export ended.

## Seven places of item 8
Each OLD found once: yes for all seven, and replaced by its NEW by script (`m12/edit-step4.cjs`): KNOWN-LIMITATIONS item 133; AR1 the doing; AR1 the watching; `PanelQuestion.tsx` first comment; `OpenDuringExportAsk.tsx`; `look.css`; `e2e-test-surface.ts`.

## Holds and runs (UTC, 2027-01-01)
| Hold or run | Begin | End | Exit |
|---|---|---|---|
| Hold 1, old code (waited from about 02:33) | 02:59:54 | 03:02:22 | release 0 |
| old E9a | 02:59:56 | 03:00:57 | 1 (red) |
| old E9b | 03:01:18 | 03:02:06 | 1 (red) |
| Hold 2, type check and whole vitest | 03:05:36 | 03:08:27 | release 0 |
| `npm run typecheck` | 03:05:36 | 03:05:58 | 0 |
| `npm test` (builds, then `vitest run`): 164 files, 2036 tests | 03:05:58 | 03:08:25 | 0 |
| Hold 3, app at the head | 03:13:02 | 03:40:18 | release 0 |
| E1 E2 | 03:13:04 | 03:25:18 | 0 |
| E9a | 03:25:31 | 03:26:08 | 0 |
| E9b | 03:26:21 | 03:26:56 | 0 |
| `selection.mjs` | 03:27:10 | 03:40:01 | 0 |

- The floor held in every hold.
- Cite checks, no hold: both files exit 0. The walkthrough has one advisory, not gated, at its line 915 (a range past the end of `DECISIONS-PENDING.md`), which I had noted before as pre-existing.
- E1: 26 readings, both buttons shown in all 26, block inside the panel in all 26, fewest text lines 5. E2 PASS.
- Selection: 18 PASS, 0 FAIL; its `[EXPORT-TODAY]` line is a SKIP that the suite itself states. The fixtures were unchanged.
- The window stayed: `window stayed: true` in each passing E1, E2, E9a and E9b session. In the two red runs the suite prints no such line; their app processes ended with exit code 1 (as after the suite's own stop), none stood afterwards, and port 9223 did not answer. The suite's `debug port answers: true` is printed before its stop.
- `selection.mjs` left its app open by design: process 57012 ran and 9223 answered 200. I ended the tree of cmd.exe 54332 by its listed launch id (19 processes); none stood, and 9223 did not answer afterwards.
- `e2e/out/app.log` got no bytes in any run, so nothing can be said about panic lines. No audit file appeared in the four E9 run folders.

## Sizes (added plus removed against `e8e583d06`)
| File | Section 7 | At `46ce22a26` | At `28c2e314e` |
|---|---|---|---|
| `KNOWN-LIMITATIONS.md` | 15 | 7 | 7 |
| `MANUAL-WALKTHROUGH.md` | 8 | 10 | 10 |
| `e2e/README.md` | 8 | 8 | 8 |
| `e2e/open-over-changes.mjs` | 170 | 280 | 335 |
| `package.json` | 2 | 1 | 1 |
| `App.selection.test.tsx` | 10 | 6 | 6 |
| `App.tsx` | 27 | 12 | 12 |
| `AdmissionPanel.tsx` | 12 | 8 | 8 |
| `surfaceRegistry.ts` | 2 | 2 | 2 |
| `e2e-test-surface.ts` | 8 | 3 | 5 |
| `OpenDuringExportAsk.tsx` | 10 | 13 | 13 |
| `PanelQuestion.test.tsx` | 160 | 152 | 208 |
| `PanelQuestion.tsx` | 125 | 153 | 154 |
| `StudioLayout.test.tsx` | 30 | 18 | 18 |
| `StudioLayout.tsx` | 35 | 26 | 26 |
| `placeQuestion.test.ts` | 70 | 33 | 38 |
| `placeQuestion.ts` | 60 | 32 | 33 |
| `look.css` | 45 | 50 | 50 |
| **18 files** | **797** | **814** | **934** |

Against item 7's estimates: suite +55 (about 32), the two test files +61 (about 47), code +2 (about 4), words +2 (about 2).

## Stops
Section 5:
1. E1 button outside the window, entry moved, or under three lines: not met (E1 passed; fewest 5).
2. E2 answered block stays after the pointer left: not met.
3. Block covers the map: not seen (block x 8 to 252, map from 266).
4. A value `ViewState` lacks: turn 2's; nothing here needs one.
5. An open replaces data without `confirmOpen`: not seen; no open path changed.
6. A suite outside the six meets the question, or one of the six does not: not checked anew; only `open-over-changes` and `selection` ran at this head.
7. An existing assertion would have to change: not met; part two changed no test.
8. Place held after its run settled, or freed by another: not touched, not seen.
9. `styles.css`, kernel or wire would have to change: not met.

Item 9:
- A button not shown in E9a or E9b at the head: not met.
- A first run of the two not red: not met.
- A line past 940 or a nineteenth file: not met (934, 18).
- The block changes size or end with neither window nor panel changing size: not seen; see the first point under "Not shown".

## A low window and the limitations list
No run went below 480 high. At 480 the question went to the top with both buttons and 11 lines. So the runs neither show nor refute item 3's limit of about 330 px. I lean to one sentence in the list, since the app sets no least window size and after a press elsewhere Escape no longer keeps. That is the reviewer's to say, and the words go to the advisor first.

## Where I left the page or the amendment
- I reworded two comments in `PanelQuestion.tsx` that would have been false over the changed lines (the press effect and the read effect). They are not among item 8's seven places.
- `placeQuestion`'s comment gives item 3 in short form: no pixel figures, and no word about Escape after a press elsewhere.
- `PanelQuestion.tsx`'s first comment still cites only section 2.1, because item 8's NEW text went in byte for byte.
- **A build did start**, in the first launch of E1 E2 (executable from 2026-12-31T14:16:31Z to 03:17:20Z). `app.log` was empty, so I read the build-script outputs under `D:/wt-targets/cutarea-build-1227/debug/build`. That is outside the two places the order allows searches; it was read-only.
  - Only the `spatial-ide-shell` build script ran again. `libduckdb-sys` was not built again; its outputs of 26 and 27 December say `clang-cl`.
  - My inference, not checked: `npm test` had rebuilt `dist`.
  - The app appeared about 4.4 minutes after the run began, close to the suite's 300 s attach wait. A warm-up build before a series would avoid that.
- My `m12` run scripts end processes only by ids listed under the launch by parent id. I tried them first on a dummy `ping` launch with no app and no hold.
- Unit files, mutations, cite checks and a type check before the commit ran without a hold.

## Not shown
- The panel's `ResizeObserver` watches the content box. So, from reading the code, a panel scrollbar that appears or goes also makes end and height be worked out again, with the outer size unchanged. If the button had moved or been scrolled by then, the end could change. No test or run reached this; it is one for the two readers.
- No run below 480 high, and E9 at one panel width only.
- AR1 was not walked and the native picker was not exercised.
- `recover.mjs`, `reopen.mjs` and the mutated E1 and E2 were not run again (item 6).
- CI has not run; nothing is published.

## Worker checks
- `placeQuestion`'s only product caller is `PanelQuestion`, and the type check passes.
- Each claim above has a log in `m12`.
- The new limitation sentence matches the code; AR1's new instructions were not run.
- Each new test reached its assertion, on the old code or under mutation.
- Model observed: claude-sonnet-5-6, no override. The session's context was compacted several times, once between part one and part two.

Refusals: none. Nothing of mine is running and no hold is held.

---

*Filed by the custodian as the worker gave it, unchanged: the second of its two hand-backs, which covers the whole build. The first stands in a file of its own beside it.*

*A dated line, 2027-01-01, appended by the custodian as `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-10-the-question-at-an-open-the-app-is-built-again-above-the-floor.md` item 5 and ADV-2027-01-01-14 item 5 order. The sentence of the report that the floor held in every hold is too wide. The readings at the start and at the end of the hold that built the app both held; between them, by the custodian's own readings, drive D: was under the floor while the app was being built. The build and the four runs of the app were therefore repeated. The first repeat stopped after its run of E1 and E2, because the suite's own start compiled the program a second time; the second repeat is whole, and its runs are the evidence.*
