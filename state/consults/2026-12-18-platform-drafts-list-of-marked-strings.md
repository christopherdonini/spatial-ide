**A lead, not gate evidence:** by the human's message of 2026-12-18 (`state/directives/2026-12-18-the-humans-message-four-platform-runs-of-2026-12-18-are-leads-check-run-4-against-known-limitations-and-the-plan.md`) and the advisor's ruling ADV-2026-12-18-31, item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-31-four-platform-runs-are-leads-items-102-and-103-drafted-by-the-architect-the-gate-waits-for-them.md`), the four reports of that day are filed as consults, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. By ADV-2026-12-18-31 item 3 it is a lead for the finishing pass's reading of the list of marked strings (`finishing-pass-the-list-of-marked-strings`), which comes after the tag; the reading of record is the project's own. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/DRAFT-LIST-OF-MARKED-STRINGS-2026-12-18.md` (112866 bytes, sha256 1b89f64af46b984b7704e14b4eb89e233f972c05e6000e25f7c7f32da930c5a2; modified 2026-12-18T15:39:39Z), named in that folder's INDEX.md (as it stood at filing: 3894 bytes, sha256 c639ea7739460c72838980df2799a054a864100050b18002d0d86854495c653d; modified 2026-12-18T16:34:57Z; it also lists a second batch of the same day, runs 5 to 8, not filed here) as run 1: session sesn_011PDegjXYSZhbE6iqGCW8p3, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 11.69 of a US$ 16.00 limit, 1634 s active, ended on end_turn.*

---

# Draft: the list of marked strings (finishing pass), 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 45c65d22 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_011PDegjXYSZhbE6iqGCW8p3) through the platform API at 2026-12-18T15:12Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$11.69 of a US$16.00 limit, 1634 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 1). The report below the rule: 111787 bytes, sha256 3c98c21629202a8d5242e17706dff358db8f35b7333de04bfe16c1599fb1bcc5. It is a reading and a lead, not a gate and not a ruling.

---

Commit checked out: `efa079a6a9a5566a1b7321b197acbb871fe9bf23` (head of main). Its parent is 45c65d22, and `git diff --stat` between the two shows no change under the scanned roots.

## Summary

**Cost.** This run passed the US$12 guide. I stopped tracing when that became clear, so several surfaces are marked "not traced" in the list and are gaps, not findings.

**What is delivered.** The script, a notes file holding the two columns read by a person, and `LIST.md`: 179 rows from 184 places in the code. Nothing of the product was run. The files are in `/mnt/session/outputs/` (`LIST.md`, `scripts/marked_strings.py`, `scripts/marked_strings.notes.json`, `marked.json`, `records.json`); the blocks below were re-typed from them, so if a block differs, the file governs.

