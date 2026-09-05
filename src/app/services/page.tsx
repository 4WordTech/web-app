import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { ContentBlock } from "@/components/ContentBlock";
import { Button, PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "IT services for clients: product development, backend, AI, design, data, integrations, and support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="IT services for clients — and the outcome you walk away with."
        body="Each offering is framed as problem → solution → benefits. Tune the copy as you take on real client work."
      />

      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
        <div className="border-t border-ink/15">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.04}>
              <article
                id={s.slug}
                className="scroll-mt-28 grid border-b border-ink/15 py-14 md:grid-cols-12 md:gap-10 md:py-16"
              >
                <div className="md:col-span-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {s.eyebrow}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-light leading-[1.08] tracking-[-0.04em]">
                    {s.title}
                  </h2>
                  <p className="mt-4 font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted">
                    {s.summary}
                  </p>
                  <ul className="mt-8 space-y-2.5">
                    {s.offerings.map((o) => (
                      <li
                        key={o}
                        className="font-sans text-sm font-light tracking-[-0.01em] text-ink/80"
                      >
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 grid gap-10 md:col-span-8 md:mt-0 md:grid-cols-2 md:gap-x-10 md:gap-y-12">
                  <ContentBlock label="Problem" body={s.problem} />
                  <ContentBlock label="Our solution" body={s.solution} />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                      Key benefits
                    </p>
                    <ul className="mt-4 space-y-2.5 font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-ink/85">
                      {s.benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                      Expected outcomes
                    </p>
                    <ul className="mt-4 space-y-2.5 font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-ink/85">
                      {s.outcomes.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6 md:col-span-12">
                  <PlaceholderBadge />
                  <Button href="/contact" variant="secondary">
                    Get started
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Not sure which service you need?"
        body="Tell us the problem. We’ll recommend the smallest thing that actually moves the needle."
      />
    </>
  );
}
