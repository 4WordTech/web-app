import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { Arrow, PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { posts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description: "Notes on IT services, delivery, and shipping software for clients.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes on IT services — before the sales call."
        body="Placeholder posts for SEO and authority. Replace with real articles when you have them."
        badge={<PlaceholderBadge />}
      />

      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-4 py-8 md:grid-cols-12 md:items-center md:py-10"
              >
                <p className="font-sans text-xs font-light tracking-[-0.01em] text-muted md:col-span-2">
                  {formatDate(post.date)}
                </p>
                <div className="md:col-span-8">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {post.tag}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light tracking-[-0.04em] transition-colors group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-3 max-w-2xl font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-muted md:text-base">
                    {post.excerpt}
                  </p>
                </div>
                <span className="text-ink md:col-span-2 md:justify-self-end">
                  <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBanner title="Want this thinking on your IT project?" />
    </>
  );
}
