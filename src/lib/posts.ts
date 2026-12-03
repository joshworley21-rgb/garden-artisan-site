/**
 * Josh's Google Business Profile posts, newest first. The homepage shows the
 * latest three in "What we've been up to".
 *
 * The data lives in posts.json so scripts can read and write it:
 *  - The weekly SEO task adds each new post to the TOP of posts.json in its PR.
 *  - When that PR is merged, .github/workflows/gbp-post.yml sends any post that
 *    wasn't there before to Make, which publishes it to the Google profile.
 *
 * Write posts exactly as Josh would post them. Never invent one.
 * `date` is optional (YYYY-MM-DD).
 */
import data from './posts.json';

export interface GardenPost {
  date?: string;
  body: string;
}

export const posts: GardenPost[] = data;
