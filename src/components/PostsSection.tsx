import { posts } from '@/lib/posts';
import { reviewProfileUrl } from '@/lib/reviews';

/** Latest Google Business Profile posts, in Josh's words. Hidden if there are none. */
const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const PostsSection = () => {
  const latest = posts.slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section id="latest" className="section-padding bg-[hsl(60_29%_95%)] border-t border-border">
      <div className="container-wide">
        <div className="mb-10 lg:mb-14">
          <p className="kicker font-body mb-6">Latest</p>
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <h2 className="lg:col-span-7 font-heading heading-section text-foreground">
              What we&rsquo;ve been up to
            </h2>
            <p className="lg:col-span-5 font-body text-muted-foreground leading-relaxed">
              Short updates from the jobs we&rsquo;re on, as posted on our Google profile.
            </p>
          </div>
        </div>

        <ul className={`grid gap-6 ${latest.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {latest.map((post, i) => (
            <li key={i} className={`flex flex-col overflow-hidden rounded-xl border border-border/70 bg-card ${post.image ? '' : 'border-t-4 border-t-primary'}`}>
              {post.image && (
                <img
                  src={post.image}
                  alt={post.imageAlt ?? ''}
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="block w-full aspect-[4/3] object-cover"
                />
              )}
              <div className="flex flex-1 flex-col p-6 lg:p-7">
              {post.date && (
                <time dateTime={post.date} className="font-body text-xs uppercase tracking-[0.08em] text-muted-foreground mb-3">
                  {formatDate(post.date)}
                </time>
              )}
              <p className="font-body text-foreground leading-relaxed flex-1">{post.body}</p>
              <p className="mt-4 font-body text-sm text-muted-foreground">Josh</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <a
            href={reviewProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-move font-body text-primary underline underline-offset-4"
          >
            See more on our Google profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default PostsSection;
