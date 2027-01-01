BUILT - tests 84bd2a7e0851a55dd9a11f5d17e91120ae57c3c8, merge 0dd4e9207bdfe6cbed7b549ecb4f3647be5eb006, words 6ba4721369a5fbea180e2876847142aaaf25b158 (head). Size 238 lines (220 added, 18 removed), 6 files, against 350 and 6.
REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-tests-main-and-words-worker-report.md

Checkout D:/wt/prompt-build-0101, status empty, not pushed. Logs in D:/wt-data/prompt-0101/final59/logs.

**Tests** (kernel/src/permission/approval.rs; each failure is the test's `assert_eq!` of the whole prompt, line 518 for P1, 548 for P4)
P1 = a_parent_folders_hidden_characters_are_replaced_and_counted. P4 = a_prompt_without_hidden_characters_is_as_it_was.

a. New tests on the product code from before the piece (approval.rs and error.rs). P1 red at line 494, the path printed raw and no count line. P4 green. The filter gave 64 passed, 4 failed (also the name, grantor and refusal tests), 1 ignored. Put back, `git diff` showed the tests alone.
b. At the head with the new tests, 68 passed, 0 failed, 1 ignored; P1 and P4 green by name.
c. Each mutation alone, each red by name; after each put back `git diff` showed the tests alone. COUNT is `let hidden = given_and_shown.filter(|(was, is)| was != is).count();`.
- P1, side by side once. COUNT became a `marks` vector of `was != is`, `dedup()`, then the count of true. Printed 2, wants 3.
- P1, control characters left out. COUNT's filter became `was != is && !was.is_control()`. Printed 2, wants 3.
- P1, destination raw. The format argument `destination,` became `self.destination_display,`. The row held the raw characters (the name test failed too).
- P1, second line on the count. `if name != self.confirmation_phrase {` became `if hidden > 0 {`. The second line was printed, none wanted.
- P4, second line on U+FFFD. The same line became `if name.contains('\u{fffd}') {`. The second line was printed, none wanted.
- P4, number from U+FFFD. COUNT became `destination.matches('\u{fffd}').count()`. A count line saying 1, none wanted.
- P4, count line at zero. `if hidden > 0 {` became `if hidden < usize::MAX {`. A count line saying 0 (the grantor test failed too).

**Merge** of 3f0e402e470ee71fec4554ee460be07c53fd5295, no conflict. By script, the merge commit's tree equals `git merge-tree --write-tree HEAD^1 HEAD^2` (both 24df642f0b0eb0f192f464db624ff04c834c7669), so every file is what git joins from the two parents.

**Words**, OLD and NEW taken from the gates' reports by pattern. All 5 NEW equal to their source, each standing once, and no OLD left. With each OLD put back, KNOWN-LIMITATIONS.md is the file as before, and so are the module comment's words (the break joined). Pair 3 carries ADV-2027-01-01-59.
The break in the module comment is between "parent folder" and "alone.": the first line ends "nothing catches a change of the parent folder" (100 wide, other lines of the block reach 103), the next is `//!   alone.`

**Checks**
- verify-cites on KNOWN-LIMITATIONS.md, after staging: exit 0, PASS across 1 file.
- verify-quotes on KNOWN-LIMITATIONS.md: exit 0, PASS, 0 checked, 14 ruling cites resolved, 0 errors.
- `cargo fmt --all --check`: exit 0.
- Neither check named a path of pair 3.
- `cargo clippy --locked -p spatial-kernel --all-targets`: exit 0, 13 warnings in 11 files, none a file this branch changes.
- `cargo test --locked -p spatial-kernel`, whole, once, at 6ba4721369a5fbea180e2876847142aaaf25b158: exit 0; 691 passed, 0 failed, 60 ignored, 84 result lines.
- libduckdb-sys was compiled in no build of either hold, so there is no CXX line to show.

**Holds** (2027-01-01, both released)
1. asked 14:16:53Z, begun 14:16:55Z, ended 14:20:01Z.
2. asked 14:20:29Z, begun 14:35:03Z, ended 14:50:27Z.
The floor held at step 1 and at every reading: both starts, after each of the 9 builds of hold 1, after clippy, the test build and the whole run in hold 2, and both ends.

**Posture**
- docs/09: these three commits change nothing.
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing.

**Where I left the page, and why**
- Step a restored error.rs's product code as well as approval.rs's, as step 2 of my build did; P1 and P4 read as ordered either way.
- Before hold 1 I ran `cargo fmt --all -- --check` once with the new test file copied into the checkout and put back, tried the mutations and the words script on copies under tmp/, and ran `git merge-tree` to see a conflict early.
- The wording of the two "RECORDED MUTATION" comments is mine.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
