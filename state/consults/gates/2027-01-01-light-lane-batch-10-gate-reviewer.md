VERDICT: PASS WITH NOTES — light batch 10 at af63c4043, reviewer: items in a, b, c, d, e, g, h, out f; mutations red 2 of 2; blocking findings 0

cut/the-tenth-light-batch @ af63c4043b8aa6ecb4996290c592cd453f7d9e7c

REPORT PATH: state/consults/gates/2027-01-01-light-lane-batch-10-gate-reviewer.md

**Correctness: none. Evidence: none. Documentation: two findings, D-1 and D-2, both on the pull request's text, to settle before the merge.** Item f's words are true. It goes out because of its kind alone.

## The eight items

| Item | 1. Kind, none of the ten | 2. Behaviour | 3. Words | 4. True | 5. |
|---|---|---|---|---|---|
| a | 6, a new test | none; 12 lines added inside the test module | the assertion equals note N1 | holds what its name says | IN |
| b | 2, with its source comment | none | equal to ruling 35 item 3 and note N2 | yes | IN |
| c | 2, with its source comment | none | equal to ruling 74 item 5 | yes; the custodian's two sentences too | IN |
| d | 3 | none; one comment line | equal to batch 9's D-1 | yes, shown by my run | IN |
| e | 1 (README) and 3 (library head comment) | none | equal to ruling 74 item 7 | yes | IN |
| f | **not of the seven kinds** | none | equal to ruling 74 item 7 | yes | **OUT** |
| g | 1 | none; one clause | ruling 88 item 5 orders the entry and gives no words | yes | IN |
| h | 3 | none; comment lines alone | equal to answer 5, all five places | yes | IN |

No item leans on another. b and c share a file but not a line. f is the only commit of the batch on its file, so one revert takes it out cleanly.

**How answer 3 was checked.** My script takes each commit's parent, swaps the old words for the new ones, and makes white space and comment marks one space. The result equals the commit's file for b, c, d, e (both files), f, g and h (both files). Each old text stood exactly once. For a, the script compares the assertion with note N1.

## Item f, why it is out

- The form admits a document only if it sets no rule. `SKP-V0.md` calls itself "normative for v0" in its Scope paragraph. The changed bullet stands in section 10.3, whose title is "The contract".
- The old clause said what the kernel does not hold. That is a statement of the contract, not a description beside it.
- Kind 5 does not help: no message text on the wire changes.
- None of the ten exclusions names it, but the form says that in doubt an item is not of the lane.
- The words themselves can go in unchanged by another way. Until then, main keeps a sentence in the protocol document that is untrue, and that stands against the kernel's README after e.

## The clauses, with their symbols

**b**
- The `--attributes` arm of `run` in `publish-bundle.rs` splits at commas, trims each part and drops empty ones. If the flag is given twice, the last list replaces the first.
- `admit_projection` in the engine's `attributes.rs` admits every name or refuses the publish. It refuses an unknown name, `id`, the geometry or identity column, a name given twice, and more than 32.
- `preflight_pinless_parts` takes the projection from that list alone and compiles the style against the same names. The bundle carries exactly the list.
- **No list given:** the list is empty, the line reads in its form without attributes, and the bundle carries no attribute column. The new clause and the one before it can both be read then.

**c**
- `applyFilter` in `App.tsx` commits the filter only when the new request was issued. After two refusals the earlier filter stays in `activeFilter`, and the second refusal goes to the session log alone.
- `FilterPanel` then shows its "Applied:" line. After a reopen or a Recover it shows its not-applied line instead. "Can" covers that, and it covers the case with no earlier filter.
- The refusal is the panel's last child, below that line. For a card change it stands at the foot of `ClauseCards`, which follows the panel, so it is also below.
- **Out of sight:** yes. `.region-inspector` scrolls, and the tester's run B found the refusal past the window's bottom.
- **The item's last clause** still reads true. "Neither" means the two runs that the item describes; the third is named in the comment only.
- **The custodian's two sentences:** both true. The sentence is the reviewer's and ruled in 74 item 5. Run B held the connections and its five pictures show an empty map. That run's first look was held too, so its map had never drawn features. The comment does not claim otherwise.

**d** — see the mutations.

**e and f**
- `StepRecorder` holds `State`: opens, records and reserved names.
- `Record` holds its folder, its holder, the open file, the last step's id, and `Reached`. `Reached` is the last filter, fill colour or match, outline colour, fill opacity and outline width that a step set. `note` runs only after the line was written.
- A Recover fills `Reached` from the recovered steps, so "what the steps last set" stays true there.
- `Open` holds its name, its dataset identity, the project it is bound to or was reopened as, and `started_filter`, which `reopened` alone sets.
- **Is it the whole of it?** Of the workspace's values, yes. The rest is identity and bookkeeping. The style that a reopen started from is not held, and the comment on `differs` in the project module says so.
- "Applies nothing and replays nothing" is true.
- **Other sentences that still say none is held:** I searched `docs`, `kernel`, `protocol`, `engine`, the shell and the limitations list. I found only the one in ADR-036, which is known. After f's revert, the protocol document's stands again.

