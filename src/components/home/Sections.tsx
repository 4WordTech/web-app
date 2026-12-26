import Image from "next/image";
import Link from "next/link";
import { Rotator } from "@/components/home/Rotator";
import { Arrow, Art, ButtonLink, delay, Words } from "@/components/ui";
import { layers, processSteps, projects, screens, services, type Tone } from "@/lib/content";
import { cx } from "@/lib/utils";

export function Statement() {
  return (
    <section className="wrap section">
      <div data-rv="solo" className="frame grid lg:grid-cols-[1.7fr_1fr]">
        <div className="p-6 sm:p-10 lg:p-12">
          <Rotator />
        </div>
        <div className="flex flex-col justify-between gap-12 border-t p-6 sm:p-10 lg:border-t-0 lg:border-l">
          <p className="t-3" style={delay(700)}>
            <Words>You explain it once, to the person who will write the code.</Words>
          </p>
          <div className="f" style={delay(1000)}>
            <p className="text-mute">
              Most software goes wrong in the gaps: between the sales call and the build, the designer and the
              developer, launch day and the week after. We keep every layer with one small team.
            </p>
            <ButtonLink href="/about" variant="line" arrow className="mt-6">
              About the studio
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid() {
  return (
    <section className="section tone-sand" aria-labelledby="services-title">
      <div className="wrap">
        <h2 data-rv id="services-title" className="t-1 mx-auto mb-12 max-w-[17ch] text-center lg:mb-16">
          <Words>Seven services.|Take one, or the whole stack.</Words>
        </h2>
        <ServiceCards />
      </div>
    </section>
  );
}

/** Text on the left, a drawing on a pale ground on the right. The first card runs full width. */
export function ServiceCards({ as: Heading = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-(--gap) lg:grid-cols-2">
      {services.map((s, i) => (
        <li key={s.slug} id={s.slug} data-rv className={cx(i === 0 && "lg:col-span-2")}>
          <Link href={`/services/${s.slug}`} className={cx("group grid h-full sm:grid-cols-2", i > 0 && "grid-cols-[1.35fr_1fr]")}>
            <span className="wipe flex flex-col justify-between gap-8 bg-white p-5 sm:gap-10 sm:p-6 lg:p-8" style={delay(undefined, 260)}>
              <Arrow className="text-lg" />
              <span className="f block" style={delay(undefined, 640)}>
                <Heading className={i === 0 ? "t-2" : "t-3"}>{s.title}</Heading>
                <span className="mt-2 block max-w-[40ch] text-mute">{s.benefit}</span>
              </span>
            </span>
            <span className={cx("f block", `tone-${s.tone}`, i === 0 ? "h-[300px] p-8 lg:h-[440px]" : "p-3 sm:h-[270px] sm:p-8 lg:h-[320px]")}>
              <span className="f block h-full" style={delay(undefined, 220)}>
                <Art name={s.object} />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const WEEKS = 12;
const plan: Record<string, { from: number; to: number; tone: string }> = {
  discovery: { from: 1, to: 2, tone: "bg-amber" },
  build: { from: 3, to: 10, tone: "bg-iris" },
  launch: { from: 11, to: 11, tone: "bg-sage" },
  support: { from: 12, to: 12, tone: "bg-sky" },
};

export function ProcessGrid() {
  return (
    <section className="wrap section grid items-center gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16" aria-labelledby="process-title">
      <div data-rv>
        <h2 id="process-title" className="t-2">
          <Words>Most of the time goes into building.|You see it every week.</Words>
        </h2>
        <p className="f mt-5 max-w-[42ch] text-mute" style={delay(undefined, 700)}>
          A typical 12-week project. Every week of the build ends with a demo you can click, so nothing arrives as a
          surprise.
        </p>
        <ButtonLink href="/process" variant="line" arrow className="f mt-7" style={delay(undefined, 820)}>
          How we work
        </ButtonLink>
      </div>
      <Timeline />
    </section>
  );
}

export function Timeline() {
  return (
    <ol data-rv="solo" className="grid gap-1.5">
      {processSteps.map((s, row) => {
        const p = plan[s.key];
        const span = p.to - p.from + 1;
        return (
          <li key={s.key} className="grid items-center gap-x-5 gap-y-1.5 sm:grid-cols-[92px_1fr]">
            <span className="f font-medium max-sm:mt-3" style={delay(undefined, row * 90)}>
              {s.title}
              <span className="sr-only">
                , {s.key === "support" ? "week 12 onwards" : span === 1 ? `week ${p.from}` : `weeks ${p.from} to ${p.to}`}
              </span>
            </span>
            <span aria-hidden className="grid grid-cols-12 gap-1">
              {Array.from({ length: WEEKS }, (_, i) => {
                const on = i + 1 >= p.from && i + 1 <= p.to;
                return (
                  <span key={i} className="cell cell-in relative h-12 sm:h-[74px]" style={delay(undefined, (row + i) * 45)}>
                    {on ? (
                      <span className={cx("pop absolute inset-0 flex origin-bottom-left items-end p-1.5", p.tone)} style={delay(undefined, 750 + i * 85)}>
                        {s.key === "build" ? <span className="h-1.5 w-1.5 bg-ink" /> : null}
                      </span>
                    ) : null}
                  </span>
                );
              })}
            </span>
          </li>
        );
      })}
      <li aria-hidden style={delay(undefined, 700)} className="fade label grid text-mute sm:grid-cols-[92px_1fr] sm:gap-x-5">
        <span className="max-sm:hidden" />
        <span className="flex justify-between pt-1">
          <span>Week 1</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-ink" /> Demo
          </span>
          <span>Week 12, and on</span>
        </span>
      </li>
    </ol>
  );
}

export function WorkFeature() {
  return (
    <section className="wrap section" aria-labelledby="work-title">
      <div className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-12">
        <h2 data-rv id="work-title" className="t-1 lg:col-span-7">
          <Words>Three products, from brief to launch.</Words>
        </h2>
        <p data-rv style={delay(250)} className="f text-mute lg:col-span-4 lg:col-start-9 lg:self-end">
          These are concept projects. They show how we think and the standard we build to, using invented companies and
          sample data.
        </p>
      </div>
      <div className="grid gap-x-(--gap) gap-y-12 lg:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectTile key={p.slug} project={p} wide={i === 0} className={i === 0 ? "lg:col-span-2" : ""} />
        ))}
      </div>
    </section>
  );
}

type Project = (typeof projects)[number];

/** The product's own interface, on the project's pale ground. */
export function Screens({ project: p, wide, priority }: { project: Project; wide?: boolean; priority?: boolean }) {
  const phone = p.slug === "stackly";
  const main = phone ? screens.stackly : screens[p.slug as "payflow" | "careloop"];
  const frame = "screen-in absolute max-w-none rounded-t-[10px] shadow-[0_0_0_7px_rgb(255_255_255/0.5)]";
  return (
    <div className={cx("fade relative overflow-hidden", `tone-${p.tone as Tone}`, wide ? "h-[300px] sm:h-[460px] lg:h-[600px]" : "h-[300px] sm:h-[440px]")}>
      {phone ? (
        <div className="absolute inset-x-0 top-10 flex justify-center gap-5 sm:top-14 sm:gap-10">
          {[screens.stackly, screens.stacklyDone].map((s, i) => (
            <Image key={s.src} src={s.src} width={s.width} height={s.height} alt={s.alt} sizes="320px" preload={priority} style={delay(undefined, 180 + i * 130)} className={cx("screen-in h-auto rounded-[14px] shadow-[0_0_0_7px_rgb(255_255_255/0.5)]", wide ? "w-[40%] max-w-[300px]" : "w-[38%] max-w-[230px]", i > 0 && "mt-10")} />
          ))}
        </div>
      ) : (
        <Image
          src={main.src}
          width={main.width}
          height={main.height}
          alt={main.alt}
          sizes={wide ? "(min-width: 1024px) 80vw, 130vw" : "(min-width: 1024px) 45vw, 130vw"}
          preload={priority}
          style={delay(undefined, 180)}
          className={cx(frame, "top-10 left-8 h-auto w-[640px] sm:top-14 sm:left-[8%]", wide ? "sm:w-[84%]" : "sm:w-[104%]")}
        />
      )}
    </div>
  );
}

export function ProjectTile({ project: p, wide, className, as: Heading = "h3" }: { project: Project; wide?: boolean; className?: string; as?: "h2" | "h3" }) {
  return (
    <Link href={`/work/${p.slug}`} data-rv className={cx("group block", className)}>
      <Screens project={p} wide={wide} />
      <div className="f mt-5 grid gap-x-10 gap-y-2 sm:grid-cols-[1fr_auto]" style={delay(undefined, 420)}>
        <div>
          <Heading className="t-3">{p.name}</Heading>
          <p className="mt-1 max-w-[52ch] text-mute">{p.line}</p>
        </div>
        <span className="flex items-center gap-3 self-start font-medium">
          {p.kind} <Arrow />
        </span>
      </div>
    </Link>
  );
}

const promises: { title: string; body: string; icon: string }[] = [
  { title: "Your code", body: "In your repository, from the first commit.", icon: "M14 14 6 22l8 8M30 14l8 8-8 8M25 10l-6 24" },
  { title: "Your accounts", body: "Domain, cloud and stores in your name.", icon: "M14 20v-5a8 8 0 0 1 16 0v5M9 20h26v16H9zM22 26v4" },
  { title: "Written scope", body: "What’s in, what’s out, and a firm price.", icon: "M12 7h14l7 7v23H12zM26 7v7h7M17 22h11M17 28h11" },
  { title: "Weekly demos", body: "The real product, from week one of the build.", icon: "M7 10h30v20H7zM19 15l7 5-7 5zM15 36h14" },
  { title: "Fixes after launch", body: "Every project includes a free period.", icon: "M10 22a12 12 0 1 1 4 9M14 38v-7h7M22 15v8l5 3" },
  { title: "Handover guide", body: "So your next hire can pick it up.", icon: "M22 12c-3-3-8-3-14-3v23c6 0 11 0 14 3 3-3 8-3 14-3V9c-6 0-11 0-14 3zM22 12v23" },
];

export function LeaveAnytime() {
  return (
    <section className="wrap pb-[clamp(80px,9vw,144px)]" aria-labelledby="leave-title">
      <div data-rv="solo" className="folder tone-coal f">
        <p className="label soft flex h-(--tab) items-center px-6 lg:px-10">Included in every project</p>
        <div className="grid lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col justify-end gap-5 px-6 pt-10 pb-10 lg:px-10 lg:pb-12">
            <h2 id="leave-title" className="t-1" style={delay(350)}>
              <Words>Easy to start.|Easy to leave.</Words>
            </h2>
            <p className="f soft max-w-[40ch]" style={delay(800)}>
              You should stay with a studio for the work. So everything we make is set up to run without us.
            </p>
          </div>
          <ul className="rule grid border-t sm:grid-cols-2 lg:grid-cols-3 lg:border-t-0 lg:border-l">
            {promises.map((p, i) => (
              <li key={p.title} className="rule flex gap-5 p-5 max-sm:items-center max-sm:border-b sm:min-h-[210px] sm:flex-col sm:justify-between sm:gap-8 sm:p-6 sm:shadow-[0_0_0_0.5px_rgb(255_255_255/0.13)]">
                <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0 text-[#d9d2c3]" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                  <path d={p.icon} pathLength={1} className="draw" style={delay(500, i * 130)} />
                </svg>
                <div className="f" style={delay(750, i * 130)}>
                  <h3 className="t-4">{p.title}</h3>
                  <p className="soft t-cap mt-1">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function StackIndex() {
  return (
    <section className="wrap section" aria-labelledby="stack-title">
      <h2 data-rv id="stack-title" className="t-2 max-w-[18ch]">
        <Words>What each layer is made of</Words>
      </h2>
      <dl className="mt-10">
        {layers.map((l) => (
          <div key={l.key} data-rv className="f grid gap-x-10 gap-y-2 border-t py-5 last:border-b lg:grid-cols-[1fr_1.3fr_2fr] lg:items-baseline">
            <dt className="t-4">{l.name}</dt>
            <dd className="text-mute">{l.line}</dd>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {l.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-mute">Already using something else? We’d usually keep it.</p>
    </section>
  );
}
