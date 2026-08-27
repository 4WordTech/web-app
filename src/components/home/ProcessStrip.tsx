"use client";

import { Arrow, Button, Reveal, SectionHeader } from "@/components/ui";
import { processSteps } from "@/lib/content";

export function ProcessStrip() {
  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeader
            eyebrow="How we work"
            title="Discovery → Build → Launch → Support"
            body="A simple loop. No mystery phase named after a Greek letter."
            action={
              <Button href="/process" variant="secondary">
                Full process <Arrow />
              </Button>
            }
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.key} delay={i * 0.08}>
              <div className="relative h-full rounded-3xl border border-line bg-white p-7">
                <p className="text-xs font-medium text-accent">0{i + 1}</p>
                <h3 className="mt-5 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.short}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
