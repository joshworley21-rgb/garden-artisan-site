import Seo from '@/components/Seo';
import PageLayout from '@/components/PageLayout';
import ContactSection from '@/components/ContactSection';
import { images } from '@/lib/images';

const about1 = images['jw-about-1'];
const about2 = images['jw-about-2'];
const about3 = images['jw-about-3'];

const About = () => (
  <>
    <Seo
      title="About Josh | JW Garden Services, Aylesbury"
      description="Josh Worley, gardener in Bierton, just up the road from Aylesbury. Trained at Berkshire College of Agriculture. Garden maintenance in Bucks, Beds and Herts."
      path="/about"
    />
    <PageLayout
      image={images['jw-g1']}
      eyebrow="About"
      title="Trained gardener, not a mow and go"
      intro="I'm Josh. I got into gardening young, helping my grandad in his garden, and by the time I left school I knew it was what I wanted to do. I studied horticulture at BCA, then did an apprenticeship before starting JW Garden Services in 2017."
    >
      <section className="section-padding bg-[hsl(60_29%_95%)]">
        <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-6 font-body text-lg text-muted-foreground leading-relaxed measure">
            <p>
              Cutting the grass and looking after a garden aren't the same job. Anyone can take the
              top off a hedge. Knowing when to cut it, and that the roses next to it want pruning in
              late February, is the bit you train for. You see the difference the next summer in how
              well everything flowers.
            </p>
            <p>
              I'm based in Bierton, just up the road from Aylesbury, so most of the gardens I look
              after are within ten minutes of home. I drive past a lot of them most days, so there's
              no doing a rushed job and hoping nobody notices.
            </p>
            <p>
              Most people get in touch because the garden's got away from them a bit. I'll come and
              have a look, ask how you actually use it, and send over a written quote with the costs
              broken down. No obligation. If it's really a job for a tree surgeon or a landscaper,
              I'll tell you.
            </p>
            <p>
              I trained at Berkshire College of Agriculture (BCA), I'm City &amp; Guilds
              qualified, a member of The Gardeners Guild, and we carry public liability insurance. If you need the certificates or risk assessments, just
              ask and I'll send them over.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src={about1.src}
              srcSet={about1.srcSet}
              sizes="(max-width: 1024px) 50vw, 25vw"
              width={about1.width}
              height={about1.height}
              alt="Stone terrace edged with lavender and clipped domes, looking out over open countryside"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-lg border border-border"
            />
            <img
              src={about2.src}
              srcSet={about2.srcSet}
              sizes="(max-width: 1024px) 50vw, 25vw"
              width={about2.width}
              height={about2.height}
              alt="Deep mixed border of salvias, lupins and irises in front of a red smoke bush"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-lg border border-border row-span-2"
            />
            <img
              src={about3.src}
              srcSet={about3.srcSet}
              sizes="(max-width: 1024px) 50vw, 25vw"
              width={about3.width}
              height={about3.height}
              alt="Josh weeding a flower border by hand beside a striped lawn"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-lg border border-border"
            />
          </div>
        </div>
      </section>
      <ContactSection />
    </PageLayout>
  </>
);

export default About;
