import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDesk } from "@/components/ContactDesk";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, PageOpener, Words } from "@/components/ui";
import { site } from "@/lib/content";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { cx } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Start a brief",
  description: "Tell 4wordtech what you need built. Pick a few options, send the brief, or write, message or book a call.",
  path: "/contact",
});

export default function ContactPage() {
  const ways = [
    { title: "Email", value: site.email, href: `mailto:${site.email}`, tone: "white" },
    { title: "WhatsApp", value: "Message us", href: site.whatsapp, tone: "white" },
    { title: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, tone: "white" },
    { title: "Book a call", value: "30 minutes, free", href: site.calendarUrl, tone: "iris" },
  ];
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Start a brief", path: "/contact" }])} />
      <PageOpener
        title="What should we build?"
        lead="Rough is fine. If we’re a good fit we’ll suggest a call. If we aren’t, we’ll say so and point you somewhere better."
      />
      <section className="wrap pt-10">
        <Suspense fallback={<div className="tile tone-sand h-[760px]" />}>
          <ContactDesk />
        </Suspense>
        <ul className="mt-(--gap) grid gap-(--gap) sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w) => (
            <li key={w.title} data-rv className="f">
              <a
                href={w.href}
                {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cx("tile tile-pad h-full min-h-[120px] justify-between gap-8 lg:min-h-[150px]", `tone-${w.tone}`)}
              >
                <span className="t-3 flex justify-between gap-4">
                  {w.title} <Arrow />
                </span>
                <span className="soft break-words">{w.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap section">
        <h2 data-rv className="t-2">
          <Words>What happens next</Words>
        </h2>
        <ol className="mt-10 grid gap-10 lg:grid-cols-3">
          {[
            ["We read it", "Someone who builds software reads your brief and replies with questions or a yes."],
            ["We talk for 30 minutes", "You show us how things work today. We tell you what we’d do first."],
            ["You get a written scope", "What’s in, what’s out, how long and how much. Then you decide."],
          ].map(([t, b], i) => (
            <li key={t} data-rv className="f border-t pt-5">
              <h3 className="t-3">
                {i + 1}. {t}
              </h3>
              <p className="mt-3 max-w-[40ch] text-mute">{b}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
