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

      <section className="mx-auto grid max-w-[1400px] gap-14 px-5 pb-24 md:grid-cols-12 md:gap-16 md:px-8">
        <Reveal className="md:col-span-5">
          <dl className="space-y-0">
            <Row label="Email" value={site.email} href={`mailto:${site.email}`} />
            {site.phone ? (
              <Row
                label="Phone"
                value={site.phone}
                href={`tel:${site.phone.replace(/\s/g, "")}`}
              />
            ) : (
              <Row label="Phone" value="Coming soon" badge />
            )}
            {site.whatsapp ? (
              <Row label="WhatsApp" value="Message us" href={site.whatsapp} />
            ) : (
              <Row label="WhatsApp" value="Coming soon" badge />
            )}
            {site.calendarUrl ? (
              <Row label="Calendar" value="Book a slot" href={site.calendarUrl} />
            ) : (
              <Row label="Calendar" value="Coming soon" badge />
            )}
            <Row label="Studio" value={site.location} badge />
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7">
          <div className="border-t border-ink/15 pt-8 md:border-t-0 md:border-l md:pl-12 md:pt-0">
            <div className="mb-8 flex items-center gap-3">
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-light tracking-[-0.04em]">
                Write to us
              </h2>
              <PlaceholderBadge />
            </div>
            <ContactForm />
          </div>

          <div className="mt-12 border-t border-dashed border-ink/20 pt-8 md:ml-12">
            <div className="mb-3 flex items-center gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Calendar embed
              </p>
              <PlaceholderBadge />
            </div>
            {site.calendarUrl ? (
              <p className="font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-muted">
                Prefer to book directly?{" "}
                <a
                  href={site.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Open booking link →
                </a>
              </p>
            ) : (
              <p className="font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-muted">
                Booking link will appear here once{" "}
                <code className="text-ink/70">site.calendarUrl</code> is set in
                content.
              </p>
            )}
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
    <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-5">
      <dt className="font-sans text-sm font-light tracking-[-0.01em] text-muted">
        {label}
      </dt>
      <dd className="flex items-center gap-2 text-right font-sans text-sm font-light tracking-[-0.01em]">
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
