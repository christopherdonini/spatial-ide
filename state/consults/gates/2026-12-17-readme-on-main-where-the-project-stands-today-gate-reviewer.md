GATE: PASS — cut/readme-on-main-where-the-project-stands-today @ ccb69b6cd708a1beddf4375909bf5f2038e7f7b0; base 59341163ad640bfdad5ba668ae1d9a2d21b35bc2; section bytes equal; head file equal; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) no

**Head and base, checked:** `git -C D:/wt/readme-main rev-parse HEAD` gives ccb69b6cd708a1beddf4375909bf5f2038e7f7b0. `git -C D:/wt/readme-main merge-base HEAD origin/main` gives 59341163ad640bfdad5ba668ae1d9a2d21b35bc2. The worktree's origin/main is now 196e0d3b93def13bb259e8732e5a191f1957f765, and `git diff --name-only origin/main...HEAD` gives README.md alone.

**The script:** D:/wt-data/readme-main-1217/rev/check.sh. I wrote it with a quoted here-document and ran it from that file with `sh`. Its working files are in D:/wt-data/readme-main-1217/rev/out.

```sh
#!/bin/sh
# Reviewer's byte check: readme-on-main-where-the-project-stands-today
set -u
W=D:/wt/readme-main
O=D:/wt-data/readme-main-1217/rev/out
BASE=59341163ad640bfdad5ba668ae1d9a2d21b35bc2
HEAD=ccb69b6cd708a1beddf4375909bf5f2038e7f7b0
F1=state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-34-the-readme-on-release-v0-2-three-sections-and-three-spans-and-what-comes-next-on-main.md
F2=state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-40-the-readme-words-after-the-clause-check-nine-corrections-mains-section-may-start-three-checks-for-later-pieces.md
mkdir -p "$O"
rc=0
echo "worktree HEAD: $(git -C $W rev-parse HEAD)"
echo "merge-base HEAD origin/main: $(git -C $W merge-base HEAD origin/main)"
git -C $W show $BASE:$F1 > "$O/r34.md"
git -C $W show $BASE:$F2 > "$O/r40.md"
git -C $W show $BASE:README.md > "$O/base.md"
git -C $W show $HEAD:README.md > "$O/head.md"
# fence = the lines strictly between the first '````text' after the item's start line and the next '````'
fence() { awk -v pat="$2" '
  f==0 && index($0, pat)==1 {f=1; next}
  f==1 && $0=="````text" {f=2; next}
  f==2 && $0=="````" {exit}
  f==2 {print}' "$1"; }
fence "$O/r34.md" "10. **A new section goes into" > "$O/fence34.txt"
fence "$O/r40.md" "9. **Main's section" > "$O/fence40.txt"
info() { printf '%s: lines %s bytes %s sha256 %s\n' "$1" "$(wc -l < "$2" | tr -d ' ')" "$(wc -c < "$2" | tr -d ' ')" "$(sha256sum "$2" | cut -d' ' -f1)"; }
info "fence ADV-34 item 10" "$O/fence34.txt"
info "fence ADV-40 item 9" "$O/fence40.txt"
# Old: from the line starting 'The operator has sat a build' to the line ending 'as above.' ; must be found once
n_start=$(grep -c '^The operator has sat a build' "$O/fence34.txt")
n_end=$(grep -c 'as above\.$' "$O/fence34.txt")
echo "Old start found: $n_start; Old end found: $n_end"
s=$(grep -n '^The operator has sat a build' "$O/fence34.txt" | cut -d: -f1)
e=$(grep -n 'as above\.$' "$O/fence34.txt" | cut -d: -f1)
total=$(wc -l < "$O/fence34.txt" | tr -d ' ')
echo "Old spans fence lines $s to $e of $total"
sed -n "${s},${e}p" "$O/fence34.txt" > "$O/old.txt"
info "Old" "$O/old.txt"
{ sed -n "1,$((s-1))p" "$O/fence34.txt"; cat "$O/fence40.txt"; sed -n "$((e+1)),\$p" "$O/fence34.txt"; } > "$O/section.txt"
info "section" "$O/section.txt"
chk() { if [ "$2" = "$3" ]; then echo "$1: equal ($2)"; else echo "$1: DIFFER (got $2, form $3)"; rc=1; fi; }
chk "fence34 sha vs form" "$(sha256sum "$O/fence34.txt" | cut -d' ' -f1)" bd7f23ab76faa1fa2ef2cf1229a21676966c07f31376cafabee2e82c38179f19
chk "Old sha vs form" "$(sha256sum "$O/old.txt" | cut -d' ' -f1)" 4266fde6b33a307f39849b135912730ab3b6b0edb0ae2d19fde75d32bd39d102
chk "fence40 sha vs form" "$(sha256sum "$O/fence40.txt" | cut -d' ' -f1)" 8345aa5d6bd3a0cb63a729f4536063acbcb6b5c25550b15c2546261ba17bfba9
chk "section lines vs form" "$(wc -l < "$O/section.txt" | tr -d ' ')" 16
chk "section bytes vs form" "$(wc -c < "$O/section.txt" | tr -d ' ')" 909
chk "section sha vs form" "$(sha256sum "$O/section.txt" | cut -d' ' -f1)" d934423a0b7cc06933fddd17923398aa0ac1b72c377268cf8c407883a6c71f6e
info "base README" "$O/base.md"
info "head README" "$O/head.md"
chk "base sha vs form" "$(sha256sum "$O/base.md" | cut -d' ' -f1)" ed0f96d524ced0fa67f87ee7f01d2cf5595a1619b571fbe0b8984b2b24b6463f
nh=$(grep -c '^## What this repository is$' "$O/base.md")
echo "'## What this repository is' in base: $nh"
h=$(grep -n '^## What this repository is$' "$O/base.md" | cut -d: -f1)
{ sed -n "1,$((h-1))p" "$O/base.md"; cat "$O/section.txt"; printf '\n'; sed -n "${h},\$p" "$O/base.md"; } > "$O/expected.md"
info "expected README" "$O/expected.md"
if cmp -s "$O/expected.md" "$O/head.md"; then echo "head README vs base+section+empty line: equal (cmp)"; else echo "head README vs base+section+empty line: DIFFERS"; cmp "$O/expected.md" "$O/head.md"; rc=1; fi
chk "head sha vs form" "$(sha256sum "$O/head.md" | cut -d' ' -f1)" 964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7
echo "'## What comes next' in head: $(grep -c '^## What comes next$' "$O/head.md")"
names=$(git -C $W diff --name-only $BASE $HEAD)
echo "diff --name-only base head: [$names]"
chk "only README.md differs" "$names" README.md
echo "numstat: $(git -C $W diff --numstat $BASE $HEAD)"
echo "commits base..head: $(git -C $W rev-list --count $BASE..$HEAD)"
echo "head parent: $(git -C $W rev-parse $HEAD^)"
echo "signed-off-by lines: $(git -C $W log -1 --format=%B $HEAD | grep -c '^Signed-off-by: ')"
echo "script exit code: $rc"
exit $rc
```

