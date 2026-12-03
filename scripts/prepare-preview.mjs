/**
 * Turns a normal production build in dist/ into one that's safe to serve from
 * preview.jw-gardenservices.co.uk:
 *
 *  - .htaccess: the live site 301s every other hostname to jw-gardenservices.co.uk,
 *    which would bounce the preview straight to the live site. Point that rule at
 *    the preview host instead.
 *  - robots.txt and every page's robots meta: noindex, so Google never lists the
 *    preview as a copy of the real site. (Canonical tags already point at the live
 *    domain, so this is belt and braces.)
 *  - A thin banner so nobody mistakes the preview for the live site.
 *
 *   npm run build:deploy && node scripts/prepare-preview.mjs
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const host = process.env.PREVIEW_HOST || 'preview.jw-gardenservices.co.uk';
const label = process.env.PREVIEW_LABEL || 'Preview';

const htaccessPath = path.join(dist, '.htaccess');
let htaccess = readFileSync(htaccessPath, 'utf8');
const before = htaccess;
htaccess = htaccess
  .replace('RewriteCond %{HTTP_HOST} !^jw-gardenservices\\.co\\.uk$ [NC]', `RewriteCond %{HTTP_HOST} !^${host.replace(/\./g, '\\.')}$ [NC]`)
  .replace('RewriteRule ^ https://jw-gardenservices.co.uk%{REQUEST_URI} [R=301,L]', `RewriteRule ^ https://${host}%{REQUEST_URI} [R=301,L]`);
if (htaccess === before) {
  console.error('Could not find the canonical-host redirect in dist/.htaccess; refusing to publish a preview that would redirect to the live site.');
  process.exit(1);
}
// The page's own <meta robots> gets rewritten by React after load, so also send
// noindex as a header, which Google honours whatever the page says.
htaccess = `<IfModule mod_headers.c>\n  Header always set X-Robots-Tag "noindex, nofollow"\n</IfModule>\n\n${htaccess}`;
writeFileSync(htaccessPath, htaccess);

writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');

const banner =
  `<div style="position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#B3644A;color:#fff;` +
  `font:500 13px/1.4 system-ui,sans-serif;text-align:center;padding:6px 12px">` +
  `${label.replace(/</g, '&lt;')} &middot; not the live site</div>`;

let pages = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) {
      let html = readFileSync(p, 'utf8');
      html = html.replace(/<meta name="robots"[^>]*>/g, '');
      html = html.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
      html = html.replace('</body>', `${banner}</body>`);
      writeFileSync(p, html);
      pages++;
    }
  }
};
walk(dist);
console.log(`preview: ${pages} pages set to noindex, .htaccess now serves ${host}`);
