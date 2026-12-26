import type { Metadata } from "next";
import { PostTile } from "@/components/PostTile";
import { CloseBand, PageOpener } from "@/components/ui";
import { posts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description: "Practical notes on briefing a studio, first weeks, AI that pays for itself, architecture and owning your code.",
  path: "/blog",
});

export default function BlogPage() {
  const [first, ...rest] = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageOpener title="Notes from the build." lead="What we’ve learned about buying, building and looking after software." />
      <section className="wrap section grid gap-(--gap) lg:grid-cols-2">
        <PostTile post={first} wide className="lg:col-span-2" />
        {rest.map((p) => (
          <PostTile key={p.slug} post={p} />
        ))}
      </section>
      <CloseBand />
    </>
  );
}
