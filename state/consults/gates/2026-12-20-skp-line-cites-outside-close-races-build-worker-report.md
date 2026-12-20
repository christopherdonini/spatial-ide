CITES PIECE BUILD: PUBLISHED bea1c3ddc87e878643809e7d7ea04dd17ea38547; base d986d82c64535ff7926e96991824ff201c7d23ca; commits 1; files 8; +18/-16; repointed 12 of 12; left unchanged 0; fmt root exit 0; fmt src-tauri exit 0; comments-only exit 0; cites exit 0

Model: Sonnet 5.5 (per the harness note; no file opened to confirm). No override. No handoff received or produced.

Table (k, file/line at B, old cite, C, cited path+line at C, item, at B, new words). Where a comment already named its item, only the line number went.
1. App.tsx 715; `kernel/src/skp.rs:1136`; C=a955beeb292b5cc7d2635272b849ec68cf16ad1e; kernel/src/skp.rs 1136 at C; fn `terminal_detail_of`; at B same fn in kernel/src/skp.rs; new: `(`terminal_detail_of` in `kernel/src/skp.rs`)`. Rewrapped the 3 lines it stood on.
2. App.tsx 755; `kernel/src/skp.rs:731`; C=7734b2903b9b67811b71feead6a506abd9fdb874; skp.rs 731 at C; `DatasetHandle::mint()` call in open; at B same call; new: `kernel/src/skp.rs`'s `DatasetHandle::mint()`.
3. App.tsx 1761; `candidateArmSession.ts:311`; C=572bb917d93dd759196be47ddd218762abae1810; frontends/shell/src/residency/candidateArmSession.ts 311 at C; the doc comment of `startCandidateArmSession`; at B same function; new: `candidateArmSession.ts`.
4. tileViewportStreamManager.ts 982; `kernel/src/skp.rs:797-803`; C=1176a4833298df8023407659f47470cfc185870f; skp.rs 797-803 at C; the live-generation check in `viewport_query` that returns `engine.source_changed`; at B it is `require_live` in `viewport_query_mint` (refactored out of `viewport_query`; same comment heading "A ticket is refused under an invalidated generation" is still there); new: `viewport_query_mint`'s `require_live` in `kernel/src/skp.rs`. One line added.
5. tileViewportStreamManager.test.ts 1725; same cite, same C, same item; new: same words. One line added.
6. liveTicketSet.ts 77; `tileViewportStreamManager.ts:316`/`:324`; C=a955beeb292b5cc7d2635272b849ec68cf16ad1e; 316 held `RETRYABLE_ENGINE_CODE`, 324 held `isRetryableRefusal` (both already named); both at B; new: `(`tileViewportStreamManager.ts`)`.
7. pool_poll.rs 12; `kernel/src/skp.rs:317-319`; C=b3a25b62e4d8da00386f52f37b831eb7929855ec; `SkpHost::catalog()` (already named); at B `pub fn catalog`; new: `(`kernel/src/skp.rs`)`. The `kernel/src/lib.rs:181` cite on the same line is untouched.
8. lib.rs 135; `AI_DEVELOPMENT.md:147`; C=ed016406aafa924a0dbe96cb890cf9cebc973834; AI_DEVELOPMENT.md 147 at C, the "Never block or pump inside Tauri's `setup()`" bullet; at B it is in governance/AI_DEVELOPMENT.md (MOVED.tsv, a8ae51d9d0a7); new: `AI_DEVELOPMENT.md`. The path is kept as the comment gives it, which leaves it said twice in the sentence.
9. lib.rs 435; same cite, same C and item; new words as in 8.
10. lib.rs 518; "constructed at `:271`"; C=da9fd5b73eeb11eb981563b3155f5bf816a41d8b; lib.rs 271 at C = `let host = Arc::new(SkpHost::new(...))` in `.setup`; at B `SkpHost::new` in `setup` (line 382 of the same file); new: "the `SkpHost` from `setup()`'s `SkpHost::new`". Rewrapped 3 lines.
11. admission_p4_corpus.rs 417; `kernel/src/skp.rs:1073-1077`; C=df31363d1fdfa6075566c347d62e6b54599de917; the `class: match identity.source()` arms in `describe_dataset`; at B same match in `describe_dataset`; new: "is the `class` match in `describe_dataset` in `kernel/src/skp.rs`."
12. no_generation_in_persisted_artifacts.rs 8; `kernel/src/skp.rs:259`; C=fa373f237ebfa9a3af8a5eb622fc439fa758fa5a; the doc comment on the generation registry naming `dataset_session_generation` as the term of art (already named); at B same doc comment; new: `(`kernel/src/skp.rs`)`.

Cited lines at C (fences), the ones with something to read:
```
1136: pub fn terminal_detail_of(e: &EngineError) -> String {   (a955beeb, line 1136 is the fn)
```
Paraphrase for the rest: the bodies I read at C are those listed above (skp.rs 731 at C is the `DatasetHandle::mint()` line; 797-803 is the `live_or_mint(...).is_none()` SourceChanged return; 317-319 is `pub fn catalog`; 1073-1077 is the `IdSource` match; 259 is the `dataset_session_generation` term-of-art line). Exact lines were printed in my session; I did not save them verbatim into w. The gate should read them with `git show <C>:kernel/src/skp.rs`.

