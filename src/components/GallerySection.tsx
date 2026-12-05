import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { allProjects } from '@/lib/projects';

/**
 * Homepage "Recent work": six hand-picked photos in a fixed order, not the
 * whole portfolio. One large feature photo and five smaller ones, each
 * captioned (reusing its Our Work caption) and linking to the service it
 * shows. Everything else lives on /our-work.
 *
 * Fixed order on purpose. The old version shuffled on every load, so the
 * first photo a visitor saw was luck, and the prerendered HTML never matched
 * what React rendered.
 */
const services = {
  maintenance: { label: 'Garden Maintenance', to: '/services/garden-maintenance' },
  planting: { label: 'Garden Design & Planting', to: '/services/garden-design-and-planting' },
  landscaping: { label: 'Landscaping & Patios', to: '/services/landscaping-and-patios' },
} as const;

const picks: { key: string; service: keyof typeof services }[] = [
  { key: 'jw-work-lupins-lawn', service: 'maintenance' },
  { key: 'jw-work-kitchen-garden-border', service: 'planting' },
  { key: 'jw-work-20230526_090054', service: 'maintenance' },
  { key: 'jw-g7', service: 'landscaping' },
  { key: 'jw-work-new-turf', service: 'landscaping' },
  { key: 'jw-g1', service: 'maintenance' },
];

const tiles = picks.map(({ key, service }) => {
  const project = allProjects.find((p) => p.key === key);
  if (!project) throw new Error(`GallerySection: no Our Work entry for "${key}"`);
  return { ...project, service: services[service] };
});

const GallerySection = () => {
  return (
    <section id="work" className="section-padding bg-primary text-primary-foreground">
      <div className="container-wide">
        <div className="mb-10 lg:mb-14">
          <p className="kicker kicker-invert font-body mb-6">Portfolio</p>
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <h2 className="lg:col-span-7 font-heading heading-section text-primary-foreground">
              Our Recent Work
            </h2>
            <p className="lg:col-span-5 font-body text-primary-foreground/70 leading-relaxed">
              A few of the gardens we look after, and some of the work we&rsquo;ve built.
            </p>
          </div>
        </div>

        {/* Phones: feature full width, then pairs, last one full width.
            Desktop: feature spans 2x2 on the left, two stacked beside it,
            then a row of three. */}
        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {tiles.map((tile, index) => {
            const feature = index === 0;
            const lastOnPhone = index === tiles.length - 1;
            return (
              <li
                key={tile.key}
                className={
                  feature
                    ? 'col-span-2 lg:row-span-2'
                    : lastOnPhone
                      ? 'col-span-2 lg:col-span-1'
                      : ''
                }
              >
                <Link
                  to={tile.service.to}
                  className="group relative block h-full overflow-hidden rounded-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <img
                    src={tile.image.src}
                    srcSet={tile.image.srcSet}
                    sizes={
                      feature
                        ? '(min-width: 1024px) 60vw, 100vw'
                        : lastOnPhone
                          ? '(min-width: 1024px) 30vw, 100vw'
                          : '(min-width: 1024px) 30vw, 50vw'
                    }
                    width={tile.image.width}
                    height={tile.image.height}
                    alt={tile.alt}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none ${
                      feature ? 'aspect-[4/3] lg:aspect-auto' : lastOnPhone ? 'aspect-[16/9] lg:aspect-[4/3]' : 'aspect-square sm:aspect-[4/3]'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-3 pb-3 pt-12 sm:px-4 sm:pb-4">
                    <p className={`font-body text-[0.7rem] sm:text-xs uppercase tracking-[0.08em] text-white/80 mb-1 ${feature || lastOnPhone ? '' : 'hidden sm:block'}`}>
                      {tile.service.label}
                    </p>
                    <p className={`font-body font-medium text-white leading-snug ${feature ? 'text-base sm:text-lg' : 'text-[0.85rem] sm:text-[0.95rem]'}`}>
                      {tile.title}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 lg:mt-12 flex justify-center">
          <Button variant="heroOutline" size="lg" asChild>
            <Link to="/our-work" className="group gap-2">
              See all our work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