**Counts per area (the script's output at this commit).**

| Area | Plain search, `P6 placeholder` without brackets, `*.test.ts(x)` and `tests/` left out | Of those: strings a user can see | Comments | Tests inside product files | Lines with the unbracketed phrase only | Rows |
|---|---|---|---|---|---|---|
| shell (`frontends/shell/src`) | 157 lines, 25 files | 123 | 2 | 0 | 28, plus 4 in `testUtils/terminalShapes.ts` | 123 |
| engine (`engine/src`) | 49 lines, 7 files | 37 | 4 | 7 (`wkb.rs`, `#[cfg(test)]`) | 1 | 37 |
| kernel (`kernel/src`) | 23 lines, 5 files | 11 | 1 | 5 (`skp.rs`) | 6 | 11 |
| protocol | 6 lines, 3 files | 5 | 0 | 0 | 1 (`data-plane/README.md`) | 5 |

- **Against the task's figures:** all four are reproduced exactly. They are a search for the phrase without brackets, so they count comments, stylesheet comments, a README line and one test helper as well as strings.
- **With brackets, all files:** shell 196 lines in 42 files (82 occurrences in test files), engine 48 in 7, kernel 17 in 4, protocol 7 in 3 (2 in `tests/`).
- **Every occurrence got exactly one class:** none unclassed, no slot left unassembled.

**Three things outside the four counts that the maintainers should know.**
1. **The Tauri host is outside the four named roots and holds 6 marked strings** (`frontends/shell/src-tauri/src`). Four are sentences of the export summary the window shows (rows 78 to 81). I included them, counted apart. Confirmed by reading.
2. **The B1 mark:** 2 product strings in the engine (rows 148, 149), taken in because the plan's note of 2026-12-18 says so (governance/PLAN.yaml:10673 @ efa079a6).
3. **Two kernel strings are called P6 placeholders in comments but carry no bracketed mark** (kernel/src/permission/audit/reader.rs:246, :353 @ efa079a6). They are not in the list. Suspected only: I read the comment lines, not the strings.

**States.** (a) 153 rows, (b) 24, (c) 2.

- **(b), 24 rows, all from the human's own filed words:**
  - 11 reader messages kept at block (vi), P7(c)/T6(d).
  - 3 reworded there: rows 7, 8, 127.
  - 9 kept at W11: row 77 and eight Console rows.
  - Row 122: the human's AC10 wording 6, held out because a clause was found untrue.
- **No piece takes these marks off yet.** The group G-VI is named in ADV-2026-12-07-05 item 2, but `G-VI` appears nowhere in governance/PLAN.yaml and no form has it. Nothing is named for the W11 rows. Confirmed by search.
- **(c), 2 rows:** row 75 is an exception's message that no caller can reach; row 132 is under `#[cfg(not(windows))]`. Two more are leads only and stay (a): rows 139 and 141, where the code's own comments say the arm is not reached.
- **The one judgement that moves the count:** 21 rows are AB11's strings (the command bar, the filter cards, one Console row). The human answered "ab11 as expected"; ADV-2026-12-16-55 item 4 rules them kept, as the advisor's ruling and not the human's word. I marked them (a), as the task says to when unsure.

**Notes the task asks for.**

- **Rows the human would read:** 153, which is 148 distinct texts. If the maintainers take AB11 as kept, 132 rows. Row 122 returns to them in any case.
- **Pages of at most 40 rows:**
  - Page 1: rows 1 to 34 (groups 1 to 3).
  - Page 2: rows 35 to 56 (group 4).
  - Page 3: rows 57 to 91 (groups 5 and 6).
  - Page 4: rows 92 to 126 (groups 7 and 8).
  - Page 5: rows 127 to 149 (9a to 9d).
  - Page 6: rows 150 to 179 (9e to 9g).
- **Same text in more than one place, or small differences:**
  - "Cancel" three times (rows 20, 64, 100) beside "Cancel export" (84).
  - "Table" twice (47, 59) and "Colour by" twice (17, 46).
  - Rows 143 and 144 are the same words in two files.
  - "while an export is in progress" (22) against "while an export runs" (62, 1).
  - Four openings for an export that did not happen: "The export was not run" (85), "Not exported:" (87, 89), "nothing was started" (88), "Nothing was written" against "No folder was written" (85, 86, 87).
  - "these changes" (103 to 105) against "These unsaved changes" (96, 97).
  - "source watch:" in the status bar (2 to 4) against the label "Source watch" with its value (13, 14).
  - Three "trailing bytes after the …" (164 to 166) and five "WKB geometry type … met" (153 to 157).
- **Lines that carry two marks at once:** rows 3, 4, 14, and row 142 when its slot holds a kernel detail (the kernel's own test expects that doubled text, kernel/src/skp.rs:5314-5315 @ efa079a6).
- **Words that contradict each other or the code (leads only):**
  - Row 80 says "containing the selected rows" and row 77, in the same section, says "The selection is not used" (frontends/shell/src-tauri/src/publish.rs:198, frontends/shell/src/publish/PublishPanel.tsx:47 @ efa079a6).
  - Row 142 with row 143 in its slot reads "lost coverage (… session ended when the advisory watch on its source lost coverage)", which says the same thing twice (engine/src/error.rs:458, kernel/src/skp.rs:1823 @ efa079a6).
  - Row 104, "These changes can no longer be read", is also shown for `recoverable_record_unknown`, whose doc says the cause may be that this run holds the record (frontends/shell/src/admission/formatRefusal.ts:173-175, protocol/skp/src/v0/error.rs:295-296 @ efa079a6). Suspected.
  - Row 5 is marked, while the kernel's detail for the same event with reason observed-change is not (frontends/shell/src/App.tsx:779, kernel/src/skp.rs:1818 @ efa079a6).
  - "this layer" (76), "this dataset" (88), "this file" (23) and "the file" (66) are used for the same thing.
  - Grammar: "1 positions" (163), "match(es)" (171).

**Limits of the script and the list.**
- The example in each slot is typed by me (`SLOT_EXAMPLES`); constants and two-branch conditionals are read from the code.
- Two examples were composed by hand, rows 71 and 127.
- Row 153's example is poor: the type met equals the type read.
- A backtick inside a string is shown as an apostrophe (rows 128, 129, 171).
- "Split" row numbers are matched on a string's first 60 characters; rows 111/112 and 113/114 may be off by one.
- For rows marked [W11] and [KEEP] I did not compare today's words with the build the human sat.
- Not traced: the surface for row 7, and the surfaces named as "not traced" in rows 172, 177 and 179.

## The script

Exact commands, from the repository root:

```
mkdir -p out
python3 scripts/marked_strings.py --root . --json out/marked.json --md out/marked.md --records out/records.json
python3 scripts/marked_strings.py --root . --notes scripts/marked_strings.notes.json --list LIST.md --commit efa079a6a9a5566a1b7321b197acbb871fe9bf23
```

The first prints the counts and writes the rows and the record leads. The second joins the rows with the notes file into `LIST.md`, and stops if a note names a row the scan lacks or a row has no note. The notes file is not shown as a block: its content is the list's last two columns and the legends.

FILE: scripts/marked_strings.py
````python
#!/usr/bin/env python3
"""marked_strings.py -- every string in product code that carries the placeholder mark.

Python 3 standard library only. Reads files; runs nothing of the product. Usage (from the repository root):

    python3 scripts/marked_strings.py --root . --json out/marked.json --md out/marked.md --records out/records.json
    python3 scripts/marked_strings.py --root . --notes scripts/marked_strings.notes.json --list LIST.md

What it does
  1. Walks the four product roots (AREAS) and, counted apart, the Tauri host (EXTRA_AREAS).
  2. Lexes .ts/.tsx/.rs so that a comment, a string literal, a template literal and JSX text are told apart.
  3. Classes every occurrence of the mark: product string / comment / test (test file, or a #[cfg(test)] item
     inside a product file) / document or fixture (.md, .css, .json ...). Every occurrence gets exactly one class.
  4. Assembles each product string whole: Rust backslash-newline continuations, format!/write! slots with their
     arguments, concat!; TypeScript template slots, "a" + "b" chains, {name} slots of constants, JSX text.
     A slot is filled, in this order, from a constant of the same area (read from the code), from a two-branch
     conditional written in the slot, or from SLOT_EXAMPLES below (examples chosen by the author of the script,
     the only typed text). A slot that none of these fills is left as <<expr>> and the row says "not assembled".
  5. Names the symbol that holds the string and lists the product lines that refer to that symbol.
  6. --records: for each string, the files under state/directives and governance/forms that quote its longest
     fixed run of words (a lead for the reader, not a finding).
  7. --notes/--list: joins the rows with a notes file (the columns read by a person) into LIST.md.
"""
import argparse, collections, json, os, re, sys

MARK = "[P6 placeholder]"
BARE = "P6 placeholder"
OTHER_MARKS = ["[B1 close placeholder]"]  # taken into the list by the plan's note of 2026-12-18 (ADV-2026-12-18-07 item 2)
AREAS = [("shell", "frontends/shell/src"), ("engine", "engine/src"), ("kernel", "kernel/src"), ("protocol", "protocol")]
EXTRA_AREAS = [("shell-host", "frontends/shell/src-tauri/src")]
TEST_PATH = re.compile(r"(\.test\.tsx?$|/testUtils/|/tests/|/e2e/|/benches/|/__tests__/)")
TEST_PATH_NARROW = re.compile(r"(\.test\.tsx?$|/tests/)")
SKIP_DIRS = {"node_modules", "target", "dist", ".git", "gen"}
RECORD_DIRS = ["state/directives", "governance/forms"]
FORMAT_MACROS = {"format", "write", "writeln", "panic", "println", "eprintln", "print", "eprint", "unreachable", "anyhow", "bail", "format_args", "assert", "debug_assert"}
STOP_SYMS = {"fmt", "new", "from", "main", "run", "default", "render", "message", "detail", "drop", "next", "open", "read", "label", "reason"}

# Examples for slots the code does not fix. Key: "<path suffix>::<slot expression>" or "<slot expression>".
SLOT_EXAMPLES = {
    "reason": "coverage-lost",
    "idLine(click.pick)": "id 42",
    "click.keptPinned.id.toString()": "7",
    "PublishPanel.tsx::what": "the view and the filter",
    "hidden": "12",
    "parsed.matchColumn": "land_use",
    "column": "land_use",
    "found": "9",
    "outcome.snapshot.count": "1000",
    "other": "0",
    "pickOrdinalCount": "16777300",
    "JSON.stringify(batchEncoding)": "\"geoarrow.multipolygon\"",
    "JSON.stringify(expectedEncoding)": "\"geoarrow.polygon\"",
    "selected": "5",
    "second.listed.length": "3",
    "snapshot.count": "250",
    "n": "250",
    "facts.coverage.state": "watching",
    'facts.coverage.reason ?? "(no reason on the payload)"': "[P6 placeholder] could not open the parent directory to watch it: Access is denied. (os error 5)",
    'facts.checks.components.join(", ")': "volume serial",
    "coverage": "[P6 placeholder] source watch: watching",
    "{file}": "parcels.parquet",
    "{time}": "17 Dec 2026, 14:05",
    "{components}": "size, modified time",
    "code": "engine.source_coverage_lost",
    "detail": "Access is denied. (os error 5)",
    "e": "Access is denied. (os error 5)",
    "which": "parent",
    "raw_type": "3",
    "part": "0",
    "part_type": "1",
    "r.remaining()": "4",
    "n_pts": "1",
    "n_parts": "0",
    "record": "session 1f0c",
    "file": "parcels.parquet",
    "rule": "the file is larger than this version reads",
    "count": "2",
    "carried": "geoarrow.polygon",
    "style/StylePanel.tsx::other": "0",
    "wkb.rs::what": "LineString",
    "wkb.rs::other": "7",
    "text": "zone = 'residential'",
    'coverage.reason ?? "(no reason on the payload)"': "[P6 placeholder] could not open the parent directory to watch it: Access is denied. (os error 5)",
    'checks.components.join(", ")': "volume serial",
    'rest.length > 0 ? ' + chr(96) + '; ' + chr(36) + '{rest.join("; ")}' + chr(96) + ' : ""': "; 1 do not pass it; 1 could not be checked against it",
    "encoding": "geoarrow.linestring",
    "class": "aws-access-key-id",
    "byte_offset": "1048",
    "bbox.xmin": "2683000.5", "bbox.ymin": "1248000.25", "bbox.xmax": "2684000.5", "bbox.ymax": "1249000.25",
    "path.display()": "C:\\Program Files\\Spatial IDE\\viewer\\build-record.json",
    "remedy": "the viewer resources are missing from the installed application — reinstall Spatial IDE, or the install is incomplete",
    "i": "1",
    "emitted": "Date32",
    "field.data_type()": "Date32",
    'MIXED_KINDS_DRAFT .replace(MIXED_KINDS_SPAN, &join_phrase(&present)) .replace("[<declared list>]", &format!("{types:?}"))': 'geometry_types ["Polygon", "Point"] mix polygonal and point types; this engine reads one kind per geometry column',
}

# ---------------------------------------------------------------- lexers
ESC = {"n": "\n", "t": "\t", "r": "\r", "0": "\0"}

def lex_ts(src):
    """Spans (start, end, kind, payload): kind 'c' comment, 's' string (payload: value), 't' template (payload: parts)."""
    spans, i, n, prev = [], 0, len(src), "\n"
    while i < n:
        c = src[i]
        if c == "/" and src.startswith("//", i):
            j = src.find("\n", i); j = n if j < 0 else j
            spans.append((i, j, "c", None)); i = j; continue
        if c == "/" and src.startswith("/*", i):
            j = src.find("*/", i + 2); j = n if j < 0 else j + 2
            spans.append((i, j, "c", None)); i = j; continue
        if c in "\"'":
            j, val, ok = i + 1, [], False
            while j < n and src[j] != "\n":
                if src[j] == "\\" and j + 1 < n:
                    val.append(ESC.get(src[j + 1], src[j + 1])); j += 2; continue
                if src[j] == c:
                    ok = True; break
                val.append(src[j]); j += 1
            if ok:
                spans.append((i, j + 1, "s", "".join(val))); i = j + 1; prev = '"'; continue
            i += 1; continue
        if c == chr(96):
            j, parts = parse_tmpl(src, i)
            spans.append((i, j, "t", parts)); i = j; prev = chr(96); continue
        if c == "/" and prev in "(,=:[!&|?{;\n":  # a regular expression literal, closed on its own line
            j, cls = i + 1, False
            while j < n and src[j] != "\n":
                if src[j] == "\\": j += 2; continue
                if src[j] == "[": cls = True
                elif src[j] == "]": cls = False
                elif src[j] == "/" and not cls: break
                j += 1
            if j < n and src[j] == "/":
                spans.append((i, j + 1, "r", None)); i = j + 1; prev = "/"; continue
        if not c.isspace() or c == "\n":
            prev = c
        i += 1
    return spans

def parse_tmpl(src, i):
    parts, buf, n = [], [], len(src)
    i += 1
    while i < n and src[i] != chr(96):
        if src[i] == "\\" and i + 1 < n:
            buf.append(ESC.get(src[i + 1], src[i + 1])); i += 2; continue
        if src.startswith("$" + "{", i):
            j = skip_braces(src, i + 1)
            parts.append(("s", "".join(buf))); buf = []
            parts.append(("x", src[i + 2:j - 1].strip())); i = j; continue
        buf.append(src[i]); i += 1
    parts.append(("s", "".join(buf)))
    return i + 1, parts

def skip_braces(src, i):
    """src[i] == '{'; returns the index after its matching '}', skipping strings and templates."""
    depth, n = 0, len(src)
    while i < n:
        c = src[i]
        if c == "{": depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0: return i + 1
        elif c in "\"'":
            j = i + 1
            while j < n and src[j] != c and src[j] != "\n":
                j += 2 if src[j] == "\\" else 1
            i = j
        elif c == chr(96):
            i, _ = parse_tmpl(src, i); continue
        i += 1
    return n

def lex_rs(src):
    spans, i, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if c == "/" and src.startswith("//", i):
            j = src.find("\n", i); j = n if j < 0 else j
            spans.append((i, j, "c", None)); i = j; continue
        if c == "/" and src.startswith("/*", i):
            depth, j = 1, i + 2
            while j < n and depth:
                if src.startswith("/*", j): depth += 1; j += 2
                elif src.startswith("*/", j): depth -= 1; j += 2
                else: j += 1
            spans.append((i, j, "c", None)); i = j; continue
        if c == "r" and (i == 0 or not (src[i - 1].isalnum() or src[i - 1] == "_")):
            m = re.compile(r'r(#*)"').match(src, i)
            if m:
                close = '"' + m.group(1)
                j = src.find(close, m.end()); j = n if j < 0 else j
                spans.append((i, j + len(close), "s", src[m.end():j])); i = j + len(close); continue
        if c == '"':
            j, val = i + 1, []
            while j < n and src[j] != '"':
                if src[j] == "\\" and j + 1 < n:
                    e = src[j + 1]
                    if e == "\n":  # a continuation: the newline and the white space after it are not in the string
                        j += 2
                        while j < n and src[j].isspace(): j += 1
                        continue
                    if e == "u":
                        m = re.compile(r"\\u\{([0-9a-fA-F_]+)\}").match(src, j)
                        if m:
                            val.append(chr(int(m.group(1).replace("_", ""), 16))); j = m.end(); continue
                    val.append(ESC.get(e, e)); j += 2; continue
                val.append(src[j]); j += 1
            spans.append((i, j + 1, "s", "".join(val))); i = j + 1; continue
        if c == "'":
            m = re.compile(r"'(\\.[^']*|[^'\\])'").match(src, i)
            i = m.end() if m else i + 1
            continue
        i += 1
    return spans

def code_mask(src, spans):
    mask = bytearray(b"\x01") * len(src)
    for s, e, _, _ in spans:
        mask[s:e] = b"\x00" * (e - s)
    return mask

# ---------------------------------------------------------------- helpers over code
OPEN, CLOSE = "([{", ")]}"

def enclosing_open(src, mask, pos, kinds="("):
    depth = 0
    i = pos - 1
    while i >= 0:
        if mask[i]:
            c = src[i]
            if c in CLOSE: depth += 1
            elif c in OPEN:
                if depth == 0:
                    if c in kinds: return i
                    return -1 if kinds == "(" else enclosing_open(src, mask, i, kinds)
                depth -= 1
        i -= 1
    return -1

def split_args(src, mask, open_pos):
    """The top-level arguments of the call opened at open_pos: [(start, end)], and the index of the closer."""
    args, depth, start, i, n = [], 0, open_pos + 1, open_pos + 1, len(src)
    while i < n:
        if mask[i]:
            c = src[i]
            if c in OPEN: depth += 1
            elif c in CLOSE:
                if depth == 0:
                    if src[start:i].strip(): args.append((start, i))
                    return args, i
                depth -= 1
            elif c == "," and depth == 0:
                args.append((start, i)); start = i + 1
        i += 1
    return args, n

def read_expr(src, mask, i):
    """An operand that is not a literal: up to the next top-level '+', ',', ';' or closer."""
    depth, n, start = 0, len(src), i
    while i < n:
        if mask[i]:
            c = src[i]
            if c in OPEN: depth += 1
            elif c in CLOSE:
                if depth == 0: break
                depth -= 1
            elif depth == 0 and c in "+,;": break
        i += 1
    return src[start:i].strip(), i

def line_of(starts, pos):
    lo, hi = 0, len(starts) - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if starts[mid] <= pos: lo = mid
        else: hi = mid - 1
    return lo + 1

def test_regions_rs(src, mask):
    regions = []
    for m in re.finditer(r"#\[cfg\((?:all\()?test\b[^\]]*\]", src):
        if not mask[m.start()]: continue
        i = m.end()
        while i < len(src) and not (mask[i] and src[i] in "{;"): i += 1
        if i < len(src) and src[i] == "{":
            depth, j = 0, i
            while j < len(src):
                if mask[j]:
                    if src[j] == "{": depth += 1
                    elif src[j] == "}":
                        depth -= 1
                        if depth == 0: break
                j += 1
            regions.append((m.start(), j + 1))
    return regions

DECL_TS = re.compile(r"^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function\*?|const|let|class)\s+([A-Za-z_$][\w$]*)")
DECL_RS = re.compile(r"^\s*(?:pub(?:\([a-z: ]+\))?\s+)?(?:const|static|async\s+fn|unsafe\s+fn|fn)\s+([A-Za-z_]\w*)")
ARM_RS = re.compile(r"\b(?:Self|[A-Z]\w+)::([A-Z]\w+)\b")

def holder(lines, ln, rust):
    """The declaration that holds line ln: the nearest line above with less indentation that declares a name."""
    decl = DECL_RS if rust else DECL_TS
    m = decl.match(lines[ln - 1])
    if m: return m.group(1), ln
    indent, loose = len(lines[ln - 1]) - len(lines[ln - 1].lstrip()), False
    for k in range(ln - 2, -1, -1):
        t = lines[k]
        if not t.strip(): continue
        ind = len(t) - len(t.lstrip())
        if ind < indent or (ind == indent and (loose or (k == ln - 2 and t.rstrip().endswith("=")))):
            m = decl.match(t)
            local = m and ind > 0 and not rust and re.match(r"\s*(const|let)\s+[a-z]", t)
            if m and not local: return m.group(1), k + 1
            indent, loose = min(indent, ind), t.lstrip()[:1] in "})"
    return None, None

# ---------------------------------------------------------------- constants (for slots the code fixes)
CONST_RS = re.compile(r"^\s*(?:pub(?:\([a-z: ]+\))?\s+)?(?:const|static)\s+([A-Z][A-Z0-9_]*)\s*:\s*[^=]+=\s*(.+?);\s*(?://.*)?$")
CONST_TS = re.compile(r"^\s*(?:export\s+)?const\s+([A-Z][A-Z0-9_]*)(?:\s*:\s*[^=]+)?\s*=\s*(.+?);?\s*$")

def const_value(text):
    text = text.strip()
    m = re.fullmatch(r'"((?:[^"\\]|\\.)*)"', text)
    if m: return m.group(1).replace('\\"', '"')
    m = re.fullmatch(r"(-?[0-9][0-9_]*(?:\.[0-9]+)?)(?:[iu](?:8|16|32|64|size))?", text)
    if m: return m.group(1).replace("_", "")
    return None

# ---------------------------------------------------------------- assembling
def fmt_slots(value):
    """A Rust format string -> parts; '{{' and '}}' are literal braces."""
    parts, buf, i = [], [], 0
    while i < len(value):
        if value.startswith("{{", i): buf.append("{"); i += 2; continue
        if value.startswith("}}", i): buf.append("}"); i += 2; continue
        if value[i] == "{":
            j = value.find("}", i)
            parts.append(("s", "".join(buf))); buf = []
            parts.append(("x", value[i + 1:j])); i = j + 1; continue
        buf.append(value[i]); i += 1
    parts.append(("s", "".join(buf)))
    return parts

def assemble_rs(src, spans, starts_at, mask, idx):
    s, e, _, value = spans[idx]
    notes, kind = [], "literal"
    op = enclosing_open(src, mask, s)
    macro = None
    if op > 0:
        m = re.search(r"([A-Za-z_]\w*)!\s*$", src[max(0, op - 40):op])
        if m: macro = m.group(1)
    if macro == "concat":
        args, _ = split_args(src, mask, op)
        parts = []
        for a, b in args:
            t = src[a:b].strip()
            k = starts_at.get(a + (len(src[a:b]) - len(src[a:b].lstrip())))
            parts.append(("s", spans[k][3]) if k is not None and spans[k][1] == a + len(src[a:b].rstrip()) else ("x", t))
        return parts, "concat!", notes, op
    if macro in FORMAT_MACROS:
        args, _ = split_args(src, mask, op)
        mine = next((k for k, (a, b) in enumerate(args) if a <= s < b), None)
        if mine is not None and src[args[mine][0]:args[mine][1]].strip() == src[s:e]:
            rest = [src[a:b].strip() for a, b in args[mine + 1:]]
            named = dict(tuple(x.strip() for x in r.split("=", 1)) for r in rest if re.match(r"^[a-z_]\w*\s*=[^=]", r))
            positional = [r for r in rest if not re.match(r"^[a-z_]\w*\s*=[^=]", r)]
            parts, k = [], 0
            for typ, text in fmt_slots(value):
                if typ == "s": parts.append((typ, text)); continue
                name = text.split(":", 1)[0]
                if name == "":
                    expr = positional[k] if k < len(positional) else "?"; k += 1
                elif name.isdigit():
                    expr = positional[int(name)] if int(name) < len(positional) else "?"
                else:
                    expr = named.get(name, name)
                parts.append(("x", re.sub(r"\s+", " ", expr)))
            return parts, macro + "!", notes, op
        notes.append("an argument of %s!, not its format string: the whole is not assembled" % macro)
    if re.search(r"\{[a-z_]\w*\}", value):
        notes.append("holds {name} in a plain literal: filled elsewhere, if at all")
        return [("x", "{" + t + "}") if k % 2 else ("s", t) for k, t in enumerate(re.split(r"\{([a-z_]\w*)\}", value))], kind, notes, op
    return [("s", value)], kind, notes, op

def assemble_ts(src, spans, starts_at, ends_at, mask, idx):
    notes, n = [], len(src)
    first = idx
    while True:
        k = spans[first][0] - 1
        while k >= 0 and src[k].isspace(): k -= 1
        if k > 0 and src[k] == "+" and src[k - 1] != "+":
            k -= 1
            while k >= 0 and src[k].isspace(): k -= 1
            p = ends_at.get(k + 1)
            if p is not None and spans[p][2] in "st":
                first = p; continue
            notes.append("joined after an expression that is not a literal: the start is not assembled")
        break
    parts, cur, kind = [], first, ("template" if spans[idx][2] == "t" else "literal")
    while True:
        s, e, typ, payload = spans[cur]
        if typ == "t": parts.extend(payload)
        else:
            bits = re.split(r"(\{[A-Za-z_]+\})", payload)
            parts.extend(("x", b) if k % 2 else ("s", b) for k, b in enumerate(bits))
        i = e
        while True:
            while i < n and (src[i].isspace() or (not mask[i] and i in starts_at and spans[starts_at[i]][2] == "c")):
                i = spans[starts_at[i]][1] if (i in starts_at and spans[starts_at[i]][2] == "c") else i + 1
            if i < n and src[i] == "+" and src[i + 1] not in "+=":
                kind = "joined with +"
                i += 1
                while i < n and src[i].isspace(): i += 1
                p = starts_at.get(i)
                if p is not None and spans[p][2] in "st":
                    cur = p; break
                expr, i = read_expr(src, mask, i)
                parts.append(("x", expr)); continue
            cur = None; break
        if cur is None: break
    return parts, kind, notes, spans[first][0]

def jsx_text(src, pos):
    a = max(src.rfind(">", 0, pos), src.rfind("}", 0, pos)) + 1
    ends = [x for x in (src.find("<", pos), src.find("{", pos)) if x >= 0]
    b = min(ends) if ends else len(src)
    return " ".join(src[a:b].split()), a

TERNARY = re.compile(r'^(.*?)\s\?\s*"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"$', re.S)

def fill(parts, path, consts):
    out, slots, missing, variants = [], [], [], []
    for typ, text in parts:
        if typ == "s": out.append(text); continue
        name = text.strip("{}") if text.startswith("{") else text
        key = next((k for k in SLOT_EXAMPLES if "::" in k and path.endswith(k.split("::")[0]) and k.split("::")[1] == text), None)
        m = TERNARY.match(text)
        if key: val, how = SLOT_EXAMPLES[key], "example"
        elif name in consts: val, how = consts[name], "constant"
        elif m:
            val, how = m.group(2), "branch"
            variants.append("when not (%s): \"%s\"" % (" ".join(m.group(1).split()), m.group(3)))
        elif text in SLOT_EXAMPLES: val, how = SLOT_EXAMPLES[text], "example"
        else:
            val, how = "<<" + text + ">>", "not assembled"; missing.append(text)
        out.append(val); slots.append({"slot": name, "value": val, "from": how})
    return "".join(out), slots, missing, variants

def show_template(parts):
    return "".join(t if typ == "s" else ("{" + t.strip("{}") + "}") for typ, t in parts)

# ---------------------------------------------------------------- the scan
def walk(root, rel):
    for d, dirs, files in os.walk(os.path.join(root, rel)):
        dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS)
        for f in sorted(files):
            p = os.path.join(d, f)
            try:
                with open(p, encoding="utf-8") as fh: yield os.path.relpath(p, root).replace(os.sep, "/"), fh.read()
            except (UnicodeDecodeError, OSError):
                continue

def scan(root, marks):
    entries, occ, plain, code_lines, consts = [], [], [], {}, collections.defaultdict(dict)
    files = [(area, path, src) for area, rel in AREAS + EXTRA_AREAS for path, src in walk(root, rel)]
    for area, path, src in files:  # constants first
        if TEST_PATH.search(path): continue
        rx = CONST_RS if path.endswith(".rs") else CONST_TS if path.endswith((".ts", ".tsx")) else None
        if not rx: continue
        for line in src.split("\n"):
            m = rx.match(line)
            if m and const_value(m.group(2)) is not None:
                consts[area].setdefault(m.group(1), set()).add(const_value(m.group(2)))
                consts[path][m.group(1)] = const_value(m.group(2))
    for area, path, src in files:
        lines = src.split("\n")
        for k, line in enumerate(lines, 1):
            if BARE in line or any(m in line for m in marks):
                plain.append({"area": area, "path": path, "line": k, "bracketed": MARK in line, "bare": BARE in line, "other": any(m in line for m in OTHER_MARKS)})
        test_file = bool(TEST_PATH.search(path))
        lexed = path.endswith((".ts", ".tsx", ".rs"))
        rust = path.endswith(".rs")
        spans = (lex_rs(src) if rust else lex_ts(src)) if lexed else []
        mask = code_mask(src, spans) if lexed else None
        if lexed and not test_file:
            masked = "".join(ch if mask[i] or ch == "\n" else " " for i, ch in enumerate(src))
            code_lines[path] = masked.split("\n")
        if not any(m in src for m in marks): continue
        starts = [0]
        for line in lines[:-1]: starts.append(starts[-1] + len(line) + 1)
        regions = test_regions_rs(src, mask) if rust else []
        starts_at = {s: k for k, (s, e, _, _) in enumerate(spans)}
        ends_at = {e: k for k, (s, e, _, _) in enumerate(spans)}
        known = dict((n, next(iter(v))) for n, v in consts[area].items() if len(v) == 1)
        known.update(consts[path])
        seen = set()
        for mark in marks:
            for m in re.finditer(re.escape(mark), src):
                pos, ln = m.start(), line_of(starts, m.start())
                o = {"area": area, "path": path, "line": ln, "mark": mark}
                span = next((k for k, (s, e, _, _) in enumerate(spans) if s <= pos < e), None)
                in_test = test_file or any(a <= pos < b for a, b in regions)
                if not lexed:
                    o["class"] = "test or fixture" if test_file else "document or stylesheet"
                elif span is not None and spans[span][2] == "c":
                    o["class"] = "test" if in_test else "comment"
                elif in_test:
                    o["class"] = "test"
                elif span is None and not path.endswith(".tsx"):
                    o["class"] = "unclassed"
                else:
                    o["class"] = "product string"
                occ.append(o)
                if o["class"] != "product string": continue
                notes = []
                if span is None:
                    text, anchor = jsx_text(src, pos)
                    parts, kind = [("s", text)], "JSX text"
                elif spans[span][2] == "r":
                    parts, kind, anchor = [("s", src[spans[span][0]:spans[span][1]])], "regular expression", spans[span][0]
                elif rust:
                    parts, kind, notes, anchor = assemble_rs(src, spans, starts_at, mask, span)
                    anchor = spans[span][0]
                else:
                    if spans[span][2] == "t" and not any(typ == "s" and mark in t for typ, t in spans[span][3]):
                        notes.append("the mark sits inside a slot of a larger template: read the row by hand")
                    parts, kind, notes2, anchor = assemble_ts(src, spans, starts_at, ends_at, mask, span)
                    notes += notes2
                if anchor in seen: continue
                seen.add(anchor)
                example, slots, missing, variants = fill(parts, path, known)
                sym, sym_line = holder(lines, line_of(starts, anchor), rust)
                arm = None
                if rust:
                    for k in range(line_of(starts, anchor) - 1, max(line_of(starts, anchor) - 8, 0), -1):
                        am = ARM_RS.search(code_lines.get(path, lines)[k - 1])
                        if am: arm = am.group(0); break
                entries.append({"area": area, "path": path, "line": line_of(starts, anchor), "mark": mark, "kind": kind,
                                "template": show_template(parts), "string": example, "slots": slots, "variants": variants,
                                "not_assembled": missing, "notes": notes, "symbol": sym, "symbol_line": sym_line, "arm": arm})
    # where each holding symbol is referred to, in product code
    for e in entries:
        refs = []
        for name in filter(None, [e["symbol"], e["arm"].split("::")[-1] if e["arm"] else None]):
            if name in STOP_SYMS or len(name) < 4: continue
            rx = re.compile(r"\b%s\b" % re.escape(name))
            for path, cl in code_lines.items():
                if path.endswith(".rs") != e["path"].endswith(".rs"): continue
                for k, line in enumerate(cl, 1):
                    if rx.search(line) and not (path == e["path"] and k in (e["symbol_line"], e["line"])):
                        refs.append("%s:%d" % (path, k))
        e["refs"] = refs[:8] + (["... %d more" % (len(refs) - 8)] if len(refs) > 8 else [])
    return entries, occ, plain

# ---------------------------------------------------------------- reports
def counts(entries, occ, plain):
    out = ["| area | lines with the bare phrase, all files (files) | ... test files by name left out (files) | ... testUtils left out too (files) | lines with the bracketed mark, all (files) | occurrences of the bracketed mark | product strings (occurrences) | comments | tests in test files | tests inside product files | documents, stylesheets, fixtures | assembled strings (rows) | distinct texts |", "|" + "---|" * 13]
    for area, _ in AREAS + EXTRA_AREAS:
        P = [p for p in plain if p["area"] == area]
        def lf(rows): return "%d (%d)" % (len(rows), len({r["path"] for r in rows}))
        bare = [p for p in P if p["bare"]]
        O = [o for o in occ if o["area"] == area and o["mark"] == MARK]
        E = [e for e in entries if e["area"] == area and e["mark"] == MARK]
        c = collections.Counter(o["class"] for o in O)
        t_files = sum(1 for o in O if o["class"] in ("test", "test or fixture") and TEST_PATH.search(o["path"]))
        t_inline = sum(1 for o in O if o["class"] == "test" and not TEST_PATH.search(o["path"]))
        out.append("| %s | %s | %s | %s | %s | %d | %d | %d | %d | %d | %d | %d | %d |" % (
            area, lf(bare), lf([p for p in bare if not TEST_PATH_NARROW.search(p["path"])]), lf([p for p in bare if not TEST_PATH.search(p["path"])]),
            lf([p for p in P if p["bracketed"]]), len(O), c["product string"], c["comment"], t_files, t_inline,
            c["document or stylesheet"] + sum(1 for o in O if o["class"] == "test or fixture" and not TEST_PATH.search(o["path"])), len(E), len({e["template"] for e in E})))
        if c["unclassed"]: out.append("| %s | UNCLASSED: %d |" % (area, c["unclassed"]))
    for mark in OTHER_MARKS:
        O = [o for o in occ if o["mark"] == mark]
        c = collections.Counter((o["area"], o["class"]) for o in O)
        out.append("")
        out.append("Other mark %s: %s; assembled strings: %d" % (mark, ", ".join("%s %s %d" % (a, k, v) for (a, k), v in sorted(c.items())), sum(1 for e in entries if e["mark"] == mark)))
    return "\n".join(out)

def md_rows(entries):
    out = []
    for e in entries:
        out.append("### %s:%d  [%s; %s]" % (e["path"], e["line"], e["area"], e["kind"]))
        out.append("string: " + e["string"])
        if e["slots"]: out.append("template: " + e["template"])
        for s in e["slots"]: out.append("  slot {%s} = %s (%s)" % (s["slot"], s["value"], s["from"]))
        for v in e["variants"]: out.append("  variant " + v)
        for n in e["notes"]: out.append("  note: " + n)
        out.append("held by: %s%s; referred to at: %s" % (e["symbol"], (" / " + e["arm"]) if e["arm"] else "", ", ".join(e["refs"]) or "none found"))
        out.append("")
    return "\n".join(out)

def records(root, entries):
    texts = {}
    for rel in RECORD_DIRS:
        for path, src in walk(root, rel):
            texts[path] = " ".join(src.split())
    res = {}
    for e in entries:
        runs = [t.replace(e["mark"], "").strip() for t in re.split(r"\{[^{}]*\}", e["template"])]
        run = max(runs, key=len) if runs else ""
        key = "%s:%d" % (e["path"], e["line"])
        if len(run) < 14:
            run = (e["mark"] + " " + run).strip() if run else ""
        if len(run) < 14:
            res[key] = {"searched": run, "hits": "too short to search by its words"}; continue
        res[key] = {"searched": run, "hits": sorted(p for p, t in texts.items() if run in t)}
    return res

def esc(text):
    return text.replace("|", "\\|").replace("\n", " ")

def write_list(entries, notes_path, out_path, commit):
    with open(notes_path, encoding="utf-8") as fh: notes = json.load(fh)
    by_key = {"%s:%d" % (e["path"], e["line"]): e for e in entries}
    rows, used = [], set()
    for key, note in notes["rows"].items():
        if key not in by_key: sys.exit("notes name a row the scan does not have: " + key)
        e = by_key[key]
        same = [k for k in note.get("same", [])]
        for k in same:
            if k not in by_key: sys.exit("notes name a row the scan does not have: " + k)
            if by_key[k]["template"] != e["template"]: sys.exit("rows merged as the same text differ: %s and %s" % (key, k))
        used.update([key] + same)
        rows.append((note["group"], note.get("order", 0), key, e, note, same))
    left = sorted(set(by_key) - used)
    if left: sys.exit("rows of the scan with no note:\n  " + "\n  ".join(left))
    rows.sort(key=lambda r: (r[0], r[1], r[2]))
    out = [notes["head"].replace("{commit}", commit).replace("{rows}", str(len(rows))).replace("{sites}", str(len(by_key))), ""]
    number, group = 0, None
    for g, _, key, e, note, same in rows:
        if g != group:
            group = g
            out += ["", "## " + notes["groups"][g], ""]
            if g in notes.get("group_notes", {}): out += [notes["group_notes"][g], ""]
            out += ["| No. | The string, whole | Where it appears and what brings it up | State |", "|---|---|---|---|"]
        number += 1
        text = chr(96) + esc(e["string"]).replace(chr(96), "'") + chr(96)
        extra = []
        if e["slots"]: extra.append("slots: " + "; ".join("%s = %s%s" % (s["slot"], s["value"], "" if s["from"] != "not assembled" else " (NOT ASSEMBLED)") for s in e["slots"]))
        extra += e["variants"]
        if note.get("string_note"): extra.append(note["string_note"])
        sites = ", ".join([key] + same)
        out.append("| %d | %s%s<br>at %s | %s | **(%s)** %s |" % (number, text, ("<br>" + esc("; ".join(extra))) if extra else "", sites, esc(note["where"]), note["state"], esc(note["evidence"])))
    out += ["", notes.get("foot", "")]
    with open(out_path, "w", encoding="utf-8") as fh: fh.write("\n".join(out) + "\n")
    return len(rows)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=".")
    ap.add_argument("--json"); ap.add_argument("--md"); ap.add_argument("--records")
    ap.add_argument("--notes"); ap.add_argument("--list"); ap.add_argument("--commit", default="")
    a = ap.parse_args()
    entries, occ, plain = scan(a.root, [MARK] + OTHER_MARKS)
    print(counts(entries, occ, plain))
    print("\nrows with a slot not assembled: %d; rows with a note: %d" % (sum(1 for e in entries if e["not_assembled"]), sum(1 for e in entries if e["notes"])))
    if a.json:
        with open(a.json, "w", encoding="utf-8") as fh: json.dump({"entries": entries, "occurrences": occ, "plain": plain}, fh, indent=1, ensure_ascii=False)
    if a.md:
        with open(a.md, "w", encoding="utf-8") as fh: fh.write(md_rows(entries))
    if a.records:
        with open(a.records, "w", encoding="utf-8") as fh: json.dump(records(a.root, entries), fh, indent=1, ensure_ascii=False)
    if a.notes and a.list:
        print("LIST rows written: %d" % write_list(entries, a.notes, a.list, a.commit))

