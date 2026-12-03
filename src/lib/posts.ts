/**
 * Josh's Google Business Profile posts, newest first. The homepage shows the
 * latest three in "What we've been up to".
 *
 * The weekly SEO task adds each new post here in its pull request (from
 * January 2027), so merging the PR puts it on the site. Write them exactly as
 * posted: same words, spelling fixed only. Never invent a post.
 *
 * `date` is optional (YYYY-MM-DD). The first two below are older posts of
 * Josh's whose dates weren't recorded.
 */
export interface GardenPost {
  date?: string;
  body: string;
}

export const posts: GardenPost[] = [
  {
    body: 'Pergola built and designed to fill an empty unusable space last week. Customers hoping to train their beautiful vines over the top to soften the look. Just a few cross braces to add to finish it off.',
  },
  {
    body: 'Another recent job completed for a regular customer. Hedge tidied up and looking good for the autumn.',
  },
];
