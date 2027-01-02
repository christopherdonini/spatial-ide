SECTION BUILT at 20625377e; page calls 53, host calls 12; a row of sections 3 or 4 untrue at this main none; T1 to T5 all green; faults red 6 of 6; files 2, lines 16 of 20

STEP 1. (a) 55 page hits less the definition and one comment = 53; 10 in lib.rs and 2 in pool_poll.rs = 12. (b) No host file changed. No log call line was added or removed. Hunks that bear on a call:
- candidateArmSession.ts, issueUntiledQuery's sink onTerminal: candidate-untiled-terminal is now also written for a replaced look the app cancelled itself. Its section 4 row still holds.
- Same file, reissueUnrestricted now calls cancelUntiledStream: untiled-stream-cancel-rejected can follow it. Row holds.
- Same file, new askRefusedLookAgain (from handleViewportChange): a new way into candidate-look-refused (code and two fields) and the session-ended lines. Rows hold.
- RecoveryOffer.tsx, discard asks first and recover's confirmOpen changed; App.tsx, new open and Discard questions and the step button: these change when an action happens, not what a line writes.
- recorder.ts, tileViewportStreamManager.ts: comments beside calls.
(c) Both headings, the Audit-log line and the dated note stand as the form takes them.

STEPS 2 and 3. Section and sentence went in by script from the filed draft and ruling 19. The comment's opening is unchanged; these sentences are appended, each with its proof:
1. "The two sentences on an error's own text are the reviewer's wording, ruled in ADV-2027-01-01-19, for the form governance/forms/root/THE-SESSION-LOG-GETS-ITS-SECTION-IN-THE-SECURITY-DOCUMENT-FULL-PREREGISTRATION.md (section 5 and Amendment 1)." Proof: ruling item 1; Amendment 1.
2. "The lines that can get the error of a stream: candidate-tile-terminal, candidate-untiled-terminal and candidate-unplaced-rows-terminal in candidateArmSession.ts, table-stream-failure and table-terminal-self-cancelled in frontends/shell/src/table/tableSource.ts, stream-sink-onterminal-threw in frontends/shell/src/streaming/adapterWs.ts, stream-terminal-failure in App.tsx, and stream-terminal-self-cancelled in frontends/shell/src/streaming/viewportStreamManager.ts." Proof: each call in those files writes terminal.detail (unplaced rows: or its own "unread" fact).
3. "classify in engine/src/stream.rs passes DuckDB's text on, unless the stream was cancelled or the text is an out-of-range one, and terminal_detail_of in kernel/src/skp.rs puts the code before it." Proof: those two functions; callers of the second in kernel/src/lib.rs.
4. "An error that the app did not expect: installGlobalErrorHandlers in frontends/shell/src/diagnostics/errorHandlers.ts, and refuse in tableSource.ts." Proof: both write the error's text.
5. "A full path: when the data file cannot be read again, post_check_source in engine/src/stream.rs and refuse_if_changed_or_unreadable in engine/src/descriptor.rs put the cause into a source that changed, which candidate-session-ended-source-changed, tile-session-ended-source-changed and session-ended write." Proof: both functions format the read error into SourceChanged; the three calls (candidateArmSession.ts, tileViewportStreamManager.ts, viewportStreamManager.ts) write detail. That the cause holds a path: row 8 of the DuckDB run report.
6. "A value from the file: FeatureTooLarge in engine/src/error.rs names the feature's id, which can be the file's own." Proof: its Display writes id; stream.rs takes it from the batch.
7. "No check for a column's name or typed text: append_redacted removes the token alone, and classify withholds no text of DuckDB's but the out-of-range one." Proof: SessionLog::append_redacted in state.rs; classify.
8. "No run shows a column's name or typed text in the text of an error that ended a stream: in the run that the form's section 0 names, DuckDB's own messages repeated both, and the engine refused those filters before a stream began." Proof: state/consults/gates/2026-12-31-what-duckdbs-messages-repeat-of-a-filter-tester-report.md, rows 1 to 8 (filters 1 to 5 and 7 refused; 6 withheld; 8 a path).
9. "Beside the bounds, candidate-first-look-view-planned in candidateArmSession.ts writes the four numbers of the view then shown, which can be fitted to them." Proof: the call writes the box of shownViewportBbox; the fit is section 4's statement and establishFrameFromExtent.
10. "discard-refused and recover-list-refused (frontends/shell/src/project/RecoveryOffer.tsx) can hold the system's or the store's own text, and discard-refused a record's name." Proof: discard_recoverable and unreadable_store in kernel/src/recovery.rs; recoverable_record_refused in protocol/skp/src/v0/error.rs; session_store_unusable in commands.rs.
11. "Lines of the log hold the handles of streams and datasets." Proof: candidate-tile-terminal (stream), candidate-covering-truncated (dataset).
12. "canvas-refusal writes only the app's words and numbers: ceilingKindOf in frontends/shell/src/canvas/limits.ts lets only PickCeilingExceeded and ResidentVertexCeilingExceeded through." Proof: ceilingKindOf, both constructors, the one call in WorkingCanvas.tsx.

FOR THE GATE. Ruling 19 item 2 says both refused lines hold a record's name. By the code, no refusal of list_recoverable that I read names a record, so sentence 10 gives the name to discard-refused alone.

