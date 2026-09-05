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
        body="Draft only — not a final legal policy. Have a lawyer review before public launch."
        badge={<PlaceholderBadge />}
      />
      <section className="mx-auto max-w-3xl px-5 pb-24 md:px-8">
        <Reveal>
          <aside className="mb-8 border border-accent/25 bg-accent/5 px-4 py-3 font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-ink/80">
            This page is scaffolding for development. Do not treat it as
            enforceable privacy terms until counsel replaces this copy.
          </aside>
          <div className="space-y-5 font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-ink/85 md:leading-8">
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
