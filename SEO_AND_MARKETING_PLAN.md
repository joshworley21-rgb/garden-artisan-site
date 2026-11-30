# SEO audit and marketing plan, 30 Nov 2026

Checked against the live site (all 21 sitemap URLs fetched), the repo at `dd41a5e`, and a mobile and desktop load of the homepage in a real browser. Anything I couldn't see (the Google Ads account, Search Console, Google Business Profile) is marked as such rather than guessed.

**Short version:** the structure is good (one H1 per page, unique titles and descriptions, 12 area pages, 4 service pages, FAQ and breadcrumb schema, clean redirects). The existing `SEO_AUDIT.md` score of 95/100 is too generous. The things holding you back are mostly not on-page: the live site is behind the repo, mobile speed is poor, reviews are thin, and there's no way to see which marketing is paying off.

---

## 1. Problems found, most important first

| # | Finding | Evidence | Fix |
|---|---|---|---|
| 1 | **Live site is behind the repo.** Live service titles have no "\| JW Garden Services" suffix, the homepage title has no brand, and there's no testimonials section or review schema. Server `last-modified` is 11 Nov. | Live HTML vs commits `4090430`, `b0c092f`, `536f5cf` | Run `npm run build:deploy` and upload. Check the live page source afterwards. |
| 2 | **Mobile load is slow.** Simulated slow 4G, 4x CPU: LCP about 9.9s, 3.6 MB over 34 requests. Desktop is fine (LCP 0.9s). The hero video (1.2 MB on phones) is set to `preload="auto"` and competes with the poster image. | Playwright run against the live site. It's a lab test, so treat the number as a guide. Run PageSpeed Insights yourself to confirm. | Don't load the video on phones, or start it after the poster has painted and `load` has fired. Target LCP under 2.5s. This affects both rankings and Ads quality score. |
| 3 | **Made-up URLs return HTTP 200** and serve the homepage shell with an indexable robots tag. Only after JS runs does it become a noindex 404. | `curl /nonexistent-page` gives 200 | Prerender a `404.html`, add `ErrorDocument 404 /404.html` and make the last `.htaccess` rule return a real 404. Every real route is already prerendered, so the SPA fallback isn't needed. |
| 4 | **No GA4.** `VITE_GA4_MEASUREMENT_ID` is empty and the live bundle has no `G-` ID. Only the Google Ads tag (`AW-409710547`) is live. You can't see organic traffic, which pages produce enquiries, or compare Ads with organic. | `.env`, live JS bundle | Create a GA4 property, set the ID, rebuild. Mark `generate_lead` and `contact` as key events. |
| 5 | **Tracking runs with no cookie consent**, and the privacy policy doesn't mention analytics, Ads or cookies. Under UK PECR you need consent before setting Ads/analytics cookies. This is a compliance risk, and Consent Mode also affects how well Ads measures. | `analytics.ts` injects gtag unconditionally; `Privacy.tsx` | Add a small consent banner with Google Consent Mode v2 (default denied), and add a cookies section to the policy. |
| 6 | **Only one review on the site**, and the homepage review schema is built from that single review (`aggregateRating` of 1). Google doesn't show stars for a business marking up reviews of itself, so don't expect a rich result from it. Reviews matter in Google Maps, not in this markup. | `reviews.ts`, `Testimonials.tsx` | Keep the section, but the real work is getting reviews onto Google (section 3). Drop the `aggregateRating` until there are a good number. |
| 7 | **Homepage H1 doesn't say Aylesbury**: "Gardeners Across Bucks, Beds & Herts". Your strongest local signal (Bierton/Aylesbury) is in a small line above it. The sub-line "Transforming gardens with passion & expertise" and "Let us develop a space you can love" break the banned-words rules in `AGENTS.md`. | `HeroSection.tsx:186-196` | H1 along the lines of "Gardeners in Aylesbury and Buckinghamshire". Rewrite the sub-line in the house voice. The old audit says the H1 is "Garden Services in Aylesbury & Buckinghamshire". It isn't. |
| 8 | **Weak conversion path.** No phone number in the header, no sticky call button on mobile, hero offers only "Get in Touch" (the header button has a phone icon but links to /contact). Tap-to-call links only exist in the contact section and on service/area sidebars. | `Header.tsx`, grep for `tel:` | Tap-to-call in the header and a sticky bottom bar on mobile ("Call" and "Free quote"). Your call tracking already listens for any `tel:` link. |
| 9 | **Coverage claims outrun the pages.** "Bucks, Beds & Herts" is the headline, but Beds and Herts have one page each (Leighton Buzzard, Tring). Buckingham is in the schema `areaServed` with no page. Contact page is 254 words with no subheadings. | Sitemap, live pages | Either add pages for the next towns out (Buckingham, Berkhamsted, Luton fringe, Hemel, Dunstable if you want them) or lead with Aylesbury and Bucks and treat the rest as a secondary claim. |
| 10 | **Missing search intents.** Competitors capture hedge cutting, lawn care, turfing, clearance and jet washing as separate pages. Yours are inside the four service pages and the area pages. No pricing page, no blog. | `COMPETITOR_RESEARCH.md` section 5 | See section 4. |
| 11 | Small ones: sitemap `lastmod` is September (the build script regenerates it, it just wasn't deployed); no preconnect for the Maps embed; no Google Search Console or Bing verification in the repo (could be done by DNS, so check). | | Quick wins. |

**What's right and I checked:** one H1 on every page; titles 35-59 characters and all unique; descriptions all unique; canonicals correct; no images without alt; all pages return 200 and are prerendered (content is in the raw HTML); http and www both single-hop 301 to the https root; area pages run 850-1,000 words with local detail (competitor TLC is about 1,800 on its best page).

**Old audit corrections:** it says 13 area pages, there are 12. It describes a homepage H1 that doesn't exist. The numeric scores aren't based on measurement. Treat `SEO_AUDIT.md` as a checklist, not a score.

---

## 2. Measure first, so you know what pays

Before spending more, set up so every enquiry has a source.

1. **GA4** (item 4 above), plus **Google Search Console** (verify the domain via DNS, submit the sitemap). Free, and the only way to see which searches really bring people.
2. **Link GA4, Search Console and Google Ads** together.
3. **Enquiry form: add "How did you hear about us?"** (Google search, Maps, Facebook, saw your van, recommendation, leaflet). Self-reported, and it catches what tags miss. Same question on every phone call.
4. **Google Business Profile call history and messages** are already free call tracking for the Maps listing.
5. Keep a simple sheet: date, source, job type, quote value, won or lost, annual value. All the ROI numbers below hang off this.

---

## 3. Where the money and time should go, ranked by return

For a one-person gardener with a van, the cheapest leads are the ones close to customers you already have. Roughly in this order:

### A. Google Business Profile and reviews (free, biggest lever)
- Local pack ranking comes down to distance, the profile itself and reviews. One industry survey puts the profile at about 32% and reviews at about 20% of local pack weight, though the figures vary by source and are mostly US data ([BrightLocal via Search Atlas](https://searchatlas.com/blog/local-seo-ranking-factors-by-industry/), [Google's own guidance](https://support.google.com/business/answer/7091?hl=en-GB)). The competitor note that Bluebells ranks on 153 reviews despite a weak site fits that.
- Do now: set primary category (Gardener or Landscaper, whichever you want to win), add the others you offer, list every service with a description, set the service area to the towns on your pages, upload 3-5 fresh job photos a week, and answer every review.
- **Review routine:** at the end of each job send a text or WhatsApp with your direct review link (and a QR on the invoice). Aim for 25 in 90 days. Ask weekly customers once, in the middle of the season, when the garden looks good.
- Keep the Facebook page current; it showed up in the Bierton search.

### B. Fix the site basics (one afternoon of work)
Items 1, 2, 3, 7, 8 above. These raise the return on everything else, including Ads.

### C. Google Ads (already running; I can't see the account)
Your Ads tag and conversion actions are live, so someone set a campaign up. Audit it against this list in the Ads UI:
- Search only. Turn off Search Partners and the Display network.
- Location: "presence" (people in or regularly in the area) not "presence or interest". Target by radius around Bierton or by postcodes HP17-HP22 plus the towns you actually want.
- Keywords: phrase and exact match on "gardener aylesbury", "garden maintenance aylesbury", "lawn mowing aylesbury", "hedge cutting aylesbury" and the same for Wendover, Haddenham and so on. Add negatives: jobs, courses, diy, tools, mower, tree surgeon (if you don't do it), free.
- Send each ad group to the matching area or service page, not the homepage.
- Call extension on and ad schedule to match hours you answer. A missed call is a wasted click.
- Check the two conversion actions fire (Tag Assistant), and that phone taps and form submits are separate and counted once.
- Bidding: start on manual or "maximise clicks" with a cap, switch to "maximise conversions" only after about 30 conversions.
- Spend more March to June, much less December to January.

**Budget logic.** I couldn't find a trustworthy UK figure for gardening CPC. US landscaping benchmarks sit around $4-9 per click and $50-120 per lead, and one UK source puts local trades at £1.50-£3 per click, but those sources disagree ([WordStream](https://wordstream.com/blog/2026-google-ads-benchmarks), [Whito](https://whito.co.uk/research/uk-ppc-costs/)). Use Google Keyword Planner for your own towns, and your own account's data after a month. A way to sanity-check it:

> break-even cost per enquiry = (share of enquiries that become customers) x (first-year value of a customer)

For example, if a third of enquiries become customers and a weekly or fortnightly customer is worth £1,000 a year to you, you can pay up to about £330 per enquiry and break even in year one, and a good deal more over several years. Plug in your own numbers. Maintenance customers repeat, so they justify a higher cost per lead than one-off jobs. Landscaping jobs are worth the most per lead, so give them their own campaign and budget.

Start at roughly £10-15 a day on the highest-intent terms and move money to whatever the form and call tracking says is producing customers.

### D. Offline and neighbourhood marketing (cheap, suits maintenance work)
- **Route density.** Every new weekly customer next door to an existing one costs you less to serve. Put a door card or leaflet through the 30-50 doors around each current customer: "I'm working on your street on Thursdays." Ask permission to put a small sign in the border during a landscaping job.
- Referral offer for existing customers (a free hedge trim or a month off) works better than most paid channels for this trade.
- Estate and letting agents: tidy-before-sale and end-of-tenancy clearances are one-off jobs that turn into regulars.
- Commercial: send the commercial page to local property managers and residents' management companies directly. One contract is worth many domestic customers.
- Van signage with phone number and the website address.
- Local Facebook groups for Aylesbury, Wendover, Haddenham and so on: post finished-job photos and reply helpfully when people ask for a gardener. Check each group's rules first.

### E. More content on the site (3 to 6 months to pay back)
- Separate pages for hedge cutting, lawn care and turfing, garden clearance and jet washing (only the ones you actually do), in the existing voice.
- A real "How much does a gardener cost in Aylesbury?" page with your ranges. Price pages convert, and none of the five competitors in the research has an honest one.
- A handful of seasonal local guides (when to cut a beech hedge in Bucks, what to do with Aylesbury clay) and link them from the area pages.
- Optional: more area pages, as above.

### F. Lead platforms and social ads (test only, lower priority)
- Checkatrade, MyBuilder, Bark and Google Local Services Ads: pay per lead or per directory fee and the leads are shared with other firms. Try one for landscaping jobs, with a cap, and judge it on cost per won job from your sheet. Check whether Local Services Ads is open to garden services in your area before planning around it.
- Meta (Facebook/Instagram) ads: before-and-after photos to people within 10 miles can work for design and landscaping, but only after the review count and site speed are sorted.

---

## 4. Suggested order

**This week (about a day):** deploy the current repo, fix GBP basics, start asking for reviews, set up GA4 and Search Console, audit the Ads campaign settings, add the "how did you hear" field.

**Next 30 days:** mobile speed fix, real 404, phone in header and sticky call bar, consent banner and privacy wording, rewrite the homepage H1 and hero copy, door-card run around current customers.

**30-90 days:** the service and pricing pages, 25+ Google reviews, a winter landscaping-design offer so spring builds are booked in, Ads moved to the best-converting terms before March.

**Review at 90 days** with the sheet: cost and revenue per channel, then move budget.

## 5. What I can build in the repo

Deploy build check, real 404, header phone and sticky mobile call bar, consent banner with Consent Mode, privacy wording, hero H1 and copy rewrite, mobile hero video change, removing the single-review `aggregateRating`, new service and pricing pages (copy needs your real prices and what you offer), and a "how did you hear" field in the form and `enquiry.php`. The Ads account, GBP, GA4 and Search Console settings need to be done from your Google logins.

Sources: [Google Business Profile help](https://support.google.com/business/answer/7091?hl=en-GB), [Search Atlas local ranking factors](https://searchatlas.com/blog/local-seo-ranking-factors-by-industry/), [WordStream 2026 Google Ads benchmarks](https://wordstream.com/blog/2026-google-ads-benchmarks), [Whito UK PPC costs](https://whito.co.uk/research/uk-ppc-costs/). Benchmarks are mostly US and vendor figures, so treat them as direction, not forecast.
