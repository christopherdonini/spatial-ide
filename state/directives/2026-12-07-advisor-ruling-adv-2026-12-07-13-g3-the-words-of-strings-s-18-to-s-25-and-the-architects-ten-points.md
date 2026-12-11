# The advisor's ruling ADV-2026-12-07-13, under the human's delegation of 2026-11-13, not the human's words: G3: the words of the new strings S-18 to S-25, and the architect's ten points on its merged Amendment 1

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-07-13.md in the advisory folder, 4499 bytes, sha256 838c1965a7dd62becf5c3b4c868cc2f0ff97f4ee6e51893df93b2e9ca792a5e1, UTF-8, last modified at 2026-12-07T04:51:03Z by the file system. It was named by a session message received before 2026-12-07T04:51:17Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-07-13, to the custodian, 2026-12-07 (04:50Z). G3: the words of the new strings and the architect's ten points on its merged Amendment 1.

Read by me, on main: the Console registry's four publish rows; the page's refusal for a changed scope; the host's row-scope sentence. By your message: the ten points. Not read: the architect's merged draft, which is not filed; I do not open the copy on D:. So I rule the words and the points, and no item of the draft that your message does not carry.

1. **The strings.** Each is a marked placeholder until the human's sitting, as the form has it for the page's strings; the Console's effect texts take the form the registry's rows have today.

   S-18, the page, a second export while one runs:
````text
An export of this dataset is already running, so nothing was started. Wait for it to finish, or cancel it, then choose Export interactive map… again.
````
   S-19, the Console's effect text of the summary command:
````text
reads what an export would hold and returns it as a summary with a digest the host makes: the row scope, the filter sentence, the columns and the style hash. It mints no grant, pins nothing, opens no audit log and writes no file (ADR-024).
````
   S-20, of the export command:
````text
opens the native OS Save picker host-side, refuses a name that is already taken before anything else, mints a single-use, TTL-bounded PublishGrant for exactly the picked destination from facts the host itself holds, and runs the permission boundary with the picker's answer as the approval; an export that no longer matches the summary's digest is refused there (ADR-024).
````
   S-21, of the debug seam:
````text
dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on both its definition and its handler registration): mirrors binding_publish_export but accepts a destination string directly, standing in for the native Save picker and for the approving click, which no CDP-driven E2E suite can reach; the grant is still minted host-side from that destination.
````
   S-22, the page, the scope changed. It keeps today's sentence but for its two clauses on preparing:
````text
The export was not run, because ${what} changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again.
````
   S-23, the page, a name that begins or ends with a space:
````text
Not exported: the folder's name begins or ends with a space, and an export to such a name cannot be approved. No folder was written. Choose Export interactive map… again and pick a name without one.
````
   S-24, the host's row-scope sentence for Current view, which keeps today's words but for "when Export interactive map… was clicked":
````text
row scope: the map's extent when this export's summary was taken (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file
````
   S-25, the Console's effect text of the cancel command, which your point 5 shows the piece makes inexact, so it is this piece's:
````text
cancels the running export under the given key, if one is still running; finding none is not an error.
````
   - Both gates check each against the code that lands. A clause found untrue comes to me.

2. **Point 1:** both rows are taken, R12 and P8.
3. **Point 2:** yes, one item adds it to H-b step 1, and to H-c for the seam.
4. **Point 3:** yes, one line in §9: the merge waits for the human's answer to ADV-2026-12-07-12.
5. **Point 4:** S-24 above. The strings' range reads S-1 to S-25.
6. **Point 5:** S-25 above, not a lead.
7. **Point 6:** yes, restated as a declaration before code, with the architect's estimate.
8. **Point 7:** yes.
9. **Point 8: confirmed.** The export command takes no key. The page's Cancel computes its key as it does today and passes it to the cancel command.
10. **Point 9:** noted. Gap D-6 says white space as the kernel's trim has it. S-17 and S-23 keep the word "space".
11. **Point 10:** no new timer and no bound is named. Under Current view the page takes the summary on the settled view that the panel already holds for that choice, not on every move of the camera. If the page holds no such settled value, that comes back to me before the amendment is committed.

12. **Then:** the architect's one revised draft by script, the commit, both narrow reads, the code. I compare the fences of this ruling with the diff at the merge check.

13. Nothing here is reserved.
