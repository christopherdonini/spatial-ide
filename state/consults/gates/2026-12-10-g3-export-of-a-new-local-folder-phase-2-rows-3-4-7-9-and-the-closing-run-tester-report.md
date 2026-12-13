# G3: the tester's report on mutation rows 3, 4, 7 and 9 and on the closing run at 1b9f03c9: all as declared, the Save picker seen, the closing run green

*Filed by the custodian. The report of the tester (Sonnet) on the runs of Amendment 9 at 1b9f03c9; by the facts script its first call was at 2026-12-10T18:52:02.450Z and its last at 2026-12-10T19:21:24.973Z, on claude-sonnet-5-5 alone, its calls Bash 80, Grep 2, SubagentHandback 5; the 40 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 8 listed entries that name the folder of the fixtures in the main checkout are its hashes and listings of that folder, which its brief has it make. Received before 2026-12-10T19:22:44Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19069 bytes, sha256 a9a428829cfa84bd47a8353e6f293d7b0ab4f8f0720cb4af2f7bf1fb17096c2a). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Three notes by the custodian.*

- *The hand-back. The first message was one word, placeholder, and nothing was taken from it. The second was refused by the hand-back tool. This text came by a third call, after the custodian asked for the whole report and for nothing to be run.*
- *The logs. The custodian read the step lines of the five logs, and the lines of the window watch around the two steps of row 9, apart from the report. They agree with it.*
- *The exe of the closing run. It is the file that row 9's launch built. The change of row 9 is in PublishPanel.tsx alone, so the host sources of that build were the committed ones: the case that ADV-2026-12-10-30 items 3 and 4 allow.*

---

G3 ROWS 3, 4, 7, 9 AT 1b9f03c9: as predicted 4 of 4; the picker's window seen yes; closing publish run green

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. Usage figures: none at hand.

THE HAND-BACK
- My first SubagentHandback call was a placeholder (the single word "placeholder"), sent by mistake while the row 3 background run was still going. The harness took it as my report.
- My second call, carrying the whole report, was refused. The refusal text, whole: "Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now." What gave it: the SubagentHandback tool.
- This is the third call, sent on your instruction. If it is refused too, this text stands as my final message. Between the two sections of the work I started nothing new; for this resend I read only my own logs and scripts in D:/wt-data/g3-e2e3-1210/t (watch.ps1, dialog.ps1, try-watch.sh) and said so below.

Four failure classes for this harness:
- Interface: the suites launch the real app (tauri dev, exe in D:/wt-targets/g3) and drive it over CDP on 9223 and port 5180.
- Result claims: every claim below points to a log or file in D:/wt-data/g3-e2e3-1210/t.
- Operator-facing lines: the suites' lines are copied from this run's logs at H, with the masks applied.
- Assertions reached: each failing step failed at its assertion, not in setup; the closing run reached all five step lines.

Times: stat prints local (+0100); I convert to Z.

RUNS (all at H; the porcelain was empty before and after each)
| row | patch | suite | rc | start / end (UTC) | log | warm-up | exe sha256 before -> after | exe time before -> after (Z) | failing line | passed | as predicted |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 | mp-03-M-TAKEN | e2e:publish | 1 | 18:52:34 / 18:54:53 | t-02-e2e-publish.log | no | 539fa7f80d405bd18b62b153c6b8836c674e06e47675250eb2a47d85cbf6ca6d -> 8dc57a65e904b52a84beb3350449b7873fb86658ef363c95f3aed315c445170a | 17:43:51 -> 18:54:27 | TAKEN' | OPEN, APPROVED', CHANGED', FILTERED' | yes |
| 4 | mp-04-M-CHANGED | e2e:publish | 1 | 18:55:01 / 18:57:09 | t-03-e2e-publish.log | no | 8dc57a65... -> d114123ec3b867a9715859877252f09ce245c5a535bc81401c0d3d633fa16f58 | 18:54:27 -> 18:56:45 | CHANGED' | OPEN, APPROVED', TAKEN', FILTERED' | yes |
| 7 | mp-07-M-PB-E2c | e2e:colour | 1 | 18:57:17 / 19:13:27 | t-04-e2e-colour.log | no | d114123e... -> 3c874f29d7cc8203a945e92b864456bca5682bb5d1d342e1bb3cd80fbdf9b47a | 18:56:45 -> 19:12:30 | PB-E2 (i) alone | PB-E2 (ii) to (v); PB-E1, PB-E5, PB-E3, PB-E4 | yes |
| 9 | mp-09-M-REVEAL | e2e:command-bar via stamp.mjs | 1 | 19:13:58 / 19:18:05 | t-05-e2e-command-bar.log | no | 3c874f29... -> fd18d8a5ab2b65ffd8234e8a3f4551fd4eae783838bb094dd617ff6613afc4f3 | 19:12:30 -> 19:15:40 | E-REVEAL | the other 13 steps, E-SLASH among them | yes |
| closing | none | e2e:publish | 0 | 19:18:34 / 19:19:10 | t-06-e2e-publish.log | no | fd18d8a5... -> fd18d8a5... | 19:15:40 -> 19:15:40 | none | all five | green |

