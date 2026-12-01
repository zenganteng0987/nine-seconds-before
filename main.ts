// Entry for the make.fun bounty "Nine Seconds Before The..." (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry itself is a post on X: a short vertical video about the last seconds before a contest
// closes, ending with make.fun's referral end card carrying referral code 7z4nfrpv. This program's
// only job is to hand the post's address to the grader: it copies POST.json from the repository
// root into the output directory, where the gate reads it and looks the post up on X.
//
// Run it the way the grader does, outside the container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

// Sanity check only: warn while POST.json still holds the starter placeholder, so a local run
// is visibly not submittable yet. The copy below happens either way; the gate makes the call.
try {
  const post = JSON.parse(readFileSync(join(botDir, 'POST.json'), 'utf8')) as { url?: string };
  if (!post.url || post.url.includes('<handle>')) {
    console.error('Warning: POST.json still holds the placeholder address, not a real X post.');
  }
} catch {
  console.error('Warning: POST.json could not be parsed as JSON.');
}

try {
  copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
