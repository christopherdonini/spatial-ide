# The advisor's ruling ADV-2026-12-14-10, under the human's delegation of 2026-11-13, not the human's words: G-N1's twin on `release/v0.2`: item 8's words for the branch; no ADR-024 note in the twin; the other open points; the form may be written

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-14-10.md in the advisory folder, 5082 bytes, sha256 9da1283f8ee70d61964b336cbdbbdedac25e33d3e6da8bb3934343f39efdbfdd, 2026-12-14T16:15:14Z (the file's modification time). Received in the custodian's session before 2026-12-14T16:15:31Z (date -u, the hold note). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

# ADV-2026-12-14-10: G-N1's twin on `release/v0.2`: item 8's words for the branch; no ADR-024 note in the twin; the other open points; the form may be written

Written 2026-12-14 after 16:14Z, on the architect's draft and your message.

Read by me: the architect's draft whole (`state/drafts/2026-12-14-the-filter-scope-sentence-g-n1-twin-on-release-v0-2-architect-draft.md`); KNOWN-LIMITATIONS item 8 on `release/v0.2` at 4c7f9dd5; on that branch, the two row-scope sentences of the host and the headings of ADR-024's appended notes; items 6 and 7 of the human's approved ADV-2026-12-06-14, and item 4 of the grant of 2026-11-13. Not read: the branch's code beyond those lines, which the draft reads and the gates check. Nothing was run.

1. **Open point 1: (a). Item 8's New on the branch** is the branch's Old with two sentences changed, in my words.
   - The Current view sentence. Old:

````text
With **Current view** chosen, the Export section and the approval dialog both show a sentence, marked **[P6 placeholder]**, saying that the bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1).
````

     New, with N1 inside it copied by script from its filed source:

````text
With **Current view** chosen and a filter applied, the Export section and the approval dialog both show the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."*
````

   - The rows sentence. Old:

````text
Rows you filtered out of the map are in the bundle.
````

     New:

````text
Rows your filter hides are in the bundle when they fall in the chosen scope: under **Whole dataset**, all of them; under **Current view**, those whose bounding box meets the extent given in the dialog's row-scope line.
````

   - Every other sentence of the item stays as the branch has it.
   - The sentence appended to the item's comment, with its date and the piece's name filled at the commit:

````text
Revised <date> by <piece>: the Current view sentence is the human's own words, block (ii) N1 of the sitting of 2026-12-05 without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no mark (OPEN-5 (a)); the item's changed words are the advisor's (ADV-2026-12-14-10 item 1), not the human's.
````

   - "whose bounding box meets" stands on the read of item 4. If that read finds it untrue on the branch, the words come to me before the build commit.

2. **Open point 2: (b). The twin appends no note to ADR-024.**
   - The human's approval puts the strings into v0.2 with "what holds their words, and nothing else" (ADV-2026-12-06-14 item 7), and what a release contains is theirs (the grant, item 4 (a)). ADR-024 holds none of the sentence's words. I am not sure a note there is inside that approval, so I do not rule it in.
   - The form declares the gap in plain words: after the twin, "discharged verbatim" in ADR-024's Decision no longer describes the constant on the branch; main's note of 2026-12-14 records the same fact for main; whether v0.2 carries such a note is the human's to say.
   - The piece then has five files. ADR-024 is not touched on the branch, and the form's block-on-sight says so.
   - A build gate that reads this gap as a finding names it; it is answered by this item and does not hold the piece.
   - I put the question to the human with what else v0.2 contains, not now.

3. **Open points 3, 4 and 5: (a) each.** The test comment says "as on release/v0.2 before this piece". The kept tail in `types.ts` stays and goes to the docs lane as a lead. The piece's name in the comment is the twin's.

4. **Open point 6: (a).** The architect reads the branch's `Dataset::build_sql` and its use by the publish stream narrowly, at the form's commit, before any code.

5. **Open points 7 and 8: as recommended.** The tester's brief names the store and the build of the twin's head and carries items 1 and 3 of ADV-2026-12-13-28. You name the CI runs of a pull request into `release/v0.2`.

6. **Open point 9: declared in the form,** without the ADR-024 block: the two comments' third lines, the test comment, and item 8 with its comment. They are settled when `release/v0.2` and main meet.

7. **The rest of the draft stands:** N1 in both copies, byte for byte from the human's approved text; the two doc comments with the branch's own tails; the walkthrough's G8 span as on main; the new test; the mutation; one run of the export-view suite at the head; the gaps D-7 and D-8.

8. **The form: the full form and both build gates.** On this branch the sentence shows inside the approval dialog. The human's approval covers that: it changes nothing of the dialog beyond N1's sentence (ADV-2026-12-06-14 item 8). Each build gate gives the three posture sentences. Anything but "changes nothing" comes to me, and I take it to the human. Nothing is merged from main into the branch, and I check and merge the twin (the human's approved ADV-2026-11-26-21, item 1).

9. Reserved here: whether v0.2 carries an ADR-024 note (item 2). Nothing else.
