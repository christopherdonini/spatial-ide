# The quote check and the cite check ask Git each question once: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before any code. Ordered by ADV-2026-12-31-40, item 1, on the human's message to the advisor of 2026-12-31, part 1. One gate, the reviewer's (`AUTONOMY.md` §40 (iii)): two checking scripts of one folder, under 260 changed lines, and no category of §40 (ii) is touched.*

```
Authority: ADV-2026-12-31-40 item 1 (2026-12-31), which files with the ledger after 1231p; the patch faster-checks.patch of the human's package, 10743 bytes, sha256 a02338d13236b6c947b19622f2c34520682d9a50688b87023ed0bdb85da9a91e, applied unchanged
Scope: scripts/plan/gitBlobs.mjs (new), gitBlobs.test.mjs (new), movedMap.mjs, verify-cites.mjs, verify-quotes.mjs; 5 files; 153 changed lines by the patch, <= 160, this form excluded
Change: a file at a revision is read from Git once in a run, and the quote check reads all of them together before it judges; what each check looks at, every rule, every message, every exit code and the baseline stay as they are
Tests+mutation: one new test, in gitBlobs.test.mjs (each file is read as git show prints it, and what is no plain file is left to the caller); mutation: the step over the line break behind a blob is taken out of gitBlobs.mjs, and that test goes red; the proof of the change is the comparison below
Out-of-scope: what the quote check does not read (a node of its own); any other script, hook or workflow; ADR, security, wire and guarantee: none; a new dependency: none, and the gate says so in its own words
```

**The proof, declared before it is run.** Each check is run as its command stands in the records gate, with the scripts as they are on main and with the patch, on trees that are otherwise the same. Its output, its error output and its exit code must be equal byte for byte. If they differ on any tree, the patch does not go in.
- **The clean tree:** the commit of this form.
- **The broken tree:** the same commit with these eight breaks in tracked files, all at once: (1) one digit of a `sha256` in a form's reference is changed; (2) a reference names a commit that does not exist; (3) a reference names a path that its commit does not hold; (4) a reference's line range ends past the file's end; (5) one word of a quotation in a form is changed; (6) a cite without a pin names a line past the file's end; (7) a cite with a pin names a commit that does not exist; (8) a cite with a pin names a folder. Each break must be seen in the output of the scripts as they are on main, otherwise it is no break and another one takes its place, named in the closing record.
- **Times:** each check is timed on the clean tree with the scripts as they are and with the patch, on this machine, in one hold, with no records gate and no other run of this project beside it. The numbers go to the advisor for the human. They are no figure against `docs/08`.
- **The script tests:** the whole command of `governance-ci.yml` passes with one test more than at the base.

**One limit, said openly.** A file that the check reads at a revision is kept until the run ends. The run therefore needs more memory than before; by the human's message about 900 MB on another machine.
