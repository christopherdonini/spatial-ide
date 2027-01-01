VERDICT: BLOCK - read at main @ 6d760972ccadb665208074353e2cb4f907b35798, form 096e9f07: the cancel is right, but W2 would give advice that cannot help on a file with no usable box column (F1), and C4 and the first block on sight forbid what the code rightly does (F2); the words below cure both.

REPORT PATH: state/consults/gates/2026-12-31-the-map-comes-back-after-a-filter-change-refused-twice-form-gate-architect.md

All by reading; nothing was run.

**1. The cancel.** It reaches every look. Running: by its handle. Ticket or attach in progress: cancelled on arrival, by the generation check in `issueUntiledQuery`. Already stopped: nothing is left. A late batch is dropped. The end sets no status, frame, fit or count, tells no failure, and leaves the not-applied mark. No counterexample found. Side effect: a look the user cancelled just before a change now also gets a "superseded" line. Harmless.

**2. The order.** Nothing starts between the cancel and the request, and nothing is stopped that should go on. Open, reopen, Recover, Discard and Colour by all come through `reissueUnrestricted`, and the cancel is right for each. Colour by, a Recover and an open's first load make no second request (F5).

**3. The nine orders.** Rows 2 to 9 hold. Row 1 promises too much, and there is a tenth order: loads whose tickets are still being made (F5).

**4. W2.** Both clauses are true in a project and on a map that never drew, until a plan, a grant or a change takes W2 away. The exception is F1. Readers of the kind: `residencyStatus.ts`, `candidateArmSession.ts`, and `App.tsx` through the text function; the tests of the status, refusal, loadFailed, viewShown, lateResult and failedConnection. `failed-first-look.mjs` and walkthrough row AN2 read the sentence. After pull request 546 it takes the warning look, chosen by kind.

**5. The move that asks again.** One settled move cannot ask twice. A move during the ticket sends nothing, but a granted look plans the shown view at its end, and after a refusal the next move asks. A larger window asks only once a view was reported after the change. Zoom to layer does nothing then, because the fit's anchor is gone; W2 does not advise it. A request with no area is right on a map with no grid.

**6. The claims.** C1 and C2 hold. C3's falsifier needs an exception (F6). C4 says more than the code does (F2).

**7. The tests.** M1, M3 to M8 and M10 turn their tests red. M2 turns S-1 red too (F3). M9 depends on where the grant clears the mark (F4). By reading, mint-window M-1 and M-2 lose their red tests, M-5 keeps only FE1 (a), and M-3, M-4, M-6 and M-7 keep theirs. U-FL2 (d) loses its hold on `wasCurrent` too. All eight tests would let through: F1's file, and W2 shown although a view was planned.

**8. The runs.** The suite can call `window.__TAURI_INTERNALS__.invoke("viewport_query", { request })`, which is what `skp/client.ts` reaches; such calls make no Console row. A ticket leases before it is made. It keeps the lease until its producer ends, it is cancelled, or a later call sweeps it after 30 s; so 25 s fits, but a small result frees its connection early (F3). R4 shows C1 without held connections.

**9. The gaps.** Two are too near: the box column (F1), and the meaningless box, which makes a kept sentence of 126 false (F7).

**10. Text that becomes untrue.** Missing from the form: the source comment of limitation 68, a sentence of limitation 101 (F7), and an ADR-028 note (F9). The `onTerminal` comment on a Cancel between a reissue and its mint is covered by 2.10. README files and walkthrough: nothing else.

**11. The limitations' words.** They fit the list, with F7. Nothing in docs/01 or docs/09 becomes untrue. ADR-014's question stays open.

**12. Class, ceilings, stops.** Full form is right. The first block on sight stops the piece for nothing (F2). The `KNOWN-LIMITATIONS.md` ceiling is too low (F8). The other ceilings fit, also with F1: about 6 more lines in the session and 25 in its test.

**13. The three rules.** All kept: no button or operation, no control changed by scrolling, and no new move of the map.

**14. Security.** (a) Changes nothing. (b) Changes nothing. (c) Changes nothing.

**15. The eight points.** 1: agree. 2: agree. 3: agree, once F1 is in. 4: agree, starting from F7. 5: no for the box column, which is cured here; the meaningless box may stay out if 126 says it. 6: agree, with F3. 7: agree. 8: agree, and it is why C4 must change.

## Findings

**F1. BLOCKS. Correctness: W2 on a file with no usable box column.** If the map was not moved since the open, `getLastViewportBbox()` is null. The second request then carries no area and is refused for want of a connection, so W2 stands. With a grid, the pan plans tiles; each carries an area, and `build_sql` refuses it. The advice never helps. Colour by and a Recover reach the same state. Cure: ask for the whole look there too.

