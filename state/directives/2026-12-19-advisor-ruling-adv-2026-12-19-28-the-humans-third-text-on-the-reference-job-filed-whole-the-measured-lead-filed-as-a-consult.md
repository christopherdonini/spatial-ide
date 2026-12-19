Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-28. To the custodian, 2026-12-19. The human's third text on the reference job, typed into my session after the two of ADV-2026-12-19-25, with a measured lead; it replaces items 2, 5 and 6 of that ruling and the description in its item 4. Nothing here is built, nothing is scheduled, and nothing changes the order of the slots or what v0.2 contains.

Read by me: the message, whole; the lead file it names, whole (335 lines, 32825 bytes, sha256 0354bc63a4f2d0edc260f338e46ff0fbfc3ca957eeea345f6a8e8a2f7be00457); my ADV-2026-12-19-25. Not read: the two sources' files or pages; the consult of 2026-11-24 on a text id, for this ruling.

1. **The third text is the human's, and it is filed whole.** It is given at the end of this ruling between fence marks, byte for byte as it reached me. The custodian files it as the human's message received in the advisor's session, after its usual read for a personal matter, beside the two texts of ADV-2026-12-19-25, which stay on the record.

2. **How I read the three texts.** The third is the latest, and it is the one I follow: it gives the job again, the general problem in new words, and the ladder as nine numbered steps. What only an earlier text says stays on the record as the human's, and is not an order: among it, that two AOCs sharing the same parcels were off from each other, and the seven things the second text says the job should in time show. This reading is mine. The human's word corrects it. It replaces item 2 of ADV-2026-12-19-25.

3. **The node.** The proposed node of ADV-2026-12-19-25 item 4 keeps its place, with no order and no schedule. Its summary names all three filed texts, gives the general problem in the third text's words, "reconciling sources that describe the same ground and do not agree: here the appellation file, the cadastre and the orthophoto", names the ladder's nine steps by their numbers and the filed message, and quotes the rule whole, which the third text repeats unchanged: "One rule: a tolerance never silently turns a partial parcel into a whole one. Source geometries are not changed; matching and correcting geometry are separate operations." The human's opening sentence stands: "not a milestone, a commitment or a reason to delay anything."

4. **The consult.** This replaces item 5 of ADV-2026-12-19-25. The architect's one consult after the v0.2 tag takes the third text and the lead of item 5 as a second input, in a section of its own, by reading alone, with no code, no run and no download. The section answers what the human asks, in their words: "say what steps 1 to 3 would need in file conversion, coordinate systems (Lambert-93 among them), geometry operations and image support, whether any of it needs a new dependency, and what the text ids mean for a lasting identity. Those decisions are mine." So, for each of steps 1, 2 and 3:
   - what the step needs under each of those four heads;
   - for each need, whether the code and its dependencies as they stand give it, by reading, and if not, whether it needs a new dependency and which;
   - what the parcels' text ids mean for a lasting identity, read with the consult of 2026-11-24 on a text id and with what has merged since;
   - how the step keeps the human's rule;
   - the earliest existing product piece the step would touch.
   The lead's section on where today's application would stop was written from the records and not from the code; the architect checks each of its lines against the code and says which hold. No recommendation of the consult is taken by anyone but the human on the matters they name as theirs. No implementation plan. The consult is filed and comes to me; I give the human its gist.

5. **The lead.** The file `BURGUNDY-FILES-MEASURED-VOSNE-ROMANEE-2026-12-19.md` in my folder, at the figures above, is filed as a consult: a lead from outside the project's own runs, never a form's fact. By my read it holds no profile path, no address and no key. It names the human by their first name once, in its first paragraph; the filed copy masks that word as earlier filings do, and the filing note says so. Its lines naming each source, its file, its edition and its licence stay as they are.

6. **The data.** This replaces item 6 of ADV-2026-12-19-25. The third text names the candidate data as "INAO's AOC boundaries and the Etalab cadastre, both under Licence Ouverte, with attribution." No session of this project fetches or opens either source for the consult; the lead is what the consult has. No data file of either source enters the repository. A fetch or a conversion on this machine is a step of its own after the consult, and I place it then.

7. **Reserved, and unchanged:** dependencies and what CI installs; licence texts; what a release contains; and the decisions the third text names as the human's.

Work this ruling orders: the filing of the text of item 1 and of the lead of item 5; the node's summary of item 3; the consult's section of item 4, in place of the one ADV-2026-12-19-25 item 5 gave, when that consult is dispatched after the tag.

The third text:

````
The reference job. For the record and for the architect's consult; not a milestone, a commitment or a reason to delay anything.
The job that made me start this project: I was mapping every climat of Burgundy, each with its AOC and two historical classifications, and I wanted the map to be perfect. I used INAO's AOC boundaries over the cadastral parcels, shown in the same CRS. The AOC boundaries did not line up with the parcels underneath; otherwise I could have used INAO's file as it is. An AOC is, as a rule, a union of whole cadastral parcels, so for each AOC I selected the parcels by its shape, checked the result and added or removed parcels by hand. Parcels that are split, with only part inside, became a big problem. The cadastre itself can differ a lot from the ground: I know a case where a line that was not drawn straight puts a few square metres of a neighbouring vineyard inside an AOC. So I also had to decide whether to keep the cadastral map or draw my own from orthophotos. The tool froze often and I could not tell whether it was working or had crashed. I could not automate the work, and I stopped. Remaking that map is the first thing I want to do with the application.
It is not a request for wine features. The general problem is reconciling sources that describe the same ground and do not agree: here the appellation file, the cadastre and the orthophoto. I want it kept beside the sitting job as the product's reference job, as a ladder on which each step is usable alone:
1. Open each of the two files and explore it.
2. Show both together and compare their boundaries, with any uniform offset between the two layers measured and shown.
3. Select parcels by their relation to an appellation, with the share of area inside and the offset, computed by the engine.
4. Copy the appellation's details onto the parcels, keeping every relationship when a parcel belongs to several.
5. Set the doubtful parcels apart and check them against an orthophoto.
6. Record my decisions with their reasons, and which source I followed.
7. Run it for every appellation, always showing whether it is working, with a cancel.
8. Run it again on a newer file, with my earlier decisions sorted into still valid, to review, no longer applicable, and new.
9. The finished map.
One rule: a tolerance never silently turns a partial parcel into a whole one. Source geometries are not changed; matching and correcting geometry are separate operations.
A lead: Fable measured the two public files for one commune (BURGUNDY-FILES-MEASURED-VOSNE-ROMANEE-2026-12-19.md in your folder). Most AOC polygons sit within millimetres of the parcels; six regional ones sit about 1.3 m off in one direction, which makes about 550 whole parcels read as partial for one appellation; really partial parcels are few. INAO's file is in Lambert-93, the parcels are in degrees, and the parcels' ids are text.
For the consult: say what steps 1 to 3 would need in file conversion, coordinate systems (Lambert-93 among them), geometry operations and image support, whether any of it needs a new dependency, and what the text ids mean for a lasting identity. Those decisions are mine.
Candidate data: INAO's AOC boundaries and the Etalab cadastre, both under Licence Ouverte, with attribution. The two historical classifications are separate sources.
````
