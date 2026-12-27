SECOND LOOK, twin 7's form, architect: PASS; blanks right 4 of 4; more than the blanks no

Reviewed: form-draft-5.md against release/v0.2 at 87a21f463 and main's merge 8e921792e. I read only; I ran nothing and recomputed no hash. Quotation marks hold copied words; the rest is paraphrase.

## 1. Each filled blank

| Blank | Filled with | Right? | Read for it |
|---|---|---|---|
| Merged on main as | 8e921792ed36fe50ec16889ea07b78f689facd69 | yes | `facts.txt`: this merge has 44fc376b7 as its second parent, the last commit the header names. It changes two files, the canvas file and its release test |
| Later commits on main on the same lines | "none as of 2026-12-26" | yes | `facts.txt`: 0 commits after the merge touch the canvas folder |
| Base | 87a21f463e61c46b0f6d321403766a881bedea76 | yes | `facts.txt`: the tip of `release/v0.2`. Item 116 is the last item of `KNOWN-LIMITATIONS.md` there, so the words piece has not gone first |
| The form's path in item 116's source comment | `governance/forms/frontends/V0-2-TWIN-THE-CANVAS-GIVES-ITS-MEMORY-BACK-PREREGISTRATION.md` | yes | the folder and the naming of the filed forms of earlier v0.2 twins in main's checkout. No file of this name stands there yet, so the form must be filed under exactly this name |

The fifth, the ruling's id in the same comment, is open on purpose. `draft-4-to-5.diff` shows that the filling changed these four places and nothing else.

## 2. The difference from the gated head

**Yes:** the comment's one sentence and no more. One line changes, from "held if the device is made later." to "held once its device is made." No line of code changes.

The canvas diff does not cover the test file, so I compared its blob in the diffs. It is 9cb8730e0 in the earlier drawing of the twin, which still has the old sentence, and the same in main's merged state.

## 3. What my second look owed

1. **Main's merged head against 6906e8d86 and 44fc376b7:** done, see 2. Main's merged lines are the 12 that section 7 expects, 5 of them code. In main's merged checkout they stand as the diff shows them.
2. **Later commits on the same lines:** none.
3. **The base:** it is still 87a21f463, so my earlier reading stands. I looked again at facts 1 to 3: `key={admitted.dataset}`, the mount effect with its two-statement cleanup, and `React.StrictMode`.
   - **Lockfiles:** the two blobs differ. The entries for `@deck.gl/core`, `@luma.gl/core`, `@luma.gl/webgl`, `@luma.gl/engine`, react, react-dom, vitest and jsdom have the same version and the same integrity value on both sides. In the package heads, main has `fast-check` as one more development dependency, and the package version differs. The release test imports nothing the branch lacks. Section 0 is true as it stands.
   - **One effect on main only:** main has a further effect after the mount effect, which sets deck's `_onMetrics`. The repair does not need it, and section 2.1 already says that main's other differences do not come along.
4. **Items 117 and 118:** not on the branch at this base. Item 116 has its own line at column 0. The conditional sentence in section 2.4 is right as it stands.
5. **The form's path:** filled and right. The ruling's id is read at the build gates.
6. **Main's run at a page zoom:** invalid, by ADV-2026-12-26-51 item 7. The form rests nothing on it and claims nothing about a zoom.
7. **My pairs:** see 4.

## 4. The pairs and the custodian's three places

**My pairs, each right as it stands now:**
- **A2, A3, A5, A7, A10, A11:** in as I wrote them.
- **A6:** in, with the reviewer's sentence "That Deck drew nothing there." It is true: a Deck finalized before `_setDevice` has no device to draw with.
- **A1, A4, A8, A9:** the reviewer's words stand in their place, as item 3 of the ruling chose.
  - **A1's place:** agrees with my reading of react-dom and of the missing error boundary.
  - **A4's place:** `binding_pick_file` in `commands.rs` gives the dialog no parent; a search of the shell's Rust sources for `set_parent` found nothing.
  - **A8's place:** covers an answered 404.
  - **A9's place:** covers a count of 0.

**The custodian's three places, each right:**
- **Section 2.4, the second case:** says what both gates answered, with the reason, and agrees with item 2 of the ruling.
- **Section 5, that main's run is invalid and why:** agrees with item 7 of the ruling as to invalid. The reason and the cite of Amendment 4 of the piece's form I could not check: the copy I may read ends at Amendment 3.
- **Section 5, "So nothing here rests on it.":** true. The old stop on a differing run is rightly gone, since that run is over.

No pair OLD and NEW is needed.

**Two checks for the custodian at the commit; neither changes a word of the form:**
1. Amendment 4 of the piece's form is on main, and says that the ratio did not move at the base, before or in the same commit as this form.
2. The form is filed under the exact name that its source comment gives.

## 5. The sentence that decides

My look brings only what the blanks bring, so on my side the form is committed on main with its base and the worker starts; nothing goes to the advisor.

## Files read

- In `D:/wt-data/twin7-1226/look2`: `form-draft-5.md`, `draft-4-to-5.diff`, `facts.txt` and `main-gated-head-to-merge.diff`, whole; `branch-base-to-main-canvas.diff` to the end of the canvas file's part.
- The ruling ADV-2026-12-26-51, whole.
- In `D:/wt-data/twin7-1226/a`: `piece-500.diff`, whole; `twin-7-as-git-makes-it.diff`, by search.
- In `D:/wt/canvasfree-build-1226`: the release test, whole; the canvas file, the lockfile and the names of the forms, in part.
- In `D:/wt/read-v02-87a21f46`: the canvas file, `App.tsx`, `bootstrap.tsx`, `commands.rs`, the lockfile and `KNOWN-LIMITATIONS.md`, in part.
- In `D:/wt/read-main-1c47e79a`: the names of the forms, and the piece's form by search for its amendments.

Not read: `form-draft-4.md` itself (I read its difference to draft 5), and the report of main's run at a page zoom. The reviewer's additions to section 5 that replace no pair of mine (the store folders, the fixture names, the size rule of T2, the list of workflows) I leave to the reviewer's second look.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-form-second-look-architect.md

No call was refused.

---

The custodian's note, not the architect's words: filed as handed back. The two checks it leaves to the custodian are made: Amendment 4 of the piece's form is on main and says that the ratio did not move at the base, and the form is filed under the name its source comment gives.


