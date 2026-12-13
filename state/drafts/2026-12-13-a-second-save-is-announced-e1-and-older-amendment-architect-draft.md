# A second save is announced (PR 373): E1's pair and "older", Amendment 18, the architect's draft

*Filed by the custodian. The report of the architect (Opus), the draft of the form's Amendment 18, under ADV-2026-12-13-20 item 5 step 2; by the facts script its first call was at 2026-12-13T16:49:18.825Z and its last at 2026-12-13T16:56:19.550Z, on claude-opus-5-5 alone, its calls Read 30, Grep 22, SubagentHandback 1; no call in the main checkout. Filed before the advisor's ruling, at the advisor's ask, so that it can be read; the ruling is filed apart. The report follows byte for byte as handed back, the harness's two-space indent removed.*

---

DRAFT, cut/a-second-save-is-announced @ 478d2222b947a9d73a23de238bc3d785ec96ce89 (code), with main read @ c6265fe00ac7d95a17ec4a4289ef30a60585d642. The draft does five things. E1: one session-ended pair inside CV-K1, with mutation M-A8 and an optional M-A9. "older": item 13's words, pinned at 478d2222, plus one proposed addition for the round's head, where main's `ordered` replaces §0.1's rule. C-A8: one OBSERVED AT line, which adds no check. §7: a class 8 overrun on top of 283 of 280, declared before code; no file joins. Product code: none changes.

## The draft amendment

````text
## Amendment 18 — 2026-12-13 — the custodian's: E1's pair on the session-ended route, and "older", under ADV-2026-12-06-12 items 12 and 13 and ADV-2026-12-13-20 item 5 step 2; before any code of the round

*The architect's draft, ruled by the advisor before any code of the round; the number and date are set at filing. Written after the run at P, both run parts and the confirming read at 478d2222 were seen. Nothing above is edited. Branch code is cited in words at 478d2222b947a9d73a23de238bc3d785ec96ce89, which is not on main, so no hash. Main's code is cited by name at c6265fe00ac7d95a17ec4a4289ef30a60585d642. Rulings are cited by id and item, and this form by section, amendment and item. Two Old texts are byte-copied and marked verbatim. Everything else is paraphrase.*

1. **E1. Class 9 (scope addition) on ADV-2026-12-06-12 item 12, declared before its code.**
   (a) **Where.** In `frontends/shell/src/conditions/ConditionView.test.tsx`, inside CV-K1's `it`: after the new-element half's last assertion (line 214 at 478d2222) and before the `it`'s closing line (line 215). The `it`'s name and its two halves are unchanged. The pair runs after them, kept half first.
   (b) **Kept half, session-ended route.**
       - It takes `conditionOn("session-ended", 1)` and `conditionOn("session-ended", 2)`, both through the real reducer.
       - It asserts that the second has the first's id and `occurrences` 2.
       - It renders each in the strip in turn and asserts that the element is the same node: "session ended: the same id raised again keeps its element".
       - The refusal root's S-5 assertion has no counterpart here, because the session-ended root renders no S-5 line.
   (c) **New-element half, session-ended route.**
       - Through the real reducer: `opened` of the file's generation `R`, then one `raise` on route `session-ended`, target resource, under `R`. Then `opened` of a second generation, and the same `raise` with the same display under it. Next-open is the only end this route has, and App raises the route with that shape.
       - It asserts that the second condition's id differs from the first's, and that its first display equals the first's.
       - It renders the first in the strip, holds the element, renders the second, and asserts:
         - the held element is not connected ("session ended: the held element is gone from the document");
         - the strip holds another element ("session ended: the strip holds another element");
         - that element holds a `[role="alert"]`, the owner's block, as C-R1's session-ended role test reads it, since the session-ended root carries no role of its own.
   (d) **M-A8: the key removed from the session-ended root alone.**
       - Old, line 60 of `frontends/shell/src/conditions/ConditionView.tsx` at 478d2222, verbatim:
         ```
             return <div key={condition.id} className="canvas-session-ended">{shown.kind === "refusal" ? <RefusalBlock refusal={shown.refusal} /> : shown.text}</div>;
         ```
       - New:
         ```
             return <div className="canvas-session-ended">{shown.kind === "refusal" ? <RefusalBlock refusal={shown.refusal} /> : shown.text}</div>;
         ```
       - Predicted by reading, not from a run: CV-K1 fails at "session ended: the held element is gone from the document", `expected true to be false`. With no key, the second render keeps the first's `div`.
       - The existing halves pass under M-A8, because the `canvas-refusal` root keeps its key.
       - The records of M-A1 and M-A2 stay true: each fails at an assertion that comes before the pair.
   (e) **OPEN for the ruling: the kept half's own mutation.**
       - (i) **M-A9:** the key ``${condition.id}:${condition.occurrences}`` on the session-ended root alone. Its Old is (d)'s Old. Its New is that line with `key={condition.id}` replaced by that key. Predicted by reading: CV-K1 fails at "session ended: the same id raised again keeps its element".
       - (ii) **None:** the kept half is a guard.
       - Item 12 names one mutation, so (i) adds one. The architect's reading is (i).
   (f) **Records.**
       - Above the `it`, after M-A2's OBSERVED AT line (line 182 at 478d2222), each mutation gets a RECORDED MUTATION line and an OBSERVED AT line, in the form of lines 179 to 182: the `it`'s name, the mutation's id in brackets, the change and the expected failure; then the full commit id, FAILED, the name, the AssertionError's text as run, and "Reverted after observing."
       - The commit observed is the round's commit that holds the pair. The record lines come in the next commit.
   (g) **No red commit is owed.** The key stands at 478d2222, so the pair is green when it lands, and M-A8 shows that it can fail.
   (h) **H1.** Before this round, H1 was discriminated for one root, the `canvas-refusal` root (the confirming read at 478d2222, its section "E1: the key on the session-ended root has no test").
       - After the round, under (e)(i), both of H1's clauses are discriminated for both roots.
       - Under (e)(ii), only the new-element clause is discriminated for both roots.

