V0.2 SITTING ROWS: 1 left (R1); R1 build command recorded (the script's Before list and the CUT-STATE line name it; the run's own command line is not copied in what I could read); duration not recorded

Status: partial. The Bash tool is not available, so the two git commands were skipped (see Unresolved). The ADV-2026-11-26-01 ruling itself was not read, because the one file whose name has "adv-2026-11-26-01-" is the human's message approving it.

1. Rows not yet sat, or sat but not sighted (all paraphrase unless marked verbatim)
- R1, Part R. It is the only row the records name as not sat. Sources: ADV-2026-12-07-01 item 2 ("R1 is not sat. It is placed first in the human's next sitting, before any start of the app by the dev command."), in state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-01-r1-first-at-the-next-sitting-its-build-only-on-the-humans-word-the-rest-after-the-reset.md; and the human's block (vi) answer "part r: Hmmm… can't reach this page / localhost refused to connect… ERR_CONNECTION_REFUSED", in state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md.
  - Before list, from the script's section 5, Part R, "Before R1":
    - Use the normal build, not `npm run build:measure`.
    - "Build `npx tauri build --debug --no-bundle` and run the executable directly from `frontends/shell/src-tauri/target/debug/spatial-ide-shell.exe`". It says not to use `npm run tauri dev`, because the dev server binds a fixed port and a second start would fail.
    - Part H's 5 GB fixture (`parcels-5gb.parquet`) and Part A's 100k fixture must exist.
    - Build `target\debug\publish-bundle.exe` with `cargo build -p spatial-kernel --bin publish-bundle` from `C:\dev\spatial-ide`.
    - Show hidden items in File Explorer.
  - It needs the debug build and the executable run directly. It must not be started by the dev command. The "localhost refused to connect" answer matches the dev command's page not being reachable. That is my paraphrase, and the records do not say so in those words.
  - ADV-2026-12-07-01 item 2 adds a line to the R1 Before list: the debug build is made right before R1, and a start by the dev command after it replaces that build. I did not find that line in the script text I read; the ruling says it lands with the next script change.
- T6(c), declared-linestring.parquet: "recorded as not sighted" (ADV-2026-12-07-01 item 4). The human's block (vi) filing for T6(c) is an advisor-style note about an earlier log, not a sighting.
- AA3 and AA4 are sat, recorded as a deviation and a finding ("553 folders, the newest of 30 November"). Their read is placed after the reset (ADV-2026-12-07-01 item 3).
- Everything else in block (vi) is held for one later ruling, not left unsat. ADV-2026-12-07-01 item 1: the rows' marks, the new wordings, the requests and what is a finding are ruled "after the reset". PR 370's Part 2 and the shell half's Amendment 1 also wait (item 5).
- Rows the block (vi) filing does not mention. The records do not settle whether they were sat. Block (vi) is listed in the script (section 3 count) as P3 to P7, P1 degrees, T3/T5/T6, W (14), V1 to V3, Z (5), AA (5), AB (13), R1, item 40 and the Reset line. The filing has no answer by those ids for:
  - W1 and W12 onward, if any
  - V1
  - Z2 and Z5
  - AA1 and AA5
  - AB12 and AB13
  - P2, P(degrees) rows other than P1, and T1/T2/T4 (those belong to block iv)
  I did not check the Part definitions to confirm which ids exist, so treat this list as unconfirmed.
- Block order and minutes are in the script's section 2 table; the order of the rows left is R1 first, then the two items above.

2. Block (vi) filed whole, and the continuity block
- The filing's header says its text is "the copy the custodian saved by the Write tool when it was read (7415 bytes…)", that it reached the session "as pasted text, the whole message", and that one span is masked (the OS user name). ADV-2026-12-07-01 item 1: "The human's answers at block (vi) are filed whole and stand as their words." Source: state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md.
- Other answer files (names from the Glob):
  - 2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md
  - 2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-block-ii.md
  - 2026-12-06-the-humans-answers-at-the-sitting-block-iii.md
  - 2026-12-06-the-humans-answers-at-the-sitting-block-iv.md
  - 2026-12-06-the-humans-answers-at-the-sitting-block-v-step-358-and-step-68.md
  - 2026-12-06-the-humans-answers-at-the-sitting-block-vi.md
- state/CUT-STATE.md line 4, the continuity block's branches line (verbatim): "SITTING: D:/wt/sit-v02 (v0.2 7402b645, vi next)". This is stale against the records. The ledger line "ADV-2026-12-06-32 item 1" in the same file says the folder moved from 7402b645 to 2e3cb4a0, and block (vi) was sat afterwards.

