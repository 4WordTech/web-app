import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { faqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description: "Common questions about 4wordtech’s IT services.",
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

      <section className="mx-auto max-w-[900px] px-5 pb-20 md:px-8">
        <div className="divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white">
          {faqs.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <details className="group px-6 py-6 md:px-8">
                <summary className="cursor-pointer list-none font-display text-xl font-semibold tracking-tight marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    {item.q}
                    <span className="text-accent transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBanner title="Still wondering?" />
    </>
  );
}