STEP 4. t.mjs (in D:/wt-data/logsec-build-0101/tmp; T1 cuts to the next "## " heading, and T2 fixes which that is):
```js
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const wt = "D:/wt/logsec-build-0101/";
const dir = (process.argv[2] ?? wt).replace(/\/?$/, "/");
const BASE = "b3abb2063cb7c2e7201fff3d9c847973191ae99b";
const read = (d, p) => fs.readFileSync(d + p, "utf8");
const base = (p) => execFileSync("git", ["-C", wt, "show", BASE + ":" + p], { encoding: "utf8", maxBuffer: 1 << 26 });
const count = (t, s) => t.split(s).length - 1;
const DOC = "docs/09_Security_and_Privacy.md", KL = "KNOWN-LIMITATIONS.md";
const doc = read(dir, DOC), kl = read(dir, KL);
const L = doc.split("\n");
const h = L.indexOf("## The session log");
let e = h + 1;
while (e < L.length && !L[e].startsWith("## ")) e++;
const cut = h < 0 ? "" : L.slice(h, e - 1).join("\n") + "\n";
const fence = (text, open) => {
  const l = text.split("\n");
  const a = l.findIndex((x, i) => x === open && l[i + 1] === open.replace("```", "## The session log"));
  const b = l.indexOf(open, a + 1);
  if (a < 0 || b < 0) throw new Error("block not found");
  return l.slice(a + 1, b);
};
const draft = fence(read(wt, "state/consults/2026-12-31-advisor-draft-adv-2026-12-31-70-for-the-humans-approval-what-the-session-log-may-hold-not-the-humans-words.md"), "   ```")
  .map((x) => (x === "" ? x : x.replace(/^ {3}/, ""))).join("\n") + "\n";
const form = fence(read(wt, "governance/forms/root/THE-SESSION-LOG-GETS-ITS-SECTION-IN-THE-SECURITY-DOCUMENT-FULL-PREREGISTRATION.md"), "```").join("\n") + "\n";
const results = {};
results.T1 = Buffer.from(cut).equals(Buffer.from(draft)) && Buffer.from(draft).equals(Buffer.from(form));
const local = "## Local listening sockets\n";
const baseDoc = base(DOC);
const localSection = baseDoc.slice(baseDoc.indexOf(local), baseDoc.indexOf("## Predicate admission"));
results.T2 = count(doc, "\n## The session log\n") === 1 && doc.includes(localSection + "## The session log\n");
results.T3 = count(doc, "Audit-log retention") === 0 && count(doc, "Audit-log and session-log retention") === 1;
const without = h < 0 ? L : [...L.slice(0, h), ...L.slice(e)];
const back = without.join("\n").replace("Audit-log and session-log retention", "Audit-log retention");
results.T4 = Buffer.from(back).equals(Buffer.from(baseDoc));
const sentence = read(wt, "state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-19-the-sentence-for-item-133-and-the-forms-words-after-both-form-gates.md")
  .match(/`(When data stops loading because of an error,[^`]*)`/)[1];
const visible = (t) => t.replace(/<!--[\s\S]*?-->/g, "<!---->");
const item = kl.slice(kl.indexOf("\n133. **"), kl.indexOf("\n134. **"));
results.T5 = count(item, sentence) === 1 && count(visible(kl), sentence) === 1 &&
  item.includes("or text that the user typed. " + sentence + " When a filter is refused") &&
  visible(kl).replace(sentence + " ", "") === visible(base(KL));
for (const [k, v] of Object.entries(results)) console.log(k, v ? "green" : "RED");
process.exit(Object.values(results).every(Boolean) ? 0 : 1);
```
Output at 20625377e: T1 to T5 green, exit 0.
faults.mjs, same folder, writes six changed copies under tmp/faults and runs t.mjs on each; a fault counts only if exit is 1 and its own test is RED. Output, each with only the named test red and the other four green: letter-in-section T1; section-after-predicate T2; retention-left T3; letter-elsewhere-in-doc T4; sentence-left-out T5; letter-in-another-item T5; "faults red 6 of 6", exit 0.

STEP 5. verify-cites (each file), verify-quotes (both) and verify-test-claims: PASS. Line cites into docs/09 that now point elsewhere, all unpinned, in records under state/consults/gates, none changed:
- 2026-11-29 identity-declaration build-gate reviewer run part, its line 104: lines 3-63, now 3-73.
- 2026-11-30 console-stream-lane commit-4 narrow read, its lines 166 and 190: line 63, now 73.
- 2026-12-01 e2e-started-suites correction-1 narrow read, its line 52: lines 3-63, now 3-73.
- 2026-12-01 text-id-opens build-gate architect run part, its line 138: lines 45-53; the predicate part now starts at line 57.
Pinned cites of line 63 (boundary inventory, platform pre-read C) keep their commits.

STEP 6. One commit 20625377e, with -s, not amended, not published; `git status --porcelain` empty.

ALSO. Existing means: none does this; node builtins only. One step beyond the order's letter: to reword two of my comment sentences before staging, I ran `git checkout -q --` on my two uncommitted files and applied the script again; only my own edits were discarded. Checks: no cross-module code; each claim above names its evidence; the user-facing words are the human's and advisor's; T1 to T5 each reached its assertion (the faults). Model: claude-sonnet-5-6, no override, no handoff.

NOT ESTABLISHED. No run of the app, no log opened; nothing on macOS or Linux. I did not search beyond the order's places.

REPORT PATH: state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-build-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
