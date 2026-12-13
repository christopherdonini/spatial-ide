# The advisor's draft ADV-2026-12-10-22, for the human's approval, not the human's words and not in force: one comment in a CI workflow file

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-10-21 item 7 names it (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-21-the-six-marks-d-2-in-other-words-and-row-u10-g3-the-prediction-for-filtered-corrected-before-the-run.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human approves it in the custodian's session; until then no workflow file changes. Source: PASTES/ADV-2026-12-10-22.md in the advisory folder, 995 bytes, sha256 26639201f99d31eac4cc7b2fca4a55882023165c992cf5a4d25d623ce1d0a0b6, UTF-8, last modified at 2026-12-10T12:14:13Z by the file system. It was named by a session message received before 2026-12-10T12:14:34Z (date -u, the hold note). Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-12-10. This is about one comment in a CI workflow file. Nothing that CI runs or installs changes by it.

1. In `.github/workflows/product-ci-shell.yml`, the comment above the step that runs `npm run verify` lists the steps of `verify` one by one. The list is behind the script. It leaves out the two steps that the script ends with today, and once the export piece has merged it names one that no longer exists, `test:export-elapsed`.

2. The comment may be changed so that it lists no steps and points to the `verify` line of `frontends/shell/package.json`. The advisor rules its words.

3. Comment lines of that one file only. No step, trigger, permission, action or version changes in it, and no other workflow file is touched.

4. It is a small piece of its own on main, after the export piece has merged. Its reviewer says in so many words that only comment lines of that file changed.

5. Until I approve this, no workflow file changes.
