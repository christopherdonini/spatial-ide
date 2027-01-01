LIMITATION 135, ONE SENTENCE MORE: drafted two sentences; clauses 6, seen in a run 4, read in the code 2; other places of the item to change 1 (in its comment; none in the item's text)

Read: the item as laid (at b602e2657), form-3.md; code on main @ 3f0e402e, whose `kernel/src` equals the code of my runs (bc235d512).

**1. The sentences**
```
If a link in the path is changed while `publish-bundle` writes the bundle's files, it can report success although the bundle stands in the folder to which the link then leads and lacks its data and other files. A bundle without its `data` folder is not complete: do not pass it on.
```

**2. Place**
In the item's text, directly after: `the bundle can go to where the link then leads, with `--grant-destination` too.`
This stands once. Nothing in the text becomes untrue or is said twice: the sentence before tells where the bundle goes, these tell that it can be incomplete under a success. The last sentence, on the app, stays true.

In the comment, one place is overtaken by my runs (stands once):
OLD: `Read only, not run: a link changed after the answer, with the option that takes the answer from the command line, or during the writing; and the app's own export. By the same reading, when a link is changed`
NEW: `Read only, not run: a link changed between the answer and the making of the work folder; and the app's own export. Run on Windows at bc235d512 in a test of the kernel: when a link is changed`

**3. The comment's added words**
Directly after: `with a bundle in the new place that lacks files.` (stands once)
```
The two sentences on a link changed while the bundle's files are written are the reviewer's, from its runs at bc235d512 (state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-form-gate-reviewer.md), ruled in ADV-2027-01-01-<number>; they are not the human's words. Run on Windows with the real program and the option that takes the answer from the command line, the link pointed at a second folder while the viewer's files were written: two of three runs ended with exit code 0 and an audit record that says success and names the first folder, over a bundle in the second folder in which 9 of the 64 files that its manifest lists were missing, the data, the style and the start page among them; the third run was ended by the test's time limit while it still wrote. In the test of the kernel the same false success was seen where the link was taken away, and where a folder in the path was deleted or replaced, at that moment. Where the code does it, by symbol, in kernel/src/publish/mod.rs: Staging::create_dir makes missing folders again, the work folder too, where the path then leads; build_manifest lists the files from what was written and does not look for them on the disk; Staging::finalize renames the work folder that it finds there. The folder `data` is made for every bundle (DATA_DIR in kernel/src/bundle/mod.rs). Not run: the app, Linux, macOS, and a drive letter that stands for a network folder.
```
The option is described and not spelled, since an HTML comment should hold no double hyphen; the present comment does the same.

**4. Clauses**
1. A link in the path changed while the files are written: seen (base.drive4; kernel test, phase `WritingViewer`).
2. It can report success: seen, exit 0 and the record. "Can" is needed: at the partitions, the style, the manifest and the end the publish failed in my runs.
3. The bundle stands where the link then leads: seen.
4. It lacks its data and other files: seen.
5. Without `data` it is not complete: read (`run_inner` makes `DATA_DIR` without a condition). Every false success I saw lacked its data. The sentence does not say that a bundle with `data` is complete, which would be more than I know.
6. "Do not pass it on": advice that follows from 5; no run.

**5. The ordinary case**
- A link that stays: true, and it does not alarm; the sentence needs a change during the writing.
- No link, but a folder deleted or replaced during the writing: true, but silent, and that user meets the same false success (rows 15 and 16, kernel test only). The second sentence helps this user as well. If the advisor wants the case named, this first sentence is also true of my runs:
```
If a link in the path is changed, or a folder in it is deleted or replaced, while `publish-bundle` writes the bundle's files, it can report success over a bundle that lacks its data and other files; with a changed link, that bundle stands in the folder to which the link then leads.
```
I would take the first draft: it holds only what the real program showed.
- An export from the app: the sentence names `publish-bundle` and claims nothing of the app. By reading, the app runs the same code (`boundary::execute`), so the comment says "not run", not "does not happen".

**6. After the change of form-3.md**
Both sentences go out whole, from "If a link in the path is changed while" to "do not pass it on." The second stays true as a fact, but its ground here is gone. In the comment go the added words, and the words on a link changed while the source is read again and during the writing. What form-3.md leaves open (a copied folder; a single deleted file) has other causes and is not covered by these sentences. Section 7 of form-3.md names one sentence to take out; if this draft is ruled, it should say two.

**7. Not established**
- The prompt's way at this moment with the real program: my runs used `--approve`. By reading it is the same code after the answer.
- The app, Linux, macOS, a network drive letter.
- What the viewer shows for such a bundle: never opened.
- The code at b602e2657 itself: I read main before that merge.

REPORT PATH: state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-the-sentence-for-limitation-135-drafted-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
