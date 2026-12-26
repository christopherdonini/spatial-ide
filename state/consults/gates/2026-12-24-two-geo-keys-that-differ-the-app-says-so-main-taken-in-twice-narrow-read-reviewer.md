VERDICT: PASS WITH NOTES — two geo keys that differ, main taken in twice, narrow read at 960f3f02c; the piece's change the same yes; lines in neither parent 0; meeting places read 7, at fault 0; literal skp/0.21 everywhere yes; tests 181 passed, 0 failed; size 1629 lines in 49 files; sentences of the body untrue 2; posture (a) docs/09 changes nothing (b) the data plane's admission changes nothing (c) what the page may call changes nothing.
Reviewed: `cut/two-geo-keys-that-differ-the-app-says-so @ 960f3f02c9e654650c16637d4494c17e155b11d1`.

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-main-taken-in-twice-narrow-read-reviewer.md

**In short.** Nothing blocks, and no file needs a change. Before the merge the pull request's body needs two corrected sentences and one added line (check 7). The form's closing amendment must also be on main, because the body cites it.

# 1. The merges
From `check1.py`:

| Comparison, without context lines | Result |
|---|---|
| base to G, against main ed77f4345 to 6731cf8a2 | equal |
| ed77f4345 to aa28f23c0, against M to H | equal |
| base to G, against M to H | one line differs: "the four tests" became "the three tests" in `DescribeSummary.test.tsx` |

- Each side has 1632 lines: the 1629 changed lines and three `new file mode` lines. So leaving out the `+++` and `---` lines dropped no content.
- Both merges have the parents you named. Each committed tree has the same id as git's own merge of its parents, with no conflict message. Lines in neither parent: 0.

**The worker's comparison that printed False: I agree with the kind of cause, not with the one named.**
- Context lines are the only cause. Four lines differ (two old, two new), all of them context and all in KNOWN-LIMITATIONS.md.
- They are not items 113 and 114, which stand at the end of the list. They are two lines of **item 107**, directly above item 108, which main rewrote between ed77f4345 and M.
- The worker's report gives the wrong items. A record that repeats the cause should name item 107.

# 2. The meeting places
KNOWN-LIMITATIONS.md is the only file both sides changed since the base.

| Place | Do they agree? |
|---|---|
| KNOWN-LIMITATIONS.md | Yes. Only item 108 differs from main's, and it equals G's. 96 items, no number twice, in main's order. Item 108 refers to items 5, 7 and 44, which all stand; no other item refers to 108. References to 43 and 93, which are no list items here, are main's own. None of main's new text speaks of `geo` keys or the Source section |
| `App.tsx` and the Inspector | Yes. `section.source` still renders `DescribeSummary` from `admitted.describe`. Main changed the recovery reply, the in-flight flags and the view shown, not that line |
| `AdmissionPanel.tsx`, `admitDataset.ts` | Yes. Main added an in-flight callback. The describe reply passes through unchanged |
| `RecoveryOffer.tsx`, `openProject.ts` | Yes. Both go through `describeOpened`, so a Recover that opens a file shows the row. A project's record opens nothing, so the row stands. A late reply that main now drops leaves the newer file's summary in place, as the form's 2.5 has it |
| `App.recover.test.tsx`, `App.viewShown.test.tsx` | Yes. Their hand-made describe has no `other_geo_keys`; the member is optional in the type |
| `residency/`, `canvas/tileGrid.ts` | Yes. Neither reads `describe.source` |
| ADR-028 (main), ADR-015 (the piece) | Yes. Different files; the subjects do not touch |

**Callers of the summary.** `DescribeSummary` has one product caller, `App.tsx`. `otherGeoKeysText` has one, `DescribeSummary`. Main added none. The walkthrough's Part AN is still the next free letter.

