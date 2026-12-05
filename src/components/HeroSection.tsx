import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';

const heroPhoto = {
  src: '/assets/jw-hero-photo-1440.webp',
  srcSet: [480, 768, 1080, 1440, 1920, 2560].map((w) => `/assets/jw-hero-photo-${w}.webp ${w}w`).join(', '),
  width: 2560,
  height: 1441,
};

const HeroSection = () => {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-hero-cream flex flex-col lg:block lg:h-[calc(100svh-var(--header-h))] lg:min-h-[560px] lg:max-h-[760px]">
      {/* Media: full-bleed on desktop behind a cream wash from the left; on
          phones it sits under the text as its own block. */}
      <div className="relative h-[46svh] min-h-[280px] order-2 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[30%] lg:h-auto isolate">
        {/* A garden Josh looks after: striped lawn, steel-edged gravel path and
            an allium border. The upload's GPS/EXIF data was stripped. */}
        <img
          src={heroPhoto.src}
          srcSet={heroPhoto.srcSet}
          sizes="(min-width: 1024px) 70vw, 100vw"
          width={heroPhoto.width}
          height={heroPhoto.height}
          alt="Striped lawn and an allium border in a garden looked after by JW Garden Services"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-[20%_50%]"
        />
        {/* Phones: cream fades down into the top of the video. Desktop: cream
            fades right across the left of it, like a soft-focus edge. */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-hero-cream to-transparent lg:hidden" />
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[32%] bg-gradient-to-r from-hero-cream via-hero-cream/75 to-transparent" />
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 lg:left-auto lg:bottom-10 lg:right-10 flex items-center gap-3 rounded-full bg-[hsl(60_29%_95%/0.94)] py-2 pl-2 pr-4 sm:pr-5 shadow-[0_14px_30px_-12px_hsl(156_24%_11%/0.45)] backdrop-blur-sm">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Award className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="font-body text-[0.8rem] sm:text-sm leading-tight text-foreground">
            Horticulturally trained
            <span className="block text-muted-foreground">City &amp; Guilds &middot; BCA</span>
          </span>
        </div>
      </div>

      <div className="relative z-10 order-1 container-wide flex lg:h-full lg:items-center pt-[calc(var(--header-h)+1.75rem)] pb-8 sm:pt-[calc(var(--header-h)+2.5rem)] lg:py-0">
        <div className="max-w-[34rem] animate-fade-up">
          <p className="font-body text-sm sm:text-[0.95rem] text-muted-foreground mb-4 sm:mb-5">
            <Link to="/gardeners-in-aylesbury" className="underline-offset-4 hover:underline hover:text-foreground transition-colors">
              Gardeners in Aylesbury
            </Link>{' '}
            &middot; since 2017
          </p>

          <h1 className="font-heading heading-hero text-foreground mb-6">
            Enjoy your garden again, without the work
          </h1>

          <p className="font-body text-foreground/80 text-[1.0625rem] sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-[30rem]">
            We look after gardens across Aylesbury, Bierton and the surrounding villages,
            and grounds for schools, offices and care homes. Qualified, insured, and always
            a free written quote.
          </p>

          <Button variant="hero" size="xl" asChild>
            <Link to="/contact" className="group gap-3">
              Tell us about your garden
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
