PIECE P-B, AMENDMENT 2: THE POINTS OF BOTH NARROW READS AS ONE LIST, FOR THE ADVISOR (ADV-2026-12-23-29 item 6)

Both reads hold with corrections. The architect has 9 points, 5 of them blocking; the reviewer 13, 9 blocking. All are words of the amendment but one: point 7 of the architect changes what is built. Draft 6 holds all of them. It stands beside this list as `state/consults/2026-12-23-covering-piece-p-b-amendment-2-draft-6-not-in-force.md` and is committed to the form only after the advisor's word. With its 24 blocks made, the form's sections are 54149 bytes, sha256 6f3306bc9142c9c218b304e13b448a3229b7240adf5cb18dc0a41d34a19ebfde.

The two reads: `state/consults/gates/2026-12-23-covering-piece-p-b-amendment-2-narrow-read-architect.md` (A) and `state/consults/gates/2026-12-23-covering-piece-p-b-amendment-2-narrow-read-reviewer.md` (R). The number after the letter is the read's own point.

## 1. Two wordings for one place: the custodian's joined words, to be ruled

They do not contradict each other. Each joined text takes the fuller one and adds what only the other has.

**J1. How long the cancelled statement's lease is still out (A1, R1).** Draft 5 said that the shell cancels by a CANCEL frame. That was the custodian's error; both found it.
```
The shell cancels by the control plane's `cancel`, which reaches the producer's own token and is answered at once; the producer may then still hold the lease. The shell does not wait for that answer. So it can ask for a tile while the lease is still out, and that tile can be refused at its ticket for want of a connection when the other leases are taken. On this way the stream's terminal comes only after the lease is back. A CANCEL frame is answered by the data plane at once, and there the terminal can come first; the shell does not cancel a running statement by one.
```

**J2. Claim C15 (A2, R3).**
```
No tile is asked for before the statement has given way: the cancel of a running stream goes out first; a ticket still being minted is given up first, cancelled when it arrives, and its stream never started. In both cases the statement is asked again once those tiles have ended.
```

**J3. §2.9, its first sentences (A3, R2).**
```
The statement holds one `Stream` lease, and no tile is asked for while its state is `running`. After a plan has cancelled it the lease can still be out for the time of the cancel. Where its ticket was still being minted, the lease can be out, and the engine can read for it beside the tiles, until the ticket has come and its cancel has taken effect. "That time" below means either.
```

**J4. §2.5, what the session's function does (A6, R7).** The reviewer's words, then the architect's last sentence.
```
The session passes a function that, where the state is `running`, calls `cancelUnplacedRows()` and writes the log line on giving way, and does nothing else: no status is sent there, and the end of the plan sends it. It is the fifth caller of `cancelUnplacedRows()`, beside the four named above, and the only one that writes that line. The attempt is compared as soon as the ticket arrives, before the attach, and again after it.
```

**J5. Run Q3, which trials count and what is printed (A8, R9).**
```
A trial of the first kind counts only where the log line on giving way stands in it with the stream's handle; one that does not is made again and counted, and its time to the first tile batch is printed; more than 20 made again goes to the advisor. Those whose ticket was still being minted are printed apart. Reported with no stop, in either kind: for the plan's first three tiles, from each ticket asked for to the ticket arrived, the longest of the three; the cost of a new connection in place of the discarded one falls there.
```

**The product caller of the new option (A9, R12):** the architect's words, in §9's own list (Y24). The reviewer's line would say the same a second time.

## 2. Taken as the read words them

- **The architect alone:** A4 (the retry not while over budget, and the three sentences the view can end on); A5 (two new blocks, Y22 and Y23, see 3.2).
- **The reviewer alone:** R2's second part (P5); R4 (C16); R5 (C2); R6 (S18 stronger); R8 (Q5's stop could be empty); R10 (S20 holds "and not before"); R11 (E4's count); R13 and its section 7 (the size).
- **The custodian's own, from the reviewer's section 4:** two mutations of the reviewer's left every test green. With R6 the test S18 holds both, so they stand as M38 (the held rows let go when the statement gives way) and M39 (the log line never written). 39 mutations.

## 3. What the advisor decides

1. **A7, the only point that changes what is built.** While a camera change waits for its plan, a tile that ends would ask for a statement which that plan cancels at once, and a connection is thrown away each time. The architect's sentence: it is not asked for in that time; the end of that plan asks. The custodian recommends taking it: one condition on a value the session already has, one line in S18. Draft 6 has both. If it is left, the sentence in Y3 and the line in Y9 fall out, and nothing else changes.
2. **The exception to ADR-034 Decision 4 (b) grows by a fourth ending:** a plan that asks for a tile ends the statement without its counted end, until the statement asked again has ended. That is the human's to allow. It belongs in the one draft already owed to them before P-B's merge; it holds up no code.
3. **The note for ADR-028** (the fence of ADV-2026-12-23-01, 3381 bytes). By the architect one clause becomes untrue and three are silent; section 5 of that read has the four pairs. Each OLD stands once in the fence. With the four made the note is 3895 bytes, sha256 07fd5588a9eee985d7a514403c7d8f0480d58b498ff8ae87024d60bfd7a8a6ce. The words are the advisor's; a new fence is asked for before the session's commit, or by the build gates at the latest.
4. **The size.** The reviewer puts the tests at 2,210 to 2,275 lines before Amendment 1's additions, against a ceiling of 2,200. So the ceiling will be passed. The amendment says so, class 8, and §7 is not edited.
5. **The proposed node** `a-request-refused-for-want-of-a-connection-what-the-shell-does-and-shows`. ADV-2026-12-23-32 item 5 grades it when this amendment and its two reads are there. What they add: the tile's retry is once a candidacy, for this code alone and not while over budget; the shell cancels by the control plane's `cancel` and does not wait for it, so an Apply, the Table or an export pressed in that time can meet the refusal; no test holds the last two.

## 4. What stays as it was

The decision itself. Both reads find the hook at the right seam, every OLD once, the figures equal to P-A's section, and no change for docs/09, ADR-019 or ADR-020 (the architect from the code; neither read opened those three).

REPORT PATH: state/consults/2026-12-23-covering-piece-p-b-amendment-2-the-points-of-both-reads-as-one-list.md

---

*The custodian's own paper, whole (6938 bytes, sha256 8bf83638ed597d14811e7950138b50e083baf4248d6fce853ab566b2fa1c037b).*
