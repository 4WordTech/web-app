"use client";

import Link from "next/link";
import { Arrow, Button, PlaceholderBadge, Reveal, SectionHeader } from "@/components/ui";
import { projects } from "@/lib/content";

export function WorkPreview() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <SectionHeader
          eyebrow="Example work"
          title={
            <>
              The kind of IT work{" "}
              <span className="text-accent">we take on.</span>
            </>
          }
          body="Sample client engagements — not live case studies. Swap them when you have real projects."
          action={
            <Button href="/work" variant="secondary">
              All examples <Arrow />
            </Button>
          }
        />
      </Reveal>

      <div className="grid gap-5">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link
              href={`/work/${p.slug}`}
              className="group grid overflow-hidden rounded-[28px] border border-line bg-white transition-shadow duration-300 hover:shadow-[0_20px_50px_-24px_rgba(11,18,32,0.25)] md:grid-cols-12"
            >
              <div
                className="relative min-h-[220px] md:col-span-5 md:min-h-[300px]"
                style={{
                  background: `linear-gradient(145deg, ${p.color}, #0B1220 70%)`,
                }}
              >
                <div className="absolute bottom-6 left-6">
                  <PlaceholderBadge className="border-white/25 bg-white/15 text-white" />
                </div>
                <p className="absolute right-6 top-6 font-display text-6xl font-semibold text-white/20 transition-colors group-hover:text-white/35">
                  0{i + 1}
                </p>
              </div>
              <div className="flex flex-col justify-between p-8 md:col-span-7 md:p-12">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                    {p.category} · {p.year}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    {p.name}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                    {p.problem}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between gap-4">
                  <p className="text-sm text-ink/80">{p.outcome}</p>
                  <span className="shrink-0 text-accent">
                    <Arrow />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