# 3. The literal
- `skp/0.21` stands in `protocol/skp/src/v0/mod.rs`, `types.ts`, SKP-V0.md (§4 item 3 and §10 to §15), the conformance README, the fixtures and four shell test files.
- Main's constant is `skp/0.20`. Main names 0.21 only as the unsupported future version, and in records. That row now names `skp/0.22`.
- What is left of `skp/0.20` is history: the `name_in_file` texts, its dated entry, the "moves from" sentence, the lists of entries, the README's earlier paragraph, and one mutation comment in `protocol/skp/tests/fixtures.rs`. No sentence names it as the literal compared today.

# 4. A reply between versions
No fault. `call` in `skp/client.ts` returns the reply without checking its members, and `otherGeoKeysText` gives no row for `undefined` as for `null`. Nothing main brought reads `describe.source` in a new place.

# 5. The figures, H against M
`--shortstat`: 49 files, 1481 insertions, 148 deletions. That is **1629 of 1527 declared, over by 102; 49 files of at most 52**. No file lies outside the form's table and its literal's allowance (21 of 25 files, 210 of 272 lines).

| Past its row | Lines | Row |
|---|---|---|
| `engine/src/geoparquet.rs` | 116 | 75 |
| `engine/src/lib.rs` | 4 | 2 |
| `describeSummaryText.ts` | 52 | 45 |
| `kernel/tests/two_geo_keys_skp.rs` | 168 | 115 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | 28 | 25 |
| `protocol/skp/tests/fixtures.rs` | 83 | 35 |
| `skp/__tests__/fixtures.test.ts` | 26 | 25 |
| the describe fixtures, six files | 65 | 49 |
| the two summary tests together | 116 | 70 |
| ADR-015 | 14 | 12 |
| `kernel/README.md` | 4 | 2 |
| the walkthrough | 22 | 6 |

`engine/src/dataset.rs` is 52 against its two rows' 60. Split, its product part is 27 of 40 and its test part, with the mutation comment, 25 of 20.

# 6. The run
`npx vitest run src/admission src/App.recover.test.tsx src/project`, once, in a hold: **16 of 16 files, 181 of 181 tests passed**, exit 0. Both floors held before and after, and the hold was released.

# 7. The body
Every sentence not named here is true at H by what I read. For the worker's build, typecheck and full suite (152 files, 1888 tests) I rest on the worker's report.

**B-1. Untrue as a general sentence: "It also says when another key cannot be used at all, …"** The sentence on the first key's reference system stands only where `crs` is among the differences. A file with no CRS in either key that differs in the version alone does not show it. Replace the whole sentence with:
> It also says when another key cannot be used at all, when the keys do not name the same geometry column, and, where the keys differ in the reference system, when the first key gives none the app can use.

Clause check, in `otherGeoKeysText`:
- another key cannot be used: `some_unusable`
- not the same geometry column: `primary_column` in `differs_in`, shown as "geometry column"
- the last clause: `differs_in.includes("crs") && crs.source !== "file"`

**B-2. Untrue: "on the same two points".** The architect's gate blocked on the function and on the shell test. The reviewer's blocked on those two and on the mutation. Replace the whole item with:
> Both build gates at `35c3108a8` were FAIL. Both named a public function that no product code called, and a test that compared a constant with itself while a comment said it had been seen red. The reviewer's also named one of the form's sixteen mutations that had not been made, while the worker's report counted sixteen. The function and the test are gone; the mutation was made in the repair and turns its test red.

Clause check: architect F1 and F4; reviewer F-A, F-C and F-B; the reviewer's narrow read, check 2.

**B-3. Not yet true: "recorded as such in the form's closing amendment".** The form at befb7a366 has Amendment 1 only. The sentence stands once the closing amendment, with its class 8 row, is on main.

**B-4. Incomplete: the replaced sentences** (AUTONOMY §31). Two are missing. Add:
> - in two test comments of the shell: the record of the mutation in `describeSummaryText.test.ts`, the architect's words, put in by ADV-2026-12-24-23; and one word in `DescribeSummary.test.tsx`, the reviewer's.

