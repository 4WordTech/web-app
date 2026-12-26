import Link from "next/link";
import { Art } from "@/components/ui";
import { postObjects, type posts } from "@/lib/content";
import { cx, formatDate } from "@/lib/utils";

export function PostTile({ post, wide, className, as: Heading = "h2" }: { post: (typeof posts)[number]; wide?: boolean; className?: string; as?: "h2" | "h3" }) {
  const art = postObjects[post.slug] ?? { object: "stage4", tone: "sand" };
  return (
    <Link href={`/blog/${post.slug}`} data-rv className={cx("f group grid bg-white shadow-[inset_0_0_0_1px_var(--line)]", wide ? "lg:grid-cols-2" : "grid-rows-[auto_1fr]", className)}>
      <div className={cx("p-8", `tone-${art.tone}`, wide ? "h-[280px] lg:h-[440px] lg:p-12" : "h-[260px]")}>
        <Art name={art.object} />
      </div>
      <div className="flex flex-col justify-between gap-8 p-6 lg:p-8">
        <p className="label text-mute">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, {readingTime(post.body)} min read
        </p>
        <div>
          <Heading className={wide ? "t-2" : "t-3"}>{post.title}</Heading>
          <p className="mt-3 max-w-[52ch] text-mute">{post.excerpt}</p>
        </div>
      </div>
    </Link>
  );
}

export function readingTime(body: string[]) {
  return Math.max(1, Math.round(body.join(" ").split(/\s+/).length / 220));
}
