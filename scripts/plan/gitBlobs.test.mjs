// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readBlobs } from './gitBlobs.mjs';
import { runVerifyQuotes } from './verify-quotes.mjs';

test('each file is read as git show prints it, and what is no plain file is left to the caller', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'git-blobs-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }));
  const git = (...a) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', ...a], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  git('init', '-q');
  fs.mkdirSync(path.join(dir, 'd'));
  const files = { 'a.md': 'é — one\ntwo', 'copy.md': 'é — one\ntwo', 'd/empty.md': '', 'crlf.md': 'x\r\ny\r\n', 'like.md': '0123 blob 4\n\n\n', 'with space.md': 's\n' };
  fs.writeFileSync(path.join(dir, '.gitattributes'), '* -text\n');
  for (const [p, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, p), text);
  git('add', '-A');
  git('commit', '-q', '-m', 'one');
  const first = git('rev-parse', 'HEAD').trim();
  fs.writeFileSync(path.join(dir, 'a.md'), 'changed\n');
  git('commit', '-q', '-a', '-m', 'two');
  const plain = ['a.md', 'copy.md', 'd/empty.md', 'crlf.md', 'like.md'].map((p) => `${first}:${p}`);
  const got = readBlobs(dir, [...plain, plain[0], 'HEAD:a.md', `${first}:gone.md`, `${first}:d`, `${first}:with space.md`, 'nobranch:a.md', '--help']);
  assert.deepEqual([...got.keys()].sort(), [...plain, 'HEAD:a.md'].sort());
  for (const [key, text] of got) assert.equal(text, git('show', key), key);
  assert.equal(got.get('HEAD:a.md'), 'changed\n');
  assert.equal(readBlobs(dir, []).size, 0);
});

test('a hash reference at a reflog revision that does not exist is reported by name, beside another finding', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'git-blobs-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }));
  const git = (...a) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', ...a], { cwd: dir, stdio: 'ignore' });
  git('init', '-q');
  fs.writeFileSync(path.join(dir, 'T.md'), 'one\n');
  git('add', '-A');
  git('commit', '-q', '-m', 'one');
  const wrong = crypto.createHash('sha256').update('not the line').digest('hex');
  const form = path.join(dir, 'A.md');
  fs.writeFileSync(form, ['HEAD', 'HEAD@{999}'].map((rev) => `A figure: \`T.md:1\` @ ${rev} sha256:${wrong}\n`).join('\n'));
  const reasons = runVerifyQuotes({ repoRoot: dir, files: [form] }).hashFindings.map((f) => f.reason);
  assert.equal(reasons.length, 2, JSON.stringify(reasons));
  assert.match(reasons[0], /^sha256 mismatch for "T\.md:1-1" @ HEAD:/);
  assert.match(reasons[1], /^unresolvable rev "HEAD@\{999\}" for "T\.md"/);
});