**g**
- `unplaced-rows-timing.mjs` takes `--q 6` with `--marks on` or `off`, and its head comment has a line on it.
- "The receive split" names it rightly: `splitOpen` in `receiveSplit.mjs` splits one open, from its first stream to its first complete picture, into rows.

**h**
- All five places are as answer 5 has them.
- The handler list is compared with the sent commands in the test "the host registers exactly the SKP commands sent by the client". The event name is compared in the test on the progress event.
- The helper takes comments out of the block before it reads names. Its pattern ends at the first close, so an entry after an inner close would still count, as the comment says.
- **Is a count left?** The stale "seven" and "eighth" are gone. "Eleven" and "twelfth" still stand in the class A block, in a test's name and a backstop comment. They are right today, because the list has eleven. See N-2.

## What reads the nine files

- **`KNOWN-LIMITATIONS.md`:** the cite and quote checks, and `rotate-plan-summaries.mjs`, which looks for item numbers. No number changed.
- **`SKP-V0.md`:** the two checks, and `citationIntegrity.test.mjs`, which resolves section marks. No heading changed.
- **The two READMEs:** the two checks. I found no reader in the site's or the bundle's scripts.
- **`skp/client.ts`:** the app compiles it, and tests such as `surfaceCompleteness.test.ts` and `soleCaptureSite.test.ts` scan it. The changed comment holds no call form.
- **`surfaceCompleteness.test.ts` and the mint-window test:** vitest. Comments alone changed, and the first leaves itself out of its own scan.
- **`lib.rs` and `approval.rs`:** the compiler. The first changes doc comment lines alone, the second its test module alone.

## The mutations

**Item a, red.** In `compose_published_columns`:
- OLD line: `.map(|name| name.replace(is_hidden, "\u{fffd}"))`
- NEW line: `.enumerate().map(|(i, name)| if i == 0 { name.replace(is_hidden, "\u{fffd}") } else { name.clone() })`
- 8 passed, 1 failed: `a_hidden_character_in_a_later_name_is_replaced_too` alone, as declared. It failed at its `assert_eq!`.
- Left: the second name as `c\u{2028}d`. Right: `c` U+FFFD `d`. The first name was replaced on both sides.
- This is the change that its comment gives. Restored with an empty status, then 9 passed, 0 failed.

**Item d, red.** In `endRefusedLook`, the filter part of the line became the constant `filter=set`.
- 15 passed, 1 failed: `a_refused_look_with_no_filter_says_so_in_its_line` alone.
- Expected `filter=none area=none`, received `filter=set area=none`, as the comment says.
- Restored with an empty status, then 16 passed.

**My first try at d gave no result.** Both its runs failed before any test, because the generated notice file was missing in this worktree. I then ran the shell's own two prebuild steps, `buildViewerFirst.mjs` and `generate:notice`, and made the change a second time. They left only git-ignored files there: the notice and the viewer's build output. So d's change was made twice, not once.

## Once for the batch

- **Bounds:** nine commits, the first one empty. Nine files, 40 added and 19 removed, 59 in all. Every changed line belongs to its item. With f out it is 57 lines in eight files.
- **The declared list** equals what was built, and each item names its ruling. The first commit's message, without its sign-off line and its two trailer lines:

```
chore: the tenth batch of the light lane, its items and tests, declared before the change

One new test, two limitations, two documents of the kernel and its protocol,
one entry of the suites' README and comments, one commit for each item, under
ADV-2026-12-31-02 (approved by the human on 2026-12-31) and the standing form
governance/forms/root/LIGHT-LANE-STANDING-FORM.md. Each item names the ruling
that holds its words. This commit is empty.

a. kernel/src/permission/approval.rs:
   one new test, on a hidden character in a second name.
   Ruling: ADV-2026-12-31-35 item 2.
b. KNOWN-LIMITATIONS.md:
   item 66 says which columns the tool's bundle carries.
   Ruling: ADV-2026-12-31-35 item 3.
c. KNOWN-LIMITATIONS.md:
   item 126 says what the Filter section can still name after two refusals;
   its source comment names the run that looked at the map.
   Ruling: ADV-2026-12-31-74 item 5.
d. frontends/shell/src/residency/candidateArmSession.mintWindow.test.ts:
   the red change of a test of the ninth batch, as a comment beside it.
   Ruling: ADV-2026-12-31-46 item 1.
e. kernel/README.md and kernel/src/lib.rs:
   what the session history holds in memory.
   Ruling: ADV-2026-12-31-74 item 7.
f. protocol/skp/SKP-V0.md:
   the same, in the protocol document. It is an item of its own, so that it can
   be taken out alone. Ruling: ADV-2026-12-31-74 item 7.
g. frontends/shell/e2e/README.md:
   the entry of the timed suite names its sixth question.
   Ruling: ADV-2026-12-31-88 item 5.
h. frontends/shell/src/console/surfaceCompleteness.test.ts and
   frontends/shell/src/skp/client.ts:
   five comment places, a count of commands that went stale and two things that
   the comments did not say. Ruling: ADV-2026-12-31-67 item 2.

Test, new, in a:
  a_hidden_character_in_a_later_name_is_replaced_too
  Two names, each with a hidden character: both are shown with U+FFFD.
  Mutation: in compose_published_columns, the characters are replaced in the
  first name alone. Predicted: this test alone goes red.

No existing test is changed; d and h change comments in test files alone.
```