Clause check: W6 in the architect's gate (F4) and ruling item 1; N-1 of the reviewer's narrow read, and aa28f23c0. The list's opening "all put in by ADV-2026-12-24-23" must then exclude that one word.

**Two smaller points, no change required**
- "the kernel's first test" is the first test of the kernel's new test file.
- The item on the reviewer's read lacks its full stop.

**For `<MACOS>`.** I read the Rust workspace runs on GitHub.
- At H (run 51625658731, attempt 2): Windows and Ubuntu succeeded. The Rust sentence may therefore name `960f3f02c` itself.
- The macOS job was cancelled after 15 minutes with no step run, at H and at `09eaa10cf`. So it proves nothing either way, and it is why the run as a whole shows "failure". ADV-2026-12-24-23 item 9 still asks for that job.

None of these sentences is the human's wording. They can be applied with no re-gate.

# 8. Posture
- (a) docs/09: unchanged by the merges. Neither side touches that document, the engine's parsing is as the gates read it, and main brought no Rust change.
- (b) The data plane's admission (ADR-019, ADR-020): unchanged. No file of `protocol/data-plane/` and neither ADR is in either side's change.
- (c) What the page may call: unchanged. No file under `frontends/shell/src-tauri/`, `capabilities/` included, is in either side's change.

# Findings
- **Correctness:** none.
- **Evidence:** none.
- **Documentation, to fix before the merge, none blocks:** B-1, B-2, B-4, and B-3's condition.
- **Record only:** the cause of the failed comparison is item 107 (check 1).

# Scripts
Two whole here. The other two are left out to keep this message under its limit; they are in D:/wt-data/twokeys-narrow5-1224/r:
- `kl.py`, sha256 0508ebb75b922e809d3298585281f32ccf6f3787c40b9b47f16df65d205c5bf4
- `size.py`, sha256 397cc1b42969f383fd5def8cec25f1e030c2fb02414c5c5880a1012af00796f7

