import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Search, Loader2 } from 'lucide-react';
import { areas } from '@/lib/areas';
import { trackPostcodeCheck } from '@/lib/analytics';

/**
 * "Do you cover me?" Type a postcode, get a straight answer.
 *
 * Looks the postcode up with postcodes.io (free, no key, Royal Mail/ONS data)
 * and measures the straight-line distance from Bierton. If the lookup fails
 * (offline, API down), it falls back to the postcode districts the area pages
 * already list.
 */
const BASE = { lat: 51.8297, lng: -0.7916 }; // Bierton
// The site says "up to 25 miles", meaning by road. Straight-line distance is
// shorter, so 20 miles as the crow flies is roughly 25 by road.
const COVER_MILES = 20;

// Rough town centres, for pointing people at the nearest area page.
const townCentres: Record<string, { lat: number; lng: number }> = {
  Aylesbury: { lat: 51.8168, lng: -0.8124 },
  Bierton: { lat: 51.8297, lng: -0.7916 },
  Wendover: { lat: 51.762, lng: -0.741 },
  Wing: { lat: 51.895, lng: -0.719 },
  Stone: { lat: 51.804, lng: -0.865 },
  Waddesdon: { lat: 51.846, lng: -0.924 },
  Haddenham: { lat: 51.77, lng: -0.93 },
  Tring: { lat: 51.795, lng: -0.659 },
  'Leighton Buzzard': { lat: 51.917, lng: -0.66 },
  'Great Missenden': { lat: 51.704, lng: -0.709 },
  Chesham: { lat: 51.705, lng: -0.611 },
  Amersham: { lat: 51.674, lng: -0.607 },
};

const knownDistricts = new Set(
  areas.flatMap((a) => a.postcodes.split(',').map((p) => p.trim().toUpperCase())),
);

const miles = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

const FULL = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/;
const OUTCODE = /^[A-Z]{1,2}\d[A-Z\d]?$/;

type Result =
  | { kind: 'yes'; distance: number; town?: { name: string; slug: string } }
  | { kind: 'edge'; distance: number }
  | { kind: 'no'; distance: number }
  | { kind: 'probably'; district: string }
  | { kind: 'unknown' }
  | { kind: 'invalid' };

const lookup = async (postcode: string) => {
  const isFull = FULL.test(postcode);
  const url = isFull
    ? `https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`
    : `https://api.postcodes.io/outcodes/${encodeURIComponent(postcode)}`;
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`postcodes.io ${res.status}`);
  const data = await res.json();
  const { latitude, longitude } = data.result ?? {};
  if (typeof latitude !== 'number' || typeof longitude !== 'number') return null;
  return { lat: latitude, lng: longitude };
};

const PostcodeChecker = () => {
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const postcode = value.toUpperCase().replace(/\s+/g, ' ').trim();
    const compact = postcode.replace(/\s/g, '');
    if (!FULL.test(postcode) && !OUTCODE.test(compact)) {
      setResult({ kind: 'invalid' });
      return;
    }
    setBusy(true);
    try {
      const point = await lookup(compact);
      if (!point) {
        setResult({ kind: 'invalid' });
        return;
      }
      const distance = miles(BASE, point);
      if (distance <= COVER_MILES) {
        const nearest = areas
          .map((a) => ({ a, d: townCentres[a.town] ? miles(townCentres[a.town], point) : Infinity }))
          .sort((x, y) => x.d - y.d)[0];
        setResult({
          kind: 'yes',
          distance,
          town: nearest && nearest.d <= 5 ? { name: nearest.a.town, slug: nearest.a.slug } : undefined,
        });
      } else if (distance <= COVER_MILES + 5) {
        setResult({ kind: 'edge', distance });
      } else {
        setResult({ kind: 'no', distance });
      }
      trackPostcodeCheck(distance <= COVER_MILES);
    } catch {
      const district = compact.replace(/\d[A-Z]{2}$/, '');
      setResult(knownDistricts.has(district) ? { kind: 'probably', district } : { kind: 'unknown' });
    } finally {
      setBusy(false);
    }
  };

  const round = (d: number) => (d < 1 ? 'less than a mile' : `about ${Math.round(d)} ${Math.round(d) === 1 ? 'mile' : 'miles'}`);

  return (
    <div className="rounded-lg border border-border bg-card p-5 sm:p-6">
      <h3 className="font-heading text-lg text-foreground mb-1">Do we cover you?</h3>
      <p className="font-body text-sm text-muted-foreground mb-4">Pop your postcode in and we&rsquo;ll tell you.</p>

      <form onSubmit={onSubmit} className="flex gap-2" noValidate>
        <label htmlFor="postcode-check" className="sr-only">
          Your postcode
        </label>
        <input
          id="postcode-check"
          type="text"
          size={8}
          inputMode="text"
          autoComplete="postal-code"
          autoCapitalize="characters"
          placeholder="e.g. HP22 5AB"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="min-w-0 flex-1 rounded-md border border-input bg-background px-3.5 py-2.5 font-body text-base uppercase placeholder:normal-case placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button
          type="submit"
          disabled={busy || !value.trim()}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 font-body text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Search className="h-4 w-4" aria-hidden="true" />}
          Check
        </button>
      </form>

      <div aria-live="polite" className="font-body text-[0.95rem] leading-relaxed">
        {result?.kind === 'yes' && (
          <p className="mt-4 text-foreground">
            <strong className="font-medium">Yes, we cover you.</strong> You&rsquo;re {round(result.distance)} from
            our base in Bierton.{' '}
            {result.town && (
              <>
                See{' '}
                <Link to={`/${result.town.slug}`} className="underline underline-offset-4 hover:text-primary">
                  gardeners in {result.town.name}
                </Link>
                , or{' '}
              </>
            )}
            <Link to="/contact" className="underline underline-offset-4 hover:text-primary">
              {result.town ? 'get in touch' : 'Get in touch'}
            </Link>{' '}
            for a free quote.
          </p>
        )}
        {result?.kind === 'edge' && (
          <p className="mt-4 text-foreground">
            You&rsquo;re {round(result.distance)} from Bierton, just outside where we usually go. Give us a ring
            or{' '}
            <Link to="/contact" className="underline underline-offset-4 hover:text-primary">
              send a message
            </Link>{' '}
            and we&rsquo;ll see what we can do.
          </p>
        )}
        {result?.kind === 'no' && (
          <p className="mt-4 text-foreground">
            Sorry, you&rsquo;re {round(result.distance)} from Bierton, which is a bit far for us to do a good job
            week to week.
          </p>
        )}
        {result?.kind === 'probably' && (
          <p className="mt-4 text-foreground">
            {result.district} is in our area. Couldn&rsquo;t check the exact postcode just now, so{' '}
            <Link to="/contact" className="underline underline-offset-4 hover:text-primary">
              get in touch
            </Link>{' '}
            and we&rsquo;ll confirm.
          </p>
        )}
        {result?.kind === 'unknown' && (
          <p className="mt-4 text-foreground">
            Couldn&rsquo;t check that just now. Give us a ring on{' '}
            <a href="tel:+447950636954" className="underline underline-offset-4 hover:text-primary">
              07950 636954
            </a>{' '}
            and we&rsquo;ll let you know.
          </p>
        )}
        {result?.kind === 'invalid' && (
          <p className="mt-4 text-foreground">
            Couldn&rsquo;t find that postcode. Have another look at it, or try just the first half, like HP22.
          </p>
        )}
      </div>
    </div>
  );
};

export default PostcodeChecker;
