# shell-filter-panel-says-applied-after-a-refused-reopen: the fix commit e36c127f (ADV-2026-12-04-14 item 3), the worker's report

*The worker's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed, and one span masked: the name and the email of the commit's sign-off line, which `-s` adds, written as <name> <email>. As filed it is 1827 bytes, sha256 7f05da5e3eaae814c67a5f234839e54e46ce2fb780909d965477088303e7e438. It was dispatched as logged at 2026-12-04T05:36:56Z and its message was received before 2026-12-04T05:38:17Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T05:36:51.078Z to 2026-12-04T05:37:23.809Z, 11 on claude-sonnet-5-5; its calls: Bash 12, Read 2, Write 4, SubagentHandback 1. Of the calls the script lists as naming the main checkout, all 6 are the Bash tool's starting folder. The ruling it applies: `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-14-the-filter-panel-series-red-at-e-refuseds-first-fill-the-steps-own-fault-one-statement-the-series-on-from-reopen.md`.*

---

PUSHED: e36c127f8fd5e7fd3b668bffa10c2db2871f88ae

Preconditions: HEAD was a60788768eceab194742840113dcefc6c266f8e9 and the status was empty.

Apply script: D:/wt-data/fpanel/work/w3-01-apply.mjs, 1415 bytes, sha256 ddd3111c28e3b88dac71e8cd80b82224acfeca15033573e7c00e64c75fa9a8a6. Its output, whole:
before size 32886 sha256 f5fa2531bb0e44264eea6bb1e4b2e4ee3e0a97d33d2fe2365c38b59d0cde1381
after size 33128 sha256 3600b47d5a76ab2e050964ae2edd46e9fbcbd3ecee649020aff5d9fc53ec5fa9

Checks, w3-02-checks.txt whole:
## node --check
exit 0
## numstat
2^I0^Ifrontends/shell/e2e/reopen.mjs$   (cat -A shows tabs as ^I)
## diff
@@ -382,6 +382,8 @@ async function stepRefused(page, consoleHandle) {
+  // R2 leaves the inspector's Style tab selected, and the layout hides the Layer tab's panel, where the filter input is, while another tab is selected; an open or a reopen does not change the tab.
+  await page.click("#inspector-tab-layer");
(The diff also had the header lines, index 249b52c2..9f53074b, and 3 lines of context each side. The full text is in the file.)
## status
 M frontends/shell/e2e/reopen.mjs

Commit: e36c127f8fd5e7fd3b668bffa10c2db2871f88ae
Message:
test: E-REFUSED selects the Layer tab first: R2 leaves the Style tab selected, which hides the filter input (ADV-2026-12-04-14)

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Signed-off-by: <name> <email>   (added by -s)

git show --stat HEAD: frontends/shell/e2e/reopen.mjs | 2 ++, 1 file changed, 2 insertions(+)

Push: `push -q` printed nothing. ls-remote printed:
e36c127f8fd5e7fd3b668bffa10c2db2871f88ae	refs/heads/cut/shell-filter-panel-says-applied-after-a-refused-reopen

Departures: none. I did not read Amendment 8 of the form. The brief's own text fixed the change, and I read item 3 of the ruling whole. I made no build, test or e2e run.
