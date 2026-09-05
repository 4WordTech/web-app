import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/CtaBanner";
import { HeroGlow } from "@/components/HeroGlow";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderBadge, Reveal } from "@/components/ui";
import { posts, site } from "@/lib/content";
import { absoluteUrl, pageMetadata, SITE_URL } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: site.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.svg"),
      },
    },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    image: absoluteUrl("/opengraph-image"),
    articleSection: post.tag,
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <article className="relative overflow-hidden pt-28 md:pt-36">
        <HeroGlow />
        <div className="relative mx-auto max-w-3xl px-5 pb-16 md:px-8">
          <Reveal>
            <Link
              href="/blog"
              className="font-sans text-sm font-light tracking-[-0.01em] text-muted hover:text-ink"
            >
              ← Insights
            </Link>
            <div className="mt-8 flex items-center gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                {post.tag} · {formatDate(post.date)}
              </p>
              <PlaceholderBadge />
            </div>
            <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-light leading-[1.05] tracking-[-0.045em]">
              {post.title}
            </h1>
            <p className="mt-6 font-sans text-lg font-light leading-relaxed tracking-[-0.01em] text-muted md:leading-8">
              {post.excerpt}
            </p>
          </Reveal>

          <div className="mt-12 space-y-5 font-sans text-[1.05rem] font-light leading-relaxed tracking-[-0.01em] text-ink/90">
            {post.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      <CtaBanner title="Want this thinking on your IT project?" />
    </>
  );
}
