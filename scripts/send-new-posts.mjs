#!/usr/bin/env node
/**
 * Sends Google posts that are new in this push to Make, which publishes them
 * to the Google Business Profile.
 *
 *   node scripts/send-new-posts.mjs <before-sha>
 *
 * "New" = in src/lib/posts.json now, but not (by text) in it at <before-sha>.
 * Needs MAKE_POST_WEBHOOK_URL. Without it, or with nothing new, it does nothing.
 * Use --dry-run to print what it would send.
 */
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const before = process.argv[2];
const dryRun = process.argv.includes('--dry-run');
const webhook = process.env.MAKE_POST_WEBHOOK_URL;
const SITE = 'https://jw-gardenservices.co.uk';

const now = JSON.parse(readFileSync('src/lib/posts.json', 'utf8'));

let previous = [];
if (before && !/^0+$/.test(before)) {
  try {
    previous = JSON.parse(execFileSync('git', ['show', `${before}:src/lib/posts.json`], { encoding: 'utf8' }));
  } catch {
    // posts.json didn't exist yet at <before>. Treat everything as already
    // posted rather than flooding the profile with old posts.
    console.log('No posts.json in the previous commit; nothing treated as new.');
    process.exit(0);
  }
}

const seen = new Set(previous.map((p) => p.body.trim()));
const fresh = now.filter((p) => !seen.has(p.body.trim())).reverse(); // oldest first

if (fresh.length === 0) {
  console.log('No new posts.');
  process.exit(0);
}
if (!webhook && !dryRun) {
  console.log(`${fresh.length} new post(s), but MAKE_POST_WEBHOOK_URL isn't set, so nothing was sent.`);
  process.exit(0);
}

for (const post of fresh) {
  const payload = {
    summary: post.body,
    date: post.date ?? null,
    call_to_action: { type: 'LEARN_MORE', url: SITE },
  };
  if (dryRun) {
    console.log('Would send:', JSON.stringify(payload));
    continue;
  }
  const res = await fetch(webhook, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.error(`Make webhook answered ${res.status}: ${await res.text()}`);
    process.exit(1);
  }
  console.log(`Sent: ${post.body.slice(0, 60)}…`);
}
