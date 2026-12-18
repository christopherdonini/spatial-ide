Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. The words of the source comment that ADV-2026-12-18-24 orders for the debug-only case of the kernel's approval module, on the architect's draft.

Read by me: the architect's draft of 2026-12-18, whole, as filed on main (9246 bytes, sha256 95c10f65f0920af48992c357359cbfb2b3c7713994414e1d3938326c9e5eb563); the approval module on main at 23048f31, its paragraph "One check, three producers" and the end of its module doc; my ADV-2026-12-18-24. By my script: the figures below. Not read: the shell's commands file at this commit beyond what I read for ADV-2026-12-18-24; the draft's clauses against the code, which the reviewer reads.

1. **The comment, in my words on the draft's,** six plain comment lines, none wider than 99 characters (6 lines, 544 bytes without a final newline, sha256 a4c8d57a83ffd4ffaf3028a737a16815cf18c5e04dae203fc31df813497f6bb0):

````text
// The debug-only case of "picked in the shell's Save dialog" in the module doc above ("One check,
// three producers"): in a build with `debug_assertions` on, the shell's command
// `binding_publish_export_e2e_destination` (in `frontends/shell/src-tauri/src/commands.rs`) takes
// `destination` from the page as the picker's answer and passes it to the same `run_export` of the
// shell's `publish` module that `binding_publish_export` calls, with no native picker in the way.
// A build with `debug_assertions` off does not hold that command.
````

2. **Its place: after the module doc, before the first `use` line.** The script puts the six lines and then one empty line immediately before the line `use std::io::{BufRead, Write};`, which is found once and has an empty line before it. No line of the module doc is added, removed or changed, and no line of code. By my script the file is then 336 lines, 14655 bytes, sha256 9aa92f2176714dce203fc6835ad0d8486392774335caaaae37745dbe86333c07; on main it is 329 lines, 14109 bytes, sha256 2651fb9c3a42b8502f99995e9c4e5c87d4ed8ffc6c34e77c6874b07d9ec134bc.
   I do not take the draft's place inside the module doc. A plain comment between two doc lines leaves a doubt about the rendered doc that only a run would settle. After the doc there is none, and the comment says which sentence it is about.

3. **Where my words differ from the draft's,** each for one of its open points:
   - the place, and with it the words "in the module doc above" and the paragraph's heading (point a);
   - "the real command" is named: `binding_publish_export` (point c);
   - "`publish::run_export`" became "`run_export` of the shell's `publish` module", so that a reader of a kernel file does not take it for the kernel's own module (point d);
   - the last sentence says what the attribute settles, that a build with `debug_assertions` off does not hold the command, and nothing of what a release profile sets by default (point f).
   The command's name, "the shell's" and the file's path are pointers, not clauses (point b). The clause on a packaged debug build stays out: the comment's own condition, a build with `debug_assertions` on, covers it without a claim about a tool (point e). The comment does not cite the rule that orders it; the form and the pull request's body do (point h).

4. **The piece** is as ADV-2026-12-18-24 has it: on main, the five-line form and the reviewer alone, one file, a worker by script from this ruling's fence, nothing typed. The script asserts the fence at item 1's figures, the anchor of item 2 found once, and the file after the change equal byte for byte to main's with item 2 applied. It reports git's count of changed lines and asserts none it has not read from git. No build or test is run: the pull request's own CI is the run, its format check among it.

5. **The reviewer, at the head,** says in so many words: that the commit adds comment lines and one empty line in that one file and changes no doc line and no code, by its own command; each clause of the comment as true, untrue or cannot say, by the symbol in the shell's code at the head; that the sentence the comment quotes stands once in the module doc; the three posture sentences and the fourth.

6. **Its place among the work:** behind everything of v0.2. It starts when an agent is free and no piece of v0.2 waits for one. Nothing waits for it.

Work this ruling orders: the piece of the node `kernel-approval-module-source-comment-for-the-debug-only-case`, by this ruling's fence. No new node.
