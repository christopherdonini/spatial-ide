# G-ST (strings-g-st-status-line-words), the narrow read of the main-in and row M16, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), the narrow read of ADV-2026-12-12-25 item 4 and ADV-2026-12-12-27 item 4; by the facts script its first call was at 2026-12-12T19:01:51.023Z and its last at 2026-12-12T19:07:59.154Z, on claude-opus-5-5 alone, its calls Bash 62, Read 8, SubagentHandback 1; the 31 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T19:08:46Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13349 bytes, sha256 0d76969d108fdaabfad9dfb445d645492de2e6e9310fba35695bf75385418fdf). Nothing is changed. Gate-log row 1100. Its finding 1 is the form's Amendment 3.*

---

G-ST MAIN-IN AND ROW M16 AT 1ad8caef, REVIEWER: PASS WITH NOTES; shared paths hold yes; numbers and ids once yes; four strings as New at every place yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; M16 differs by the two paths and the note alone yes; references resolve to the same lines yes; departure accepted; findings 1, of which before the merge 1 (cut/strings-g-st-status-line-words @ 1ad8caefc002e5780fcece5d46af5e86a2da74c0)

**The verdict.** No finding fails the gate. The one finding is under Documentation, and it is a record still owed before the merge request.

**Entry checks** (rv/n-01-sizes.mjs, rv/n-02-sizes.out, exit 0)
- HEAD printed N 1ad8caefc002e5780fcece5d46af5e86a2da74c0.
- The porcelain was empty.
- ls-remote printed N.
- The six given files matched SIZES.txt in size and in sha256.

**Topology** (rv/n-03-topology.txt)
- N's only parent is H. H's parents are W 6046716c and M 597d0a32, and their merge base is 4ce2f346.
- The branch changes 11 paths. Main changes 91 paths since the merge base; the main-in worker's own w-02-paths.txt also lists 91. There are 3 shared paths.
- H to N changes MANUAL-WALKTHROUGH.md alone, 1 line added and 1 deleted. M to N changes the eleven paths of §7 and no other.

## 1. The three shared paths hold together, as words and as code: yes
Files: rv/n-04-branch-hunks.diff, rv/n-05-main-hunks.diff, rv/n-06-main-hunks-trunc.txt, rv/n-08-main-added-grep.txt, rv/n-11-check.mjs, rv/n-12-check.out, rv/n-22-main-all.diff.

**My own merge-file check** (`git merge-file -p` on W, the base and M, exit 0 for all three):
- At H, all three paths equal the merge-file result.
- At N, KNOWN-LIMITATIONS.md and candidateArmSession.ts equal it. MANUAL-WALKTHROUGH.md differs at line 912 alone, which is row M16.

**KNOWN-LIMITATIONS.md**
- Main's hunks touch item 4's "On main" paragraph and its comment, item 10's comment and its "On main" paragraph, item 43's title, text and comment, and item 70's title, text and comment. They also add item 76.
- The branch's hunk touches item 7's quoted sentences and appends the note to item 7's comment.
- The two sides' hunks are disjoint, and no line main added holds an Old or New fragment of the four strings.
- Item 10's comment names walkthrough rows M7 and M8 for the reopen. The branch adds a dated note at the end of M7 and leaves its steps as they were, so that reference still holds.
- Item 56, whose paraphrases §2.5 relies on, is not changed by main.

**MANUAL-WALKTHROUGH.md**
- Main changes the Part AD intro paragraph and appends Part AI with its result log.
- The branch changes K2, K3 and L6 in place and puts dated notes on L1, M7, M15 and M16.
- No line main added holds any of the four strings, Old or New.

**candidateArmSession.ts**
- Main adds the optional `onTileRequestIssued` to `CandidateArmSessionDeps`, with its calls in `onBatch` and `onTerminal`.
- The branch changes one comment line, the doc of `standingWithinBudgetComplete`.
- N differs from M by that comment line alone (rv/n-21-MN-code.diff). Main's diff of frontends/shell/src since the base has no line touching residencyStatus, the `FIRST_LOOK_*` constants or the status text.

**The whole of main's diff since the base:** every added or removed line holding an Old fragment is under state/. Main brought no product line holding one.

## 2. No number or row id stands twice: yes
Files: rv/n-11-check.mjs, rv/n-12-check.out, rv/n-13-ids.mjs, rv/n-14-ids.out.

**KNOWN-LIMITATIONS at N:** 77 item headings and 77 distinct numbers; none stands twice. At W there are 76; item 76 is main's addition.

**The walkthrough at N:** 260 table rows and 259 distinct ids. Only P1 stands twice, at lines 1528 and 1691, as it does at the base, W and M. My first count's regex also reported E4 twice, but that was a misread of row id "E4.5"; the exact-token recount in rv/n-14-ids.out has E4 once.

## 3. The four strings stand at N as the form's New, at every place: yes
Files: rv/n-15-blobs.txt, rv/n-17-grep-counts.txt, rv/n-19-q356.mjs, rv/n-20-q356.out, rv/n-21-MN-code.diff.

