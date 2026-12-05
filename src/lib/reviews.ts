import data from './reviews.json';

export interface Review {
  author: string;
  rating: number; // 1–5
  date?: string; // ISO 8601, e.g. '2025-06-14' — optional
  body: string;
  source: 'Google' | 'Facebook';
}

// Used by the "Read all reviews" link. Swap for your Google Business Profile
// review URL if you want to point straight at it.
export const reviewProfileUrl =
  'https://www.google.com/maps/search/?api=1&query=JW%20Garden%20Services%20Bierton%20Aylesbury';

// Real customer reviews, newest first, in reviews.json. New Google reviews
// arrive as pull requests from .github/workflows/gbp-review.yml (fed by Make);
// you can also add them by hand. An empty list hides the reviews section.
export const reviews = data as Review[];
