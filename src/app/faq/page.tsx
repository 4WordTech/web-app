import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { faqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about 4wordtech’s IT services: who we work with, engagements, existing codebases, and where we’re based.",
  path: "/faq",
});

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <PageHero
        eyebrow="FAQ"
        title="Straight answers."
        badge={<PlaceholderBadge />}
      />

      <section className="mx-auto max-w-[1100px] px-5 pb-20 md:px-8">
        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {faqs.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <details className="group py-7 md:py-8">
                <summary className="cursor-pointer list-none font-display text-xl font-light tracking-[-0.04em] outline-none marker:content-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 md:text-2xl">
                  <span className="flex items-start justify-between gap-4">
                    {item.q}
                    <span aria-hidden className="mt-1 text-accent transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-5 max-w-2xl font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted md:leading-8">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBanner title="Still wondering?" />
    </>
  );
}