OLD:
```
- that a file with no usable box column is cured. Its second refusal has another code (limitation 101).
```
NEW:
```
- that a file with no usable box column is always cured. If the map was moved before the change, the second request carries an area and is refused with another code (limitation 101).
```
OLD:
```
| a pan or zoom tries again | with a tile grid, `onCameraChange` plans tiles; without one, section 2.5 asks for the look |
```
NEW:
```
| a pan or zoom tries again | with a tile grid and a usable box column, `onCameraChange` plans tiles; in every other case section 2.5 asks for the look |
```
OLD:
```
- **With a tile grid:** as today,
```
NEW:
```
- **With a tile grid and a usable box column:** as today,
```
OLD:
```
- **Without one:** its `no-frame` branch calls a new local function, `askRefusedLookAgain`. It asks for the whole first look under the filter in force, with no area. The box of a map that never drew names no place in the data.
```
NEW:
```
- **Without a grid, or where `deps.hasUsableCovering` is false:** while the mark of a refused look stands, `handleViewportChange` calls a new local function, `askRefusedLookAgain`, in place of a plan. It asks for the whole first look under the filter in force, with no area. The box of a map that never drew names no place in the data, and a file with no usable box column refuses every area.
```
OLD:
```
the end plans the view | M4: drop `refused` from the condition in `residencyStatusText`. M5: delete the call in the `no-frame` branch.
```
NEW:
```
the end plans the view. The same request, and no tile, with a grid and no usable box column | M4: drop `refused` from the condition in `residencyStatusText`. M5: delete the call of `askRefusedLookAgain`. M11: drop the `hasUsableCovering` term.
```
OLD:
```
- For a file with no usable box column, the second request is refused with another code, and no sentence follows (limitation 101).
```
NEW:
```
- For a file with no usable box column whose map was moved before the change, the second request is refused with another code, and no sentence follows (limitation 101).
```

**F2. BLOCKS. Correctness of a claim: C4 and the first block on sight.** After W2 and a pan, the first tile fits the camera, and `ingestAndMaybeEstablishFrame` starts a second plan with no act of the user. R1 is that course. The end of a granted look plans tiles, and ends of tiles start queued ones. A right build would falsify C4 and be blocked.

OLD:
```
- **C4.** Nothing asks without an act of the user. One settled move starts at most one plan or one look.
```
NEW:
```
- **C4.** After the second refusal, nothing is asked for until the map reports a changed view that then rests. One such view asks for the refused look at most once. What a granted load starts, such as its view's tiles or the plan of a fitted view, starts as today.
```
OLD:
```
- **C4 is false** if a request goes out with no act of the user, or one settled move starts two looks.
```
NEW:
```
- **C4 is false** if, after the second refusal, the map asks for data before it reports a changed view, or one settled move starts two looks.
```
OLD:
```
1. A request sent by a timer, by the end of a stream, or by a refusal, other than the one request `applyFilter` makes today.
```
NEW:
```
1. A refused first look asked for again by a timer, by the end of a stream, or by a refusal, other than by the one request `applyFilter` makes today. What the end of a granted load starts today is not meant.
```

**F3. Does not block. Evidence: four predictions a right build would miss.** To be entered before the commit.
- A look stopped through SKP `cancel` ends as `ProducerFailed` with `engine.cancelled`, never as Cancelled (`drive` in `adapter_ws.rs`; the note in `App.tsx` says so too).
- E3 refuses the fourth change, which is the fifth load, and the suite today refuses `--at base` for it.
- The held tickets need a request large enough to keep its producer waiting.
- With M2, the replaced look counts as self-cancelled and writes no line, so S-1 goes red.

OLD:
```
every replaced look that still ran has a "superseded" line that says Cancelled |
```
NEW:
```
every replaced look that still ran has a "superseded" line whose end is not Completed; for one already streaming it is `ProducerFailed` with `engine.cancelled` |
```
OLD:
```
| **R0** (`--e3`) | the tester's held run, unchanged | the fifth change is refused | **not refused**; the replaced looks are cancelled |
```
NEW:
```
| **R0** (`--e3`, which the suite then takes at the base too) | the tester's held run: the open, then four changes | the fourth change, the fifth load, is refused | **not refused**; the Console has a `cancel` at ok for each of the four replaced looks. Their connections never answer, so no "superseded" line is due |
```
OLD:
```
The suite asks for four tickets with the page's own `viewport_query`, does not redeem them, and gives them back with `cancel`.
```
NEW:
```
The suite asks for four tickets with the page's own `viewport_query`, does not redeem them, and gives them back with `cancel`. Each asks what the first look asks under `id >= 0`: no area, 10,000 rows. A small result would not do: its producer ends and frees the connection while the ticket still stands.
```
OLD:
```
**VOID:** fewer than four tickets granted;
```
NEW:
```
**VOID:** fewer than four tickets granted; the change not refused in R1 or R2, since the hold had then gone;
```
OLD:
```
(S-1 stays green, T1 goes red)
```
NEW:
```
(T1 goes red, and S-1 with it)
```

**F4. Does not block. Evidence: the mark and C2's second condition.** M9 stays green if any grant clears the mark, and no test holds the term "no view was planned since".