if __name__ == "__main__":
    main()
````

## The list

FILE: LIST.md
````markdown
# LIST.md — every string in product code that still carries a placeholder mark (a draft and a lead)

Commit: efa079a6a9a5566a1b7321b197acbb871fe9bf23 (head of main). Made by `scripts/marked_strings.py` from the code: 184 places in the code, 179 rows after joining places in one file that hold the same text. The string, its slots and its path are the script's; the other two columns were read by a person from the code and the records, and every path:line is at that commit. Nothing was run.

How to read a row. The string is shown whole with an example in each slot; "slots:" names each slot and its value (a constant of the code, a branch written in the code, or an example chosen for this list). State **(a)**: no record found that the human accepted or reworded it. **(b)**: accepted or reworded, with the record. **(c)**: cannot be reached in the application as built. "Split of 2026-11-21" is the table the human accepted at block (v): set A was to be sighted, set B ships marked (state/consults/2026-11-21-operator-sitting-queue-sitting-script-2026-11-24-split-worker-report.md).

Notes the State column cites. **[N]** None found. Looked at: the seven filed sitting answers and every file under state/directives and governance/forms that quotes its words. **[ADV]** The advisor's words under the delegation, marked until the human sights them (the ruling or the string number follows); no sitting answer found. **[AB11]** Not sure between (a) and (b), so (a). Row AB11 asks for the wording to approve or replace and lists this string (frontends/shell/MANUAL-WALKTHROUGH.md:2001). The human answered 'ab10 ab11: allright' (block (vi)) and 'ab11 as expected' (sitting of 2026-12-16). ADV-2026-12-16-55 item 4 rules AB11's strings kept, as the advisor's ruling and not the human's word. No piece is named. **[W11]** 'W11: Keep the other strings and Console rows' (the human's answers, block (vi); row W11 lists it, frontends/shell/MANUAL-WALKTHROUGH.md:1886). No piece that takes the mark off is named (looked: ADV-2026-12-07-05 item 2, ADV-2026-12-07-06 item 14, PLAN.yaml). Not compared with the build the human sat. **[KEEP]** 'Keep the EWKB flags, unexpected WKB type, trailing bytes, minimum two positions, zero parts, and wrong part type messages' (the human's answers, block (vi), P7(c)/T6(d)). Piece: strings group G-VI, named in ADV-2026-12-07-05 item 2; no node in PLAN.yaml and no form found. **[SAME]** Same words as a kept row, but this site (the polygon reader) is not among the point and line refusals that rows P7(c) and T6(d) asked the human to read; so (a). **Split: n, A or B** is the row and set in the split of 2026-11-21; **Split: none** means the string was added after it.


