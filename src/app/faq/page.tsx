import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { CloseBand, PageOpener, Words } from "@/components/ui";
import { faqGroups, faqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about working with 4wordtech: existing codebases, payments, code ownership, support after launch, and where we’re based.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageOpener title="Straight answers." lead="Working together, the build, money and ownership." />
      <div className="wrap section grid gap-16">
        {faqGroups.map((g) => (
          <section key={g.title} className="grid gap-6 lg:grid-cols-12">
            <h2 data-rv className="t-2 lg:col-span-4 lg:pt-4">
              <Words>{g.title}</Words>
            </h2>
            <div className="lg:col-span-8">
              {g.items.map((f) => (
                <details key={f.q} data-rv className="f group border-t last:border-b">
                  <summary className="t-3 flex list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg viewBox="0 0 20 20" className="mt-1.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                      <path d="M2 10h16" />
                      <path d="M10 2v16" className="origin-center transition-transform duration-300 group-open:scale-y-0" />
                    </svg>
                  </summary>
                  <p className="max-w-[62ch] pb-7 text-mute">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CloseBand title="Got a different question?" body="Send it with a few lines about your project, and we’ll answer both." />
    </>
  );
}
