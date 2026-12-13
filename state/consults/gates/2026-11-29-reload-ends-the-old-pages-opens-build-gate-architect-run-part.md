*Filed by the custodian: the hand-back of the architect's run part of B's build gate at 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 (the form's §10; Amendment 15 item 4), read at main 3d8951d895cc413327f7de7472d375802dbdfafe in the read checkout D:/wt/read-1129y. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-29T21:52:37Z and received at 2026-11-29T21:59:18Z (date -u). By the facts script, its records run from 2026-11-29T21:52:26Z to 2026-11-29T21:58:36Z, 83 on claude-opus-5-5; its calls: Grep 30, Read 68, Glob 10, SubagentHandback 1; none of its calls names the main checkout as its starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 12065 bytes, sha256 26cf37d273985a894dff02240c13162d6590302a6526e20be6aa49c84fe61189. Its words are the architect's.*

---

RUN PART: B at 5ce0525a (architect): PASS WITH NOTES; security posture changes nothing; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 0

Reviewed: `cut/reload-ends-the-old-pages-opens @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645`. I read the code in D:/wt/reload at that head, and the records and the constitution at main 3d8951d895cc413327f7de7472d375802dbdfafe in D:/wt/read-1129y. I read the logs in D:/wt/reload-logs. All code cites are at 5ce0525a, which is a branch commit, so they carry its id and no hash. Nothing here is a quotation unless it is marked verbatim. I ran nothing and wrote nothing. The files I read showed no mutation from the reviewer's run part: lib.rs:271-278 has no inserted `return;`.

## 1. The correction (Amendment 6 item 3; ADV-2026-11-27-14; ADV-2026-11-27-16)

**Place by place.** By my word-for-word read against the two filed read parts, each place carries its assigned words:
- **(b), `settle`'s doc, page.rs:297-300:** the reviewer's F3, whole, broken into four doc lines. The sentence after it, at :301-302, is unchanged. The architect's F-3 is absent: no "per-user data directory" in page.rs.
- **(c), `start_page_end`'s doc, lib.rs:196-200:** the architect's F-4, whole. The reviewer's F4 is absent: no "unmanages" in src/.
- **(h), the handle's doc, page.rs:117-121:** the architect's F-6, whole. The reviewer's F5 is absent: no "U-2 (" and no "Only the tests read" in src/.
- **F-5, the first comment of commands.rs, :19-20:** the architect's words. F-5's Old ("note a gate-waiting") is gone.

**Code or comment.** Every changed line is a `///` or `//!` comment line. Both page.rs changes sit above the test module, which starts at :516. No code line, test line or test name changes. This matches the custodian's numstat of +15/-4.

**ADR-037.** At the head, lines 1-193 read the same as the filed corrected text, lines 5-197 of `state/drafts/ADR-037-…corrected.md`, by a full read.
- ADV-2026-11-27-14 item 3's three clauses are in place: A-1 at :66, A-3 at :92 and A-2 at :100. Each equals its ruled New text.
- 5ce0525a does not touch the ADR, so the advisor's hash check at ae4b673f (ADV-2026-11-27-16 item 1) covers the head. I did not recompute the hash; I have no shell.
- Against the code, the corrected clauses hold:
  - A-1: the late close runs `close_one`, then a release inside `if let Some(projects)`, and no `stop_poll` (page.rs:339-345). The poll starts only on `Settled::Current` (commands.rs:96, :261).
  - A-2: page.rs:505-507.
  - A-3: page.rs:417-419.

**Does the correction change my read part's answers?** No. Its F-1 was ruled (ADV-2026-11-27-14 item 1), and F-6's words now meet the instrument-accessor exemption: the doc names the three tests and says why they read the handle. Its F-2 was ruled (ADV-2026-11-27-14 item 2; ADV-2026-11-27-16 item 7). F-3 to F-5 are applied as ruled. The line numbers have shifted: in lib.rs, +4 below :196.

## 2. The named check (§10, bullets 1 to 6) at 5ce0525a

1. **Holds.**
   - The `Finished` arm is now lib.rs:279-340. That is +4 from the 275-336 the reviewer hashed equal to base :216-277 at 7bd3bf22. The only lib.rs hunk since then is doc text at :196-200, above the arm.
   - The enum is still lib.rs:147-188.
   - F-4's words match none of `checkOriginEventName.mjs`'s patterns (:44, :54-55).
   - The pin tests were green at 7bd3bf22 (the reviewer's read part, §6), and comment-only lines do not change what they read.
   - Every head launch also logged the self-check's ok line after its page-end line, for example bs-04 session copy :549-550.
2. **Holds.** The arm (lib.rs:271-278) reads only `PinnedOrigin.window_label`. `start_page_end` (:201-231) reads only the four values §9 item 5 allows.
3. **Holds.** No write to `PinnedOrigin` or `DataPlaneConfig`, and no call into `origin::` or to any `expected_origin*` (lib.rs:201-231, :271-278; page.rs whole).
4. **Holds.** The handler list (lib.rs:616-639) is unchanged: it is the same 23 entries, shifted +4. No `#[tauri::command]`, `listen`, bind, `register_uri_scheme_protocol` or capability is added. The new `State<'_, Arc<Pages>>` parameters are injected, not page arguments (commands.rs:83, :132, :165, :241).
5. **Holds.** The correction's file set is three .rs files. `tauri.conf.json` and `capabilities/` were empty in the reviewer's `git diff --stat` at 7bd3bf22.
6. **Holds.**
   - The end runs on its own thread (page.rs:386-391), and so does the late close (:337-345).
   - The decrements sit in drop guards (:165-187).
   - The hook's path has no panic path: lib.rs:271-278 and :201-231, and page.rs:375-402, which has `saturating_add`, `writeln!` with its result discarded, and poison recovery at :200-202.
   - The `Finished` arm reads no `Pages` state.

**In so many words: the piece does not change the security posture.** This rests on lib.rs:271-278, :279-340, :488-503, :533-536 and :616-639, and on page.rs:420-446 and :508-513, read as in §3 below.

## 3. The posture (ADV-2026-11-29-06)

- **(a) docs/09: changes nothing.**
  - Local-first and loopback: `serve(DataPlaneConfig{…})` is unchanged (lib.rs:488-503). No socket and no network use is added.
  - Logged and redacted: the end's one line holds three counts and no handle, path or identity (page.rs:508-513; docs/09:5, :27).
  - Class 3: the end cancels already-approved publishes by the exit's path (page.rs:497; ADR-037 §4). It adds no side effect and no approval.
  - CSP: unchanged.
- **(b) ADR-019 and ADR-020: changes nothing.**
  - The token, the Origin check and the pinned `expected_origin` are untouched (lib.rs:488-503, :533-536). The Started arm reads only the label, and the self-check is byte-unchanged (lib.rs:279-340).
  - No handle is minted. The client's cancel key still only stops the caller's own waiting work (page.rs:420-446; ADR-019:85-89).
  - The reload's close is the existing `close_dataset` (page.rs:451-460). Its effect on that dataset's tickets is the ordinary close's existing rule, applied at a new moment. The rule for admitting a consumer's connection does not change.
- **(c) What the page may call: changes nothing.**
  - The command set (lib.rs:616-639) and the request and response shapes are unchanged, and no capability file is touched.
  - Two existing commands behave differently inside their existing shapes: the opens wait at the gate, and `cancel` answers `requested` for a key waiting at the gate, within SKP-V0's three states.

**The ADR-020 note (Amendment 12) is not on the branch.** ADR-020 at the head has no 2026-11-26 note heading. My posture check before the merge check will read, at the final head:
- that the note is a pure append after ADR-020's last line, with nothing above it changed (the reviewer checks the bytes by hash);
- its claim of a second arm for `Started`, against the arm at that head;
- its claim that the self-check is unchanged and still runs only on `Finished`, against the arm's bytes;
- its reading of Amendment 1's Finished-only wording as said of the self-check, at ADR-020:319 and :330-332. The S6 argument there rests on Finished-only, and it must still hold because the self-check alone reads a URL;
- that the note changes nothing in (a) to (c).

The posture check also re-reads the three things over the merge of main and the commits of Amendments 9 and 10.

## 4. The two runs

**The base run at f73dfed3 is red as §3 and §6 predict.**
- br-08-project.log has OPEN to NOTICE-S18 PASS, and its E-1 line reads, verbatim: `[E-1] FAIL (7397ms): E-1: the reopen of the fourth folder after the reload answered "skp.project_open_elsewhere", expected "admitted"`
- Its session copy (br-09) has no `page-end` line. That shows the binary under test had no Started arm, so the fault was reached with no fix code.

**The head series is green at 5ce0525a and bears out the never-block rule (docs/01 principle 7) as far as an e2e run can show:**
- **The hook.** Every head launch logs `page-end` and then the Finished self-check's ok line, so the hook returned and the `Finished` arm ran.
- **The end.** bs-04 session copy :548-549 shows the pool-poll stop, then, verbatim, `1795979022647 info page-end opens_closed=1 opens_cancelled=0 publishes_cancelled=0`. This is §3 (ii)'s order on the end's thread.
- **The gate.** E-1 is PASS (bs-04-project.log:21). Recentre case 2's reload closed case 1's open (bs2-08 session :799) and the next open was admitted, on a release-profile measure build.

No suite hung: every exit code was 0, and pan-anchor finished inside `timeout 900`. No duration is claimed (docs/08). M-E1 is red as predicted, and its session copy has no page-end line. ADR-037 as accepted is borne out:
- §6: the first load's line has every count 0, at line 2 of every launch's log.
- §3 (ii): the close, then the poll stop.
- §5 and the Proof: E-1.
- R4 still refuses the same-window reopen, and second-open's cross-process lock is unchanged.
- The cancel answers pass through in the app: PC-E4's `sh_` cancel and admission's CANCELOPEN are green.

**What the runs do not show:** a cancel at a reload. opens_cancelled and publishes_cancelled are 0 on every line, so those paths rest on U-2, U-5, U-8 and U-12, as §4 and ADR-037's Proof intend.

**Do the side matters change either run's result? No:**
- **The warm-up launches.** The base run's first launch (br-04) printed no step line, so it cannot hide a result. In part two, the warm start came after M-E1's mutated build. Every later session copy (bs2-02, -04, -06, -08) has page-end lines, so none ran the mutated build.
- **PC-E1 not run in part one.** It was a setup check (ADV-2026-11-29-21 item 2). Part two ran `table.mjs` whole, 4 PASS, with PC-E1 on 402 of [402, 392, 389, 421].
- **The scratch LOCALAPPDATA not taken.** That is §0 item 4's prediction, and it touches only where the warm start's log went.
- **The byte-identical images.** Case 1 (c) is a REPORT line, not an assertion. The README's note belongs to the docs-lane node (Amendment 15 item 2).

## 5. §10 "Architect also reads", at 5ce0525a

- **§2 against ADR-037 as accepted:** stands. A-1 to A-3 are now true of the code, and A-4 needs no words.
- **docs/01 never-block:** stands, now with the runs above.
- **ADR-006:** stands.
- **docs/02:** stands. F-5's wording defect is closed (commands.rs:16-20).
- **docs/10:** stands. There is no wire change and no protocol/ path.
- **ADV-2026-11-26-16 item 1, (a) to (e) and its last line:** stands (page.rs:420-446, :191-193; `admit` before `spawn_blocking` at commands.rs:88-90 and :250-252).
- **The caller rule:** stands. The handle is ruled inside §2 item 3, and its doc now names its three readers (page.rs:117-121).
- **§9:**
  - Items 1 to 10: as in my read part, at the shifted lines.
  - Item 11: M-E1 is named at 5ce0525a with its diff file and sha256s.
  - Item 13: the code cites carry no hash.
  - Item 14: the ADR equals the corrected text, and the ADR-020 note is pending.
  - Items 15 and 16: they hold by the records, Amendment 11 and the reports, which I did not check by git. The base run's lack of a page-end line confirms that the red commit holds no product code.

## 6. Verdict: PASS WITH NOTES

The verdict rests on the code, the evidence and the posture. There are no findings: no Architecture, Correctness, Evidence or Documentation finding. The notes are not findings and change no code:
- **N-1.** Nothing I read shows the branch's CI at 5ce0525a (§10's last suite item). The custodian confirms it before the gate-log row. If it is red, this verdict comes back to me.
- **N-2.** The posture check of §3 is owed at the final head, before the merge check (ADV-2026-11-29-03 item 3).
- **N-3.** F-6's ruled words say the three tests join the handle. U-12 joins it only when one exists (page.rs:1306-1308). The clause holds in every case that has a handle. It is ruled text, so I propose no words.
- **N-4.** The closing amendment still owes Amendment 6 item 6's lines, among them the line on F-4's reliance on the framework (ADV-2026-11-27-16 item 3).

No ADR skeleton is needed.
