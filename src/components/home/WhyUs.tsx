"use client";

import { Reveal, SectionHeader } from "@/components/ui";
import { whyUs } from "@/lib/content";

export function WhyUs() {
  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeader
            eyebrow="Why 4wordtech"
            title="A startup IT studio — not a bloated agency."
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-line bg-white p-8 md:p-9">
                <p className="text-xs font-medium text-accent">0{i + 1}</p>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
