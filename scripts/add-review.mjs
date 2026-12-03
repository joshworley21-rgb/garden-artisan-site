#!/usr/bin/env node
/**
 * Adds one Google review to src/lib/reviews.json (at the top).
 *
 * Reads the review from the REVIEW_JSON env var, as sent by Make's
 * "Watch Reviews" module through a GitHub repository_dispatch:
 *   { "author": "Zoe Smith", "rating": "FIVE" | 5, "comment": "…", "date": "2026-12-03T…" }
 *
 * Writes `added=true|false` and a `reason` to $GITHUB_OUTPUT.
 *
 * Rules:
 *  - Only 4 and 5 star reviews with some text go on the site automatically.
 *    Anything else is left for Josh to deal with on Google.
 *  - First name only, for the reviewer's privacy.
 *  - Skipped if the same text is already on the site.
 */
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';

const out = (key, value) => {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
  console.log(`${key}=${value}`);
};

const raw = process.env.REVIEW_JSON;
if (!raw) {
  out('added', 'false');
  out('reason', 'no review in the request');
  process.exit(0);
}

const review = JSON.parse(raw);
const words = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
const rating = typeof review.rating === 'number' ? review.rating : words[String(review.rating).toUpperCase()] ?? 0;
// Google appends "(Translated by Google)" blocks to some reviews; keep the original only.
const body = String(review.comment ?? '').split('(Translated by Google)')[0].replace(/\s+/g, ' ').trim();
const author = String(review.author ?? '').trim().split(/\s+/)[0] || 'A customer';
const date = review.date ? String(review.date).slice(0, 10) : undefined;

if (rating < 4) {
  out('added', 'false');
  out('reason', `${rating} star review, left off the site`);
  process.exit(0);
}
if (!body) {
  out('added', 'false');
  out('reason', 'star rating only, no text to show');
  process.exit(0);
}

const path = 'src/lib/reviews.json';
const reviews = JSON.parse(readFileSync(path, 'utf8'));
if (reviews.some((r) => r.body.replace(/\s+/g, ' ').trim() === body)) {
  out('added', 'false');
  out('reason', 'already on the site');
  process.exit(0);
}

const entry = { author, rating, ...(date ? { date } : {}), source: 'Google', body };
writeFileSync(path, JSON.stringify([entry, ...reviews], null, 2) + '\n');
out('added', 'true');
out('author', author);
out('reason', `${rating} star review from ${author}`);
