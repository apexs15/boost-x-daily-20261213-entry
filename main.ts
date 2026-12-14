// Entry program for boost-x-daily-20261213-2000 on make.fun.
// The entry itself is the two public quote posts listed in POSTS.json;
// this program only hands that list to the grader unchanged.
// It reads POSTS.json from the repository root and writes the same
// bytes into the output directory, then exits with code 0.
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for the mounted /bot and /output directories.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly here rather than hand the grader a malformed list:
// POSTS.json must hold 1 to 4 post addresses under "posts".
const parsed: unknown = JSON.parse(
  readFileSync(join(repoDir, 'POSTS.json'), 'utf8'),
);
const posts =
  parsed !== null && typeof parsed === 'object' && 'posts' in parsed
    ? (parsed as { posts: unknown }).posts
    : null;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((post) => typeof post !== 'string')
) {
  console.error('POSTS.json must list 1 to 4 post addresses');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
