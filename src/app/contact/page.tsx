import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with 4wordtech for IT services — websites, apps, cloud, AI, and support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what IT work you need."
        body="A short note is enough. If it’s a fit, we’ll book a call. If it isn’t, we’ll say so."
      />

      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-24 md:grid-cols-12 md:px-8">
        <Reveal className="md:col-span-5">
          <dl className="space-y-5 text-sm">
            <Row label="Email" value={site.email} href={`mailto:${site.email}`} />
            <Row label="Phone" value={site.phone} badge />
            <Row label="WhatsApp" value="Message us" badge />
            <Row label="Calendar" value="Book a slot" badge />
            <Row label="Studio" value={site.location} badge />
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7">
          <div className="rounded-[28px] border border-line bg-surface p-6 md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <h2 className="font-display text-2xl font-semibold">Write to us</h2>
              <PlaceholderBadge />
            </div>
            <ContactForm />
          </div>

          <div className="mt-6 rounded-[28px] border border-dashed border-line bg-white p-6 md:p-8">
            <div className="mb-3 flex items-center gap-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Calendar embed
              </p>
              <PlaceholderBadge />
            </div>
            <p className="text-sm text-muted">
              Drop a Calendly / SavvyCal iframe here later. Booking link stays a
              placeholder until you replace the URL in content.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
              Open booking link →
              <PlaceholderBadge />
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Row({
  label,
  value,
  href,
  badge,
}: {
  label: string;
  value: string;
  href?: string;
  badge?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
      <dt className="text-muted">{label}</dt>
      <dd className="flex items-center gap-2 text-right">
        {href ? (
          <a
            href={href}
            className="hover:text-accent"
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            {value}
          </a>
        ) : (
          <span>{value}</span>
        )}
        {badge ? <PlaceholderBadge /> : null}
      </dd>
    </div>
  );
}
