Advisor's ruling under the delegation of 2026-11-13.

The briefs' build and test settings for sixteen processors, which the human gave me to place on 2026-12-18.

Read by me: the human's direction of 2026-10-06 that adopted the machine script, whole, with THE MACHINE paragraph; the sentence of AUTONOMY that repeats its two settings; ADV-2026-12-18-08 item 3; the human's message of 2026-12-18 on the machine as the custodian gave it to me, quoted in item 1. Not read: the filing of that message, which is not made yet; the machine script; the machine's log. This ruling stands only if the filed message equals the fence of item 1 word for word.

1. **The human's message, typed in the custodian's session on 2026-12-18, as given to me:**

````text
On the machine:
1. Keep the file as it is: all sixteen processors, one run at a time.
2. Take the records gate out of the turn, as you propose. It is light work, so it takes no hold, and a build or a test no longer waits behind it. Its checks stay exactly as they are and still run at every record commit. While a timed run has the machine alone, no records gate runs.
3. The advisor places the briefs' build and test settings for sixteen processors.
After three days, tell me from the machine log how many hours a day the turn is taken, and whether builds and tests run shorter than last week.
````

2. **The settings.** In THE MACHINE paragraph that every heavy brief carries, the line on the two settings reads from now on:

````text
- Set CARGO_BUILD_JOBS=16 and RUST_TEST_THREADS=16: the project has all sixteen logical cores, one run at a time.
````

   It takes the place of the line "Set CARGO_BUILD_JOBS=8 and RUST_TEST_THREADS=8: this project's half is eight logical cores." Every other line of the paragraph stays as the human wrote it on 2026-10-06. Briefs written from now on carry the new line. A run already dispatched finishes as it was dispatched. Nothing changes for an exclusive hold.

3. **If sixteen does harm.** Where a build ends for want of memory at sixteen jobs, or a test fails at sixteen threads that passed at eight, the custodian runs that step once more at eight and tells me in its next round, with the step and both results. A timing-sensitive failure is still not recorded as a failure, as the paragraph has it. I place the settings again if that happens more than once.

4. **The custodian session's own pin** is not among what the human gave me to place, and I rule nothing on it. At the first shared hold after this ruling, the custodian reads the hold's own line and tells me the cores it names. If a run inside a hold is still held to eight cores, that comes to me and I bring it to the human.

5. **The records gate and ADV-2026-12-18-08 item 3.** The custodian reads it rightly. That item holds back a records commit that needs a hold. By the human's item 2 the records gate takes no hold, so it no longer waits behind a worker's holds. The custodian's check before each gate, that no exclusive hold is held or waiting, is the human's last sentence of item 2 and stands.

6. **The record.** AUTONOMY's sentence that repeats the two settings is corrected in the one docs pull request on AUTONOMY's wording, after the tag. Forms already filed keep the settings they were written with. The report after three days is the custodian's to give the human, as they asked; it is short, and a copy comes to me.

Work this ruling orders: the new line in every heavy brief from now on; one line on the AUTONOMY wording node; the three-day report, on 2026-12-21 or after.
