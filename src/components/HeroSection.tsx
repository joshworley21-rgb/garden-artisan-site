import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '@fontsource/fraunces/500.css';
import {
  heroPoster,
  heroPosterFallback,
  heroPosterPortrait,
  heroVideoFallback,
  pickHeroPosterSrc,
  pickHeroVideo,
} from '@/lib/hero-media';

/**
 * The poster paints first (LCP), then the video loads on all screen sizes, at
 * its original quality — nothing here ever swaps in a smaller file. What
 * changes is *when* the browser starts fetching it.
 *
 * An idle callback fired straight from mount can still land inside the
 * window Core Web Vitals are measured in: requestIdleCallback only means
 * "nothing queued on the main thread right now", which can be true while the
 * poster image, fonts and other page resources are still in flight over the
 * network. So this waits for the page's own load event first — a signal that
 * the initial network burst is over — before it even starts the idle timer,
 * and gives mobile a longer fallback delay since it has the least bandwidth
 * to spare for a multi-megabyte file arriving on top of everything else.
 */
const useHeroVideo = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;

    const allowed =
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !conn?.saveData &&
      !/^(2g|slow-2g)$/.test(conn?.effectiveType ?? '');

    if (!allowed) return;

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const isNarrow = window.innerWidth <= 700;
    const start = () => setEnabled(true);

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const armIdle = () => {
      // requestIdleCallback fires almost immediately once the page settles —
      // there's nothing else queued on the main thread by then — so on a
      // narrow viewport this skips it and uses a real fixed delay instead.
      // Without that, the video's decode/play work lands inside the
      // FCP-to-TTI window Lighthouse counts as Total Blocking Time, which is
      // exactly the regression a plain idle callback produced here.
      if (win.requestIdleCallback && !isNarrow) idleId = win.requestIdleCallback(start);
      else timeoutId = window.setTimeout(start, isNarrow ? 1200 : 600);
    };
    const disarm = () => {
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };

    if (document.readyState === 'complete') {
      armIdle();
      return disarm;
    }

    window.addEventListener('load', armIdle, { once: true });
    return () => {
      window.removeEventListener('load', armIdle);
      disarm();
    };
  }, []);

  return enabled;
};

const HeroSection = () => {
  const showVideo = useHeroVideo();
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [poster, setPoster] = useState(heroPoster);
  // Resolved on the client: the file depends on screen size and codec support.
  const [videoSrc, setVideoSrc] = useState(pickHeroVideo);
  // Whatever file the <picture> above actually resolved to and already has on
  // screen, byte for byte — not a fresh guess at the right size. Read directly
  // from the img at render time (not via state/effect) so the very first
  // paint of the video already carries the exact, already-decoded source: no
  // one-frame gap where a heuristic guess could show before being corrected.
  // The picker is only a fallback for the one case where the ref genuinely
  // isn't attached yet (shouldn't happen — the img renders unconditionally,
  // long before the video ever does).
  const videoPoster = imgRef.current?.currentSrc || pickHeroPosterSrc();

  useEffect(() => {
    if (!showVideo) return;
    const el = videoRef.current;
    if (!el) return;
    const attempt = () => {
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };
    attempt();
    document.addEventListener('touchstart', attempt, { once: true, passive: true });
    return () => document.removeEventListener('touchstart', attempt);
  }, [showVideo]);

  return (
    <section className="relative isolate overflow-hidden bg-hero-cream flex flex-col lg:block lg:h-[calc(100svh-var(--header-h))] lg:min-h-[560px] lg:max-h-[760px]">
      {/* Media: full-bleed on desktop behind a cream wash from the left; on
          phones it sits under the text as its own block. */}
      <div className="relative h-[46svh] min-h-[280px] order-2 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[30%] lg:h-auto isolate">
        <picture>
          {poster === heroPoster && (
            <source
              media={heroPosterPortrait.media}
              srcSet={heroPosterPortrait.srcSet}
              sizes="100vw"
            />
          )}
          <img
            ref={imgRef}
            src={poster.src}
            srcSet={poster.srcSet}
            sizes="(min-width: 1024px) 70vw, 100vw"
            width={poster.width}
            height={poster.height}
            alt="A garden in Aylesbury looked after by JW Garden Services"
            fetchPriority="high"
            decoding="async"
            onError={() => setPoster(heroPosterFallback)}
            className="w-full h-full object-cover"
          />
        </picture>
        {showVideo && (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={videoPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoSrc((current) =>
              current === heroVideoFallback ? current : heroVideoFallback,
            )}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ transform: 'translateZ(0)', willChange: 'transform' }}
          />
        )}
        {/* Phones: cream fades down into the top of the video. Desktop: cream
            fades right across the left of it, like a soft-focus edge. */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-hero-cream to-transparent lg:hidden" />
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-hero-cream via-hero-cream/75 to-transparent" />
      </div>

      <div className="relative z-10 order-1 container-wide flex lg:h-full lg:items-center pt-[calc(var(--header-h)+1.75rem)] pb-8 sm:pt-[calc(var(--header-h)+2.5rem)] lg:py-0">
        <div className="max-w-[34rem] animate-fade-up">
          <p className="font-body text-sm sm:text-[0.95rem] text-hero-ink/65 mb-4 sm:mb-5">
            Gardeners in Aylesbury &middot; since 2017
          </p>

          <h1 className="font-hero-serif text-hero-green text-[2.6rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] tracking-[-0.01em] mb-6">
            Enjoy your garden again, without the work
          </h1>

          <p className="font-body text-hero-ink/80 text-[1.0625rem] sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-[30rem]">
            We look after gardens across Aylesbury, Bierton and the surrounding villages,
            and grounds for schools, offices and care homes. Fully qualified, fully insured,
            and always a free written quote.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-hero-terracotta px-7 py-4 font-body text-[0.95rem] sm:text-base font-medium text-white shadow-sm transition-colors hover:bg-hero-terracotta/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-terracotta focus-visible:ring-offset-2"
          >
            Tell us about your garden
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