## 1. Opening a file

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 1 | `[P6 placeholder] Open while an export runs`<br>at frontends/shell/src/feature/OpenDuringExportAsk.tsx:39 | The accessible name (aria-label) of the group that asks Keep exporting / Cancel the export and go on. OpenDuringExportAsk, mounted in the Layers region (slot region.layers, App.tsx:2463) while App's `asking` holds: an open was asked for while an export ran (App.tsx:2474). Not drawn as text; a screen reader speaks it. | **(a)** Not sure, so (a). The ask's sentence took the words the human approved (N2, PR 443); row W11 lists 'the ask' and the human kept 'the other strings' (block (vi)), but no record names this label. Split: 84, A. |

## 2. The map and its status line

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 2 | `[P6 placeholder] source watch: watching`<br>slots: facts.coverage.state = watching<br>at frontends/shell/src/layout/statusItems.ts:32 | Status bar, the watcher item (WatcherStatusItem, layout/regionParts.tsx:218-224; placed at App.tsx:2693). Shown while a dataset is on the map and its session has not ended, when coverage is not checks-only (watcherStatusText, statusItems.ts:27-35). | **(a)** Seen, not accepted: the human copied '[P6 placeholder] source watch: watching' into their answers at L5 (block (iii)) and T6(c) (2026-12-16) with no word on its wording. Split: 99, A. |
| 3 | `[P6 placeholder] source watch: checks-only — [P6 placeholder] could not open the parent directory to watch it: Access is denied. (os error 5)`<br>slots: facts.coverage.reason ?? "(no reason on the payload)" = [P6 placeholder] could not open the parent directory to watch it: Access is denied. (os error 5)<br>at frontends/shell/src/layout/statusItems.ts:31 | Same item, when the open's coverage state is checks-only; the reason is the engine's or kernel's text (group 9b), which carries a second mark. | **(a)** [N] Split: 98, A. |
| 4 | `[P6 placeholder] source watch: watching · [P6 placeholder] structural checks: degraded — unestablished: volume serial`<br>slots: coverage = [P6 placeholder] source watch: watching; facts.checks.components.join(", ") = volume serial<br>at frontends/shell/src/layout/statusItems.ts:34 | Same item, when the open's structural checks are degraded: the coverage text, then this part (statusItems.ts:33-34). Two marks in one line. | **(a)** [N] Split: 100, A. |
| 5 | `engine.source_coverage_lost: [P6 placeholder] the advisory source watcher ended this dataset's session (coverage-lost)`<br>slots: code = engine.source_coverage_lost; reason = coverage-lost; reason is observed-change or coverage-lost; the code is engine.source_changed for observed-change<br>at frontends/shell/src/App.tsx:779 | The owner's detail when the kernel's dataset_session_ended event ends the session: buildSessionEndedOwnerDetail (App.tsx:777-780), passed to endSession (App.tsx:807-812, 1608-1615), which raises the session-ended condition with a refusal block. Suspected: the text after the code becomes the block's message (the split of the code was not read). | **(a)** [N] Split: 41, A. |
| 6 | `[P6 placeholder] The advisory watch on this source lost coverage of it while it was open -- this is not a statement that the file changed, only that this session can no longer tell. Reopen the dataset to continue.`<br>at frontends/shell/src/admission/formatRefusal.ts:90 | The guidance line under a refusal with code engine.source_coverage_lost (refusalGuidance, formatRefusal.ts:83-93; RefusalBlock.tsx:36, 52). Withheld at an open (RefusalBlock.tsx:35, 61); shown in the session-ended block and the other refusal surfaces. | **(a)** [N] Split: 51, A. |
| 7 | `[P6 placeholder] batch schema names geometry encoding "geoarrow.multipolygon"; this open's encoding is "geoarrow.polygon", and the shell reads geoarrow.polygon, geoarrow.multipolygon, geoarrow.point, geoarrow.linestring and geoarrow.multilinestring -- refusing rather than walking the batch at a guessed nesting depth`<br>slots: JSON.stringify(batchEncoding) = "geoarrow.multipolygon"; JSON.stringify(expectedEncoding) = "geoarrow.polygon"; ENCODING_POLYGON = geoarrow.polygon; ENCODING_MULTIPOLYGON = geoarrow.multipolygon; ENCODING_POINT = geoarrow.point; ENCODING_LINESTRING = geoarrow.linestring; ENCODING_MULTILINESTRING = geoarrow.multilinestring<br>at frontends/shell/src/canvas/decodeBatch.ts:64 | UnexpectedEncodingError, thrown by decodeBatch when a batch's schema names a geometry encoding other than the open's (decodeBatch.ts:222; called at canvas/WorkingCanvas.tsx:1500, 1751). The surface that shows the message was not found in this reading. | **(b)** Reworded by the human: 'This batch reports geometry encoding {x}; the file was opened with encoding {y}. The map did not draw the batch because it could not safely interpret its geometry.' with the supported encodings kept in the technical detail (block (vi), P7(c)/T6(d)). Piece: strings group G-VI (ADV-2026-12-07-05 item 2); no node in PLAN.yaml and no form found. Split: 55, A. |
| 8 | `[P6 placeholder] batch has 16777300 pick ordinals (polygon parts, line parts or points), above the declared 24-bit picking ceiling of 16777215 (ADR-010 rule 6) -- refused, not rendered`<br>slots: pickOrdinalCount = 16777300; DECKGL_PICK_INDEX_CEILING = 16777215<br>at frontends/shell/src/canvas/limits.ts:104 | PickCeilingExceeded, thrown when one batch holds more pick ordinals than the ceiling (limits.ts:115); WorkingCanvas passes the message to onCanvasRefusal and the session log (WorkingCanvas.tsx:1542-1547); App keeps it and cancels the stream (handleCanvasCeilingRefusal, App.tsx:680-692). Suspected: it is then drawn as the condition canvas.pick_ceiling (CEILING_CODE, App.tsx:695); the raise itself was not read. | **(b)** Reworded by the human: 'This batch contains {n} points and geometry parts in total. The map can identify at most 16,777,215 per batch, so this batch was not drawn.' (block (vi), P7(c)/T6(d); the cell's last sentence is taken as the reason, ADV-2026-12-07-06 item 14). Piece: G-VI, as above; not built. Split: 58, A. |

## 3. The layer: its Source summary, Colour by and the legend (Inspector, Layer and Style tabs)

Short forms used in this group: **[Source]** Inspector, Layer tab, Source section: DescribeSummary (slot section.source, App.tsx:2483), shown for the dataset on the map. **[Style]** Inspector, Style tab: the Colour by block of StylePanel (style/StylePanel.tsx:315-342; placed at App.tsx:2717). **[line]** The one status line of the block (StylePanel.tsx:338-340). **[Legend]** The legend under the Colour by line (style/Legend.tsx:17-30; StylePanel.tsx:341), shown while a style colours by category.

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 9 | `[P6 placeholder] Geometry (encoding chosen by the engine)`<br>at frontends/shell/src/admission/DescribeSummary.tsx:37 | [Source] A row label, always shown. | **(a)** [N] Split: 43, A. |
| 10 | `[P6 placeholder] Geometry types declared by the file`<br>at frontends/shell/src/admission/DescribeSummary.tsx:42 | [Source] A row label, always shown. | **(a)** [N] Split: 44, A. |
| 11 | `[P6 placeholder] the file declares no geometry_types key`<br>at frontends/shell/src/admission/describeSummaryText.ts:119 | [Source] The value beside 'Geometry types declared by the file' when the file has no geometry_types key (declaredTypesLine, describeSummaryText.ts:118-120). | **(a)** [N] Split: 49, A. |
| 12 | `[P6 placeholder] the file declares an empty geometry_types list`<br>at frontends/shell/src/admission/describeSummaryText.ts:122 | [Source] The same value when the key holds an empty list (describeSummaryText.ts:121-123). | **(a)** [N] Split: 50, A. |
| 13 | `[P6 placeholder] Source watch`<br>at frontends/shell/src/admission/DescribeSummary.tsx:103 | [Source] A row label, shown only when the coverage state is checks-only (DescribeSummary.tsx:99-105). | **(a)** [N] Split: 45, A. |
| 14 | `[P6 placeholder] checks-only — [P6 placeholder] could not open the parent directory to watch it: Access is denied. (os error 5)`<br>slots: coverage.reason ?? "(no reason on the payload)" = [P6 placeholder] could not open the parent directory to watch it: Access is denied. (os error 5)<br>at frontends/shell/src/admission/describeSummaryText.ts:92 | [Source] The value beside 'Source watch' (checksOnlyStatusLine); the reason is the engine's or kernel's marked text (group 9b), so the line carries two marks. | **(a)** [N] Split: 47, A. |
| 15 | `[P6 placeholder] Structural checks`<br>at frontends/shell/src/admission/DescribeSummary.tsx:110 | [Source] A row label, shown only when the structural checks are degraded (DescribeSummary.tsx:108-112). | **(a)** [N] Split: 46, A. |
| 16 | `[P6 placeholder] degraded — unestablished: volume serial`<br>slots: checks.components.join(", ") = volume serial<br>at frontends/shell/src/admission/describeSummaryText.ts:105 | [Source] The value beside 'Structural checks' (degradedChecksLine). | **(a)** [N] Split: 48, A. |
| 17 | `[P6 placeholder] Colour by`<br>at frontends/shell/src/style/StylePanel.tsx:316 | [Style] The label of the column picker, always shown. | **(a)** [N] Split: 119, A. |
| 18 | `[P6 placeholder] Choose a column`<br>at frontends/shell/src/style/StylePanel.tsx:319 | [Style] The picker's first, empty option. | **(a)** [N] Split: 120, A. |
| 19 | `[P6 placeholder] Apply`<br>at frontends/shell/src/style/StylePanel.tsx:327 | [Style] The button that applies; disabled with no column chosen, while an export holds it, or while reading. | **(a)** [N] Split: 121, A. |
| 20 | `[P6 placeholder] Cancel`<br>at frontends/shell/src/style/StylePanel.tsx:331 | [Style] A button shown only while the values are being read (`waiting`, StylePanel.tsx:330-334). | **(a)** [N] Split: 122, A. |
| 21 | `[P6 placeholder] One colour`<br>at frontends/shell/src/style/StylePanel.tsx:335 | [Style] The button that ends Colour by; disabled while no Colour by is applied. | **(a)** [N] Split: 123, A. |
| 22 | `[P6 placeholder] Colour by is not available while an export is in progress.`<br>at frontends/shell/src/style/StylePanel.tsx:53 | [Style] [line] While an export is in progress (`exportHeld`). | **(a)** [N] Split: 110, A. |
| 23 | `[P6 placeholder] No column of this file can colour the map.`<br>at frontends/shell/src/style/StylePanel.tsx:54 | [Style] [line] When the file has no column that can colour (`candidates.length === 0`). | **(a)** [N] Split: 111, A. |
| 24 | `[P6 placeholder] Reading the first features to find the values.`<br>at frontends/shell/src/style/StylePanel.tsx:52 | [Style] [line] After Apply, while the first features are read (StylePanel.tsx:201). | **(a)** [N] Split: 109, A. |
| 25 | `[P6 placeholder] Coloured by land_use: 9 distinct values found among the first 1000 features read, 0 of them drawn as Other. A value not among those features also draws as Other.`<br>slots: column = land_use; found = 9; outcome.snapshot.count = 1000; other = 0<br>at frontends/shell/src/style/StylePanel.tsx:213 | [Style] [line] After an Apply that changed the style (StylePanel.tsx:208-213). | **(a)** [N] Split: 118, A. |
| 26 | `[P6 placeholder] Cancelled. Nothing was applied.`<br>at frontends/shell/src/style/StylePanel.tsx:56, frontends/shell/src/style/StylePanel.tsx:57 | [Style] [line] After Cancel, or when the read was cancelled (LINE_NOT_APPLIED.cancelled and .abandoned, StylePanel.tsx:206, 221). | **(a)** [N] Split: 112, 113, A. |
| 27 | `[P6 placeholder] The values could not be read, so nothing was applied.`<br>at frontends/shell/src/style/StylePanel.tsx:58 | [Style] [line] When the read was refused (StylePanel.tsx:206). | **(a)** [N] Split: 114, A. |
| 28 | `[P6 placeholder] The dataset's session ended, so nothing was applied.`<br>at frontends/shell/src/style/StylePanel.tsx:59 | [Style] [line] When the dataset's session ended during the read. | **(a)** [N] Split: 115, A. |
| 29 | `[P6 placeholder] The filter changed while the values were read, so nothing was applied.`<br>at frontends/shell/src/style/StylePanel.tsx:60 | [Style] [line] When the filter changed during the read (StylePanel.tsx:207). | **(a)** [N] Split: 116, A. |
| 30 | `[P6 placeholder] The column holds no value among the features read, so nothing was applied.`<br>at frontends/shell/src/style/StylePanel.tsx:61 | [Style] [line] When the column holds no value among the features read (StylePanel.tsx:209). | **(a)** [N] Split: 117, A. |
| 31 | `[P6 placeholder] Legend for land_use`<br>slots: parsed.matchColumn = land_use<br>at frontends/shell/src/style/Legend.tsx:21 | [Legend] The list's accessible name (aria-label), not drawn as text. | **(a)** [N] Split: 108, A. |
| 32 | `[P6 placeholder] No value`<br>at frontends/shell/src/style/Legend.tsx:8 | [Legend] The entry for features with no value (Legend.tsx:23). | **(a)** [N] Split: 105, A. |
| 33 | `[P6 placeholder] Other`<br>at frontends/shell/src/style/Legend.tsx:9 | [Legend] The entry for values past the listed cases. | **(a)** [N] Split: 106, A. |
| 34 | `[P6 placeholder] (empty text)`<br>at frontends/shell/src/style/Legend.tsx:10 | [Legend] The label of a case whose value is the empty text. | **(a)** [N] Split: 107, A. |

## 4. Filter and command bar

Short forms used in this group: **[Bar]** Top bar, the command bar (command/CommandBar.tsx; mounted at layout/StudioLayout.tsx:358). **[Cards]** Inspector, Layer tab, Filter section (slot section.filter, App.tsx:2490): the clause cards (filter/ClauseCards.tsx:65-95). **[lead]** The lead line above the kernel's refusal after a card or bar change that was not applied (clauseResultLine, ClauseCards.tsx:32-45).

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 35 | `[P6 placeholder] Command bar`<br>at frontends/shell/src/command/CommandBar.tsx:205 | [Bar] The input's accessible name (aria-label), not drawn as text. | **(a)** [AB11] Split: 69, A. |
| 36 | `[P6 placeholder] Type / for commands or ? for help`<br>at frontends/shell/src/command/CommandBar.tsx:206 | [Bar] The grey text in the empty input. | **(a)** [AB11] Split: 70, A. |
| 37 | `[P6 placeholder] Type a command, or ? for the list.`<br>at frontends/shell/src/command/CommandBar.tsx:35 | [Bar] The one-line note under the bar after Enter on an empty bar (noteFor, CommandBar.tsx:46-47). | **(a)** [AB11] Split: 62, A. |
| 38 | `[P6 placeholder] Choose a command with the arrow keys, then press Enter.`<br>at frontends/shell/src/command/CommandBar.tsx:36 | [Bar] The note after Enter while several commands match (CommandBar.tsx:54). | **(a)** [AB11] Split: 63, A. |
| 39 | `[P6 placeholder] Nothing matches that.`<br>at frontends/shell/src/command/CommandBar.tsx:38 | [Bar] The note after Enter when no command matches (CommandBar.tsx:54). | **(a)** [AB11] Split: 65, A. |
| 40 | `[P6 placeholder] not available`<br>at frontends/shell/src/command/CommandBar.tsx:32 | [Bar] In the open list, beside a command that cannot run now (CommandBar.tsx:265). | **(a)** [AB11] Split: 59, A. |
| 41 | `[P6 placeholder] That command is not available right now.`<br>at frontends/shell/src/command/CommandBar.tsx:33 | [Bar] The note after choosing a command that cannot run now (CommandBar.tsx:151, 163). | **(a)** [AB11] Split: 60, A. |
| 42 | `[P6 placeholder] A file is already being opened.`<br>at frontends/shell/src/command/CommandBar.tsx:34 | [Bar] The note when the command's run answers busy (CommandBar.tsx:155). | **(a)** [AB11] Split: 61, A. |
| 43 | `[P6 placeholder] Type a condition after /filter.`<br>at frontends/shell/src/command/CommandBar.tsx:39 | [Bar] The note after /filter with no condition (CommandBar.tsx:49, 152). | **(a)** [AB11] Split: 66, A. |
| 44 | `[P6 placeholder] Press Tab to put the field name in, then Enter to add the filter.`<br>at frontends/shell/src/command/CommandBar.tsx:40 | [Bar] The note after Enter while the field list is open after an @ (CommandBar.tsx:185). | **(a)** [AB11] Split: 67, A. |
| 45 | `[P6 placeholder] 12 more. Type more letters to narrow the list.`<br>slots: hidden = 12<br>at frontends/shell/src/command/CommandBar.tsx:41 | [Bar] The last line of the field list when it holds more fields than it shows (CommandBar.tsx:268-271). | **(a)** [AB11] Split: 68, A. |
| 46 | `[P6 placeholder] Colour by`<br>at frontends/shell/src/layout/actionRegistry.ts:87 | [Bar] The label beside /colour in the command list (CommandBar.tsx:263). | **(a)** None found. Row AB11's list of command labels does not name it (MANUAL-WALKTHROUGH.md:2001). Split: 95, A. |
| 47 | `[P6 placeholder] Table`<br>at frontends/shell/src/layout/actionRegistry.ts:88 | [Bar] The label beside /table in the command list (CommandBar.tsx:263). | **(a)** None found. Row AB11's list of command labels does not name it (MANUAL-WALKTHROUGH.md:2001). Split: 96, A. |
| 48 | `[P6 placeholder] Cards that are on are combined with AND. The filter keeps only features that meet every card that is on.`<br>at frontends/shell/src/filter/ClauseCards.tsx:18 | [Cards] The sentence above the cards, shown while a card exists (ClauseCards.tsx:67). | **(a)** [AB11] Split: 86, A. |
| 49 | `[P6 placeholder] On`<br>at frontends/shell/src/filter/ClauseCards.tsx:19 | [Cards] The switch on each card; also the start of its accessible name, '[P6 placeholder] On: <the card's text>' (ClauseCards.tsx:80, 83). | **(a)** [AB11] Split: 87, A. |
| 50 | `[P6 placeholder] Remove`<br>at frontends/shell/src/filter/ClauseCards.tsx:20 | [Cards] The button on each card; also the start of its accessible name (ClauseCards.tsx:89, 92). | **(a)** [AB11] Split: 88, A. |
| 51 | `[P6 placeholder] Expression, used on its own`<br>at frontends/shell/src/filter/ClauseCards.tsx:21 | [Cards] The mark on a card whose text is not one of the simple forms (ClauseCards.tsx:73). | **(a)** [AB11] Split: 89, A. |
| 52 | `[P6 placeholder] Not applied. Your filter cards are unchanged.`<br>at frontends/shell/src/filter/ClauseCards.tsx:22 | [Cards] [lead] The kernel refused the change. | **(a)** [AB11] Split: 90, A. |
| 53 | `[P6 placeholder] Not applied. Try again.`<br>at frontends/shell/src/filter/ClauseCards.tsx:23 | [Cards] [lead] The change was not applied for another cause ('not-applied'). | **(a)** [AB11] Split: 91, A. |
| 54 | `[P6 placeholder] A filter change is still being applied.`<br>at frontends/shell/src/filter/ClauseCards.tsx:24 | [Cards] [lead] A change is still pending; the command bar shows the same line for /filter (CommandBar.tsx:164). | **(a)** [AB11] Split: 92, A. |
| 55 | `[P6 placeholder] Not applied: this condition is not one of the simple forms, so it can only be used on its own. Turn off the other cards first.`<br>at frontends/shell/src/filter/ClauseCards.tsx:25 | [Cards] [lead] The shell refused a new expression while simple cards are on (ClauseCards.tsx:39). | **(a)** [AB11] Split: 93, A. |
| 56 | `[P6 placeholder] Not applied: the card zone = 'residential' can only be used on its own. Turn it off first.`<br>slots: text = zone = 'residential'<br>at frontends/shell/src/filter/ClauseCards.tsx:26 | [Cards] [lead] The shell refused a new condition while an expression card is on; the card is named (ClauseCards.tsx:39). | **(a)** [AB11] Split: 94, A. |

## 5. Inspector and table

Short forms used in this group: **[Table]** Activity region, Table tab (table/TableTab.tsx:99-147; placed at App.tsx:2795). **[result]** The line under the picker (tableLine, table/tableSource.ts:60-78; TableTab.tsx:96-97, 140-143), Filtered scope.

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 57 | `[P6 placeholder] Last click: id 42.`<br>slots: idLine(click.pick) = id 42<br>at frontends/shell/src/feature/FeatureTab.tsx:98 | Inspector, Feature tab: the line after a click on a feature, when no other feature is pinned (lastClickLine, feature/FeatureTab.tsx:92-100, shown at :171). | **(a)** Looked at and not accepted: 'Keep 168 and 169 in Set B until the wording distinguishes the clicked feature's coordinates from the pointer position' (the human's answers, block (v)). They wait for words (ADV-2026-12-06-06 item 5). Split: 168, B. |
| 58 | `[P6 placeholder] Last click: id 42. The pinned feature, id 7, stays inspected.`<br>slots: idLine(click.pick) = id 42; click.keptPinned.id.toString() = 7<br>at frontends/shell/src/feature/FeatureTab.tsx:99 | The same line when a pinned feature stays inspected (FeatureTab.tsx:99). | **(a)** As the row above. Split: 169, B. |
| 59 | `[P6 placeholder] Table`<br>at frontends/shell/src/layout/contributions.ts:45 | Activity region: the Table tab's label (ACTIVITY_TABS, layout/contributions.ts:45; drawn by the tab list at layout/StudioLayout.tsx:450-456). | **(a)** [N] Split: 97, A. |
| 60 | `[P6 placeholder] Scope`<br>at frontends/shell/src/table/TableTab.tsx:103 | [Table] The label of the scope picker, always shown. | **(a)** [N] Split: 126, A. |
| 61 | `[P6 placeholder] features`<br>at frontends/shell/src/table/TableTab.tsx:146 | [Table] The grid's accessible name (aria-label, table/TableGrid.tsx:91), not drawn as text. | **(a)** [N] Split: 130, A. |
| 62 | `[P6 placeholder] The table is not loading while an export runs.`<br>at frontends/shell/src/table/TableTab.tsx:121 | [Table] A note under the picker while the scope is Filtered and an export holds the table (TableTab.tsx:120-124). | **(a)** [N] Split: 127, A. |
| 63 | `[P6 placeholder] Loading features: 250 so far.`<br>slots: snapshot.count = 250<br>at frontends/shell/src/table/TableTab.tsx:127 | [Table] The loading line while the Filtered scope loads (TableTab.tsx:125-127). | **(a)** [N] Split: 128, A. |
| 64 | `[P6 placeholder] Cancel`<br>at frontends/shell/src/table/TableTab.tsx:135 | [Table] The button beside the loading line. | **(a)** [N] Split: 129, A. |
| 65 | `[P6 placeholder] Showing all 250 features that pass the filter.`<br>slots: n = 250; filtered ? " that pass the filter" : "" =  that pass the filter; when not (filtered): ""<br>at frontends/shell/src/table/tableSource.ts:66 | [Table] [result] The result completed below the row limit. | **(a)** [N] Split: 134, A. |
| 66 | `[P6 placeholder] Showing the first 250 features returned, in no declared order; more may pass the filter.`<br>slots: n = 250; filtered ? "more may pass the filter" : "the file may hold more" = more may pass the filter; when not (filtered): "the file may hold more"<br>at frontends/shell/src/table/tableSource.ts:67 | [Table] [result] The result completed at the row limit. | **(a)** [N] Split: 135, A. |
| 67 | `[P6 placeholder] The table stopped adding features: the next ones returned would have taken its attribute data past 64 MiB. Showing the first 250 features returned, in no declared order; more may pass the filter.`<br>slots: n = 250<br>at frontends/shell/src/table/tableSource.ts:69 | [Table] [result] The table stopped at its attribute-data ceiling. | **(a)** [N] Split: 136, A. |
| 68 | `[P6 placeholder] Cancelled. Showing the first 250 features returned before it stopped, in no declared order; more may pass the filter.`<br>slots: n = 250; filtered ? "more may pass the filter" : "the file may hold more" = more may pass the filter; when not (filtered): "the file may hold more"<br>at frontends/shell/src/table/tableSource.ts:71 | [Table] [result] The load was cancelled. | **(a)** [N] Split: 137, A. |
| 69 | `[P6 placeholder] The table could not be loaded.`<br>at frontends/shell/src/table/tableSource.ts:73 | [Table] [result] The load was refused; the refusal block follows (TableTab.tsx:145). | **(a)** [N] Split: 138, A. |
| 70 | `[P6 placeholder] The dataset's session ended, so the table was cleared; open the file again to load it.`<br>at frontends/shell/src/table/tableSource.ts:75 | [Table] [result] The dataset's session ended. | **(a)** [N] Split: 139, A. |
| 71 | `[P6 placeholder] Showing 3 of 5 selected features that pass the filter; 1 do not pass it; 1 could not be checked against it.`<br>slots: second.listed.length = 3; selected = 5; rest.length > 0 ? `; ${rest.join("; ")}` : "" = ; 1 do not pass it; 1 could not be checked against it; the last slot is empty when every selected feature passes; its parts are the literals of tableScope.ts:62 (example composed by hand)<br>at frontends/shell/src/table/tableScope.ts:63 | [Table] The line under the picker for the scope Selected (selectionLine, table/tableScope.ts:60-64). | **(a)** [N] Split: 132, A. |
| 72 | `[P6 placeholder] Showing all 5 selected features, ignoring the filter.`<br>slots: selected = 5<br>at frontends/shell/src/table/tableScope.ts:61 | [Table] The same line for the scope Selected, ignoring filter. | **(a)** [N] Split: 131, A. |
| 73 | `[P6 placeholder] not held`<br>at frontends/shell/src/table/TableTab.tsx:26 | [Table] A cell of a selected feature whose attribute values the map does not hold (capturedText, TableTab.tsx:50-52), in the two Selected scopes. | **(a)** [N] Split: 124, A. |
| 74 | `[P6 placeholder] cut`<br>at frontends/shell/src/table/TableTab.tsx:27 | [Table] A cell of a selected feature whose row was cut and lacks that column (TableTab.tsx:53-56). | **(a)** [N] Split: 125, A. |
| 75 | `[P6 placeholder] the table holds no rows`<br>at frontends/shell/src/table/tableSource.ts:52 | The message of an Error thrown by EMPTY_TABLE.rowAt (table/tableSource.ts:52). | **(c)** Not reachable, by reading: rowAt is called at two places, each only for an index below the snapshot's count (table/TableTab.tsx:88 through the grid's rowCount at :146; style/categoryCases.ts:98-99), and EMPTY_TABLE's count is 0. It is an exception's message, not a drawn text. Split: 133, A. |

