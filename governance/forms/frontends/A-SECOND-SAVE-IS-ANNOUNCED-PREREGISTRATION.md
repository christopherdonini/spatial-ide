# A second save of the project is announced, and something true on the screen differs from the last save's (PLAN node `a-second-save-is-announced`, proposed): preregistration, full form

**Path proposed:** `governance/forms/frontends/A-SECOND-SAVE-IS-ANNOUNCED-PREREGISTRATION.md`. The node id is proposed, and the custodian adds the node.

**Authority** (the advisor's rulings under the human's delegation of 2026-11-13, cited by id and item; none is reproduced, and none is the human's words):
- ADV-2026-11-26-08:
  - item 3 places A, sets its base and its two musts, and makes its OPEN items;
  - item 4 sets the order;
  - item 6 applies as ADV-2026-11-26-15 item 7 changes it.
- ADV-2026-11-26-15 item 4 (no held piece merges into main until the sitting's checkout stands) and item 7 (A does not go into `release/v0.2`).
- ADV-2026-11-26-17 item 1 (this form is the architect's; lead-data's draft is an input).
- ADV-2026-11-26-19, items 2 to 5 and 7 (what may run, and when).
- ADV-2026-11-26-25, items 1 to 12 (OPEN-A1 to OPEN-A8 ruled, the runs, the ceiling, the strings and the merge check), and ADV-2026-11-26-24 items 2 and 5, which its item 9 applies to A.
- **Evidence, not Authority:**
  - the read that found A, `state/consults/2026-11-26-part-ad-findings-a-b-c-architect-read.md`, "Finding A" (sha256 67e7eee89ca2a2d2b9d5b8dfcafca221c2ed261a66b3efe83b8e06851130c25a, as ADV-2026-11-26-08 names it);
  - lead-data's draft, which the custodian files as an input at `state/drafts/a-second-save-is-announced-form-input-lead-data.draft.md`. As handed back it was 31721 bytes, sha256 9d222216d677dd8e791bdcf267698dd3725ffc7807083ec3d7a5ff7ec9a155ec. It was drafted outside lead-data's definition, on the advisor's ruling. Every claim taken from it was read again at the base below.
- **The reuse index.** The custodian ran `node tools/reuse.mjs save status announced` in the read-only reuse clone at 89bbac37. It exited with status 1 and printed, byte for byte as the custodian records it:
  `No prior art recorded for "save status announced". Research it before planning an implementation.`
  This form records the miss. Its research is §0's reading of the code. Nothing is ported, and nothing in the shell formats a clock time today (a search of `frontends/shell/src` for `toLocaleTimeString`, `getHours(`, `Intl.DateTimeFormat` and `toLocaleString(` finds only a byte count in `publish/PublishPanel.tsx`).

**Drafted by:** the architect, on the custodian's brief. I have no Bash, and I ran, built and launched nothing.
- **The code** was read at 7dbf2f3e635db418d4a6cc0c24a66970939eff59. That is a local merge commit that is never pushed: PR A's head 806ad30843269f8012ec1d89f0224703a8078ad7 with PR 365's head 639a96cc25873c99d606b4d75541bd8f3de37543, merged with no conflict. A reader recreates its tree by that merge.
  - Every "line N" below is a line of that tree. It is written in words, not as a `path:line` token, because the commit is not on main. No span hash is pinned. Each is a historical pin, and for the code, the build base recorded under §9a is authoritative.
  - Paths are under `frontends/shell/src/` unless they begin `e2e/` or `MANUAL-WALKTHROUGH.md` (under `frontends/shell/`) or are rooted.
- **The forms and docs** were read at main c28c8cf10a5b616af3ce660d13b1478d90e4ea08: milestone 5's form, the partitioned-ordinal form, the colour-by-refill form, the text-id form and the identity route's form. By the custodian's git, none of the first three changed between c28c8cf1 and a85e0556d7bd3dd57f38f704e70e5709c02d73bb. The others are cited by section only.
- **Quotes** marked verbatim are byte-copied from the Read output, and a sub-line span says so. Everything else is paraphrase.

**Committed before any code.** Append-only once committed. An amendment written after any outcome has been seen says so in its first line.

**Gating: full form, both gates.** The rules at the base:
- `governance/AUTONOMY.md` §21a puts "any property currently under test" under full gating, and this piece changes two such properties:
  - that a second save's notices equal the first save's (C-A6, `App.conditions.test.tsx` line 511);
  - that C-E2's saved line is exactly `SAVED_NOTICE` (`e2e/conditions.mjs` line 134).
- §21c's threshold excludes new user-visible behaviour, and this piece adds some. §7's estimate is also over 150 lines.
- The template's Round 25 additions, item (e): the `Out-of-scope` line at dispatch would name a guarantee as touched, so the full form applies from dispatch.
- ADV-2026-11-26-08 item 3 rules a full form with both gates.
- The form gates are a fresh architect and the reviewer.

**Base:** see §9a. In short, the base is PR A's head at the commit where its reviewer passes its second attempt, once PR A has taken PR 365's head in. PR 366's head joins by a merge commit only if the piece changes `App.tsx`. It does not (ADV-2026-11-26-25 item 2), so PR 366 does not join.

**Merge:**
- Into main, in its turn, after PR A and PR 365 (ADV-2026-11-26-08 item 3). PR 366 does not join (ADV-2026-11-26-25 item 2).
- By a merge commit, never a squash, so that the commits named by the RECORDED MUTATION lines and commit T (§4) stay reachable from main.
- Not into `release/v0.2`. Whether v0.2 carries A stays the human's (ADV-2026-11-26-15 item 7).
- No merge into main until the sitting's checkout stands with its filed start (ADV-2026-11-26-15 item 4), and none while the human's app runs from the main checkout (ADV-2026-11-26-19 item 4).
- If v0.2 goes without A, the KNOWN-LIMITATIONS words for A are the advisor's, in the candidate (ADV-2026-11-26-08 item 6, which ADV-2026-11-26-15 item 7 leaves standing). This piece writes no such words.

## §0. Disclosure

Reasoned from code. Nothing was run, built or launched.

**0.1 What a second save does at the base.**
- **The saver.**
  - A dataset that is already in `saved` gets no picker (`project/saveProject.ts` line 104).
  - A confirmed reply answers the list built at lines 115-121. Its first entry is the constant at line 27, verbatim: `export const SAVED_NOTICE = "The project was saved.";`
  - When the reply's two judgments are the same as the first save's, the list is the same.
  - A click while a save is in flight answers `null` (line 98, sub-line, verbatim: `if (inFlight) return null;`). App then dispatches nothing (`App.tsx` line 2249).
- **App** dispatches one `replaceBatch` on the save-notice route (`App.tsx` lines 2249-2257).
- **The store** ends that route's conditions for the target and generation once, then raises each display (`conditions/conditions.ts` lines 187-203). Each raise mints a new id (line 156, sub-line, verbatim: ``const id = `condition-${state.nextId}`;``) with `occurrences` 1 (line 166). So the second save's conditions have new ids and no S-5 line.
- **The strip.**
  - App renders the top through `ConditionView`, with no key (`App.tsx` line 2541).
  - StudioLayout wraps each slot in a `Fragment` keyed by the slot's own id (`layout/StudioLayout.tsx` lines 388-391).
  - Neither of ConditionView's two roots carries a key (`conditions/ConditionView.tsx` lines 58 and 61). In the strip the root carries the alert role (line 61, sub-line, verbatim: `role={place === "strip" ? "alert" : undefined}`).
  - Paraphrase of React's reconciliation (reasoned, not run): at every level the element has the same type and no key, so the old DOM node is kept. Its class, its role and its text are the same, so nothing is written to it. The strip shows no change, and no alert element is inserted (H0).
- **Problems.** Every row is keyed by the condition's id (`conditions/ProblemsTab.tsx` lines 23 and 27), so a save makes new row elements. No row carries the alert role (milestone 5's form, §2.3's DOM rule).
- **Order.** `ordered` sorts by urgency, then by first raise (`conditions.ts` lines 216-218), and the strip shows the first (lines 221-224).
  - A save's first line is therefore the strip's top only when no condition of a lower urgency number, and none of urgency 3 raised earlier, stands for the open.
  - Ordinary use reaches such older notices: a reopen notice (`App.tsx` line 1267; its route ends only at the next open, `conditions.ts` line 52), or a record notice (`App.tsx` lines 887-895). See OPEN-A6 and §9c.
- **The kernel's reply** carries `project`, `history_mark` and `project_relative` only (`skp/types.ts` lines 365-369). It has no time and no per-save mark, and A adds neither.

**0.2 Who reads the saved line at the base.** I searched `frontends/` for `SAVED_NOTICE`, `The project was saved`, `save-notice` and `e2eSaveProjectToFolder`.
- `project/saveProject.test.ts` lines 64-65, 94-95, 111, 114, 121 and 150.
- `App.save.test.tsx` line 199.
- C-A6, `App.conditions.test.tsx` lines 489-513: lines 499, 501 and 511 assert the words, and line 512 asserts that no occurrence is counted.
- C-E2: `e2e/conditions.mjs` reads `SAVED_NOTICE` from the source by name (lines 76-82), finds it among the notices at line 131, and compares it exactly at lines 134 and 153.
- The walkthrough: AD1 (`MANUAL-WALKTHROUGH.md` line 2030), AE2 (line 2060) and AF3a (line 2086).
- **Not readers:**
  - `e2e/project.mjs` reads S18 by name (lines 372-391) and prints the save notices only in an error message (line 274);
  - `e2e/colour.mjs` (lines 201-202), `e2e/reopen.mjs` and `e2e/second-open.mjs` save through the hook and assert only its answer.
- Whether a test outside Scope holds a strip element across a change of the top was not searched exhaustively (H2).

**0.3 The base is not yet PR A's final head.**
- Milestone 5's Amendment 12 is written before code, and none of its changes stands at 7dbf2f3e:
  - `e2e/conditions.mjs` lines 5, 17, 18 and 155-159 still hold the text that its items 3 and 4 (d) replace;
  - `e2e/README.md` line 929's last sentence is item 4 (f)'s Old text;
  - a search of `frontends/shell` finds no C-U6b and no N8-G.
- PR A's remaining work lands these. A's build base is therefore PR A's head after that work (§9a), and every line cited here is read again there (I4).

**0.4 Hypotheses**, each with its discriminator:

| ID | Hypothesis | Discriminator |
|---|---|---|
| H0 | At the base, a second save leaves the strip's save-notice element as the same DOM node, with the same text. | A-A1, CV-K1's new-element half and E-A1, each red at commit T (§4) |
| H1 | `key={condition.id}` on ConditionView's returned root makes a condition with a new id a new element, and keeps the element when the same id's `occurrences` rises. | CV-K1, both halves |
| H2 | No test outside §7's Scope depends on a strip or row element surviving a change of the condition's id. | the whole shell vitest run at the head (I2) |
| H3 | The recorded base changes none of §0.1's lines in shape. | the re-read before code (I4) |

**0.5 Impact read.** Nothing under `engine/`, `kernel/`, `protocol/` or `frontends/shell/src-tauri/` is changed or needed (I6). No owner index changes.

## §1. What this preregistration may and may not claim

**May claim**, each only as far as §4 tests it:
- a save's line in the strip is a new DOM element at each save, and carries the alert role. In Problems, rows are keyed by the condition's id at the base already (`conditions/ProblemsTab.tsx` lines 23 and 27); this piece neither changes nor tests them;
- each save's first line (S3, S4, S23 or S7) ends with the time of day at which the shell had that save's outcome, by the machine's local clock, as `HH:MM:SS` on the 24-hour clock (ADV-2026-11-26-25 item 1); two saves whose times, as the machine's local clock reads them, fall in different seconds of one day therefore show different first lines. The bounds, accepted by item 1: two saves whose outcomes fall in one clock second show the same text, in new elements; a clock set back can show an earlier time; the time is when the shell had the outcome, not when the file was written;
- no S-5 line and no occurrence count for a save.

**May not claim:**
- that a screen reader announces the line. No test here establishes it. AD1 does not ask for it to be observed (ADV-2026-11-26-25 item 3);
- that a save's line shows in the strip when an older condition holds the top (ADV-2026-11-26-25 item 6; §9c);
- any duration, elapsed time or progress figure (ADR-018). The time of day on a save's first line is the machine clock's reading, not a duration;
- that the time shown is when the file was written. It is when the shell had that save's outcome (ADV-2026-11-26-25 item 1);
- any `docs/08` figure;
- anything on macOS or Linux above L1.

**Other commitments:**
- No edit under `protocol/`, `kernel/`, `engine/` or `src-tauri/`, and none to `conditions.ts`, `ProblemsTab.tsx` or `StudioLayout.tsx`. None to `App.tsx` either (ADV-2026-11-26-25 item 2).
- No dependency and no lockfile change.
- ADRs are cited and none is amended: ADR-006 (no operation's class changes; the save's class is the B2-1C form's, unchanged) and ADR-018.
- The B2-1C form is not amended.
- Every shown string is the advisor's: ADV-2026-11-26-25 item 1's four lines (§2.5).

## §2. The change

**2.1 Must 1: new elements** (`conditions/ConditionView.tsx`). Each of the two returned roots, the session-ended `div` (line 58) and the `canvas-refusal` `div` (line 61), carries `key={condition.id}`.
- A condition with a new id is then a new element wherever ConditionView renders it. The strip's alert element is one of those.
- The same id raised again (`occurrences` rising, which shows S-5) keeps its element.
- This reaches every route (ADV-2026-11-26-25 item 4). A refused step's new record notice also becomes a new element.
- The file's doc comment (lines 4-11) gains one sentence saying so, in the worker's words.
- No `App.tsx` line changes for this.

**2.2 Must 2: what differs** (`project/saveProject.ts`), as ADV-2026-11-26-25 item 1 rules: the time, on the first line of every save's batch.
- The machine's local clock is read once per save, when the saver has that save's outcome: at the no-view return (line 101), at the picker's failure (line 108), after `deps.save` resolves (line 113), and in its catch (line 123). It is formatted from `Date`'s local getters as `HH:MM:SS`, two digits each, on the 24-hour clock, with no locale form. The batch's first line (S3, S4, S23 or S7) is item 1's line for it, with that time; no other string of the saver changes. A cancelled picker (line 110) still answers no lines.
- No count of saves is kept: (b) and (c) are not taken (item 1).
- The fixed words stay in the existing exports (`SAVED_NOTICE`, `notSavedNotice`, `NO_VIEW_NOTICE` and `FOLDER_HOLDS_PROJECT_NOTICE`), and the time's form is one exported function that the saver calls, so that tests and the driver read the fixed words by name as `e2e/conditions.mjs` lines 76-82 read `SAVED_NOTICE` today.
- No option or dependency is added for tests. Tests set the clock with vitest's fake `Date` alone (`vi.useFakeTimers({ toFake: ["Date"] })`). In the App tests it is installed before the open and only moved forward, so that the viewport throttle's `Date.now()` (`streaming/viewportStreamManager.ts` line 170) never reads a time before its last query.
- The doc comment at lines 15-16 names ADV-2026-11-26-25 item 1 as the source of the four first lines and states item 1's bounds in the worker's words: two saves whose outcomes fall in one clock second show the same text, in new elements; a clock set back can show an earlier time; the time is when the shell had the outcome, not when the file was written. It claims nothing beyond them (§8 item 7).

**2.3 Not used.** S-5 is not used for a save. A save keeps `occurrences` 1 through `replaceBatch`, and C-A6's no-occurrence assertion (`App.conditions.test.tsx` line 512) stays.

**2.4 The control while a save runs** (OPEN-A2).
- Out (ADV-2026-11-26-25 item 2): a click while a save is in flight still changes nothing, and `App.tsx` is not changed.

**2.5 Strings.** None is drafted here, and none is reproduced: each is the advisor's, carried by reference.
- S3, S4, S23 and S7 are the four first lines of ADV-2026-11-26-25 item 1, byte for byte, with `{time}` and `{message}` filled as that item says. No other string of the saver changes.
- The walkthrough's seven spans are item 3's Old and New texts, byte for byte: four in AD1, one in AE2 and two in AF3a. They are walkthrough words, not shown strings.

No string carries the `[P6 placeholder]` mark (item 11). The merge check compares item 1's four lines and item 3's seven New texts with the diff byte for byte (item 12). Item 3's New texts stand in the walkthrough's diff as they are. Item 1's lines are composed, so for each the check reads the line as the saver builds it at the head: the export's fixed words (`SAVED_NOTICE`, `notSavedNotice`'s words before the message, `NO_VIEW_NOTICE`, `FOLDER_HOLDS_PROJECT_NOTICE`), then the text the diff adds around the message and the time; it compares that with item 1's line byte for byte, with `{message}` and `{time}` standing for the values.

**2.6 Seams** (the seam rule; each consuming side's interface was read at the base).
- **App to ConditionView, through the store's ids.**
  - The props are `{ condition, place, onDismiss }` (`ConditionView.tsx` line 54), and `Condition.id` is the store's (`conditions.ts` line 76).
  - Proven from the real App by A-A1, and in the real app by E-A1.
- **The saver to App.** `ProjectSaver.save` answers `readonly string[] | null` (`saveProject.ts` line 67), and App maps each string to a display (`App.tsx` line 2256). That interface is unchanged. Proven by SP-T1, A-A1 and E-A1.
- **The driver to the source.** `e2e/conditions.mjs` reads the exported words by name. Proven by E-A1 at the head; a missing export makes the run VOID (line 80's pattern).
- There is no `pub` item, prop, option or callback without a product caller. The exported words are used by the saver itself.

**2.7 Portability (R3).**
- The time comes from `Date`, owned by the shell:
  - Windows is supported;
  - macOS and Linux are L1, by unit tests that set the clock and never compare a literal clock string, so the CI's time zone does not matter;
  - the form is fixed, `HH:MM:SS` on the 24-hour clock from `Date`'s local getters, so it reads the same on every OS; no locale form is used (ADV-2026-11-26-25 item 1). The value follows the machine's time zone and clock.
- Nothing else is OS-dependent.
- No path, chord or adapter is new.

## §3. Fixtures, with outcomes declared in advance

- E-A1 runs inside C-E2, on its scratch copy of `100k-happy-path.parquet`, which is hashed before and after (`e2e/conditions.mjs` lines 119 and 161-163). Predicted: unchanged.
- `--fixture` (lines 35-36) names a copy that already stands, so that no kernel test regenerates it.
- Unit tests use no fixture.

## §4. Tests, and one mutation per new test

**Commits and the red rule.**
- Commit T adds the new tests and nothing else. Their red assertions need no export that the base lacks.
- Commit P adds the product change, the template-equality assertions and the changes to existing tests.
- "Red at the base" means red at T, by the assertion named. A red that is an import, type or reference error is not a red (§8 item 10).

**New tests:**
- **CV-K1** (`conditions/ConditionView.test.tsx`): `it("CV-K1: in the strip, a condition with a new id and the same display is a new element; the same id raised again keeps its element", …)`.
  - The new-element half: two `replaceBatch` events on the save-notice route with equal displays, through the real reducer, give two ids.
    - The file's `conditionOn` (lines 85-93) always mints `condition-1` from a fresh state, so this half cannot use it.
    - It renders the first in the strip, holds the element, then renders the second. It asserts that the held element is not connected and that the new one carries the alert role.
    - Red at T.
  - The kept-element half: `conditionOn("stream-terminal", 1)`, then `conditionOn("stream-terminal", 2)`. Both have the same id. It asserts that the element is the same node and that S-5 shows. This half is a guard, green at T and at P. It runs first in the `it`, so that its green at T is observed before the new-element half fails.
- **SP-T1** (`project/saveProject.test.ts`): `it("SP-T1: two confirmed saves of one open answer saved lines that differ, each carrying its own save's fact", …)`.
  - The first assertion is that the two first lines differ. Red at T.
  - At P it also asserts each line against the exported template, at its set clock.
  - Its two clocks are built from local components, `new Date(2026, 10, 26, 23, 4, 5)` and the second after it. At P it also asserts that the time in brackets matches `^\d{2}:\d{2}:\d{2}$` and that its three fields, read as numbers, equal the set clock's `getHours()`, `getMinutes()` and `getSeconds()`. That proves the 24-hour clock, and the two digits of the minutes and the seconds, with no literal clock string (§8 item 9); SP-T2 proves the hours' two digits. It tells local getters from UTC ones only on a machine whose zone is not UTC.
- **A-A1** (`App.conditions.test.tsx`, through the real App and the `e2eSaveProjectToFolder` hook): `it("A-A1: a second save's saved line is a new element in the strip with the alert role, its text differs from the first save's, and no S-5 line stands", …)`.
  - It sets the clock to two different seconds.
  - It holds `.attention-strip .save-notice` before the second save. After the save it asserts:
    - the held element is not connected;
    - the strip's `.save-notice` is another element, with the alert role;
    - its text is not the first save's;
    - no `.condition-occurrences` stands.
  - Red at T at the not-connected assertion, the first it reaches: vitest ends the `it` there, so at T the differs assertion is red in SP-T1 and E-A1, and A-A1's own differs assertion is shown able to fail by M-A3.
- **E-A1** (`e2e/conditions.mjs`, step 1b, between C-E2's steps 1 and 2).
  - The step first waits within the suite's bound until the page's clock reads a whole second later than the step's own first reading of it, which follows step 1's. That wait is a harness bound on readiness, not a timing. Step 1 is not changed at T.
  - It takes a Playwright `ElementHandle` to `.attention-strip .save-notice` (`page.$`; Playwright's page, `e2e/lib.mjs` line 27).
  - It saves again through `e2eSaveProjectToFolder` with step 1's folder. Any answer other than `"not-asked"` makes the run VOID. It then reads every 200 ms, within `WAIT_TIMEOUT_MS` (a harness bound on readiness, not a timing), until the held element is no longer connected. That wait throws no `Void`: if the element is still connected at the bound, the not-connected check records FAIL with the last reading, and the step goes on to its other checks, which read after the wait (as milestone 5's Amendment 12, item 3, does for step 4). No wait of this step ends the run VOID on the change under test, so its red at T is a FAIL, never a VOID.
  - It checks, each by name:
    - the held element is no longer connected, and the strip's top `.save-notice` carries the alert role;
    - its text differs from step 1's line;
    - no `.condition-occurrences` stands.
  - E-A1's text is the same at T and at P (§9a). The time's form is checked at P in step 1, whose checks change at P (lines 131 and 134): its line begins with `SAVED_NOTICE`'s words, read by name, and ends with a time in brackets in item 1's `HH:MM:SS` form, matched by pattern and never by a literal time (§8 item 9). At P, step 3 (line 153) reads the second save's line where it reads the saved line.
  - Red at T at the first two checks, from the real app: save twice, and assert what changed (ADV-2026-11-26-08 item 3).
- **A-S1** is not added (ADV-2026-11-26-25 item 2).
- **SP-T2** (`saveProject.test.ts`; ADV-2026-11-26-25 item 1's (ii)): two refused saves with the same kernel message, at two set seconds, answer first lines that differ. That assertion is red at T. Its two clocks are built from local components, `new Date(2026, 10, 26, 9, 4, 5)` and the second after it, and at P its check of the time's form is SP-T1's pattern and field assertion, which proves the hours' two digits. At P it also asserts each line against `notSavedNotice` and the time's form at its set clock, and adds one case: a picker that throws (line 108) answers a first line that carries the time at its set clock, asserted against `notSavedNotice` with the picker's message and the time's form.

**Mutations.** Each is applied alone, the named test is run, the failure is recorded by name with the commit beside the test (a RECORDED MUTATION and an OBSERVED AT line), and the mutation is reverted. `scripts/plan/verify-mutation.mjs` at `a5d8b8b` checks only that a mutation is recorded; it observes nothing (the template's Round 25 additions, mutation-observation wording). A mutation that does not fail where it is predicted goes to the advisor, and nothing is changed to make it fail.
- **M-A1:** the key removed from the `canvas-refusal` root. Fails CV-K1 (new element) and A-A1 (not connected). It is unit-only for E-A1 (ADV-2026-11-26-25 item 7): E-A1's red at T is the proof that its check can fail.
- **M-A2:** the key becomes `` `${condition.id}:${condition.occurrences}` ``. Fails CV-K1 at the kept-element half.
- **M-A3:** the clock is read once when the saver is created. Fails SP-T1 and A-A1 at their differs assertions. Unit-only for E-A1, whose red at T already shows that check failing.
- **M-A4:** not used (A-S1 is not added).
- **M-A5:** the not-saved line with the kernel's message (S4) carries no time. Fails SP-T2 at its differs assertion.
- **M-A6:** the time's hours are taken modulo 12. Fails SP-T1 at its field assertion at P.
- **M-A7:** the picker's failure line (line 108) carries no time. Fails SP-T2 at its picker case at P.

**Existing tests changed** at P, each to the ruled line at its set clock. No assertion is removed or loosened.
- `saveProject.test.ts` lines 64, 65, 94, 95, 111, 114, 121 and 150. Lines 132 (S4) and 138 (S7) too, and `App.save.test.tsx` line 213 (S23).
- `App.save.test.tsx` line 199.
- C-A6, `App.conditions.test.tsx` lines 499, 501 and 511. Its two saves keep one set clock, so its equality still holds.
- `e2e/conditions.mjs` lines 76-82, 131, 134 and 153, and its header (line 5 and lines 11-18, as PR A leaves them).

**Kept green with no edit:**
- C-R1 in `ConditionView.test.tsx` (a key renders no attribute);
- `conditions.test.ts`, `ProblemsTab.test.tsx` and `StudioLayout.test.tsx`;
- C-A7 and the rest of `App.conditions.test.tsx`, and `App.lateResult.test.tsx`.

By reading, and not run by this piece: `e2e/conditions-baseline.mjs`, `project.mjs`, `colour.mjs`, `reopen.mjs` and `second-open.mjs`.

## §5. Predictions, declared unchanged, invalidators, falsification

**Predicted:**
- CV-K1's new-element half, SP-T1, SP-T2, A-A1 and E-A1 are red at T and green at P.
- CV-K1's kept half is green at both.
- E-A1's run at commit T, the red commit, ends red at E-A1's not-connected and differs checks, and every other C-E2 check passes (ADV-2026-11-26-25 item 9).
- At T, every C-E2 check outside E-A1 passes.

**Declared unchanged:**
- the store, its routes, its ids and its order;
- the strip's layout and the Problems rows;
- the picker, and `folder: null` on a later save;
- the kernel's reply, and every protocol byte;
- S-5, and C-A6's line 512;
- the in-flight drop (ADV-2026-11-26-25 item 2), and `App.tsx`;
- the cancelled picker, which still ends the old lines and shows none (`saveProject.ts` line 110, then `replaceBatch` with no displays);
- C-R1's markup.

**Invalidators (stop, and report to the custodian):**
- **I1:** at the recorded base, a save's lines are not minted anew per save, or ConditionView is not the strip's renderer.
- **I2:** a test outside Scope fails with the key. That is a stop to the advisor; a file joins only by class 9 on a ruling.
- **I3:** before code, the worker searches the recorded base for `SAVED_NOTICE` and its words (and also for `NO_VIEW_NOTICE`, `notSavedNotice`, `FOLDER_HOLDS_PROJECT_NOTICE` and their words), and finds a reader outside §0.2 and §4's list.
- **I4:** the recorded base differs from 7dbf2f3e in the shape of ConditionView's roots, the saver's lines 93-128, the save site (`App.tsx` lines 2237-2259) or C-E2's steps 1 to 3. The worker re-reads them before code.
- **I5:** at T, a C-E2 check outside E-A1 fails. E-A1's red is then not attributable to it alone.
- **I6:** anything needs a change under `protocol/`, `kernel/`, `engine/` or `src-tauri/`, for example a time or a mark from the kernel. That is a stop to the advisor.
- **I7:** item 1's four lines cannot be built so that the driver reads their fixed words by name.
- **I8:** E-A1's wait for the next second runs out at its bound.

**Falsification:** the form is wrong if, at T, a second save already makes the strip's save-notice a new element, or already shows different text.

**Stops on the code and the runs:**
- no code before PR A's reviewer has passed its second attempt (ADV-2026-11-26-08 item 3);
- no app start of this piece before the port is free and the tester's start is filed; A's code and its vitest runs go ahead inside holds, in A's turn (ADV-2026-11-26-25 item 9; §9a);
- if E-A1's run at T ends green, or red for another reason, the piece stops and goes to the advisor, and the code written by then is not taken further until the advisor rules (ADV-2026-11-26-24 item 2, applied by ADV-2026-11-26-25 item 9);
- under the floor again, every run holds (ADV-2026-11-26-19 item 7).

## §6. Instruments

Assertions only: DOM node identity (`isConnected`, `!==`), the alert role, text inequality, and text equality to the template at a set clock, a pattern match on the time's form in C-E2's step 1 at P, and in SP-T1 and SP-T2 the same pattern with the time's fields compared to the set clock's local getters. There is no measurement and no `docs/08` row.

**What the runs cost on C:**, from the code, not measured:
- Each C-E2 run starts `npx tauri dev` (`e2e/lib.mjs` line 193), which serves the page from localhost:5180 (line 37) and builds and starts the app.
- It copies the fixture into a scratch `LOCALAPPDATA` under the OS temp folder and keeps that folder at the end (`e2e/conditions.mjs` lines 27-29, 171-172 and 189). It also makes a project folder that it never removes (lines 126-127).
- The declared runs are T and P; there is no M-A1 run (ADV-2026-11-26-25 item 7).
- A launch's writes in the app's log folder are its ordinary writing. No run changes or deletes a file that stands there, and the room taken counts under the floor (ADV-2026-11-26-17 item 4).

## §7. Declared values and ceilings

No new constant or ceiling in the product. E-A1's wait for the next second uses the suite's own `WAIT_TIMEOUT_MS` (line 39).

**Size**, for the ruled combination, OPEN-A1 (a) with (ii), OPEN-A2 (a) and OPEN-A4 (i) (ADV-2026-11-26-25 items 1, 2, 4 and 10): at most 280 changed lines (insertions plus deletions) over at most 7 files, restated under item 10 (see below).

| File | Estimate (lines) |
|---|---|
| `frontends/shell/src/conditions/ConditionView.tsx` | about 6 |
| `frontends/shell/src/conditions/ConditionView.test.tsx` | about 35 |
| `frontends/shell/src/project/saveProject.ts` | about 28 |
| `frontends/shell/src/project/saveProject.test.ts` | about 77 |
| `frontends/shell/src/App.conditions.test.tsx` | about 48 |
| `frontends/shell/src/App.save.test.tsx` | about 8 |
| `frontends/shell/e2e/conditions.mjs` | about 53 |
| **Total** | **about 255** |

**The other branches** (OPEN-A1 (b), (c) and (i), OPEN-A2 (b) and OPEN-A4 (ii)) are not taken (ADV-2026-11-26-25 items 1, 2 and 4), and their figures are withdrawn before the form is committed. The table above is the ruled combination's: with (ii) and the two assertions the reviewer's form gate added to `saveProject.test.ts` (M-A6, M-A7) it comes to about 255 lines over 7 files, over the 250, so the ceiling is restated before the form is committed. Item 10 names the author's count with (ii); this form reads it as the estimates the form now carries, the gate's two additions included, and the custodian tells the advisor of the restated 280 before the commit.

**Records, outside the count:**
- `frontends/shell/e2e/README.md`: the C-E2 sentence (line 929, as PR A leaves it);
- `frontends/shell/MANUAL-WALKTHROUGH.md`: item 3's seven spans, four in AD1 (line 2030), one in AE2 (line 2060) and two in AF3a (line 2086). The Result log lines are not edited;
- no `KNOWN-LIMITATIONS.md` item (ADV-2026-11-26-25 item 5);
- this form, and `governance/PLAN.yaml`.

**Counting:** `git diff --numstat <base>...<head> --` over the seven paths, read at a named commit. `<base>` is §9a's recorded base commit. Once any head is merged in after the base (ADV-2026-11-26-25 item 8), the count is instead the sum of `git log --first-parent --no-merges --numstat <base>..<head> --` over the same paths, so that no merged-in head's lines count as A's.

An overrun is class 8 (`budget overrun, §7 not edited`), and this section is never edited to match. A file added is class 9, declared before its code.

## §8. Block-on-sight

1. A diff outside §7's files, its records, this form and PLAN.
2. Any edit under `protocol/`, `kernel/`, `engine/` or `src-tauri/`, or to `conditions.ts`, `ProblemsTab.tsx` or `StudioLayout.tsx`.
3. S-5 or `raisedTimesText` used for a save, or C-A6's line 512 removed or loosened.
4. Any change to `App.tsx` (ADV-2026-11-26-25 item 2).
5. A first line, or a walkthrough span, that differs by a byte from ADV-2026-11-26-25 item 1's four lines or item 3's seven New texts; another saver string changed; or a `[P6 placeholder]` mark on any of them (items 1, 3 and 11).
6. A duration, elapsed time or progress figure on any line.
7. A claim, in code, comments or records, that a screen reader announces the line, or that the time shown is when the file was written.
8. An assertion removed or loosened beyond §4's list.
9. A literal clock string asserted in a test.
10. A red at T that is an import, type or reference error.
11. A merge into main before the sitting's checkout stands with its filed start, or while the human's app runs from the main checkout; or any merge into `release/v0.2`.
12. An app start of this piece before the port is free and the tester's start is filed; code before PR A's reviewer has passed its second attempt; or a change to E-A1's text after commit T not recorded by its class (§9a).

## §9. Gates

- **Form gates:** a fresh architect and the reviewer.
- **Architect, build:** ADR-018's vocabulary; the seam rule (A-A1 and E-A1 from the real shape); the claims of §1; and §8 item by item.
- **Reviewer, build:** the full diff, item 1's four lines and item 3's seven New texts against the diff byte for byte (ADV-2026-11-26-25 item 12), and the observed mutations.
- **Suites:**
  - the shell's typecheck and vitest run, after `npm ci` in both `frontends/shell` and `renderer/bundle-viewer`;
  - `node e2e/conditions.mjs` at T, the red commit (red at E-A1 only), and at P (green), once the port is free (ADV-2026-11-26-25 items 7 and 9);
  - `verify-cites`, `verify-quotes`, `verify-plan` and the `node --test` scripts suite.
- **Which runs start the app:**
  - every `node e2e/conditions.mjs` run starts it, through `npx tauri dev` and the dev server on localhost:5180;
  - none of the others does: `npm ci`, the typecheck, vitest with the mutation runs under it, the `scripts/plan` verifiers, the `node --test` suite and `git diff --numstat`.
- **Operator:** AD1 as ADV-2026-11-26-25 item 3 changes it, with a blank result-log line, queued into a later sitting. Felt verdicts are the human's.

## §9a. Base, runs, merge and overlap

**Base.**
- PR A's head at the commit where PR A's reviewer has passed its second attempt, once PR A has taken PR 365's head in (ADV-2026-11-26-08 item 3; ADV-2026-11-24-19). Before code, the worker checks with `git merge-base --is-ancestor` that PR 365's head is an ancestor of that commit. If it is not, A's code does not start and A makes no merge of PR 365 of its own: that is a stop to the custodian. The read checkout's 7dbf2f3e is never the base.
- It holds PR A's remaining work, Amendment 12 included (§0.3).
- PR 366's head does not join: the piece does not change `App.tsx` (ADV-2026-11-26-25 item 2).
- The base commit and the merge commits' ids are recorded in this form's first amendment, before code.
- A head of PR A or PR 365 that moves before A's runs is merged in by a merge commit, with a narrow read, and recorded by amendment (ADV-2026-11-26-25 item 8).

**Runs** (ADV-2026-11-26-25 item 9, under ADV-2026-11-26-24 items 2 and 5, with ADV-2026-11-26-19):
- Commit T is the red commit: the first commit with code after the base, holding the new tests and nothing of the fix (§4). Product code starts in commit P. Only record commits (this form, its amendments and PLAN) may stand between the base and T; that is this form's reading of the first commit after the base in ADV-2026-11-26-24 item 2.
- Once PR A's reviewer has passed its second attempt, A's code and its vitest runs go ahead inside holds, in A's turn in the ruled build order (ADV-2026-11-26-08 item 4), though the port is still held.
- No app start of this piece comes before the human has closed their app, the port is seen free by reading, and the tester's one start in the sitting's checkout is filed (ADV-2026-11-26-19 items 2 and 5). E-A1's run at commit T is made then, as soon as the port is free.
- That run must end red for E-A1's own reason: its not-connected and differs checks fail, and every other C-E2 check passes. If it ends green, or red for another reason, the piece stops and goes to the advisor, and the code written by then is not taken further until the advisor rules.
- E-A1's text does not change after commit T. If it must, the change is recorded by its class, and the T run is made on the changed text.
- The P run follows. The pull request does not leave draft before the T run and the P run are filed, and A is not complete before then (ADV-2026-11-26-24 item 2; ADV-2026-11-26-19 item 3).

**Overlap**, by file, against every open PR (by the custodian's git, each three-dot against its merge base with main) and the pieces in progress (by their forms at c28c8cf1). KNOWN-LIMITATIONS items and walkthrough Parts count as separate paths.

| Path | Shared with |
|---|---|
| `src/conditions/ConditionView.tsx`, `ConditionView.test.tsx`, `src/App.conditions.test.tsx` | PR A only (in the base). |
| `src/project/saveProject.ts` | No open PR. In progress: text-id, under its OPEN-H2 C4 only (the shown refusal, its form's OPEN list). |
| `src/project/saveProject.test.ts` | No open PR. In progress: the identity route and text-id, at the SKP literal (line 70). A's lines are 64-65, 94-95, 111-121, 150 and a new `it`; line 65 and line 70 are five lines apart, with four unchanged lines between. |
| `src/App.save.test.tsx` | None. |
| `e2e/conditions.mjs` | PR A (in the base). Amendment 12 rewrites header lines 5, 17 and 18 and step 4, and A's header edit meets those lines. That is why A is built only on PR A's final head. |
| `e2e/README.md` | PR A (the C-E2 sentence itself; Amendment 12 (f)), PRs 359, 363, 365 and 366, the identity route, text-id, and B's piece (the `project.mjs` entry). These are separate entries, apart from PR A's. |
| `MANUAL-WALKTHROUGH.md` | PR 363 (Part AE, AE2; in the base), PR A (Part AF, AF3a; in the base), PRs 365 and 366, the identity route and text-id (new Parts), and the v0.2 result-log pull request (Part AD's Result log, on `release/v0.2`; ADV-2026-11-26-15 item 8). A does not edit the Result log, so no line is shared with that pull request. |
| `KNOWN-LIMITATIONS.md` | Not touched: no item (ADV-2026-11-26-25 item 5). By its round-3 text, B's piece touches neither this file nor the walkthrough. |
| `src/App.tsx` | Not touched (ADV-2026-11-26-25 item 2). |
| None | PRs 350, 353, 356, 360, 361, 362 and 364, on §7's paths. |
| Not read | The case-fold build's and the stall measurement's files. The custodian checks §7's paths against them by git before code. |

- **Rule (00):** no `protocol/` path is touched, so A does not wait for the `protocol/` place.
- **Order:** among the builds, A comes after B (ADV-2026-11-26-08 item 4).

## §9b. OPEN items, ruled by ADV-2026-11-26-25 items 1 to 8 (each entry keeps the draft put to the advisor; its ruling line binds, and an option not taken binds nothing)

**OPEN-A1: what differs from the last save's line.** **Ruled (ADV-2026-11-26-25 item 1):** (a) with (ii), the time as `HH:MM:SS` on the 24-hour clock, no locale form; (b), (c) and (i) are not taken. Every candidate keeps §2.1's new elements.
- **(a) The time of the save by the machine's clock, to the second, on the saved line.** This is the advisor's leaning.
  - **Cost:**
    - product about 16 lines;
    - SP-T1 and A-A1 under a fake `Date`, and the eight `saveProject.test.ts` sites, `App.save.test.tsx` line 199 and C-A6's three assertions moved to a set clock;
    - E-A1 waits up to about one second within its bound;
    - a Portability item (§2.7).
  - **Bound:**
    - Two confirmed saves inside one clock second show the same text, though in new elements. Ordinary use reaches this: a quick double-click whose first save ends before the second click. The second click is not in flight, so the saver takes it (`saveProject.ts` lines 98-99).
    - A clock set back can show the same or an earlier time.
    - The time is read after the confirmation, so it is after the kernel has answered: later than the write by the reply's return and the page's handling of it, for which the code sets no bound.
  - **Sub-questions,** answered: `HH:MM:SS` on the 24-hour clock, no locale form (item 1); the bounds are recorded in §1 and the saver's doc comment (items 1 and 5).
- **(b) A count of this open's confirmed saves.** Not taken (item 1).
  - **Cost:** product about 18 lines; in the tests, SP-T1 and A-A1 by count, and the eight `saveProject.test.ts` sites, `App.save.test.tsx` line 199 and C-A6's three assertions moved to their counts (line 511 at count 2); no fake clock, no wait in E-A1, and no Portability item.
  - **Bound:** never the same twice within one open. It starts again at each open, after the last save's line has ended (`next-open`).
- **(c) Both (a) and (b).** Not taken (item 1). About 20 lines more than (a), in the product and the tests: (a)'s test costs and (b)'s, and M-A3 as two mutations. It closes (a)'s same-second case.
- **Which lines carry it, for any candidate:**
  - (i) the saved line only. Not taken (item 1). A second refused save with the same message, for example a folder that cannot be written, which ordinary use reaches, then shows the same text in a new element;
  - (ii), taken with (a) (item 1): the first line of every save's batch: saved, not saved (S4, S23) and folder holds a project (S7). That is about 25 lines more (SP-T2, M-A5), and AD1's not-saved line changes too. A count of confirmed saves does not change at a refusal, so (ii) is open only with (a) or (c), or with (b) restated as a count of this open's answered saves; with (b) as drafted, SP-T2 cannot pass.
- **Not candidates:**
  - (a) to the minute, because two saves in one minute are ordinary use;
  - a mark from the kernel's reply, which is a wire change (I6);
  - S-5, which ADV-2026-11-26-08 item 3 excludes;
  - an entry animation alone, which leaves nothing true on screen once it ends.
- **My reading:** (b) costs least and has no gap within an open; (a) has the double-click gap; (c) closes it at the highest cost. The words and the choice are the advisor's.

**OPEN-A2: the control while a save runs.** **Ruled (ADV-2026-11-26-25 item 2):** (a), out; (b) is not taken, and PR 366 does not join.
- (a) Out, as drafted. A click during a save still changes nothing.
- (b) In.
  - **Cost:** `App.tsx` about 14 lines and A-S1 about 30 lines. PR 366 joins by a merge commit, with a narrow read. There is a new string (the advisor's).
  - **Proof:** unit-only, from the real App. The real app cannot hold a save in flight without a new hook, and a hook with no product caller is not added.

**OPEN-A3: AD1's words** (ADV-2026-11-26-08 item 3: the advisor's, at the form's gates). **Ruled (ADV-2026-11-26-25 item 3):** seven spans, four in AD1, one in AE2 and two in AF3a, each Old and New text as item 3 gives it; AD1 does not ask for Narrator; no Result log line is edited.
- Under any candidate, AD1's expected outcome (line 2030) is untrue where it gives the saved line's words and where it says the second click shows the saved line again.
- AE2 (line 2060) and AF3a (line 2086) quote the saved line too. Whether they change depends on OPEN-A1's words.
- Also the advisor's: whether AD1 asks the human to listen with Narrator, which is built into Windows and needs no dependency.
- **Cost:** none in code; three rows, seven spans (item 3).

**OPEN-A4: the key's reach.** **Ruled (ADV-2026-11-26-25 item 4):** (i); (ii) is not taken.
- (i) Every route through ConditionView, as drafted. A refused step's new record notice also becomes a new element.
- (ii) The save-notice route only, with a conditional key. About 2 lines more, and a second rule inside one renderer. Under (ii), CV-K1's kept-element half raises the save-notice route twice through the real reducer's `raise` with one key, in place of `conditionOn("stream-terminal", …)`: a stream-terminal element carries no key under (ii), so M-A2 could not fail that half.

**OPEN-A5: the record of the bound** (**ruled, ADV-2026-11-26-25 item 5:** neither; no KNOWN-LIMITATIONS item and no words in AD1 beyond item 3's; item 1's bounds are recorded in §1 and the saver's doc comment) under OPEN-A1 (a) or (c), and of OPEN-A6 (a)'s gap under any OPEN-A1 candidate: a KNOWN-LIMITATIONS item (adds that file to the records), words in AD1, or neither. Neither holds only while no record, comment or shown string says that a save's line always differs or is always announced.

**OPEN-A6: a save under an older condition** (§0.1, Order). **Ruled (ADV-2026-11-26-25 item 6):** (a), out; recorded as a finding for milestone 5's second part (§9c).
- (a) Out. The save's rows are new elements in Problems, but none carries the alert role. It is recorded in §9c.
- (b) In. Not taken (item 6). That changes the ruled order for notices and `conditions.ts`, which this form keeps out.
- **My reading:** (a).

**OPEN-A7: M-A1's observation on E-A1.** **Ruled (ADV-2026-11-26-25 item 7):** (b).
- (a) One more C-E2 run at P with M-A1 applied. It costs one launch and its scratch on the temp folder's drive.
- (b) Unit-only for E-A1. Its red at T stands as the proof that the check can fail.

**OPEN-A8: a head that moves before A's runs.** **Ruled as proposed (ADV-2026-11-26-25 item 8),** for PR A and PR 365; PR 366 does not join (item 2). Proposed, by analogy with ADV-2026-11-26-14 item 1 for B: a new head of PR A or PR 365 (or of PR 366 under OPEN-A2 (b)) is merged in by a merge commit, with a narrow read, and recorded by amendment. **Cost:** one narrow read per moved head.

## §9c. A finding for milestone 5's second part (ADV-2026-11-26-25 item 6; paraphrase)

Ordinary use reaches a state this piece leaves: while an older notice holds the strip's top, a save's line shows only in Problems, with no alert role (§0.1, Order). When milestone 5's second part's form comes, two questions go with it to the advisor: whether a newer notice of the same urgency should take the strip's top, and whether that part's KNOWN-LIMITATIONS words cover a save's line under an older notice. This piece changes neither the order nor `conditions.ts`.

## §10. Amendments (opens empty, append-only)

## Amendment 1 — 2026-11-26 — at the first commit: the authority on main, the node's gate, the form gates, the round that carries ADV-2026-11-26-25, the milestone 5 finding; no span hashes

*Written by the custodian at the form's first commit, after both form gates and before any code. References and hashes only. Nothing above is edited: the "Path proposed" line and "the custodian adds the node" are the form's as gated.*

1. **Authority on main.** The rulings the Authority list names are filed under `state/directives/`:
   - ADV-2026-11-26-08 at `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-08-findings-a-b-c-placed-b-first-with-its-adr-drafted-now-a-after-it-on-milestone-5-pr-a-c-not-a-piece.md`;
   - ADV-2026-11-26-15 at `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-15-the-order-of-the-reads-what-assumes-main-first-no-held-piece-merges-until-the-sittings-checkout-stands-the-lab-facts-to-the-lasting-identity-consult.md`;
   - ADV-2026-11-26-17 at `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-17-bs-form-is-the-architects-lead-datas-drafts-are-inputs-s0-b-met-by-a-read-of-the-pinned-sources-a-launchs-writes-do-not-count-against-11.md`;
   - ADV-2026-11-26-19 at `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-19-c-over-the-floor-noted-the-humans-running-app-stays-untouched-nothing-starts-the-app-or-a-dev-server-until-they-close-it.md`;
   - ADV-2026-11-26-24 at `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-24-b-form-open-6-b-code-and-unit-tests-start-inside-holds-the-red-commit-first-five-conditions.md`;
   - ADV-2026-11-26-25 at `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-25-a-form-open-a1-to-a8-the-time-of-the-save-on-every-first-line-seven-walkthrough-spans.md`.
   - The inputs are filed as drafts: lead-data's at `state/drafts/a-second-save-is-announced-form-input-lead-data.draft.md`, and the architect's draft at `state/drafts/a-second-save-is-announced-form-architect.draft.md`.
2. **The node's gate.** The PLAN node `a-second-save-is-announced` names this form as its gate. It was added as proposed at 97fe4f313c1157ffad147a7fcd48d1f8fd2bdd19. Its class is full, with both gates, as the form's title says.
3. **The form gates and the round that carries ADV-2026-11-26-25.** Each round's pairs were applied by the custodian by script, with each Old text found exactly once.
   - The architect read the draft (sha256 27ef3e05) at the read checkouts 7dbf2f3e and c28c8cf1. It gave BLOCK, gate-log row 913, in `state/consults/gates/2026-11-26-a-second-save-is-announced-form-gate-architect.md`. Its 24 pairs gave round 2 (38e472a3).
   - The architect's narrow read gave PASS WITH NOTES, row 914, in `state/consults/gates/2026-11-26-a-second-save-is-announced-form-gate-architect-narrow-read.md`. Its one pair gave round 3 (3f3eeb8b).
   - The same architect, resumed, wrote the pairs that carry ADV-2026-11-26-25 into round 3: 74 numbered, 87 Old/New. They are filed at `state/consults/2026-11-26-a-second-save-is-announced-form-round-4-the-architects-pairs-carrying-adv-2026-11-26-25.md`, and they gave round 4 (122eae6f). Those pairs are not a gate: the reviewer read round 4 fresh.
   - The reviewer read round 4. It gave BLOCK, row 918, in `state/consults/gates/2026-11-26-a-second-save-is-announced-form-gate-reviewer.md`. Its 17 pairs gave round 5 (0a0e88f5). The report's own figure, 8f863be8, lost three backslashes in its shell.
   - The reviewer's narrow read found N1 on round 5 and set its condition: PASS WITH NOTES once N1 to N3 are applied, with no further read. Row 919, in `state/consults/gates/2026-11-26-a-second-save-is-announced-form-gate-reviewer-narrow-read.md`, records PASS WITH NOTES on round 6. Its 4 pairs gave round 6, and round 6's hash is the read's own figure.
   - The result is this file's first 47807 bytes, sha256 4e313bc4c9b42cb01105308b5bfaae9f795766fcc89649c085cc76d95431febb.
4. **The ceiling** is restated to 280 changed lines over 7 files before this commit, under ADV-2026-11-26-25 item 10 (§7).
5. **The finding for milestone 5's second part** (ADV-2026-11-26-25 item 6; §9c) is in the summary of the PLAN node `shell-migration-milestone-5`, from 97fe4f313c1157ffad147a7fcd48d1f8fd2bdd19.
6. **No span hashes.** The form writes its code lines in words and cites its forms and documents by section (its Authority and Drafted by lines). It has no `path:line` cite to hash: verify-cites's recognizer, run by script over the whole text, found none, and neither did a scan for bare `:n`.

## Amendment 2 — 2026-11-27 — the custodian's: the base under ADV-2026-11-27-08 item 4, before any code

*References and hashes only. Nothing above is edited.*

1. **The ruling.** ADV-2026-11-27-08 (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-08-readings-on-363-and-366-right-the-build-gates-of-the-identity-route-and-b-in-two-parts-a-starts-on-pr-as-head-the-order-for-the-places.md`), item 4, replaces the sentence of ADV-2026-11-26-08 item 3 that made A's code wait for PR A's reviewer's second attempt. A is built on PR A's present head with PR 365's present head in, under the five conditions of ADV-2026-11-26-24, commit T first (ADV-2026-11-26-25). A head of either that moves comes in by a merge commit, with the reviewer's narrow read (ADV-2026-11-27-08 item 2).
2. **What changes, with no line edited.** The Base line at the form's head, §9a's Base and Runs, the stops on the code and the runs, and §8 item 12 no longer wait for PR A's reviewer's second attempt: "Once PR A's reviewer has passed its second attempt" and "no code before PR A's reviewer has passed its second attempt" no longer hold A's code.
3. **The base.**
   - By `git merge-base --is-ancestor`, PR A's head d6c2daf69eb500027197945f5a4302f0508e0f69 does not hold PR 365's head 639a96cc25873c99d606b4d75541bd8f3de37543.
   - The custodian merged 639a96cc25873c99d606b4d75541bd8f3de37543 into d6c2daf69eb500027197945f5a4302f0508e0f69 on the branch `cut/a-second-save-is-announced`, at f64fac32f3c75da5b4ea57e5b38eee89b92ec22a, with no conflict. That commit is the base.
   - By git, the patch-id of `git diff d6c2daf6 f64fac32` equals that of `git diff 2095a7ac 639a96cc`: PR 365's commits since the head PR A held, 8 files, 36 insertions and 22 deletions.
   - By git, the patch-id of `git diff 7dbf2f3e f64fac32` equals that of `git diff 806ad308 d6c2daf6`: from the read checkout's merge, which the form gates read, the base differs by PR A's own move only. 7dbf2f3e is still never the base.
4. **The custodian's reading, sent to the advisor.**
   - §9a's "A makes no merge of PR 365 of its own" is read as the worker's rule. The custodian's merge before any code, recorded here, is how PR 365's present head is in.
   - The worker's `--is-ancestor` check reads 639a96cc25873c99d606b4d75541bd8f3de37543 against f64fac32f3c75da5b4ea57e5b38eee89b92ec22a.
   - The reviewer's narrow read of this merge (ADV-2026-11-23-15 item 4) comes before A's build gates, in a reviewer's place.
5. **The order.** A's code comes in the places' order (ADV-2026-11-27-08 item 5): after B's read parts, or earlier in a place that the cap on the strongest model keeps free, if its worker's class allows it. Only record commits stand between the base and commit T (§9a).
6. **What stands.** No app start before the port is free and the tester's start is filed; E-A1's run at T as soon as it is; and the stop if that run ends green, or red for another reason (§9a's Runs; ADV-2026-11-26-24 item 2).

## Amendment 3 — 2026-11-27 — the custodian's: ADV-2026-11-27-09, before any code

*References and hashes only. Nothing above is edited.*

1. **The ruling.** ADV-2026-11-27-09 (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-09-as-base-is-the-custodians-merge-f64fac32-no-narrow-read-before-as-code-the-suites-at-the-base-first.md`), items 1 and 2: the merge f64fac32f3c75da5b4ea57e5b38eee89b92ec22a stands as A's base, and Amendment 2 item 4's reading of §9a is right.
2. **Replaced, with no line edited** (its item 1). §9a's first bullet, and §8 item 12's clause on PR A's reviewer's second attempt, are replaced by ADV-2026-11-27-08 item 4 (Amendment 2 items 1 and 2). `<base>` in §7's counting command is f64fac32f3c75da5b4ea57e5b38eee89b92ec22a.
3. **No narrow read of the merge is owed** (its item 2). Amendment 2 item 4's third bullet is replaced by these:
   - Before A's first code commit, the suites that start no app run green at f64fac32f3c75da5b4ea57e5b38eee89b92ec22a, and an amendment records them.
   - A's build gates read A's own diff from f64fac32f3c75da5b4ea57e5b38eee89b92ec22a. The reviewer's gate also says whether any of A's lines meets one of the eight files that PR 365's commits since 2095a7ac471d2441fd8e054a448d334c7bcde455 change: `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `frontends/shell/e2e/README.md`, `frontends/shell/e2e/colour-refill.mjs`, `frontends/shell/src/App.tsx`, `frontends/shell/src/canvas/WorkingCanvas.test.ts`, `frontends/shell/src/canvas/WorkingCanvas.tsx`, `frontends/shell/src/residency/candidateArmSession.ts`.
4. **PR 365's head into PR A** is PR A's own merge, on PR A's branch, once PR 365's series has settled that head (ADV-2026-11-27-08 item 2). PR A's reviewer reads it. A then takes PR A's head in by a merge commit.
5. **A's code is not held.** It starts in its turn, commit T first (ADV-2026-11-26-25; ADV-2026-11-26-24).

## Amendment 4 — 2026-11-27 — the custodian's: the suites at the base, green, before any code

*References and hashes only. Nothing above is edited.*

1. **What Amendment 3 item 3 asks for.** Its first bullet: the suites that start no app run green at f64fac32f3c75da5b4ea57e5b38eee89b92ec22a, and an amendment records them before A's first code commit. This is that amendment.
2. **The run.** The worker's report is filed at `state/consults/2026-11-27-a-second-save-is-announced-base-suites-worker-report.md`. Every run exited 0 at f64fac32f3c75da5b4ea57e5b38eee89b92ec22a:
   - the shell's typecheck and tests (132 files, 1669 tests, none failed);
   - `cargo test --locked` for spatial-engine (491 passed, 20 ignored), spatial-kernel (521 passed, 48 ignored) and spatial-skp (63 passed);
   - `cargo fmt --check` in the workspace and in the shell's src-tauri;
   - `cargo clippy --workspace --locked --all-targets`, which exited 0 with warnings and no `-D`.
   No app, dev server or e2e suite was started.
3. **Next.** A's code, commit T first, in its turn (Amendment 2 item 5, Amendment 3 item 5). Only record commits stand between the base and commit T (§9a).

## Amendment 5 — 2026-11-27 — the custodian's: A's code, built with no app

*References and hashes only. Nothing above is edited.*

1. **The build.** The worker's report is filed at `state/consults/2026-11-27-a-second-save-is-announced-build-worker-report.md`. The branch cut/a-second-save-is-announced is at dab4e9d3b45f487d9e0af2531030104a6dd5b761. Its four commits from f64fac32f3c75da5b4ea57e5b38eee89b92ec22a, in order:
   - T, 6ccd00d011b9765504c9e088c1354f530827491f: the tests alone;
   - P, 4184d0850b059d38cca5b0a40f2308004b624bdb: the code;
   - 65981cb71d28694c04d260ab7ff912595185edac: the seven walkthrough spans and the e2e README sentence;
   - dab4e9d3b45f487d9e0af2531030104a6dd5b761: the mutations recorded beside their tests.
2. **T's reds** (the worker's account). CV-K1, SP-T1, SP-T2 and A-A1 each failed at an assertion before T was committed, not at an import, type or reference error. E-A1 was not run, because it starts the app; `node --check` passed on it. Its step 1b's text is the same at T and at the head.
3. **The mutations** M-A1, M-A2, M-A3, M-A5, M-A6 and M-A7 were observed at 65981cb71d28694c04d260ab7ff912595185edac. Each failed where §4 predicts (the worker's account). M-A3 and M-A5 failed further tests too, recorded beside them as "Also failed".
4. **§7.** `git diff --numstat f64fac32...dab4e9d3` gives 267 changed lines over the seven code and test paths, under the ceiling of 280, with no class 8. The other two paths are the records of §4, `frontends/shell/MANUAL-WALKTHROUGH.md` and `frontends/shell/e2e/README.md`. Nothing else is changed, so there is no class 9.
5. **The suites at the head** that start no app all exited 0: the shell's typecheck and tests (132 files, 1673 tests), the `node --test` scripts suite, `verify-cites` and `verify-quotes`.
6. **Departures** (the worker's account):
   - One push ran inside a compound call, after T.
   - Several hold lines began with a read before the `cd`.
   - One mutation's apply ran once outside its run, while the records were being edited. It was reverted, and the product files were clean at every commit.
7. **At the advisor:**
   - whether `KNOWN-LIMITATIONS.md` line 511 at the base is a reader under I3. The worker judged it not one, and said a ruling that it is one is a stop;
   - whether A's build gates take two parts, as ADV-2026-11-27-08 item 3 holds those of the identity route and B.
8. **Next:** E-A1 at T and at P in A's port turn (ADV-2026-11-27-11 item 4), and the build gates as the advisor rules.

## Amendment 6 — 2026-11-27 — the custodian's: ADV-2026-11-27-18, before either build gate

*References and hashes only. Nothing above is edited.*

1. **I3's search** (the worker's report, filed under Amendment 5). The four lines' words have readers only inside §0.2 and §4's list. One prose mention stands outside both: `KNOWN-LIMITATIONS.md` line 511 at f64fac32f3c75da5b4ea57e5b38eee89b92ec22a, in item 62's paragraph. The worker judged it not a reader and edited nothing.
2. **The ruling** (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-18-as-two-questions-known-limitations-line-511-not-a-reader-under-i3-as-build-gates-in-two-parts.md`, item 1). Line 511 is not a reader under I3, and nothing stops. `KNOWN-LIMITATIONS.md` stays untouched by this piece. The reviewer's read part says, in one line, whether the sentence holds against the built line.
3. **The build gates run in two parts** (item 2), as ADV-2026-11-27-08 item 3 has them for the identity route and B:
   - **The read part, now:** the reads and runs that item 2 names, none of which starts the app.
   - **The run part, after the port:** E-A1 at T, red at E-A1 alone, and E-A1 at P, green. A's runs are last in ADV-2026-11-27-11 item 4's order.
   - **No verdict** and no gate-log row is given before the run part.
   - **Corrections:** a finding of the read part is corrected before the run at P. The run at T is made at T as it stands.
   - **The stop** of ADV-2026-11-26-24 item 2 stands for the run at T.
   - **Differing words:** where the gates give different words for one place, both go to the advisor before the words commit.
   - §9's suites line for `node e2e/conditions.mjs` changes in time only, as the run part's, as ADV-2026-11-27-08 item 3 has it for the other two forms. Every other suite stays green before the read part, as Amendment 5 item 5 records.
4. **Next:** the two read parts, then E-A1 at T and at P in A's port turn, then the run parts.

## Amendment 7 — 2026-11-27 — the custodian's: both read parts and ADV-2026-11-27-20, before the correction commit

*References and hashes only, except the architect's sentence in item 3, which the ruling places here. Nothing above is edited.*

1. **The read parts and the ruling.** Both read parts at dab4e9d3b45f487d9e0af2531030104a6dd5b761 are filed with no gate-log row:
   - the architect's at `state/consults/gates/2026-11-27-a-second-save-is-announced-build-gate-architect-read-part.md`;
   - the reviewer's at `state/consults/gates/2026-11-27-a-second-save-is-announced-build-gate-reviewer-read-part.md`.
   The ruling is filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-20-as-four-questions-f1-a-finding-the-architects-pair-sp-t1s-name-recorded-now-the-reviewers-words-for-the-wait-the-m-a3-pair.md`.
2. **F1** (its item 1), **class 9: a scope addition on this ruling.** Step 3's check "each .save-notice is once in the DOM" in `frontends/shell/e2e/conditions.mjs` also requires the row to be a saved line, by item 1's pair.
   - §4's sentence is not edited.
   - E-A1's block is not touched.
   - No new mutation is owed, since the predicate is step 1's.
3. **SP-T1's name** (its item 2), **class 2: a deviation from the preregistered name.** The test is not renamed, and §4's line is not edited.
   - The architect's sentence, byte-copied from its filed read part: SP-T1's `it` name at T and at the head reads `answered` where §4's preregistered name reads `answer`; the test is SP-T1, and no assertion differs.
   - The whole name, as the test carries it at the head (`frontends/shell/src/project/saveProject.test.ts`, line 175): `SP-T1: two confirmed saves of one open answered saved lines that differ, each carrying its own save's fact`.
   - The reviewer's note on `verify-test-claims`'s recognizer is a finding for after the tag.
4. **The wait** (its item 3). Item 3's two pairs apply, in the reviewer's words: the C-E2 entry of `frontends/shell/e2e/README.md`, and header line 14 of `frontends/shell/e2e/conditions.mjs`.
   - Lines 142 and 147 lie inside E-A1's block and are not edited. They keep the words "a whole second past", which mean the wait as the two New texts describe it.
   - The same reading holds for §4's own sentence on the wait.
5. **The two M-A3 OBSERVED lines** (its item 4). Item 4's pair applies once in `frontends/shell/src/project/saveProject.test.ts` and once in `frontends/shell/src/App.conditions.test.tsx`.
6. **The correction commit** (its item 5) holds items 2, 4 and 5 above and nothing else.
   - The count at the corrected head, by §7's command, goes into the next amendment. The ceiling is 280.
   - The run part reads those items at the corrected head, and step 3's record line in the run at P.
   - The run at T is made at T as it stands.
7. **The reviewer's three departures** (its item 6) are accepted, and the closing amendment records them as the reviewer disclosed them.
8. **Next:** the correction worker; then E-A1 at T and at P in A's port turn; then the run parts.

## Amendment 8 — 2026-11-27 — the custodian's: the correction commit, at 38e9209d, and §7's count at it

*References and hashes only. Nothing above is edited.*

1. **The correction commit** is 38e9209db45d9b00063b2801381554d57f330fa7, over dab4e9d3b45f487d9e0af2531030104a6dd5b761.
   - It changes 4 files, 5 lines added and 5 deleted: `frontends/shell/e2e/README.md` 1/1, `frontends/shell/e2e/conditions.mjs` 2/2, `frontends/shell/src/App.conditions.test.tsx` 1/1, `frontends/shell/src/project/saveProject.test.ts` 1/1.
   - It holds Amendment 7 items 2, 4 and 5 and nothing else.
   - The worker's report is filed at `state/consults/2026-11-27-a-second-save-is-announced-correction-worker-report.md`.
2. **§7's count at the corrected head,** by §7's command (`git diff --numstat f64fac32...38e9209d --` over the seven paths; no merge commit lies in the range): 237 lines added and 30 deleted, 267 over 7 files. The ceiling is 280, so there is no class 8.
3. **E-A1's block** at 38e9209d, from the line starting `  // 1b.` up to the line starting `  // 2. The write`, excluded: sha256 bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb, the same as at T and at dab4e9d3. Lines 142 and 147 are unchanged.
4. **The worker's checks at the head:** `node --check` of `conditions.mjs`, the shell's typecheck and tests (1673 passed), verify-cites, verify-quotes, verify-test-claims and verify-mutation, all exit 0.
5. **Next,** in A's port turn: E-A1 at T as it stands, and at P at 38e9209d. Then both gates' run parts read Amendment 7 items 2, 4 and 5 at 38e9209d, and step 3's record line in the run at P.

## Amendment 9 — 2026-11-29 — the architect's, approved in ADV-2026-11-29-28, under ADV-2026-11-29-27 item 5: the run at T, read; §5's prediction on C-E2's other checks is class 2; PR A's corrected C-E2 comes in by the merge; E-A1's block kept

*Written after the run at T's outcome was seen. Approved in ADV-2026-11-29-28. Two cites, in items 1 and 4, are written from `e2e/` under ADV-2026-11-29-31: they name files as they stand at branch commits, which main's tree cannot hold, and a pin must be a commit on main. Nothing above is edited. Code is cited at the commit named beside it. None of those commits is on main, so each cite carries its commit and no hash (round 25, item 2). PR A's head is 4caf319d; its full id is 4caf319de88ca663ee791d64b8d107fcaa7696f7. Main's records are cited @ dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2, and each span's sha256 is listed after item 7, computed by the custodian's script before filing. Rulings are cited by id and item, and this form by section, amendment and item. A clause marked [judgment] is the architect's. Nothing here is reproduced text. "The report" is state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md @ dbd115b1.*

1. **(a) Class 2: a wrong prediction.** Two predictions in §5 are wrong: the third Predicted bullet, in its clause that every other C-E2 check passes, and the fourth Predicted bullet, that at T every C-E2 check outside E-A1 passes. The cause is ADV-2026-11-29-27 item 2. At T the save answers two notices, and C-E2's own checks at e2e/conditions.mjs:135, :136, :176, :183 and :185 @ 6ccd00d0 fail on that count alone, as they did at d6c2daf6 (milestone 5's Amendment 26, C-E2-1; state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-reviewer-read.md:44-49 @ dbd115b1).
   - §9a's Runs bullet on how the run at T must end carries the same prediction. It is read under this class 2, not as a further one [judgment].
   - I5 fired (ADV-2026-11-29-27 item 1). Neither §5 nor §9a is edited.

2. **(b) E-A1's red at T shows H0: yes.**
   - **Side by side.** The twelve C-E2 lines outside E-A1 at T (the report :38-41 and :45-52) have the same names and readings as the twelve at d6c2daf6 (state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-at-d6c2daf6-tester-report.md:81-92 @ dbd115b1): the same five FAIL lines and the same seven PASS lines. The run at T adds only E-A1's three lines (the report :42-44).
   - **The strip's top at T.**
     - Before the second save, the top was SAVED_NOTICE's line. The save notices, in DOM order, are SAVED_NOTICE's and then MARK_WITHHELD_NOTICE's (the report :40), and the strip comes before Activity in the DOM (milestone 5's Amendment 26, C-E2-2). The withheld notice is S-3's one more (the report :41).
     - After the second save, the top was SAVED_NOTICE's line again, read from the strip itself (conditions.mjs:162 @ 6ccd00d0; the report :43).
     - From step 2 on, the top was session ended (the report :45).
   - **Both failed checks are H0's reading.**
     - The held strip element is still connected (the report :42; conditions.mjs:145, :152-160 @ 6ccd00d0).
     - The strip's text after the second save equals step 1's line (the report :43; conditions.mjs:140, :161-166 @ 6ccd00d0).
     - Neither check reads the count of notices, so the second notice that stands does not enter them [judgment, from conditions.mjs:138-167 @ 6ccd00d0].
   - **The third check passed as predicted:** no `.condition-occurrences` stands (the report :44). §4's E-A1 entry predicts red at the first two checks only.
   - **The second save reached the store** [judgment, by reading].
     - The hook awaits the save and answers not-asked after it (frontends/shell/src/App.tsx:1484-1488 @ 38e9209d; A does not change App.tsx, §1). The suite awaits the first save before the second (conditions.mjs:129, :147 @ 6ccd00d0), so the saver's in-flight drop does not apply (§0.1, the saver).
     - A refused answer or one with no view would have shown words other than those the strip showed (§0.1; the report :43).
     - An answer that is not null is dispatched (App.tsx:2249-2257 @ 38e9209d).
   - **PR 365's head does not bear on this** [judgment].
     - PR 365's eight files since 2095a7ac (Amendment 3 item 3) hold none of ConditionView.tsx, conditions.ts, StudioLayout.tsx, ProblemsTab.tsx and saveProject.ts.
     - Its App.tsx regions are the Colour-by effect, `issueQueryRef` and the canvas reset (governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md:258 @ dbd115b1). They are not the save site or the strip's top (App.tsx:2237-2259 and :2541 @ 38e9209d).
     - T, which holds PR 365's head, changed none of C-E2's twelve readings outside E-A1.
   - **What would refute it.** Each needs a read and no app start:
     - (1) the two temp folders kept under ADV-2026-11-29-27 item 8 show no write at the second save's time. This counts only if the kernel writes there at every confirmed save, which was not read here;
     - (2) a hunk of `git diff 2095a7ac 639a96cc -- frontends/shell/src/App.tsx` falls inside the save site or the strip's top render;
     - (3) a strip-scoped reading before the second save that is not SAVED_NOTICE's line.
   - **So,** under ADV-2026-11-29-27 item 5 (b): the run at T stands as A's red run, and no second run at T is made.

3. **ADV-2026-11-29-27 item 3: the watcher's line comes after step 2's write, and the item does not fall.**
   - **The suite's order at T:** step 1's checks (conditions.mjs:133-136 @ 6ccd00d0); step 1b (:138-167), whose wait on the held element runs to WAIT_TIMEOUT_MS, 60000 ms (:40, :150-160); step 2's write (:171); then the pan and the wait for session ended (:173-174).
   - **The suite's clock.** Step 1's save folder is named by the suite's clock before the first save: 1795992015131 ms (the report :80; conditions.mjs:127 @ 6ccd00d0).
     - Step 1b starts its wait only after the page's clock has passed the next whole second (:142-144).
     - At T the element stayed connected (the report :42), so the wait ran to its bound. The write is therefore no earlier than 1795992076000 ms [judgment: the suite and the page read one machine clock].
   - **The session log.** Its one warn line is at 1795992076172 ms (the report :64). Before it there is nothing but pool polls after the first look's tiles (the kept session log, lines 53-114; evidence, not Authority).
   - **The last page read before the write** (conditions.mjs:161-164 @ 6ccd00d0) found a `.save-notice` with the alert role as the strip's top (the report :42-43). Session ended, which takes the top over the notices (the report :45), was not yet shown then.
   - **Named, not blocking:** a case inside one request round trip, in which the log line is written before the DOM shows the raise.

4. **(c) What the run at P needs.**
   - **Why A cannot end green at 38e9209d:** the five checks stand at conditions.mjs:138, :139, :179, :186 and :188 @ 38e9209d (ADV-2026-11-29-27 item 5 (c)).
   - **The way in:** the merge commit that Amendment 3 item 4 orders, of PR A's settled head into this branch, with the reviewer's narrow read (Amendment 2 item 1), once PR A's rows have run at that head (ADV-2026-11-29-27 item 6).
   - **PR A's head may still move.**
     - At 4caf319d its C-E2 is Amendment 26's (conditions.mjs:132-138, :147, :154-157 @ 4caf319d).
     - Its narrow read and its rows are still to come (milestone 5's Amendment 30 item 8). A finding on a code line moves the head before the rows, and the one words commit of Amendment 30 item 7 moves it after them.
     - A merges the head the rows ran at, or that words commit if it comes before A's merge [judgment]. A later move comes in by another merge with a narrow read (§9a, Base).
   - **Taken by git with no hand** [judgment, from the two diffs of conditions.mjs since d6c2daf6]:
     - PR A's step 2 count, its step 3 rows check, its import, `OUT_DIR`, `noticeText` and its `finally` (conditions.mjs:147, :154-155 @ 4caf319d);
     - A's `isSavedLine` (conditions.mjs:85-86 @ 38e9209d).
     - PR A's rows check reads SAVED_NOTICE's words by `includes`, so A's time in brackets passes it (:155 @ 4caf319d).
   - **Needs a hand:**
     - **The header:** line 5 and the step lines (:5, :12-14 @ 38e9209d against :5, :12-15 @ 4caf319d). Both sides' words are kept, step 1b included.
     - **Step 1, the read:** PR A's `saved` and `withheld` by `noticeText` (:132-133 @ 4caf319d), joined with A's wait predicate by `isSavedLine` (:135 @ 38e9209d). PR A's `includes(saved)` (:134 @ 4caf319d) cannot match a line that ends with the time (frontends/shell/src/project/saveProject.ts:49, :123 @ 38e9209d), so at P that wait would end VOID [judgment].
     - **Step 1, the notices check:** exactly two notices. The first is a saved line by `isSavedLine`. The second is MARK_WITHHELD_NOTICE's words, which carry no time (saveProject.ts:124 @ 38e9209d). It joins :137 @ 4caf319d with :138 @ 38e9209d.
     - **Step 1, the S-3 line:** PR A's, as it stands (:138 @ 4caf319d).
     - **Step 3, the check that each `.save-notice` is once in the DOM:** exactly two. The first equals step 1b's second line and is a saved line. The second is MARK_WITHHELD_NOTICE's words. It joins :157 @ 4caf319d with :188 @ 38e9209d, where Amendment 7 item 2's class 9 stands.
     - **The e2e README's C-E2 entry** (e2e/README.md:929 at both heads; the build worker's words, :927). Step 1 states both the time and the withheld-mark notice, with S-3 at 1. Step 1b's words stay. Step 2 states S-3 at 2. Step 3 states the two `.save-notice` rows. Step 4 states the save notices.
   - **No new class** [judgment]. Each line made by hand is PR A's ruled expectation joined with A's time form, which §4 places at P in steps 1 and 3. None adds a check. The narrow read checks each line against those two sources.
   - **§7** [judgment]. After the merge, §7 counts by its first-parent sum, which does not see the lines resolved in the merge commit. The closing amendment names them by `git show --remerge-diff <merge> -- frontends/shell/e2e/conditions.mjs frontends/shell/e2e/README.md`, and the narrow read reads them.
   - **Before the run at P** [judgment]: §9's suites that start no app pass at the merge's head, as Amendment 3 item 3 had them at the base.
   - **The run at P** is made at A's head after the merge. E-A1 is predicted green there, and so is every C-E2 check [judgment].
   - **To the advisor before that run** [judgment]: if PR A's C-E2 is not green at its settled head, or if ADV-2026-11-29-13 item 6's S3 node changes the second notice before the run at P, the reading of this item does not hold.

5. **(d) E-A1's block: kept.**
   - **What the hash covers.** Amendment 8 item 3's sha256 is over conditions.mjs:141-171 @ 38e9209d, from the line starting `  // 1b.` to the line before `  // 2. The write`.
   - **The hash is not recomputed here, because the drafter had no shell.**
     - The diff of conditions.mjs from 6ccd00d0 to 38e9209d has no hunk inside the block (:138-168 @ 6ccd00d0 against :141-171 @ 38e9209d). That agrees with Amendment 8 item 3.
     - The recompute is owed before filing: `git show 38e9209d:frontends/shell/e2e/conditions.mjs | sed -n '141,171p' | sha256sum`, against bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb.
   - **The merge can keep the block byte for byte** [judgment].
     - PR A changes no line inside it.
     - Every name the block reads stands at 4caf319d: `afterSave` (:134), `folder` (:128), `WAIT_TIMEOUT_MS` (:41), `sleep` (:49), `Void` (:51), `record` (:53) and `waitFor` (:58).
     - With two notices, `saveNotices[0]` is still the strip's SAVED_NOTICE line, and the strip holds one `.save-notice` (milestone 5's Amendment 26, C-E2-1 and C-E2-2).
   - **The conflict.** Git puts the block inside one conflict with step 1's checks, because PR A changes the two lines above it [judgment]. The hand takes the block as it stands. The narrow read recomputes the hash at the merge commit between the same two anchors. If it equals Amendment 8 item 3's, nothing is owed.
   - **If it does not equal it:**
     - The change is recorded by its class, and a run on the changed text at a commit that holds no fix is owed (§9a, Runs).
     - That commit is a merge of PR A's settled head into T 6ccd00d0, with the changed block and PR A's C-E2 as they stand, and without P's lines in steps 1 and 3, since T holds no fix [judgment]. Its predicted end is red at E-A1's not-connected and differs checks only.
     - Its ref, and how it is reached from main, go to the advisor before it is made.

6. **The order** stays as ADV-2026-11-29-27 item 6 gives it: this amendment, ruled and filed; then PR A's rows; then A's merge of PR A's head, with its narrow read; then the run at P. Amendment 6 item 3's run part reads the run at T as this amendment's item 2 reads it.

7. **The advisor's, added at the ruling (ADV-2026-11-29-28).**
   - **Item 2's refuter (2) was read, and it is not met.** `git diff -U0 d6c2daf6 f64fac32 -- frontends/shell/src/App.tsx` has one hunk, at line 2193. It changes one comment, on the Colour-by effect. This branch changes nothing in `App.tsx` after f64fac32. At 38e9209d the save site is at lines 2237 to 2259 and the strip's top at line 2541, and neither is in the hunk.
   - **Item 4's bullet "PR A's head may still move" was written before PR A's rows ran.** They have run at 4caf319d: C-E1 and C-E2 each ended PASS, 12 of 12. The narrow read of 4caf319d holds one finding, on words. A merges PR A's head after the one words commit that carries it, once the reviewer's statement on that commit is filed (ADV-2026-11-29-24 item 9).
   - **The temp folders** of A's two dispatches stay until the run at P is reported.

**Span hashes, set at filing** (ADV-2026-11-29-28 item 1). Each is the sha256 of the cited lines at dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2, joined with LF and a final newline, by the custodian's script:
- `state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-reviewer-read.md:44-49` @ dbd115b1: 6e8df9119b1c584d2791dc2a582a7fb68a848583efb1722ea4b259e07f298792
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:38-41` @ dbd115b1: fe6fc565b8f528ae7f41019cba954f86f90a4c36ab2d21731aad72e36903f81b
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:45-52` @ dbd115b1: b7f98bebb68fbff23f6a0850e2910f6c801f2990b443fd7cc4ab4b8b86c9ffb7
- `state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-at-d6c2daf6-tester-report.md:81-92` @ dbd115b1: 4c30f8147df46cb84cc73eb50e532242cfa20cf8373ed4f118467d87a8d74954
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:42-44` @ dbd115b1: fa8aa368c51e8484c88f9478b1a357ddab7fd992ac83c9928c8f7109c7769405
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:40` @ dbd115b1: 380fc913cce761b15f95335e0ec0f336366ed01bb84ee7cfde293297e7ae31e1
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:41` @ dbd115b1: ae9bf7958a4674efee4fa572c7bb514e6cb47fa1f5d4a01a630b48e946d19729
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:43` @ dbd115b1: b3a693c86da1712db843735552b9cdd86e4301c6b8277f60eb142c884c50246b
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:45` @ dbd115b1: 374a20d53bd206a74f7c961442eea86059931842c59f0cea10e225911c3f3082
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:42` @ dbd115b1: 39c252d856e28cf97f08f41b97c710447f7bf34cd77dff5f51d4a4b3089c2cd9
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:44` @ dbd115b1: 66731cc76b88ef5bb32d37776d3764da2a7d14eb65fc1ca58dbc935e9c18d7bb
- `governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md:258` @ dbd115b1: 85b3f6b6e556cd337f3e095e17d5caefe0e9c6f1501c3866be7ba7a8848b7307
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:80` @ dbd115b1: 6527244981c90902115b321ac61baf6b50257284bf482b9471970ef0d1ccad2d
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:64` @ dbd115b1: a9ade72067f44faee5101b146e38a7321acff0aa7d47d47ea554529ac38c3e3d
- `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:42-43` @ dbd115b1: 5fa6b7ec3cda2e9ea3f368ff173dec5f01660a0840c77b83fa3f08df646f876c
- Item 5's block, `conditions.mjs` lines 141 to 171 at 38e9209db45d9b00063b2801381554d57f330fa7, the recompute that item 5 owes before filing: bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb, equal to Amendment 8 item 3's.

## Amendment 10 — 2026-11-30 — the custodian's: ADV-2026-11-30-01, walkthrough row AF3a a sixth place of the merge, before the merge commit: references only

*References only. Nothing above is edited.*

1. **The ruling.** ADV-2026-11-30-01 is filed at `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-01-as-merge-of-pr-as-head-walkthrough-row-af3a-joined-as-proposed-a-sixth-place-that-needs-a-hand.md`. In A's merge of PR A's head 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5, row AF3a of `frontends/shell/MANUAL-WALKTHROUGH.md`, which both PR A and A change, is a sixth place that needs a hand, beside the five of Amendment 9 item 4 (its items 1 and 4).
2. **The merged row** is PR A's row at 84de1443 with A's two replacements of 65981cb7 applied, each Old once, and nothing else changed (its item 1). Its item 2 gives the two sentences as they then read. By the custodian's script, the two replacements turn the row at d6c2daf6 into A's row at 38e9209d byte for byte. Applied to PR A's row, they give a row in which each of item 2's sentences stands once, and whose sha256, with LF, is a8ae2e5e6b1547f6fafecb847810eb62b201788533ed5060310e1cd49c0d790e.
3. **The narrow read of the merge** checks that row by byte. It also says that rows AD1 and AE2 are A's, as git takes them, and that row AF2 is PR A's (its item 3).
4. **A conflict at any place beyond the six** stops the worker, and it goes to the advisor (its item 4).
5. **The statement** on PR A's words commit is filed at `state/consults/gates/2026-11-29-shell-migration-milestone-5-pr-a-words-commit-84de1443-reviewer-statement.md` (milestone 5's Amendment 33), so A's merge of that head may start (ADV-2026-11-29-28 items 4 and 5). Next: the merge by a worker; its push runs; the reviewer's narrow read of the merge; the suites that start no app at the merge's head; then the run at P in A's turn at the port.

## Amendment 11 — 2026-11-30 — the custodian's: A's merge of PR A's head at 478d2222: references and hashes only

*References and hashes only. Nothing above is edited.*

1. **The merge commit** is 478d2222b947a9d73a23de238bc3d785ec96ce89 on cut/a-second-save-is-announced. Its first parent is 38e9209db45d9b00063b2801381554d57f330fa7 and its second is PR A's head 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5. The worker's report is filed at `state/consults/2026-11-30-a-second-save-is-announced-merge-of-pr-a-head-84de1443-worker-report.md`.
2. **The places by hand** were the six that Amendment 9 item 4 and Amendment 10 name, and no other, by the worker's report. Over the first parent the merge changes frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/e2e/README.md, frontends/shell/e2e/conditions-baseline.mjs, frontends/shell/e2e/conditions.mjs.
3. **The hashes, by the custodian's script at the merge:** E-A1's block, from the line that starts `  // 1b.` to the line before `  // 2. The write`, has sha256 bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb, as Amendment 8 item 3 gives it. Row AF3a has sha256 a8ae2e5e6b1547f6fafecb847810eb62b201788533ed5060310e1cd49c0d790e with LF, as Amendment 10 item 2 gives it.
4. **Its push runs** at 478d2222b947a9d73a23de238bc3d785ec96ce89 each ended success: 46330125762 (Ported notices, push), 46330125799 (Product CI — shell, push).
5. **Next** (ADV-2026-11-29-28 item 5): the reviewer's narrow read of the merge; the suites that start no app at the merge's head; then the run at P in A's turn at the port.

## Amendment 12 — 2026-11-30 — the custodian's: the merge's narrow read: references only

*References only. Nothing above is edited.*

1. **The reviewer's narrow read** of the merge at 478d2222b947a9d73a23de238bc3d785ec96ce89 is filed at `state/consults/gates/2026-11-30-a-second-save-is-announced-merge-478d2222-reviewer-narrow-read.md`. It holds, with findings 0: the six places only, each join from its sources, the block equal to Amendment 8 item 3, AF3a equal to Amendment 10 item 2, AD1 and AE2 A's, and AF2 PR A's. It is no gate verdict and takes no gate-log row.
2. **Next** (ADV-2026-11-29-28 item 5): the suites that start no app at 478d2222b947a9d73a23de238bc3d785ec96ce89, then the run at P, then the two run parts, each with the posture sentence.

## Amendment 13 — 2026-11-30 — the custodian's: the suites that start no app at 478d2222, read under ADV-2026-11-30-05 item 2, and the run at P: references only

*References only. Nothing above is edited.*

1. **The ruling.** ADV-2026-11-30-05 (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-05-room-on-c-the-red-in-as-engine-suite-is-a-finding-the-warm-up-stands.md`), item 2.
2. **The suites that start no app** at 478d2222b947a9d73a23de238bc3d785ec96ce89 are reported at `state/consults/2026-11-30-a-second-save-is-announced-no-app-suites-at-478d2222-tester-report.md`. Their one red is the engine's lib test `an_in_flight_query_is_interrupted_not_merely_flagged`, in an engine suite of 490 passed and 1 failed. A's diff changes nothing under `engine/`. The ruling reads the red as a finding, held by the plan's node `engine-cancel-test-interrupt-reaches-prepare`, and nothing of these suites is run again. By the ruling, Amendment 9 item 4's line on the suites that start no app before the run at P is read as met for A in this case.
3. **The run at P,** conditions.mjs at 478d2222b947a9d73a23de238bc3d785ec96ce89, ran once: GREEN, 15 checks PASS with E-A1's three among them, exit code 0, one start with no warm-up, the fixture's sha256 unchanged. The report is filed at `state/consults/2026-11-30-a-second-save-is-announced-run-at-p-478d2222-tester-report.md`.
4. **The closing amendment** gives the engine suite as it ended, 490 passed and 1 failed, with the node's id (ADV-2026-11-30-05 item 2).
5. **Next** (Amendment 12 item 2): the two run parts, each with the posture sentence.

## Amendment 14 — 2026-11-30 — the custodian's: the two run parts and ADV-2026-11-30-09: references only

*References only. Nothing above is edited.*

1. **The run parts** at 478d2222b947a9d73a23de238bc3d785ec96ce89, each PASS WITH NOTES, each with the posture "changes nothing" for (a), (b) and (c) (ADV-2026-11-29-06): the architect's at `state/consults/gates/2026-11-30-a-second-save-is-announced-build-gate-architect-run-part.md`, findings 0; the reviewer's at `state/consults/gates/2026-11-30-a-second-save-is-announced-build-gate-reviewer-run-part.md`, findings 2, both Documentation. Each takes a gate-log row.
2. **The ruling.** ADV-2026-11-30-09 (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-09-as-section-7-is-283-of-280-class-8-recorded-late-both-run-parts-filed-as-they-are.md`). §7's count at 478d2222b947a9d73a23de238bc3d785ec96ce89 by its second command, over the seven paths, is 283 of 280: class 8. It was not recorded before the merge. The closing amendment records it, with the command, 283 beside the first command's 267, and why they differ; §7 is not edited and nothing is cut to fit. The architect's N1 stands as it is, its figure being the net one.
3. **D-2** (the ruling): for row AF3a, §9's byte check is against the two sentences of ADV-2026-11-30-01 item 2; for the other five spans, against ADV-2026-11-26-25 item 3, as before.
4. **The closing amendment** also gives the engine suite as it ended, 490 passed and 1 failed, with the plan's node engine-cancel-test-interrupt-reaches-prepare (Amendment 13 item 4), and the merge's hand-made lines by remerge-diff (Amendment 9 item 4).
5. **Next:** the closing amendment, then the advisor's merge check.

## Amendment 15 — 2026-11-30 — the custodian's closing amendment, written after both build gates' run parts were seen: references and hashes only

*References and hashes only. Nothing above is edited.*

1. **The head** is 478d2222b947a9d73a23de238bc3d785ec96ce89 on cut/a-second-save-is-announced, over the base f64fac32f3c75da5b4ea57e5b38eee89b92ec22a. No pull request is open for it. Its commits, in first-parent order:
   - T, 6ccd00d011b9765504c9e088c1354f530827491f: the tests alone;
   - P, 4184d0850b059d38cca5b0a40f2308004b624bdb: the code;
   - 65981cb71d28694c04d260ab7ff912595185edac: the seven walkthrough spans and the e2e README sentence;
   - dab4e9d3b45f487d9e0af2531030104a6dd5b761: the mutations recorded beside their tests;
   - 38e9209db45d9b00063b2801381554d57f330fa7: the correction (Amendment 8);
   - 478d2222b947a9d73a23de238bc3d785ec96ce89: the merge of PR A's head 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5 (Amendment 11).
   PR A's branch has since moved one commit, to 260d81f1a44a5060122ee2f843ff383988ff0c19, which changes `frontends/shell/src/App.test.ts` only, a path outside §7. This branch does not hold it.
2. **The gates.** The two read parts at dab4e9d3b45f487d9e0af2531030104a6dd5b761 took no gate-log row (Amendment 7 item 1). The two run parts at 478d2222b947a9d73a23de238bc3d785ec96ce89 are each PASS WITH NOTES, the architect's at row 938 and the reviewer's at row 939, each with the posture "changes nothing" for (a), (b) and (c) (Amendment 14 item 1). The merge's narrow read is no gate verdict (Amendment 12 item 1).
3. **The evidence,** each by its path, the commit that filed it, and the sha256 of its bytes as filed:
   - the build worker: `state/consults/2026-11-27-a-second-save-is-announced-build-worker-report.md`, filed at b4a138a56d398dc225e12c32186a7fd24ba9051d, sha256 7fd7020e66caa646aeecc8e5f4f57dc98928fb8ca2e46fefd03e33bcd229e654;
   - the architect's read part: `state/consults/gates/2026-11-27-a-second-save-is-announced-build-gate-architect-read-part.md`, filed at 3ad974d81797e693af4a862038143e2fd8488dfd, sha256 5ba5c5de3d7ec1e4a060d9d2f9b9cf5c381708978a0dc88f9a9f3e8f4e78a997;
   - the reviewer's read part: `state/consults/gates/2026-11-27-a-second-save-is-announced-build-gate-reviewer-read-part.md`, filed at a7be8395f0fdaddf0549f2a990050ae693cb2839, sha256 af2edea6f1fa309fe7474c2160ca5c6da96ab4444f1ac5b29264d0e80d50d3ed;
   - the correction worker: `state/consults/2026-11-27-a-second-save-is-announced-correction-worker-report.md`, filed at 0c3fc883efec2fe14081478a0e720f30bebaf0ed, sha256 6904269f4884d84f1bd48c04ed964de83a8d8c047075fb1f92a8e3d88eab74df;
   - E-A1's runs, the first dispatch: `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-first-dispatch.md`, filed at dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2, sha256 66f9ca6c2e587e5d272f6cf5ec285a2f01e35ad2ea944b581a858d1194beb5f1;
   - E-A1's runs, the second dispatch (the run at T): `state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md`, filed at dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2, sha256 dadf3db03bfe825cd8461babd2a573e9156a6ede2af9718fe24031d913c4e6df;
   - the merge worker: `state/consults/2026-11-30-a-second-save-is-announced-merge-of-pr-a-head-84de1443-worker-report.md`, filed at d9f028b994029ada0790110c095986f5d9abf564, sha256 adc86caff7e5fa54b61f3b1eec6d118fb291e079a7f6994ed5191fba6ba739c2;
   - the merge's narrow read: `state/consults/gates/2026-11-30-a-second-save-is-announced-merge-478d2222-reviewer-narrow-read.md`, filed at d0e6264187b409b05865223e3f3dfeb46c9c4649, sha256 d9f02bbcfe34d9b8bf73634c4e927b09eeeb3cfd5eeec3f7e05d083f52612063;
   - the suites that start no app: `state/consults/2026-11-30-a-second-save-is-announced-no-app-suites-at-478d2222-tester-report.md`, filed at 7ea18e995e3352513cd036afd262c8ef4bd84c1e, sha256 94029e50fb6adff9f0cb8923e61196c6b07315211cbb2ffa0fa934788db59edc;
   - the run at P: `state/consults/2026-11-30-a-second-save-is-announced-run-at-p-478d2222-tester-report.md`, filed at 441482fd9fc361a8051c7103a6e0cfb9a6b910df, sha256 715c52e78c6c02201b3276760b125ff35ac1096c2686d5246e487e4d3b29033e;
   - the architect's run part: `state/consults/gates/2026-11-30-a-second-save-is-announced-build-gate-architect-run-part.md`, filed at 9866c0ed7e52a469fc0caefa5a739b5fff0f464c, sha256 bc6315725687cf60c1bcbc55ef94e7040e4960e0b7c1710df9b02229e3248e37;
   - the reviewer's run part: `state/consults/gates/2026-11-30-a-second-save-is-announced-build-gate-reviewer-run-part.md`, filed at 9866c0ed7e52a469fc0caefa5a739b5fff0f464c, sha256 7461804065443f7b64aed0be6146c21438a8f23f5ef10b14e59a805638cd6925.
4. **The runs.** E-A1 at T, in the second dispatch: red at its not-connected and differs checks, and the run at T stands as A's red run (Amendment 9 item 2). The first dispatch's end at the attach wait is not a run (ADV-2026-11-29-27 item 7). The run at P at 478d2222b947a9d73a23de238bc3d785ec96ce89: green, 15 checks PASS (Amendment 13 item 3).
5. **The engine suite** at 478d2222b947a9d73a23de238bc3d785ec96ce89, as it ended: 490 passed and 1 failed. The red is the lib test `an_in_flight_query_is_interrupted_not_merely_flagged`, held by the plan's node engine-cancel-test-interrupt-reaches-prepare (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-05-room-on-c-the-red-in-as-engine-suite-is-a-finding-the-warm-up-stands.md`, item 2). A changes nothing under `engine/`.
6. **The mutations.** M-A1, M-A2, M-A3, M-A5, M-A6 and M-A7 were observed by the build worker at 65981cb71d28694c04d260ab7ff912595185edac (Amendment 5 item 3) and by the reviewer's read part at dab4e9d3b45f487d9e0af2531030104a6dd5b761 (its check 5). M-A4 is not used (§4). The recorded lines matched what the read part saw except the two M-A3 OBSERVED messages, whose pair was applied at 38e9209db45d9b00063b2801381554d57f330fa7 (Amendment 7 item 5). The reviewer's run part reads the six as standing at 478d2222b947a9d73a23de238bc3d785ec96ce89, with no run made again. No `verify-mutation` run is an observation here.
7. **Class 8: §7, recorded late** (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-09-as-section-7-is-283-of-280-class-8-recorded-late-both-run-parts-filed-as-they-are.md`, items 1 to 3).
   - The count by §7's second command, `git log --first-parent --no-merges --numstat f64fac32..478d2222 --` over the seven paths: 245 added and 38 deleted, **283 over 7 files, against the ceiling of 280.** Per commit: 6ccd00d0 129/0, 4184d085 96/34, dab4e9d3 16/0, 38e9209d 4/4.
   - Beside it, the net figure by the first command, `git diff --numstat f64fac32...38e9209d --` over the same paths: 237 added and 30 deleted, 267 (Amendment 8 item 2). It was the count until the merge.
   - Why they differ: the sum counts a line that one of A's commits added and a later one took out again, once as added and once as deleted; the net figure does not count it. A's last commit of its own is 38e9209d. After it comes the merge alone, whose lines by hand are named apart (item 8). So the count rose at the merge because §7's rule changes its command there.
   - The overrun was not recorded before the merge. Nobody reckoned the count by the second command before the merge, and the advisor did not ask for it when approving Amendment 9 (the ruling's item 3).
   - §7 is not edited, and nothing is cut or packed to fit.
   - The architect's N1, which predicts 267 of 280 with no class 8, is recorded as it stands. Its figure is the net one.
8. **The merge's lines by hand** (Amendment 9 item 4's §7 bullet; Amendment 10), by `git show --remerge-diff 478d2222 -- frontends/shell/e2e/conditions.mjs frontends/shell/e2e/README.md frontends/shell/MANUAL-WALKTHROUGH.md`: 5 hunks, each inside a conflict. The lines it adds stand at 478d2222 as lines 5, 13, 14, 137, 140, 191 of `frontends/shell/e2e/conditions.mjs`, line 929 of `frontends/shell/e2e/README.md`, and line 2086 of `frontends/shell/MANUAL-WALKTHROUGH.md` (row AF3a).
   - Lines 14 and 137 of `frontends/shell/e2e/conditions.mjs` equal lines of A's at 38e9209d byte for byte, and stand in the hunks because they sat inside a conflict.
   - The other six stand in neither parent. They are the joins of Amendment 9 item 4 and Amendment 10, each checked by the narrow read (Amendment 12 item 1).
   - None of them is in §7's sum (item 7).
9. **D-2** (the ruling's item 4). For row AF3a, §9's byte check of ADV-2026-11-26-25 item 3's New texts is made against the two sentences of ADV-2026-11-30-01 item 2, and the row's sha256 is Amendment 10 item 2's. For the other five spans, in AD1 and AE2, it is made against ADV-2026-11-26-25 item 3, as before. The reviewer's run part finds each of the five New texts and each of the two sentences once at 478d2222.
10. **The classes recorded on this form:** class 9, F1 (Amendment 7 item 2); class 2, SP-T1's name (Amendment 7 item 3); class 2, §5's predictions on C-E2's other checks (Amendment 9 item 1); class 8, §7 (item 7).
11. **The departures.** The reviewer's three in its read part are accepted (ADV-2026-11-27-20 item 6; Amendment 7 item 7) and recorded as the read part discloses them, under its heading "What I did, and departures". The reviewer's run part discloses two small scripts written beside its logs, and that its read part's logs were not in A's log folder, where the brief placed them: the mutation logs there fit the build worker's observations of Amendment 5 item 3. No mutation run was owed, so this changed nothing (its "What I did, and departures").
12. **Named, not findings.** The architect's N3: E-A1's block sha256 at the branch commits (Amendments 8 item 3 and 11 item 3) is the frozen-text equality check of ADV-2026-11-29-27 item 5 (d) and ADV-2026-11-29-28 item 5, not a test-text pin. Its N4: the raw run logs carry an unmasked profile path, and nothing from them is filed by this amendment.
13. **The temp folders.** The run at T's three were copied to the local evidence folder, each tree equal by sha256, and removed after the run at P was filed (ADV-2026-11-30-05 item 1). The run at P removed its own after its green.
14. **CI at 478d2222b947a9d73a23de238bc3d785ec96ce89,** the push runs: Ported notices 46330125762, Product CI — shell 46330125799, each completed with success, read by gh before filing (ADV-2026-11-28-10). With no pull request, no governance workflow has run.
15. **Next:** the advisor's merge check. A holds PR A's commits through 84de1443 and PR A has no pull request yet, so when A's pull request opens, and its order against PR A's, go to the advisor with it.

## Amendment 16 — 2026-11-30 — the custodian's: ADV-2026-11-30-10 filed: complete as a build; no merge check yet; the pull request opens now as a draft, after PR A's: references only

*References only. Nothing above is edited.*

1. **The ruling** is filed at `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-10-a-complete-as-a-build-no-merge-check-yet-pr-as-and-as-pull-requests-open-now-as-drafts.md`. A is complete as a build at 478d2222b947a9d73a23de238bc3d785ec96ce89, and Amendment 15 is its closing amendment (its item 1).
2. **No merge check now** (its item 2). Against main, A's diff is PR A's and A's together, since A holds PR A's commits through 84de1443. A does not merge before PR A. Its place in the order is unchanged: after PR A, the identity route, text-id and B. Milestone 5's PR B stays behind A.
3. **The pull request opens now, as a draft, after PR A's** (its item 3), so that the sign-off check and the exposure scan run for it. Its body says first that the branch holds PR A's commits through 84de1443, that the diff against main is both pieces' until PR A is on main and A has taken main in, and which commits are A's own (Amendment 15 item 1). It stays a draft until item 4 below is done. A failure of either check at the draft goes to the advisor, and nothing is pushed for it.
4. **At A's turn** (its item 4), once PR A and the pieces before A are on main: main is merged in by a worker's merge commit with the reviewer's narrow read, and PR A's branch is not merged again; a conflict at ruled words, or a line made by hand, goes to the advisor before the push; the run at P is made once more at that head, in one start, and the run at T stands; the mutations and the posture stand if the narrow read finds A's own diff and test files unchanged, and otherwise the architect reads the difference; §7 is reckoned again by its second command; one amendment records it all; then the pull request leaves draft and the merge request goes to the advisor.
5. **Until then A's branch is not touched** (its item 5).

## Amendment 17 — 2026-11-30 — the custodian's: the draft #373 and ADV-2026-11-30-11: references only

*References only. Nothing above is edited.*

1. **The draft** is #373 at 478d2222b947a9d73a23de238bc3d785ec96ce89, opened under ADV-2026-11-30-10 item 3, beside PR A's #372. Both read mergeable CONFLICTING against main, so no pull_request workflow, the sign-off check and the exposure scan among them, has run for either. Their only runs are the earlier push runs.
2. **The ruling** is ADV-2026-11-30-11 (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-11-both-drafts-wait-no-merge-of-main-now-no-manual-dco-run-the-range-scans-in-place-of-the-early-word.md`): both drafts stay open as they are, and nothing is pushed for this. PR A's branch does not take main in now, A's branch stays untouched, and a manual run of `dco.yml` is not used or cited as a check.
3. **In place of the early word** (the ruling), two reads that are not the checks: the advisor's read by git that no non-merge commit of either branch lacks a sign-off line; and the custodian's run of `profile-path-scan.mjs --range` from main's head 2719d985 to each head, clean for both: PR A's range read 38 commits, 5585 added lines and 19 path names, and A's read 48 commits, 5815 added lines and 19 path names. The checks run on each pull request when its branch takes main in at its turn.

Read the last amendment first.

## Amendment 18 — 2026-12-13 — the custodian's: E1's pair on the session-ended route, and "older", under ADV-2026-12-06-12 items 12 and 13 and ADV-2026-12-13-20 item 5 step 2; before any code of the round

*The architect's draft, ruled by the advisor in ADV-2026-12-13-23, beside ADV-2026-12-06-12 items 12 and 13 and ADV-2026-12-13-20 item 5 step 2, before any code of the round; the number and date are set at filing. Written after the run at P, both run parts and the confirming read at 478d2222 were seen. Nothing above is edited. Branch code is cited in words at 478d2222b947a9d73a23de238bc3d785ec96ce89, which is not on main, so no hash. Main's code is cited by name at c6265fe00ac7d95a17ec4a4289ef30a60585d642. Rulings are cited by id and item, and this form by section, amendment and item. Two Old texts are byte-copied and marked verbatim. Everything else is paraphrase.*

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
   (e) **M-A9: the kept half's own mutation** (ADV-2026-12-13-23 item 1).
       - The key ``${condition.id}:${condition.occurrences}`` on the session-ended root alone. Its Old is (d)'s Old. Its New is that line with `key={condition.id}` replaced by that key. Predicted by reading: CV-K1 fails at "session ended: the same id raised again keeps its element".
       - ADV-2026-12-06-12 item 12 names one mutation. This one is added so that each half of the pair is seen to fail.
   (f) **Records.**
       - Above the `it`, after M-A2's OBSERVED AT line (line 182 at 478d2222), each mutation gets a RECORDED MUTATION line and an OBSERVED AT line, in the form of lines 179 to 182: the `it`'s name, the mutation's id in brackets, the change and the expected failure; then the full commit id, FAILED, the name, the AssertionError's text as run, and "Reverted after observing."
       - The commit observed is the round's commit that holds the pair. The record lines come in the next commit.
   (g) **No red commit is owed.** The key stands at 478d2222, so the pair is green when it lands, and M-A8 shows that it can fail.
   (h) **H1.** Before this round, H1 was discriminated for one root, the `canvas-refusal` root (the confirming read at 478d2222, its section "E1: the key on the session-ended root has no test").
       - After the round, both of H1's clauses are discriminated for both roots (M-A8 and M-A9).

2. **"older"** (ADV-2026-12-06-12 item 13).
   (a) The exact rule is §0.1's (Order, its first sub-bullet). §1's May-not-claim line on an older condition, and OPEN-A6's title, are read with it: a refusal (urgency 2) or session ended (urgency 1) holds the strip's top over a save's line whatever its age, and "older" is exact only of urgency 3. Nothing shipped changes, and no line of the form above §10 is edited.
   (b) **At the round's head** (ADV-2026-12-13-23 item 2).
       - §0.1's rule is the rule of `ordered` at 478d2222. That is a historical pin.
       - At the round's head, main's `ordered` stands (milestone 5's Amendment 16 item 3, OPEN-B1 (b)), and the tree is authoritative. There, a save's first line is the strip's top when:
         - the list's limit kept it;
         - no condition of urgency 1 or 2 stands for the open; and
         - no condition of another urgency-3 route was first raised after that save's lines.
       - So a refusal or an ended session still holds the top over a save's line whatever its age, and an older notice of urgency 3 does not.
       - §1's May-not-claim line and OPEN-A6's title stand as written, as the record of 478d2222. This piece still claims nothing of the order: the order at the round's head is milestone 5's, and its test is main's C-A8.
       - §9c stands as written. Its first question is answered by that ruling of milestone 5's.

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
   - M-A8, M-A9 and C-A8's mutation are each applied alone, observed, and reverted before the round's commits.
   - The round changes `ConditionView.test.tsx`, `App.conditions.test.tsx` and this form, and nothing else.

6. **What follows the ruling.**
   - Commit 1, `ConditionView.test.tsx`: item 1's pair.
   - At commit 1: M-A8, M-A9 and C-A8's mutation are each observed alone and reverted.
   - Commit 2:
     - `ConditionView.test.tsx`: item 1 (f)'s record lines;
     - `App.conditions.test.tsx`: item 3's one line.
   - At the round's head: the cite check and the shell's `npm run verify`, green.
   - Then, in this order:
     - ADV-2026-12-13-20 item 5 step 4, with ADV-2026-12-06-12 item 14, at the time set by ADV-2026-12-13-21 item 3;
     - the second main-in and its read (ADV-2026-12-13-21 item 3);
     - step 5;
     - step 6.

## Amendment 19 — 2026-12-13 — the custodian's closing amendment, after the run at P at e4078462 (ADV-2026-12-13-20 item 5 step 6): references and hashes only

*References and hashes only. Nothing above is edited. Amendment 15 stays the closing amendment of the build at 478d2222; this one closes what came after it.*

1. **The head** is e407846287ca2cfd42314ed631f7d197d09ad2b5 on cut/a-second-save-is-announced, the draft #373. Its commits after 478d2222b947a9d73a23de238bc3d785ec96ce89, in first-parent order:
   - 22796037b712d1e3ef872f590019e449bf36437d: the merge of main at f1f6210ce30d9e33f3e6118b491b9782cba61c05, with R1 and R2 by script (ADV-2026-12-13-20 item 5 step 1);
   - d8d76864909eac8bc92f9c4d98c0b0ca60d8e818: the hand commit, S1 and S2: its item 2's line and item 3's two texts;
   - 05bca4e072943bb0089d7d0f9be1163ebbaabfd9: E1's pair (Amendment 18 item 1);
   - de88ad90473571cb99f954f611102bd6623ee11e: the round's records (Amendment 18 items 1 (f) and 3), the round's head;
   - e407846287ca2cfd42314ed631f7d197d09ad2b5: the merge of main at 5f3a5d1b20c7f5b84691ddf723ad52a52882f7c2, git's own (ADV-2026-12-13-21 item 3; `state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-21-the-order-of-the-reload-keys-and-pr-373-the-keys-merge-first-after-all-replacing-item-6-of-adv-2026-12-13-20.md`).
2. **The reads.** The narrow read at the round's head de88ad90 is PASS, gate-log row 1109 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-20-pr-373-its-merge-of-main-the-two-hand-changes-the-route-and-its-order-with-the-reload-keys.md`, item 5 step 4). The read of the second merge alone at e4078462 is PASS, row 1112: nothing of step 4's read is changed by it. Each says "changes nothing" for (a), (b) and (c) of the posture: the first for the round's head, the second for the second merge alone. The build gates' run parts at 478d2222, rows 938 and 939, stand (Amendment 15 item 2).
3. **The evidence,** each by its path, the commit that filed it, and the sha256 of its bytes as filed:
   - the first main-in's worker: `state/consults/gates/2026-12-13-a-second-save-is-announced-main-in-worker-report.md`, filed at dcd057433a0cc1045443940dcbeb01925fcc40e0, sha256 b99ead10fcbf585b3b8e745078cf12b0f8d9864f8508ef976431877ce2723d33;
   - the round's worker, its stop at C-A8: `state/consults/gates/2026-12-13-a-second-save-is-announced-round-worker-report.md`, filed at 5a7953578fb634486c348663f3085ed4da139977, sha256 481efd76e242501748907bbf358b509cfc63479dc11393df18a797c27c24bd73;
   - the round's worker, its end: `state/consults/gates/2026-12-13-a-second-save-is-announced-round-worker-report-end.md`, filed at 5a7953578fb634486c348663f3085ed4da139977, sha256 03d6f830f6f57c42ade325b9a4c89525ec8b255a782244cf82e59c089a32a0fd;
   - the architect's draft of Amendment 18: `state/drafts/2026-12-13-a-second-save-is-announced-e1-and-older-amendment-architect-draft.md`, filed at 43e38f0a027b1cad0c977086dd032dceae0ef9b3, sha256 e1c5d8c36eb77f49ca1572e13ce1b2f8b856668f41b294008cfd3b557cce488f;
   - the narrow read at the round's head: `state/consults/gates/2026-12-13-a-second-save-is-announced-round-head-narrow-read-reviewer.md`, filed at 5a7953578fb634486c348663f3085ed4da139977, sha256 7d7a05afab218f266752983cb5f6412dddbfee5e53a7a8cf58ebcbc2bbce9536;
   - the second main-in's worker: `state/consults/gates/2026-12-13-a-second-save-is-announced-main-in-2-worker-report.md`, filed at 5a8ca65faaad8fa27acb7c76f4588c62fb02cbec, sha256 321bc0b209dbb69f76031737c8bcfdaab981bb12c9633e79f60629e23526f5eb;
   - the read of the second merge alone: `state/consults/gates/2026-12-13-a-second-save-is-announced-main-in-2-narrow-read-reviewer.md`, filed at 5a8ca65faaad8fa27acb7c76f4588c62fb02cbec, sha256 b1651e1bfaf2a1ca25d3bae8b1ebe385d3954b11af40c450deaa53929997c84b;
   - the run at P: `state/consults/gates/2026-12-13-a-second-save-is-announced-run-at-p-at-e4078462-tester-report.md`, filed at 5a8ca65faaad8fa27acb7c76f4588c62fb02cbec, sha256 081e968b977a9d12ccba256ae704ad230021fe38045246cd7016998d4e51caa0.
4. **The run at P** at e407846287ca2cfd42314ed631f7d197d09ad2b5, once (ADV-2026-12-13-20 item 5 step 5): conditions 15/15 PASS, exit 0, in one start, after two builds and one warm-up launch with no step. The run at T stands (Amendment 15 item 4).
5. **The mutations.** M-A8, M-A9 and C-A8's mutation were each observed alone at 05bca4e0 and reverted, as the round worker's end report gives them; their record lines are at de88ad90, each checked against its log by the narrow read at the round's head.
6. **The C-A8 VOID** (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-24-pr-373-round-the-second-start-of-c-a8s-observation-once-without-the-pretest-build.md`, items 1 and 5). The round's first start of C-A8's observation stopped at the type check, which refused the mutated file because `routeNewest` was left unread. No test ran. It is a harness VOID, not a finding on C-A8. The second start ran once, on the one test file without the pretest build (its item 2), and the record line ends with its item 4's words.
7. **Class 8: §7** (Amendment 18 item 4; ADV-2026-12-13-23 item 3). The count by §7's second command, `git log --first-parent --no-merges --numstat f64fac32..e4078462 --` over the seven paths: 286 added and 39 deleted, **325 over 7 files, against the ceiling of 280.** It was 283 at 478d2222 (Amendment 15 item 7). Since then: d8d76864 1/1, which is item 2's line of ADV-2026-12-13-20, a line by hand named apart; 05bca4e0 35/0; de88ad90 5/0. Neither merge is counted. §7 is not edited, and nothing is cut or packed to fit.
8. **CI at e407846287ca2cfd42314ed631f7d197d09ad2b5,** each run completed with success, read by gh before filing: DCO sign-off 49168191379, Exposure scan 49168191429, Governance CI — plan, queue, site 49168189359, Ported notices 49168189333, Ported notices 49168191403, Product CI — shell 49168189381, Product CI — shell 49168191391, Rust fmt 49168189423.
9. **The departures** are recorded as each report gives them. Those of the run at P's tester and of the second merge's reviewer go to the advisor's daily batch (ledger 1213an).
10. **Next:** the pull request leaves draft, and the merge request goes to the advisor (ADV-2026-12-13-20 item 5 step 6).
