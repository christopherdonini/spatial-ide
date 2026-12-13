# text-id-opens-for-the-session-by-row-position: the reviewer's narrow read of the correction 8acd4015 (ADV-2026-12-01-02 item 4)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T05:24:14Z, and its message was received before 2026-12-01T05:41:10Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T05:24:02Z to 2026-12-01T05:31:17Z, 60 on claude-opus-5-5; its calls: Bash 48, Grep 2, Read 26, SubagentHandback 1; 24 of its calls name the main checkout only as the shell's starting folder. 15383 bytes, sha256 e0411e3d8f8fd15af147434f88b2381144d25450dfd1ad6cb2b678a4ef1c51c0. This read is no gate verdict and takes no gate-log row. Its words are the reviewer's.*

---

NARROW READ: text-id's correction 8acd4015 (reviewer): holds; (a) meets item 3; (d) meets item 3; (b) meets item 3 (same predicate as (d)'s wait; one residual in how `known` is read, E-N1, not blocking); other assertions none removed or loosened; D-R1 byte-equal; (a) mutation frontends/shell/src/admission/AdmissionPanel.tsx, half shown: the form present; other half MAP' admission-remediation.mjs:539-543 (refused state) and DECLARE-SESSION' :576-588 (admitted state); (d) mutation frontends/shell/src/admission/AdmissionPanel.tsx; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1 — reviewed cut/text-id-opens-for-the-session-by-row-position @ 8acd4015624bd32d2c58f652795d22e09039427e

This is a narrow read, not a gate verdict, and it takes no gate-log row.

**Run facts.** At the start and at the end, `git -C D:/wt/textid rev-parse HEAD` printed 8acd4015624bd32d2c58f652795d22e09039427e and `status --porcelain` printed nothing. Main's records were read in D:/wt/read-1201m at fcdc76d44acf99d16fd52474a6093586b0465bdc. The only git commands I ran were rev-parse, status, show and diff, and none of them writes objects. I ran `node --check` on the e2e file: rc 0. My logs and scripts are in D:/wt-data/textid/nr-1201:
- nr-01-diff.txt: the diff from 00159bd8 to 8acd4015.
- nr-02-dr1.mjs and .log: the D-R1 byte count.
- nr-03-file-at-8acd4015.mjs.txt: the file at the head.
- nr-04-mutation-olds.mjs and .log: the counts of the two mutations' Old texts.

By git, the commit changes one file, frontends/shell/e2e/admission-remediation.mjs, with 27 lines in and 10 out. `noCandidates` is gone from frontends/shell/e2e (grep rc 1).

## 1. Each changed line against ADV-2026-12-01-02 item 3

Line numbers below are in admission-remediation.mjs at 8acd4015.

**(a), :687-689: meets item 3, in item 3's order.**
- :687 waits for a count of more than 0 of `.admission-panel .identity-declaration-form`. The wait has a harness bound of 10 s.
- :688 fails the step by name, as `TEXTID' (a)`.
- Only then, :689 requires a count of 0 for `.admission-panel .identity-declaration-candidate`.
- **The form found can only be the refusal's form.**
  - `openPath` runs `runAdmitPath` (AdmissionPanel.tsx:545-554). It sets `opening` before the IPC (:345-350), and it sets `refused` before it returns (:383-401).
  - In `opening` and `refused`, `identityDeclarationOffer` is null (:188), so the admitted offer's form is never on the page here.
  - DECLARE-SESSION' leaves a mapped admission, whose offer is also null (:191).
  - The candidate list is rendered in the same component render as the form (IdentityDeclarationForm.tsx:40-76). So a single read at :689, once the form is present, is a read of that form.

