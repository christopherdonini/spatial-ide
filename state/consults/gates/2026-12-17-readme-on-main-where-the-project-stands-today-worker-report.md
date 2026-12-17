README ON MAIN: PUBLISHED ccb69b6cd708a1beddf4375909bf5f2038e7f7b0; base 59341163ad640bfdad5ba668ae1d9a2d21b35bc2; +17/-0 over 1 files; section 16 lines 909 bytes sha256 d934423a0b7cc06933fddd17923398aa0ac1b72c377268cf8c407883a6c71f6e; head file 8759 bytes sha256 964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7; byte check exit 0; cites exit 0

M = base = 59341163ad640bfdad5ba668ae1d9a2d21b35bc2 (main had not moved; base file figures equal the form's).

Script log (w-04.log, the corrected run):
```
fence34 17 974 bd7f23ab76faa1fa2ef2cf1229a21676966c07f31376cafabee2e82c38179f19
fence40 2 196 8345aa5d6bd3a0cb63a729f4536063acbcb6b5c25550b15c2546261ba17bfba9
old 3 261 4266fde6b33a307f39849b135912730ab3b6b0edb0ae2d19fde75d32bd39d102
section 16 909 d934423a0b7cc06933fddd17923398aa0ac1b72c377268cf8c407883a6c71f6e
basefile 123 7849 ed0f96d524ced0fa67f87ee7f01d2cf5595a1619b571fbe0b8984b2b24b6463f
headfile 140 8759 964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7
rc=0
```
Inserted lines (git diff base HEAD, added lines):
```
+## What comes next
+
+v0.2.0 is being prepared on the branch `release/v0.2`. It is not released and has no date. As that
+branch stands, its build adds to v0.1.0:
+
+- more kinds of file: MultiPolygon, Point, LineString and MultiLineString geometry beside Polygon;
+  files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326 or have no `crs` key; files with
+  no `id` column;
+- more ways to filter: filter cards you switch on and off, and a command bar (Ctrl+K, then
+  `/filter`);
+- **Colour by**: the fill coloured by the values of one column;
+- a feature's attributes on a click, a Select tool, and a table of features;
+- projects: save your work with its filter, its style and its view, and open it again.
+
+The operator has sat the walkthrough on a checkout of that branch; their answers are filed word for
+word under `state/directives/`. Until v0.2.0 is released, what works today is v0.1.0, as above.
+
```
Numstat (before commit, and base..HEAD): `17	0	README.md`, rc=0.
Byte check (w-05.mjs): insert 17 lines, 910 bytes, ends with empty line, starts with heading; identical true; heading count 1; rc=0.
verify-cites: rc=0, "verify:cites PASS — every rooted (in-tree) path:line reference across 5700 file(s) resolves. (308 loose reference(s) advised above.)"
Porcelain after publish: empty. ls-remote: ccb69b6cd708a1beddf4375909bf5f2038e7f7b0 refs/heads/cut/readme-on-main-where-the-project-stands-today
df (MB free): before D: 187640, C: 98008; end D: 187514, C: 98006.
Files read: the form; the two rulings and README.md in D:/wt/readme-main; git show base:README.md.
Paths needed and not given: none.
Departures: the first script run (w-01/w-02.log) stopped with rc=1 before writing, because it looked for a three-backtick fence and the rulings' fences are four-backtick; w-03.mjs (the same script with four backticks) was the run that wrote README.md. The brief's "`````text" is five backticks as printed in the brief; the files hold four. The commit body also carries the session line and one short sentence of mine; the form's one-commit and sign-off requirements are met. The commit's trailer carries the session line given by the harness. No PR opened.

REPORT PATH: state/consults/gates/2026-12-17-readme-on-main-where-the-project-stands-today-worker-report.md
No call was refused.