## 6. Export and its approval

Short forms used in this group: **[Export]** Inspector, Layer tab, Export section (slot section.export, App.tsx:2761; publish/PublishPanel.tsx:610-758).

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 76 | `[P6 placeholder] Writes a folder containing an interactive map of this layer.`<br>at frontends/shell/src/publish/PublishPanel.tsx:613 | [Export] The first line of the section, always shown. | **(a)** [N] Split: 103, A. |
| 77 | `[P6 placeholder] The selection is not used. The export covers the row scope chosen above.`<br>at frontends/shell/src/publish/PublishPanel.tsx:47 | [Export] A sentence under the row-scope choice, always shown (PublishPanel.tsx:645). | **(b)** [W11] as 'the Export section's sentence' Split: 101, A. |
| 78 | `[P6 placeholder] row scope: the map's extent when this export's summary was taken (xmin 2683000.5, ymin 1248000.25, xmax 2684000.5, ymax 1249000.25) — not the whole file`<br>slots: bbox.xmin = 2683000.5; bbox.ymin = 1248000.25; bbox.xmax = 2684000.5; bbox.ymax = 1249000.25<br>at frontends/shell/src-tauri/src/publish.rs:137 | [Export] The summary's row-scope line when the scope is Current view (host: row_scope_sentence, src-tauri/src/publish.rs:131-140, sent in the summary at :320; page: PublishPanel.tsx:649). | **(a)** [ADV] (ADV-2026-12-07-13, S-24; publish.rs:129). Split: none. |
| 79 | `[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too`<br>at frontends/shell/src-tauri/src/publish.rs:66 | [Export] In the summary, when Whole dataset is chosen and a filter is on (host: publish.rs:124; page: PublishPanel.tsx:650). | **(a)** [ADV] (ADV-2026-12-11-10 item 2, S-26). Split: none. |
| 80 | `[P6 placeholder] This will create a folder named in the Save picker, containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest.`<br>at frontends/shell/src-tauri/src/publish.rs:198 | [Export] In the summary, always (host: OUTCOME_SUMMARY, publish.rs:340; page: PublishPanel.tsx:652). | **(a)** [ADV] (ADV-2026-12-06-43 item 4, S-11; publish.rs:193). Split: none. |
| 81 | `[P6 placeholder] This writes a new folder. The app cannot undo that. You can delete the folder yourself, but that does not take back copies made of it. Nothing that exists is replaced, and nothing is sent anywhere.`<br>at frontends/shell/src-tauri/src/publish.rs:189 | [Export] In the summary, always (host: PLAIN_CLASS_WORDS, publish.rs:342; page: PublishPanel.tsx:653). | **(a)** [ADV] (ADV-2026-12-06-43 item 4, S-1; publish.rs:185). Split: none. |
| 82 | `[P6 placeholder] Details`<br>at frontends/shell/src/publish/PublishPanel.tsx:76 | [Export] The summary's folded part, before the export and after a success (PublishPanel.tsx:655, 731). | **(a)** [ADV] (S-2, publish/PublishPanel.tsx:75). Split: none. |
| 83 | `[P6 placeholder] Exporting…`<br>at frontends/shell/src/publish/PublishPanel.tsx:77 | [Export] The Export button's text while the export writes (PublishPanel.tsx:668). | **(a)** [ADV] (S-9, PublishPanel.tsx:75). Split: none. |
| 84 | `[P6 placeholder] Cancel export`<br>at frontends/shell/src/publish/PublishPanel.tsx:78 | [Export] The cancel button while an export runs and may be cancelled (PublishPanel.tsx:681-688). | **(a)** [ADV] (S-12, PublishPanel.tsx:75). Split: none. |
| 85 | `[P6 placeholder] The export was not run, because the view and the filter changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again.`<br>slots: what = the view and the filter<br>at frontends/shell/src/publish/PublishPanel.tsx:60 | [Export] A refusal block when the view, the dataset or the filter changed between the summary and the click (scopeChangedMessage, PublishPanel.tsx:445-447, shown at :660). | **(a)** Not sure, so (a). Row W11 lists 'its refusal when the scope changed' and the human kept 'the other strings' (block (vi), 2026-12-06), but the words now in the code are S-22's, ruled the day after (ADV-2026-12-07-13); whether they are the words the human read was not checked. Split: none. |
| 86 | `[P6 placeholder] A file or folder with that name already exists. Nothing was written and nothing was replaced. To export, choose Export interactive map… again and pick a new name.`<br>at frontends/shell/src/publish/PublishPanel.tsx:65 | [Export] A notice when the host answers name-taken (PublishPanel.tsx:700). | **(a)** [ADV] (S-6, PublishPanel.tsx:63). Split: none. |
| 87 | `[P6 placeholder] Not exported: what would be exported changed after it was shown. No folder was written. Check the summary above, then choose Export interactive map… again.`<br>at frontends/shell/src/publish/PublishPanel.tsx:68 | [Export] A notice when the host answers summary-changed (PublishPanel.tsx:701). | **(a)** [ADV] (S-8, PublishPanel.tsx:66). Split: none. |
| 88 | `[P6 placeholder] An export of this dataset is already running, so nothing was started. Wait for it to finish, or cancel it, then choose Export interactive map… again.`<br>at frontends/shell/src/publish/PublishPanel.tsx:71 | [Export] A notice when the host answers export-running (PublishPanel.tsx:702). | **(a)** [ADV] (ADV-2026-12-07-13, S-18). Split: none. |
| 89 | `[P6 placeholder] Not exported: the folder's name begins or ends with a space, and an export to such a name cannot be approved. No folder was written. Choose Export interactive map… again and pick a name without one.`<br>at frontends/shell/src/publish/PublishPanel.tsx:74 | [Export] A notice when the host answers name-refused (PublishPanel.tsx:703). | **(a)** [ADV] (ADV-2026-12-07-13, S-23). Split: none. |
| 90 | `[P6 placeholder] Folder`<br>at frontends/shell/src/publish/PublishPanel.tsx:79 | [Export] After a success, a label in Details (PublishPanel.tsx:739, 751). | **(a)** [ADV] (S-12, PublishPanel.tsx:75). Split: none. |
| 91 | `[P6 placeholder] Audit record`<br>at frontends/shell/src/publish/PublishPanel.tsx:80 | [Export] After an audited success, a label in Details (PublishPanel.tsx:741). | **(a)** [ADV] (S-12, PublishPanel.tsx:75). Split: none. |

