import type { Metadata } from "next";
import { PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `How ${site.name} collects and uses contact information on this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        body="Placeholder copy. Have a lawyer review before launch."
        badge={<PlaceholderBadge />}
      />
      <section className="mx-auto max-w-3xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="space-y-5 leading-relaxed text-ink/85">
            <p>
              {site.name} (“we”) collects only what we need to reply to you: name,
              email, company, and message when you use the contact form.
            </p>
            <p>
              We do not sell personal data. Analytics, if added later, should be
              documented here (e.g. Plausible / GA).
            </p>
            <p>
              Contact:{" "}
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
