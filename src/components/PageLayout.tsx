import { ReactNode } from 'react';
import type { ResponsiveImage } from '@/lib/images';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface PageLayoutProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Optional photo behind the page heading (desktop and phone). */
  image?: ResponsiveImage;
  children: ReactNode;
}

const PageLayout = ({ eyebrow, title, intro, image, children }: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <section
          className={`relative isolate overflow-hidden bg-primary text-primary-foreground ${image ? 'pb-14 md:pb-20' : 'pb-8 md:pb-10'}`}
          style={{ paddingTop: image ? 'clamp(8.5rem, 15vw, 13rem)' : 'clamp(7rem, 12vw, 10rem)' }}
        >
          {image && (
            <>
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="100vw"
                width={image.width}
                height={image.height}
                alt=""
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,hsl(156_24%_11%/0.94)_0%,hsl(156_24%_11%/0.82)_45%,hsl(156_24%_11%/0.35)_100%)]"
                aria-hidden="true"
              />
            </>
          )}
          <div className="container-wide">
            <div className="max-w-3xl">
            {eyebrow && (
              <span className="font-body text-sm text-primary-foreground/70 mb-4 block">
                {eyebrow}
              </span>
            )}
            <h1 className="font-heading heading-section mb-4">
              {title}
            </h1>
            {intro && (
              <p className="font-body body-lead text-primary-foreground/80">
                {intro}
              </p>
            )}
            </div>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default PageLayout;