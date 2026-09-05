import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { Arrow, PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { projects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Example IT projects 4wordtech can take on for clients.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Example projects — the IT work we take on."
        body="These are sample client engagements, not live case studies. Each follows problem → solution → outcome. Replace them when you have real work."
        badge={<PlaceholderBadge />}
      />

      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
        <div className="border-t border-ink/15">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="group grid border-b border-ink/15 py-10 transition-colors md:grid-cols-12 md:gap-10 md:py-14"
              >
                <div
                  className="relative min-h-[220px] overflow-hidden md:col-span-5 md:min-h-[300px]"
                  style={{
                    background: `linear-gradient(145deg, ${p.color}, #030C1A 72%)`,
                  }}
                >
                  <p className="absolute left-6 top-6 font-display text-6xl font-light tracking-[-0.045em] text-white/20 md:text-7xl">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="absolute bottom-6 left-6">
                    <PlaceholderBadge className="border-white/25 bg-white/15 text-white" />
                    <p className="mt-3 font-sans text-xs font-light text-white/60">
                      Screenshot slot
                    </p>
                  </div>
                </div>
                <div className="mt-8 flex flex-col justify-between md:col-span-7 md:mt-0">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                      {p.category} · {p.year}
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-light leading-[1.05] tracking-[-0.045em] transition-colors group-hover:text-accent">
                      {p.name}
                    </h2>
                    <p className="mt-5 max-w-xl font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted md:text-lg md:leading-8">
                      {p.problem}
                    </p>
                  </div>
                  <div className="mt-10">
                    <p className="font-sans text-sm font-light tracking-[-0.01em] text-muted">
                      {p.tech.join(" · ")}
                    </p>
                    <p className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium tracking-tight text-ink">
                      View example <Arrow />
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner title="Have an IT project in mind?" />
    </>
  );
}
