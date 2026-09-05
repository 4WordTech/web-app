import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBlock } from "@/components/ContentBlock";
import { CtaBanner } from "@/components/CtaBanner";
import { HeroGlow } from "@/components/HeroGlow";
import { Button, PlaceholderBadge, Reveal } from "@/components/ui";
import { projects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: project.name,
    description: project.problem,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="relative overflow-hidden pt-28 md:pt-36">
        <HeroGlow />
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.045em]">
              {project.name}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PlaceholderBadge />
              <span className="font-sans text-sm font-light tracking-[-0.01em] text-muted">
                Example engagement — replace with a real client project
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              className="relative mt-12 min-h-[280px] overflow-hidden md:min-h-[420px]"
              style={{
                background: `linear-gradient(145deg, ${project.color}, #030C1A 65%)`,
              }}
            >
              <p className="absolute bottom-8 left-8 font-sans text-sm font-light text-white/70">
                Example visual slot — add a real screenshot later
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-0 border-y border-ink/15 sm:grid-cols-3">
            {project.metrics.map((m, i) => (
              <div
                key={m.label}
                className={`py-8 sm:px-8 ${i > 0 ? "border-t border-ink/15 sm:border-t-0 sm:border-l" : "sm:pl-0"}`}
              >
                <p className="font-display text-[clamp(2rem,4vw,3rem)] font-light tracking-[-0.045em]">
                  {m.value}
                </p>
                <p className="mt-2 font-sans text-sm font-light tracking-[-0.01em] text-muted">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
            <ContentBlock label="Problem" body={project.problem} muted />
            <ContentBlock label="Solution" body={project.solution} muted />
            <ContentBlock label="Outcome" body={project.outcome} muted />
          </div>

          <p className="mt-14 font-sans text-sm font-light tracking-[-0.01em] text-muted">
            {project.tech.join(" · ")}
          </p>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 py-8">
            <Button href="/work" variant="secondary">
              All work
            </Button>
            <Link
              href={`/work/${next.slug}`}
              className="font-sans text-sm font-light tracking-[-0.01em] text-muted hover:text-ink"
            >
              Next: {next.name} →
            </Link>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