`check1.py`:
```python
import subprocess, difflib
R="D:/wt/twokeys-build-1224"
B="00c2be8e3f4d5a534025f78ab8f48888a97ba3fb"
G="09eaa10cfad1996c0d7c220b9148f222f0a20a5e"
M1="ed77f4345e8b6ab679507a99149c4203cd8e9182"
A1="6731cf8a2"
C="aa28f23c0479ff6d073cacab9aff9dd3bab355a5"
M="83bf0bba037a2d13e83f45d71a6acd380819b2a7"
H="960f3f02c9e654650c16637d4494c17e155b11d1"
def g(*a, ok=(0,)):
    p=subprocess.run(["git","-C",R,*a],capture_output=True)
    if p.returncode not in ok: raise SystemExit("git %s rc %d %s"%(a,p.returncode,p.stderr.decode("utf8","replace")))
    return p.stdout.decode("utf8","replace")
def lines(a,b):
    out=[];f=None
    for l in g("diff","-U0","--no-renames",a,b).split("\n"):
        if l.startswith("diff --git"): f=l; continue
        if l.startswith(("index ","+++","---","@@")): continue
        if l=="" : continue
        out.append((f,l))
    return out
def cmp(name,x,y):
    print(name,"lines",len(x),len(y),"equal",x==y)
    if x!=y:
        for d in difflib.unified_diff([a+" | "+b for a,b in x],[a+" | "+b for a,b in y],lineterm="",n=0): print("   ",d)
g1=lines(B,G); a1=lines(M1,A1); c1=lines(M1,C); h1=lines(M,H)
cmp("B..G vs M1..A1 (first merge)",g1,a1)
cmp("M1..C vs M..H (second merge)",c1,h1)
cmp("B..G vs M..H (both, and the word)",g1,h1)
print("aa28f23c0 itself:"); print(g("diff","-U0",A1,C))
print("merge-base G,M1:",g("merge-base",G,M1).strip()," C,M:",g("merge-base",C,M).strip())
for m,p1,p2 in ((A1,G,M1),(H,C,M)):
    par=g("rev-list","--parents","-n","1",m).split()[1:]
    print("merge",m[:9],"parents as named",par==[p1,p2])
    t=g("merge-tree","--write-tree",p1,p2,ok=(0,1)).split("\n")
    tree=g("rev-parse",m+"^{tree}").strip()
    print("  git's own merge tree",t[0],"committed tree",tree,"equal",t[0]==tree)
    print("  messages:",[x for x in t[1:] if x])
    print("  differing files:",g("diff","--name-status",t[0],tree).split())
    # combined diff: lines in neither parent
    cc=[l for l in g("diff-tree","--cc","-U0","--no-commit-id","-r",m).split("\n") if l.startswith("++") and not l.startswith("+++")]
    print("  lines in neither parent (--cc):",len(cc))
# strict comparison with context: where does it differ
def ctx(a,b):
    out=[];f=None
    for l in g("diff","--no-renames",a,b).split("\n"):
        if l.startswith("diff --git"): f=l.split(" b/")[-1]; continue
        if l.startswith(("index ","+++","---","@@")): continue
        out.append((f,l))
    return out
for n,(x,y) in {"C over M1 vs H over M":(ctx(M1,C),ctx(M,H)),"G over B vs H over M":(ctx(B,G),ctx(M,H))}.items():
    fs=sorted({f for f,_ in x+y})
    d=[f for f in fs if [l for q,l in x if q==f]!=[l for q,l in y if q==f]]
    print("with context,",n,"files that differ:",d)
def lines3(a,b): return ctx(a,b)
```
`ctx.py`:
```python
import subprocess
R="D:/wt/twokeys-build-1224"
def d(a,b): return [l for l in subprocess.run(["git","-C",R,"diff","--no-renames",a,b],capture_output=True).stdout.decode("utf8").split("\n") if not l.startswith(("index ","@@"))]
def one(x): return [l for l in x]
import difflib
x=d("ed77f4345","aa28f23c0"); y=d("83bf0bba0","960f3f02c")
out=[l for l in difflib.unified_diff(x,y,lineterm="",n=0) if not l.startswith(("---","+++"))]
print("lines that differ in the comparison with context:",len([l for l in out if l[:1] in "+-"]))
for l in out: print(l[:170])
print("each differing line is a context line:",all(l[1:2] in (" ","") for l in out if l[:1] in "+-"))
```

# Files read
- **Whole:** the form, the second merge's worker report, the body, ADV-2026-12-24-23.
- **As diffs:** main's changes to the five shell product files; the piece's changes to the shell's product files, `kernel/src/skp.rs`, `protocol/skp/src`, SKP-V0.md, the conformance README, ADR-015 and the walkthrough.
- **In part:** both build gates, both narrow reads, the first merge's report, `App.tsx`, `RecoveryOffer.tsx`, `skp/client.ts`, the Rust workflow file. The rest by search.

# Departures
- Two scripts are given by path and hash, not whole.
- I read run and job states on GitHub with `gh`, read-only, which the brief does not name.
- Two outputs were longer than the tool shows. I cut and reran them and did not open the saved copies.
- I looked once at my own log while the hold was still waiting.
- End state: the checkout's status is empty and HEAD is H.

No call was refused.

---

*Filed by the custodian as it arrived, (14052 bytes, sha256 8cd18450aa26a151da8e6e4cff26089e492a513b835b782b42194748c3b1f6e5). It reads both merges of main at once. Its three corrections to the pull request's body are taken word for word; nothing of the piece changes. The lines that differ in the worker's comparison with context lines are those of item 107, and not of items 113 and 114 as the worker's report and the custodian's note under it have it.*
