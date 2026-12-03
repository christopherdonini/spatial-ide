# The leftover test folders under the temp folder: round 1 of the removal under ADV-2026-12-03-09 item 2 and ADV-2026-12-03-10

*The custodian's record of the removal, by its own script's output; no folder was opened or measured. Nothing else under the temp folder (`<temp>`) was removed.*

- **The rulings:** `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-09-leftover-test-folders-go-on-four-conditions-two-nodes-opened.md`, item 2; further rounds, `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-10-the-leftover-test-folders-removal-goes-on-in-further-rounds.md`.
- **Which:** a top-level folder whose whole name is a prefix that a test file under scripts/ gives to mkdtemp, followed by mkdtemp's six characters. The prefixes come from a search of scripts/ at 44372328: the literal prefixes in mkdtemp calls, and those passed to the tests' own temp helpers; one template, `spatial-flush-t2-${name}-`, by its fixed start. 162 prefixes were searched; the prefixes with folders are in the table. A link, a junction or a file under such a name was left: 0.
- **When:** no commit gate, no test of scripts/ and no agent of ours ran.
- **How:** names from a listing of the temp folder made just before (207061 entries), `rd /s /q` (which does not follow a junction or link) in bounded steps for each prefix, ten minutes in all. It took 600 s; stopped at the bound: yes.
- **C:** 41280 MB before, 43538 MB after (df -m).
- **Removed:** 57974 of 203362 folders listed.

| prefix | listed | removed | left |
|---|---|---|---|
| `commit-on-main-` | 2734 | 2734 | 0 |
| `docsonly-test-` | 12132 | 12132 | 0 |
| `gate-log-` | 1347 | 1347 | 0 |
| `halt-cache-bare-` | 1371 | 1371 | 0 |
| `health-build-` | 1125 | 1125 | 0 |
| `health-drift-` | 1125 | 1125 | 0 |
| `health-shape-` | 1125 | 1125 | 0 |
| `hooks-test-repo-` | 21936 | 21936 | 0 |
| `moved-fixture-` | 9 | 9 | 0 |
| `resume-` | 1372 | 1372 | 0 |
| `resume-missing-` | 1098 | 1098 | 0 |
| `site-bugs-plan-` | 16164 | 12600 | 3564 |
| `site-corrupt-bh-` | 1347 | 0 | 1347 |
| `site-corrupt-health-` | 1347 | 0 | 1347 |
| `stop-allow-bg-` | 1371 | 0 | 1371 |
| `stop-allow-cap-` | 1371 | 0 | 1371 |
| `stop-allow-daily-` | 1371 | 0 | 1371 |
| `stop-allow-env-` | 1098 | 0 | 1098 |
| `stop-allow-halt-` | 1371 | 0 | 1371 |
| `stop-allow-human-` | 1371 | 0 | 1371 |
| `stop-allow-nolease-absent-` | 1098 | 0 | 1098 |
| `stop-allow-nolease-other-` | 1371 | 0 | 1371 |
| `stop-allow-relinquished-` | 1371 | 0 | 1371 |
| `stop-block-` | 1371 | 0 | 1371 |
| `stop-block-own-lease-` | 1371 | 0 | 1371 |
| `stop-block-reason-` | 1371 | 0 | 1371 |
| `stop-cli-` | 1371 | 0 | 1371 |
| `stop-cli-halt-` | 631 | 0 | 631 |
| `stop-cli-human-only-` | 631 | 0 | 631 |
| `stop-default-plan-` | 1109 | 0 | 1109 |
| `stop-halt-send-` | 631 | 0 | 631 |
| `stop-halt-waiting-` | 631 | 0 | 631 |
| `stop-missing-plan-` | 1371 | 0 | 1371 |
| `stop-no-notify-` | 631 | 0 | 631 |
| `telegram-dedupe-` | 1371 | 0 | 1371 |
| `telegram-dedupe-keys-` | 1371 | 0 | 1371 |
| `verdict-cite-` | 1367 | 0 | 1367 |
| `verdict-set-` | 5210 | 0 | 5210 |
| `verify-cites-` | 14410 | 0 | 14410 |
| `verify-cites-git-` | 1468 | 0 | 1468 |
| `verify-drift-` | 1367 | 0 | 1367 |
| `verify-mutation-` | 1347 | 0 | 1347 |
| `verify-mutation-noref-` | 1347 | 0 | 1347 |
| `verify-offline-note-pr-` | 377 | 0 | 377 |
| `verify-pass-` | 1367 | 0 | 1367 |
| `verify-quotes-` | 68833 | 0 | 68833 |
| `verify-quotes-baseline-fault-` | 1347 | 0 | 1347 |
| `verify-quotes-baseline-hash-count-` | 1347 | 0 | 1347 |
| `verify-quotes-baseline-no-hash-key-` | 1347 | 0 | 1347 |
| `verify-quotes-realref-` | 12253 | 0 | 12253 |
| `verify-test-claims-` | 3 | 0 | 3 |
| `verify-test-claims-dot-segment-` | 4 | 0 | 4 |
| `verify-test-claims-leading-dot-` | 1 | 0 | 1 |
| `verify-test-claims-mainmentions-` | 1 | 0 | 1 |
| `verify-test-claims-mention-` | 1 | 0 | 1 |
| `verify-test-claims-notrow-` | 1 | 0 | 1 |
| `verify-test-claims-origin-` | 2 | 0 | 2 |
| `verify-test-claims-origin-seed-` | 1 | 0 | 1 |
| `verify-test-claims-row-` | 8 | 0 | 8 |
| `verify-test-claims-samepr-` | 8 | 0 | 8 |
| `verify-test-claims-samepr-merge-` | 1 | 0 | 1 |
| `verify-test-claims-samepr-origin-` | 8 | 0 | 8 |
| `verify-test-claims-samepr-wdorigin-` | 1 | 0 | 1 |
| `verify-test-claims-samepr-withdrawn-` | 1 | 0 | 1 |
| `verify-test-claims-shared-grammar-` | 1 | 0 | 1 |
| `verify-test-claims-superseded-` | 7 | 0 | 7 |
| `verify-test-claims-superseded-dblbacktick-` | 1 | 0 | 1 |
| `verify-test-claims-superseded-hexbranch-` | 1 | 0 | 1 |
| `verify-test-claims-superseded-namemismatch-` | 1 | 0 | 1 |
| `verify-test-claims-superseded-remote-` | 2 | 0 | 2 |
| `verify-test-claims-superseded-widespan-` | 1 | 0 | 1 |
| `verify-test-claims-superseded-wrongline-` | 1 | 0 | 1 |
| `verify-test-claims-wdorigin-` | 1 | 0 | 1 |
| `verify-test-claims-wdorigin-seed-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-` | 20 | 0 | 20 |
| `verify-test-claims-withdrawn-backtick-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-both-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-existing-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-hexbranch-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-mainunchecked-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-miscarrier-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-noname-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-otherpath-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-overruling-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-range-` | 1 | 0 | 1 |
| `verify-test-claims-withdrawn-remote-` | 1 | 0 | 1 |
