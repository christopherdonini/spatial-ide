# The human's message to the advisor of 2026-12-19, typed in the advisor's session, not in the custodian's: the reference job, reconciling datasets whose boundaries should correspond and do not agree exactly, for the record and for the architect's consult after the tag

*The human's own words, typed in the advisor's session; they did not come through the custodian's session. Filed as ADV-2026-12-19-25 item 1 asks (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-25-the-humans-reference-job-filed-whole-one-proposed-node-a-section-in-the-consult-after-the-tag.md`), from the two fences of that ruling's file in the advisory folder, 9394 bytes, sha256 9c743612342c69f39fff4eea312ba581aa4902d59b11212e8a33cd0ac9b97baa, last modified at 2026-12-19T11:38:55Z by the file system. The message reached the advisor as two texts, one after the other in one message; they are given below in that order, each from its own fence. Everything inside the two fences below is the human's, byte for byte from the advisor's fences (the first text 2012 bytes, sha256 2dca6b7f238f190bfb3184eec79b90561109e8c4d9a99cf9cc2c0bed6b04aba2; the second 2681 bytes, sha256 6d64b261a424076e9d63af6ac8b605d62808251fc693561a443b2693ab6eb258); nothing outside them is. The custodian read both for a personal matter and found none. In the human's own words it is not a milestone, a commitment or a reason to delay anything; nothing is built or scheduled from it (ADV-2026-12-19-25 items 3 and 6). It approves no draft by its id.*

The first text:

```text
The reference job. For the record and for the architect's consult; not a milestone, a commitment or a reason to delay anything.
The job that made me start this project: I was mapping every climat of Burgundy, each with its AOC and two historical classifications. An AOC is, as a rule, a union of whole cadastral parcels, with now and then a parcel split or partly inside. The AOC layer sat millimetres or centimetres off the parcels, in the same CRS, and two AOCs sharing the same parcels were off from each other too. For each AOC I selected the parcels by its area, copied its details onto them and checked every selection by hand. I could not automate it, and I stopped. Remaking that map is the first thing I want to do with the application.
It is not a request for wine features. The general problem is reconciling datasets whose boundaries should correspond and do not agree exactly. I want it kept beside the sitting job as the product's reference job, as a ladder of small steps that are each usable alone. It should in time show:
- matching by a stated, measurable tolerance and by the share of area inside, computed by the engine;
- a small offset told apart from a parcel that is really only partly inside;
- every relationship kept when a parcel belongs to several AOCs;
- each match explained, and the doubtful ones set apart for me to check;
- the same steps run for every AOC, and again on a newer file, showing what changed.
One rule: a tolerance never silently turns a partial parcel into a whole one. Source geometries are not changed; matching and correcting geometry are separate operations.
For the consult: say which geometry operations and which coordinate systems the first step would need, and whether either needs a new dependency. That decision is mine.
Candidate data: INAO's AOC boundaries and the Etalab cadastre, both under Licence Ouverte, subject to checking the files, their coverage, coordinate systems and attribution. The two historical classifications are separate sources.
```

The second text:

```text
The reference job. For the record and for the architect's consult; not a milestone, a commitment or a reason to delay anything.
The job that made me start this project: I was mapping every climat of Burgundy, each with its AOC and two historical classifications, and I wanted the map to be perfect. I used INAO's AOC boundaries. They sit millimetres or centimetres off the cadastral parcels underneath; otherwise I could have used their file as it is. An AOC is, as a rule, a union of whole cadastral parcels, so for each AOC I selected the parcels by its shape, checked the result and added or removed parcels by hand. Parcels that are split, with only part inside, became a big problem. The cadastre itself can differ a lot from the ground: I know a case where a line that was not drawn straight puts a few square metres of a neighbouring vineyard inside an AOC. So I also had to decide whether to keep the cadastral map or draw my own from orthophotos. The tool froze often and I could not tell whether it was working or had crashed. I could not automate the work, and I stopped. Remaking that map is the first thing I want to do with the application.
It is not a request for wine features. The general problem is reconciling datasets whose boundaries should correspond and do not agree exactly, with each other or with the ground. I want it kept beside the sitting job as the product's reference job, as a ladder of small steps that are each usable alone. It should in time show:
- matching by a stated, measurable tolerance and by the share of area inside, computed by the engine;
- a small offset told apart from a parcel that is really only partly inside;
- every relationship kept when a parcel belongs to several AOCs;
- each match explained, and the doubtful ones set apart for me to check, with an orthophoto behind them;
- a record of which source I followed for a feature, and why, when the sources disagree;
- the same steps run for every AOC, and again on a newer file, showing what changed;
- the application always saying whether it is working, and letting me cancel.
One rule: a tolerance never silently turns a partial parcel into a whole one. Source geometries are not changed; matching and correcting geometry are separate operations.
For the consult: say which geometry operations, which coordinate systems and what image support the first step would need, and whether any of them needs a new dependency. That decision is mine.
Candidate data: INAO's AOC boundaries and the Etalab cadastre, both under Licence Ouverte, subject to checking the files, their coverage, coordinate systems and attribution. The two historical classifications are separate sources.
```
