import Seo from '@/components/Seo';
import PageLayout from '@/components/PageLayout';
import { images } from '@/lib/images';
import WorkGallery from '@/components/WorkGallery';
import ContactSection from '@/components/ContactSection';
import { allProjects } from '@/lib/projects';

const SITE = 'https://jw-gardenservices.co.uk';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  '@id': `${SITE}/our-work#gallery`,
  name: 'Garden projects by JW Garden Services',
  description:
    'Garden maintenance, planting and hard landscaping carried out by JW Garden Services across Buckinghamshire, Bedfordshire and Hertfordshire.',
  url: `${SITE}/our-work`,
  isPartOf: { '@id': `${SITE}/#website` },
  about: { '@id': `${SITE}/#business` },
  image: allProjects.map((project) => ({
    '@type': 'ImageObject',
    contentUrl: `${SITE}${project.image.src}`,
    name: project.title,
    description: project.alt,
  })),
};

const Work = () => (
  <>
    <Seo
      title="Our Work | Garden Projects in Aylesbury & Bucks"
      description="Real gardens we maintain, plant and build across Bucks, Beds and Herts: borders, hedges, lawns, raised beds, fencing, pergolas and paving."
      path="/our-work"
      jsonLd={jsonLd}
    />
    <PageLayout
      image={images['jw-work-lupins-lawn']}
      eyebrow="Portfolio"
      title="Our Work"
      intro="Gardens we look after week to week, borders we've planted and structures we've built, photographed on the job rather than staged."
    >
      <WorkGallery />

      <section className="section-padding bg-[hsl(60_29%_95%)] border-t border-border">
        <div className="container-wide max-w-3xl">
          <h2 className="font-heading heading-section text-foreground mb-5">
            Thinking about your own garden?
          </h2>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mb-4">
            Every garden on this page started with a look round and an honest conversation about
            what it needed first. Sometimes that's a full redesign, more often it's a tidy-up,
            then a regular visit to stop it getting away again.
          </p>
          <p className="font-body text-lg text-muted-foreground leading-relaxed">
            We cover Aylesbury and the villages around it, out into Buckinghamshire. Tell us what you're dealing with and we'll tell you what we'd do
            about it. Quotes are free, and there's no obligation to book anything regular.
          </p>
        </div>
      </section>

      <ContactSection />
    </PageLayout>
  </>
);

export default Work;