Commit: bea1c3ddc87e878643809e7d7ea04dd17ea38547 `docs: comments: stale line cites repointed by item, with no line number (skp-line-cites-outside-close-races)`. Numstat (B...HEAD): 1/1 admission_p4_corpus.rs; 5/5 src-tauri lib.rs; 1/1 pool_poll.rs; 5/5 App.tsx; 1/1 liveTicketSet.ts; 2/1 tileViewportStreamManager.test.ts; 2/1 tileViewportStreamManager.ts; 1/1 no_generation_in_persisted_artifacts.rs. Total +18/-16, 8 files. Diff whole is in w-11.log under D:/wt-data/skpcites-1220/w (not pasted in full here; it is 8 small hunks as listed).

Checks (all foreground, logs in D:/wt-data/skpcites-1220/w):
- Step 1: w-01.sh -> w-01.log, all twelve `CITE k AT B: present`.
- Step 2: `cargo +1.100.0 fmt --all --manifest-path D:/wt/skpcites-1220/Cargo.toml -- --check --color never` w-02.log `rc=0`; `cargo +1.100.0 fmt --manifest-path D:/wt/skpcites-1220/frontends/shell/src-tauri/Cargo.toml -- --check --color never` w-03.log `rc=0`.
- Step 4: same two fmt: w-04.log, w-05.log `rc=0`; `node D:/wt-data/skpcites-1220/w/check-comments.mjs D:/wt/skpcites-1220 <B>`: w-06.log `added 18 removed 16 non-comment 0 files out of scope 0` / `COMMENTS-ONLY: PASS` / `rc=0`.
- Step 6 (head): fmt w-07.log, w-08.log `rc=0`; check-comments `head` w-09.log same lines, PASS, rc=0; numstat w-10.log as above; full diff w-11.log; `CITE k AT HEAD: gone` for all 12 (w-12.log); `node D:/wt/skpcites-1220/scripts/plan/verify-cites.mjs` w-13.log: `verify:cites PASS — every rooted (in-tree) path:line reference across 6089 file(s) resolves. (312 loose reference(s) advised above.)` rc=0.
- Publish: push in its own call; `ls-remote` shows bea1c3ddc87e878643809e7d7ea04dd17ea38547 on refs/heads/cut/skp-line-cites-outside-close-races; `git status --porcelain` empty.
- Floors: /c above floor and /d above floor, before step 1 and at the end.

Pre-gate four classes: (1) cross-module: comments only; the cited items were each found by name in kernel/src/skp.rs at B (`terminal_detail_of`, `DatasetHandle::mint`, `viewport_query_mint`/`require_live`, `catalog`, `describe_dataset`, `dataset_session_generation`) and `SkpHost::new` in src-tauri lib.rs. (2) Completion claims: each tied to a log above. (3) No user-facing message touched. (4) No required test applies (comments only; no test run).

Departures/notes:
- Cites 4 and 5: the item now sits in `viewport_query_mint`/`require_live`, not `viewport_query` as at C; I named the present location. The gate may judge that item mapping.
- Cites 8 and 9: dropping only the line number leaves `AI_DEVELOPMENT.md` named twice in one sentence, as the brief's "keep the path" requires.
- Cite 10: the form says cite is "constructed at `:271`"; I wrote "from `setup()`'s `SkpHost::new`" (the item at C was that constructor call).
- Extra rewrap beyond the cite word in cites 1, 4, 5, 10 (comment lines only, to stay near 100 columns); the lines the repoint lengthened in 2, 3, 6, 7, 11, 12 were not lengthened.
- The tail of verify-cites listed 312 loose references (advisory, pre-existing); exit 0.
- Out of scope, noticed and not done: the form already names origin.rs line 10; pool_poll.rs other line cites (`kernel/src/lib.rs:181`, engine/ cites).

REPORT PATH: state/consults/gates/2026-12-20-skp-line-cites-outside-close-races-build-worker-report.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the worker's report for the build of `skp-line-cites-outside-close-races`, whole as it arrived, its lines without the two-space indent the message frame adds (7531 bytes, sha256 8b9bcdf83a463dc0a3df535d95f71f06047faafe53e38be91465ef1ff1ccf62a). The worker a30eb5e4ec8ed1872, claude-sonnet-5-5 alone by the facts script, Bash only, its calls from 2026-12-20T07:54:22Z to 2026-12-20T07:59:30Z; the main checkout is named in the commands of its calls 1, 2, 3, 4 (the fetch, the base check and the worktree add its brief set) and after them only as the shell's working folder (24 calls). The custodian's check of its excerpts against its folder D:/wt-data/skpcites-1220/w (its 17 files), the diff and the eight files at the base and at the piece: 1 non-empty lines in 1 plain fences: 0 appear byte for byte as whole lines of those files, and 1 in none of them. Two departures from its brief, recorded here: the cited lines at the commits that wrote the cites are given whole in a fence for one cite only, and the diff is not pasted whole (it is in its log w-11.log). The reviewer's build gate (finding D1) finds that its format-check logs name no command; for the format check at the piece: PR 462's CI job `cargo fmt --check (workspace and src-tauri)` of the workflow Rust fmt ran at bea1c3ddc87e878643809e7d7ea04dd17ea38547 twice, run 50599407650 (pull_request) and run 50599203255 (push), conclusion success each.*
