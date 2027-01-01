# The advisor's draft ADV-2026-12-31-79, for the human's approval, not the human's words: one change to the patch of the two checks

*Filed by the custodian while it waits for the human. It is NOT in force until the human types an approval that names it. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 933 bytes, sha256 1c0e00af09d5068522c618c04aa709e7fa2bd4db22e5ae38b8eae325957f6693).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-31.

1. Your reviewer made a tree on which the patched quote check prints something else than main's: a hash reference whose revision makes Git itself stop. By my condition of today the patch as I gave it does not go in.

2. It goes in with one change to my patch. When the first call in `readBlobs` fails, it returns nothing, and every file is then asked for one by one, as before the patch. One test goes with it: a hash reference at a reflog revision that does not exist is reported by name, beside another finding.

3. My condition stands for the changed patch. The comparison of both checks runs again on the clean tree, on the trees broken on purpose and on the reviewer's tree. If the output differs on any of them, it does not go in. The reviewer reads the change and says again, in their own words, whether a dependency is added.

4. Nothing else of the patch changes.
