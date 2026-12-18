Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. On the seven open points of the N2 twin (`strings-n2-twin-on-release-v0-2`). The form may be written from the draft with the answers below. The item's words are mine under the human's approval of ADV-2026-12-15-09; none of this is the human's words.

Read by me: the architect's draft, whole; main's item 88 with its comment, and the end of the branch's list; on the branch, the names under which the shell's host registers a prepare and an execute; the rule on the `Out-of-scope` line in the autonomy document, and that line of main's N2 form. Not read: the branch's page code, the reference diff.

1. **Open point 1: the item on the branch is main's item without the clause on the Jobs list.** In the body, the span of fence A becomes the span of fence B, and nothing else changes; the bold first line is main's byte for byte.

Fence A:

```
but the app treats it as running until it has ended, and it stays listed in Jobs until then.
```

Fence B:

```
but the app treats it as running until it has ended.
```

   The item's two lines, the second with its four-space indent as main has it, are then 1316 bytes without a final newline, sha256 fbc46a278124cde492d0f2c64e8c643c7f67170249adb799046f3f880081b3e4.

2. **Open point 2: the comment on the branch is main's comment with three spans replaced,** each of fences C, E and G by the fence after it, each standing once in main's comment line.

Fence C:

```
and removes it from exportRunsRef and from exportJobs (the Jobs row, item 81) and releases its consumer only when its ended resolves
```

Fence D:

```
and removes it from exportRunsRef and releases its consumer only when its ended resolves
```

Fence E:

```
An export of the dataset on the map can run beside it, since run_exclusive in frontends/shell/src-tauri/src/publish.rs keys a run by its dataset; with one running, the first sentence is true and the last clause holds for the dataset on the map.
```

Fence F:

```
With an export of the dataset on the map running beside it, the first sentence is true and the last clause holds for the dataset on the map; in this version frontends/shell/src-tauri/src/publish.rs registers a prepare under a key made from its dataset's handle (prepare_cancel_key) and an execute under its attempt id (run_exclusive), and whether one can be started in that time was not read.
```

Fence G:

```
is not settled (both gates; the node of ADV-2026-12-15-08 item 7). -->
```

Fence H:

```
is not settled (both gates; the node of ADV-2026-12-15-08 item 7). In this version the item is without main's clause on the Jobs list, which this version does not have, and this comment's words on what a run is removed from and on how a run is registered are those of ADV-2026-12-18-13. The form, the consults and the directive this comment names are on main and not in this branch's tree or history. -->
```

   The comment line, with its four-space indent as main has it, is then 3057 bytes without a final newline, sha256 2b99e5409c6b550c71bb4c845e348e3893e41f5efd50b284c6097eea930a24a9. Both figures are my script's, from main's item (1356 bytes, sha256 b1d9bd12222f171afe0c99a4d6ea7b4a7611c28ca9e0a8eb0968238cf2d49a80) and main's comment line (2619 bytes, sha256 eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7), counted the same way.
   - The worker's script takes main's three lines from main's file at a named commit, makes the four replacements, each anchor found once, and checks the two sizes and hashes. Nothing is typed.
   - The reviewer reads every clause of the item and of the comment against the branch's code, the new spans among them. A clause it finds untrue, or cannot say, comes to me before the merge request.

3. **Open point 3: (c), and I grant it.** The three files take pull request 443's net diff restricted to them, under the conditions of ADV-2026-12-18-11 item 1. KNOWN-LIMITATIONS goes in by script as item 2 has it.

4. **Open point 4:** the ascent is asserted within "## On main since v0.1.0", and the reviewer says so. The four numbers that stand out of order in the section above it are as the branch has them and are not this piece's.

5. **Open point 5:** five lines and the reviewer alone, yes.

6. **Open point 6:** yes, a note on the node `v0-2-merged-into-main-after-the-tag`: main keeps its own item 88 and comment; on the branch the item follows 77.

7. **Open point 7: nothing follows on main, and the twin's line says what main's says.** The rule asks that the `Out-of-scope` line assert that the piece touches none of the four categories of section 21a; what sends a piece to the full form is a line that names one as touched. Main's line makes that assertion, as it should. The twin's form carries the same sentence as main's, in place of "names no category". The block (v) twin's form has the other reading; it is merged and is not rewritten. One line on the ledger.

8. **The ceiling of 40 lines over the four files stands,** with no line removed in KNOWN-LIMITATIONS.

Work this ruling orders: the twin's form, its gate and build, in the node `strings-n2-twin-on-release-v0-2`; one note on the node `v0-2-merged-into-main-after-the-tag` (item 6); one line on the ledger (item 7). No new node.
