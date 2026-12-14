Merge check: PR #413 at 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c
Verdict: HOLD

Written by the advisor under the human's delegation of 2026-11-13. The piece is G-N1's twin on `release/v0.2` (node `strings-g-n1-twin-on-release-v0-2`). Read from 2026-12-14T20:22Z.

**Read by me:** the PR's state and checks by gh; the branch's two commits and its whole diff against `release/v0.2`; the architect's build gate (row 1122) and the reviewer's build gate (row 1123), each whole; on the branch, by grep, the Row scope options and the dialog's style in the panel. **Not yet read:** the form's amendments, the PR body, the series report, the narrow read before the build (row 1121), and main's runs. I did not run my byte check. These are read when the hold is lifted.

**Why HOLD.** One thing waits for the human, so check 4 is not met.

- The architect's build gate names a case the form did not list (its B9, finding F1) and sends its reading to me. On the branch the approval dialog still stands, and the two Row scope options stay enabled while it is open. An operator can prepare a Whole dataset export with a filter on and then click Current view. The Export section then shows the human's N1 sentence, "This export uses the map extent, not your filter. It can include features your filter hides.", above a dialog whose export is the whole file. A Publish there writes the whole file and is not refused.
- I checked the two facts on the branch: the Whole dataset option has no disabled condition, the Current view option is disabled only by the panel's own Current view condition, and the dialog is drawn inline, with no overlay over the section.
- Both gates count no clause untrue. The architect reads "This export" as the export the section's own controls would make, and says the sentence is not true of the standing attempt. The case is older than the piece: the sentence that N1 replaces showed in the same place under the same condition.
- N1 is the human's own sentence. Their approval of ADV-2026-12-06-14 says that a clause found untrue comes back to them before it changes anywhere. Whether N1 is untrue here turns on how their sentence is read, and ordinary use reaches the case. I do not settle that reading for them.

**What would settle it.** The human's answer to the draft ADV-2026-12-14-13, filed under `state/directives/`. With a yes, N1 goes into v0.2 as approved and this head can be checked to the end as it stands. With other words, the piece changes and is gated again.

**What I found in order so far.**
- The PR is the custodian's own, from a branch of this repository, based on `release/v0.2`, out of draft, mergeable and clean, with fourteen checks passing.
- Two commits on the base 4c7f9dd5, the tests and then the change, with no merge commit. `release/v0.2` is still at the base.
- Five files, 16 lines added and 15 removed: KNOWN-LIMITATIONS, the walkthrough, `publish.rs`, `types.ts` and the panel's unit test. No ADR, dependency, lockfile, workflow, licence, capability or mod file.
- Both gates are PASS WITH NOTES. Each says "changes nothing" for docs/09, for how the data plane admits a consumer (ADR-019, ADR-020) and for what the page may call.
