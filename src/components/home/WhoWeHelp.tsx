"use client";

import { Reveal, SectionHeader } from "@/components/ui";
import { clientTypes } from "@/lib/content";

export function WhoWeHelp() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeader
            eyebrow="Who we help"
            title="Clients who need IT work done — not another vendor to manage."
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {clientTypes.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-line bg-white p-8">
                <p className="text-xs font-medium text-accent">0{i + 1}</p>
                <div className="mt-8">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{t.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
