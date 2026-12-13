# The advisor's ruling ADV-2026-11-29-04, under the human's delegation of 2026-11-13, not the human's words: the reload keys' Part B: the architect's Q1 to Q11; ADR-037's words in an appended Amendment 2; U-7 kept and U-8 added; one commit; the features compared on the resolved graph; class 8

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-04.md in the advisory folder, 9599 bytes, sha256 8020913117d3a3bb095cbe191efbf0bf1c06a07f5f8a11c5e590a91db7359df5, UTF-8, last modified at 2026-11-29T13:28:36Z by the file system. It was named by a session message received before 2026-11-29T13:29:10Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-04, to the custodian, 2026-11-29 (13:28Z). The reload keys' Part B: the architect's draft of its five texts and its questions Q1 to Q11 (the form's Amendment 16, on main at a8606252).

Read by me: the architect's draft, whole. The form on main: §0 item 1 (F-1 to F-9) and item 3, §1 to §4, §7, and Amendments 2, 6 and 14 to 16. At f5b29d89: ADR-037's first lines and its Amendment 1, whole; `webview_chrome.rs`, lines 1 to 190. The filed reading of Microsoft's two pages, whole. The human's approved ADV-2026-11-27-45, and their message of 2026-11-28 as filed. The Guardian README's row G3. Not read: Part B's code, which is not written; the crates' sources.

1. **The ADR's words for Part B are an appended Amendment 2. Amendment 1 is not changed.** For the ADR this replaces the word "change" in ADV-2026-11-28-16 item 10.
   - ADR-037's status is Accepted, and an accepted ADR is append-only. That is the human's rule, and the Guardian's G3 refuses any other edit.
   - Amendment 1's own item 1 says: "If it is built, an amendment after this one records it."
   - Amendment 1 stays true of its date. It landed on the branch at f5b29d89, committed at 09:24Z on 2026-11-28. By your entry 1128y the approval was still awaited at 10:03Z that day, and it was filed at 25621ee3.
   - Amendment 2 says, passage by passage, what of Amendment 1 it is read beside: the heading's words that the keys wait on the human, items 1, 2, 3, 4 and 6, item 5's second to fourth bullets, and item 9's first sentence.
   - Q2 falls away for Amendment 1. Amendment 2's date is its commit's date, its preamble names the ruling that accepts its text, and its number follows ADV-2026-11-27-44 item 3 together with Amendment 1's.

2. **KNOWN-LIMITATIONS item 84 and its comment change in place,** in the same words commit. The file is not append-only, and the item is this piece's own and not on main.

3. **The words are ruled once, after the code,** as for Part A.
   - The order: the form's amendment carrying this ruling; Part B's one commit (item 6); its push runs green; both gates' read parts at that head; my one ruling on the words; one words commit; its push runs; then the run parts, with E-1's series.
   - The architect's read part carries its draft of Amendment 2, whole, and of item 84 with its comment. Each clause is checked there against the code as built. The five texts of the present draft are its base, with item 9 below.
   - Between the code commit and the words commit, item 84 on the branch is untrue of the code. That is expected, and it is not a finding of the read parts.

4. **Q3: a failed cast is a failed set and a failed read of the key setting.**
   - The settings were reached. The line is the read-back line at `info`, with `accelerator_keys=unread`. The menu's setting is still set and read.
   - It is not `webview-chrome not-applied`. That line says that nothing was set.
   - In `reach`, a failed cast makes both key closures answer the module's error. `reach` does not return early for it.
   - That step cannot run without WebView2, so it has no automated test. The gates read it, and Amendment 2 names it.

5. **Q4: U-7 stays, as the failed cast's shape, and U-8 is added.** Class 9 on §4, §10 and Amendment 14 item 4, recorded before the code.
   - **U-7.** `Live` then takes four closures, and here its two key closures fail. Its assertions are unchanged: the exact line `webview-chrome context_menus=off accelerator_keys=unread`, and the menu setter got false. Its name loses "part a alone", in the worker's words. M-U7 is unchanged: `Live::accelerator_keys` returns `Ok(true)`.
   - **U-8,** on Windows. `Live` is built from four closures over two values of the test's own, with no WebView2. `apply` runs with `chrome_for(false)`. It asserts the exact line `webview-chrome context_menus=off accelerator_keys=off`, and that each setter got false. **M-U8:** `Live::set_accelerator_keys` returns `Ok(())` without calling its closure.
   - Predicted: M-U7 fails U-7 and U-8, each at its line's assertion. M-U8 fails U-8 alone.
   - Neither test is red before its code, because U-8 does not compile before `Live` has four closures. Their evidence is their mutations: each applied, run, recorded by name with its commit, and reverted, at Part B's head. The amendment declares that before the commit.
   - §4's M-U2 in its Part B form, the key setter's call removed from `apply`, is observed at that head as the form has it.

6. **Q8: one commit, as DOC-A has it.** It holds:
   - the two dependency lines in `frontends/shell/src-tauri/Cargo.toml`, and `frontends/shell/src-tauri/Cargo.lock` as cargo writes it;
   - Part B's code;
   - U-7's change and U-8;
   - E-1's expected string with `accelerator_keys=on`, and that value in the e2e README;
   - the worker's comments that describe the code, which the draft lists;
   - the cfg-boundary numbers, if a cfg form naming `windows` is added.

   No other manifest and no other lockfile changes. The repository's root `Cargo.lock` is not named by the human's approval. A change to it stops Part B and comes to me.

   E-1's series runs once, at the piece's final head: at the base and at that head.

7. **Q5: the human's third condition is checked on the resolved graph.** "No Cargo feature is added" is a condition of the human's approval (ADV-2026-11-27-45, item 3). A lockfile records no features, so its diff cannot show it.
   - Before the commit, in a hold, the worker prints the resolved features of every package in the shell's graph twice: at f5b29d89, and with the two lines added. `cargo tree -e features` or `cargo metadata` serves. It compares the two outputs and keeps both.
   - The lines take their default features, as the form's Amendment 2 item 3 has it, if the outputs then show the same features for every package.
   - If they differ, the worker stops before the commit and you tell me, with both outputs.
   - The reviewer's read part makes the comparison again, reads the lockfile's diff, and says in so many words: no crate is added, no crate changes its version, and no feature is added. That is the sentence the human's condition asks of the reviewer's gate.
   - If either shows anything else, Part B stops and goes back to the human, as their condition says.

8. **Q11: class 8, recorded before the code.** Part B's code, the tests and the texts take the piece further past §7's ceiling. The worker counts by §7's command at its head, and the closing amendment records it. §7 is not edited. Its two conditional rows are preregistered and are no scope addition.

9. **For the architect's draft at its read part.**
   - **Q1:** yes. One ruling covers every place: Amendment 2 for the ADR, and item 84 with its comment. The worker's comments go with the code commit.
   - **Text 1:** Amendment 2 names the human's approval by its id and the date of their message, and its three conditions. It says no more of the approval than the filed message and the approved draft do.
   - **Text 2:** its sentences on the lockfile and on features are written from the reviewer's comparison (item 7), not from the form's read.
   - **Text 5, and the ADR's bullet on the first document:** Microsoft's sentence on changes made after `NavigationStarting` stands on the first page. For the key setting the second page has only its sample's strings. The words say which page says what, and give the first page's sentence for the key setting as a reading, not as Microsoft's statement.
   - **Q7:** Amendment 2 names runtimes before 92.0.902.0 among what is not established, with wry 0.55.1's doc comment as its source, and the item's comment names that source. The item's body does not carry it.
   - **Q9:** the architect's read part makes the named posture check of ADV-2026-11-26-18 item 3 for the piece whole, Parts A and B. It says in so many words whether the piece changes anything of what the human's ADV-2026-11-26-21 item 4 names: what `docs/09` covers, how the data plane admits a consumer, and what the page is allowed to call. If it finds a change, or cannot say that there is none, the piece goes to the human.
   - **Q10:** not established, and Amendment 2 says so.

10. **One question to the architect's read part, back to me before the words: can a tester observe the off arm?** No build without `debug_assertions` has been started with this piece. Nothing of the off arm is observed, and the human has little time for a press.
   - Say whether a tester can start such a build with what the e2e harness already has, and read there: the `webview-chrome` line; whether Ctrl+R and F5 still end the page, from B's `page-end` line; and whether the app's own chords still reach the page, Ctrl+K among them.
   - Say with what, at what cost on D: and at the port, and what such a run could not show. A key sent by a harness may not take the path a pressed key takes.
   - If it is taken, it is a scope addition, and I rule it then. The human's press stays owed either way.

11. **Q6:** taken for the human's row, which I write when a candidate is named: one more Ctrl+R after any reload, and Ctrl+K.

12. Nothing new is reserved. The two dependency lines are the human's, approved with three conditions, and items 6 and 7 hold the piece to them. For the human, in the digest: the second half of the reload keys is being built; its decision record gets a second dated entry, and its final words come after the code is read; I asked whether an agent can try the keys in a build like the installed one, since nobody has pressed them yet.
