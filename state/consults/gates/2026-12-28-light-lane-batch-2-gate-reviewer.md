VERDICT: PASS WITH NOTES — the second batch of the light lane at 75a559a4f, reviewer: items IN 5 of 5, OUT none; words equal 5 of 5; untrue clauses 0; lines 24 in 4 files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/light-lane-batch-2 @ 75a559a4fa21a1bc450d52ec3af47c3c2c7df495, base 1dac093ce. The tree was clean at the start and at the end, and the pull request's head was the same commit.

**Correctness:** none.
**Evidence:** none.
**Documentation, must fix before the merge:** none.
**Notes:** one row of the push's CI is red because no machine took the job (see CI). Two older leads stand near the end; neither belongs to an item.

## What holds for every item
- **Kind (1).** Each item is a comment, kind 3, and none of the ten. D and E quote docs/09 but do not change it.
- **Behaviour (2).** By my script, 24 lines changed. All 24 are comment lines, and none is code or empty.
- **Words (3).** My script applied the ruled NEW at the OLD in each commit's parent and compared the whole file with the commit. All five are equal, and each OLD stands once. A tampered control for each item was not equal.
- **What reads these files otherwise than as text.** I found nothing:
  - No new line holds a code fence, a link, an intra-doc link or a deep indent, so no doctest or rustdoc link comes in.
  - I found no docs lint in the source or the Cargo files, and no workflow that runs clippy or `cargo doc`.
  - `h6_the_engine_module_names_no_transport` and the source scan in `kernel/tests/permission_boundary.rs` skip comment lines.
  - `citationIntegrity.test.mjs` takes only the `residency*` scripts and `src/instrument`.
  - `verify-cites` and `verify-quotes` read comments as text, and both pass.
  - No tracked record holds the sha256 or the blob id of any of the three Rust files or the script, before or after.

## A, `engine/src/predicate.rs`, 9f716f35e: IN
1. A comment.
2. A doc comment on the private function `bind_admit`. No compiler, linter or test reads it otherwise than as text.
3. Equal to the NEW fenced in the report on batch 1. The OLD is main's one line, "/// the bind and at the scan. This function must never run on text stage 1 has not approved."
4. True, clause by clause. The architect signed b, c and d at 8ba8e8ed3. Since then `predicate.rs` has changed only by this commit. `Cargo.lock`, `engine/Cargo.toml` and `pool.rs` are unchanged. `attributes.rs` changed in one doc line.
   - **"was not walked either":** `structural_admit` walks only the nodes of the parse. `date_cast_text` accepts a `cast_type` only if it has exactly `id` and `type_info`, with `type_info` null. The date test admits `main.date` and `memory.main.date`, so the name is not in that tree (signed b).
   - **"is not dropped":** the same test gets a binder refusal for `nosuch.date` and for `nosuchcat.main.date`. A dropped name could not cause one.
   - **"looks it up when it binds":** signed c. It holds for a schema name and for a catalogue name.
   - **"to find a type `date` under it":** signed d, where the one lookup is for `CatalogType::TYPE_ENTRY`. It states the purpose, so it stays true of a catalogue that does not exist, where the search ends earlier. This was the fault of the taken-out words, and it is gone. The note of 2026-12-26 in docs/09 also says "under it".
   - **"looks up no function for it":** signed d.
   - **The last sentence** is unchanged.
   - **Beside it:** "For such a part the safety rests on two things" still speaks only of dropped parts, and the new sentence sets the cast apart from them. It reads true.
5. **IN.** Nothing leans on it.

## B, `kernel/src/publish/mod.rs`, 74fb5290d: IN
1. A comment.
2. Four plain `//` lines between the record and `#[test]`. No compiler, linter or test reads them otherwise than as text. No code line moves within a function.
3. Equal. The commit adds four lines and removes none, so the recorded observation above is unchanged.
4. True:
   - **The arm that answers.** With the `D::Dictionary(_, _)` arm removed, neither `D::Float32` nor `D::Date32` matches a dictionary, not even `Dict(Int8, Date32)`. The last arm, `_`, answers and refuses.
   - **The text.** It returns `not_publishable(column, ty)`, which builds `AttributeUnpublishable` with the detail "type is {ty}, which is not in the admissible set for a published attribute …".
   - **Where the test fails.** That is the variant the test matches, so its `other` arm is not reached. The comparison of the column with "cat" passes. The comparison of `detail` then fails, on the first type of the loop.
   - **"no longer with Ok(())":** follows from the above.
   - **"(by reading, not run)":** that is all it claims. The form it names stands in `governance/forms/kernel` and predicts the same: "each test still goes red under its mutation, by its text (PREDICTION)".
   - **Beside it:** the doc line "Mutation: remove the restriction" means admitting every dictionary. That is another change, and it would still give Ok(()). It stays true.
5. **IN.** Nothing leans on it.