OLD:
```
| What ends it? | a granted request, a new change, `stop`, or the end of the session |
```
NEW:
```
| What ends it? | the grant of its own request (cleared in `askRefusedLookAgain`, not in `issueUntiledQuery`), a plan, a new change (cleared in `reissueUnrestricted`), `stop`, or the end of the session |
```
OLD:
```
two refusals with a filter code: no status, and a pan asks nothing | M8: drop the comparison of the code |
```
NEW:
```
two refusals with a filter code: no status, and a pan asks nothing. Second part: a view is planned while the second request waits, and it is refused for want of a connection: no W2 | M8: drop the comparison of the code. M12: drop the term on a planned view |
```
OLD:
```
The worker tries M-1 to M-7 again and corrects each comment to what is seen.
```
NEW:
```
The worker tries M-1 to M-7 again, and the dropped `wasCurrent` that U-FL2 (d) guards, and corrects each comment to what is seen.
```

**F5. Does not block. Wording: section 2.3.**

OLD:
```
The app asks once for that filter. If that is refused too, sections 2.4 and 2.5 apply.
```
NEW:
```
The app asks once for that filter. If that is refused too, sections 2.4 and 2.5 apply. Colour by, a Recover and the first load of an open make no second request: they apply after one refusal, and the attention strip shows that refusal too, also after a pan has brought the map back.
```
OLD:
```
each is cancelled at the next change; at most the last moments of one or two remain
```
NEW:
```
each is cancelled at the next change; what remains is the last moments of looks just stopped
```
OLD:
```
| 9 | A second window, or the command line, on the same file | nothing here | nothing here | no effect: each open has its own four connections (`Dataset` in `engine/src/dataset.rs`) |
```
NEW:
```
| 9 | A second window, or the command line, on the same file | nothing here | nothing here | no effect: each open has its own four connections (`Dataset` in `engine/src/dataset.rs`) |
| 10 | A look or up to three tiles whose tickets are still being made at the change | each holds one until its ticket arrives and its cancel lands | unchanged | as row 2 |
```

**F6. Does not block. Wording: C3's falsifier meets T4's own course.**

OLD:
```
a settled move sends no request.
```
NEW:
```
a settled move sends no request, unless one is already on its way.
```

**F7. Does not block, since the advisor rules these words later. Correctness of a limit: 126, 101 and 68.** Limitation 126 keeps the sentence that the map fills by itself once the second request is accepted. That is untrue when the map was moved before its first load had ended, and the form removes the advice that covers it.

OLD:
```
If the file has no usable box column, no such sentence stands and a pan does not help (item 101).
```
NEW:
```
Two cases are left, both where you moved the map before the change. If the file has no usable box column, no such sentence stands and a pan does not help (item 101). If the file's first load had not ended, the request for the filter before can be accepted and bring nothing; then apply the change again.
```
OLD:
```
| the last sentence | the code is then another one |
```
NEW:
```
| the two cases left | the second request carries the last view reported (`getLastViewportBbox`): refused with another code, or a box that names no place in the data |
```
OLD:
```
that a pan can load nothing;
```
NEW:
```
that a pan can load nothing, but for the cases just named;
```
OLD:
```
**Limitations 95 and 101** stay as they are.
```
NEW:
```
**Limitation 95** stays as it is. **Limitation 101** gains one sentence, proposed: "If a filter change is refused twice for want of a connection before you have moved the map, a pan or a zoom asks again for at most 10,000 rows." **Limitation 68:** its text stays; its source comment, that a Cancel between a change and the new ticket stops the replaced load, is corrected.
```

**F8. Does not block. Wording: the ceilings.** Five limitations, their text or source comments, make about 18 lines, and F9 adds a file.

OLD:
```
| `KNOWN-LIMITATIONS.md` | 8 | 12 |
| **10 files** | **461** | **624** |

**Stop at 624.**
```
NEW:
```
| `KNOWN-LIMITATIONS.md` | 18 | 24 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (appended note) | 3 | 4 |
| **11 files** | **474** | **640** |

**Stop at 640.**
```

**F9. Does not block. Documentation: ADR-028.** Earlier pieces that changed when the status speaks of a first load left an appended note there. This form names none.

OLD:
```
ADR-006 (operation class) and ADR-018 (cancel vocabulary) are applied, not amended.
```
NEW:
```
ADR-006 (operation class) and ADR-018 (cancel vocabulary) are applied, not amended. ADR-028 gets an appended note, in words the advisor rules.
```
Skeleton. **Context:** a first look refused for want of a connection left an empty map and no sentence. **Decision:** a new first look cancels the one it replaces; such a refusal, with no view planned since, shows the sentence that advises a pan or zoom; the next settled move asks again, by a plan or by the whole look. **Consequences:** ADR-006 class 1; no wire change; no performance claim. **Reopen** if that sentence stands and a settled move asks for nothing, with no request on its way.

## Not established
- Whether old tests stay green, and which mutations turn red: reading only.
- Whether a cancelled look's connection is back before the next request: R4.
- My search for untrue sentences was by pattern, not a full read of the tree.

No call was refused. One earlier search stopped at its time limit and was repeated on narrower paths.

---

*Filed by the custodian as the architect gave it, unchanged.*
