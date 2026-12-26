import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectTile, Screens } from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { CloseBand, delay, Words } from "@/components/ui";
import { projects, services } from "@/lib/content";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { cx } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.name}, ${p.kind.toLowerCase()} concept`, description: `${p.line} ${p.problem}`.slice(0, 158), path: `/work/${p.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const total = p.plan.reduce((n, x) => n + x.weeks, 0);
  const related = services.filter((s) => s.project === p.slug);

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }])} />
      <section className="wrap grid gap-6 pt-[calc(var(--header)+clamp(40px,5vw,72px))] pb-10 lg:grid-cols-12 lg:items-end">
        <h1 className="t-mega lg:col-span-7">
          <Words>{p.name}</Words>
        </h1>
        <div style={delay(0, 200)} className="f lg:col-span-5">
          <p className="t-lead">{p.line}</p>
          <p className="mt-1 text-mute">{p.kind}. Concept project with sample data.</p>
        </div>
      </section>
      <div className="wrap">
        <Screens project={p} wide priority />
      </div>

      <section className="wrap section grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div data-rv className="f lg:col-span-7">
          <h2 className="text-mute">The problem</h2>
          <p className="t-2 mt-3">{p.problem}</p>
        </div>
        <div data-rv className="stagger lg:col-span-4 lg:col-start-9">
          <h2 className="t-4">What we’d build</h2>
          <p className="mt-2 text-mute">{p.solution}</p>
          <h2 className="t-4 mt-8">What changes</h2>
          <p className="mt-2 text-mute">{p.outcome}</p>
        </div>
      </section>

      <section className="tone-sand section">
        <div className="wrap grid gap-(--gap)">
          <ul className="grid gap-(--gap) lg:grid-cols-3">
            {p.features.map((f) => (
              <li key={f.title} data-rv className="f flex min-h-[200px] flex-col justify-between gap-8 bg-white p-6 lg:p-8">
                <h2 className="t-3">{f.title}</h2>
                <p className="text-mute">{f.body}</p>
              </li>
            ))}
          </ul>
          <div className="grid gap-(--gap) lg:grid-cols-3">
            <div data-rv className="f bg-white p-6 lg:col-span-2 lg:p-8">
              <h2 className="t-3">A {total}-week plan</h2>
              <ol className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-1.5">
                {p.plan.map((x, i, all) => (
                  <li key={x.label} style={{ flexGrow: x.weeks, flexBasis: 0 }} className="min-w-0 sm:min-w-[84px]">
                    <span aria-hidden className="flex gap-1 max-sm:hidden">
                      {Array.from({ length: x.weeks }, (_, k) => (
                        <span key={k} style={delay(undefined, 300 + (all.slice(0, i).reduce((n, y) => n + y.weeks, 0) + k) * 80)} className={cx("pop h-16 flex-1 origin-bottom-left", ["bg-amber", "bg-iris", "bg-iris", "bg-sage"][i])} />
                      ))}
                    </span>
                    <span className="mt-3 block leading-snug">{x.label}</span>
                    <span className="label text-mute">
                      {x.weeks} {x.weeks === 1 ? "week" : "weeks"}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div data-rv className="f bg-white p-6 lg:p-8">
              <h2 className="t-3">Built with</h2>
              <p className="mt-3 text-mute">{p.tech.join(", ")}</p>
              <h2 className="t-3 mt-8">Services involved</h2>
              <ul className="mt-3 grid gap-1">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="link">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 data-rv className="t-2 mb-8">
          <Words>Next project</Words>
        </h2>
        <ProjectTile project={next} wide />
      </section>
      <CloseBand />
    </>
  );
}
