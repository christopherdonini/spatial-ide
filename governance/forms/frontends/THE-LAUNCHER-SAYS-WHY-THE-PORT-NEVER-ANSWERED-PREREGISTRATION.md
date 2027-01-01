# The launcher says why the port never answered: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before any code. Ordered by ADV-2026-12-31-60 item 5. One gate, the reviewer's (`AUTONOMY.md` §40 (iii)): the launcher of the suites and its test, no product code, and no category of §40 (ii) is touched.*

```
Authority: ADV-2026-12-31-60 item 5 (2026-12-31); the custodian's reading at the node the-app-opened-its-debugging-port-and-never-answered-once
Scope: frontends/shell/e2e/lib.mjs and frontends/shell/e2e/scratchStore.test.mjs, <= 80 added plus removed, this form excluded
Change: (1) one ask of the port ends after at most 5 seconds, and never later than the end of the whole wait, which stays as it is; (2) where a launch gives up, its error says, before the launcher stops what it started, what the last ask met (the port refused it, took it and said nothing, or answered with a status that is no success) and whether the process that the launcher started still ran or with which exit code or signal it had ended. For attachOrLaunch that process is the command tauri dev and not the app, and the words say so; for attachOrLaunchExe and attachSecondApp it is the app. The last ask of the wait is used: no further ask, no second try
Tests+mutation: in scratchStore.test.mjs, which npm run verify runs: a server on a free port of the loopback that takes a connection and never answers gives "said nothing" within the test's own bound; a port that nobody holds gives "refused"; a server that answers 500 gives its status; the words for a process that runs, one that ended with code 3 and one ended by a signal, each a literal. Mutation 1: the limit of one ask is taken out, and the first goes red at the test's bound; mutation 2: the two kinds are swapped, and the first two go red; mutation 3: the exit code is left out of the words, and its test goes red; each alone, each taken back
Out-of-scope: any product line, the whole wait and its defaults, a second try, the launcher's empty log (its own node), the page that is looked for after the port has answered; ADR, security, wire and guarantee: none; a new dependency: none
```

The node stays open at S3 until a run has shown which of the three it was. Nothing here shows a cause.

The second half of the question at an open, which changed the same file, has merged (pull request 555, 17d7f2abe); the facts above were read again there.

Amendment: (class 5, a scope-narrowing on a ruling; 2027-01-01) the line that the launcher prints says that the port "did not refuse it and said nothing" where the Change line above says "took it and said nothing". Reason: the request function of Node reports an ask that its own limit cut short in the same way whether the port took the connection or not, so the program cannot know that it was taken. ADV-2027-01-01-74 item 1, verbatim: "The code's words stand." (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-74-the-launcher-one-word-of-its-form-and-the-last-ask.md`).

Amendment: (class 6, budget deviation, Scope not edited; 2027-01-01) declared at most 80 lines; final 90 added plus removed in the two files, from b80a701ad to fdac1bdbb (the same figure at 89f157d90). Reason: the same ruling, item 3, orders one test of a last ask that the end of the wait cuts short, and the line that keeps the answer before it; the two bring the figure from 76 to 90. Item 4 lets up to 100 go in as this recorded deviation.

Amendment: (class 4, mutations added after a gate finding; 2027-01-01) the reviewer's gate at 89f157d90 found two changes of lib.mjs that no test saw; 448aa4e17 adds the tests. Observed at fdac1bdbb, each alone: with "limit < ASK_LIMIT_MS &&" removed, a_silent_ask_of_full_length_replaces_a_refusal fails; with the words removed from the three errors, each_launcher_reads_the_words_before_it_stops_the_process fails. Unit runs only, no launcher was started.

## Amendment 1, 2027-01-01 (the closing amendment, references only)

1. Pull request 561 at fdac1bdbba32a8277f0b36482230b730f885b0df. The gate of the reviewer at 89f157d90 ended PASS WITH NOTES (`state/consults/gates/2027-01-01-the-launcher-says-why-the-port-never-answered-build-gate-reviewer.md`); its pairs went in as ruled by ADV-2027-01-01-77 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-77-the-launcher-after-the-gate-of-the-reviewer.md`). The same reviewer read the two commits after it: PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-the-launcher-says-why-the-port-never-answered-the-tests-and-the-words-narrow-read-reviewer.md`). No gate without a pass in all.
2. Two optional notes of that read, F2 on one word of a comment and F3 on more room in one test, stay out; they are recorded there.
3. The three amendment lines above give the class of each departure from the five lines. The Scope line holds for its two files; its size is the class 6 line.
4. CI at that head, the head read from each job: eight runs, all passed (164632273835, 164632273782, 164632273591, 164632273293, 164632273116, 164632259575, 164632259297, 164632259232).
5. Not shown: an app started with this launcher, and a launcher that was run until it gave up. That each of the three launchers reads the words before it stops what it started rests on a test that reads the source.
6. The node stays open at S3. After this piece a silent port is asked again, so the fault may heal unseen, and its absence proves nothing.
