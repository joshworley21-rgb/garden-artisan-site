import { MessageCircle } from 'lucide-react';

/**
 * Floating "WhatsApp" button on every page. Opens a chat with Josh with a
 * short message already typed. Clicks are counted by the delegated listener
 * in src/lib/analytics.ts.
 *
 * Uses the site's own colours and a generic chat icon rather than the
 * WhatsApp logo, so it sits with the rest of the design.
 */
const NUMBER = '447950636954';
const MESSAGE = "Hi Josh, I found you on your website. I'd like a quote for some garden work.";

const WhatsAppButton = () => (
  <a
    href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Message JW Garden Services on WhatsApp"
    className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-body text-sm font-medium text-primary-foreground shadow-elevated ring-1 ring-white/25 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transform-none"
  >
    <MessageCircle className="h-5 w-5" aria-hidden="true" />
    WhatsApp
  </a>
);

export default WhatsAppButton;
