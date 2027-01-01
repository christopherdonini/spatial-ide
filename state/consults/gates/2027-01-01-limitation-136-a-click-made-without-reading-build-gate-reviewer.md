VERDICT: PASS WITH NOTES - limitation 136, pull request 566 at a2550246c: bytes as ruled yes; cases true 4 of 4; of them only read 0; the comment true no; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

cut/limitation-136-a-click-made-without-reading @ a2550246cc643dbec1e4d53f7790e24474712f99

The user's sentence is true and can stand. One sentence of the comment is wrong for one of its two ways of pressing; the exact words are in D1.

"Page test" is a throwaway file of mine through the real `App` at this head, 8 of 8 green, now taken out. jsdom lays nothing out, so I gave it the boxes: the block's from the app's run at 260 px, the list's buttons my own.

**1. The bytes.** Seen, by script.
- The sentence equals the report's (327 characters) and stands once.
- Each changed line is main's line with one insertion, nothing else.
- One path, two lines added, two removed.

**2. The cases.** Seen in the page test, unless marked.

| case | buttons live at once | a click without reading meets Discard | whose changes go |
|---|---|---|---|
| (a) pointer, an open's question stands | yes | yes, if aimed at the place of the earlier question's second button; not where the pointer rests | the entry pressed last |
| (b) pointer, another Discard's question stands | yes | the same when both questions lie at one end of the panel; at opposite ends that place shows the list | the entry pressed last |
| (c) key, no question | yes | yes, under the resting pointer; also seen in the app, rows K, 2 of 2 | the entry pressed |
| (d) key, a question stands (an open's, a Discard's) | yes | yes, under the resting pointer | the entry pressed last |

- An export's question: by reading. `discardQuestion.ask` answers any standing question no, whatever its kind.
- Gone for good: by reading. `discard_recoverable` removes the record's history file, locations file and folder, and the app has no Undo. In the app the folder was gone.
- One exception, by reading: if another window holds the record, the removal is refused and nothing goes. The sentence then warns of more than happens, which is harmless.
- **The ordinary case**, one pointer press and no question standing: the buttons are live at once here too, but the question comes clear of the pointer. A second click at the point meets the list's Discard, asks anew and removes nothing (page test; the app, 20 of 20). The sentence does not read as if about this person. Its contrast could suggest that the buttons wait here; they do not, but no loss follows from believing it.

**3. Left out, or impossible.** None named is impossible.
- Left out: the window or panel changes size, or Layers is closed and opened, while the question stands and the list has moved. By reading. The comment at `discardQuestion` in `App.tsx` records it, and the sentence does not say "only", so it is not untrue.
- Keep pressed with the pointer, then a key on another Discard with the pointer unmoved: live at once (page test). The sentence's key case covers it.

**4. With the rest of the item.** By reading: no contradiction.
- The sentence before says that the app asks; this one says how that question can be answered by mistake.
- The last sentences speak of a question that follows an answer; this one of a question that replaces an unanswered one, or comes after a key. The code makes the same difference: `off` is set only after an answer by pointer.
- "After you answer this question" still points at the open's question, as before.

**5. What a person does with it.** By reading: it tells enough. "Without reading it" says what to do, and the question names its entry. It sends nobody the wrong way.

**6. The comment's new words.**
- Whose sentence, and the ruling: true (ADV-2027-01-01-76, item 5).
- `answeredRef` and `off`: true. `answeredRef` is set only by a click with a pointer's detail, and `setOff` is given an answer only from it.
- `discardQuestion`: true.
- The key with no earlier question was tried in the app: true, rows K, Enter and Space.
- "Its cases with another question standing ... on a prototype": wider than the report, which names an open's question only.
- "that the buttons come under the pointer there was read": true after a key, not after a pointer press. `placeQuestion` keeps the block 8 px clear of the pressed Discard, and the page test and the app's run show the same. See D1.

**7. Elsewhere.** Seen by search, then read: nothing says the opposite.
- The bullet on a press above the recovery list says that the app asks first and names the entry. This agrees.
- The walkthrough's row AI2 tells the person to read the question.
- QUICKSTART.md says nothing of Discard, Recover or a question.

**8. The form's claims.** Seen: 2140 bytes and the hash of `enter-136.mjs`; the line counts; the one path; pull request 564 at cca85ed14. At this head `verify-cites` and `verify-quotes` on the list, and `verify-test-claims`, each exit 0. `verify-quotes` takes the bare file name; with `--files` it stops with an error, which was my first call.

**9. Posture.**
(a) docs/09: changes nothing. A warning is added; the approval before a removal is as it was.
(b) How the data plane admits a consumer: changes nothing. No code is touched.
(c) What the page may call: changes nothing. No command and no permission is touched.

**FINDINGS**

Correctness: none. Evidence: none.

**D1, Documentation, wording alone; to be put right before the merge, no second gate.** The custodian's words in the source comment, not the human's. It does not block: no user reads it, the limit told to the user is true, and the error claims no safety.

OLD (stands once): "Its cases with another question standing, by pointer and by key, were tried in page tests on a prototype; that the buttons come under the pointer there was read."

NEW: "Its cases with another question standing, by pointer and by key, were tried in page tests: an open's question on a prototype, an open's and a Discard's at the gate of pull request 566. Where the buttons lie there follows from placeQuestion in frontends/shell/src/layout/placeQuestion.ts: after a key they can come under a resting pointer; after a press with the pointer the question comes clear of the pressed Discard, and the click made without reading is then one aimed at a button of the question it replaced."

Clause check:
- Prototype, an open's question: answer 3 of the amendment's report.
- This gate: an open's by pointer and key, a Discard's by pointer and key, in my page test.
- After a key: `onKeyDown` clears the last press, so the block takes the bottom end and may use the panel's whole height less 8 px.
- After a pointer press: the block lies on one side of the button, at most that side's room less 8 px.
- Aimed at the replaced question: cases (a) and (b), and the comment at `discardQuestion`.

**NOT ESTABLISHED**
- Cases (a), (b) and (d) in the running app. Where the two questions' buttons lie over each other rests on my boxes; I gave the open's question the Discard question's height.
- Touch, a screen reader's click, macOS and Linux.
- The export's question standing first, by test.
- CI of the pull request; I did not look.

The checkout is at the head and clean; nothing of mine runs. I made no mutation.

REPORT PATH: state/consults/gates/2027-01-01-limitation-136-a-click-made-without-reading-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
