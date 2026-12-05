import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/services';

// The four services do not carry equal weight — maintenance and landscaping are
// the bulk of the work — so the grid gives them the wider cells instead of
// splitting the row into four identical columns.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
const mediaHeights = ['h-64 lg:h-80', 'h-64 lg:h-80', 'h-56 lg:h-64', 'h-56 lg:h-64'];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-[hsl(60_29%_95%)]">
      <div className="container-wide">
        {/* Section opener: left-aligned, sentence case, no letter-spaced eyebrow. */}
        <div className="mb-12 lg:mb-16">
          <p className="kicker font-body mb-6">What We Offer</p>
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <h2 className="lg:col-span-7 font-heading heading-section text-foreground">
              Garden Services across Bucks, Beds &amp; Herts
            </h2>
            <p className="lg:col-span-5 font-body text-muted-foreground leading-relaxed">
              Garden maintenance, landscaping, planting and commercial grounds care, across{' '}
              <Link to="/gardeners-in-aylesbury" className="underline underline-offset-4 decoration-border hover:text-foreground hover:decoration-foreground transition-colors">
                Aylesbury
              </Link>
              , Bierton and the towns and villages around them.
            </p>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className={`group relative flex flex-col overflow-hidden rounded-xl border border-border/70 bg-card transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_22px_45px_-20px_hsl(156_24%_11%/0.35)] motion-reduce:transform-none ${spans[index] ?? 'lg:col-span-6'}`}
            >
              <div className={`relative overflow-hidden ${mediaHeights[index] ?? 'h-60'}`}>
                <img
                  src={service.image.src}
                  srcSet={service.image.srcSet}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 46vw, 46vw"
                  width={service.image.width}
                  height={service.image.height}
                  alt={service.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[hsl(60_29%_95%/0.92)] px-3 py-1 font-body text-xs font-medium tracking-[0.08em] text-foreground backdrop-blur-sm" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <h3 className="font-heading heading-sub text-foreground mb-3">
                  {service.navLabel}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed measure flex-1">
                  {service.intro}
                </p>
                <Link
                  to={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-body text-sm font-medium text-primary"
                >
                  <span className="cta-move">Find out more</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                  <span className="absolute inset-0" aria-hidden="true" />
                  <span className="sr-only"> about {service.navLabel.toLowerCase()}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
