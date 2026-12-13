# The retry (open-tried-once-more-after-a-notification-before-admission), the form's path in nine comments at 253b0ae5: the custodian's check

*Filed by the custodian (ADV-2026-12-13-05 item 3). The check script (1924 bytes, sha256 ac57732e12f4d8b7c4fb1c0bc9f0d652505921ab8eb315d8c63b5f7f9348c660) ran with the arguments d5c29f27d40d4ce2153ab9ab8717888170220f06 and 253b0ae5e8aa9a7c761df5987dd3cba1f2e67c8f, exit code 0; its output is 408 bytes, sha256 ef407d9f4352a844768f2de5a01b487ba7d1f75f4f22be5d60336a6e1e3a82ec. An earlier run of the script exited 1 at its last step, which took the exit code 1 of a search that finds nothing for an error; that one line was changed to read exit code 1 with no output as no match, and the run below is the second. Both are given whole.*

## The script

````js
// Piece guard: ADV-2026-12-13-05 item 3 check, written fresh 2026-12-13. Args: H N.
import { execFileSync } from 'node:child_process';
const [H, N] = process.argv.slice(2);
const g = (a) => execFileSync('git', ['-C', 'C:/dev/spatial-ide', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const OLD = '`kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`';
const files = g(['diff', '--name-only', H, N]).trim().split('\n').sort();
const want = ['frontends/shell/src-tauri/src/lib.rs', 'kernel/src/skp.rs', 'kernel/tests/open_project_retry.rs', 'kernel/tests/open_retry_trace.rs', 'kernel/tests/pre_admission_retry_windows.rs', 'kernel/tests/source_watch_ordering.rs'].sort();
if (JSON.stringify(files) !== JSON.stringify(want)) throw new Error('files ' + files.join(','));
if (g(['rev-parse', N + '^']).trim() !== H) throw new Error('parent');
let changed = 0;
for (const f of files) {
  const a = g(['show', H + ':' + f]).split('\n'); const b = g(['show', N + ':' + f]).split('\n');
  if (a.length !== b.length) throw new Error('line count ' + f);
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    changed++;
    if (!/^\s*\/\//.test(a[i]) || !/^\s*\/\//.test(b[i])) throw new Error('not // ' + f + ' ' + (i + 1));
    if (a[i].split(OLD).length !== 2) throw new Error('old count on line ' + f + ' ' + (i + 1));
    if (b[i] !== a[i].replace('kernel/OPEN-TRIED', 'governance/forms/kernel/OPEN-TRIED')) throw new Error('not prefix-only ' + f + ' ' + (i + 1));
    console.log(f + ' line ' + (i + 1) + ' ok');
  }
}
if (changed !== 9) throw new Error('changed ' + changed);
let left;
try { left = g(['grep', '-c', '-F', OLD, N, '--', 'kernel', 'frontends']).trim(); } catch (e) { if (e.status === 1 && e.stdout === '' && e.stderr === '') left = ''; else throw e; }
if (left !== '') throw new Error('old remains: ' + left);
console.log('CHECK-OK files 6 lines 9');
````

## The output

````text
frontends/shell/src-tauri/src/lib.rs line 234 ok
frontends/shell/src-tauri/src/lib.rs line 716 ok
kernel/src/skp.rs line 1040 ok
kernel/src/skp.rs line 1110 ok
kernel/src/skp.rs line 1179 ok
kernel/tests/open_project_retry.rs line 4 ok
kernel/tests/open_retry_trace.rs line 4 ok
kernel/tests/pre_admission_retry_windows.rs line 4 ok
kernel/tests/source_watch_ordering.rs line 709 ok
CHECK-OK files 6 lines 9
````