Output:

```text
worktree HEAD: ccb69b6cd708a1beddf4375909bf5f2038e7f7b0
merge-base HEAD origin/main: 59341163ad640bfdad5ba668ae1d9a2d21b35bc2
fence ADV-34 item 10: lines 17 bytes 974 sha256 bd7f23ab76faa1fa2ef2cf1229a21676966c07f31376cafabee2e82c38179f19
fence ADV-40 item 9: lines 2 bytes 196 sha256 8345aa5d6bd3a0cb63a729f4536063acbcb6b5c25550b15c2546261ba17bfba9
Old start found: 1; Old end found: 1
Old spans fence lines 15 to 17 of 17
Old: lines 3 bytes 261 sha256 4266fde6b33a307f39849b135912730ab3b6b0edb0ae2d19fde75d32bd39d102
section: lines 16 bytes 909 sha256 d934423a0b7cc06933fddd17923398aa0ac1b72c377268cf8c407883a6c71f6e
fence34 sha vs form: equal (bd7f23ab76faa1fa2ef2cf1229a21676966c07f31376cafabee2e82c38179f19)
Old sha vs form: equal (4266fde6b33a307f39849b135912730ab3b6b0edb0ae2d19fde75d32bd39d102)
fence40 sha vs form: equal (8345aa5d6bd3a0cb63a729f4536063acbcb6b5c25550b15c2546261ba17bfba9)
section lines vs form: equal (16)
section bytes vs form: equal (909)
section sha vs form: equal (d934423a0b7cc06933fddd17923398aa0ac1b72c377268cf8c407883a6c71f6e)
base README: lines 123 bytes 7849 sha256 ed0f96d524ced0fa67f87ee7f01d2cf5595a1619b571fbe0b8984b2b24b6463f
head README: lines 140 bytes 8759 sha256 964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7
base sha vs form: equal (ed0f96d524ced0fa67f87ee7f01d2cf5595a1619b571fbe0b8984b2b24b6463f)
'## What this repository is' in base: 1
expected README: lines 140 bytes 8759 sha256 964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7
head README vs base+section+empty line: equal (cmp)
head sha vs form: equal (964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7)
'## What comes next' in head: 1
diff --name-only base head: [README.md]
only README.md differs: equal (README.md)
numstat: 17	0	README.md
commits base..head: 1
head parent: 59341163ad640bfdad5ba668ae1d9a2d21b35bc2
signed-off-by lines: 1
script exit code: 0
exit=0
```

