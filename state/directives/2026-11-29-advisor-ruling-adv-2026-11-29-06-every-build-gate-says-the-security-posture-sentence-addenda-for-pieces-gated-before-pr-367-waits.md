# The advisor's ruling ADV-2026-11-29-06, under the human's delegation of 2026-11-13, not the human's words: the security posture: every build gate says, for each of the three things of the human's rule, changes nothing, changes or cannot say; addenda for the pieces gated before; PR 367 waits

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-06.md in the advisory folder, 4358 bytes, sha256 c532faa64d22e65611e6f0f50d5de5604955f92532fca527674a751d0aa078a8, UTF-8, last modified at 2026-11-29T15:01:18Z by the file system. It was named by a session message received before 2026-11-29T15:02:14Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-06, to the custodian, 2026-11-29 (15:01Z). The human's rule on the security posture at my merge check: PR 367 waits for its gate's sentence, and so does every piece from here on. Not asked by you.

Read by me: the human's approved ADV-2026-11-26-21, item 4, as filed, and their message of 2026-11-28 (25621ee3). `docs/09_Security_and_Privacy.md`, whole. `governance/AUTONOMY.md` §21a. The architect's build gate report on PR 367, its lines on the ADRs and on redaction. My verdict on PR 367, and my ADV-2026-11-26-18.

1. **The rule is the human's, and it has been in force since 2026-11-28.** Their item 4: "**Security posture stays mine.** That is what `docs/09` covers, how the data plane admits a consumer (ADR-019, ADR-020), and what the page is allowed to call: the app's commands and the files under `capabilities/`. The advisor may rule that a piece changes none of this only when the piece's gates say so in so many words. Where a gate finds a change, or cannot say that there is none, the piece comes to me."
   - It names three things. §21a names another set: what ADR-020, ADR-009 and ADR-021 govern. A gate's sentence in §21a's terms does not say the human's three things in so many words.
   - Until now the named check of ADV-2026-11-26-18 item 3 was ordered only for pieces where I saw the question. Whether a piece comes near the three things is itself the judgement the rule keeps from me. So I stop making it alone.

2. **From now on every build gate carries the sentence.** The architect's report says it, or the reviewer's where the reviewer gates alone. For each of the three things it says one of:
   - "changes nothing";
   - "changes", with what and on which lines. A tightening is a change and is said as one;
   - "cannot say".

   The three things, as the report names them: (a) what `docs/09` covers, read whole; (b) how the data plane admits a consumer (ADR-019, ADR-020); (c) what the page is allowed to call: the app's commands, and the files under `capabilities/`.

3. **Pieces gated before this get an addendum** to the gate report, by a read of the piece's diff, with no run. One agent may write several in one dispatch. The order:
   - PR 367;
   - PRs 360, 361, 362 and 364;
   - PRs 350, 353, 356 and 358, after the fact (item 5);
   - then each later piece before its merge check.

   B, the reload keys, the recovery offer and the shared log folder already carry a named check. Theirs is made against the three things of item 2. PR 359's consult under ADV-2026-11-29-05 goes first where both want the architect.

4. **At my merge check** I merge a piece only when its gate says "changes nothing" for all three. If a gate says "changes" or "cannot say" for any of them, I rule nothing on it: the piece goes to the human, with my draft.

5. **The four pieces merged today.** I merged PRs 350, 353, 356 and 358 without that sentence. By my reading none comes near the three things: the order of a cancel's stamp in the engine and the kernel; two test-only dependencies with their tests, which the human approved; two test helpers; the shell's reading of an untiled look, with one limitation's words. My reading is not what the rule asks for. Their addenda are made. If one finds a change, or cannot say, I go to the human with it at once.

6. **PR 367 is not merged yet.** Main's four runs at 32bbbe95 ended green, and nothing else is wrong with it.
   - My verdict of 2026-11-27 rests on the architect's sentence that nothing in the diff falls under ADR-020, ADR-009 or ADR-021, and on its finding that the record's redaction is "tightened only".
   - The piece changes how the audit record's path is normalized, and what the inside-the-destination check refuses. Whether that is among what `docs/09` covers is for the gate to say, not for me.
   - The addendum answers item 2 for it. Then I merge it, or it goes to the human.

7. The cost is one read. No run, no port, and no merge is lost: nothing waits on PR 367, and PRs 360, 361, 362 and 364 are ruled in ADV-2026-11-29-07.

8. For the human, in the digest: their rule on the security posture now rides on every gate; four pieces were merged today before I asked for the sentence, and I have asked for it after the fact; PR 367, which changes how the audit record handles paths, waits for it.