**(d), :710-712: meets item 3, in order.**
- :710 waits, with a bound of 10 s, for the choice's button (`offered`, :645-649). :711 fails by name.
- Then :712 requires a count of 0 for `.admission-panel .identity-declaration-form`.
- **Nothing else can satisfy the button's wait before the reopen's refusal is rendered.**
  - `.admission-row-position-choose` renders only when `rowPositionOffer` is not null. That needs `state.kind === "refused"` with the column `id` (AdmissionPanel.tsx:224-231, :729-734).
  - Before the reopen, the state is the admitted state of `no-id-column.parquet`, left by `openAnotherAndWaitForClose`. (a)'s refused state ended in (a)'s admission.
  - `e2eOpenProjectFolder` resolves only after `runAdmitPath` has set the reopen's refused state (:572-575, :383-401).
  - The button and `formFamily` come from one state object. So the form count at :712 reads the reopen's own render.
- The order is load-bearing, as the ruling says. Before the reopen, the panel shows no-id-column's admitted offer (:648-658), and that offer holds a `.identity-declaration-form` under `.admission-panel`.

**(b), :651, :658-670, :723: meets item 3.**
- `known` is the list of `close_dataset` request texts, read before the click (:658).
- After the click (:659), the step waits for a row at `ok` whose request is not in `known` (:661-666). This is the same predicate as `openAnotherAndWaitForClose` (:242-247), with the same bound (`CLOSE_ROW_TIMEOUT_MS`, 30 s, :199) and the same poll of 250 ms.
- On timeout it throws by name (:667-669). There is no retry.
- The summary is read only after this wait (:671). Only (b) passes `true` (:723).
- **Can a row from before the click satisfy it?** Not in the step's sequence. Every close row on the Console when `known` is read is excluded by its request text, whatever its outcome. The one residual is E-N1 below.
- **Is the row awaited the close of (d)'s open?** Yes, by elimination, and the code does not match it by handle (neither does the helper).
  - The dupkey refusal at :719 opens no handle and does not replace the dataset on the map.
  - The close of no-id-column's open was issued after (d)'s admission, several seconds before `known` is read.
  - The dataset that (b)'s admission replaces is (d)'s, and its close comes from App's close effect (App.tsx:1689-1694).
  - That close follows the commit that replaces `admitted`. So once its row is at `ok`, (d)'s summary is no longer the one read at :671. That closes E-2.

**Other assertions: none removed or loosened.**
- `noCandidates` (old :667) is replaced by `underPanel` (:680). `.admission-panel` contains `.admission-declare-identity` (AdmissionPanel.tsx:611, :649), so the new candidate selector at :689 covers everything the old one did.
- The old (d) check, a candidate count under the admitted offer, could not fail. It is replaced by :710-712.
- Every other line of `choose`, (a), (d), (b) and (c) is unchanged by the diff.

## 2. The words

