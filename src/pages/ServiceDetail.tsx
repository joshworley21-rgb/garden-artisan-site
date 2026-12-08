import { Link, useParams } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import PageLayout from '@/components/PageLayout';
import ContactSection from '@/components/ContactSection';
import { Button } from '@/components/ui/button';
import NotFound from '@/pages/NotFound';
import { getService, services } from '@/lib/services';

const SITE = 'https://jw-gardenservices.co.uk';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <NotFound />;

  const url = `${SITE}/services/${service.slug}`;
  const shareImage = `/assets/og/services-${service.slug}.jpg`;
  const others = services.filter((s) => s.slug !== service.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.h1,
        description: service.seoDescription,
        serviceType: service.navLabel,
        url,
        image: `${SITE}${shareImage}`,
        provider: { '@id': `${SITE}/#business` },
        areaServed: [
          'Aylesbury',
          'Bierton',
          'Buckingham',
          'Tring',
          'Waddesdon',
          'Stone',
          'Wing',
          'Haddenham',
          'Leighton Buzzard',
          'Chesham',
          'Amersham',
          'Great Missenden',
        ].map((name) => ({ '@type': 'City', name })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.navLabel}: what's included`,
          itemListElement: service.includes.map((item) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: item },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: service.navLabel, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        image={shareImage}
        imageAlt={`${service.navLabel} by JW Garden Services in the Aylesbury area`}
        jsonLd={jsonLd}
      />
      <PageLayout eyebrow={service.eyebrow} title={service.h1} intro={service.intro} image={service.gallery[0] ?? service.image}>
        {/* Main copy + hero image */}
        <section className="section-padding bg-[hsl(60_29%_95%)]">
          <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-10">
              {service.body.map((block) => (
                <div key={block.heading}>
                  <h2 className="font-heading heading-sub text-foreground mb-4">
                    {block.heading}
                  </h2>
                  <div className="space-y-4 font-body text-lg text-muted-foreground leading-relaxed">
                    {block.paragraphs.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Most of what we do is in and around Aylesbury, just up the road from our base in
                Bierton. There&rsquo;s more on that on our{' '}
                <Link
                  to="/gardeners-in-aylesbury"
                  className="text-primary underline underline-offset-4"
                >
                  gardeners in Aylesbury
                </Link>{' '}
                page.
              </p>
            </div>

            <div className="lg:sticky lg:top-28 space-y-8">
              <img
                src={service.image.src}
                srcSet={service.image.srcSet}
                sizes="(max-width: 1024px) 100vw, 45vw"
                width={service.image.width}
                height={service.image.height}
                alt={service.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full rounded-lg shadow-elevated object-cover aspect-[4/3]"
              />
              <div className="rounded-xl border border-border/70 bg-card p-6 sm:p-8 shadow-[0_22px_45px_-28px_hsl(156_24%_11%/0.35)]">
                <h2 className="font-heading heading-sub text-foreground mb-4">
                  What&rsquo;s included
                </h2>
                <ul className="space-y-3">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 font-body text-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3 w-3 text-primary" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="text-sm sm:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button variant="elegant" size="lg" asChild>
                    <Link to="/contact">
                      Get a free quote
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <a href="tel:+447950636954">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      07950 636954
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What affects the price */}
        <section id="pricing" className="section-padding bg-secondary/30">
          <div className="container-wide max-w-4xl">
            <h2 className="font-heading heading-section text-foreground mb-4">
              What affects the price
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
              {service.pricing.intro}
            </p>

            {service.pricing.ranges.length > 0 && (
              <div className="mb-10 overflow-hidden rounded-xl border border-border/70 bg-card">
                <table className="w-full text-left font-body">
                  <caption className="sr-only">Typical {service.navLabel.toLowerCase()} prices</caption>
                  <thead className="bg-primary/5">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-sm font-semibold text-foreground">Typical job</th>
                      <th scope="col" className="px-5 py-3 text-sm font-semibold text-foreground">Usually costs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {service.pricing.ranges.map((r) => (
                      <tr key={r.job} className="border-t border-border/60">
                        <td className="px-5 py-3 text-foreground">{r.job}</td>
                        <td className="px-5 py-3 text-foreground whitespace-nowrap">{r.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="px-5 py-3 border-t border-border/60 text-sm text-muted-foreground">
                  A guide only. Your written quote is the price you pay.
                </p>
              </div>
            )}

            <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
              {service.pricing.factors.map((f) => (
                <div key={f.label}>
                  <dt className="font-heading text-lg font-semibold text-foreground mb-1">{f.label}</dt>
                  <dd className="font-body text-muted-foreground leading-relaxed">{f.detail}</dd>
                </div>
              ))}
            </dl>

            {service.pricing.note && (
              <p className="mt-8 font-body text-muted-foreground">{service.pricing.note}</p>
            )}

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
              <Button variant="elegant" size="lg" asChild>
                <Link to="/contact">Get a free written quote</Link>
              </Button>
              <span className="font-body text-sm text-muted-foreground">
                I&rsquo;ll come and have a look. No obligation.
              </span>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="section-padding bg-[hsl(60_29%_95%)]">
          <div className="container-wide">
            <h2 className="font-heading heading-section text-foreground mb-8 text-center">
              Recent {service.navLabel.toLowerCase()} work
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {service.gallery.map((img, i) => (
                <img
                  key={img.src}
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  width={img.width}
                  height={img.height}
                  alt={`${service.navLabel} project by JW Garden Services in the Aylesbury area, example ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-lg object-cover aspect-[4/3] transition-transform duration-700 hover:scale-[1.02] motion-reduce:transform-none"
                />
              ))}
            </div>
            <div className="text-center mt-8">
              <Button variant="outline" size="lg" asChild>
                <Link to="/our-work">
                  See more of our work
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-secondary/30">
          <div className="container-wide max-w-3xl">
            <h2 className="font-heading heading-section text-foreground mb-8">
              {service.navLabel} FAQs
            </h2>
            <dl className="space-y-8">
              {service.faqs.map((f) => (
                <div key={f.q} className="border-b border-border/60 pb-6 last:border-0">
                  <dt className="font-heading heading-sub text-foreground mb-2">{f.q}</dt>
                  <dd className="font-body text-muted-foreground leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Other services — internal linking */}
        <section className="section-padding bg-[hsl(60_29%_95%)]">
          <div className="container-wide">
            <h2 className="font-heading heading-section text-foreground mb-8 text-center">
              Our other services
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {others.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group rounded-xl border border-border/60 bg-card p-6 shadow-soft transition-[transform,border-color,box-shadow] hover:-translate-y-1 hover:border-accent/40 hover:shadow-elevated"
                >
                  <h3 className="font-heading heading-sub text-foreground mb-2 group-hover:text-primary transition-colors">
                    {s.navLabel}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                    {s.intro}
                  </p>
                  <span className="cta-move font-body text-sm text-primary">
                    Find out more
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </PageLayout>
    </>
  );
};

export default ServiceDetail;
