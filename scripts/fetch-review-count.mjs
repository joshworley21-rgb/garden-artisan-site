// Records JW Garden Services' Google rating and review count, once a week.
//
// Reads the live numbers from the Google Places API (New) and appends a row to
// the JSON file given as the first argument (kept on the `stats` branch, so it
// never touches main or triggers a deploy). The weekly SEO run reads that file.
//
// Needs GOOGLE_PLACES_API_KEY. One call a week sits well inside Google's free
// monthly allowance for Place Details.
//
// Usage: node scripts/fetch-review-count.mjs stats-data/gbp-reviews.json

import { readFile, writeFile } from 'node:fs/promises';

// JW Garden Services, 24 Portland Cl, Bierton (Google place ID).
const PLACE_ID = 'ChIJycyvDxxhdkgRKTDKpm5GS9A';

const file = process.argv[2];
const key = process.env.GOOGLE_PLACES_API_KEY;

if (!file) {
  console.error('Usage: node scripts/fetch-review-count.mjs <path/to/gbp-reviews.json>');
  process.exit(1);
}
if (!key) {
  console.error('GOOGLE_PLACES_API_KEY is not set. Add it as a repo secret.');
  process.exit(1);
}

const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}`, {
  headers: {
    'X-Goog-Api-Key': key,
    'X-Goog-FieldMask': 'displayName,rating,userRatingCount',
  },
});

if (!res.ok) {
  console.error(`Places API returned ${res.status}: ${await res.text()}`);
  process.exit(1);
}

const place = await res.json();
const row = {
  date: new Date().toISOString().slice(0, 10),
  name: place.displayName?.text ?? null,
  rating: place.rating ?? null,
  reviews: place.userRatingCount ?? 0,
};

let history = [];
try {
  history = JSON.parse(await readFile(file, 'utf8'));
} catch {
  // First run: start a new file.
}

// One row per day; a re-run on the same day replaces it.
history = history.filter((r) => r.date !== row.date);
history.push(row);

await writeFile(file, `${JSON.stringify(history, null, 2)}\n`);
console.log(`${row.date}: ${row.reviews} reviews, rating ${row.rating}`);
