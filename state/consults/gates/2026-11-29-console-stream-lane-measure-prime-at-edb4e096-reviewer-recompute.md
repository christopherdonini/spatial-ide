*Filed by the custodian: the hand-back of the reviewer's recompute of MEASURE's JSON at edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a (the console form's §9.2 and Amendment 9 item 9), read at main 3d8951d895cc413327f7de7472d375802dbdfafe in the read checkout D:/wt/read-1129y. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-29T22:05:10Z and received at 2026-11-29T22:12:33Z (date -u). By the facts script, its records run from 2026-11-29T22:05:03Z to 2026-11-29T22:11:14Z, 66 on claude-opus-5-5; its calls: Bash 52, Read 22, Grep 4, SubagentHandback 1; 26 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked. 12605 bytes, sha256 f2edeaf9d72f40bbca5a7f6b6e7ca9e5049b8412983c6e704d692b4c4b4f2b1a. It is no gate verdict and takes no gate-log row. Its words are the reviewer's.*

---

RECOMPUTE: MEASURE' at edb4e096: agrees; settled 24 of 24; Y 264 (filter-zoned.parquet, 1024x640); X 224; P0 over B 2 to 3; S7 none; findings 1 — cut/console-stream-lane @ edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a

This is a recompute, not a gate verdict, and it takes no gate-log row. I made no writes of any kind. The form and rulings were read at D:/wt/read-1129y, main 3d8951d895cc413327f7de7472d375802dbdfafe.

## 0. Preconditions
- C:/dev/wt/console67: HEAD is edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a, the branch is cut/console-stream-lane, and the porcelain status is empty.
- The JSON in the worktree and the copy D:/wt-data/console67/ms3-1129/ms-05-out-console-measure-1795984258648.json are both 21325 bytes with sha256 44515e9953a89cd6ffcba7b6f5384f972c760ec5dd00a336a23606f82fbf94d6, so they are identical. Everything below is recomputed from the copy.
- ms-06-session-session-1795984011.log has sha256 37dece0805dfdb3d46e177fdf02056859610dd20b50da6dc678eb048ad7934e6, which matches the tester report.

## 1. The label's grammar (frontends/shell/e2e/console.mjs @ edb4e096)
Paraphrase:
- `parseConsoleLabel` (:245-251) matches `Console — N actions`, optionally followed by `(D dropped: S of data requests, cancels and log lines; O of other entries)`. The match is anchored at the end, so the leading ▸/▾ does not matter. Missing groups count as 0.
- N is the held count. D, S and O are the total, stream-kind and other-kind drops.
- `count` is null unless D = S + O (:249). total = N + D (:250).
- B is read at the 2nd animation frame after the settle with no condition (:977). It must show S > 0 (:980).
- P0 is the first frame reading whose N + O ≥ B.N + B.O + 2 (:983, condition in `labelAtFrames` :896-899).
- `streamAdded` = P1.S − P0.S. `otherAdded` = (P1.total − P0.total) − streamAdded (:993).
- Asserted per run: settled (:990), Δtotal > 0 (:992) and inner size = window (:975, S8 throw).

## 2. Each run, recomputed by node from the labels
Column key: S0 is S at P0; ΔS and Δt−ΔS run from P0 to P1; "suite" is streamAdded/otherAdded from the JSON; P0−B is (N+O at P0) − (N+O at B), and the wait's condition (≥ 2) is met in every row; A means all four labels (b, p0, p1, final) parse with D = S + O, Δtotal > 0, and the run settled.

| # | dataset | window | n | S0 (>0) | ΔS | Δt−ΔS | suite | same | P0−B | A |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | filter-zoned | 1280x800 | 1 | 595 y | 224 | 1 | 224/1 | y | 2 | y |
| 2 | filter-zoned | 1280x800 | 2 | 820 y | 223 | 0 | 223/0 | y | 3 | y |
| 3 | filter-zoned | 1280x800 | 3 | 1043 y | 224 | 1 | 224/1 | y | 2 | y |
| 4 | filter-zoned | 1024x640 | 1 | 1268 y | 263 | 0 | 263/0 | y | 3 | y |
| 5 | filter-zoned | 1024x640 | 2 | 1531 y | 264 | 1 | 264/1 | y | 2 | y |
| 6 | filter-zoned | 1024x640 | 3 | 1796 y | 263 | 0 | 263/0 | y | 3 | y |
| 7 | filter-zoned | 1366x768 | 1 | 2059 y | 204 | 1 | 204/1 | y | 2 | y |
| 8 | filter-zoned | 1366x768 | 2 | 2263 y | 204 | 1 | 204/1 | y | 2 | y |
| 9 | filter-zoned | 1366x768 | 3 | 2467 y | 204 | 1 | 204/1 | y | 2 | y |
| 10 | filter-zoned | 1920x1080 | 1 | 2671 y | 184 | 1 | 184/1 | y | 2 | y |
| 11 | filter-zoned | 1920x1080 | 2 | 2855 y | 184 | 1 | 184/1 | y | 2 | y |
| 12 | filter-zoned | 1920x1080 | 3 | 3040 y | 183 | 0 | 183/0 | y | 3 | y |
| 13 | 100k-happy-path | 1280x800 | 1 | 3224 y | 87 | 0 | 87/0 | y | 3 | y |
| 14 | 100k-happy-path | 1280x800 | 2 | 3311 y | 88 | 1 | 88/1 | y | 2 | y |
| 15 | 100k-happy-path | 1280x800 | 3 | 3399 y | 88 | 1 | 88/1 | y | 2 | y |
| 16 | 100k-happy-path | 1024x640 | 1 | 3487 y | 88 | 1 | 88/1 | y | 2 | y |
| 17 | 100k-happy-path | 1024x640 | 2 | 3575 y | 88 | 1 | 88/1 | y | 2 | y |
| 18 | 100k-happy-path | 1024x640 | 3 | 3664 y | 87 | 0 | 87/0 | y | 3 | y |
| 19 | 100k-happy-path | 1366x768 | 1 | 3751 y | 76 | 1 | 76/1 | y | 2 | y |
| 20 | 100k-happy-path | 1366x768 | 2 | 3828 y | 75 | 0 | 75/0 | y | 3 | y |
| 21 | 100k-happy-path | 1366x768 | 3 | 3903 y | 76 | 1 | 76/1 | y | 2 | y |
| 22 | 100k-happy-path | 1920x1080 | 1 | 3980 y | 63 | 0 | 63/0 | y | 3 | y |
| 23 | 100k-happy-path | 1920x1080 | 2 | 4044 y | 63 | 0 | 63/0 | y | 3 | y |
| 24 | 100k-happy-path | 1920x1080 | 3 | 4107 y | 64 | 1 | 64/1 | y | 2 | y |

**Viewport.** The JSON does not record the inner size. It is proven by the absence of an S8 throw: `stopped` is null and the step printed PASS.

**P0 over B.**
- It is 2 in 15 runs and 3 in 9 runs. The wait's condition (Amendment 9 item 3; ADV-2026-11-29-12 item 2 (b): at least B's N + O plus 2) holds in all 24.
- In every run, P0−B = 3 goes with otherAdded = 0 and P0.S = B.S + 1, and P0−B = 2 goes with otherAdded = 1 and P0.S = B.S. In other words, the close_dataset and one stream entry landed before P0 in those 9 runs.
- From B to P1, the other kind grew by exactly 3 in all 24 runs. From B to P1, ΔS is constant within each cell: 224, 264, 204, 184, 88, 88, 76, 64.