**The doc comment (the worker's words).** Each changed sentence claims only what the step checks:
- :629, (a): the form on the page and no candidate under the panel. This is :687-689.
- :633, (d): "once the choice's button is present no declaration form is under the panel". This is :710-712.
  - "refused for the same `id`" is borne out: the button renders only for a refusal naming the column `id` (AdmissionPanel.tsx:227).
- :634, (b): the new `close_dataset` row at `ok`, before the summary, once and with no retry. This is :658-670.
  - "(the close of (d)'s open)" holds by elimination (section 1). This is the same reading the ruling gives.
- :635: D-R1, see below.

**The pass note (:732).** Its three changed phrases match :687-689, :710-712 and :658-670.

**The code comment at :657 (the worker's).** It is accurate as the step uses it: the summary changes in the commit that replaces the dataset, and the close is issued from that commit's effect.

**D-R1, by bytes** (nr-02-dr1.log):
- dr1-new.txt (205 bytes) occurs once in the file at 8acd4015, and dr1-old.txt (105 bytes) occurs 0 times.
- At 00159bd8 it was the reverse: new 0, old 1.
- These are ruled words (item 7). I report the place, :635, and propose no words.

**The README.** e2e/README.md is not in this commit. Its :959 clauses on (a), "no candidate listed", and (d), "only the choice offered and no declaration form", are now what the step checks.

## 3. The mutation for (a) under item 4

The mutation is in frontends/shell/src/admission/AdmissionPanel.tsx, line 712. nr-04 found the Old once, as a whole line at :712, and the New 0 times. The file has LF line ends. `splitCandidateColumns` and `fieldValue` are already imported, and :721 uses both.
- Old (verbatim, byte-copied from the file): `          {state.formFamily === "identity" && (`
- New: `          {state.formFamily === "identity" && splitCandidateColumns(fieldValue(state.refusal, "candidate_columns")).length > 0 && (`

**The half it shows: the form present.** A refused identity form with an empty candidate list is not rendered. File A (text `id`, no other integer column, `IdentityMode::StringIds`) has an empty list, so its form is gone. The new (a) check is then red at its own line, :688: "TEXTID' (a): the refusal's declaration form was not on the page within 10s (last count: 0)".

**Why the step reaches :688 and fails nowhere earlier:**
- **Inside TEXTID'.** Only :683-686 come before :687. That is the engine's refusal code, which a UI line cannot change.
- **The suite's earlier steps.**
  - ASSERT', PASTED', AXISTRAP' and NODEF' read only CRS forms, the refusal block or the summary. None reads an identity form, and a `crs` family is untouched by the mutation.
  - MAP' (:532-544) refuses `string-id-refused.parquet` with the list `parcel_key`. That list is not empty, so the form and its candidate render as before.
  - DECLARE-SESSION' reads the admitted offer (:648-658), which this line does not govern.
- **After TEXTID'.**
  - DUPKEY' and BOTHNEEDED' refuse files whose lists are not empty: dupkey's integer `id` (fixture.rs:1239), and `parcel_key`. So I expect no change there.
  - CONFLICT' has family null.
  - TEXTID's (d), (b) and (c) are not reached.

## 4. The other half

**MAP', admission-remediation.mjs:539-543.**
- It reads `.identity-declaration-candidate` in the refused state and requires exactly `["parcel_key"]`.
- That element sits under `.admission-panel`, in the refused block's form (AdmissionPanel.tsx:611, :712-724).
- This is the same render path that (a)'s :689 reads.

**DECLARE-SESSION', :576-588.**
- It reads `.admission-declare-identity .identity-declaration-candidate` in the admitted state and requires `["parcel_key"]` (:586).
- `.admission-declare-identity` is inside `.admission-panel` (AdmissionPanel.tsx:611, :649).
- **The advisor's read is borne out by the code.** The selector is not written with the `.admission-panel` prefix, but the element is under it.

**At b7a3dae6.** Both steps passed with `parcel_key` in E-1: ts-1201/ts-31-admission-E1.log lines 13-14.

## 5. The architect's mutation for (d) (item 5)

The mutation is in frontends/shell/src/admission/AdmissionPanel.tsx, line 393. nr-04 found the Old once, as a whole line at :393, and the New 0 times.
- Old (verbatim, byte-copied from the file): `        formFamily: options.reopen !== undefined ? null : nextFormFamily(priorFamily, outcome.refusal.code),`
- New: `        formFamily: nextFormFamily(priorFamily, outcome.refusal.code),`

**What it does at the reopen.** The previous state is no-id-column's admitted state, so `priorFamily` is null (:387). `nextFormFamily(null, "engine.identity_unusable")` is then `"identity"` (:32-36, :54-57). The reopen's refusal renders the identity form (:712-726) beside the choice (:729-734).

**Why it fails nowhere earlier and is red at its own line:**
- **Only reopens change.** No step before TEXTID' reopens. `e2eOpenProjectFolder` is called only at :708.
- **(a) is untouched.** (a) is a direct open (`options.reopen` unset), so its result is the same as today.
- **The rest of (d) passes as before.** The save, the file checks, the close wait and the reopen's code (:699-709) do not depend on the form. The button renders (:710-711), because `rowPositionOffer` does not read `formFamily`.
- :712 is red: "TEXTID' (d): the reopen's refusal opened a declaration form; only the choice is offered".

## 6. The posture (ADV-2026-11-29-06), for this commit

- **(a) docs/09: changes nothing.** The commit's only file is the e2e harness. `git diff --stat` from 00159bd8 to 8acd4015 over protocol, frontends/shell/src-tauri, frontends/shell/src, docs, engine, kernel and renderer is empty. No product code, dependency, capability or credential path changes.
- **(b) ADR-019 and ADR-020: changes nothing.** The same empty diff covers protocol/ and src-tauri. No data-plane, ticket, token or Origin path is touched.
- **(c) What the page may call: changes nothing.**
  - No file under capabilities or src-tauri changes, and no command is added.
  - The harness calls hooks that already exist: `openPath`, `e2eOpenProjectFolder`, `queryWithFilter`, `capturePixels`, and the save hook. They are registered only in an instrumented build (AdmissionPanel.tsx:543-586).
  - Its new reads are DOM queries and Console reads made from the harness, through `page.evaluate`.

## 7. Findings

**Correctness: none.**

**Evidence:**

**E-N1. (Evidence; not blocking; if made, the correction changes test code only.)** (b)'s `known` is read in one call that also expands the Console (`readConsoleRows` at :658). `openAnotherAndWaitForClose` first expands the Console, waits for `aria-expanded` to read `"true"`, and only then reads `known` (:232-239). `choose` skips that wait.
- **Why it matters.** At (b) the Console is collapsed again, because the helper's `finally` at (d) collapses it (:252-258).
- **How a stale `known` could arise.**
  - On expansion, ConsolePanel first renders the `entries` it held when it was last collapsed (ConsolePanel.tsx:43, :67). Its effect then sets the live entries (:49-59).
  - Those stale entries end at (d)'s helper, so they lack the close of no-id-column's open.
  - If `known` were read from the stale render, that close row, which is from before the click, would satisfy the wait.
- **Why ordinary use does not reach it.** In React 18.3 (package.json), the effect of a click-driven render is flushed synchronously, and its `setEntries` is a non-time-sliced default-lane render, queued as a task before the next CDP call from the harness arrives. `readConsoleRows` makes two further CDP round trips before it reads. So the gap lies inside React's scheduling of one effect between CDP calls.
- **The predicate and bound meet item 3.** The departure is only from the helper's expansion wait.
- **If the advisor wants it closed,** it is a changed assertion under item 3's last bullet. It should land before the series, so that the four runs are of the final step. One way is to read `known` the way the helper's :232-239 does.
- **I propose no words,** because this is a code matter.

**Documentation: none.**

**Observation, not a finding.** `choose("(b)", true)` leaves the Console expanded for the rest of the suite. The helper restores the Console as it found it (:252-258).
- I checked the later steps' unscoped reads: CONFLICT' :857-859 and OVERBOUND' :1016-1023.
- The admission panel's region comes before the activity region in the DOM (StudioLayout.tsx:381, :449). So the panel's own `.admission-refusal-*` is found first wherever a refusal is shown.
- The Console's rows render no forms.
- So I expect no change in DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST' or OVERBOUND'.

**Verdict of this read: holds.** Text-id's four runs at the port may start at 8acd4015, unless the advisor takes up E-N1 first:
1. E-1, whole.
2. M-25.
3. The (d) mutation in section 5: red at :712.
4. The (a) mutation in section 3: red at :688.

Files:
- D:/wt/textid/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/textid/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/textid/frontends/shell/src/admission/IdentityDeclarationForm.tsx
- D:/wt/textid/frontends/shell/src/console/ConsolePanel.tsx
- D:/wt/textid/frontends/shell/src/App.tsx
- D:/wt/textid/frontends/shell/src/layout/StudioLayout.tsx
- D:/wt-data/textid/nr-1201/nr-01-diff.txt
- D:/wt-data/textid/nr-1201/nr-02-dr1.mjs
- D:/wt-data/textid/nr-1201/nr-02-dr1.log
- D:/wt-data/textid/nr-1201/nr-03-file-at-8acd4015.mjs.txt
- D:/wt-data/textid/nr-1201/nr-04-mutation-olds.mjs
- D:/wt-data/textid/nr-1201/nr-04-mutation-olds.log
- D:/wt-data/textid/ts-1201/ts-31-admission-E1.log
