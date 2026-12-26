import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCards } from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, CloseBand, PageOpener, Words } from "@/components/ui";
import { services } from "@/lib/content";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Product development, backend, AI, design, data, integrations and support. Seven IT services from one studio.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <PageOpener
        title="Everything it takes to ship."
        lead="Take one service or combine several. The same team covers all seven, so you explain your business once."
        art="tier3"
      />

      <section className="section tone-sand">
        <div className="wrap">
          <ServiceCards as="h2" />
        </div>
      </section>

      <section className="wrap section" aria-labelledby="symptoms">
        <h2 data-rv id="symptoms" className="t-2 max-w-[16ch]">
          <Words>Not sure which one you need?|Start with what hurts.</Words>
        </h2>
        <ul className="mt-10">
          {services.map((s) => (
            <li key={s.slug} data-rv className="f border-t last:border-b">
              <Link href={`/services/${s.slug}`} className="grid gap-1 py-5 group/r lg:grid-cols-12 lg:items-baseline lg:gap-10">
                <span className="t-3 lg:col-span-8">“{s.symptom}”</span>
                <span className="flex items-center justify-between gap-4 text-mute group-hover/r:text-ink lg:col-span-4">
                  {s.title} <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CloseBand title="Need a mix? That’s normal." />
    </>
  );
}
