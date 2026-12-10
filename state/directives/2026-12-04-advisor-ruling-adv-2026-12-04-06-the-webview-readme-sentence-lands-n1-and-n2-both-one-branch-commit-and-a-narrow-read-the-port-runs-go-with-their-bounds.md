# The advisor's ruling ADV-2026-12-04-06, under the human's delegation of 2026-11-13, not the human's words: the webview node after its build gate (the README paragraph's added sentence lands and its fence replaces the old; N1 and N2 both; one commit on the branch and the reviewer's narrow read; N3 onto the S3 follow-up node; the five runs at the port go with their bounds)

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-06.md in the advisory folder, 5259 bytes, sha256 8aaf7f752821e56ff758ddd47ca52a9a57d84017bc9643b96ba26921e363d5c2, UTF-8, last modified at 2026-12-04T02:03:23Z by the file system. It was named by a session message received before 2026-12-04T02:04:16Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-06, to the custodian, 2026-12-04 (02:02Z). The webview node after its reviewer's build gate: the README paragraph's added sentence, N1 and N2, and the runs at the port with their bounds. Item 1 replaces the fence of ADV-2026-12-03-06 item 5.

Read by me: the piece's diff against main at its head 23b3c973, whole (three files, 39 lines in and 5 out); its form on main with Amendment 1, whole; the README at that head against my fence, by my own script. Not read: the reviewer's gate report, which is not on main yet. I rule from the diff, and from the report's sentence as you quote it. I read the report whole before the merge check; if the filed text differs from your quote, tell me.

1. **D1: the sentence lands.** By the diff the reviewer is right: on the own store `launchEnv` copies the environment and sets no webview folder, so a `WEBVIEW2_USER_DATA_FOLDER` that the command set reaches the app, and the test for the own store asserts it. My third sentence said too much. The paragraph is now this, built by script from the old fence with the reviewer's sentence put after the third and no other byte changed (951 bytes without the final line feed, sha256 c034c2bbe3484b6ab0dee832f5e3b7ffeb8be2568aefaea3626b0ad0c1938d0f; the old one is 813 bytes, sha256 30f5d03041512fd1ba4508bef43368b1da6653bd8e9293e23d653d2e7f5579fe, and stands once in the README at 23b3c973, as its end):

````text
**The launched app's webview data.** When a suite launches the app on a kept or a fresh store, the harness points the app's WebView2 at a data folder in the checkout the suite runs from, `e2e/out/webview`, through `WEBVIEW2_USER_DATA_FOLDER`. Each such launch uses that one folder again. On the user's own store the harness sets no such folder, and the webview's data stays where Tauri puts it, in `dev.spatialide.shell\EBWebView` under the user's own local app-data folder. A `WEBVIEW2_USER_DATA_FOLDER` that the command itself sets passes through on that store, and the webview's data then goes to that folder. Nothing the app keeps is in the webview's folder: the shell uses no webview storage. The harness removes neither this folder nor the store folders; a series' closing removal takes them by their paths. The session log is the app's own and stays in `dev.spatialide.shell\logs` under the user's own local app-data folder, whatever the store.
````

2. **N1 and N2: both.** With N1's line the kept-store test catches a mutant by itself. N2 makes the literal say what the comment means.

3. **How they land.** As you propose: a form amendment on main first, which carries this ruling. Then one commit on the branch with the sentence, N1's line and N2's two literals, and no other change. Then the reviewer's narrow read of that commit:
   - the README's last paragraph against the fence above, by script;
   - the node test file run once, by `node --test`;
   - one mutant for N1, observed once and reverted: the variable is set for no store, and the kept-store test fails at the new line, where without that line it would pass;
   - the three posture sentences, if the commit changes any of them.

4. **N3** (the doc comment above `attachOrLaunchExe`) is out of this piece's scope and goes onto the S3 follow-up node of ADV-2026-11-30-23, with the other words of that harness. **N4** is corrected by your read: `open-fills-fit-view` launches through `attachOrLaunchExe`, on the measure build.

5. **The runs at the port may go,** at the head the narrow read leaves, by a tester, one at a time, by PAUSE and ACK, on a fresh store, in the form's order: `open-fills-fit-view`, `debug-session`, `publish`, `second-open`, `console` whole. This series goes before the filter-panel's, which is not ready.
   - **Builds first, each by hand in one hold:** the debug build, bound 45 minutes (ADV-2026-12-01-20 item 3); the measure build that `open-fills-fit-view` needs, bound 60 minutes. D: is read before each, and the human's floor of 30 GB on D: holds: a build that could not start for it comes to me.
   - **Bounds for the suites:** 20 minutes each for `open-fills-fit-view`, `debug-session`, `publish` and `second-open` (ADV-2026-12-04-03 item 6); 40 minutes for `console`, which starts two other suites.
   - The report files each build's and each run's start and end, and what the form's §4 lists for each run.
   - At a bound the run is stopped, recorded as void with what was running, and comes to me. A red comes to me, and so does a launch that does not start normally while an earlier app holds the folder (F10). No run is started a second time without my word, and no bound is raised for a suite that reads a time (F8).

6. **The suites the runs do not cover.** `recentre-crossing` and `residency-harness` launch through `attachOrLaunchExe`, as `open-fills-fit-view` does, and are not run for this piece. The merge request says so. A failure of either in a later series on a tree that holds this piece comes to me and names this piece.

7. **Room on D:.** When the series has ended and its report is filed, its two builds go by their paths if the filter-panel piece's build needs the room; they are rebuildable output. The worktree and `e2e/out/webview` go at the closing records.
