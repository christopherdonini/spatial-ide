// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
//
// scripts/plan/gitBlobs.mjs — reads many `<rev>:<path>` files from git with a few processes instead of one each.
//
// `readBlobs(root, keys)` returns a Map from each key that names a file to its text. A key that git cannot
// find, that names a folder, or that holds a blank or a line break is left out: the caller asks git for that
// one by itself, so every answer that is not a plain file comes from the call it always came from. The text
// is the stored blob, as `git show <rev>:<path>` and `git cat-file blob` print it. It only reads.
// When git's first call fails as a whole, the map is empty and the caller asks for every file one by one.

import { execFileSync } from 'node:child_process';

const CHUNK_BYTES = 64 * 1024 * 1024;

export function readBlobs(root, keys) {
  const asked = [...new Set(keys)].filter((k) => !/\s/.test(k) && !k.startsWith('-'));
  const texts = new Map();
  if (!asked.length) return texts;
  const git = (args, lines) => execFileSync('git', ['cat-file', ...args], { cwd: root, input: `${lines.join('\n')}\n`, maxBuffer: 2 ** 30, stdio: ['pipe', 'pipe', 'ignore'] });
  let heads;
  try {
    heads = git(['--batch-check=%(objectname) %(objecttype) %(objectsize)'], asked).toString('utf8').split('\n');
  } catch {
    return texts;
  }
  const keysOf = new Map();
  const sizeOf = new Map();
  asked.forEach((key, i) => {
    const m = /^([0-9a-f]{40,64}) blob (\d+)$/.exec(heads[i]);
    if (!m) return;
    if (!keysOf.has(m[1])) keysOf.set(m[1], []);
    keysOf.get(m[1]).push(key);
    sizeOf.set(m[1], Number(m[2]));
  });
  let chunk = [];
  let bytes = 0;
  const flush = () => {
    if (!chunk.length) return;
    const out = git(['--batch'], chunk);
    let at = 0;
    for (const oid of chunk) {
      const eol = out.indexOf(10, at);
      const head = out.toString('utf8', at, eol);
      if (head !== `${oid} blob ${sizeOf.get(oid)}`) throw new Error(`git cat-file --batch answered "${head}" for ${oid}`);
      const text = out.toString('utf8', eol + 1, eol + 1 + sizeOf.get(oid));
      for (const key of keysOf.get(oid)) texts.set(key, text);
      at = eol + 1 + sizeOf.get(oid) + 1;
    }
    chunk = [];
    bytes = 0;
  };
  for (const [oid, size] of sizeOf) {
    if (bytes + size > CHUNK_BYTES) flush();
    chunk.push(oid);
    bytes += size;
  }
  flush();
  return texts;
}
