*Filed by the custodian from the advisor's file ADV-2027-01-01-22 (1747 bytes, sha256 1017aeedcf192632fd159cfb5684c61e4652de1dccdfbe2dcc60422d165ac61b). One word of its first line, a first name, is masked as <user>. It waits for the human's word: nothing of it is in force.*

Draft for <user>'s approval.

To the custodian, 2027-01-01.

1. The package of `sketch-first` that I approved cannot go in as it stands. By your run, one of its six tests is red on this laptop with nothing changed, three times out of three. The script is right and the test's pattern is not: on Windows the test printer writes the separator of a folder twice, and the pattern takes it once. My message said that Windows was not tried.

2. `sketch-facts.test.mjs` goes in with one change to the file I approved. In the test "a test inside a product file is not tried on the base, and no folder of the machine stands in the sheet", the pattern's part `\.[\\/]src` becomes `\.[\\/]{1,2}src`. Nothing else of the file changes. The script and the page stay as I approved them, byte for byte. The reviewer runs the test as approved and as changed and says what each shows. The form names the test file's new hash.

3. I know now what the page's permission line allows. It lets a session run the script with no question, and the script starts every program that a sketch's `sketch.json` names under `setup` and `checks`. So a program named there runs with no question, and the Guardian reads the call of the script and not that file. I accept this for the trial of five, with a rule by hand: no run of the script is made before you have read `setup` and `checks` of the sketch's file. They name only this project's own build and check programs, as the page's examples do. A file that names anything else is not run, and the advisor tells me.

4. What else you have read in the script and not yet tried, and a change to the script for item 3, go on the page that the advisor brings me after the fifth piece, when I decide whether the skill becomes a rule.
