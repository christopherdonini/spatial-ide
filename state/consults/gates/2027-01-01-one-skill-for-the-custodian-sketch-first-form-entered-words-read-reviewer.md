READ - the custodian's own words in the form of sketch-first: 2 pairs, of them only narrowing 1

`enter.mjs`, run again on the gated form and both reports, gives form-2.md byte for byte, 26 places.

## 1. The six places

**a. Section 2.2.** "By itself it commits, publishes and fetches nothing; a program that it starts writes its build output, and cargo may fetch a crate that is missing."
True. By reading, the script calls git only with `diff`, `grep`, `rev-parse`, `status`, `merge-base` and `show`. The part on cargo is by reading. That a started program can do far more stands in section 2.4.

**b. Section 2.3.** "They put into a page what the human approved in ADV-2026-12-31-44 and ADV-2026-12-31-64. ADV-2026-12-31-45 is the advisor's and says how the trial runs."
The second sentence is true. The first agrees with the Authority line and with the architect's F1. I cannot confirm it from the places named: neither approved text lies there, and the architect did not open the approval of -64.

**c. Gap 10.** "By hand, for gaps 1 and 10: the worker reports one plain run of each suite, for cargo with `--no-fail-fast`, with its exit code and its count of tests."
True for gap 10. **For gap 1 it holds only where the suite has no other red test.** If one test is red at the base too, the plain run ends with code 1 in any case. The count of tests does not show that a second one is red now. The names of the red tests show it. See P1.

**d. Gap 11.** "By hand: each mutation changes product code, and the author reads its file and the reason beside each red."
True, and it meets both cases I ran. The first half forbids a mutation of the test itself. The second half is what meets the hook: there the mutation was in product code, and the sheet's reason was the hook's own error text. It does not clash with section 2.2, which says what the script allows.

**e. Section 5, point 4.** "A run in which the script by itself commits, publishes, fetches, or changes a branch."
True as a test of the form. By reading, no call of the script does any of these.

**f. Section 8, line 5.** "The script by itself commits, publishes or fetches, or writes anything but the sheet, its temporary reports, and the files that it puts back."
"By itself" is right. **The end of the line needs a condition it does not name:** in gap 4 the script writes files that it does not put back. I saw three left changed. Read by the letter, a gap that the form tells would block on sight. See P2.

## 2. My F3 and F4

- **F3: closed.** The last sentence keeps my exit code and count of tests, and `--no-fail-fast` makes it better: later test programs then run too. Only its new reach to gap 1 needs P1.
- **F4: closed.** The last sentence asks more than mine did.

## 3. Gap 10 and the architect's F6

**Yes, in substance:** it gives a test run whose exit code somebody reads. In my folder I took a suite stopped at its limit. The sheet's suite part gave no line. A plain run without the limit ended with code 1: 3 tests, 2 passed, 1 failed.

What it leaves out beside F6:
- No script reads the code. The agent that made the sketch reports on its own work.
- Nothing stands in the sheet, and the sheet is all that the page gives to the form's author.
- The page lets the worker mend the sketch once, so the run can be older than the sketch that the sheet shows.

P1 closes the second and the third. The first stays, and both build gates run the suites again.

**The custodian's reason is so, by the script (seen).** I named a suite with a test that is red at the base under `suites` and its whole command under `checks`. The suite part gave only the line to read, "is red at the base too". The check gave a PROBLEM, "ends with 1", and the run ended with exit 1. So the sheet names a problem that the change did not make. For a suite that is green at the base the reason does not hold: F6 would work there, at the price of a second run.

## The pairs

**P1, gap 10. It says something new:** it asks for more from the same run, and it allows nothing more.
OLD: with its exit code and its count of tests.
NEW: at the sketch's last commit, with its exit code, its count of tests and the name of each red test; the form's author gets it with the sheet.

**P2, section 8, line 5. It only narrows:** it takes out the case that gap 4 already tells, as in section 5, point 1.
OLD: its temporary reports, and the files that it puts back.
NEW: its temporary reports, and the files that it puts back, outside gap 4.

Each OLD stands once in form-2.md, checked by script.

## 4. The join as a whole

- **No sentence of one gate contradicts one of the other,** or an older one, but for P2.
- Two places look like a clash and are none. The rule of section 2.4 allows only `-p` and `--test` under `args`, while gap 10 names `--no-fail-fast`. The plain run is the worker's own call and not in `sketch.json`. And "puts every byte back" in section 2.2 now carries its exceptions.
- **One remark on my own words in gap 2, no pair:** a test of the sketch does not exist at the base. To run it "in a checkout of the base", its file is laid there first.
- **Nothing is missing that the ruling does not leave out.** All my pairs stand as given, but for four places: the last sentences of F3 and F4, the joined N1, and N2, which item 5 of the ruling leaves out. N2's second sentence stands through the architect's F2.
- The architect's F1, F3, F8, F10 and F11 stand. In F8 the Linux sentence is mine. Its F2 and F9 are in, joined. F4, F5 and F7 are covered by my pairs, and F6 by gaps 1, 10 and 11.

## What I did not establish

- What the approvals of ADV-2026-12-31-44 and -64 cover (place b). They lie in state/directives and state/consults of the read checkout, beyond the places named.
- Anything of cargo or vitest by a run.

Nothing of mine runs. I wrote only in my folder `r`: two scripts, one copy of the form and two small repositories.

REPORT PATH: state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-form-entered-words-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
