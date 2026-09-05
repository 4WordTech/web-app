import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { about } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Meet 4wordtech — a remote-first IT studio that builds websites, apps, and infrastructure for clients who need to ship.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A startup that provides IT services."
      />

      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
        <div className="grid gap-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                The story
              </p>
              <PlaceholderBadge />
            </div>
            <div className="space-y-5 font-sans text-lg font-light leading-relaxed tracking-[-0.01em] text-ink/90">
              {about.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <div className="border-t border-ink/15 pt-8 md:border-t-0 md:border-l md:pl-10 md:pt-0">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Mission
              </p>
              <p className="mt-4 font-display text-2xl font-light leading-snug tracking-[-0.04em] md:text-[1.75rem]">
                {about.mission}
              </p>
              <p className="mt-10 text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Vision
              </p>
              <p className="mt-4 font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted">
                {about.vision}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-0 border-t border-ink/15 md:grid-cols-3">
          {about.mindset.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <article
                className={`h-full border-b border-ink/15 py-10 md:border-b-0 md:px-8 md:py-12 ${
                  i > 0 ? "md:border-l" : "md:pl-0"
                }`}
              >
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-6 font-display text-2xl font-light tracking-[-0.04em] md:text-[1.85rem]">
                  {m.title}
                </h2>
                <p className="mt-4 font-sans text-base font-light leading-7 tracking-[-0.01em] text-muted">
                  {m.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 border-t border-ink/15 pt-12">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Skills & experience
          </p>
          <ul className="mt-8 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {about.skills.map((s) => (
              <li
                key={s}
                className="border-b border-ink/10 py-3.5 font-sans text-base font-light tracking-[-0.01em] text-ink/85"
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBanner title="Want us on your next IT project?" />
    </>
  );
}
