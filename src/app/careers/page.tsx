import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { Button, PageHero, PlaceholderBadge } from "@/components/ui";
import { careers, site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description: "Join 4wordtech — a startup providing IT services to clients.",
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
        <div className="divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white">
          {careers.map((role) => (
            <div
              key={role.title}
              className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h2 className="font-display text-2xl font-semibold">{role.title}</h2>
                <p className="mt-1 text-sm text-muted">{role.type}</p>
                <p className="mt-3 max-w-xl text-sm text-ink/80">{role.blurb}</p>
              </div>
              <Button
                href={`mailto:${site.email}?subject=${encodeURIComponent(role.title)}`}
              >
                Apply
              </Button>
            </div>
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
