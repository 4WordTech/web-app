"use client";

import { Reveal } from "@/components/ui";
import { stats } from "@/lib/content";

export function StatsBar() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
      <div className="mb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
          How we work
        </p>
      </div>
      <div className="grid grid-cols-2 gap-6 rounded-3xl border border-line bg-surface p-8 md:grid-cols-4 md:gap-10 md:p-10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <p className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {s.value}
            </p>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
