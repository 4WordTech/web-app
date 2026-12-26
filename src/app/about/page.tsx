import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { CloseBand, delay, PageOpener, Words } from "@/components/ui";
import { about, whyUs } from "@/lib/content";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "4wordtech is a small, remote-first IT studio in India. The people you talk to are the people who build your product.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about" }])} />
      <PageOpener
        art="mark"
        title="Small on purpose."
        lead="4wordtech is a startup IT studio. The people you talk to are the people who build your product."
      />
      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <h2 data-rv className="t-1 lg:col-span-7">
          <Words>{about.story[0]}</Words>
        </h2>
        <div data-rv style={delay(300)} className="stagger grid content-end gap-5 text-mute lg:col-span-4 lg:col-start-9">
          {about.story.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div data-rv="solo" className="frame grid lg:grid-cols-2">
          <div className="flex min-h-[260px] flex-col justify-between gap-10 p-6 lg:p-10">
            <h2 className="text-mute">What we’re here to do</h2>
            <p className="t-2" style={delay(300)}>
              <Words>{about.mission}</Words>
            </p>
          </div>
          <div className="flex min-h-[260px] flex-col justify-between gap-10 border-t p-6 lg:border-t-0 lg:border-l lg:p-10">
            <h2 className="text-mute">Where we want to get to</h2>
            <p className="t-2" style={delay(600)}>
              <Words>{about.vision}</Words>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <h2 data-rv className="t-2 lg:col-span-5">
          <Words>Working with us</Words>
        </h2>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
          {whyUs.map((w) => (
            <div key={w.title} data-rv className="f border-t pt-4">
              <dt className="t-4">{w.title}</dt>
              <dd className="mt-1.5 text-mute">{w.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="tone-sand section">
        <div className="wrap">
          <h2 data-rv className="t-2 mb-10">
            <Words>Three habits we keep</Words>
          </h2>
          <dl className="grid gap-(--gap) lg:grid-cols-3">
            {about.mindset.map((m) => (
              <div key={m.title} data-rv className="f flex min-h-[220px] flex-col justify-between gap-8 bg-white p-6 lg:p-8">
                <dt className="t-3">{m.title}</dt>
                <dd className="text-mute">{m.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-14 max-w-[70ch]">
            <span className="font-medium">What the team covers:</span> {about.skills.join(", ")}. Based in India, working remotely.
          </p>
        </div>
      </section>
      <CloseBand title="Come and build something with us." />
    </>
  );
}
