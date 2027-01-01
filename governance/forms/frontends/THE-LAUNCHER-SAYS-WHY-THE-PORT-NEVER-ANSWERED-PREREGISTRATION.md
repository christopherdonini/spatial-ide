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
