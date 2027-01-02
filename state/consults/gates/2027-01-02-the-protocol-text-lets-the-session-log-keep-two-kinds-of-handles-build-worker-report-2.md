THE COMPARISONS ONCE MORE at d504d488a: T1 to T4 all green; the four faults red 4 of 4; the sentence left out red in T1, T2 and T3; files 2, lines 11 of 16 yes; stopped no

THE COPIES (in D:/wt-data/handles-build-0102/tmp, the originals unchanged; written by make2.mjs through string replacement)
- pairs2.mjs: a new function reads Amendment 1 from the form as `git show origin/main:` prints it, takes its two fenced blocks (old sentence, new text), stops unless there are two blocks and the old one stands exactly once in pair 3's NEW, and replaces it. Only pair 3's NEW goes through it. One import added for git.
- t2.mjs: imports pairs2.mjs. Nothing else changed.
- faults2.mjs: imports pairs2.mjs, runs t2.mjs, writes its copies under faults2/. The four changes are the same as before.
- leftout2.mjs (new): a copy of SKP-V0.md under leftout2/ with pair 3's NEW as the form first had it in place of the amended one, that is the new sentence left out; then t2.mjs on it.

OUTPUT
- t2.mjs at the head: T1 green, T2 green, T3 green, T4 green, exit 0.
- faults2.mjs, exit 0:
  - letter-of-new: T1 RED, T2 RED, T3 RED, T4 green
  - another-line: T2 RED, the others green
  - note-before-the-one-above: T1 RED, T2 RED, T3 RED, T4 green
  - third-file: T4 RED, the others green
  - "faults red 4 of 4"
- leftout2.mjs: t2.mjs exit 1; T1 RED, T2 RED, T3 RED, T4 green.
- git, 9696418de to d504d488a: SKP-V0.md, 1 added, 1 removed.
- git, 7408404e4 to d504d488a: SKP-V0.md 10 added, 0 removed; handles.rs 1 added, 0 removed.
- Checkout head d504d488a, status empty at the begin and at the end. The floor check passed before the work.

WHAT THIS DOES NOT SHOW
- Only that the two files hold the ruled texts at their places and nothing else changed. It does not show that the new sentence is true of the code; I did not read the code or the gate reports for it.
- The amendment was read from origin/main as this checkout holds it; nothing was fetched.
- verify-cites, verify-quotes, verify-test-claims and the format check were not run again at this head; the order did not ask for them.

REPORT PATH: state/consults/gates/2027-01-02-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-build-worker-report-2.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
