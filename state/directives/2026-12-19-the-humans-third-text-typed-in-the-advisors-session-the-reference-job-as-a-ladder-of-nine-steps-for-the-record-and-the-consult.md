# The human's third text on the reference job, 2026-12-19, typed in the advisor's session, not in the custodian's: the job again, the general problem in new words and the ladder as nine numbered steps, for the record and for the architect's consult after the tag

*The human's own words, typed in the advisor's session after the two texts filed at `state/directives/2026-12-19-the-humans-message-typed-in-the-advisors-session-the-reference-job-boundaries-that-should-correspond-for-the-record-and-the-consult.md`; they did not come through the custodian's session. Filed as ADV-2026-12-19-28 item 1 asks (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-28-the-humans-third-text-on-the-reference-job-filed-whole-the-measured-lead-filed-as-a-consult.md`), from the fence of that ruling's file in the advisory folder, 8480 bytes, sha256 b23863a20b46c33d276159aad6a432f3cc6848c6224566dcad113df3a1411f2c, last modified at 2026-12-19T13:22:00Z by the file system. Everything inside the fence below is the human's, byte for byte from the advisor's fence (3330 bytes, sha256 e9d68500661e26d1cbf8cf2d4c7aea1d2d02d741d5b841ea01e29274851f4a11); nothing outside it is. The custodian read it for a personal matter and found none. In the human's own words it is not a milestone, a commitment or a reason to delay anything; nothing is built, scheduled or fetched from it (ADV-2026-12-19-28 items 3 and 6). It approves no draft by its id.*

The third text:

```text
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
```
