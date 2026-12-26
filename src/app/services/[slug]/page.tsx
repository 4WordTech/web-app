import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectTile } from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, Art, ButtonLink, CloseBand, delay, List, PageOpener, Words } from "@/components/ui";
import { projects, services } from "@/lib/content";
import { breadcrumbs, provider } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.summary, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const index = services.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = services[index];
  const next = services[(index + 1) % services.length];
  const project = projects.find((p) => p.slug === s.project)!;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Services", path: "/services" },
            { name: s.title, path: `/services/${s.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            description: s.summary,
            url: absoluteUrl(`/services/${s.slug}`),
            provider,
          },
        ]}
      />
      <PageOpener title={s.title} lead={s.summary} art={s.object}>
        <ButtonLink href="/contact" arrow>
          Start a brief
        </ButtonLink>
        <ButtonLink href="/services" variant="line">
          All services
        </ButtonLink>
      </PageOpener>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <h2 data-rv className="t-1 lg:col-span-7">
          <Words>{`“${s.symptom}”`}</Words>
        </h2>
        <div data-rv style={delay(300)} className="stagger grid content-end gap-5 lg:col-span-4 lg:col-start-9">
          <p className="text-mute">{s.problem}</p>
          <p>{s.solution}</p>
        </div>
      </section>

      <section className="wrap">
        <div data-rv="solo" className="frame grid lg:grid-cols-3">
          <div className="p-6 lg:p-8">
            <h2 className="t-3 mb-8">What we do</h2>
            <List items={s.offerings} />
          </div>
          <div className="border-t p-6 lg:border-t-0 lg:border-l lg:p-8">
            <h2 className="t-3 mb-8">What it’s like</h2>
            <List items={s.benefits} />
          </div>
          <div className={`border-t p-6 lg:border-t-0 lg:border-l lg:p-8 tone-${s.tone}`}>
            <h2 className="t-3 mb-8">What you’ll have at the end</h2>
            <List items={s.outcomes} />
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 data-rv className="t-2 mb-8">
          <Words>See it in a project</Words>
        </h2>
        <ProjectTile project={project} wide />
      </section>

      <section className="wrap pb-[clamp(80px,9vw,144px)]">
        <Link href={`/services/${next.slug}`} data-rv className="f group grid bg-white shadow-[inset_0_0_0_1px_var(--line)] sm:grid-cols-2">
          <span className="flex flex-col justify-between gap-10 p-6 lg:p-8">
            <span className="text-mute">Next service</span>
            <span className="t-2 flex items-center gap-4">
              {next.title} <Arrow />
            </span>
          </span>
          <span className={`block h-[260px] p-8 tone-${next.tone}`}>
            <Art name={next.object} />
          </span>
        </Link>
      </section>

      <CloseBand />
    </>
  );
}
