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
import { readFileSync, existsSync } from 'node:fs';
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
    // Full URL of a JPG on the live site, or null for a text-only post.
    // Make maps this into the Google post's photo.
    image_url: null,
    // Same photo in the shape Google's API wants, so Make can map the whole
    // array into the post's Media field. Empty = text-only post.
    media: [],
  };
  if (post.image) {
    if (!/\.(jpe?g|png)$/i.test(post.image) || !existsSync(`public${post.image}`)) {
      console.error(`Post photo ${post.image} must be a .jpg/.png in public/ (use scripts/make_post_photo.py).`);
      process.exit(1);
    }
    payload.image_url = SITE + post.image;
    payload.media = [{ mediaFormat: 'PHOTO', sourceUrl: payload.image_url }];
  }
  if (dryRun) {
    console.log('Would send:', JSON.stringify(payload));
    continue;
  }
  // The deploy runs alongside this, so wait (up to 15 min) until the photo is
  // actually on the live site before asking Google to fetch it.
  if (payload.image_url) {
    let live = false;
    for (let i = 0; i < 30 && !live; i++) {
      live = await fetch(payload.image_url, { method: 'HEAD' }).then((r) => r.ok).catch(() => false);
      if (!live) await new Promise((r) => setTimeout(r, 30_000));
    }
    if (!live) {
      console.error(`${payload.image_url} still isn't live after 15 minutes; post not sent.`);
      process.exit(1);
    }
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