- **Messages:** each of the nine has one sign-off line and one co-author line with a model. None has an at-sign outside those lines.
- **Line references:** none now points elsewhere.
  - Search: `git grep` for each of the nine file names followed by a colon and digits, outside `state/`.
  - Lines move in four files only: `approval.rs`, the kernel's README, `surfaceCompleteness.test.ts` and the mint-window test.
  - Outside the forms, no reference points by line into those four. Seven unpinned ones stand in dated forms, which are records of their day.
- **Open pull requests,** each local head against its own merge base with main at cdaa1b37b:

| Pull request | Head | What it changes of the nine |
|---|---|---|
| 469 | 73200b6b8 | limitations, not items 66 or 126; suites' README, not the timed entry |
| 477 | fc211ac56 | the same |
| 493 | 62c485876 | limitations, not items 66 or 126 |
| 547 | e41eb8011 | limitations, not items 66 or 126 |

  - The pull request's text is right on all four. I matched 469, 477 and 493 to their branches by what they change, not by a listing.
  - The stopped piece on the question at an open (46ce22a26) also touches the limitations list and the suites' README, but none of these items.
- **Main since the base** changed none of the nine files.
- **`verify-cites` and `verify-quotes`:** I rest on the custodian's log, eight runs with exit code 0.
- **CI:** seen once. Every listed check ended in pass, among them `cargo test --workspace` on Windows, macOS and Ubuntu, "typecheck · build · vitest · cargo test", the installer build, "test · verify:plan · queue/site drift", the sign-off check and the profile-path check. The list prints no commit id. I matched it by the branch's published head, which is af63c4043 in this worktree.

## The posture sentences

- docs/09: this batch changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): this batch changes nothing.
- What the page may call: this batch changes nothing.

## Findings on the pull request's text

**D-1. The paragraph "Items e and f", second sentence** (it begins "Since pull request 540 it holds") is untrue for its first half. `Reached` stood in the session history before that pull request, so only the reopen's saved filter is new with it. With f out, the whole paragraph becomes:

NEW
```
**Item e.** The old sentence said that the session history holds no workspace state. It holds in memory what the steps last set, and did so before pull request 540; since that pull request it also holds a reopen's saved filter. ADR-036 has a like sentence; an accepted record is not rewritten, and it is not touched here. The protocol document has one too; that was item f, which the reviewer took out.
```

**D-2. The text after this gate.** These places go out of date:
- "eight items", "Three documents" with "its protocol", the count of 59 lines and nine files, and "the other seven files";
- row f of the table and the missing answers of the reviewer;
- item a's two sentences on the mutation still to be made, and the sentence on the draft.

## Notes, nothing owed in this batch

- **N-1.** The first commit's last sentence says that d and h change comments in test files alone. h also changes a comment in `skp/client.ts`, which is a product file. The pull request's text has it right, and a commit is not amended.
- **N-2.** The title of h's commit says that the comments name no count. One backstop comment still says "a twelfth command", and it is right today.
- **N-3.** h's new header names two comparisons with the host's source. An older third one stands in the same file: the host's list against the class B rows. The sentence is not untrue, since it does not say "only".
- **N-4.** The source comment of item 126 does not name `FilterPanel` and `ClauseCards`, where the new sentence rests. A later batch could add them.

## Not established

- No app was run, so item c was not seen on screen. It rests on the code, the styles and the tester's report.
- The tool was not run with a list. b is read from the code.
- Whether the two older unmerged branches that touch `SKP-V0.md` or the suites' README, 1507845063b3 and 211ca1576c2d, have an open pull request. The second leaves the timed entry alone.
- That the published heads of the four pull requests are still the ones this repository knows.

## Files read

- **Whole:** the standing form; rulings 35, 46, 67, 74 and 88; the tester's report on two refusals; the reviewer's trial of the four texts; `checks.log`; the batch's diff, with the long comments of the limitations list read by changed words; the pull request's text.
- **In part, records:** the two build gates of 530 and 541; the gates of batches 1 and 9.
- **In part, kernel, engine and protocol:** `approval.rs`, `session_history.rs`, `recovery.rs`, `project/mod.rs`, `publish/mod.rs`, `publish-bundle.rs`; the engine's `attributes.rs`; `SKP-V0.md` and the protocol's `commands.rs`; ADR-036; docs/07.
- **In part, shell:** `App.tsx`, `FilterPanel.tsx`, `ClauseCards.tsx`, `styles.css`, `candidateArmSession.ts` and its mint-window test, `surfaceCompleteness.test.ts`, `unplaced-rows-timing.mjs`, `receiveSplit.mjs`, `generateNotice.mjs`.

The floor held before the work, inside the hold and after the runs. There was one hold, and it was released. My scripts and logs are in D:/wt-data/light10-0101/gate/r, far under the log bound. The tree is clean at af63c4043, and nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
