SF BUILD C: STOPPED at step 3: `e2e:wide-decimal` is red. It exited 1 before opening the app because its fixture file does not exist. Nothing was published and no commit was made.

State: HEAD of D:/wt/sf-build-1222 is 09bf4cf1470ebda8759ad1df485472cc9546189e and the tree is clean (porcelain empty). The remote branch was not pushed to and still names 16a68645f1093fa3bac778fc93a03264796e2878. floor.sh prints both drives above their floors (rc 0). No `spatial-ide-shell.exe` is running and no row listens on 9223 or 5180.

### 1. The red lines of `e2e:wide-decimal`, quoted whole (log `c-101-wide-decimal.log`, hold m-33)

```
> spatial-ide-shell@0.1.0 e2e:wide-decimal
> node e2e/wide-decimal.mjs

wide-decimal: fixture not found: C:\dev\spatial-ide\target\fixtures\manual-walkthrough\wide-decimal.parquet
Regenerate with:
  cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_wide_decimal_fixture -- --ignored --nocapture
=== after: 2026-12-23T14:17:10Z rc=1 ===
```

Before it, the script's own checks passed: `floor start rc=0`, `appfree rc=0` ("app free after 0 s") and "listening rows on 9223 and 5180: 0". After it: `suite rc=1`, clean-up "stopped: 0" (nothing of mine was running), `floor end rc=0`.

I did not run the generator. Your message said no generator is run for the zone counts, and the series rule says a red step stops it. The suite reads its fixture from `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\`, the main checkout. The fixture is absent there. This looks like an input the brief did not provide, as `e2e:table` was, not a product failure. A decision for the custodian: either the fixture is generated, by the cargo test above into whatever folder the suite reads, or `e2e:wide-decimal` is recorded as not run for that reason.

### 2. Step 2: the table's input

The suite opened `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\filter-zoned.parquet` (its constant `FIXTURES` in `e2e/table.mjs`). Its sha256 is `92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46`, equal to the one on record. So the fixture's sha256 is as on record: yes. I set `SPATIAL_E2E_FILTER_ZONE_COUNTS='[402, 392, 389, 421]'`, and no generator was run.

### 3. Runs

Each ran by `c-98-one-suite.sh <suite>` inside its own shared hold. In that script the first command is `bash D:/wt-data/tools/floor.sh`, then `bash D:/wt-data/tools/appfree.sh`, then `c-48-run-suite.sh`, then `c-54-kill-mine.ps1`, then `floor.sh` again as the last command before the release. The hold line wraps that script. Each hold used `-MaxWaitMinutes 120`.

| Command | Exit | Log | Hold | Summary line |
|---|---|---|---|---|
| `e2e:table` (with the zone counts) | 0 | c-99-table-2.log | m-31-hold.txt | `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS`. PC-E1 reads "all 402 features under zone = 'residential', every row residential, 402 distinct ids (oracle [402, 392, 389, 421])". The fixtures were hash-identical before and after (filter-zoned 92ed800ccbcc, 100k-happy-path fd0c74ab2d5d, slow-filter-scan 3fd819cb35aa). |
| `e2e:command-bar` | 0 | c-100-command-bar.log | m-32-hold.txt | OPEN and E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL all PASS, then the "== Summary ==" table. |
| `e2e:wide-decimal` | 1 | c-101-wide-decimal.log | m-33-hold.txt | the fixture was not found (section 1). |
| `e2e:source-changed` | not run | - | - | struck by your message: no script of that name exists. |

Hovering suites now: selection, regression, attributes, table and command-bar are green (5 of 7); wide-decimal is red on a missing fixture; source-changed is struck.

The first report's figures stand otherwise: unit tests exit 0, typecheck exit 0, cites exit 0, test-claims exit 0, verify-mutation exit 0, the whole several-features suite 22 of 22.

### 4. Hold lines

- m-31, m-32 and m-33 each show a `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF ...` line and a `MACHINE_RELEASED ... affinity=FFFF (cores 0-15)` line.
- m-31 also waited behind another hold ("turn of SpatialIDE held by pid 62212").
- No hold printed an exit 96 to 99, and the audit log (`SPATIAL_IDE_AUDIT_LOG` under the run folder) was named in no output.

### 5. Processes I stopped

- After `e2e:table`: cmd.exe 81384 (`npx tauri dev --config D:\wt\sf-build-1222\...`), node.exe 70348 (vite of this worktree) and spatial-ide-shell.exe 78608 (`D:/wt-targets/sf-build-1222\debug\...`). The tree kill of the root took the other two ("The process ... not found" for the later two). The script printed "stopped: 3".
- After `e2e:command-bar`: cmd.exe 47788, node.exe 19504 and spatial-ide-shell.exe 77648, the same way ("stopped: 3").
- After `e2e:wide-decimal`: none ("stopped: 0").
- The tasklist and the rows were counted again at the end: 0 and 0.
- The app log folder was listed by name only before and after each run by `c-48-run-suite.sh`. Nothing was opened or hashed.

### 6. Departures

1. To take the sha256 of `filter-zoned.parquet` I read one file in C:/dev/spatial-ide (`sha256sum` of the file above), because your step 2 asks for the hash of the file the suite opened and that file lies there. I read nothing else there and wrote nothing.
2. `D:/wt-data/tools/floor.sh` and `appfree.sh` ran as the first commands of the script that each hold wraps, not as separate commands on the hold line itself.
3. I did not run the generator for the wide-decimal fixture (section 1). I did not push; there was no green series to publish.

REPORT PATH: state/consults/gates/2026-12-23-several-features-build-stage-c-worker-report-2.md

No call was refused.

---

The custodian's note, not the worker's words: the second report of stage C, whole, as it arrived (5673 bytes, sha256 b5dfa67e11f9a7e7acbcce7b6ec81c526ed0ad0f06df8fe5e264b9a68fa45f01). The table suite and the command bar's suite are green, by their logs. The suite of the wide decimal stopped before it opened the app: its file does not lie where it looks by default, and the order had not said so, the custodian's fault. The recorded file of 2026-12-19 was copied into the run folder, its sha256 compared, and the worker runs that one suite with the path given.