## 7. Save and reopen: the recovery offer

Short forms used in this group: **[Offer]** Layers region (slot region.layers, App.tsx:2463), the recovery offer (project/RecoveryOffer.tsx:217-246; mounted at App.tsx:2472-2473), shown while the kernel lists a recoverable record. **[guidance]** The guidance line under the refusal of Recover or Discard (refusalGuidance, admission/formatRefusal.ts:171-177; RefusalBlock.tsx:52).

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 92 | `[P6 placeholder] Unsaved changes from a session that did not close normally`<br>at frontends/shell/src/project/RecoveryOffer.tsx:33 | [Offer] The heading of the list at the app's start (not for a project's own offer, RecoveryOffer.tsx:223). | **(a)** [ADV] (ADV-2026-11-23-39, R-S1). Split: none. |
| 93 | `[P6 placeholder] parcels.parquet, last change 17 Dec 2026, 14:05`<br>slots: file = parcels.parquet; time = 17 Dec 2026, 14:05<br>at frontends/shell/src/project/RecoveryOffer.tsx:35 | [Offer] An entry that can be recovered (entryOf, RecoveryOffer.tsx:123). | **(a)** [ADV] (ADV-2026-11-23-39, R-S2). Split: none. |
| 94 | `[P6 placeholder] This project has changes that were not saved before an earlier session of the app ended, last at 17 Dec 2026, 14:05.`<br>slots: time = 17 Dec 2026, 14:05<br>at frontends/shell/src/project/RecoveryOffer.tsx:46 | [Offer] The entry of a project's own offer, after the project is opened (RecoveryOffer.tsx:123). | **(a)** [ADV] (ADV-2026-11-23-39, R-S6). Split: none. |
| 95 | `[P6 placeholder] parcels.parquet cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer.`<br>slots: file = parcels.parquet<br>at frontends/shell/src/project/RecoveryOffer.tsx:44 | [Offer] An entry whose data file is not found (RecoveryOffer.tsx:122). | **(a)** [ADV] (ADV-2026-11-23-39, R-S5). Split: none. |
| 96 | `[P6 placeholder] These unsaved changes cannot be read. Discard removes them from this computer.`<br>at frontends/shell/src/project/RecoveryOffer.tsx:50 | [Offer] An entry the kernel cannot read (RecoveryOffer.tsx:121). | **(a)** [ADV] (ADV-2026-11-23-39, R-S11). Split: none. |
| 97 | `[P6 placeholder] These unsaved changes were made by a later version of the app, which this version cannot recover. Discard removes them from this computer.`<br>at frontends/shell/src/project/RecoveryOffer.tsx:52 | [Offer] An entry written by a later version (RecoveryOffer.tsx:121). | **(a)** [ADV] (ADV-2026-11-23-39, R-S12). Split: none. |
| 98 | `[P6 placeholder] Recover`<br>at frontends/shell/src/project/RecoveryOffer.tsx:37 | [Offer] The button on a recoverable entry (RecoveryOffer.tsx:229-231). | **(a)** [ADV] (ADV-2026-11-23-39, R-S3). Split: none. |
| 99 | `[P6 placeholder] Discard`<br>at frontends/shell/src/project/RecoveryOffer.tsx:38 | [Offer] The button on every entry (RecoveryOffer.tsx:233-235). | **(a)** [ADV] (ADV-2026-11-23-39, R-S3). Split: none. |
| 100 | `[P6 placeholder] Cancel`<br>at frontends/shell/src/project/RecoveryOffer.tsx:40 | [Offer] The button shown while a recover's open is in flight (RecoveryOffer.tsx:240-244). | **(a)** [ADV] (ADV-2026-11-28-17 item 3, R-S13). Split: none. |
| 101 | `[P6 placeholder] More unsaved sessions are kept than are shown here.`<br>at frontends/shell/src/project/RecoveryOffer.tsx:48 | [Offer] The list's last line when more records are kept than listed (RecoveryOffer.tsx:239). | **(a)** [ADV] (ADV-2026-11-23-39, R-S7). Split: none. |
| 102 | `[P6 placeholder] parcels.parquet has changed since then: size, modified time.`<br>slots: file = parcels.parquet; components = size, modified time<br>at frontends/shell/src/project/RecoveryOffer.tsx:42 | A notice after a recover whose check names a difference in the data: raised as the condition project.reopen_notice (App.tsx:1351-1354). | **(a)** [ADV] (ADV-2026-11-23-39, R-S4). Split: none. |
| 103 | `[P6 placeholder] These changes are in use in another window of the app.`<br>at frontends/shell/src/admission/formatRefusal.ts:172 | [guidance] Code skp.recoverable_record_locked. | **(a)** [ADV] (ADV-2026-11-23-39 item 1, R-S8). Split: none. |
| 104 | `[P6 placeholder] These changes can no longer be read.`<br>at frontends/shell/src/admission/formatRefusal.ts:175 | [guidance] Codes skp.recoverable_record_unknown and skp.recoverable_record_refused. | **(a)** [ADV] (ADV-2026-11-23-39 item 1, R-S9). Split: none. |
| 105 | `[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded.`<br>at frontends/shell/src/admission/formatRefusal.ts:177 | [guidance] Code skp.recoverable_record_not_for_this_open. | **(a)** [ADV] (ADV-2026-12-06-25, R-S10). Split: none. |

## 8. Console, Problems and Jobs

