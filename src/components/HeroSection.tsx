import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Lupins and salvia in a border Josh looks after (EXIF stripped on upload).
const packetPhoto = {
  src: '/assets/jw-work-lupins-salvia-720.webp',
  srcSet: [360, 560, 720, 900, 1200].map((w) => `/assets/jw-work-lupins-salvia-${w}.webp ${w}w`).join(', '),
  width: 900,
  height: 1599,
};

const promises = [
  { label: 'Qualified', text: 'Horticulturally trained' },
  { label: 'Insured', text: 'Public liability' },
  { label: 'Quote', text: 'Free and in writing' },
];

/* The "seed packet": a vintage packet-style card holding the logo and a
   garden photo, set beside the usual headline and quote button. */
const SeedPacket = () => (
  <div className="w-full max-w-[25rem] sm:max-w-[27rem] bg-[hsl(60_29%_95%)] p-3 sm:p-4 shadow-[0_24px_50px_hsl(156_24%_11%/0.18)] lg:-rotate-2 transition-transform duration-500 hover:rotate-0">
    <div className="border-2 border-foreground px-4 pt-4 pb-5 sm:px-5 text-center">
      <div className="flex justify-between font-body text-[0.68rem] tracking-[0.16em] uppercase border-b border-foreground pb-2.5 mb-4">
        <span>Est. 2017</span>
        <span>Aylesbury</span>
      </div>
      <img
        src="/assets/jw-logo.png"
        alt=""
        width={255}
        height={102}
        className="h-12 sm:h-14 w-auto mx-auto mb-3"
      />
      <img
        src={packetPhoto.src}
        srcSet={packetPhoto.srcSet}
        sizes="(min-width: 640px) 400px, 85vw"
        width={packetPhoto.width}
        height={packetPhoto.height}
        alt="Lupins and salvia in a border looked after by JW Garden Services"
        fetchPriority="high"
        decoding="async"
        className="block w-full aspect-square object-cover object-[50%_60%] rounded-t-full rounded-b-sm mb-4"
      />
      <p className="font-heading font-semibold text-[1.6rem] sm:text-[1.85rem] leading-tight tracking-tight mb-1.5">
        Garden maintenance &amp; landscaping
      </p>
      <p className="font-body text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
        Bucks &middot; Beds &middot; Herts
      </p>
    </div>
  </div>
);

const HeroSection = () => {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div className="container-wide grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-12 lg:gap-20 pt-[calc(var(--header-h)+1.75rem)] pb-14 sm:pt-[calc(var(--header-h)+2.5rem)] sm:pb-20 lg:pt-[calc(var(--header-h)+3.5rem)] lg:pb-24">
        <div className="order-2 lg:order-1 flex justify-center animate-fade-up">
          <SeedPacket />
        </div>

        <div className="order-1 lg:order-2 max-w-[34rem] animate-fade-up">
          <p className="font-body text-sm sm:text-[0.95rem] text-muted-foreground mb-4 sm:mb-5">
            <Link to="/gardeners-in-aylesbury" className="underline-offset-4 hover:underline hover:text-foreground transition-colors">
              Gardeners in Aylesbury
            </Link>{' '}
            &middot; since 2017
          </p>

          <h1 className="font-heading heading-hero text-foreground mb-6">
            Enjoy your garden again, without the work
          </h1>

          <p className="font-body text-foreground/80 text-[1.0625rem] sm:text-lg leading-relaxed mb-7 max-w-[30rem]">
            We look after gardens across Aylesbury, Bierton and the surrounding villages,
            and grounds for schools, offices and care homes. Qualified, insured, and always
            a free written quote.
          </p>

          <dl className="grid grid-cols-3 border-y border-foreground mb-8 sm:mb-10 text-[0.8rem] sm:text-sm">
            {promises.map((p, i) => (
              <div key={p.label} className={i === 0 ? 'py-3 pr-2' : 'py-3 px-2 sm:px-3 border-l border-foreground'}>
                <dt className="tracking-[0.14em] uppercase text-[0.68rem] sm:text-xs text-[hsl(112_15%_41%)] mb-1">{p.label}</dt>
                <dd className="m-0">{p.text}</dd>
              </div>
            ))}
          </dl>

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
