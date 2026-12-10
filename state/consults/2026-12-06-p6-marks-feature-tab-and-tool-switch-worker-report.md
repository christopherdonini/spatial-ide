*The worker's report on the piece p6-marks-feature-tab-and-tool-switch under its five-line form, committed at 80cab27c38c592fa946e53c98baf0b5fa2ac20a6 on cut/p6-marks-feature-tab-and-tool-switch from main 02405a3bea7b0ac266b303768bc57cdf5d506d9c. Its first hand-back carried only an interim line and its later one was refused by the harness as a second report for one result; the custodian asked it once by message to send its report, running nothing, and this is that report. Its dispatch is noted at 2026-12-06T02:39:05Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:45:25Z (date -u, the hold note), with the harness's two-space indent removed (4272 bytes, sha256 b5524d307eedbf38eea8c16ff6413838a26f89de3a8e8f9cb60ded84537a30fb); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:38:57.821Z to 2026-12-06T02:44:25.273Z, the model claude-sonnet-5-5 only (36 records); tool_use items Bash 30, Read 2 as the script counts them over the records (the completion notice gave 16 tool uses; the counts here are twice that); two calls named the main checkout in their commands, the fetch and the worktree add its brief gave, and the other calls marked by the script did so by their starting folder only, the shell default; the script counts 7 hand-back calls, the refused ones among them. No call refused. It is a read for the advisor, not a gate verdict.*

---

MARKS14: COMMITTED 80cab27c38c592fa946e53c98baf0b5fa2ac20a6

(An earlier interim hand-back was sent by mistake; this supersedes it. Nothing was run for this report; I only read logs and the commit.)

- Base: 02405a3bea7b0ac266b303768bc57cdf5d506d9c (the commit that filed the form). Branch cut/p6-marks-feature-tab-and-tool-switch pushed (output was only GitHub's create-a-PR hint); no PR opened. `git status --porcelain` after the commit: empty.
- Edit script: D:/wt-data/marks14/m-edit.mjs, 2225 bytes, sha256 d2bd314824d604dc958c84414094f860cba7e1fe46396459ab7eae88c6d7c593. It reads Old/New from the listing's rows 165-167 and 170-180, refuses unless each Old is found exactly once and each of the 9 test lines holds exactly one mark. It ran clean.
- Numstat: App.selection.test.tsx 1/1, FeatureTab.test.tsx 8/8, FeatureTab.tsx 12/12, ToolSwitch.tsx 2/2 = 46 changed lines, within the budget of 50.
- Marks left: FeatureTab.tsx 6 occurrences of [P6 placeholder], ToolSwitch.tsx 1, as the form says. A line-count grep gives 7 and 2 only because two comments say "P6 placeholder" without the bracketed mark.

The fourteen new lines (copied from the commit's added lines by `git show`, not by the byte-copy script, so not marked verbatim):
  drawn: "Drawn in the view.",
  "outside-view": "Not drawn: outside the view.",
  "in-view-not-drawn": "Not drawn: in the view.",
      return <p className="feature-last-click">Last click: no feature there.</p>;
    return `The selection holds at most ${notice.refusal.max} features: this one was not added.`;
  return `The selection ended: ${dropped}, because ${because}.`;
      <section className="feature-inspected" aria-label="Inspected feature">
          <p className="feature-empty">No feature is inspected.</p>
      <section className="feature-selection" aria-label="Selection">
          <p className="feature-outside-view">{`Outside the view: ${counts.outsideView}`}</p>
          <p className="feature-in-view-not-drawn">{`In the view, not drawn: ${counts.inViewNotDrawn}`}</p>
        <p className="feature-scope">{`${zoom.label} acts on: ${zoom.scopeWords}`}</p>
    <div className="tool-switch" role="group" aria-label="Map tool">
          <div className="tool-switch-modes" role="group" aria-label="Selection mode">
The nine test lines also lost the mark; they are in the same commit.

Heavy runs (each in a shared hold; logs and hold files in D:/wt-data/marks14; every hold file reads "MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF ..." then "MACHINE_RELEASED project=SpatialIDE ... (cores 0-7)"):
- m-01 `npm ci` in renderer/bundle-viewer: exit 0, 2026-12-06T02:39:38Z to 02:39:50Z. Log ends with funding/audit notices, the allowScripts esbuild warning, rc=0.
- m-02 `npm ci` in frontends/shell: exit 0, 02:39:56Z to 02:40:19Z. Same kind of ending, rc=0.
- m-03 `npm run verify` in frontends/shell: exit 0, 02:40:25Z to 02:42:42Z. Last lines: tests 23, pass 23, fail 0, rc=0.
- m-05 M-1 vitest on the two test files: exit 1 (expected), started 03:42:55; ends "Tests  2 failed | 41 passed (43)", rc=1. I did not read its end time back.

M-1: sha256 of FeatureTab.tsx before the mutation and after the revert is the same, 12539a1f9eeb19db05e77ce8b16f0a73af4806ed9d7cb4192297c0c722f87d13. With the mark back on row 170's line, both tests that compare it failed:
- src/App.selection.test.tsx, "RB13: a click on nothing leaves the selection unchanged in every Select mode...", at line 622: expect(text(".feature-last-click")).toBe("Last click: no feature there.") got "[P6 placeholder] Last click: no feature there.".
- src/feature/FeatureTab.test.tsx, "the last-click line names the clicked feature, the pinned one it kept, and the two refusals...", at line 134: expect(line({ kind: "nothing" })).toBe("Last click: no feature there.") got the same marked string.

Departures from the brief and the form:
- The M-1 vitest call ended `exit 0` rather than `exit $rc`, so the hold would release; the rc=1 is in the log.
- I sent an interim hand-back by mistake at the first background wait, which is why only that line reached you.
- I did not run the repo's quote-verify script on the fourteen lines.

Not run: cargo, the app, any e2e suite. Off-scope noticed, not done: nothing.

No call was refused.
