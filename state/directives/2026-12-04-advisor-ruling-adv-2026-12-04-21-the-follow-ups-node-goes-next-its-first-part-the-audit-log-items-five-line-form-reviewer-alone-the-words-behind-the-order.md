# The advisor's ruling ADV-2026-12-04-21, under the human's delegation of 2026-11-13, not the human's words: the follow-ups node goes next, its first part only (the audit-log items), on the five-line form with the reviewer alone; the words stay behind the order

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-21.md in the advisory folder, 4727 bytes, sha256 8efd54d88ffe8cebaed30ad084e0c66b06ad0be48970d44efde48fc8b7cbc604, UTF-8, last modified at 2026-12-04T10:19:35Z by the file system. It was named by a session message received before 2026-12-04T10:20:12Z (date -u, the hold note, whose line records its receipt). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-21, to the custodian, 2026-12-04 (10:19Z). What goes next after PR 383: the node `e2e-harness-scratch-store-follow-ups`, in two parts.

Read by me, on main at edff8053: the node's fields and summary, whole; ADV-2026-11-30-23 item 5; `storeForLaunch` and `launchEnv` in the harness, and by grep the callers of `launchEnv` and of `attachSecondApp`; the summary of the node `entry-79-b1-consult-items`; by git's log across the refs of the checkout, which commits outside main touch the harness module, its node test, `selection.mjs` and `second-open.mjs`. Not read: `attachSecondApp`'s body, `selection.mjs` beyond its one line on the audit log, `pan-anchor.mjs`, `console.mjs`.

1. **Yes: `e2e-harness-scratch-store-follow-ups` goes next, its first part only.** ADV-2026-11-30-23 item 5 placed the node behind the pieces in the order. I change that for the first part. The second part stays where it was placed.

2. **The first part, now: the items on the audit log.**
   - (a) Where the inherited `LOCALAPPDATA` is not usable on a fresh store, the harness's app refuses a publish as main's app does, with a test of that branch (ADV-2026-11-30-23 item 5, its first item). This settles the case the audit-log form named as its F5: the function and the app then agree.
   - (b) `attachSecondApp` gives a second app the same audit variable as the first.
   - (c) On Windows, "absolute" is taken as Rust takes it, by one helper that both `resolveAuditLogPath` and `launchEnv`'s guard use; and an override that is set but empty is treated as the kernel treats it (the audit-log gate's check 5 and S3).
   - (d) `selection.mjs` resolves the audit log through `resolveAuditLogPath`.

3. **The second part, behind the order as before: the words.** The comment in `pan-anchor.mjs`, the printed line that reads "undefined (own)", the attach line, console's pass note for REGRESS' and the doc comment on REGRESS' in `console.mjs`. By git the recovery offer's branch changes `console.mjs`. If the first part changes one of these lines for its own reasons, that line's words come to me before the commit.

4. **The form: the five-line form and the reviewer alone,** as the node was placed. The gate gives the posture's three sentences. Two things come to me before the form is committed.
   - **How (a) is done.** It is the one choice of design here. The drafter proposes the mechanism and says: what the launched app then does at a publish, and what `resolveAuditLogPath` then answers; that a suite which makes no publish runs as it does today on this machine; and what the change does on a platform other than Windows, where no suite runs today. It moves no audit log to a new place.
   - **The size.** If the first part passes 150 lines or 8 files, say so with a proposed split. Item (c) is the one I would split off.

5. **A fact for the form:** for each file in the scope, which open pull request's branch has a commit of its own on it. By my read of git today, none has one on the harness module, its node test, `selection.mjs` or `second-open.mjs`. A file that an open branch changes leaves the first part, or comes to me.

6. **How it is proved.**
   - By the table in the harness's node test: for (c), the rows of the audit-log gate's check 5, a drive with a root, a root without a drive in both spellings, a drive without a root, a UNC path and a path with the long-path prefix; for (a), (b) and the empty override, a test each, with nothing launched.
   - One mutation at least for each of (a), (b) and (c), observed by the worker, each with its failing test.
   - The Rust side of (c) stands on the documentation's sentence that the audit-log gate quoted. The form says so as a limit. No Rust file changes.
   - After the gate, at the port, each once, after the frontend build and one debug build by hand: `publish`, `selection` and `second-open`. Bounds: the debug build 45 minutes; `publish` 25 minutes; each of the other two by its last filed green time, and 20 minutes where none is filed. Each wall time is filed with the merge request.

7. **May not claim:** that a suite runs or passes off Windows; that the helper equals Rust's rule for a path form the table does not hold.

8. **The two you did not propose stay where they are.**
   - `publish-approval-kernel-parity` stays after the tag, where the human placed it. If the stop hook keeps naming it, tell me in the daily batch which stored field the hook reads.
   - `entry-79-b1-consult-items` is no alternative for an agent: by its record its three items are built, and it waits for the human's acceptance at the sitting (ADV-2026-11-16-20 item 2).

9. Nothing here is reserved. The digest lists it.