2. **"older"** (ADV-2026-12-06-12 item 13).
   (a) The exact rule is §0.1's (Order, its first sub-bullet). §1's May-not-claim line on an older condition, and OPEN-A6's title, are read with it: a refusal (urgency 2) or session ended (urgency 1) holds the strip's top over a save's line whatever its age, and "older" is exact only of urgency 3. Nothing shipped changes, and no line of the form above §10 is edited.
   (b) **For the ruling, beyond item 13.**
       - §0.1's rule is the rule of `ordered` at 478d2222. That is a historical pin.
       - At the round's head, main's `ordered` stands (milestone 5's Amendment 16 item 3, OPEN-B1 (b)), and the tree is authoritative. There, a save's first line is the strip's top when:
         - no condition of urgency 1 or 2 stands for the open; and
         - no condition of another urgency-3 route was first raised after that save's lines.
       - So no older notice holds it.
       - §1's line and OPEN-A6's title are read with this rule at the round's head.
       - §9c's first question is answered by that ruling.

3. **C-A8** (ADV-2026-12-13-20 item 2).
   - **The observation.** At the round's commit that holds the pair, C-A8's recorded mutation is applied once more: in `ordered` (`frontends/shell/src/conditions/conditions.ts`), urgency 3 is ordered by `seq` alone. C-A8 runs, and the mutation is reverted before any commit. `conditions.ts` is unchanged at every commit (§8 item 2).
   - **The record line.** One line goes in `frontends/shell/src/App.conditions.test.tsx`, directly under C-A8's OBSERVED AT 12f326aa line, in that line's form: OBSERVED AT, the full commit id, the date, FAILED, the test's name, the failing assertion's text, "Also failed" where any, and "Reverted after observing." It adds no check.
   - **Predicted by reading.** C-A8 fails at "the save's first line is the top", and what it received is the reopen notice's first 24 characters.
   - **If it does not fail.** If the mutation does not fail C-A8 at that commit, that is a finding: the worker stops, commits none of the round's records, and it goes to the advisor.

4. **§7.**
   - **No file joins.** `ConditionView.test.tsx` and `App.conditions.test.tsx` are already among §7's seven paths, so item 1's class 9 adds no path.
   - **The count at the round's head** is §7's second command: `git log --first-parent --no-merges --numstat f64fac32f3c75da5b4ea57e5b38eee89b92ec22a..<round head> --` over the seven paths. It counts no merge commit: neither 478d2222 nor the main-in's merge, as long as that merge's first parent is 478d2222.
   - **The main-in's hand commit** (ADV-2026-12-13-20 item 5 step 1):
     - item 2's line is on a §7 path and counts, named apart as Amendment 15 item 7 names the merge's hand lines;
     - item 3's two texts are in the walkthrough, a record outside the count.
   - **Class 8 (budget overrun, §7 not edited), declared now, before the round's code.** The count was 283 of 280 at 478d2222 (Amendment 15 item 7). Each line that the hand commit and the round add on §7's paths adds to that overrun. §7 is not edited, and nothing is cut or packed to fit. The figure is the custodian's, by git, at the head where the run at P is made, in the amendment of ADV-2026-12-13-20 item 5 step 6.

5. **Product code.**
   - No line of product code changes in the round.
   - M-A8 (and M-A9 if ruled) and C-A8's mutation are each applied alone, observed, and reverted before the round's commits.
   - The round changes `ConditionView.test.tsx`, `App.conditions.test.tsx` and this form, and nothing else.

6. **What follows the ruling.**
   - Commit 1, `ConditionView.test.tsx`: item 1's pair.
   - At commit 1: M-A8 (and M-A9 if ruled) and C-A8's mutation are each observed alone and reverted.
   - Commit 2:
     - `ConditionView.test.tsx`: item 1 (f)'s record lines;
     - `App.conditions.test.tsx`: item 3's one line.
   - At the round's head: the cite check and the shell's `npm run verify`, green.
   - Then, in this order:
     - ADV-2026-12-13-20 item 5 step 4, with ADV-2026-12-06-12 item 14, at the time set by ADV-2026-12-13-21 item 3;
     - the second main-in and its read (ADV-2026-12-13-21 item 3);
     - step 5;
     - step 6.
````

## Clause checks (code read head 478d2222 unless marked main)

- The pair's place, after line 214 and before line 215; the kept half runs first. The CV-K1 `it` is lines 183 to 215 of `frontends/shell/src/conditions/ConditionView.test.tsx`; its kept half is lines 184 to 189.
- `conditionOn` mints through the real reducer, with a resource target for session-ended: lines 84 to 93 of the test file (line 87 for the target).
- The kept half's second condition has the same id and `occurrences` 2: in `frontends/shell/src/conditions/conditions.ts`, `raise` matches the same key at lines 142 to 153. Line 90 of the test file repeats the same `base` each time.
- The session-ended root renders no S-5 line and no role: lines 58 to 60 of `frontends/shell/src/conditions/ConditionView.tsx`. `RefusalBlock` carries `role="alert"`: line 32 of `frontends/shell/src/admission/RefusalBlock.tsx`. C-R1 reads the role this way: lines 140 to 144 of the test file.
- Next-open is the route's only end, and `opened` ends other generations: lines 46 and 184 to 186 of `conditions.ts`. App raises the route with a resource target and the open's generation: line 1525 of `frontends/shell/src/App.tsx`, with a once-per-generation guard at line 1521.
- M-A8's Old is line 60 of `ConditionView.tsx` and occurs once (line 63 differs). Both roots are keyed: lines 60 and 63.
- Under M-A8 the held element stays connected. The test renders one `ConditionView` per root (lines 107 and 108). With no key, the unkeyed `div` keeps its node, which is M-A1's observed mechanism (line 180).
- The M-A1 and M-A2 records stay true. M-A1 fails at line 211 and M-A2 at line 188, both before the pair. Records: lines 179 to 182.
- The record form: lines 179 to 182 of the test file, and line 516 of `App.conditions.test.tsx` at main.
- §0.1's rule matches `ordered` at 478d2222: lines 215 to 218 of `conditions.ts`. The urgencies are at lines 45 to 53.
- Main's `ordered` (route recency within urgency 3): lines 215 to 227 of `conditions.ts` at main, and milestone 5's form, Amendment 16 item 3.
- C-A8's record and its current assertion: lines 515 to 528 of `App.conditions.test.tsx` at main.
- The 24 characters: `SAVED_NOTICE` is line 30 of `frontends/shell/src/project/saveProject.ts` (22 characters), and the time suffix is `" ("` (line 49), so the expected slice is 24.
- Both test files are §7 paths: the form's §7 table, lines 284 to 293 at main.

## Findings

- **F1. Correctness (a claim the record would make about the code). Its correction changes no code.**
  - ADV-2026-12-06-12 item 13 is ruled at 478d2222 and says the amendment states that "the exact rule is the one in §0.1". That clause is true at 478d2222 and untrue at the round's head.
  - The round's head holds main's `ordered`, from milestone 5's OPEN-B1 (b), where the newest urgency-3 route comes first. There, an older notice no longer holds the top over a save's line.
  - My draft keeps item 2 (a) as ruled, pinned to 478d2222, and puts the round's-head rule in 2 (b) for the advisor. I propose no words for the ruling.
  - The rest of item 13's premise (refusals and session ended hold the top whatever their age) stays true under main's order.
- **F2. Architecture. Test-only; no product code.**
  - Item 12, and ADV-2026-12-13-20 item 5 step 3, name one mutation. M-A8 cannot fail the kept half.
  - H1's kept clause on the session-ended root therefore needs M-A9 to be discriminated. Item 1 (e) leaves this OPEN.
  - Under (ii), the brief's "each added check's mutation" does not hold for the kept half.
- **F3. Documentation. No code.** Main's OPEN-B1 (b) answers §9c's first question. §9c stands as written, a historical record, and item 2 (b) names this.
- **F4. Evidence. Named only; no change.**
  - The session-ended key is observable only when the strip's top passes directly from one session-ended condition to another with a new id. Any transition involving a keyed `canvas-refusal` root remounts anyway, because the keys differ.
  - That transition needs a new open in between. Whether ordinary use reaches it without the top slot rendering nothing in between (line 2541 of App.tsx) was not established by reading.
  - H1 is a claim about the component, and no §1 claim rests on this.
- **F5. Documentation. Its check changes no code.** §7's second command excludes main's commits only if the main-in merge's first parent is 478d2222. Item 4 says so, and the custodian checks it by git.
- **Agreement.** I checked E1 myself and it is true at 478d2222. CV-K1 renders only stream-terminal and save-notice, and both use the `canvas-refusal` root (lines 185 to 214 of the test file; line 63 of `ConditionView.tsx`).

No call was refused.