Short forms used in this group: **[Console]** Activity region, Console: the prose of a class-C row (console/consoleViewModel.ts:161; console/ConsolePanel.tsx:197), written when the user does the thing the row names. The Problems tab draws the conditions of groups 2, 7 and 9 (App.tsx:2791); no marked string of its own, and none of the Jobs tab, was found.

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 106 | `[P6 placeholder] no API equivalent exists -- Colour by is the app's own control: it reads the chosen column's values from the first features of the Table's request, which is the viewport_query row shown beside this one when Colour by asks for it; a Colour by that changes the style sends one step to the session history, the record_step row beside it, and one that changes nothing sends none; when it applies nothing, Colour by's line says why.`<br>at frontends/shell/src/console/surfaceRegistry.ts:214 | [Console] applies Colour by (recorded at StylePanel.tsx:197). | **(a)** The advisor's words (ADV-2026-11-16-01). Split: 71, A. |
| 107 | `[P6 placeholder] no API equivalent exists -- One colour is the app's own control: it ends Colour by, so that every feature draws in the Fill colour, and sends one step to the session history, the record_step row shown beside this one.`<br>at frontends/shell/src/console/surfaceRegistry.ts:221 | [Console] clicks One colour. | **(a)** The advisor's words (ADV-2026-11-16-01). Split: 72, A. |
| 108 | `[P6 placeholder] no API equivalent exists -- Reset to default found the style already at the default, so nothing changed and no step was sent to the session history.`<br>at frontends/shell/src/console/surfaceRegistry.ts:228 | [Console] clicks Reset to default on a style already at the default. | **(a)** [N] Split: 73, A. |
| 109 | `[P6 placeholder] no API equivalent exists -- the app did not send this filter change, because a condition that is not one of the simple forms can only be used on its own; nothing reached the kernel and the filter cards are unchanged.`<br>at frontends/shell/src/console/surfaceRegistry.ts:236 | [Console] makes a card or bar change the shell does not send (filter.clauseNotSent). | **(a)** [AB11] Split: 74, A. |
| 110 | `[P6 placeholder] no API equivalent exists -- showing or hiding the Layers region is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:303 | [Console] shows or hides the Layers region. | **(a)** [N] Split: 154, B. |
| 111 | `[P6 placeholder] no API equivalent exists -- showing or hiding the Inspector region is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:310 | [Console] shows or hides the Inspector region. | **(a)** [N] Split: 155, B. |
| 112 | `[P6 placeholder] no API equivalent exists -- showing or hiding the Activity region is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:317 | [Console] shows or hides the Activity region. | **(a)** [N] Split: 155, B. |
| 113 | `[P6 placeholder] no API equivalent exists -- switching the Inspector between its Layer, Style and Feature tabs is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:324 | [Console] changes the Inspector's tab. | **(b)** [W11] as 'the edited layout.selectInspectorTab' Split: 75, A. |
| 114 | `[P6 placeholder] no API equivalent exists -- switching the Activity region between its Console, Notices, Table, Problems and Jobs tabs is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:331 | [Console] changes the Activity region's tab. | **(a)** [N] Split: 75, A. |
| 115 | `[P6 placeholder] no API equivalent exists -- expanding or collapsing the Source or Filter section of the Inspector is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:338 | [Console] opens or closes the Source or Filter section. | **(a)** [N] Split: 157, B. |
| 116 | `[P6 placeholder] no API equivalent exists -- resizing a region with its splitter is pure view state for this session, never sent to the kernel; it is recorded once per finished drag and once per keyboard step.`<br>at frontends/shell/src/console/surfaceRegistry.ts:345 | [Console] resizes a region. | **(a)** [N] Split: 158, B. |
| 117 | `[P6 placeholder] no API equivalent exists -- choosing the Navigate or Select tool is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:352 | [Console] chooses the Navigate or Select tool (tool.set). | **(b)** [W11] Split: 159, B. |
| 118 | `[P6 placeholder] no API equivalent exists -- choosing how a click changes the selection (Add / remove, Replace, Add only or Remove only) is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:359 | [Console] chooses how a click changes the selection (mode.set). | **(b)** [W11] Split: 160, B. |
| 119 | `[P6 placeholder] no API equivalent exists -- changing which features are selected with a click is pure view state for this session, never sent to the kernel and not saved.`<br>at frontends/shell/src/console/surfaceRegistry.ts:366 | [Console] changes the selection with a click (selection.change). | **(b)** [W11] Split: 161, B. |
| 120 | `[P6 placeholder] no API equivalent exists -- clearing the selection is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:373 | [Console] clears the selection (selection.clear). | **(b)** [W11] Split: 162, B. |
| 121 | `[P6 placeholder] no API equivalent exists -- Zoom to selection moves the camera over the selected features, which is pure view state for this session; it sends nothing but the viewport query any camera move causes.`<br>at frontends/shell/src/console/surfaceRegistry.ts:380 | [Console] uses Zoom to selection (selection.zoomTo). | **(b)** [W11] Split: 163, B. |
| 122 | `[P6 placeholder] no API equivalent exists -- inspecting the feature under a click, and the attribute values it shows, is pure view state for this session: the values came with the batches the map already holds, and nothing is sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:387 | [Console] clicks a feature to inspect it (feature.inspect); the row is also written when a click on nothing clears the inspected feature (ADV-2026-12-15-07 item 1). | **(b)** Reworded by the human, and held out: AC10 wording 6, 'Inspected the clicked feature using attribute values already loaded with the map. This affects only the current view. No request was sent to the kernel, and there is no equivalent API command.' (block (iii)). ADV-2026-12-15-07 item 1 found its first sentence untrue in two cases and brings it back to the human; no piece. Split: 76, A. |
| 123 | `[P6 placeholder] no API equivalent exists -- pinning or unpinning the inspected feature is pure view state for this session, never sent to the kernel.`<br>at frontends/shell/src/console/surfaceRegistry.ts:394 | [Console] pins or unpins the inspected feature (feature.pin). | **(b)** [W11] Split: 164, B. |
| 124 | `[P6 placeholder] no API equivalent exists -- answering the question asked when a dataset is opened while an export runs is a choice made in the window; the cancel request it may send and the open that follows are recorded by their own rows.`<br>at frontends/shell/src/console/surfaceRegistry.ts:401 | [Console] answers the ask shown when a dataset is opened while an export runs (dataset.openDuringExport). | **(b)** [W11] Split: 77, A. |
| 125 | `[P6 placeholder] no API equivalent exists -- choosing which features the Table lists (Filtered, Selected, or Selected, ignoring filter) is pure view state for this session; only Filtered asks the kernel for features, and its query is the viewport_query row shown beside this one.`<br>at frontends/shell/src/console/surfaceRegistry.ts:408 | [Console] changes the Table's scope. | **(a)** [N] Split: 78, A. |
| 126 | `[P6 placeholder] no API equivalent exists -- the Cancel button beside the Table's loading line is the app's own control; the cancel request it sends is the cancel row shown beside this one.`<br>at frontends/shell/src/console/surfaceRegistry.ts:415 | [Console] clicks Cancel beside the Table's loading line. | **(a)** [N] Split: 79, A. |

## 9. Engine, kernel, protocol and host messages, by the surface that shows them

Short forms used in this group: **[open]** Surface: the refusal of an open, shown as a refusal block with its code, message and fields (admission/RefusalBlock.tsx:39-49) in the Layers region and in the Console's open row (RefusalBlock.tsx:29-30). The route from the engine's error to the block's message was read in part. **[watch]** 9b, the source watch's reason. Surface: the Source summary's 'Source watch' row (admission/DescribeSummary.tsx:104) and the status bar's watcher item (layout/statusItems.ts:31), each behind the shell's own mark, when the open's coverage is checks-only. **[ended]** 9c, a session that ended because the watch lost coverage. Surface: a refusal block with code engine.source_coverage_lost (message and detail field), in the session-ended condition (App.tsx:1608-1615) and wherever a later command of that dataset is refused. **[filter]** 9d, a filter refused. Surface: the kernel's refusal block under the Filter section's or the command bar's lead line (filter/ClauseCards.tsx:29). **[terminal]** Surface: a stream's failure terminal, raised as a condition with the text 'stream <kind>: <message>' (frontends/shell/src/App.tsx:2038-2048), drawn by ConditionView (frontends/shell/src/conditions/ConditionView.tsx:25) in the attention strip while it is the top condition (App.tsx:2654) and as a row of the Problems tab (App.tsx:2791), and written to the session log (App.tsx:2033); the Table's own stream shows its refusal in the Table tab (frontends/shell/src/table/TableTab.tsx:145). **[export]** 9f, an export refused. Surface: the refusal block in the Export section (publish/PublishPanel.tsx:660, 705). **[recover]** 9g, the recovery offer refused. Surface: the refusal block of the offer (project/RecoveryOffer.tsx:220) with the shell's guidance line (group 7).

