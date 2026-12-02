// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// Reads POSTS.json from the repository root, checks that it names 1 to 4 distinct
// x.com status URLs all from one X account, then copies it byte-for-byte to the
// output directory and exits 0. The posts themselves are the entry: the house
// reads POSTS.json from the repository and each post's reposts, quotes and likes
// from X. Nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(source, 'utf8');

const data: unknown = JSON.parse(raw);
if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object of the form {"posts": [...]}');
  process.exit(1);
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}

const seenIds = new Set<string>();
let account: string | null = null;
for (const post of posts) {
  if (typeof post !== 'string') {
    console.error('every entry of posts must be a URL string');
    process.exit(1);
  }
  const match = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/.exec(post);
  if (match === null) {
    console.error(`not an x.com status URL: ${post}`);
    process.exit(1);
  }
  const [, handle, id] = match;
  if (account === null) {
    account = handle;
  } else if (handle !== account) {
    console.error('all posts must come from one X account');
    process.exit(1);
  }
  if (seenIds.has(id)) {
    console.error(`duplicate post id: ${post}`);
    process.exit(1);
  }
  seenIds.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// A byte-for-byte copy: the grader reads POSTS.json from the repository, so
// this file must not reformat, reorder or otherwise touch the bytes.
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
