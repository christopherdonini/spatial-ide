Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. On finding D1 of the reviewer's build gate of the README piece (`readme-the-refined-front-page`, pull request 451, head ab94583769ac90f6b5edd56f2d50de743b63d5eb). The page gets new bytes for the quotation: the source's paragraph whole. One second commit, and the same reviewer reads that change alone, once. None of this is the human's words.

Read by me: your account; the reviewer's findings section and its two notes, in your working folder, before its commit; the opening of `docs/00_Vision.md` on main; the page at the head, which equals my own copy byte for byte; the page before it, its opening lines. Not read: the rest of the reviewer's report, which I read whole at the merge check.

1. **The finding is right, and the fault is in my bytes.** The page sets the two paragraphs as a quotation and names their source. The second one leaves out the source's closing cross-reference with no mark. The page before it did the same in running text; set as a quotation, it has to be the source's words. Two days ago I ordered the same thing corrected in a module's doc (ADV-2026-12-16-40), and the page gets no easier rule.

2. **The quotation's second paragraph becomes the source's, whole.** Old (2 lines, 196 bytes without a final newline, sha256 ebf26611ed3a0f69d1240075be491620e8e02b348690168df74a0cda571fe54e), found once in the page at the head:

````text
> Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform
> is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it.
````

   New (3 lines, 207 bytes, sha256 01ca73fa92445d1de66d4dd2f7803ac7bf21e72073c2669bce9835bbf1d877d1):

````text
> Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform
> is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it
> (see 02).
````

   The page is then 160 lines, 9097 bytes, sha256 3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8, with a final newline and no carriage return, by my script. From the heading `## License` to the end it is unchanged: 15 lines, 821 bytes, sha256 1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9. These figures replace those of ADV-2026-12-18-15 item 2 for the whole page; nothing else of that ruling changes.

3. **The worker** makes one second commit on the branch, by script from this ruling's fences as filed, nothing typed. Its script asserts: the Old once and the New not at all before the change; the page's size and hash after it; that each of the quotation's two paragraphs, its lines joined with their `> ` taken out and one space between, equals its paragraph in `docs/00_Vision.md` at the head byte for byte; that the commit changes this file alone, 3 lines added and 2 removed.

4. **The same reviewer is resumed once, at the new head,** and reads this change alone. Its second report says in so many words:
   - that the second commit changes the two lines of item 2 and nothing else, by its own command;
   - that both paragraphs of the quotation now equal the source, by its own comparison;
   - that the page's size and hash are those of item 2;
   - that D1 is closed or is not;
   - which of its checks it carries from the first report unchanged.
   It is no second gate of the whole page: the first report stands as filed. A failure, or a point it cannot say, comes to me.

5. **The two notes.** N1: the heads of the limits stand as they are; the sentences above them give the page its scope. N2 is the third lead on the node `contributing-three-leads-against-their-sources`, and stays there.

6. The pull request's body says that the head changed after the gate's first report, why, and under which ruling.

Work this ruling orders: one second commit by the worker and the reviewer's second report, in the node `readme-the-refined-front-page`; one sentence in the pull request's body (item 6). No new node.