| No. | The string, whole | Where it appears and what brings it up | State |
|---|---|---|---|
| 127 | `[P6 placeholder] geometry_types ["Polygon", "Point"] mix polygonal and point types; this engine reads one kind per geometry column`<br>slots: MIXED_KINDS_DRAFT .replace(MIXED_KINDS_SPAN, &join_phrase(&present)) .replace("[<declared list>]", &format!("{types:?}")) = geometry_types ["Polygon", "Point"] mix polygonal and point types; this engine reads one kind per geometry column; the slot is MIXED_KINDS_DRAFT (geoarrow.rs:138) with its two spans replaced; example composed by hand<br>at engine/src/geoarrow.rs:169 | 9a, at an open. [open] Raised when the file's geometry_types mix kinds (EngineError::GeoMetadata, geoarrow.rs:217; code engine.geo_metadata). | **(b)** Reworded by the human: 'This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.' and the same for Polygon and LineString (block (vi), P7(b)/T6(b)). Piece: G-VI (ADV-2026-12-07-05 item 2); no node in PLAN.yaml and no form found. Split: 2, A. |
| 128 | `[P6 placeholder] 'geo.columns.*.geometry_types' member 1 is not a string`<br>slots: i = 1<br>at engine/src/geoparquet.rs:415 | 9a. [open] Raised when a member of geometry_types is not a string (geoparquet.rs:415). | **(a)** [N] Split: 3, A. |
| 129 | `[P6 placeholder] 'geo.columns.*.geometry_types' is not a list`<br>at engine/src/geoparquet.rs:425 | 9a. [open] Raised when geometry_types is not a list. | **(a)** [N] Split: 4, A. |
| 130 | `[P6 placeholder] a notification arrived for this source before admission`<br>at kernel/src/skp.rs:1033 | 9a. [open] The detail of engine.source_changed when a change notification arrived before admission (engine_error_of_pre_admission_signal, skp.rs:1030-1035). | **(a)** Seen, not accepted: the human copied this detail at AD2 (sitting of 2026-12-05, Part AD) with no word on its wording. Split: 147, A. |
| 131 | `[P6 placeholder] a notification arrived for this source before admission, but its kind could not be recovered after disarming`<br>at kernel/src/skp.rs:1378 | 9a. [open] The detail of engine.source_coverage_lost in the fallback where a notification was promised and none is recorded after disarming (skp.rs:1372-1382). Whether ordinary use reaches it was not established. | **(a)** [N] Split: 148, A. |
| 132 | `[P6 placeholder] this platform is not Windows; the advisory source-change watcher runs on Windows only`<br>at engine/src/watch.rs:93 | 9b. The reason on a platform that is not Windows (watch.rs:88-96). | **(c)** Not compiled into the Windows build, which is the build the project ships: the arm is under #[cfg(not(windows))] (engine/src/watch.rs:88). A macOS or Linux build would show it at every open. Split: 8, A. |
| 133 | `[P6 placeholder] could not canonicalize the source path: Access is denied. (os error 5)`<br>slots: e = Access is denied. (os error 5)<br>at engine/src/watch.rs:609 | [watch] The source path could not be canonicalized (watch.rs:606-611). | **(a)** [N] Split: 12, A. |
| 134 | `[P6 placeholder] the source's canonicalized path has no parent directory`<br>at engine/src/watch.rs:615 | [watch] The path has no parent directory. | **(a)** [N] Split: 13, A. |
| 135 | `[P6 placeholder] the source's canonicalized path carries no file name`<br>at engine/src/watch.rs:621 | [watch] The path has no file name. | **(a)** [N] Split: 14, A. |
| 136 | `[P6 placeholder] could not open the parent directory to watch it: Access is denied. (os error 5)`<br>slots: e = Access is denied. (os error 5)<br>at engine/src/watch.rs:632 | [watch] The parent directory could not be opened. | **(a)** [N] Split: 15, A. |
| 137 | `[P6 placeholder] could not open the grandparent directory to watch it: Access is denied. (os error 5)`<br>slots: e = Access is denied. (os error 5)<br>at engine/src/watch.rs:689 | [watch] The grandparent directory could not be opened. | **(a)** [N] Split: 16, A. |
| 138 | `[P6 placeholder] could not arm the parent directory watch: Access is denied. (os error 5)`<br>slots: which = parent; e = Access is denied. (os error 5)<br>at engine/src/watch.rs:524 | [watch] A directory watch's first read failed (await_first_read, watch.rs:521-525). | **(a)** [N] Split: 9, A. |
| 139 | `[P6 placeholder] could not arm the parent directory watch: the watch thread exited without reporting whether its first read was issued`<br>slots: which = parent<br>at engine/src/watch.rs:531 | [watch] The watch thread ended without reporting. | **(a)** None found. Lead: the code's own comment says this arm is unreachable by construction today (engine/src/watch.rs:526-529); not verified, so (a) and not (c). Split: 10, A. |
| 140 | `[P6 placeholder] could not spawn the parent watch thread: Access is denied. (os error 5)`<br>slots: which = parent; e = Access is denied. (os error 5)<br>at engine/src/watch.rs:579 | [watch] A watch thread could not be spawned (watch.rs:578-580). | **(a)** [N] Split: 11, A. |
| 141 | `[P6 placeholder] no watch was armed for this dataset`<br>at kernel/src/skp.rs:1509 | [watch] The dataset has no open record (skp.rs:1503-1510). | **(a)** None found. Lead: the code's comment says this arm is for a dataset opened through an entry point other than the host's open_dataset (kernel/src/skp.rs:1503-1505); whether the app has such an entry point was not read, so (a) and not (c). Split: 149, A. |
| 142 | `[P6 placeholder] refused: the advisory watch on this source lost coverage (Access is denied. (os error 5)). This is not a statement that the file changed — the OS notification stream this session was relying on stopped reporting, and this check cannot see whether the file changed while it was not`<br>slots: detail = Access is denied. (os error 5); with a marked detail in the slot the message carries two marks<br>at engine/src/error.rs:458 | [ended] The message of the code; its slot is one of the details below or the watch's own cause (kernel/src/skp.rs:1036). | **(a)** [N] Split: 1, A. |
| 143 | `[P6 placeholder] this dataset's session ended when the advisory watch on its source lost coverage`<br>at kernel/src/skp.rs:1823 | [ended] The detail when a command needs a live session and it has ended (require_live, skp.rs:1816-1827). | **(a)** [N] Split: 151, A. |
| 144 | `[P6 placeholder] this dataset's session ended when the advisory watch on its source lost coverage`<br>at kernel/src/lib.rs:570 | [ended] The same words, as the detail of a ticket redeemed after the end (kernel/src/lib.rs:568-573). | **(a)** [N] Split: 143, A. |
| 145 | `[P6 placeholder] this dataset's session ended while this query was being prepared`<br>at kernel/src/skp.rs:1684 | [ended] The detail when the session ends while a viewport query is prepared (skp.rs:1683-1687). | **(a)** [N] Split: 150, A. |
| 146 | `[P6 placeholder] an operand of text or BOOLEAN type beside NULL or beside an operand of its own type, refused by type`<br>at engine/src/predicate.rs:1473 | [filter] Part of the message of a type refusal with reason conversion_rounds, when an operand is text or BOOLEAN (predicate.rs:1472-1475). | **(a)** [N] Split: 5, A. |
| 147 | `[P6 placeholder] a conversion between a float type and an integer or decimal type, refused by type: values of the integer or decimal type can round in the float type`<br>at engine/src/predicate.rs:1477 | [filter] The same, for a float beside an integer or decimal (predicate.rs:1476-1479). | **(a)** [N] Split: 6, A. |
| 148 | `type is Date32, which this namespace admits but has no DuckDB surrogate type to bind against — [B1 close placeholder]`<br>slots: emitted = Date32<br>at engine/src/predicate.rs:1294 | [filter] The reason of FilterError::ColumnNotFilterable when an admitted type has no DuckDB surrogate (filter_surrogate, predicate.rs:1289-1297). Whether any admitted type lacks one was not read. | **(a)** None found. Carries the B1 mark, which the plan's note of 2026-12-18 takes into this list (governance/PLAN.yaml:10673). Split: none. |
| 149 | `[B1 close placeholder] type is Date32; not in the admissible set for a live projection (utf8, boolean, the 8/16/32/64-bit integers, float32, float64, or a dictionary over one of those)`<br>slots: field.data_type() = Date32<br>at engine/src/attributes.rs:536 | 9d, a projection refused. Surface: by ADV-2026-12-18-07 item 2 both wire build gates found that the Console's row for a refused viewport_query lists every entry of fields, detail among them; not confirmed by my reading. Raised when a requested column's type is not admitted for a live projection (type_check, attributes.rs:528-540). | **(a)** None found for the detail. The refusal's message is the human's (AC10 wording 20, PR 444); the detail keeps the B1 mark. See state/consults/2026-12-18-b1-close-placeholder-places-on-release-v0-2-evidence-reader.md. Split: none. |
| 150 | `[P6 placeholder] EWKB flags (SRID/Z/M) present on the geometry type code; a geometry-embedded CRS or a third dimension is refused rather than dropped`<br>at engine/src/wkb.rs:193, engine/src/wkb.rs:288, engine/src/wkb.rs:381, engine/src/wkb.rs:454 | 9e, a row the reader refuses while a stream runs (EngineError::Wkb, shown as 'wkb: <text>', engine/src/error.rs:376; code engine.wkb). [terminal] At T6(c) the human's screen showed the map's own line and no code (ADV-2026-12-16-55 item 6). EWKB flags on the geometry type code, in each of the four readers that hold this text. | **(b)** [KEEP] Split: 18, 25, 30, 33, A. |
| 151 | `[P6 placeholder] MultiPolygon part 0 carries EWKB flags (SRID/Z/M); a geometry-embedded CRS or a third dimension is refused rather than dropped`<br>slots: part = 0<br>at engine/src/wkb.rs:214 | 9e, as the first wkb row. A MultiPolygon part with EWKB flags. | **(a)** [SAME] Split: 20, A. |
| 152 | `[P6 placeholder] MultiLineString part 0 carries EWKB flags (SRID/Z/M); a geometry-embedded CRS or a third dimension is refused rather than dropped`<br>slots: part = 0<br>at engine/src/wkb.rs:475 | 9e, as the first wkb row. A MultiLineString part with EWKB flags. | **(b)** [KEEP] Split: 35, A. |
| 153 | `[P6 placeholder] WKB geometry type 3 met; this open's encoding, geoarrow.polygon, reads WKB type 3 (Polygon) only`<br>slots: raw_type = 3; EXT_NAME_POLYGON = geoarrow.polygon; WKB_POLYGON = 3<br>at engine/src/wkb.rs:93 | 9e, as the first wkb row. The polygon reader met another type. | **(a)** [SAME] Split: 17, A. |
| 154 | `[P6 placeholder] WKB geometry type 7 met; this open's encoding, geoarrow.multipolygon, reads WKB type 3 (Polygon) and type 6 (MultiPolygon)`<br>slots: other = 7; EXT_NAME_MULTIPOLYGON = geoarrow.multipolygon; WKB_POLYGON = 3; WKB_MULTIPOLYGON = 6<br>at engine/src/wkb.rs:230 | 9e, as the first wkb row. The multipolygon reader met another type. | **(a)** [SAME] Split: 22, A. |
| 155 | `[P6 placeholder] WKB geometry type 3 met; this open's encoding, geoarrow.point, reads WKB type 1 (Point) only`<br>slots: raw_type = 3; EXT_NAME_POINT = geoarrow.point; WKB_POINT = 1<br>at engine/src/wkb.rs:295 | 9e, as the first wkb row. The point reader met another type. | **(b)** [KEEP] Split: 26, A. |
| 156 | `[P6 placeholder] WKB geometry type 3 met; this open's encoding, geoarrow.linestring, reads WKB type 2 (LineString) only`<br>slots: raw_type = 3; EXT_NAME_LINESTRING = geoarrow.linestring; WKB_LINESTRING = 2<br>at engine/src/wkb.rs:388 | 9e, as the first wkb row. The linestring reader met another type. | **(b)** [KEEP] The human also copied this message from a log at T6(c). Split: 31, A. |
| 157 | `[P6 placeholder] WKB geometry type 7 met; this open's encoding, geoarrow.multilinestring, reads WKB type 2 (LineString) and type 5 (MultiLineString)`<br>slots: other = 7; EXT_NAME_MULTILINESTRING = geoarrow.multilinestring; WKB_LINESTRING = 2; WKB_MULTILINESTRING = 5<br>at engine/src/wkb.rs:491 | 9e, as the first wkb row. The multilinestring reader met another type. | **(b)** [KEEP] Split: 37, A. |
| 158 | `[P6 placeholder] MultiPolygon part 0 has WKB geometry type 1; a part must be WKB type 3 (Polygon)`<br>slots: part = 0; part_type = 1; WKB_POLYGON = 3<br>at engine/src/wkb.rs:221 | 9e, as the first wkb row. A MultiPolygon part of another type. | **(a)** [SAME] Split: 21, A. |
| 159 | `[P6 placeholder] MultiLineString part 0 has WKB geometry type 1; a part must be WKB type 2 (LineString)`<br>slots: part = 0; part_type = 1; WKB_LINESTRING = 2<br>at engine/src/wkb.rs:482 | 9e, as the first wkb row. A MultiLineString part of another type. | **(b)** [KEEP] Split: 36, A. |
| 160 | `[P6 placeholder] MultiPolygon with zero parts`<br>at engine/src/wkb.rs:204 | 9e, as the first wkb row. A MultiPolygon with no part. | **(a)** [SAME] Split: 19, A. |
| 161 | `[P6 placeholder] MultiLineString with zero parts`<br>at engine/src/wkb.rs:465 | 9e, as the first wkb row. A MultiLineString with no part. | **(b)** [KEEP] Split: 34, A. |
| 162 | `[P6 placeholder] MultiPolygon part 0 has zero rings`<br>slots: part = 0<br>at engine/src/wkb.rs:252 | 9e, as the first wkb row. A MultiPolygon part with no ring. | **(a)** None found: 'zero rings' is not among the six messages the human kept, and the polygon reader is not in rows P7(c) and T6(d). Split: 24, A. |
| 163 | `[P6 placeholder] LineString has 1 positions; a line needs at least 2`<br>slots: what = LineString; n_pts = 1<br>at engine/src/wkb.rs:328 | 9e, as the first wkb row. A line with fewer than two positions. | **(b)** [KEEP] Split: 29, A. |
| 164 | `[P6 placeholder] 4 trailing bytes after the geometry`<br>slots: r.remaining() = 4<br>at engine/src/wkb.rs:239, engine/src/wkb.rs:499 | 9e, as the first wkb row. Bytes left after a geometry, in the multipolygon and multilinestring readers. | **(b)** [KEEP] Split: 23, 38, A. |
| 165 | `[P6 placeholder] 4 trailing bytes after the point`<br>slots: r.remaining() = 4<br>at engine/src/wkb.rs:309 | 9e, as the first wkb row. Bytes left after a point. | **(b)** [KEEP] Split: 28, A. |
| 166 | `[P6 placeholder] 4 trailing bytes after the linestring`<br>slots: r.remaining() = 4<br>at engine/src/wkb.rs:395 | 9e, as the first wkb row. Bytes left after a linestring. | **(b)** [KEEP] Split: 32, A. |
| 167 | `[P6 placeholder] a value computed while this query ran was out of range for its type; the row values and the query text are withheld`<br>at engine/src/stream.rs:2599 | 9e. [terminal] Raised when DuckDB reports an out-of-range value while a query runs (classify, stream.rs:2643-2644). | **(a)** [N] Split: 7, A. |
| 168 | `[P6 placeholder] the source ended without reporting a failure after its owner cancelled the stream; batches already generated were discarded and not delivered`<br>at protocol/data-plane/src/adapter_ws.rs:384 | 9e. Surface: the same failure terminal as the wkb rows. The detail of a producer-failed terminal when the source ends without a failure after its owner cancelled (discard_queued, adapter_ws.rs:383-385). The shell drops the terminal of a stream it cancelled itself (App.tsx:662-663), so whether a user sees it was not established. | **(a)** [N] Split: 152, A. |
| 169 | `[P6 placeholder] refused: a version-1 bundle carries the geoarrow.polygon encoding only, and this dataset's encoding is geoarrow.linestring`<br>slots: carried = geoarrow.polygon; encoding = geoarrow.linestring<br>at kernel/src/publish/error.rs:432 | [export] The dataset's encoding is not the one a version-1 bundle carries (code publish.geometry_encoding_not_publishable). | **(a)** Seen, not clearly accepted, so (a): the human copied it at P4 and at T5, there with the word 'clear' (block (vi)); ADV-2026-12-07-06 item 11 marks both rows as expected and rules nothing on the words. Split: 144, A. |
| 170 | `[P6 placeholder] refused: this dataset's features are identified by their position in the file, for this open only, and a published bundle carries its feature ids beyond this open`<br>at kernel/src/publish/error.rs:438 | [export] The dataset's features are identified by row position (SessionIdentityNotPublishable). | **(a)** [N] Split: 145, A. |
| 171 | `[P6 placeholder] refused: the redaction scan (ADR-017 §13) found 2 match(es) in 'parcels.parquet' that are not operator-declared, the first of class 'aws-access-key-id' at byte 1048; no bundle was created at the destination`<br>slots: count = 2; file = parcels.parquet; class = aws-access-key-id; byte_offset = 1048<br>at kernel/src/publish/error.rs:445 | [export] The redaction scan found a match (RedactionFinding). | **(a)** [N] Split: 146, A. |
| 172 | `[P6 placeholder] the reference bundle viewer's build record could not be read at C:\Program Files\Spatial IDE\viewer\build-record.json (Access is denied. (os error 5)) — the viewer resources are missing from the installed application — reinstall Spatial IDE, or the install is incomplete`<br>slots: path.display() = C:\Program Files\Spatial IDE\viewer\build-record.json; detail = Access is denied. (os error 5); remedy = the viewer resources are missing from the installed application — reinstall Spatial IDE, or the install is incomplete; the other remedy, in a development tree: run `npm run build` in renderer/bundle-viewer first<br>at frontends/shell/src-tauri/src/publish.rs:1185 | [export] The viewer's build record could not be read (read_build_record, src-tauri/src/publish.rs:1177-1189); the route to the block was not traced. | **(a)** [N] Split: 40, A. |
| 173 | `[P6 placeholder] session 1f0c is held by a run of the application that is still going, so it was not read or changed`<br>slots: record = session 1f0c<br>at protocol/skp/src/v0/error.rs:290 | [recover] Message of skp.recoverable_record_locked. | **(a)** [N] Split: none. |
| 174 | `[P6 placeholder] session 1f0c is not a record that can be recovered or discarded here`<br>slots: record = session 1f0c<br>at protocol/skp/src/v0/error.rs:301 | [recover] Message of skp.recoverable_record_unknown. | **(a)** [N] Split: none. |
| 175 | `[P6 placeholder] session 1f0c: parcels.parquet: the file is larger than this version reads`<br>slots: record = session 1f0c; file = parcels.parquet; rule = the file is larger than this version reads<br>at protocol/skp/src/v0/error.rs:312 | [recover] Message of skp.recoverable_record_refused; the words are the rule's, which the kernel supplies. | **(a)** [N] Split: none. |
| 176 | `[P6 placeholder] session 1f0c is not the record for this open`<br>slots: record = session 1f0c<br>at protocol/skp/src/v0/error.rs:326 | [recover] Message of skp.recoverable_record_not_for_this_open. | **(a)** [N] Split: none. |
| 177 | `[P6 placeholder] the session store could not be read, so no record is listed: Access is denied. (os error 5)`<br>slots: detail = Access is denied. (os error 5)<br>at kernel/src/recovery.rs:580 | 9g. Message of skp.session_history_unwritable when the session store's folder cannot be read at the start's listing (unreadable_store, recovery.rs:576-582, raised at :751). The surface that shows a failed listing was not traced. | **(a)** [ADV] (ADV-2026-11-28-15). Split: none. |
| 178 | `[P6 placeholder] the cut of the history to its kept steps did not complete, so the record was not recovered: Access is denied. (os error 5)`<br>slots: detail = Access is denied. (os error 5)<br>at kernel/src/recovery.rs:1031 | [recover] Message of skp.session_history_unwritable when the history's cut fails during a recover (cut, recovery.rs:1025-1034). | **(a)** [ADV] (ADV-2026-11-28-15). Split: none. |
| 179 | `[P6 placeholder] the session store cannot be used: Access is denied. (os error 5)`<br>slots: detail = Access is denied. (os error 5)<br>at frontends/shell/src-tauri/src/commands.rs:282 | 9g. Message of skp.session_history_unwritable from the host when no per-user data directory resolves (session_store_unusable, src-tauri/src/commands.rs:279-284; raised at :304, :332, :405). The surfaces of those three commands were not traced. | **(a)** [ADV] (ADV-2026-11-28-15 item 2). Split: none. |

End of the list.
````