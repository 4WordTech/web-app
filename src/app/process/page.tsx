import type { Metadata } from "next";
import { Timeline } from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { Art, CloseBand, delay, List, PageOpener, Words } from "@/components/ui";
import { communicationStyle, processSteps } from "@/lib/content";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { cx } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Process",
  description:
    "How a 4wordtech project runs: discovery, a scoped build with weekly demos, launch and ongoing support, with what you get at each step.",
  path: "/process",
});

const tones = ["amber", "iris", "sage", "sky"] as const;

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Process", path: "/process" }])} />
      <PageOpener
        title="From a brief to a live product."
        lead="Four phases, one team. You always know what’s being built, what it costs, and what we need from you."
        art="stage3"
      />
      <section className="wrap section grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div data-rv>
          <h2 className="t-2">
            <Words>A typical 12 weeks</Words>
          </h2>
          <p style={delay(undefined, 300)} className="f mt-4 max-w-[42ch] text-mute">Yours may be shorter or longer. The order, and the weekly demo, stay the same.</p>
        </div>
        <Timeline />
      </section>

      <section className="tone-sand section">
        <ol className="wrap grid gap-(--gap)">
          {processSteps.map((s, i) => (
            <li key={s.key} id={s.key} data-rv className="f grid bg-white lg:grid-cols-[1fr_1.5fr]">
              <div className={cx("h-[280px] p-10 lg:h-auto lg:min-h-[480px] lg:p-12", `tone-${tones[i]}`)}>
                <Art name={s.object} className="lg:max-h-[380px]" />
              </div>
              <div className="flex flex-col justify-center p-6 py-10 lg:p-12">
                <h2 className="t-1" style={delay(undefined, 250)}>
                  <Words>{s.title}</Words>
                </h2>
                <p className="label mt-2 text-mute">{s.duration}</p>
                <p className="mt-5 max-w-[56ch]">{s.detail}</p>
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="t-4 mb-2.5">You get</h3>
                    <List items={s.deliverables} />
                  </div>
                  <div>
                    <h3 className="t-4 mb-2.5">We need from you</h3>
                    <p className="border-t py-2.5 text-mute">{s.youDo}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section grid gap-12 lg:grid-cols-12">
        <h2 data-rv className="t-2 lg:col-span-5">
          <Words>How we stay in touch</Words>
        </h2>
        <dl className="lg:col-span-6 lg:col-start-7">
          {communicationStyle.map((c) => (
            <div key={c.title} data-rv className="f grid gap-1 border-t py-6 last:border-b sm:grid-cols-[1fr_1.6fr] sm:gap-8">
              <dt className="t-3">{c.title}</dt>
              <dd className="text-mute">{c.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CloseBand title="Discovery starts with one conversation." />
    </>
  );
}
