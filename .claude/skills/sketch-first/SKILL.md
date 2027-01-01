---
name: sketch-first
description: Before the full form of a code piece is drafted, have a rough version built in a throwaway worktree and let a script record what it shows. Use for a piece that takes the full form and changes code. Not for a measurement, a document or a light batch.
allowed-tools: Bash(node scripts/plan/sketch-facts.mjs *)
---

# Sketch first

A form predicts which tests go red, which mutations bite, which files change and how large the change is. A rough version shows all of that. This page puts the rough version before the form. The build, its gates and its merge stay as they are, and the form is still on main before any line of the build.

## Is it for this piece?

Yes, when the piece takes the full form and changes code. No, when:

- it measures speed, memory or size: such a prediction is written before any run, so the form comes first. In a mixed piece the sketch holds the code and measures nothing;
- it changes documents alone, or travels in the light lane.

## Steps

1. **A worktree of its own:** `git worktree add --detach <the builds' folder>/sketch-<node> origin/main`. No branch, no publish, ever.
2. **Brief one worker.** It makes the smallest change that works, its tests, and for each test at least one mutation. It commits in the worktree. It writes no document and no limitation. It stops and reports when the change does not work, when a standing test goes red and cannot be kept, or at 400 lines. **A sketch that stops is a result:** it goes to the form's author, who may need another design.
3. **Write `sketch.json`** outside the repository. Its format is below.
4. **Run** `node scripts/plan/sketch-facts.mjs <sketch.json> --out <facts.md>`. Suites that load the machine take its hold as always.
5. **Read the sheet.** A `PROBLEM` is something the form may not say as it stands: a test that cannot fail, a mutation that does not apply, a standing test that the change breaks. The worker mends the sketch once. What is left goes to the author as it is. A `LOOK` is a place for the author to read.
6. **Give the sheet to the form's author.** In the form:
   - section 0 says that a sketch was made, with its base and the sha256 of its diff;
   - section 4 takes the sheet's table of tests. What was seen is told as seen, not as predicted;
   - section 7 starts from the sheet's files and size. The ceiling is the author's;
   - new texts of the product go to the human's sight as always;
   - everything else is judgement and stays the author's: why, what may go wrong, what the piece may not claim.
7. **File the sheet** beside the form's draft. Its first lines say that it is of a sketch and not of the build.
8. **Tell the form's gates** that the tests and mutations were run. They read what no run shows: the design, a claim wider than the code, a case nobody thought of.
9. **Remove the worktree** once the form has passed. The build starts from the form on a branch of its own, and its worker is not given the sketch.

## `sketch.json`

```json
{
  "node": "the-plan-node",
  "dir": "D:/wt/sketch-the-plan-node",
  "base": "the commit the sketch started from",
  "runners": {
    "shell": { "kind": "vitest", "cwd": "frontends/shell" },
    "kernel": { "kind": "cargo", "cwd": ".", "args": ["-p", "spatial-kernel", "--test", "project_reopen"] },
    "scripts": { "kind": "node", "cwd": "." }
  },
  "setup": [ { "name": "the notice text", "cwd": "frontends/shell", "cmd": ["node", "scripts/generateNotice.mjs"] } ],
  "tests": [
    { "id": "T-1", "name": "the_name_of_the_test", "runner": "shell", "file": "frontends/shell/src/x.test.ts",
      "holds": "what it holds, in one line",
      "mutations": [ { "id": "M-1", "what": "the clear no longer empties the queue", "file": "frontends/shell/src/x.ts", "old": "this.queue = [];", "new": "" } ] }
  ],
  "suites": [ { "name": "residency and streaming", "runner": "shell", "paths": ["src/residency", "src/streaming"] } ],
  "checks": [ { "name": "typecheck", "cwd": "frontends/shell", "cmd": ["node", "node_modules/typescript/bin/tsc", "--noEmit"] } ]
}
```

- `old` stands exactly once in its file. Without `new` it is taken away.
- `pins: true` on a test says that it holds what must stay, so it may be green at the base.
- `suites` run whole, at the sketch, and again at the base when something is red. Name every suite the change can touch: this is how a rule that breaks a standing test shows before the form is written.
- `minutes` is the limit for one command, 15 unless given.
- The app's own suites, which open its window, are not run by this script. Run one by hand where the piece stands on it, and tell the author what it showed.

## What it cannot say

Whether the design is right, whether a case is missing, whether a sentence is true. A clean sheet means that the tests and the sizes are facts.
