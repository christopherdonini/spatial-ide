VERDICT: PASS WITH NOTES — pull request 549 at d0f52234b, reviewer: change as ruled yes; clauses true 3 of 3; dated note asked for yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
cut/the-protocol-document-says-what-the-kernel-holds @ d0f52234b38dc7586d629866fb9bc521d25d97f0

**1. The change.** By my script (words549.py, in r):
- The old sentence stands once at the base and 0 times at HEAD. The new one stands 0 times at the base and once at HEAD.
- The base with that one swap equals HEAD byte for byte. One line added, one removed, one file.
- The new words stand byte for byte in both rulings (ADV-2026-12-31-74, ADV-2027-01-01-08) and in the form.

**2. The clauses, against the kernel at HEAD.**
- *Applies nothing:* true. `StepRecorder::record_step` checks, prepares, appends one line and keeps values. It changes no dataset, view or style.
- *Holds what the steps last set:* true. `Record.reached` (`Reached`) has the last filter, fill, outline colour, fill opacity and outline width. After a Recover, `read_kept_intents` refills it.
  - A step that clears the filter: holds. `Reached::note` stores the clear as the last thing set, distinct from no filter step.
  - A refused step: holds. `note` runs only after `append` succeeds, so a refusal or a failed write changes nothing held.
- *Holds a reopen's saved filter:* true. `Open.started_filter` is set by `StepRecorder::reopened` alone; a save never changes it.
- *Anything else that would mislead a client author:* no. The last step's id, the record's folder and holder, and the catalog are identity and bookkeeping. The style a reopen started from is not held, and the sentence does not claim it. It does not say "only".

**3. In its place.** The bullet reads on correctly: section 14 is the one exception it names. No sentence of the document contradicts it.
- Section 4's item says `record_step` applies nothing: agrees.
- Section 11.2 (`history_mark`) and section 11.3 compare with just these two held things: agree.
- Section 12.3's "keeps nothing between" is about the two calls of `open_project`: no conflict.

**4. A dated note: yes.**
- Section 8's preamble says live sections are updated in place where a version note says so.
- Section 8 has recorded a change of this same bullet before, in the `skp/0.18` entry.
- The note of 2026-10-11 records live sentences brought current with no behaviour change.
- By my count, every landing on this document since 2026-11-20 carried an entry or a note.
- Against it: a few earlier corrections landed without one (pull requests 280 and 294), so the practice is strong but not unbroken.

Place: the end of section 8, after the note of 2026-12-31 and its blank line, before the heading of section 9. Four lines: heading, blank, paragraph, blank. With the two changed lines that is six, the form's limit.

OLD: none. NEW:

### Note: what the kernel holds in memory of the steps (2027-01-01; no literal change)

`skp/0.23` stands; no literal is bumped and no fixture changes. §10.3's "Record only" bullet said that the kernel holds no workspace state. That was true at `skp/0.12`; since `skp/0.13` the kernel holds in memory what the steps last set, and since the change of 2026-12-31 also a reopen's saved filter, and `save_project` compares both with the saved workspace (§11.2). The sentence is brought current in place; no request, reply or refusal changes.

Clause check:
- The first recorder (pull request 222) held no step values.
- `Reached` came with pull request 307, which carried `skp/0.13`.
- `started_filter` came with pull request 540.
- `mark_saved_here` hands both to the comparison.

**5. The class is right:** a document's sentence, the five-line form, my gate alone. It states no guarantee, wire shape or client rule for the first time; the behaviour landed in 307 and 540. I found no program that reads this sentence. `citationIntegrity.test.mjs` reads the document's section marks, and no heading changed. The note adds a heading without a section number.

**6. Posture.**
- (a) docs/09: changes nothing. No permission, actor or approval is touched; the words describe memory the kernel already had.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No ticket, lease or handshake is touched.
- (c) What the page may call: changes nothing. No command or capability is added or removed.

**7. Commit message and CI.**
- One sign-off line, one co-author line naming a model (Claude Opus 5.6), no at-sign in the rest of the text. The text is accurate.
- CI: the runs exist and every listed check passed: `cargo test --workspace` on Windows, macOS and Ubuntu, the sign-off check, the profile-path check and ported-notices. The list shows no commit id.
- The custodian's whole-tree `verify-quotes` and `verify-cites` at this commit both ended 0. I rest on that log and did not rerun them.

**Findings**
1. Documentation, does not block, to be settled before the merge: the dated note of answer 4. It is not the human's wording; the advisor sees it first.
2. Documentation, does not block: the pull request text's "Still owed" paragraph is out of date once this gate is filed. Bring it current before ready.

I changed nothing in the worktree, its tree is clean, and nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-the-protocol-document-says-what-the-kernel-holds-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
