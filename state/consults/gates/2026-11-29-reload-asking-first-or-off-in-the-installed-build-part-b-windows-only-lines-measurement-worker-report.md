# The reload keys' Part B at 24c8d76b: the two dependency lines under a Windows-only table, measured in the working tree and restored (ADV-2026-11-29-14 item 4), the worker's report

*Filed by the custodian beside the reviewer's read part (`state/consults/gates/2026-11-29-reload-asking-first-or-off-in-the-installed-build-part-b-reviewer-read-part.md`): the worker's hand-back for the one measurement ADV-2026-11-29-14 item 4 asks for. It is not a change: the two lines were moved under `[target.'cfg(windows)'.dependencies]` in the working tree of D:/wt/keys at 24c8d76b0640dd366788da990e0ad5413de995c5, cargo tree was run with --locked and --offline in a shared hold, and the file was restored; nothing was committed. Which form the lines take is the human's (its items 1 and 7). By the facts script, the worker (claude-sonnet-5-5)'s records run from 2026-11-29T17:25:43.472Z to 2026-11-29T17:26:46.480Z (20 on claude-sonnet-5-5); its tool calls were 20 Bash, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 10 by cwd (cwd: the main checkout only as the working folder its shell started in). Its hand-back is below as received, with the harness indent removed: 4905 bytes, sha256 deb0dd642e294192e15b9b7d3bb44e3cfc2854de5f1bf70d917624eed9d77186. Its outputs are in D:/wt/keys-logs (km-01 to km-05), outside the repository; km-05-hashes.txt, 2470 bytes, sha256 823bdc0a9e91ddfee7c0a0f16202c909b95af5d19a163c7b7d517dbd51a8868f, holds their hashes.*

---

MEASURED: locked accepted; host equal; all equal; linux equal; macos equal; shell has both on Windows yes

Model: Sonnet 5.5, no override. No handoff received or produced.

Step 1 (km-01-before.txt)
- HEAD was 24c8d76b0640dd366788da990e0ad5413de995c5 and the porcelain was empty.
- df -m: C: 41630 MB free, D: 68064 MB free. Both are above the floors.
- sha256 Cargo.toml 2c60ad6ef140d72034b2c56a2c8f5daf5d064fea20de7c9b0a9125a3fbb04199
- sha256 Cargo.lock e6f1868de0576b49ced0193a5207f9e4f424295ab387db774753ba1225c0bf3c

Step 2 (km-02-move.js, exit 0). `git diff` whole, in km-02-move.diff:
```
@@ -69,8 +69,6 @@ hex = "0.4"
 # The reload keys' Part B (`src/webview_chrome.rs`): ... Default features.
-webview2-com = "0.38"
-windows-core = "0.61"
 
 spatial-kernel = { path = "../../../kernel" }
@@ -110,3 +108,7 @@ tokio = { version = "1", features = ["macros"] }
 [profile.dev.package.libduckdb-sys]
 debug = false
 opt-level = 2
+
+[target.'cfg(windows)'.dependencies]
+webview2-com = "0.38"
+windows-core = "0.61"
```
The diff header lines are omitted here. The comment stayed where it was.

Step 3 (one shared hold, km-03-resolve.sh; the hold exited 0)
- Every command was `cargo tree --locked --offline` with CARGO_TARGET_DIR=D:/wt/keys-target. Every exit code was 0 and every stderr was empty (0 bytes).
- `-e features` (host)
- `-e features --target all`
- `-e features --target x86_64-unknown-linux-gnu`
- `-e features --target aarch64-apple-darwin`
- `-e normal --depth 1` (host)
- Lockfile check: `git diff --quiet -- Cargo.lock` exited 0, so cargo left the lockfile as it stands.

Step 4 (km-04-norm.sh; new log against the base outputs rb-05 to rb-08)

| Target | Base lines | New lines | Diff |
|---|---|---|---|
| host | 1294 | 1294 | empty |
| all | 2671 | 2671 | empty |
| linux | 1510 | 1510 | empty |
| macos | 1393 | 1393 | empty |

