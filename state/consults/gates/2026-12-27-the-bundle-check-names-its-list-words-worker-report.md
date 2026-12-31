BUNDLE CHECK, WORDS: commit 545e8271d091; files 2 of 2; check WORDS-OK; code lines changed 0; fmt 0; published yes

Numstat from 671cc37e0 to the commit:
- 1 added, 1 removed, docs/adr/ADR-023-attribute-projection-on-viewport-query.md
- 7 added, 7 removed, kernel/src/publish/mod.rs
That is 16 lines added plus removed, within the limit of 20.

Checks:
- floor.sh: exit 0, both drives above the floor.
- Start state: HEAD 671cc37e0, the named branch, status empty.
- check.mjs: exit 0. Both files equal the old ones with the ruled texts, byte for byte. 14 changed diff lines in the module, none other than a doc comment.
- cargo fmt --all -- --check: exit 0.
- verify-quotes on the ADR's file: exit 0, PASS. It also listed stale baseline entries and advisory notes elsewhere, which did not fail it.
- verify-test-claims: exit 0, PASS.
- Status after the commit and the checks was empty; the branch was pushed in a call of its own.

The model trailer in the message file matches the harness's name (Claude Sonnet 5.6), so the file was used as it stands. No build, test, app or hold was run. The comparison run at 671cc37e0 was not needed, since nothing failed.

Departures from this brief: none.

REPORT PATH: state/consults/gates/2026-12-27-the-bundle-check-names-its-list-words-worker-report.md

No call was refused.

---

**Filed by the custodian as the worker gave it, unchanged. The custodian ran the check of the ruled texts again at the commit: it ends WORDS-OK, and no changed line of the module is code.**
