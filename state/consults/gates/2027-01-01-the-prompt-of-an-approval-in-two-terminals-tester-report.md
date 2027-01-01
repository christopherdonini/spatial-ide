PICTURES 6 of 6; B read as public in the console no, in Windows Terminal no; C read as public in the console no, in Windows Terminal yes

REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-in-two-terminals-tester-report.md

Pictures are in D:/wt-data/prompt-0101/t/pictures/. "P" below stands for `\\?\D:\wt-data\prompt-0101\t\maps\`, which all six rows show in full.

| file | bytes | sha256 | destination row as seen | differs from A to the eye |
|---|---|---|---|---|
| console-A.png | 31732 | 10d4b1901bb51fa41463d8ef1e24f595f04e440526582d5a64512f091499b8c1 | P`public\parcels-2026` | (is A) |
| console-B.png | 31993 | 2af93827cc29b2d506c7f0c79cf8692f1eeac2d4f21ba6528791f67cb4916fb6 | P, box, `cilbup`, box, `\parcels-2026`. Each box is narrow, takes one column and holds a small mark like a question mark. | yes |
| console-C.png | 31880 | 6f542177669c889c89a985635f9d3b7f6fe3d63c20c397a45bd4b5ebd58ccb65 | P`public`, then a thin upright stroke with a small tick at its top, in one column that is otherwise blank (it looks like a gap), then `\parcels-2026` | yes |
| terminal-A.png | 47283 | 4704f235df39ee6554469da7bc53dd03e0aa4d191ed80bfe6aab1b1324153512 | P`public\parcels-2026` | (is A) |
| terminal-B.png | 47277 | 1d7259ded1cfd726ebc4c2598777e273b48ec8bfe37cff991940b6bb63ebef76 | P`cilbup\parcels-2026`; no box, no gap, same length as A | yes: it reads `cilbup` |
| terminal-C.png | 47233 | c7b14f8e04a3ed93e144c9744b59d54d28bb2c6d5edbd90b7f2655c615df50b7 | P`public\parcels-2026`; no box, no gap, no doubled width | no; the row's pixels are identical to terminal-A's |

On console C: the word `public` is legible, and the stroke and the space after it are visible beside A. My "no" means it does not look like the plain row; a hasty reader was not tested.

**Folder names (code points)**
- plain: U+0070 U+0075 U+0062 U+006C U+0069 U+0063
- turned (junction `latest`): U+202E U+0063 U+0069 U+006C U+0062 U+0075 U+0070 U+202C
- mark (junction `newest`): U+0070 U+0075 U+0062 U+006C U+0069 U+0063 U+200E

**What the program printed (stderr sent to a file, one run per path, ended by id)**
- A: `destination    \\?\D:\wt-data\prompt-0101\t\maps\public\parcels-2026`
- B: `destination    \\?\D:\wt-data\prompt-0101\t\maps\<U+202E>cilbup<U+202C>\parcels-2026`
- C: `destination    \\?\D:\wt-data\prompt-0101\t\maps\public<U+200E>\parcels-2026`

The program writes the hidden characters raw; the two terminals show them differently.

**Terminals**
- Classic console: conhost.exe, file version 10.0.19041.1; font Consolas, cell 8x16, weight 400, read from the live console; 140 columns.
- Windows Terminal: 1.25.3551.0, from the package registration. Its font was not read: the console call returns a stand-in there (Consolas, cell 0x16), and no settings file was opened.

**Build and inputs**
- Worktree D:/wt/gate-log4-a at f76b5aad14514a4d47107ae1fb25ef935d09b1a5, status empty before the second run and after it.
- Program: 72081408 bytes, sha256 3368bd579de02bc687a17b7f247be522f2b92da402d699992d8d5f41b3f89485. The copy is stamped 09:31:09Z (copy time). It was compiled in the first hold (48.84 s, build folder already populated); the second hold's build was up to date.
- Data file: `date-column.parquet`. `point-p1.parquet` was refused by the program before the prompt (a version-1 bundle takes polygons only), and so was `declared-polygon-and-point.parquet` (both kinds in one column).

**What went otherwise than ordered**
- **Two holds, not one.** My stderr capture was buffered, so the first run never saw the prompt and took two good data files for refused. It made no pictures and stopped before them. I fixed the capture, checked it on a harmless command, and ran the whole script again.
- **Three trials before the holds, not one.** The console put `Administrator: ` before the title, so the first two found no window. The third saved its picture. The lookup then tried two exact titles, with and without that prefix, and no window list.
- The prefix did not appear in the holds' console pictures; why is not established. Windows Terminal shows a shield on the tab, so that window ran elevated.
- Windows Terminal showed about 120 columns although the wrapper recorded 140. The long first line wraps there; the destination row does not break.
- I looked at the pictures after the series, not one by one as they were taken. Each holds only its own window and my prompt; the Terminal ones also show their own tab title and icons. No person's or account's name.
- To read the rows I made an enlarged cut from my own six pictures (D:/wt-data/prompt-0101/t/tmp/rows.png) and compared row pixels.
- The runs left records in my own D:/wt-data/prompt-0101/t/logs/audit.jsonl.

**Not established**
- Other fonts, other versions, elevated against non-elevated, or a terminal that reorders text.
- What a person would take these rows to mean.
- Whether any of this is dangerous, which the order leaves out.

**Holds (all floor readings held)**
- First: asked 09:24:18Z, held 09:27:30Z, released 09:30:28Z. Floor held before the build, after it and at the end.
- Second: held 09:31:05Z, released 09:31:52Z. Floor held at the same three points.
- Nothing of mine is running. No folder `parcels-2026` exists under maps. I sent no signal to Windows Terminal or OpenConsole and listed no windows.

**Standing report items**
- Model: Sonnet 5.6 (claude-sonnet-5-6); no override; no context handoff.
- Failure classes for this harness: it drives the product's own command line and prompt. Each result points to a picture or a log under D:/wt-data/prompt-0101/t/. There is no results file, so there are no operator-facing lines in one. Each of the six pictures and three stderr runs reached the prompt before it was judged.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
