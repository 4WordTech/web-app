import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { Button, PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { careers, site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Open roles at 4wordtech — join a small IT studio building client products with high ownership and low politics.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Help us deliver IT services to clients."
        body="Roles below are placeholders. Update titles, or leave the page as a speculative applications inbox."
        badge={<PlaceholderBadge />}
      />

      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {careers.map((role, i) => (
            <Reveal key={role.title} delay={i * 0.06}>
              <div className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
                <div>
                  <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light tracking-[-0.04em]">
                    {role.title}
                  </h2>
                  <p className="mt-2 font-sans text-sm font-light tracking-[-0.01em] text-muted">
                    {role.type}
                  </p>
                  <p className="mt-4 max-w-xl font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-ink/80">
                    {role.blurb}
                  </p>
                </div>
                <Button
                  href={`mailto:${site.email}?subject=${encodeURIComponent(role.title)}`}
                  variant="secondary"
                  className="self-start shrink-0"
                >
                  Apply
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="No role that fits?"
        body={`Send a note to ${site.email} anyway. We hire people, not job titles.`}
      />
    </>
  );
}
