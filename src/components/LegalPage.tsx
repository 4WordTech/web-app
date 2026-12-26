import type { ReactNode } from "react";
import { Words } from "@/components/ui";

export function LegalPage({ title, sections }: { title: string; sections: { title: string; body: ReactNode }[] }) {
  return (
    <div className="wrap grid gap-12 pt-[calc(var(--header)+clamp(48px,8vw,120px))] pb-[clamp(80px,10vw,168px)] lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h1 className="t-1 lg:sticky lg:top-[calc(var(--header)+32px)]">
          <Words>{title}</Words>
        </h1>
      </div>
      <div className="lg:col-span-7">
        <p className="tone-amber p-5">
          This is a draft for the demo site. It needs a legal review before launch.
        </p>
        {sections.map((s) => (
          <section key={s.title} data-rv className="f mt-12">
            <h2 className="t-3">{s.title}</h2>
            <div className="mt-3 max-w-[66ch] leading-[1.7] text-mute">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
