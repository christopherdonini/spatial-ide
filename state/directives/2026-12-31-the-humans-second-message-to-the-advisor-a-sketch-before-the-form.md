# The human's second message to the advisor, 2026-12-31: a sketch before the form, a trial of five pieces

*Filed whole by the custodian through a script, as ADV-2026-12-31-44 item 1 orders (`state/consults/2026-12-31-advisor-draft-adv-2026-12-31-44-for-the-humans-approval-a-sketch-before-the-form-not-the-humans-words.md`, approved in `state/directives/2026-12-31-the-humans-message-adv-2026-12-31-44-approved.md`). By that approval it is the human's message to the custodian as well. The file as received: 4049 bytes, sha256 656a429621bfb597ea7f43d94829a1cad347e982aa267551f56545fb308edbc0. It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found.*

````text
To the advisor, 2026-12-31, second message.

This text was drafted by a chat. I have read it, and the decisions in it are mine. The files are in `sketch-first` in your folder; their sizes and sha256 are at the end. The chat's results are readings, so the gates check them like any other. This message is for the custodian too: file it, then give the custodian its parts.

## What I decide

1. **A trial of five pieces.** Before the full form of such a piece is drafted, a worker builds a rough version in a throwaway worktree. A script runs its tests and mutations and writes down what they show. The form is written from that sheet.
2. **For these five pieces I allow code before the form,** in that worktree and nowhere else. It never becomes a branch, is never published, and is removed once the form has passed. The form is still on main before the first line of the build. The build, both gates and the merge check stay as they are. No rule text changes during the trial.
3. **I approve the new skill** `.claude/skills/sketch-first/` with its script and test in `scripts/plan/`. It goes through its own pull request and gate, after the faster checks and the two skills of my first message.
4. **Which pieces:** the next five that take the full form, change code, and have no form yet. Not the Discard question, whose form is filed. Not the receive path or any other measurement: there the prediction comes before any run.

## Why

- By the chat's count, about half of December's failed gates failed on a form or its amendment and not on finished code: 53 of 104. About one form gate in four failed.
- In at least 20 of those 53 the gate itself said that the design was sound.
- By the chat's own single reading, 22 of the 53 failed on something that a run shows in minutes: a test that cannot fail, a mutation that cannot be applied, text that breaks the formatter.
- At least 17 of December's forms needed an amendment because the change came out larger than the form had said.

## How I judge it

After the fifth piece, give me one page: for each piece the verdicts of its form gates, the length of its form, the time from the start of the sketch to the form's pass, what the script found before a gate did, and what a gate still found that a run could have shown. Set it beside December. I decide then whether it becomes a rule.

**Stop early:** if two of the first three forms still fail at their first gate, stop and tell me.

## What was tried, and what was not

- **Two real pieces, replayed on Linux.** For pull requests 533 and 535 the script gave what their forms and gates had said: which tests are red at the base and which stay green, all six mutations of each form red, and the sizes, 175 and 218 lines.
- **A small made-up change in the protocol crate,** for the Rust side. A mutation that does not compile was named as proving nothing.
- **Broken sketches:** a test that cannot fail, a mutation that does not apply, a standing test that the change breaks, a main checkout, a branch. Each was named or refused.
- **On main at e8e583d06** the 628 script tests and six new ones pass.
- **Not tried:** Windows, the Guardian, a real session, the app's own suites, and a sketch made by a worker. The two replays used finished branches as if they were sketches. Whether forms written from a sheet fail less is not known. That is what the trial is for.

## The files

| File | Bytes | sha256 |
|---|---|---|
| `repo/scripts/plan/sketch-facts.mjs` | 19569 | `2e525729082d34929a9879e3cceee2a9ec4d088932896e421bece48e2982b917` |
| `repo/scripts/plan/sketch-facts.test.mjs` | 7343 | `457b88ee92bfa5dabd11fc62bf20674e53b4533c35237768ce4391425f6b57fe` |
| `repo/skills/sketch-first/SKILL.md` | 4833 | `46eed3e46bcdf88130ff2b06368ebc674bf12f8219f6cd3e70e83cdc8402b530` |
| `example/what-the-sheet-of-pull-request-535-looks-like.md` | 6156 | `c8efd8873173c58723a834d3fccee3918465d5e043df490e83f739c04e7b6d06` |

`repo/scripts/plan/` goes to `scripts/plan/`, and `repo/skills/` to `.claude/skills/`. The example is for reading and is not filed.
````
