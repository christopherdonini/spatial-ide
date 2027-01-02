EXCEPTION BUILT at 9696418de; page calls 53 (streams 20, datasets 4), host calls 12; a row of sections 3, 4 or 6 untrue at this main none; T1 to T4 all green; faults red 4 of 4; files 2, lines 11 of 16

STEP 1. (a) Each OLD stood once (apply.mjs refuses otherwise); §3 read as the form takes it, and §8 ended in its three latest notes before §9. (b) Each page call's arguments read again: streams 20, in the five files and numbers of the form's table; datasets 4; host calls 10 in lib.rs and 2 in pool_poll.rs, none with a handle. (c) The diff from the form's base over frontends, kernel, protocol and engine is empty, so no hunk to name.

STEP 2. The three pairs went in by script: SKP-V0.md 10 lines added, handles.rs 1. The note's day is 2027-01-02, by date -u. Line ends LF, kept.

STEP 3. Scripts in D:/wt-data/handles-build-0102/tmp.

pairs.mjs
```js
import fs from "node:fs";
export const WT = "D:/wt/handles-build-0102/";
export const FORM = "governance/forms/protocol/THE-PROTOCOL-TEXT-LETS-THE-SESSION-LOG-KEEP-TWO-KINDS-OF-HANDLES-FULL-PREREGISTRATION.md";
export const MD = "protocol/skp/SKP-V0.md";
export const RS = "protocol/skp/src/v0/handles.rs";
export function pairs(day) {
  const L = fs.readFileSync(WT + FORM, "utf8").replace(/\r\n/g, "\n").split("\n");
  return [["**2.1 Pair 1", MD], ["**2.2 Pair 2", RS], ["**2.3 Pair 3", MD]].map(([head, file]) => {
    const h = L.findIndex((l) => l.startsWith(head));
    const block = (label) => {
      const a = L.indexOf(label, h) + 1;
      if (h < 0 || a < 1 || L[a] !== "```") throw new Error(head + ": no " + label);
      return L.slice(a + 1, L.indexOf("```", a + 1)).join("\n");
    };
    return { file, old: block("OLD"), neu: block("NEW").replace("<the day of the commit>", day) };
  });
}
export const count = (t, s) => t.split(s).length - 1;
```
apply.mjs (argument: the day) reads each file once, stops unless each OLD counts 1, replaces it with NEW in the file's own line end, then writes both files. Output: ok for each of the three pairs.

t.mjs
```js
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { WT, FORM, MD, RS, pairs, count } from "./pairs.mjs";
const BASE = "7408404e483cb4e83bbc9a5306b9709924124ee1";
const DAY = "2027-01-02";
const copy = process.argv[2]?.replace(/\/?$/, "/");
const git = (...a) => execFileSync("git", ["-C", WT, ...a], { encoding: "utf8", maxBuffer: 1 << 26 });
const base = (f) => git("show", BASE + ":" + f);
const head = (f) => fs.readFileSync(copy && fs.existsSync(copy + f) ? copy + f : WT + f, "utf8");
const P = pairs(DAY);
const results = {};
const ruling = fs.readFileSync(WT + "state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-07-the-protocols-exception-for-handles-its-words-after-both-form-gates.md", "utf8").split("\n");
const a = ruling.indexOf("```");
const ruled = ruling.slice(a + 1, ruling.indexOf("```", a + 1)).join("\n");
results.T1 = ruled === P[0].neu && P.every((p) => count(base(p.file), p.old) === 1 && count(head(p.file), p.neu) === 1);
const back = {};
for (const p of P) back[p.file] = (back[p.file] ?? head(p.file)).replace(p.neu, () => p.old);
results.T2 = [MD, RS].every((f) => Buffer.from(back[f]).equals(Buffer.from(base(f))));
const md = head(MD);
const part = (from, to) => md.slice(md.indexOf(from), md.indexOf(to));
const added = P[0].neu.slice(P[0].old.length);
const note = P[2].neu.slice(0, P[2].neu.length - P[2].old.length);
const eight = part("\n## 8. Change log", "\n## 9. Attribute projection");
results.T3 = part("\n## 3. ", "\n## 4. ").includes(added) && (eight + "\n").endsWith("\n" + note) && count(md, note) === 1;
let changed;
if (copy) {
  changed = fs.readdirSync(copy, { recursive: true }).map((f) => f.replaceAll("\\", "/"))
    .filter((f) => fs.statSync(copy + f).isFile() && fs.readFileSync(copy + f, "utf8") !== base(f));
} else {
  changed = (git("diff", "--name-only", BASE) + git("ls-files", "--others", "--exclude-standard")).split("\n").filter(Boolean);
}
results.T4 = changed.every((f) => f === MD || f === RS || f === FORM || f.startsWith("state/"));
for (const [k, v] of Object.entries(results)) console.log(k, v ? "green" : "RED");
process.exit(Object.values(results).every(Boolean) ? 0 : 1);
```
Output at 9696418de: T1 to T4 green, exit 0.

faults.mjs writes each fault's files under tmp/faults, runs t.mjs on that folder, and counts a fault only at exit 1 with its own test RED. Its four changes: "followed" to "folLowed" in SKP-V0.md; "rules" to "rulez" in the first line of the module comment of handles.rs; the new note moved above the note before it; a comment line added to a copy of protocol/skp/src/v0/error.rs. Output:
- letter-of-new: T1 RED, T2 RED, T3 RED, T4 green
- another-line: T2 RED, others green
- note-before-the-one-above: T1, T2, T3 RED, T4 green
- third-file: T4 RED, others green
- "faults red 4 of 4", exit 0
The extra reds follow from T2 and T3 using NEW's exact text, which includes the heading of §9.

STEP 4. verify-cites on SKP-V0.md, verify-quotes on it and verify-test-claims: PASS. cargo fmt --all --check: no output.

Moved line cites into SKP-V0.md, none changed. Old lines 219 up to the old §9 heading move down by 6, from §9 on by 10. Found outside state/ (document: section of that document):
- ADR-023: its sections 1, 3, 10. ADR-029: Decision. ADR-033: Decision. ADR-037: section 4.
- Forms, engine: ADMISSION (section 13; Amendment 6); LARGE-UTF8-AND-UTF8-VIEW (§2).
- Forms, frontends: DESCRIBE-FAILS-AFTER-OPENED (§0); IDENTITY-DECLARATION-ROUTE (§2; Amendments 1, 5, 6); OWNER-INVALIDATION (sections 1, 10); PARTITIONED-ORDINAL-REFUSAL (§0; OPEN questions; Amendment 1); POLISH-87-88-89 (§2); RELINK-AFTER-REFUSAL (§2); TEXT-ID-REOPEN (§0).
- Forms, kernel: B2-1C-STEP-3 (2.4; Amendments 2, 10, 32); OPENED-OF-PANIC-SITES (§1, §2, the gate's Documentation findings); SECOND-OPEN-HISTORY (§2.3).
- Forms, protocol: SKP-FILTER-DIALECT-UNSUPPORTED (The five lines).
Records under state/: 144 documents more. The whole list, with sections and cited numbers, is tmp/moved.txt in my folder (script tmp/cites.mjs; rows marked R are records, D the others). Cites followed at once by "@ commit" were left out as pinned.

STEP 5. One commit, 9696418de, with -s, not amended, not published; `git status --porcelain` empty.

Existing means: nothing makes this comparison already; node builtins only. Checks before gates: no cross-module code; every claim above names its evidence; no app message changes; T1 to T4 each reached its assertion (the faults). Model: claude-sonnet-5-6, no override, no handoff.

NOT ESTABLISHED. The cite search reads only the form "SKP-V0" or "SKP-V0.md" followed by a colon and a number; cites written as "lines N" or with a pin further off are not sorted by it. I did not open the filed draft or the two form-gate reports; the ruling and the form carried the words. No build, test or app run; no log opened.

REPORT PATH: state/consults/gates/2027-01-02-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-build-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
