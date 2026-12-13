# The advisor's draft ADV-2026-11-29-15, for the human's approval, not the human's words and not in force: the reload keys' two dependency lines in the Windows-only table, their third condition for three platforms, and the piece's posture

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`), and as ADV-2026-11-29-16 places it (`state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-16-the-reload-keys-the-architects-cannot-say-sends-the-piece-to-the-human-what-waits-and-what-follows-their-word.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human approves it in the custodian's session. Until then ADV-2026-11-29-14 item 2 stands. Source: PASTES/ADV-2026-11-29-15.md in the advisory folder, 2739 bytes, sha256 701ef154c4c9146da0f5d4e6b1d89ab5e94841ae6c0698bcee78890692d5f791, UTF-8, last modified at 2026-11-29T18:13:42Z by the file system. It was named by a session message received before 2026-11-29T18:14:45Z (date -u, taken after it was read). Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-11-29. The advisor reads this as filed. The reload keys' piece (`reload-asking-first-or-off-in-the-installed-build`): where its two dependency lines stand, and its security posture. Both come to me: dependencies are mine (my message of 2026-11-13, item 4), and so is the security posture (ADV-2026-11-26-21, item 4).

1. **The two dependency lines of ADV-2026-11-27-45 stand in the Windows-only table of `frontends/shell/src-tauri/Cargo.toml`,** `[target.'cfg(windows)'.dependencies]`. They do not stand in `[dependencies]`, where the piece's commit 24c8d76b put them.

2. **What I know when I say so.**
   - As committed, the shell's lockfile gains only the two names in the shell's own list, and a Windows build gains no crate and no feature. But a build of the shell for Linux or macOS would gain 14 crates and 21 feature nodes. No such build is made today. This is the reviewer's finding EV-1 in its read part of 2026-11-29.
   - Measured on 2026-11-29, with nothing committed: with the two lines in the Windows-only table, cargo accepts the lockfile of 24c8d76b as it stands, and the resolved graph for Windows, for Linux, for macOS and for all targets holds the same crates and features as before the two lines were added. On Windows the shell still has both crates.

3. **My conditions of ADV-2026-11-27-45 stand, and I read the third for every platform.** No crate is added to the lockfile, and no crate in it changes its version. No Cargo feature is added, in a build of the shell for Windows, Linux or macOS. The reviewer's gate reads the lockfile's diff and the three resolved graphs at the commit that moves the lines, and says so in so many words. If it shows anything else, that part of the piece stops and comes back to me.

4. **The security posture.** In the installed build the piece switches off two things of WebView2 for the app's window: its default right-click menu, and its browser keys. By Microsoft's reference those keys include reload, find, print, zoom, the browser's back, forward and search, and the keys that open the developer tools.
   - The architect cannot say whether any of these is something `docs/09` covers. If one is, the piece takes it away. The reviewer says that the second half's diff changes nothing of what `docs/09` covers.
   - The piece adds no command, listener, port, scheme or capability. The architect says, for the piece whole, that it changes nothing of how the data plane admits a consumer and nothing of what the page is allowed to call. The reviewer says the same of the second half's diff.
   - I accept the piece as it is in this respect.

5. This is for this piece only. It does not decide whether the piece goes into v0.2.