Rows 3, 4, 7 and 9: the exe differs before and after, and the new time is after the launch began (18:52:43, 18:55:13, about 18:57:20, 19:14:09). Row 9's saved diff (t-05-diff-row9.txt, t-05-status-row9.txt) names frontends/shell/src/publish/PublishPanel.tsx alone. Rows 3, 4 and 7 each changed frontends/shell/src-tauri/src/publish.rs alone.

Failing lines (verbatim, masked, cut):
- Row 3: `[TAKEN'] FAIL (51ms): TAKEN': the export into a taken name returned {"status":"refused","message":"publish.destination_exists: refused: `D:\\wt\\g3\\target\\e2e-publish-out\\taken-1796928880667-135930\\bundle` already exists. Publishing is an irreversible external side effect (ADR-006 class 3; docs/09), so an existing bundle is never replaced as a side effect of re-running a command — remove it, or publish elsewher…`
- Row 4: `[CHANGED'] FAIL (1686ms): CHANGED': the export with the kept digest after the style changed returned {"status":"success","bundle_path":"D:\\wt\\g3\\target\\e2e-publish-out\\changed-1796929019959-120981\\bundle","audit_path":"C:\\Users\\<user>\\AppData\\Local\\spatial-ide\\audit\\publish.jsonl","rows":2000,"partitions":1,"total_bytes":942766,"manifest_bytes":9136,"style_hash":"sha256:bcb69b89523cea898cf9a883f1b8c…`
- Row 7: `[PB-E2] FAIL (3609ms): PB-E2: (i) FAILED: published_columns is "Columns published: id and the geometry only.", expected "Columns published: id, the geometry, and zone." ; passed: (ii) (iii) (iv) (v)`
- Row 9: `2026-12-10T19:16:11.173Z [E-REVEAL] FAIL (5587ms): E-REVEAL: an export has started (.publish-preparing is showing)`