**The other fields.**
- `p0Readings` is 1 or 2; `p0Ms` runs from 5 to 43 (harness readings).
- `a1` = `otherAdded` in all runs.
- `names` holds only `close_dataset` and `toggle`, with no `binding_data_plane_attach`. names.length = a, toggles = a − a1, and the close_dataset count = a1 in all runs.
- For `a` and `L`, my recompute of a = (N2−N0)+(O2−O0) and L = min(N2, a + min(128, S2−S0)) from `p0` and `final` matches in all runs. a is 2/3 on filter-zoned and 5/6 on 100k; L is a+128 on filter-zoned and a+ΔS on 100k.
- `final` has the same S as P1 in all runs.
- None of these changes a figure: Y and X come from streamAdded alone.
- `stopped` is null and `stoppedRun` is null. `fixtures` and `fixturesAfter` are identical: both files have the same sha256, which is also listed in the tester's ms-07 lists.

## 3. Rule W as amended (applied to 24 runs: all settled, all with S > 0 at P0)
- **Step 1.** Y = 264, from filter-zoned.parquet at 1024x640, run 2 (#5). It is the only run at that value. X = 224, from filter-zoned.parquet at 1280x800, runs 1 and 3.
- **Step 2** (Amendment 1's New). No run stopped under S7. Other-added from the open's own entries is recorded (0 in 9 runs, 1 in 15) and enters neither Y nor X.
- **Step 3.** Y ≥ 100, so the first form applies: ⟨H⟩ = "two hundred".
- **Step 4** (Amendment 3's two phrases in place). ⟨FIGURE⟩, filled by script from the form's own lines:
  `In the app-window tests one first look of a file of 2,000 features, with the page the app draws in set by the test to 1024 by 640 pixels, added at least 264 entries of the first kind; with the page set to 1280 by 800, the content area the app's window asks for when it opens, at 100% display scaling, at least 224.`
  - The "2,000" is §3, from `kernel/tests/manual_walkthrough_fixtures.rs:621` @ edb4e096 (`features: 2_000`).
  - "1280 by 800" is in `src-tauri/tauri.conf.json` @ edb4e096 (width 1280, height 800).
- **Step 5.** r = 128/264 = 0.485. That is the row 0.33 < r < 0.5, so ⟨FRACTION⟩ = "less than half of". "only" is kept in K1 and K2.
- **Check against the suite.** Y agrees with ms-04-suite.log line 20, verbatim: `[MEASURE'] PASS (225340ms): 24 runs, 24 settled; largest stream-added 264; per-run figures and labels in out/console-measure-<ms>.json (rule W is applied by the custodian's script, not here)`
- **P5** (Amendment 1's New) holds: other-added is 0 or 1, every one a close_dataset; there is no attach; and filter-zoned at 1280x800 gives 224, 223 and 224, all ≥ 220.

**K1 and K2, filled.** Both are built by node from form lines 199 and 208, with the `> "…"` blockquote marks stripped. K2's last sentence is replaced by Amendment 1 (c)'s New, as ADV-2026-11-22-30 item 1 approves it. Only the placeholders are replaced. The sha256 values are over the text with no trailing newline.

K1 (82ff4db3d83d2bd579037c078fa8112b6b855572f768889146e087f27ed13d9c):
`67. **The Console keeps its newest 128 data requests, cancels and session-log lines apart from its newest 128 other entries, so of a load's traffic it shows only the newest 128 entries, less than half of one load of the size given below.**`

K2 (77f1668ca90d6785bd3749e8010ba7b25c1508bc81f72e182c8dfe4babbd39ef):
`The Console keeps two kinds of entry apart. Data requests (the viewport_query rows), cancels (the cancel rows) and the app's lines to the session log (the binding_log_session_event rows) are one kind; every other entry is the other kind. It keeps the newest 128 of each kind. When a kind is full, each new entry of that kind drops that kind's oldest one, and the Console's label shows how many entries were dropped and how many of them were of each kind. When the first data load of a view completes (after an open, an Apply or a Clear, for example), the map asks for tiles of that view. Each tile is asked for in a request of its own, and each request is an entry of the first kind. When a tile's load ends, other than by a cancel the app makes (after your Cancel, for example), the app writes a line to the session log, and that write is an entry of the first kind too. Panning and zooming ask for tiles in the same way. One load of a view can add more than two hundred entries of the first kind. In the app-window tests one first look of a file of 2,000 features, with the page the app draws in set by the test to 1024 by 640 pixels, added at least 264 entries of the first kind; with the page set to 1280 by 800, the content area the app's window asks for when it opens, at 100% display scaling, at least 224. Keeping the two kinds apart costs this: of a load's traffic the Console keeps only the newest 128 entries, where one list of 256 shared by both kinds could keep 256, so it shows less than half of one load of that size, and a load can drop the data requests, cancels and log lines before it, the request that an Apply or a Clear sent among them. A load drops none of the other entries: the steps you recorded and your other actions stay until 128 newer entries of their own kind are recorded. Only the entry leaves the Console: the request was already sent, and a recorded step stays in the session's history. A group of entries you have opened closes again when its first entry is dropped. When the entries that separate two runs of the same entry are dropped and both runs are still kept, the two runs show as one group, which is closed unless the earlier run was a group you had opened.`

## 4. What the JSON cannot show
- **Y and X** rest only on the labels, which the JSON records. No figure rests on unrecorded data.
- **Unrecorded, but no figure depends on it:**
  - which entry was the third one before P0 in the 9 runs with P0−B = 3 (inferred to be the close_dataset; the reading after P1 does not read entries before P0, per ADV-2026-11-29-12 item 3);
  - which events caused each stream entry from P0 to P1 (the constant B→P1 ΔS per cell suggests no stray stream entries, but that is a reading, not a proof);
  - the inner size and the device pixel ratio (the inner size is proven by the absence of the S8 throw; the device pixel ratio stays unrecorded, as Amendment 3 says);
  - the fixtures' feature counts (the JSON holds their hashes only).
- **The warm-up** is not in the JSON, but it reached S > 0:
  - LABEL' ended at `▾ Console — 162 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)` (ms-04 line 18, verbatim span).
  - Run 1's B is 163/595, which is 162 plus the drawer's close, so no warm-up open ran, since an open adds at least 2 entries of the other kind.
  - The session log shows 24 distinct datasets framed between `startedAt` and the file's timestamp.
- **The splits are exact under §6:** S > 0 at every B and every P0.

## 5. Findings
**Correctness (ruled text; words only; the correction changes no code; for the advisor — no words proposed).**
1. ⟨FRACTION⟩ comes from Y alone (rule W step 5), but K1 refers to "one load of the size given below" and K2 to "one load of that size", and ⟨FIGURE⟩ now gives two sizes: 264 at 1024x640 and 224 at 1280x800.
   - At 224, r = 128/224 = 0.571, and the table's row for that is "a little more than half of". Read against ⟨H⟩ ("more than two hundred"), any load of 201 to 255 entries is also shown at more than half.
   - So "less than half of" holds only for the 264-entry load. At the app's own window size, which ordinary use reaches, it is untrue on a natural reading of either sentence.
   - The cause: Y moved off 1280x800 (at the filed 220, Y and X were the same figure).
   - Commit 4, made by rule W, will carry this unless the advisor rules otherwise.

**Evidence:** none. **Documentation:** none.
