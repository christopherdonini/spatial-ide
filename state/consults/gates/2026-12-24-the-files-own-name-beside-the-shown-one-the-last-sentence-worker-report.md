OWN NAME, THE LAST SENTENCE: PUBLISHED 1dfeebb983e1173e5ef73c382e17d914264bb939; words WORDS-OK; files changed 2, lines +2 -2; only comment and document lines yes

FIRST STOP (plan-names3b.json):
- What it wrote: the paragraph of item 109 in KNOWN-LIMITATIONS.md (line 664) came out as the one new sentence alone. The sentence was "A file whose third column is its only one with an empty name and whose fourth is called `C2` is refused too."
- How I saw it: the diff after `write` showed that line cut to 113 characters. Its `to` was [2], and the script took that as the sentence fence.
- What I undid: `git checkout --` of the two files the script had written. The status was empty at 4061fdb835e9cad79b1d62516af04e4937f52626. I committed and pushed nothing from that run.

SECOND RUN (b/, plan-names3c.json):
- Before: the three files matched your hashes and sizes. HEAD was 4061fdb83 and the status was empty.
- `check`: rc 0, "CHECKED, NOT WRITTEN". `write`: rc 0. Last lines: "PASS ... KNOWN-LIMITATIONS.md read back: 0cd41b3cac38...f929f70", "PASS ... App.nameInFile.test.tsx read back: 02ef2b1936e3...bfb9" and "WORDS-OK". Logs: D:/wt-data/names3-words2-1224/w/w-03-check.log and w-04-write.log.
- Extra check before the commit, run by my own commands:
  - KNOWN-LIMITATIONS.md is 372540 bytes, sha256 0cd41b3cac382c808dfc8c931065a416920e49f5e416d77cc81c5fcf5f929f70.
  - App.nameInFile.test.tsx is 51166 bytes, sha256 02ef2b1936e35ffa9e5e9ab578b147bc736bbe7ab2bb94e2560d7ad68a19bfb9.
  - The paragraph after its four spaces (line 664) is 2593 bytes, sha256 8becfa1125cbe9f761e9c0f8de01b87cbc3f950df6370413dcadbceb9a278a8f.
  - All three match.

DIFF READ (step 3): there is one changed line in each file. A character diff of the paragraph shows only "has" replaced by "is its only one with"; every other character is unchanged. The sentence is true beside its neighbours: the next sentence on the database's duplicate-name message still follows from it, and row 7 of engine/tests/name_in_file.rs is the one run. The test file holds, by `it` name, W2 (Feature tab), W3 (Table heads), W4 (the @ list), W5 (Colour by), W6 (identity choice after a session-tier open), W9 (identity choice of a refused open), W8 (nothing renamed) and W10 (a second file with nothing renamed). The head comment now reads "W2 to W6 and W8 to W10 of".

COMMIT (step 4): 1dfeebb983e1173e5ef73c382e17d914264bb939. Message as given plus the trailer; `-s` added the sign-off. Only the two files, staged by path.

CHECKS (step 5):
- `git diff --check HEAD~1 HEAD`: rc 0.
- numstat: 1 1 KNOWN-LIMITATIONS.md; 1 1 frontends/shell/src/App.nameInFile.test.tsx.
- Script w/chk.mjs on the test file: 1 hunk, the head comment ends at line 11, 0 hunks outside it.
- No test run, typecheck or verify-cites, as ordered.

PUBLISH (step 6): the push ran in its own call and exited 0. ls-remote for cut/the-files-own-name-beside-the-shown-one gives 1dfeebb983e1173e5ef73c382e17d914264bb939. The status is empty.

DEPARTURES: none beyond the first stop.

REPORT PATH: state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-the-last-sentence-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole, as it arrived (3161 bytes, sha256 c12ba61815ecab27563d5f4048f9b8e823b6631946c495cf72d6d0430195d9dd). Its first stop was a fault of the custodian's plan, which named the wrong fence of the ruling; the worker saw it in the diff and undid it before any commit.