**Numstat:** `git diff --numstat 59341163ad640bfdad5ba668ae1d9a2d21b35bc2 HEAD` gives one line:

```text
17	0	README.md
```

**1. The bytes.** All six figures for the three pieces match the form: the fence of ADV-2026-12-17-34 item 10, the Old, and the fence of ADV-2026-12-17-40 item 9. The section is 16 lines and 909 bytes, with sha256 d934423a…f6e, and matches too. The Old's first line and last line each occur once in the fence. The head's README.md is the base's README.md with the section and one empty line inserted before `## What this repository is`. `cmp` finds them equal, and the head's sha256 matches the form's.

**2. The commit.** There is one commit over the base, and its parent is the base. It carries one Signed-off-by line and touches README.md alone: 17 added and 0 removed, which is the form's budget. In the diff, the empty line before the section is the base's own line 42, left as it was. The form's base figures were computed at 640751f134f30b7faeafdf5bd14c114d48030cb5. Between that commit and the base, only the ADV-2026-12-17-40 ruling file was added, and README.md did not change. So the form's head size and hash hold as written, and the worker had no difference to report.

**3. The clauses.** I did not read them again (ADV-2026-12-17-34 item 11; ADV-2026-12-17-40 item 9). The section's words are the fences' words: item 10's fence with its last three lines replaced by item 9's fence, byte for byte.

**4. Posture** (ADV-2026-11-29-06). The diff's only path is README.md.
- (a) What docs/09 covers: changes nothing. Its sections are Posture, Capability grants, Threats we design for, Local listening sockets, Predicate admission, Telemetry and training, and To be specified. They govern grants, sockets, admission, the CSP and telemetry. A prose README section touches none of them, and the section's words claim no security property.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The diff has no `protocol/`, `kernel/`, `engine/` or `src-tauri/` path, and no token, Origin or socket code.
- (c) What the page may call: changes nothing. The diff adds no command and has no `capabilities/` path, and the shell is not touched.
- (d) Integration binary: no. `git grep` at the head finds no include_str!/include_bytes! of a README in any *.rs file. It finds no README reference in any tauri.conf*.json or in the shell's or bundle-viewer's package.json. The only Cargo.toml hits are comments in protocol/transport-bakeoff and spikes/lod-feasibility, not a `readme` key. The form says no script or workflow on main reads the root README.

**Findings**
- Correctness: none.
- Evidence: none.
- Documentation: none to fix before the merge. I checked the form's May-claim and May-not-claim lines against the section: the section says v0.2.0 "is not released and has no date", and it gives no duration, rate or performance.

**Files read, with the part read**
- governance/forms/root/README-ON-MAIN-WHAT-COMES-NEXT-PREREGISTRATION.md at the head, whole.
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-34-…-what-comes-next-on-main.md: lines 1 to 5 and 100 to 130 at the head (item 9's end, items 10 and 11, and the work line). At the base, the script read it whole to extract the fence, and I located its fence markers by grep.
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-40-…-three-checks-for-later-pieces.md: lines 1 to 8 and 60 to 74 at the head (the opening, items 7 to 9, and the work line). At the base, the script read it whole to extract the fence.
- README.md at the base and the head, whole, by the script. I did not print either file whole: the script printed their figures, and the diff hunk shows the change.
- The whole diff between the base and HEAD, its name list and numstat, and the commit's log message.
- docs/09_Security_and_Privacy.md at the head: its headings, lines 1 to 30, 30 to 54 (each line cut at 220 characters) and 55 to 63, which is the whole file.
- docs/adr file names only, to find ADR-019 and ADR-020. I did not read their bodies, because no path in the diff reaches the data plane.
- `git grep` at the head over *.rs, tauri.conf*.json, Cargo.toml and the two package.json files, for README embedding.
- `git diff --stat` from 640751f134f30b7faeafdf5bd14c114d48030cb5 to the base over README.md and the two ruling files.

**Paths needed and not given:** none.

**Departures from the brief**
- I did not run verify-cites, which the brief leaves optional.
- For (d), I ran the `git grep` checks above, read only, in addition to what the brief named.
- My first diff command printed `git rev-parse origin/main` (196e0d3b9…), a read of the worktree's existing ref; I did no fetch.
- The commit message carries a Signed-off-by line with an address in it. I have not reproduced that line here.

REPORT PATH: state/consults/gates/2026-12-17-readme-on-main-where-the-project-stands-today-gate-reviewer.md

No call was refused.
