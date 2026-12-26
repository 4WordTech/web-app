"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui";
import { Phrase } from "@/components/Phrase";
import { briefOptions, briefPackage, briefSentence, briefToQuery, defaultBrief, type Brief } from "@/lib/brief";

type Props = { value: Brief; onChange: (b: Brief) => void };

export function BriefFields({ value, onChange }: Props) {
  const toggle = (key: "need" | "extras", id: string) =>
    onChange({
      ...value,
      [key]: value[key].includes(id) ? value[key].filter((x) => x !== id) : [...value[key], id],
    });

  return (
    <div className="grid gap-8">
      {(["need", "extras"] as const).map((key) => (
        <fieldset key={key}>
          <legend className="t-4 mb-3">{key === "need" ? "What do you need?" : "What should it include?"}</legend>
          <div className="flex flex-wrap gap-2">
            {briefOptions[key].map((o) => (
              <button key={o.id} type="button" className="chip" aria-pressed={value[key].includes(o.id)} onClick={() => toggle(key, o.id)}>
                {o.label}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="grid gap-8 xl:grid-cols-2">
        {(["stage", "when"] as const).map((key) => (
          <fieldset key={key}>
            <legend className="t-4 mb-3">{key === "stage" ? "Where are you now?" : "When should it be live?"}</legend>
            <div className="flex flex-wrap gap-2">
              {briefOptions[key].map((o) => (
                <button key={o.id} type="button" className="chip" aria-pressed={value[key] === o.id} onClick={() => onChange({ ...value, [key]: o.id })}>
                  {o.label}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}

export function BriefBuilder() {
  const [brief, setBrief] = useState(defaultBrief);
  return (
    <section className="tone-sand section" aria-labelledby="brief-title">
      <div className="wrap grid gap-(--gap) lg:grid-cols-2">
        <div data-rv className="f bg-white p-6 lg:p-10">
          <h2 id="brief-title" className="t-2 mb-10">
            Build your brief in a minute
          </h2>
          <BriefFields value={brief} onChange={setBrief} />
        </div>
        <div data-rv className="f tone-iris flex p-6 lg:p-10">
          <div className="card flex w-full flex-col justify-between gap-12 p-6 lg:p-8">
            <p aria-live="polite" className="t-2">
              <Phrase>{`“${briefSentence(brief)}”`}</Phrase>
            </p>
            <div>
              <p className="border-t pt-5 text-mute">
                Projects like this usually start from our <strong className="font-medium text-ink">{briefPackage(brief)}</strong>{" "}
                package. You’ll get a written scope and a firm price before anything begins.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <ButtonLink href={`/contact?${briefToQuery(brief)}`} arrow>
                  Use this brief
                </ButtonLink>
                <ButtonLink href="/pricing" variant="line">
                  Compare packages
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
