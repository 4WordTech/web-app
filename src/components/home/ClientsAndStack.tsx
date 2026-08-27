"use client";

import { industries, techStack } from "@/lib/content";

export function ClientsAndStack() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
      <div className="mb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
          Industries we can serve
        </p>
      </div>
      <div className="flex flex-wrap gap-x-10 gap-y-4">
        {industries.map((c) => (
          <span
            key={c}
            className="font-display text-xl font-semibold tracking-tight text-ink/30 md:text-2xl"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="mt-16">
        <div className="mb-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            Tools we build with
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {techStack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
