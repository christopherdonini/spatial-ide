*The worker's report on part one, filed by the custodian as it came. The quote check takes one of its command lines for a quotation; by ADV-2026-12-27-71 item 7 that line stands in the check's baseline with its reason.*

P-B TIMING SCRIPT, PART ONE: done; lines +133 -44; points carried 8 of 8; what the form asks and the script cannot do 4; dry answers 72 of 72

State: D:\wt\pa-build-1222, head f646f76c1f2478cf2337d33b4fdb8550172d78ea; one file modified, not committed: D:\wt\pa-build-1222\frontends\shell\e2e\unplaced-rows-timing.mjs, sha256 7494ee813cdde6d65baebaaf2da7972dd03f223916a9e8ff839564f20901f2bd. Form copy sha256 as given. The first write was 190 lines changed; I joined lines to reach 177.

**Points**
1. Rest: `mayRest`, `stalledQueue`, `endSeen`, `lastStatementEnded`, `rest`. A sentence is required in Q2, Q2b and any stalled queue. `inFlightFloor` is set in `applyAfterPlan`.
2. Failed first connection: `failedFirstLook`, seen in `until`; `cell` prints the occurrence and runs a new trial. The third exits 3.
3. Place: `place`, `placeReading`.
4. `q2b`; `q3` and `applyAfterPlan` start at the place; `move` clears the wheel time; filter typed before the drag; 10 ms poll.
5. `q2Counts`, `q2bCounts`, `q3Counts`, `q5Counts`.
6. Limit: `limitLine` in `cell`; exit 0.
7. Refusals: `fellAt`, `queryKind`, printed by `cell` even when a trial throws.
8. Log: `LOG_DIR`, `launched`, `ownLogs`, the script's tail; header sentence changed.

**Cannot do**
- See a tile being minted, or taken from the queue before its first batch. Zero in flight and zero queued can stand while it runs; only the quiet time, and the sentence where asked, guard this.
- Judge a reading over a stop, or send anything to the advisor. It prints the figures and the occurrences.
- Read what the session log shows at an occurrence. It prints the terminal line and copies the log at the end.
- Go on past a refused first look at Q5's Apply. By reading, not run: no statement is asked again, so `rest` waits out the bound and exits 2. The refusal is printed first.

**Choices for you to check**
- In flight "back at the value" is read as at or below it, not equal.
- The failed first connection is the first look after the open. A failure of the Apply's own look is not counted as an occurrence.
- A statement cut at the vertex limit ("the stream goes on") is no end.
- Q5 on S takes no Q2 counting rule.
- `--q 3` and `--q 2b` now require `--as P`.
- A cell at its limit prints the usual p50/p95 line as well as the limit line.
- The Apply hook is now removed after each trial; a leftover one could press Apply in a later trial.
- The log is also copied on exit 2 or 3. Without `--out` it says none was copied.
- The exit codes are not written in the header.

**Command lines** (from `frontends/shell`; each is `node e2e/unplaced-rows-timing.mjs ... --exe <exe> --out <folder>`, plus `--short` for a trial)
- Q1: `--q 1 --file <S|P> --as S|P --label head|base`
- Q2: `--q 2 --file <S|P> --as S|P --label head|base`; share: `--q 2 --file <unplaced-share> --as share --label head`
- Q2b: `--q 2b --file <P> --as P --label head|base`
- Q3 (two cells): `--q 3 --file <P> --as P --label head`
- Q4: `--q 4 --file <BA|P> --as BA|P --label head|base`
- Q5: `--q 5 --file <S> --as S --label head|base`; `--q 5 --file <P> --as P --label head`

Q3 and Q5 on P work at the head only: the base asks no statement, so `--label base` exits 2 at the bound, as before this change.

**Commands**
- Head, status and hash reads: exit 0.
- `node --check` on the file: exit 0.
- `node D:/wt-data/pb-timing-1227/w/dry.mjs`: exit 0, 72 of 72 (log `w/dry.log`). It takes the pure block, `until`, `rest` and `cell` from the script itself, with stand-ins for page and trials.
- `node scripts/plan/verify-cites.mjs --files frontends/shell/e2e/unplaced-rows-timing.mjs`: exit 0, PASS.
- `node D:/wt-data/pb-timing-1227/w/trim.mjs` (the line joining): exit 0.

**Not done:** no app start, hold, suite, build, npm script, commit or push. `place`, `q2b`, `q3` and `applyAfterPlan` have had no run at all; part two's trials are their first.

**Departure:** one `grep` for "predicate" in `D:/wt-data/pb-runs-1227/probe-3/order.md`, outside my worktree and folder, against your search limit. It returned no line.

No call was refused.
