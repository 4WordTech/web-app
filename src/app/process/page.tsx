import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { communicationStyle, processSteps } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Process",
  description:
    "How 4wordtech delivers IT work: discovery, scoped build, launch, and ongoing support — with weekly demos.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="A calm path from idea to live product."
        body="Timelines below are placeholders. Tune them once you know your real delivery cadence."
      />

      <section className="mx-auto max-w-[1400px] px-5 pb-16 md:px-8">
        <ol className="border-t border-ink/15">
          {processSteps.map((step, i) => (
            <Reveal key={step.key} delay={i * 0.06}>
              <li className="grid gap-6 border-b border-ink/15 py-12 md:grid-cols-12 md:gap-10 md:py-16">
                <div className="md:col-span-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-light leading-[1.05] tracking-[-0.045em]">
                    {step.title}
                  </h2>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="font-sans text-sm font-light tracking-[-0.01em] text-muted">
                      {step.duration}
                    </span>
                    <PlaceholderBadge />
                  </div>
                </div>
                <p className="font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted md:col-span-8 md:text-lg md:leading-8">
                  {step.detail}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-t border-ink/15 bg-white">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Communication
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(1.85rem,4vw,3.25rem)] font-light leading-[1.08] tracking-[-0.04em]">
              How we talk while we build.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-0 border-t border-ink/15 md:grid-cols-3">
            {communicationStyle.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <article
                  className={`h-full border-b border-ink/15 py-10 md:border-b-0 md:px-8 md:py-12 ${
                    i > 0 ? "md:border-l" : "md:pl-0"
                  }`}
                >
                  <h3 className="font-display text-2xl font-light tracking-[-0.04em]">
                    {c.title}
                  </h3>
                  <p className="mt-4 font-sans text-base font-light leading-7 tracking-[-0.01em] text-muted">
                    {c.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Want this process on your IT project?" />
    </>
  );
}
