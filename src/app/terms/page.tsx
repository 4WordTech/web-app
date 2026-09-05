import type { Metadata } from "next";
import { PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of use",
  description: `Terms for using the ${site.name} website and engaging our IT services.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        body="Draft only — not binding terms. Have a lawyer review before public launch."
        badge={<PlaceholderBadge />}
      />
      <section className="mx-auto max-w-3xl px-5 pb-24 md:px-8">
        <Reveal>
          <aside className="mb-8 border border-accent/25 bg-accent/5 px-4 py-3 font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-ink/80">
            This page is scaffolding for development. Do not treat it as
            enforceable terms of use until counsel replaces this copy.
          </aside>
          <div className="space-y-5 font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-ink/85 md:leading-8">
            <p>
              This website is provided by {site.name} for informational purposes.
              Engagements are governed by a separate statement of work.
            </p>
            <p>
              Content, branding, and case studies (including placeholders) remain
              the property of {site.name} or their respective owners.
            </p>
            <p>
              Questions:{" "}
              <a href={`mailto:${site.email}`} className="text-accent hover:underline">
                {site.email}
              </a>
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
