Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On lead-data's reading of a published bundle opened at its root. None of this is the human's words.

Read by me: the reading as filed under `state/consults/`, its sections 1 to 5; the README's sentence on the bundle and item 12 of KNOWN-LIMITATIONS on main; in the walkthrough's server script on main, the lines that add `index.html` to a path ending in a slash, answer `not found`, and print the address at start. Not read: the publish code; ADR-017; the viewer's source. The words below stand on the reading and on those lines, and the reviewer signs each clause against the code before the merge.

1. **The reading is taken. The publish is not at fault.** A bundle's page is `viewer/index.html`, its root holds three JSON files and two folders and no page, and every doc that names an address names that page. The node is no longer a lead on the publish.

2. **What is left is words, S3.** The README and item 12 of KNOWN-LIMITATIONS say that a bundle opens once its folder is served and do not say at which address. A user who serves the folder and opens the bare address gets `not found` from the walkthrough's script. Two texts change.
   - In the README's feature list, the sentence on the bundle becomes, joined on one line and wrapped by the worker at the file's width:

````text
The bundle is a folder holding the data, a viewer page and a manifest; it opens in a browser, with your style, once the folder is served over HTTP, at `viewer/index.html` under the served address, and the application does not serve it.
````

   - In item 12 of KNOWN-LIMITATIONS, this sentence is added after the sentence that ends with the checkout's folder name and before "The installed application ships", wrapped the same way:

````text
The page to open is `viewer/index.html` under the served address; the folder's own address holds no page, and that script answers `not found` there.
````

   - No other word of either text changes. The item's comment gains one clause naming this ruling and the script's two lines by symbol or quoted text, never by line number.

3. **The same piece corrects one comment** (the reading's note 4): the layout block in the module doc of the kernel's bundle module names `viewer/NOTICE.txt` beside the two viewer files it lists. Comment lines only.

4. **The piece:** the node `published-bundle-opened-at-its-root-shows-nothing`, retitled for the words; the five-line form, by you; a worker; the reviewer alone. Three files: the README, KNOWN-LIMITATIONS and that module's doc. The reviewer says that only comment lines change in the kernel file and gives the three posture sentences; anything but "changes nothing" three times stops the piece and it comes to me for the human. It takes a place behind the product pieces and displaces none.

5. **A page at the bundle's root is not proposed.** It would change what a publish writes and ADR-017's layout. I put it on the human's page as a note for a sitting, and no node is opened for it before their word.

6. **`file://`** (the reading's note 3). The renderer's README says the targets include hosts of that kind, item 12 says a bundle has to be served, and nothing records a run. One proposed node, a lead, S3: a tester opens a published bundle's page from the file system in the browser the walkthrough uses and records what shows. No fix and no word changes before that. After the tag.

7. **The reading's note 5** (an address without a file name or a final slash) is recorded in the node of item 6.

8. **`release/v0.2`** holds item 12 too, by its heading. Nothing of this goes there; it is noted for the human with what else v0.2 contains.

Work this ruling orders: the words piece in the node `published-bundle-opened-at-its-root-shows-nothing` (retitled); one proposed node for item 6, which you add now and name to me.
