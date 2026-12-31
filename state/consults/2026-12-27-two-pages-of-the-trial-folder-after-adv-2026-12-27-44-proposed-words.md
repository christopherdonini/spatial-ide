# Two pages of the trial folder after ADV-2026-12-27-44: the words that would no longer hold, and what I propose

*By the custodian, for the advisor's ruling (ADV-2026-12-27-22 item 5). ADV-2026-12-27-44 is a draft before the human as this is written, and nothing is changed in the trial folder. The human's first name is masked here where the pages have it.*

## 1. RULES.md: where Astra writes

OLD
````text
Your permissions open one more place: the folder of the app's own log, `dev.spatialide.shell.trial`, which the shell writes when you start it (ADV-2026-12-27-22, item 3).
````
NEW
````text
The folder `dev.spatialide.shell.trial` in <user>'s local application data stays empty and unused, and your sessions are started without write access to it (ADV-2026-12-27-44, item 5).
````

## 2. RULES.md: no build, no start, no hold

OLD
````text
- The custodian takes the machine's hold for you before a session of yours that builds or starts the app. The advisor starts such a session only when the hold stands, and says when it has ended; then the custodian releases it (ADV-2026-12-27-39).
- In every other session you build nothing and start nothing.
````
NEW
````text
- You write; you build nothing and start nothing. You run only what ends by itself and is light: the typecheck and single test files. You need no hold of the machine (ADV-2026-12-27-44, item 2).
````

## 3. RULES.md: the runs of the shell

OLD
````text
- Your runs of the shell keep their data and their log apart from <user>'s installed app's (43.3). You start the shell only under the identifier `dev.spatialide.shell.trial`, given by a config file that is never committed, and by the seventeen lines of the architect's reading of 2026-12-27, which stand in `assignments/00-two-checks.md`. You open, list
````
NEW
````text
- You never start the shell (ADV-2026-12-27-44, item 2). You open, list
````

## 4. RULES.md: the note with the series

OLD
````text
- A short note with the series: the base commit, what you ran, and your captures.
````
NEW
````text
- A short note with the series: the base commit and what you ran. You take no captures of your own (ADV-2026-12-27-44, item 3).
````

## 5. RULES.md: what the evidence is

OLD
````text
- Your own tests and captures are leads. The evidence is the project's own run at the pull request's head.
- A gate's report comes back to you in the exchange folder.
````
NEW
````text
- Your own tests are leads. The evidence is the project's own run at the pull request's head, its captures included.
- A gate's report comes back to you in the exchange folder, with the captures that the project's tester took at the base and at the head.
````

## 6. RULES.md: line 1 of "For <user>"

OLD
````text
write access to three places and no other. They are `C:\dev\astra`; this folder; and the folder `dev.spatialide.shell.trial` in your local application data (ADV-2026-12-27-22, item 3; ADV-2026-12-27-39).
````
NEW
````text
write access to two places and no other. They are `C:\dev\astra` and this folder (ADV-2026-12-27-39; ADV-2026-12-27-44, item 5).
````

## 7. START-HERE.md: what comes next

OLD
````text
- **Next:** the one check in `assignments/00-two-checks.md`, which takes the place of the two. No piece is given before it has passed. The two weeks start on the day the first piece is given.
````
NEW
````text
- By ADV-2026-12-27-44 Astra writes and neither builds nor starts anything in the trial. The project's tester takes every capture. The one check is given up, and no check comes before the first piece.
- **Next:** the first batch, `assignments/01-batch-1.md`. The two weeks run from the start of Astra's first session for it.
````

## 8. START-HERE.md: the row on Astra's write access

OLD
````text
| Astra's write access to its three places.
````
NEW
````text
| Astra's write access to its places, two since ADV-2026-12-27-44.
````

## 9. RULES.md: one line at the end of the list of changes; the day is that of the approval

````text
- <DAY>: corrected by the custodian in the words of the advisor's ruling, after <user>'s approval of ADV-2026-12-27-44: where Astra writes, that it neither builds nor starts anything, who takes the captures, and line 1 of "For <user>".
````

## The page of the one check

`assignments/00-two-checks.md` gets one line under its title and stays as it is otherwise:

````text
**Given up by ADV-2026-12-27-44. Nothing in this page holds any more; your first batch is `01-batch-1.md`.**
````