3. The R1 build
- Command, verbatim from the script (section 5, Part R, Before R1): `npx tauri build --debug --no-bundle`. The executable then runs from `frontends/shell/src-tauri/target/debug/spatial-ide-shell.exe`. The second build, `cargo build -p spatial-kernel --bin publish-bundle`, is in the same list.
- CUT-STATE ledger (the 1206x line, "ADV-2026-12-06-32 item 1") says "the two builds of Part R's Before list, each in its own shared hold, rc 0; D: free 59441 MB before, 58974 MB between, 58864 MB after (logs in D:/wt-data/sitprep-1206b)". That is paraphrase of it. No duration is recorded in what I read; the logs are in D:/wt-data, which I was told not to read.
- Loss of the build: ADV-2026-12-07-01 item 2: the tester's one start, made with the dev command, "writes its build to the same path" by the custodian's reading. "The cause is not proven."
- How the human was told it was ready: not recorded in what I read. ADV-2026-12-06-35 (opening line) says the advisor tells the human "what the one start showed". Its items say both builds ended without error and the folder is at the merged tip.
- The word the human types to ask for the rebuild: none named. ADV-2026-12-07-01 item 2 says the build is made again "only on the human's word, which I ask for in my note to them". Until then "nothing of this project builds or starts there". My Grep for "rebuild" in the script found no match.
- Earlier build of the folder (ledger lines 1126g/1126h, CUT-STATE): npm ci in both folders, the viewer's build, the shell's build and the shell crate's cargo build. The first cargo build stopped with rc 101 because `src/generated/NOTICE.txt` was missing, a fresh checkout needing the shell's `npm run build` first. The second run did that and cargo build; both exit 0, the last at 2026-11-26T20:45:03Z. The script's start paragraph says the same. It is a different build from R1's debug build.

4. What stops while the human sits
- CUT-STATE ledger text citing ADV-2026-11-26-01 item 5 (not the ruling itself): "The human may sit a part from D:/wt/sit-v02; while they sit, nothing of this project builds, tests or starts the app (ADV-2026-11-26-01 item 5)." Also, ADV-2026-11-26-15 item 4 lifted the hold on merges of held pieces once the checkout stood.
- Later rulings:
  - ADV-2026-12-06-35 item 1: no second start in the sitting folder by this project. The human may ask for one or start it themselves.
  - ADV-2026-12-07-01 item 2: nothing builds or starts in the folder until the human's word on the build.
  - ADV-2026-12-07-01 item 6: before the human sat, the custodian stopped its own commit gate and its process tree.
- What the custodian needs at the end of a part: the human's answers typed in the custodian's session, each led by its row id, per the script's section 1, "Where you type an answer". The custodian files the messages as typed and writes the result logs from them. Wording answers may be in the human's own words, "yes", or "accepted as it stands". I did not find a separate "end of a part" requirement beyond this.

5. Script path
C:/dev/spatial-ide/state/drafts/sitting-script-2026-11-24.md

Files read, and which part
- state/drafts/sitting-script-2026-11-24.md: lines 1 to 282 in full; Grep of R1/rebuild/debug build/section headings; Part R, lines 1175 to 1194. Not read: lines 283 to 1174 and 1195 to 1261 beyond the Grep hits.
- state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-01-r1-first-at-the-next-sitting-its-build-only-on-the-humans-word-the-rest-after-the-reset.md: whole.
- state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md: whole.
- state/directives/2026-11-26-the-humans-message-adv-2026-11-23-34-and-adv-2026-11-26-01-approved-two-additions-release-v0-2-into-main-once-the-architect-reads-what-assumes-main-two-text-id-lab-facts.md: whole.
- state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md: lines 1 to 12 (the approval).
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-35-no-second-start-in-the-sitting-folder-its-start-void-finding-d-the-three-ways-the-shell-half-its-own-node.md: Grep hits only (this file was not on your list; it came from a Grep on ADV-2026-12-06-32).
- state/CUT-STATE.md: line 4; lines 1228 to 1249; lines 3670 to 3680 (the sit-v02, ADV-2026-12-06-32 item 1 and ADV-2026-12-06-35 lines); lines 4568 to 4581 (read by mistake, nothing to do with the sitting); Grep hits for the other terms.
- Not read: the ADV-2026-11-26-01 ruling itself, the ADV-2026-12-06-32 draft in state/consults, the other answer files, the cut-archive, any transcript, anything on D:.

Unresolved
- Git was not run, because Bash is not available. The commit list for the script and the "docs: the sitting's checkout built" commit's ledger lines are therefore not read. The CUT-STATE ledger lines 1232 to 1246 and 1247 are what stand in for them.
- The build's duration, the way the human was told it was ready, and the typed word for the rebuild are not recorded in what I read. The word may be in the advisor's note to the human, which is not in the repository files I read.
- Which block (vi) rows were never sat is not settled by the records I read.
- Whether the R1 Before list's new line has landed in the script. It was not seen in the Part R text.

REPORT PATH: state/consults/2026-12-16-v0-2-sitting-rows-left-and-the-r1-build-evidence-reader.md (no file written)

The refusal of the one call: Bash call (the git log command) was refused: "Error: No such tool available: Bash. Bash is not among the tools available here. Continue with the tools you have." It was refused because the tool is not available in this run. No other call was refused.
