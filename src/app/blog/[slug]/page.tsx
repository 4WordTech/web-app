import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PostTile, readingTime } from "@/components/PostTile";
import { Art, CloseBand, delay, Words } from "@/components/ui";
import { postObjects, posts, site } from "@/lib/content";
import { absoluteUrl, pageMetadata, SITE_URL } from "@/lib/seo";
import { breadcrumbs } from "@/lib/schema";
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
    image: absoluteUrl("/opengraph-image.png"),
    articleSection: post.tag,
    inLanguage: "en",
  };

  const art = postObjects[post.slug] ?? { object: "stage4", tone: "sand" };
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbs([{ name: "Insights", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
      <article>
        <header className="border-b pt-(--header)">
          <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <Link href="/blog" className="fade link text-mute">
                All insights
              </Link>
              <h1 className="t-1 mt-8 max-w-[20ch]">
                <Words>{post.title}</Words>
              </h1>
              <p style={delay(0, 450)} className="f label mt-6 text-mute">
                <time dateTime={post.date}>{formatDate(post.date)}</time>, {readingTime(post.body)} min read
              </p>
            </div>
            <div style={delay(0, 200)} className="f h-[260px] lg:col-span-5 lg:h-[340px]">
              <Art name={art.object} />
            </div>
          </div>
        </header>
        <div className="wrap section grid gap-10 lg:grid-cols-12">
          <p data-rv className="f t-3 lg:col-span-4 lg:pr-6">{post.excerpt}</p>
          <div data-rv className="f prose max-w-[66ch] text-[1.1rem] leading-[1.75] lg:col-span-7 lg:col-start-6">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      <section className="tone-sand section" aria-labelledby="more">
        <div className="wrap">
          <h2 data-rv id="more" className="t-2 mb-8">
            <Words>Keep reading</Words>
          </h2>
          <div className="grid gap-(--gap) lg:grid-cols-2">
            {more.map((p) => (
              <PostTile key={p.slug} post={p} as="h3" />
            ))}
          </div>
        </div>
      </section>
      <CloseBand title="Want this thinking on your project?" />
    </>
  );
}