**Method.** The four New strings were taken from the form's §0.1 fences at N, and each was counted byte for byte. The eight paths main did not change have the same blob at N as at W, and the form at N is M's blob 44158665.

**`frontends/shell/src/residency/residencyStatus.ts`** (507 lines)
- `residencyStatusText`, case "candidate-within-budget", its return: C-1 ×1.
- Case "candidate-over-budget", the no-total arm of `base`: C-2 ×1.
- `FIRST_LOOK_FAILED_NO_FRAME_TEXT`: W1 ×1.
- `FIRST_LOOK_FAILED_TEXT`: W2 ×1.

**`frontends/shell/src/residency/candidateArmSession.ts`**
- The doc of `standingWithinBudgetComplete`: C-1 (with N) ×1. The Old parenthetical still stands once at N, in a comment other than the `standingWithinBudgetComplete` doc. The form's §2.4 keeps the history comments, and M to N changes this file's one doc line alone.

**`frontends/shell/src/residency/residencyStatus.test.ts`**
- C-1 (N=42) ×2: the renamed within-budget test and the renamed settled-complete test.
- C-2 (N=900) ×5: on its own or with a suffix.
- RS-F1's local `W1` ×1 and `W2` ×1.

**`frontends/shell/src/residency/candidateArmSession.refusal.test.ts`**
- The consts `W1` ×1, `W2` ×1 and `OVER_BUDGET` (C-2, N=3) ×1.
- SR-A4 and SR-A-apply-success: C-1 (N=3) ×2.

**`frontends/shell/src/residency/candidateArmSession.test.ts`**
- U-FL3: C-1 with `${FEATURES}` ×1.

**`frontends/shell/src/App.streamFailure.test.tsx`**
- The const `W1` ×1.

**The three suites**
- `layout.mjs` `WITHIN_BUDGET_PATTERN` and `regression.mjs` `FIND_WITHIN_BUDGET_PATTERN` are byte-identical.
- In `open-fills-fit-view.mjs`, `WITHIN_BUDGET_TEMPLATE` gives C-1. The `.source` of its `WITHIN_BUDGET_PATTERN`, which I built by evaluating the expression, equals that pattern.

**KNOWN-LIMITATIONS item 7**
- Its four lines equal §2.5's New block.
- Its comment ends "ADR-028. " followed by the §2.5 note, with date 2026-12-12 and the piece's name, then " -->".

**The walkthrough**
- K2, K3 and L6 each begin their Expected cell with §2.6's tag (2026-12-12), and each holds both of its New spans once.
- L1, M7, M15 and M16 each end with their §2.6 note, dated 2026-12-12.

**Old fragments in product lines** (state, governance, site and spikes left out)
- At W, H and N alike: 33 lines with "features in view", 1 with "the farthest areas of this view are not drawn" and 12 with "Zoom in to see more detail". W1 and W2 Old: 0.
- The places are W's, and they are the places §2.4 and §2.8 keep.

## 4. The posture, for the merge and the line at N, against the form's §9
Files: rv/n-21-MN-code.diff and the posture-check call.

M to N touches the eleven §7 paths alone. Its code lines are string literals, test names and expectations, suite patterns and comments.
- **(a) docs/09: changes nothing.** No docs/ path is in M to N.
- **(b) ADR-019 and ADR-020: change nothing.** There is no SKP command, admission ticket, listener, origin or CSP change. The only `skp.` token is inside S-W1's comment in `residencyStatus.ts`.
- **(c) The page's calls to the host: change nothing.** M to N adds, removes or changes no Tauri command, capability or binding call, and touches no src-tauri path. Main's own src-tauri changes since the base came in on main and are not the piece's.

## 5. Row M16's line at N differs from main's (M's) by the two references' paths and the dated note, and by nothing else: yes
Files: rv/n-19-q356.mjs, rv/n-20-q356.out.
- M16 at the base equals M16 at M, and M16 at W equals M16 at H.
- The line at N equals M's line with exactly two changes plus the note:
  - the old rooted shell-folder path becomes `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md` with line 63 kept;
  - the bare-name reference becomes that same path with line 24 kept;
  - §2.6's M15/M16 note, dated 2026-12-12, is appended before the closing " |".
- Count of the old forms at N: 0. Count of the new forms: 1 each.
- The row's unrooted line-15 reference, written with no file name, is unchanged.

## 6. Each new reference resolves, to the line the old one named: yes
Files: rv/n-18-move.txt, rv/n-20-q356.out.
- **The move** is a8ae51d9 (R100, a rename with no change), and its parent is 51a2cbad7222a63c69b6b26a1ac6833425ca77f9.
- **The blob** at the old path in 51a2cbad equals the blob at the new path at N.
- **The hashes** are sha256 of one line plus LF:
  - line 24: before the move a5ff9ec4e4a5f146d26cb62b54667c55e7719da1491299a39fc7ed2558b0b373; at N a5ff9ec4e4a5f146d26cb62b54667c55e7719da1491299a39fc7ed2558b0b373.
  - line 63: before the move 48bf884cdc9329abe4959d152da5ae440305ba8b9b9a0fd91b5a4d8fd756b728; at N 48bf884cdc9329abe4959d152da5ae440305ba8b9b9a0fd91b5a4d8fd756b728.
