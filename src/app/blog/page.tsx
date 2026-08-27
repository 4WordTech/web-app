import type { Metadata } from "next";
import Link from "next/link";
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

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-8">
        <div className="divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-4 px-6 py-8 md:grid-cols-12 md:items-center md:px-8"
              >
                <p className="text-xs text-muted md:col-span-2">
                  {formatDate(post.date)}
                </p>
                <div className="md:col-span-8">
                  <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                    {post.tag}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-muted">{post.excerpt}</p>
                </div>
                <span className="text-accent md:col-span-2 md:justify-self-end">
                  <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
