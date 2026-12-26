import type { Metadata } from "next";
import { ProjectTile } from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { CloseBand, PageOpener } from "@/components/ui";
import { projects } from "@/lib/content";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Concept projects from 4wordtech: a payments dashboard, a clinic follow-up system and a booking marketplace.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }])} />
      <PageOpener
        title="Built to be used on a Monday."
        lead="We’re a new studio, so these are concept projects with invented companies and sample data. The problems are ones we hear often."
      />
      <section className="wrap section grid gap-16 lg:gap-24">
        {projects.map((p) => (
          <ProjectTile key={p.slug} project={p} wide as="h2" />
        ))}
      </section>
      <CloseBand title="Yours could be the first real one here." />
    </>
  );
}