The four diffs are whole and empty (0 bytes), in km-04-diff-{host,all,linux,macos}.txt.

Depth-1 host tree, the shell package's lines (verbatim):
```
spatial-ide-shell v0.1.0 (D:\wt\keys\frontends\shell\src-tauri)
├── getrandom v0.3.4
├── hex v0.4.3
├── serde v1.0.229
├── serde_json v1.0.151
├── spatial-data-plane v0.0.0 (D:\wt\keys\protocol\data-plane)
├── spatial-engine v0.0.0 (D:\wt\keys\engine)
├── spatial-kernel v0.0.0 (D:\wt\keys\kernel)
├── spatial-renderer v0.0.0 (D:\wt\keys\renderer)
├── spatial-skp v0.0.0 (D:\wt\keys\protocol\skp)
├── tauri v2.11.5
├── tauri-plugin-dialog v2.7.2
├── tauri-plugin-opener v2.5.4
├── tokio v1.53.1
├── webview2-com v0.38.2
└── windows-core v0.61.2
```

Step 5
- `git checkout -- frontends/shell/src-tauri/Cargo.toml` ran. The porcelain is empty.
- The hashes equal step 1's: Cargo.toml 2c60ad6e…4199 and Cargo.lock e6f1868d…bf3c.

Step 6: the hashes are in D:/wt/keys-logs/km-05-hashes.txt. It covers km-01 to km-04 and does not hash itself. The main ones:
- km-01-before.txt 862d897d99db350b470ce7ae6147895735a061ba6be4bc9e0ab1515b811749c9
- km-02-move.diff 3332a1dcc108a1751c990024a0ac8a7ef2a1d8baf1d7c501d56a7ccf02d22853
- km-02-move.js e0f0b8ef47855dcb94efa45e83b2293038cbc6d94d6bef9593e5e19dcd1ffcda
- km-03-resolve.sh 68f68395e5a8615d5e5d1290b7686dbdaf9c7f9667ef3fd9b3e5b76b1bf878be
- km-03-rc.txt daf804c596c7ae5a16cd37989c919260a08760e82392aed59accb6030becd751
- km-03-features-host.txt 00d3a780351ec55f0d35031fa403e96872b701adf1e5773c1eff959755d8f262
- km-03-features-all.txt e4799d5e6b71c2dbdd39047f062c1e220169a82f0cf3d0aa1fe896910dd3b89d
- km-03-features-linux.txt cb998853aa6a178173589b55cc18bd0c1da05afc663a8ebff056ff47c9e06d1a
- km-03-features-macos.txt ff9436cb714e095a4ccc03750b3b2526a419d2b03511a26f1f89dd6d48fd2d28
- km-03-normal-host-depth1.txt b58dca87e9a276128139d5445e84f2ba8d35c31a0a1fa983409df53308f90bf8
- km-04-norm.sh b0c01adfca199f6fa61ef2910db7b712d4d380f57882b1011e5e9f9e19ae1b1a
- The four km-04-diff-*.txt files share the empty-file hash e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.
- The km-04-norm-* hashes and the five km-03 .err files are in km-05-hashes.txt.

Departures
- I put the `git diff --quiet -- Cargo.lock` check inside km-03-resolve.sh, as its last line. The brief put it after the hold. It is a read-only git command and it ran inside the hold.
- My normalisation (km-04-norm.sh) keeps the root line and the `[build-dependencies]` and `[dev-dependencies]` section lines. The reviewer's rb-09 lists don't, so my base lists are 2 lines longer (1294 against 1292). I applied the same script to the base and the new logs, so each pair compares like with like. The whole-line diffs are empty either way.
- Before the completion notice I read km-03-rc.txt once, which is a file I wrote. It is not a poll loop or a watcher.

Stops: none. No Guardian refusals. Nothing was committed, stashed or pushed. The only git write was the step 5 checkout.
