# The log of the script fences.mjs, from the reviewer's narrow read of pull request 503

*Filed by the custodian on 2026-12-26, unchanged, 3749 bytes, sha256 b7b6059643737e48633b9da50582c00cca37c9b2f0a066b102819865fa20933b. The reviewer's report quotes one line of it, the one that begins with BAD, and says why that line is a fault of the script and not of the piece.*

```
OK   paper bytes and hash  32176 8e46f35b7eef
OK   fences found  13
| text | paper bytes, sha | filled bytes, sha | ids | file | at head | at base |
| items 117, 118 | 7551, b5ddb67c8e14 | 7577, e7948ad0f52a | 2 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| items 119-126 | 14214, 4ed2276d97d1 | 14318, 05e0beacfe44 | 8 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 7 paragraph | 147, b47c2bf92a86 | 147, b47c2bf92a86 | 0 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 7 comment | 143, bdad4eaf82bb | 156, 4efb2e9c6695 | 1 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 64 line | 375, 31fe75677c41 | 375, 31fe75677c41 | 0 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 64 comment | 202, 7566f6ea78cb | 215, db896d3fc8fb | 1 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 68 line | 2576, 844ce90634f4 | 2576, 844ce90634f4 | 0 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 68 comment | 227, 20afd5d3db8e | 240, 998c7016575f | 1 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 97 line | 1006, c4eba8ae8ad8 | 1006, c4eba8ae8ad8 | 0 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| 97 comment | 208, b7dbbea7aae7 | 221, 395e3ad9c5f3 | 1 | KNOWN-LIMITATIONS.md | 1/0/0 | 0/0/0 |
| QS section 3 | 258, a1d49437b252 | 258, a1d49437b252 | 0 | QUICKSTART.md | 0/1/0 | 0/0/0 |
| QS section 2 | 143, a6a0a18556a9 | 143, a6a0a18556a9 | 0 | QUICKSTART.md | 0/1/0 | 0/0/0 |
| K3 sentence | 305, f4c2b22e4ed8 | 305, f4c2b22e4ed8 | 0 | frontends/shell/MANUAL-WALKTHROUGH.md | 0/0/1 | 0/0/0 |
OK   blanks in the paper's fences are 14  14
OK   id count base KNOWN-LIMITATIONS.md  head 14
OK   no blank left KNOWN-LIMITATIONS.md
OK   LF only, final newline KNOWN-LIMITATIONS.md
OK   id count base QUICKSTART.md  head 0
OK   no blank left QUICKSTART.md
OK   LF only, final newline QUICKSTART.md
OK   id count base frontends/shell/MANUAL-WALKTHROUGH.md  head 0
OK   no blank left frontends/shell/MANUAL-WALKTHROUGH.md
OK   LF only, final newline frontends/shell/MANUAL-WALKTHROUGH.md
OK   ids at the head are 14  14
OK   one base line starts: 64. **Retired by
OK   one base line starts: An Apply or a Clear starts a new first data load
OK   one base line starts: While the map is over its render budget and what i
64 line: gone "" put ", unless you pressed **Cancel** during that load (item 118)"
OK   64 line takes nothing out
68 line: gone "" put " or has cut short an area that is in view (item 117)"
OK   68 line takes nothing out
97 line: gone "" put ", except that while an area that the render budget has cut short is in view, it can ask for only some of them, or for none (item 117)"
OK   97 line takes nothing out
OK   next line is the item's own comment
OK   next line is the item's own comment
OK   next line is the item's own comment
OK   empty line before item 8
OK   KNOWN-LIMITATIONS.md rebuilt equals head, byte for byte  f8dd1315f74a
OK   anchor once: QS 2
OK   anchor once: QS 3
OK   QUICKSTART.md rebuilt equals head, byte for byte  48e17ca41583
OK   walkthrough: one line differs  row | K3 |
K3 gone ""
K3 put "**[NOTED, from a script's run on `main` and by reading the code of the release's branch; not sighted in a sitting.]** The text can instead go on naming the render budget, and the view stay unfilled, for as long as an area that the render budget has cut short is in view (`KNOWN-LIMITATIONS.md`, item 117). "
OK   K3 put is the sentence and one space
OK   K3 rebuilt
OK   K3 keeps its cells  4
BAD  item 7 own text and comment the same to the byte  2556 78208e191372
numbers head 103, max 126, twice: [], twice at base: []
missing up to 126: [43,48,49,50,63,78,79,80,81,82,83,84,86,87,89,90,108,109,111,112,113,114,115]
items named: 1 2 4 5 7 10 11 31 42 53 56 68 97 98 101 102 104 105 107 117 118 119 120 121 122 123 124 125 126
OK   comments opened equal closed  24
FAILED 1
```
