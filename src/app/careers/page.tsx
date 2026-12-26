import type { Metadata } from "next";
import { ButtonLink, List, PageOpener, Tile, Words } from "@/components/ui";
import { careers, site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description: "Open roles at 4wordtech, a small remote IT studio where you talk to clients and ship what you design.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageOpener
        art="integrations"
        title="Do your best work, and see it used."
        lead="We’re a small team, so you’ll talk to the client, make the decision, and watch it go live."
      />
      <section className="wrap section">
        <h2 data-rv className="t-2 mb-8">
          <Words>Open roles</Words>
        </h2>
        <div className="grid gap-(--gap) lg:grid-cols-2">
          {careers.map((r, i) => (
            <Tile key={r.title} data-rv className="f" tone={i ? "amber" : "iris"}>
              <h3 className="t-2 max-w-[16ch]">{r.title}</h3>
              <p className="soft mt-2">
                {r.type}. {r.place}.
              </p>
              <p className="mt-6 max-w-[50ch]">{r.blurb}</p>
              <List items={r.points} className="mt-6 mb-9" />
              <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent(r.title)}`} arrow className="mt-auto self-start">
                Apply by email
              </ButtonLink>
            </Tile>
          ))}
        </div>
      </section>
      <section className="wrap pb-[clamp(80px,10vw,168px)]">
        <h2 data-rv className="t-2 max-w-[20ch]">
          <Words>Nothing that fits?</Words>
        </h2>
        <p className="t-lead mt-5 max-w-[52ch] text-mute">
          Tell us what you’re good at and show us something you made. Write to{" "}
          <a href={`mailto:${site.email}?subject=Working%20together`} className="link">
            {site.email}
          </a>
          .
        </p>
      </section>
    </>
  );
}