## C, `frontends/shell/e2e/admission-remediation.mjs`, 72839bd4e: IN
1. A comment.
2. A plain comment inside `stepAxistrap`. No compiler, linter or test reads it otherwise than as text.
3. Equal.
4. True:
   - The `Display` arm of `AxisOrderUnsupported` stands in `engine/src/error.rs`.
   - Commit 92d87f1 changed that arm from "(easting, northing) only" to the text that names both x-first orders.
   - The inline comment above the arm names ADR-032, as the comment here says.
   - The expected message below it equals the arm's text with the inserted order.
   - One path in the same comment is stale. It was so before this batch (first lead).
5. **IN.** Nothing leans on it.

## D, `kernel/src/publish/mod.rs`, c166c55fd: IN
1. A comment.
2. A module doc comment. No compiler, linter or test reads it otherwise than as text. The intra-doc links around it are unchanged.
3. Equal.
4. True:
   - "Export and publish are distinct capabilities" stands once in docs/09 in those bytes. docs/09 sets it in bold; the quotation leaves out only the marks.
   - "Class-3 side effects (ADR-006) always require approval." stands once in docs/09. The comment has the same bytes with its line end joined.
   - "which a grant to write never implies" stands outside the quotation marks. docs/09 says "never implied by "write."" under its heading on capability grants. It says that and no more.
   - ADR-006 is what docs/09 names in that sentence. "approval-gated" before it agrees with ADR-006's third class.
   - The paragraph after it, on the gate in `permission::boundary::execute`, still reads true.
5. **IN.** It shares a file with B but not a line, and neither leans on the other.

## E, `kernel/src/publish/error.rs`, 75a559a4f: IN
1. A comment.
2. A doc comment on the variant `DestinationExists`. No compiler, linter or test reads it otherwise than as text. The refusal's text, which also names docs/09, is not touched.
3. Equal. The short line "to prevent. A `--replace` capability" is as ruled.
4. True:
   - Both passages stand once in docs/09, across the comment's line end: "Export and publish are distinct capabilities" and "Publishing, exports, and remote writes declare their reversibility class (ADR-006) before approval."
   - The old second half, "Irreversible actions declare their reversibility class before approval", stands nowhere in docs/09. The semicolon now parts the two passages.
   - The second passage names ADR-006 itself. ADR-006 lists "publish map" under external side effects, so "class-3" holds.
   - "what that gate exists to prevent" is unchanged and still follows from "before approval".
5. **IN.** Nothing leans on it.

## Once for the batch
- **Lines and bounds.** There are 16 lines added and 8 removed in four files, each belonging to a listed item. The first commit is empty and holds the list; five commits follow, one item each, with no merge.
- **The body.** Each sentence holds: the commits, files, kinds, counts, rulings and plan nodes. The draft with the words is on main, 3720 bytes.
- **Pieces in work.**
  - Pull requests 474, 469, 477 and 493 change none of the four files. The first listing of 474 stopped at 100 files, so I listed all four again in full: 109, 41, 39 and 8.
  - No other pull request is open.
  - Among the 80 newest unmerged branches, one other changes `predicate.rs`: `cut/b1-close-nul-names`, last changed on 2026-09-29. It has no pull request, and the refusal code it adds is already on main. I count it as left over, not in work.
- **The parity form** names none of the four files. It names `approval.rs`, `boundary.rs` and `mod.rs` of `kernel/src/permission`, and the shell's `publish.rs`.
- **Posture:**
  - (a) docs/09: changes nothing. The file is not touched, and A, D and E state no rule that it lacks.
  - (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
  - (c) What the page may call: changes nothing. No command, handler entry or capability is touched.
- **Checks.** `verify-cites` exit 0, over 7321 files. `verify-quotes` exit 0: 512 checked, 480 verified, 0 errors.
- **Commit messages.** Each of the six has one sign-off line and one trailer naming Claude Opus 5.6. No other line holds an email.
- **CI at this head.** 19 of 20 rows are green, as you have it.
  - The macOS workspace tests ran and passed in the pull request's run: job 161390246270, "Run the ordinary suite" success, ended 2026-12-28T00:07:52Z.
  - In the push's run the same job was cancelled in both attempts, each with no runner and no steps. GitHub's note reads "The job was not acquired by Runner of type hosted even after multiple attempts". I find the same as you.
  - I count the missing machine as no failure of a check, because the same suite passed at the same commit. The standing form still asks for green CI at the final head, so whether this row needs another run is for the merge check.

## Leads, older than this batch
- The comment that C touches still names `engine/ADMISSION-PREREGISTRATION.md`. The file now stands in `governance/forms/engine`. The old path stands in 31 Rust and script files, so it is not one item's matter; `governance/MOVED.tsv` maps it.
- The inline comment above the `AxisOrderUnsupported` arm in `engine/src/error.rs` still points by line into `crs.rs`, and `is_x_first` no longer stands there. It is the same kind of pointer that C removes.

## Not checked
- I ran no build, test or app, and did not make B's mutation.
- I did not read the bundled library's source for A. I rest on the architect's filed read and on the rows of the date test.
- I did not try the revert of any item, since none is out.

My scripts and logs are in D:/wt-data/light2-1228/gate.

REPORT PATH: state/consults/gates/2026-12-28-light-lane-batch-2-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
