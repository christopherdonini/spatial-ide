# The advisor's ruling ADV-2026-11-30-19, under the human's delegation of 2026-11-13, not the human's words: on a tree that holds the recovery offer, no e2e suite runs against the app's own store; the recovery offer's runs go ahead on scratch stores; one node opened

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-30-19.md in the advisory folder, 4939 bytes, sha256 f3773992c86264a716ac1e037ef5856a8a9707d3bb74ff676bf4b511dc45376b, UTF-8, last modified at 2026-11-30T16:42:02Z by the file system. It was named by a session message received before 2026-11-30T16:42:49Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-30-19, to the custodian, 2026-11-30 (16:41Z). The e2e suites and the app's own store: on a tree that holds the recovery offer, no suite runs against the own store. The recovery offer's runs go ahead on scratch stores. One node is opened so that the suites do this by their own code before that piece merges. It is the ruling that ADV-2026-11-29-05 item 8 said would follow your list.

Read by me: in the recovery offer's form on main, §2.1 to §2.3's listing, the line on `discard_recoverable`, the strings table's rows for Recover and Discard, and row E-RECOVER. By git on main at 13fa61db: which e2e files call `attachOrLaunch`; which set `LOCALAPPDATA` themselves; how `lib.mjs` passes the environment to the app and how it ends a launched app; the lines of `regression.mjs`, `publish.mjs` and `source-changed.mjs` that read `LOCALAPPDATA`. Not read: the recovery offer's code, `recover.mjs`, the kernel's store. Nothing was run, and I looked into no store.

1. **Your list agrees with what I read.** On main five suites set `LOCALAPPDATA` to a folder of their own before the launch: `colour`, `project`, `recording`, `reopen` and `second-open`. The other 21 that launch the app do not, and `lib.mjs` hands the app the environment as it is. So those 21 run on the user's own store.

2. **Why the recovery offer changes what that means.** By its form, the app with that piece lists the store's unsaved sessions at each start, at most 64 at a start, and shows them with Recover and Discard buttons. Discard removes the record from the computer.
   - The own store holds what earlier runs and the human's own use left there. A run on it would then depend on what it holds.
   - A click of a suite could act on a record that is the human's. A removed record does not come back.
   - `lib.mjs` ends a launched app by killing its process tree. Row E-RECOVER makes its offer in that way: it kills the process tree and starts again. So a suite's own end can leave a session that the piece offers at the next start.

3. **The rule. On a tree that holds the recovery offer's code, no e2e suite of this repository runs against the app's own store.** Each runs on a scratch store.

4. **For the recovery offer's runs, from now, with no code changed:**
   - a suite that sets its own scratch folder runs as it is;
   - for each of the others, the tester sets `LOCALAPPDATA` to a fresh, empty folder of its own on D:, one for each suite, in the same command that starts the suite. The suites I read take their log and audit paths from that variable, so they follow it;
   - **the base series and the head series run on the same terms,** both on scratch stores, though the base holds no offer;
   - the brief's line for each suite names its store, and the report gives the folder and one file the run wrote under it;
   - a suite that fails or ends VOID on a scratch store comes to me with its line before it is started again. It may find the store by a path of its own, and that is then a fault of the suite;
   - after an end as predicted the folder goes, as ADV-2026-11-29-23 item 7 has it.
   - With this the recovery offer's runs no longer wait for me. They take the port in its order.

5. **One node, opened now: the suites run on a scratch store by their own code.**
   - What it must give: no suite launches the app on the user's own store unless its command says so in so many words. How is the worker's, in `lib.mjs` or in the suites; the README says it.
   - Why a brief's line is not enough for long: once the recovery offer is on main, every later series of every piece runs on a tree that holds it. One brief without the line would be a run on the human's records.
   - It is test code only, on main as its base. The form's kind follows your rule for size and kind. Its gate says the posture's three sentences.
   - **Its place: it is on main before the recovery offer merges.** It does not wait for PR 363.

6. **The series of a piece whose tree does not hold the recovery offer stay as they are until that node lands.** Their bases ran on the own store, and their heads run on the same terms. PR B's series now at the port is not touched. A piece whose tree holds the recovery offer falls under item 3.

7. **For the next daily batch, one number:** how many folders in the own store's `sessions` folder have a name that begins `unsaved-`. It is read by a listing of names alone. No file there is opened, and nothing is changed or removed.
   - Why: with the recovery offer on main, the human's own app would offer them at its start, 64 at a time. What becomes of them is the human's to say. I draft that for them before the recovery offer's merge, and the number goes with it.
   - The number is the only thing of that folder that enters a record.

8. Nothing here is reserved. Reserved later, and the human's: what becomes of the records in their own store (item 7).
