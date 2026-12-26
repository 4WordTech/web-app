import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Art, ButtonLink, CloseBand, delay, List, PageOpener, Words } from "@/components/ui";
import { priceFactors, pricing, pricingTable } from "@/lib/content";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { cx } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Three starting points for IT projects with 4wordtech: Starter, Growth and Scale. See what’s included and what changes the price.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Pricing", path: "/pricing" }])} />
      <PageOpener
        title="Add only the layers you need."
        lead="These are starting points. After a 30-minute call you get a written scope and a firm price."
      />

      <section className="wrap pt-10">
        <div className="grid gap-(--gap) lg:grid-cols-3">
          {pricing.map((p, i) => (
            <div key={p.name} data-rv className="f flex flex-col bg-white shadow-[inset_0_0_0_1px_var(--line)]">
              <div className={cx("h-[300px] p-8", ["tone-sand", "tone-iris", "tone-sky"][i])}>
                <span className="block h-full" style={delay(undefined, 200)}>
                  <Art name={p.object} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <h2 className="t-2">{p.name}</h2>
                <p className="mt-1 text-mute">{p.intent}</p>
                <p className="label mt-7 text-mute">{p.period}</p>
                <p className="num mt-1 text-[2.4rem] leading-none font-medium tracking-[-0.03em]">{p.price}</p>
                <p className="mt-2 text-mute">{p.timeline}</p>
                <p className="mt-6">{p.description}</p>
                <List items={p.features} className="mt-5 mb-8" />
                <ButtonLink href="/contact" variant={p.highlight ? "primary" : "line"} arrow className="mt-auto w-full">
                  Start with {p.name}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="compare">
        <h2 data-rv id="compare" className="t-2">
          <Words>Side by side</Words>
        </h2>
        <p className="mt-3 text-mute md:hidden">Swipe the table to compare all three.</p>
        <div className="-mx-(--gutter) mt-10 overflow-x-auto px-(--gutter)" tabIndex={0} role="region" aria-label="Package comparison">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr>
                <td className="w-[31%] pb-4" />
                {pricing.map((p) => (
                  <th key={p.name} scope="col" className="t-4 pr-6 pb-4">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody data-rv className="stagger">
              {pricingTable.map((r) => (
                <tr key={r.row} className="border-t last:border-b">
                  <th scope="row" className="py-4 pr-6 font-medium">
                    {r.row}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className="py-4 pr-6 text-mute">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-[clamp(72px,9vw,140px)] grid gap-12 lg:grid-cols-12">
          <h2 data-rv className="t-2 lg:col-span-5">
            <Words>What moves the price</Words>
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {priceFactors.map((f) => (
              <div key={f.title}>
                <h3 className="t-3 mb-4">{f.title}</h3>
                <ul data-rv className="stagger">
                  {f.items.map((i) => (
                    <li key={i} className="border-t py-3 text-mute">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CloseBand title="Somewhere in between? Most projects are." />
    </>
  );
}