- **The quotes:** each of the row's two quotations marked verbatim is contained byte for byte in its cited line at N. The line-15 reference's quotation is in line 15 at N (sha256 93a180b288e73a3d41c703073a2efed993a0d23337a2a7a3028e0f6f0bfc171b).

## 7. Verdict on the departure (ADV-2026-12-12-27 item 2): accepted
The change replaces the path text inside two backticked line references, above the note. None of the following changes by a byte: the promise the row quotes, its steps, its expected sentences, or the dated note. The new paths name the same file at the same lines (6). The change departs from the letter of §8 item 9 and changes none of the row's words of substance. It needs the amendment that records it (finding 1).

## 8. The custodian's script

**item3-H.md agrees with what I read:**
- check 1 yes: the 8 blob ids match mine.
- check 2 yes: merge-file exit 0 and equal; sizes at H 300429, 410080 and 150064 B match.
- check 3 yes: H differs from M by one deleted and one added comment line.
- check 4 yes: by my count with state, governance, site and spikes left out, 33/1/12 product lines and the W1 and W2 fragments 0, the same at W and H. Main added or removed no product line holding a fragment. Its header's 91 main paths also matches mine.

**item3-N.md agrees with what I read:**
- check 1 yes;
- check 2 yes: line 912 alone, the M16 line from H with the two paths replaced;
- check 3 yes;
- check 4 yes: the same counts at N.

## Findings

**1. The record of the departure is owed.**
- **Where:** `governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md`, after Amendment 2.
- **Class:** Documentation. It does not block the verdict; it must be fixed before the merge request.
- **What is wrong:** at N the form records neither the main-in nor the departure from §8 item 9. Read on sight, that item blocks the M16 change. ADV-2026-12-12-25 item 6 and ADV-2026-12-12-27 item 2 order one appended amendment, headed as written after the result was seen. It must give the merged head, the script's output with its hash, this read's row, CI, the check's refusal, the two pairs, ADV-2026-12-12-27, and that §8 item 9 otherwise stands. It must land before the merge request, with CI green at its head (ADV-2026-12-12-27 item 5).
- **Old/New:** no words to replace; the amendment is appended.

**Notes, not findings against this piece:**
- Row M18 at N, which main also has, still writes its POLISH-form references by the bare file name with line numbers. The piece does not change that row, and the M16 worker's cite-check output did not flag it. This is a lead for the docs lane.
- The main-in worker's report gives 82 main-side paths, but its own w-02-paths.txt lists 91. That matches item3-H and mine. ADV-2026-12-12-27 item 7 already batches this.

## Files read
- In D:/wt-data/gst-mainin-1212/ref: SIZES.txt, ruling-25.md, ruling-27.md, worker-mainin.md, worker-m16.md, item3-H.md, item3-N.md.
- In D:/wt-data/gst-mainin-1212/w: the folder listing, w-01-entry.txt, w-02-paths.txt (headings and count).
- In D:/wt-data/gst-m16-1212/w: the folder listing; the tails of m16-fix.out, moved.out, queue.out, site.out, verify-cites.out, verify-quotes.out, verify-test-claims.out and verify.out.
- Git objects in D:/wt/gst at the base, W, M, H, N, a8ae51d9 and 51a2cbad:
  - the form at N, whole;
  - KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md;
  - candidateArmSession.ts, residencyStatus.ts and the four test files;
  - the three suites;
  - the POLISH form at both paths;
  - the diffs base to W, base to M (all paths), M to N, and H to N.
- My files: D:/wt-data/gst-mainin-1212/rv/n-01-sizes.mjs to n-22-main-all.diff, and n-11-mf-{1,2,3}-{base,W,M} (merge-file inputs).

## Paths needed and not given
None.

## Departures from the brief
- **cd:** my second call began with `cd /d/wt-data/gst-mainin-1212/ref 2>/dev/null;` before reading the ref files with full paths. The brief says no cd. It changed nothing.
- **ls outside my folders:** I ran ls on D:/wt-data/gst-m16-1212/w, a folder named for reading but not one of my folders.
- **File names:** my files carry a suffix after their number (n-01-sizes.mjs and so on). One script, n-11, wrote nine merge-file input files named n-11-mf-*. No file was overwritten.
- **Commit bodies:** I printed the H and N commit bodies through `grep -v '@'`, to keep any address out of my files.
- No test suite, build or app ran. No git write was made.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-status-line-words-main-in-narrow-read-reviewer.md
No call was refused.
