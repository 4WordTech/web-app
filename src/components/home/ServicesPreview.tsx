"use client";

import Link from "next/link";
import { Arrow, Button, Reveal, SectionHeader } from "@/components/ui";
import { services } from "@/lib/content";

export function ServicesPreview() {
  const featured = services[0];
  const rest = services.slice(1);

  return (
    <section id="services" className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <SectionHeader
          eyebrow="What we do"
          title={
            <>
              Services built to{" "}
              <span className="text-accent">launch and grow.</span>
            </>
          }
          body="Seven IT services we offer clients — from first build to ongoing support."
          action={
            <Button href="/services" variant="secondary">
              View all services <Arrow />
            </Button>
          }
        />
      </Reveal>

      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Link
            href={`/services#${featured.slug}`}
            className="group flex h-full min-h-[320px] flex-col justify-between rounded-3xl bg-navy p-8 text-white transition-transform duration-300 hover:-translate-y-0.5 md:p-10"
          >
            <div>
              <span className="text-xs font-medium text-blue-300">{featured.eyebrow}</span>
              <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-navy-muted md:text-base">
                {featured.benefit}
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm text-blue-300">
              Explore <Arrow />
            </span>
          </Link>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {rest.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.05}>
              <Link
                href={`/services#${s.slug}`}
                className="group flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-white md:p-7"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-xs text-muted">{s.eyebrow}</span>
                    <span className="text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Arrow />
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.benefit}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
