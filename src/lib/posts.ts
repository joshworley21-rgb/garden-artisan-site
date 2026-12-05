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
 *
 * `image` is optional: a JPG in public/assets/posts/, made with
 * `python3 scripts/make_post_photo.py <photo> <name>` (strips GPS/EXIF,
 * resizes to 1200px). Google only takes JPG or PNG for post photos, so use
 * that script rather than pointing at one of the site's .webp files.
 * `imageAlt` describes the photo. Only ever use Josh's own photos of the job.
 * The weekly SEO task must NOT add `image` itself or reuse a site photo: only
 * attach a photo Josh has sent for that specific job. No photo → text-only post.
 */
import data from './posts.json';

export interface GardenPost {
  date?: string;
  body: string;
  image?: string;
  imageAlt?: string;
}

export const posts: GardenPost[] = data;
