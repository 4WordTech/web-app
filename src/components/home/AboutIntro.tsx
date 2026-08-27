"use client";

import { Arrow, Button, Reveal } from "@/components/ui";
import { about } from "@/lib/content";

export function AboutIntro() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <div className="grid items-end gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            About
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            {about.mission}
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-5">
          <p className="leading-relaxed text-muted">{about.story[0]}</p>
          <Button href="/about" variant="secondary" className="mt-8">
            Our story <Arrow />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
