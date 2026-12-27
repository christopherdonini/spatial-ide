# The one merge of release/v0.2 into main: each differing file, which side stands by the rulings filed, and what no ruling settles

*The custodian's paper of 2026-12-27, ordered by ADV-2026-12-27-02 item 3 and ADV-2026-12-27-03 item 3. It changes nothing. Read by script, with no tree touched: main at e5e052937, release/v0.2 at 6e98e0326 (the tag), parted at 7402b6456 on 2026-11-24. "Lines only on the branch" means lines the branch added since then that main's file does not hold; code that says the same in other lines counts too, so the figure is an upper bound.*

## 1. The size of it

- The branch changed 102 files. A trial merge meets a conflict in 50 of them, at 217 places. 21 files are already the same on both sides, and in 53 the branch has no line of its own.
- **Product code: main holds every repair of the branch already, since each came as a twin.** In the engine, the kernel and the shell, the lines only on the branch are comments, but for these:
  - the version number: 0.2.0 on the branch, 0.1.0 on main, in five files (`frontends/shell/package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, `src-tauri/tauri.conf.json`);
  - three places where main's code is the later form of the same line: the refusal of a column type in `engine/src/attributes.rs`, the attention strip in `StudioLayout.tsx`, and the function and message arm of the row-number refusal in `engine/src/identity.rs` and `error.rs`.
- So the merge can be made as **main's tree, whole, with a short list of named additions**. Nothing else needs to be resolved place by place.

## 2. What the rulings settle

| File or place | Which side stands | By |
|---|---|---|
| `README.md` | main's, unchanged; the approved page follows as its own piece | ADV-2026-12-27-03 items 1 to 3; ADV-2026-12-26-54 item 6 |
| `StudioLayout.words.test.tsx` | main's | ADV-2026-12-18-03 item 8 |
| `protocol/skp/SKP-V0.md`, the dated note on the eight messages | main's line | ADV-2026-12-18-11 item 2 |
| `SKP-V0.md`, the note on a file's own row number column | main's; the branch's names `skp/0.14`, untrue on main | ADV-2026-12-25-08 item 9 |
| `reopenNotices.ts`, the header line; the comment over string 3 | main's | ADV-2026-12-18-14 item 4 |
| ADR-016, the note of the row number column | main's | ADV-2026-12-25-08 item 9 |
| ADR-028, where main has appended since | main's | ADV-2026-12-24-48 |
| Tests A3 (`App.viewShown`), P9 (`fitAfterMove`), V21 (`viewShown`), written for the branch | main's side, so they do not come | ADV-2026-12-24-48 |
| The canvas file and its release test | main's | ADV-2026-12-26-51 |
| KNOWN-LIMITATIONS, the opening | main's | ADV-2026-12-26-59 item 5, -60 |
| items 3, 68, 88, 106, 107, 110 | main's | ADV-2026-12-25-08; -24-47 and -24-48; -18-13 item 6; -24-44; -24-63; -24-48 |
| item 8 with its comment | main's, whole | ADV-2026-12-14-12 |
| item 76 (an online-only file) | main's item on what is left after the retry takes its place; it is on main as item 86 | ADV-2026-12-10-39 |
| items 99 and 100 | main has repaired both (`a-second-save-is-announced`, `reload-ends-the-old-pages-opens`, done); you rule how main's file says it | ADV-2026-12-18-30 item 11 |
| items 102 and 103 | come to main, read against main first | ADV-2026-12-18-31 item 9 |
| item 116 | does not come | ADV-2026-12-26-47 |
| item 118 | you read it again at this merge | ADV-2026-12-26-34 |
| Walkthrough, row L6 | main's | ADV-2026-12-24-52 |

**The walkthrough's result logs come in whole.** The human's message of 2026-11-26 gives this as the reason for the merge: main then carries the sitting's sentences. They stand at 24 places in the branch's file, most of the 681 lines only it has. Main's rows stand beside them: of the branch's 202 rows, 167 are the same on main, 27 were changed by main alone, 7 by both (G1, G8, K2, K3, L1, L6, M7) and one by the branch alone (L5).

## 3. What no ruling settles, each with my recommendation

**Q1. The shape.** Main's tree whole, and only these come from the branch: the walkthrough's result logs, the version number (Q2), QUICKSTART (Q3), ADR-028's note (Q5) and the limitation items of Q4. *Recommended.* The reviewer's gate is then one script: outside the named list, the merge's tree equals main's, byte for byte.

**Q2. The version number on main.** *Recommended: 0.2.0,* so that main no longer calls itself the older release. It touches `Cargo.toml` and a lockfile, so the pull request waits for its macOS result.

**Q3. QUICKSTART.** Two of your rulings differ. ADV-2026-12-18-26 item 5, resting on item 5 of the human's approved ADV-2026-12-17-05, makes it the branch's page, whole. ADV-2026-12-25-08 item 9 says that main's text stands. *Recommended: the branch's page, whole,* by the human's approval. It is the page of v0.2.0, and main's page still describes v0.1.0. The node `quickstart-on-main-two-places-untrue-of-v0-1-0` was carried out on 2026-12-24, and its lines give way, as -18-26 says.

**Q4. KNOWN-LIMITATIONS, the largest question.** The two files are different lists. Main has 96 items to number 114, with an opening that names v0.1.0. The branch has 103 items to number 126, and it is the list of v0.2.0. Under nine numbers the two hold different items: 66, 67, 68, 70, 73, 76, 77, 105 and 107. The approved README sends the reader to this file for "the faults that v0.2.0 is known to hold" and names items 104 and 105. On main, item 105 is another text, on a filter that is now correct but reads the whole file.

- *(a) Recommended: main keeps its own list, and the page of v0.2.0 links to the list at the tag.* The README's and QUICKSTART's links to KNOWN-LIMITATIONS go to `../../blob/v0.2.0/KNOWN-LIMITATIONS.md`. Every number then stays right for a user of v0.2.0, and nothing has to be renumbered. A link is a fact you may correct under item 5 of the human's approval, and you tell the human.
- *(b)* The branch's list replaces main's, and what main has repaired since is noted item by item. Every item that main has changed or repaired is then worded again, and main's own items need new numbers.
- With (a), main's list takes only those of the branch's own items that are true of main's code and not said there yet, from number 115 on. By title and by the plan:
  - *not needed:* 91, 99, 100 (repaired on main); 92 (main's 12); 93 (main's 114); 116 (ruled); 119 (main's 108); 120 (main's 109); 121 (main's 111 and 112); 124 (the branch's own development builds);
  - *117:* not needed if the cut-area repair merges first; it is at its build gates now;
  - *to be read against main's code first:* 94, 95, 96, 97, 98, 101, 102, 103, 118, 122, 123, 125, 126, and the branch's sentence under item 9.
- **Main's opening** still names v0.1.0 and its installer as what every line is true of. After the merge that is stale whichever way you rule. Your rulings -59 and -60 speak of one clause of the branch; do they settle the whole opening? *Recommended: a short new opening for main, in your words, that says what the list is about and links the list of the release.*
- Items the branch changed and main left as they were: 1, 2, 9, 14, 15, 42 and 64; items both sides changed, with no ruling: 4, 7, 10, 51, 85 and 104. *Recommended under (a): main's stand.*

**Q5. ADR-028's note "on release/v0.2" of 2026-12-26.** ADV-2026-12-26-34 has its heading name the branch so that the two notes can be told apart at this merge, which reads as both standing. ADV-2026-12-24-48 lets main's side stand where main has appended since. ADV-2026-12-26-45 brings its clause on the cut area back to you if that repair has not merged. *Recommended: the note comes in, appended at the end with a line that says it was brought by this merge.* An accepted ADR is only appended to, and the record of the branch stays readable.

**Q6. Walkthrough rows L5 and K3.** The branch changed L5's words on when a status is sent. Main's row still says the older thing, and main's code has the same repair. *Recommended: L5 takes the branch's words after the reviewer reads them against main's code.* The branch's note in K3 on item 117 does not come if the cut-area repair is on main.

**Q7. Tests whose names only the branch has.** By script 44 of 889 test names in the changed files stand on the branch and not in main's copy of the same file. Most are the older names of the export's tests (`publish.rs`, `PublishPanel.test.ts`), where main's export now shows a summary; the others are in the shell's app, session and fixture tests, in the engine's row number and identity tests and in the protocol's fixtures. *Recommended: main's side for all.* The reviewer names, for each test that does not come, the test on main that covers the same thing, or says that there is none.

## 4. The order I propose

1. You rule Q1 to Q7.
2. The architect reads the thirteen items and the sentence of Q4 against main's code and says for each: true on main, untrue, or said already by which item. It needs a place under the agent cap, and both are taken by the cut-area build gates now.
3. You word the items that come.
4. A worker makes the merge on a branch cut from main, by one script that takes main's tree and lays in the named list. The reviewer gates it.
5. The pull request waits for the macOS result. Then your merge check.
6. The README piece follows at once.

If you want the merge sooner than step 2 allows, steps 2 and 3 can go into a docs piece after the merge. Main's list would then lack those items for a few days, as it does today.
