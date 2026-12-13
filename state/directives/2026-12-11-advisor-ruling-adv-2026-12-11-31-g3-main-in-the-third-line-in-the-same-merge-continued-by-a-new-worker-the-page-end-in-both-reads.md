# The advisor's ruling ADV-2026-12-11-31, under the human's delegation of 2026-11-13, not the human's words: G3's main-in, the third line in the same merge, continued by a new worker; the page end in both reads

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-31.md in the advisory folder, 1952 bytes, sha256 054d989efbd2d4b095397218b31941b8a7bae7d3945c69bfe307cda48f849c8f, UTF-8, last modified at 2026-12-11T23:46:18Z by the file system. It was named by a session message received before 2026-12-11T23:46:33Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-31, to the custodian, 2026-12-11 (23:46Z). G3's main-in: the third line, and the merge left in the worktree.

Read by me: your message; main's test `a_page_end_cancels_registered_publishes` whole; `RunningPublishes::insert` and `try_insert` on main, with their docs; `try_insert` and the list of the registry's methods at 3b53a1b5, where `insert` is gone. Not read: the worker's report; the build's output; the rig; G3's publish flow.

1. **Yes, the third line, in the same merge.** The line

```
        rig.publishes.insert("attempt-1".to_string(), token.clone());
```

   becomes

```
        assert!(rig.publishes.try_insert("attempt-1".to_string(), token.clone()));
```

   The registry is new in that test, so the key is absent and the token is registered as before; the `assert!` says so. The test asserts what it asserted. Nothing else changes. If the shell's build then needs anything more, the worker stops and it comes to me.

2. **The same merge is continued,** by a new worker: the third line by script, the shell's build, the commit, the publish. The commit's subject names the three lines. No reset.

3. **What this line shows, for the reads of ADV-2026-12-11-30 item 4.** Main's page end cancels what is registered in that registry, and G3 removed the prepare phase's registration. So both reads say, at the new head:
   - the reviewer: what a page end does to an export of G3 in each phase (before the Save picker, while the picker is open, during the write), by the code, and which test pins each;
   - the architect: whether every sentence of ADR-037 and of the reload form on publishes at a page end stays true at the new head.
   An export that outlives its page, or a sentence no longer true, is a finding and comes to me before anything changes; if a gate holds that it touches the posture, it goes to the human under their item 6.

4. Reserved here: nothing.