Other step lines:
- Row 3: [OPEN] PASS (633ms); [APPROVED'] PASS (2307ms); [CHANGED'] PASS (296ms); [FILTERED'] PASS (3147ms).
- Row 4: [OPEN] PASS (635ms); [APPROVED'] PASS (2289ms); [TAKEN'] PASS (35ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte; [FILTERED'] PASS (3178ms).
- Row 7: [PB-E1] PASS (28205ms); [PB-E5] PASS (89ms); [PB-E3] PASS (2235ms); [PB-E4] PASS (3846ms).
The full lines are in the logs.

ROW 9
watch.ps1, whole (read from the file for this resend):
```
param([string]$Out,[int]$Limit=9000,[string]$Image='D:\wt-targets\g3\debug\spatial-ide-shell.exe',[int]$Pn=0,[string]$Stop='D:\wt-data\g3-e2e3-1210\t\STOP')
Add-Type -TypeDefinition @"
using System; using System.Collections.Generic; using System.Runtime.InteropServices; using System.Text;
public static class W {
  delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc p, IntPtr l);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  public static List<string> Of(uint want) {
    var r = new List<string>();
    EnumWindows((h,l) => { uint pid; GetWindowThreadProcessId(h, out pid);
      if (pid == want) { var sb = new StringBuilder(512); GetWindowText(h, sb, 512);
        r.Add((IsWindowVisible(h) ? "visible" : "hidden") + " '" + sb.ToString() + "'"); }
      return true; }, IntPtr.Zero);
    return r; }
}
"@
$t0=Get-Date
while(((Get-Date)-$t0).TotalSeconds -lt $Limit){
  if(Test-Path $Stop){ break }
  $ts=(Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ss.fffZ')
  if($Pn -gt 0){ $ids=@($Pn) } else {
    $ids=@(Get-Process -Name 'spatial-ide-shell' -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $Image } | ForEach-Object { $_.Id }) }
  if($ids.Count -eq 0){ Add-Content -Path $Out -Value "$ts no-process" }
  else { foreach($i in $ids){ $w=[W]::Of([uint32]$i); if($w.Count -eq 0){ Add-Content -Path $Out -Value "$ts pid=$i no-windows" } else { foreach($x in $w){ Add-Content -Path $Out -Value "$ts pid=$i $x" } } } }
  Start-Sleep -Seconds 1
}
Add-Content -Path $Out -Value ((Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ss.fffZ')+' watch-ended')
```
The title is read only when the window's pid equals the wanted pid (Pn is the try's override; the row used the image path).

stamp.mjs, whole:
```
import { spawn } from 'node:child_process';
import { appendFileSync } from 'node:fs';
const log = process.argv[2];
const stamp = (l) => appendFileSync(log, new Date().toISOString() + ' ' + l + '\n');
const child = spawn('npm run e2e:command-bar', { shell: true, stdio: ['ignore', 'pipe', 'pipe'], cwd: process.cwd() });
let bufs = { o: '', e: '' };
const feed = (k) => (d) => {
  bufs[k] += d.toString();
  let i;
  while ((i = bufs[k].indexOf('\n')) >= 0) { stamp(bufs[k].slice(0, i).replace(/\r$/, '')); bufs[k] = bufs[k].slice(i + 1); }
};
child.stdout.on('data', feed('o'));
child.stderr.on('data', feed('e'));
child.on('exit', (code) => {
  for (const k of ['o', 'e']) if (bufs[k]) stamp(bufs[k]);
  stamp('stamp: child exit code ' + code);
  process.exit(code ?? 1);
});
```

The try (try-out.txt, trywatch.txt): a -STA PowerShell under timeout 12 (dialog.ps1, which writes its own $PID to a file, then opens a SaveFileDialog titled `Name the new folder for the export`), pid 72192. The watch on that pid logged `visible 'Name the new folder for the export'` in each of 8 samples from 19:13:40Z to 19:13:47Z, among hidden windows. The dialog was gone afterwards. The watch worked, so row 9 went ahead.

Step lines of E-REVEAL and E-SLASH:
- `2026-12-10T19:16:11.173Z [E-REVEAL] FAIL (5587ms): E-REVEAL: an export has started (.publish-preparing is showing)`
- `2026-12-10T19:16:12.343Z [E-SLASH] PASS (1171ms): / pressed from the map focused the bar with / in it; / typed in the Filter section's input stayed there`

The watch, t-05-watch.txt (samples about 1.2 s apart; the 11 to 12 hidden empty-title windows per sample are left out here; only pid 51012's windows are read):
- 19:16:06.334 to 19:16:10.539 (five samples): visible 'Spatial IDE', visible '', hidden 'MSCTFIME UI', hidden 'Default IME'. No picker.
- 19:16:11.609Z: visible 'Name the new folder for the export'; visible 'Spatial IDE'; visible ''; two pairs of hidden MSCTFIME UI and Default IME. The picker is there after E-REVEAL's line (11.173).
- 19:16:12.817Z: the same set. This is the first sample after E-SLASH's line (12.343), and the picker is visible.
- 19:16:14.037, 15.351, 16.654 and 17.879Z: the same set, the picker visible.
- Of the 86 samples from E-REVEAL's line (19:16:11.173Z) to 19:18:05.9Z, 86 hold the picker visible (awk by timestamp over t-05-watch.txt); the last with the app is 19:18:05.816Z.
- After step 5's stop: `19:18:07.306Z no-process`, 08.328, 09.367, 10.382, 11.400 (five), then `19:18:12.425Z watch-ended`. STOP was made at 19:18:12 after more than two no-process samples. No such window is left; no spatial-ide-shell runs and nothing listens on 5180 or 9223.
- The picker made no folder: the porcelain is empty, the fixtures' sha256 list is identical, the fixtures folder has the same 33 top-level entries, and my tmp folder holds only .tauri, node-compile-cache, OptaneIconOverlay.ico and spatial-store-* folders. I list nothing of the user's own folders.

Every step line of row 9 (t-05-e2e-command-bar.log, verbatim, masked, cut):
- 19:15:54.241Z [OPEN] PASS (596ms): admitted; .working-canvas node stored for the identity checks
- 19:15:59.025Z [E-CTRLK] PASS (4784ms): Ctrl+K focused the bar; /lay, Tab, Enter flipped Layers' hidden; one layout.toggleLayers row; the map node is unchanged
- 19:16:01.778Z [E-SEARCH] PASS (2753ms): the plain text inspector listed its option on top of the map below the top bar, and ArrowDown then Enter flipped the Inspector; a label-only, upper-case text found Zoom to layer
- 19:16:02.879Z [E-HELP] PASS (1100ms): ? listed all 16 registry entries, every word and every chord label
- 19:16:05.586Z [E-BARFOCUS] PASS (2708ms): focus alone opened no list; Tab and Shift+Tab left the bar in one press; Escape closed the list, then returned the focus to the map region
- 19:16:11.173Z [E-REVEAL] FAIL (5587ms): E-REVEAL: an export has started (.publish-preparing is showing)
- 19:16:12.343Z [E-SLASH] PASS (1171ms): / pressed from the map focused the bar with / in it; / typed in the Filter section's input stayed there
- 19:16:13.740Z [E-FIELD] PASS (1396ms): /filter @zo listed the field names (1); Tab put "zone" in double-quoted and removed the @; the list closed
- 19:16:36.018Z [E-AND] PASS (22278ms): A 4.4% non-bg (unfiltered 16.5%); A and B on: 0.00%, Applied the exact AND text, card B's commit added exactly one record_step row, at ok (Console after card A's wait: "▾ Console — 256 actions (573 dropped: 545 of data requests, cancels and log lines; 28 of other entries)"; after card B's map settled: "▾ Console — 256 actions (798 dropped: 768 of data requests, …
- 19:16:53.253Z [E-REFUSE] PASS (17235ms): skp.filter_unknown_column shown by name in the bar; the cards and .filter-active unchanged; the map within 2 points (4.4% -> 4.4%)
- 19:17:00.124Z [E-TOOLONG] PASS (6870ms): card A (2098 bytes) admitted; card B refused skp.filter_too_long by name at 4209 combined bytes; A stays
- 19:17:07.876Z [E-ADV] PASS (7753ms): an expression beside a card that is on: the shell's line in the bar, nothing sent; the cards and .filter-active unchanged
- 19:17:20.256Z [E-PANEL] PASS (12379ms): with two cards, the panel's Apply left exactly one card holding its text; its Clear left none
- 19:17:50.544Z [E-SEL] PASS (30288ms): one feature selected with a Select click; the card switched off; the count is still 1
- 19:17:50.605Z FIXTURES PASS filter-zoned.parquet sha256 92ed800c...5112e46 (unchanged)
- 19:17:50.738Z stamp: child exit code 1
14 steps: 13 PASS, 1 FAIL.

Closing run (t-06-e2e-publish.log, rc 0; verbatim, cut):
- [OPEN] PASS (733ms): admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
- [APPROVED'] PASS (2795ms): summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/g3/target/e2e-publish-out/approved-1796930336301-948658/bundle", no credential needle)
- [TAKEN'] PASS (45ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte
- [CHANGED'] PASS (257ms): summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\g3\target\e2e-publish-out\changed-1796930339142-316413; audit pair intent+outcome refused, ApprovalRefused, shell-picker
- [FILTERED'] PASS (3760ms): filter_scope null under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak
Exe for the closing run: the same file by sha256 (fd18d8a5ab2b65ffd8234e8a3f4551fd4eae783838bb094dd617ff6613afc4f3) and time (19:15:40Z) as after row 9. The exe that now stands was built by row 9's launch, which ran with the row-9 patch applied to PublishPanel.tsx. So it is a build made under a mutated frontend source, not a build from a clean H. I did not check whether the binary embeds that frontend file (tauri dev may serve it through vite). The brief calls the same-file case good. The source at H is clean.

SESSION LOGS (t-02 to t-06-session-*): session-1796928875.log, session-1796929014.log, session-1796929960.log, session-1796930150.log, session-1796930332.log. None holds a ` warn ` or ` error ` line (grep over all five printed nothing).

STEPS 1 AND 6, AND DF
- Step 1 (t-01-before.txt, fx-before.txt, fx-sizes.txt): HEAD is H; the porcelain is empty; df C: 46742 MB available, D: 63701 MB. The four patch sha256 equal the table. No process with `spatial` in its name; 0 LISTENING rows on 5180 and 9223; no PAUSE file. All 100 fixture files (nested too) hashed; the top-level names and hashes equal fixtures-first-part.txt with none missing or new; the session log names are listed in t-01-before.txt.
- Step 6: no patch stands, the porcelain is empty (0), HEAD is H, `git diff --stat H` is empty. The fixtures' sha256 list after is identical to the one before (diff empty). The exe now in the target is fd18d8a5... of 19:15:40Z, built by row 9's launch under the mutated source (see above). Nothing was removed.
- df available MB at each boundary (C: / D:): before 46742 / 63701; row 3 start 46741 / 63701, end 46736 / 63586; row 4 start 46736 / 63581, end 46737 / 63581; row 7 start 46737 / 63581, end 46733 / 63668; row 9 start 46736 / 63667, end 46731 / 63684; closing start 46730 / 63683, end 46723 / 63679; final 46729 / 63679. Lowest C: 46723, lowest D: 63581. Both stayed above the 40960 and 30720 floors.

PROCESSES STOPPED (stopleft.ps1; each matched the brief's three conditions; full lines in stopped-NN.txt)
- Rows 3, 4, 9 and the closing run each left the suite's app running, so I stopped at once: cmd.exe (`npx tauri dev`), node.exe (npx), cmd.exe (`tauri dev`), node.exe (tauri cli), node.exe (vite), and spatial-ide-shell.exe.
- Row 3: 25560, 65560, 68144, 21536, 43900 (18:52:45 to :47Z); spatial-ide-shell.exe 71956 (18:54:34Z).
- Row 4: 15956, 70964, 38172, 54388, 82200 (18:55:13 to :15Z); spatial-ide-shell.exe 82776 (18:56:53Z).
- Row 9: 77816, 82696, 43772, 41084, 44004 (19:14:09 to :12Z); spatial-ide-shell.exe 51012 (19:15:49Z).
- Closing run: 69676, 79068, 67876, 30780, 29380 (19:18:44 to :47Z); spatial-ide-shell.exe 62764 (19:18:52Z).
- Row 7: nothing was stopped (stopped-04.txt does not exist, and post.sh's output for that run listed no process). Correction to my first draft, which wrongly listed processes for row 7.
- The step-5 wait loop and left-NN.txt were not used.

DEPARTURES FROM THE BRIEF
1. The placeholder hand-back, and the refused second hand-back (section "The hand-back").
2. Row 3's hold line wrapped the suite command in braces with a `date -u` inside; the brief says the command is its own step. Rows 4, 7, 9 and the closing run used the plain `&&` form.
3. After the closing run I ran post.sh, which tries `git apply -R` of the row-9 patch. It failed with "patch does not apply"; nothing changed and the porcelain stayed empty. A slip, not a stop condition.
4. To wait I ran a background loop on the existence of rc-NN.txt (a file my own command writes), in addition to the hold's own notice. It holds no file a run's script writes, but it is close to the "no watcher" rule.
5. The watch records every window of the process, hidden ones included (2079 lines); the report quotes only what matters.
6. No separate hold-granted time for rows 4 to 9; start-NN.txt is the prep time. Row 3's hold was granted 18:52:43Z.
7. For this resend I read my own logs and scripts in D:/wt-data/g3-e2e3-1210/t (stopped-04.txt, watch.ps1, dialog.ps1, try-watch.sh) and nothing else, and started nothing.
8. In my first draft I wrote "63567-ish" for the lowest D: figure; that was an estimate, replaced above by the logged 63581.

Warm-ups: none of the five runs needed one. No VOID. No stop condition was hit.

FILES READ
The four patches (via git apply and their sha256); D:/wt-data/m5a-series2-ref/fixtures-first-part.txt; D:/wt-data/g3-e2e2-1210/t/prep.sh, post.sh, copyout.sh, stopleft.ps1 (whole, before use); my own folder's logs, copies and session logs; the fixtures folder (names, sizes, sha256 only); the e2e:colour line of frontends/shell/package.json. I did not read the suite headers or the README beyond that. I read no transcript, OS temp file, background output file or the user's audit log.

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-phase-2-rows-3-4-7-9-and-the-closing-run-tester-report.md

Refusals: one call was refused. My second SubagentHandback call was refused with: "Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now." What gave it: the SubagentHandback tool, because my first call, the placeholder, had already been delivered.
