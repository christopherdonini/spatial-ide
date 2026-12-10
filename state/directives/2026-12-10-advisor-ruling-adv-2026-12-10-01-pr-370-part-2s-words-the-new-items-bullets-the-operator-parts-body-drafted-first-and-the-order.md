# The advisor's ruling ADV-2026-12-10-01, under the human's delegation of 2026-11-13, not the human's words: PR 370's Part 2 words: the new item's bullets 1 to 3 and the two added ones, the open points, the operator Part's body drafted first, and the order

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-01.md in the advisory folder, 7407 bytes, sha256 5f7ddc84d499ea592dc09fcbd05bfddcc61602894ab2902dec06274ee33a0cf9, UTF-8, last modified at 2026-12-10T00:46:13Z by the file system. It was named by a session message received before 2026-12-10T00:47:08Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-01. PR 370, the recovery offer: Part 2's words. It answers lead-data's draft (state/drafts/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-words-draft-lead-data.md) and its open points O-1 to O-7. The words below are the advisor's, not the human's.

Read by me: the draft, whole; on the PR's branch, `handleRecovered` and `commitFilterChange`'s comment in the shell's App.tsx, the `filter.apply` and `filter.clauses.set` cases of viewTransitions.ts, RecoveryOffer.tsx whole (at 8f35b2ab; the commit after it changes no shell file), the guidance of the four recovery codes in formatRefusal.ts, and in the kernel's recovery.rs `entry`, `reserve`, `adopt_bound`, `bindable` and the line where each of `discard_recoverable` and `recover_session` reserves; KNOWN-LIMITATIONS item 73 on the branch; Part AD's opening paragraph; my rulings ADV-2026-11-23-39 items 3, 6 and 7, ADV-2026-11-28-17 item 8, ADV-2026-12-06-27 item 12, ADV-2026-12-07-04 items 5 and 6, ADV-2026-12-07-18 item 14. Not read: the test K-C49 (I take its name and lead-data's account of it); `combineClauses`; what a normal end does to a record this run holds (I take the architect's finding that ADV-2026-12-07-18 item 14 records); the ADR-036 note against the code (the gates do that, clause by clause).

**What stands as drafted**

1. Item 43 (the title and the sentence), item 70 (whole) and the ADR-036 note stand as ADV-2026-11-23-39 items 3 and 4 and ADV-2026-11-23-38 item 8 give them, at the places the draft names. `<N>` in item 43 is the new item's number.

2. The new item's title and its fourth to seventh bullets stand as ADV-2026-11-23-39 item 5 gives them.

**The new item: three bullets changed, two added**

3. **Bullet 1 (O-3).** A recorded filter step holds the combined filter and no clause, and Recover applies it as `filter.apply`, which leaves one clause holding the filter's text. So neither of the two sentences ADV-2026-11-23-39 item 6 foresaw is exact. The bullet becomes:

````text
    - Recovering restores the applied filter and each style value. The filter comes back in the filter editor as one clause, not as the clauses it was made of, and the map view is not restored.
````

4. **Bullet 2**, in place of the one marked untrue:

````text
    - At a start, a session that never saved whose data cannot be found or read can only be discarded, and no re-link is offered. A saved project's changes are offered when the project has been opened, on the data that open found, also when the file was chosen where it is now, as item 73 says.
````

5. **Bullet 3**, in place of the one marked untrue. It follows R-S10's words of ADV-2026-12-06-25 item 3:

````text
    - A project's offered changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data the project now opens. After a change, Recover is refused and says so, and the offer comes again when the project is next opened. If it is refused with those words right after an open, before any change is made, the changes can only be discarded.
````

6. **Two bullets added after the seventh (O-4)**, in this order. The first is the sentence of ADV-2026-11-28-17 item 8. The second is the route sentence of ADV-2026-12-07-18 item 14.

````text
    - When the app cannot get the list of changes it could offer, it shows no offer and says nothing, and the changes stay on this computer. If the list was refused, the session log has one line for it; after any other failure it has none.
    - If Recover at a start has opened a session's data and the app is then refused when it reads what that data holds, the refusal is shown and the data is closed again. The entry stays in the list, but in that run Recover and Discard on it only say that the changes can no longer be read, and a normal close of the app removes the changes with no question.
````

7. The item so has nine bullets: 1 (item 3), 2 (item 4), 3 (item 5), the four of item 2 unchanged, and the two of item 6.

8. **R-S10 against the route case:** checked. A Recover or Discard on a record this run holds is refused with `skp.recoverable_record_unknown`, whose guidance is R-S9's, not R-S10's. R-S10 stands as it is.

**The open points**

9. **O-1:** the number is 76, as ADV-2026-12-07-04 item 5 says, and it is read again against main at the merge-in.

10. **O-2:** I word no comment. The words worker writes each item's comment within the three things ADV-2026-11-23-39 item 7 names: that the words are the advisor's and not the human's; the rulings by id (ADV-2026-11-23-39 and this one, and for the two added bullets the two rulings item 6 names); and the code by symbol, one for each clause. Item 43's and item 70's present comments keep what still maps and lose what maps only the old text. The gates read the comments with the items.

11. **O-5, J:** no sentence in KNOWN-LIMITATIONS. Its fact needs the page to fail to reach the app's own host; it stays with its plan node and the source comments.

12. **O-7:** item 43's "until you answer, it stays" stands. In the route case the user did answer, with Recover, and item 6's second bullet says what follows.

**The operator Part (O-6)**

13. **OP-R4's row** in the walkthrough is worded for a start. The form's §9 label is not edited (Amendment 74 item 9 already reads it so); the closing amendment says the row's label differs and names this item.

````text
OP-R4: at a start, a session that never saved whose data was moved: not found, Discard only.
````

14. **No new operator row** for a project's record whose data moved. It is a lead for the batch, with K-C49 as its test.

15. **Part AD's sentence** `OP6 joins this Part with step 3.` becomes, with `<letter>` the new Part's letter:

````text
OP6 is run in Part <letter>, the recovery offer's Part, and not in this one.
````

16. **The Part's body is drafted by lead-data for me**, reading only, as its draft of the rows was: the heading, the opening paragraph in the form of Part AD's and Part AH's (the form and section it is the Operator gate of; the build it is run on; that no duration appears; that every sentence is a draft for the human's sight and none is the human's wording), the Before line, each row's Step and Expected outcome, and the blank Result log.
    - Every string the app shows is named by its symbol and copied from the code at the branch's head, R-S10 in its present words.
    - OP-R4 takes item 13's label, and the other labels stand as the draft gives them.
    - A step the operator cannot make happen by ordinary use is said so in its row, not worded around.
    - The letter is the one after the last Part on the branch, read again at the merge-in like the number.

**The order**

17. The round commit of ADV-2026-12-07-18 item 17 goes ahead and does not wait for this.

18. Part 2's words land in one commit, after I have ruled the Part's body: items 1 to 7, 13 and 15 of this ruling, the Part, and the comments of item 10. A post-result amendment is appended before it, giving this ruling's fences and saying that bullets 1 to 3 of the new item differ from ADV-2026-11-23-39 item 5 and why.

19. Then each gate reads once, as ADV-2026-12-07-18 item 18 says. Both check every clause of the three items and of the note against the code. A finding on a word of mine comes back to me with the gate's words.
