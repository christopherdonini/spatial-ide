# G-ST at its merged head and at row M16's fix: the four checks of ADV-2026-12-12-25 item 3, by the custodian's script

*The custodian's two scripts, read only, written fresh on 2026-12-12, over git objects. The first ran at the merged head 6906da9c (3043 bytes of output, sha256 a9aa557149beec5dc40e4745815ed3810f314b30230b0d016fa72256bca07074). The second ran at 1ad8caef, as ADV-2026-12-12-27 item 3 has it (2488 bytes, sha256 1117a13c2e8691e7e22284c49da183911ea779b90882f160ea6361ea507a70c4). Both outputs follow, each as it came. All four checks hold at both heads.*

---

# G-ST at the merged head 6906da9ce58b9f3174d026f9dd634bc4ebde64d6: the four checks of ADV-2026-12-12-25 item 3
W 6046716c3f314d7b57c86552548af1d21ec41e54; M 597d0a32f690703bd33b929b49122e7c2591529c; merge base 4ce2f3462992ca56ce3f44141eb2483444076cdd; H's parents W and M. Branch paths 11; main's paths since the merge base 91; shared 3.

## 1. The 8 paths main did not change: H's blob equals W's
- EQUAL frontends/shell/e2e/layout.mjs e652054fd734b550c68159feea7173e29b6b374b
- EQUAL frontends/shell/e2e/open-fills-fit-view.mjs b3411a7a1fbf33d809bbd95eb291fa1b883755c0
- EQUAL frontends/shell/e2e/regression.mjs d7cfa402bfb51e58270852fd3391a55b0c7b2183
- EQUAL frontends/shell/src/App.streamFailure.test.tsx d61c79215b2dad61f2f0cb9640860a87406ec845
- EQUAL frontends/shell/src/residency/candidateArmSession.refusal.test.ts 709693866f2d3d8a0e912b7ca33049311439d6a8
- EQUAL frontends/shell/src/residency/candidateArmSession.test.ts d60bf2bf90cd315f3d3e9e36296988ee52eab495
- EQUAL frontends/shell/src/residency/residencyStatus.test.ts 644f009eb9eef8f18b3c3522b34fe6f4c319a437
- EQUAL frontends/shell/src/residency/residencyStatus.ts 1e5ddd9028baf49ec3a9ed4335811d598f837471

## 2. The 3 shared paths: H's bytes equal git merge-file of W (ours), the merge base and M (theirs)
- EQUAL KNOWN-LIMITATIONS.md (merge-file exit 0; 300429 B)
- EQUAL frontends/shell/MANUAL-WALKTHROUGH.md (merge-file exit 0; 410080 B)
- EQUAL frontends/shell/src/residency/candidateArmSession.ts (merge-file exit 0; 150064 B)

## 3. frontends/shell/src/residency/candidateArmSession.ts: H differs from M by the branch's one line and nothing else: HOLDS
- H against M: 2 changed lines; the branch (merge base to W): 2; identical: true
    - * ("Showing all N features in view") -- read by that same function to decide whether a later silent
    + * (C-1, "Showing all features in view. N features loaded, including any outside the view.") -- read by that same function to decide whether a later silent

## 4. The span check on the merged tree: every product line at H holding an Old fragment, against the same at W (file and line text, as a multiset)
- C-1 "features in view": H 33 lines, W 33; at H and not at W: 0; at W and not at H: 0
- C-2 "the farthest areas of this view are not drawn": H 1 lines, W 1; at H and not at W: 0; at W and not at H: 0
- C-2 "Zoom in to see more detail": H 12 lines, W 12; at H and not at W: 0; at W and not at H: 0
- W1 "The data for the map failed to load": H 0 lines, W 0; at H and not at W: 0; at W and not at H: 0
- W1 "Open the file again to retry": H 0 lines, W 0; at H and not at W: 0; at W and not at H: 0
- W2 "The data for this view failed to load": H 0 lines, W 0; at H and not at W: 0; at W and not at H: 0
- W2 "Pan or zoom to retry": H 0 lines, W 0; at H and not at W: 0; at W and not at H: 0
- In all: 46 product lines at H; 0 not at W; 0 at W and not at H. W's places are those the strings table at 6046716c read against the form.

RESULT: checks 1 to 3 HOLD; check 4: H holds the Old fragments at exactly W's places.

---

# G-ST at the new head 1ad8caefc002e5780fcece5d46af5e86a2da74c0: the four checks of ADV-2026-12-12-25 item 3, as ADV-2026-12-12-27 item 3 has them
N's parent is the merged head H 6906da9ce58b9f3174d026f9dd634bc4ebde64d6 (parents W 6046716c and M 597d0a32; merge base 4ce2f346). Paths H to N: frontends/shell/MANUAL-WALKTHROUGH.md.

## 1. The 8 paths main did not change: N's blob equals W's
- EQUAL frontends/shell/e2e/layout.mjs
- EQUAL frontends/shell/e2e/open-fills-fit-view.mjs
- EQUAL frontends/shell/e2e/regression.mjs
- EQUAL frontends/shell/src/App.streamFailure.test.tsx
- EQUAL frontends/shell/src/residency/candidateArmSession.refusal.test.ts
- EQUAL frontends/shell/src/residency/candidateArmSession.test.ts
- EQUAL frontends/shell/src/residency/residencyStatus.test.ts
- EQUAL frontends/shell/src/residency/residencyStatus.ts

## 2. The 3 shared paths against git merge-file of W (ours), the merge base and M (theirs); the walkthrough with row M16's line excepted
- EQUAL KNOWN-LIMITATIONS.md (merge-file exit 0)
- EQUAL BUT ROW M16 frontends/shell/MANUAL-WALKTHROUGH.md (merge-file exit 0): lines differing from merge-file's result 912; row M16's line at N equals H's with the two references' paths replaced and nothing else: true
- EQUAL frontends/shell/src/residency/candidateArmSession.ts (merge-file exit 0)

## 3. frontends/shell/src/residency/candidateArmSession.ts: N differs from M by the branch's one line and nothing else: HOLDS

## 4. The span check at N: every product line holding an Old fragment, against the same at W (file and line text as a multiset; row M16's two references read at their new path on both sides)
- C-1 "features in view": N 33 lines, W 33; at N and not at W: 0; at W and not at N: 0
- C-2 "the farthest areas of this view are not drawn": N 1 lines, W 1; at N and not at W: 0; at W and not at N: 0
- C-2 "Zoom in to see more detail": N 12 lines, W 12; at N and not at W: 0; at W and not at N: 0
- W1 "The data for the map failed to load": N 0 lines, W 0; at N and not at W: 0; at W and not at N: 0
- W1 "Open the file again to retry": N 0 lines, W 0; at N and not at W: 0; at W and not at N: 0
- W2 "The data for this view failed to load": N 0 lines, W 0; at N and not at W: 0; at W and not at N: 0
- W2 "Pan or zoom to retry": N 0 lines, W 0; at N and not at W: 0; at W and not at N: 0
- In all: 46 product lines at N; 0 not at W; 0 at W and not at N.

RESULT: checks 1 to 3 HOLD; check 4: N holds the Old fragments at exactly W's places.
