"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CountUp } from "@/components/CountUp";
import { Arrow, Button, Check, delay, Print, Words } from "@/components/ui";
import type { PrintKey } from "@/lib/content";
import { cx } from "@/lib/utils";

/** Three small working examples, each in a folder. Everything runs in the browser on sample data. */
export function Demos() {
  return (
    <section className="wrap pb-[clamp(80px,9vw,144px)]" aria-labelledby="demos-title">
      <div className="mb-10 grid gap-5 lg:mb-12 lg:grid-cols-12">
        <h2 data-rv id="demos-title" className="t-1 lg:col-span-7">
          <Words>Try the kind of thing we build</Words>
        </h2>
        <p data-rv style={delay(250)} className="f text-mute lg:col-span-4 lg:col-start-9 lg:self-end">
          Three small demos, running right here on sample data. Nothing you do is sent anywhere.
        </p>
      </div>
      <div className="grid gap-x-(--gap) gap-y-10 lg:grid-cols-3">
        <Folder
          name="Integrations"
          href="/services/integrations"
          x="calc(100% + var(--gap))"
          print="integrations"
          ground="bg-[#2a2113]"
          title="One tap, four steps, a record of each."
          body="Payments move between your bank, your approvals and your books without anyone retyping a number."
        >
          <Payout />
        </Folder>
        <Folder
          name="AI & Automation"
          href="/services/ai-automation"
          print="ai"
          ground="bg-[#1d1d2b]"
          title="AI reads, routes and drafts. A person sends."
          body="Messages reach the right desk with a reply ready to check. Nothing goes out without a yes."
        >
          <Triage />
        </Folder>
        <Folder
          name="Backend & Infrastructure"
          href="/services/backend-infrastructure"
          x="calc(-100% - var(--gap))"
          print="backend"
          ground="bg-[#14262a]"
          title="Every change is tested before it goes out."
          body="Releases run the same checks each time, so shipping on a Friday stops being a dare."
        >
          <Deploy />
        </Folder>
      </div>
    </section>
  );
}

function Folder({ name, href, print, ground, title, body, x, children }: { x?: string; name: string; href: string; print: PrintKey; ground: string; title: string; body: string; children: ReactNode }) {
  return (
    <article data-rv="solo" className={cx("flex flex-col", !x && "relative z-1")}>
      <div className={cx("folder fan relative flex flex-1 flex-col", ground)} style={{ "--x": x ?? "0px" } as CSSProperties}>
        <Print name={print} className="!top-(--tab) !h-[calc(100%-var(--tab))] opacity-80" />
        <Link href={href} className="relative flex h-(--tab) w-(--tab-w) items-center gap-2.5 px-5 font-medium whitespace-nowrap text-white outline-offset-[-4px] focus-visible:outline-white">
          {name} <Arrow />
        </Link>
        <div className="fan-late relative flex flex-1 items-center p-5 py-10 sm:px-8">
          <div className="f mx-auto w-full max-w-[420px]">
          <div style={delay(undefined, 220)} className="card stagger mx-auto flex min-h-[420px] w-full max-w-[420px] flex-col p-5">{children}</div>
          </div>
        </div>
      </div>
      <h3 className="fan-late f t-4 mt-5">{title}</h3>
      <p style={{ "--e": "100ms" } as CSSProperties} className="fan-late f mt-1.5 max-w-[42ch] pr-6 text-mute">{body}</p>
    </article>
  );
}

/** Runs through steps 1..n on a timer after start() is called. */
function useSteps(n: number, ms: number) {
  const [step, setStep] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);
  const start = () => {
    clearInterval(timer.current);
    setStep(1);
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s >= n - 1) clearInterval(timer.current);
        return Math.min(n, s + 1);
      });
    }, ms);
  };
  return { step, start, running: step > 0 && step < n, done: step === n, reset: () => setStep(0) };
}

const payoutSteps = ["Second approval", "Sent to the bank", "Settled", "Written to the ledger"];

function Payout() {
  const { step, start, running, done, reset } = useSteps(4, 850);
  return (
    <>
      <p className="label flex justify-between text-mute">
        <span>Payout to Kiln &amp; Co</span>
        <span>PO-2279</span>
      </p>
      <p className="num mt-3 text-[2.4rem] leading-none font-medium tracking-[-0.03em]">
        <CountUp to={112000} prefix="₹" />
      </p>
      <ol className="my-6" aria-live="polite">
        {payoutSteps.map((label, i) => {
          const complete = step > i;
          const active = running && step === i;
          return (
            <li key={label} className="flex min-h-12 items-center justify-between gap-4 border-t last:border-b">
              <span className={complete ? "" : "text-mute"}>{label}</span>
              <span key={complete ? "d" : active ? "a" : "w"} className={cx("tag", !active && "swap", complete ? "bg-sage-wash" : active ? "pulse bg-amber-wash" : "bg-sand text-mute")}>
                {complete ? "Done" : active ? "Working" : "Waiting"}
              </span>
            </li>
          );
        })}
      </ol>
      <Button className="mt-auto w-full" onClick={done ? reset : start} disabled={running}>
        {done ? "Reset demo" : running ? "Releasing…" : "Release payout"}
      </Button>
    </>
  );
}

const messages = [
  { from: "Leela", text: "I was charged twice for Tuesday. Can you fix it?", route: "Billing", urgent: "Today", reply: "Hi Leela, I can see two charges. I’ve started a refund for the second, and it should reach you in 3 to 5 days." },
  { from: "Omar", text: "Do you have a slot for six people on Friday?", route: "Bookings", urgent: "This week", reply: "Hi Omar, we have a bench for six on Friday at 11:00 or 15:00. Which would you like me to hold?" },
  { from: "Tara", text: "The door code isn’t working and I’m outside.", route: "On-call", urgent: "Right now", reply: "Hi Tara, sorry about that. I’ve paged the person on site and sent you a new code." },
];

function Triage() {
  const [i, setI] = useState(0);
  const [sent, setSent] = useState<number[]>([]);
  const m = messages[i];
  const isSent = sent.includes(i);
  return (
    <>
      <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Customer messages">
        {messages.map((x, k) => (
          <button key={x.from} type="button" aria-pressed={k === i} onClick={() => setI(k)} className="chip !justify-between gap-2 !px-3">
            {x.from}
            {sent.includes(k) ? <Check /> : null}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex flex-1 flex-col">
        <div key={i} className="swap flex flex-1 flex-col">
          <p className="step-in mt-5 text-lg leading-snug font-medium">“{m.text}”</p>
          <p className="mt-3 flex gap-1.5">
            <span className="tag bg-iris-wash">{m.route}</span>
            <span className={cx("tag", i === 2 ? "bg-amber" : "bg-sand")}>{m.urgent}</span>
          </p>
          <div className="step-in mt-5 mb-6 border-t pt-4" style={{ animationDelay: "120ms" }}>
            <p className="label text-mute">Drafted reply</p>
            <p className="mt-1.5 min-h-[6.4em]">{m.reply}</p>
          </div>
        </div>
        <Button className="mt-auto w-full" disabled={isSent} onClick={() => setSent((s) => [...s, i])}>
          {isSent ? "Approved and sent" : "Approve and send"}
        </Button>
      </div>
    </>
  );
}

const log = [
  ["Install", "214 packages"],
  ["Type check", "0 errors"],
  ["Tests", "148 passed"],
  ["Build", "11 routes"],
  ["Go live", "No downtime"],
];

function Deploy() {
  const { step, start, running, done } = useSteps(log.length, 600);
  return (
    <>
      <p className="label flex justify-between text-mute">
        <span>Release 42</span>
        <span className="num">
          {step} of {log.length}
        </span>
      </p>
      <p className="mt-3 text-[1.6rem] leading-tight font-medium tracking-[-0.02em]">{done ? "Live." : running ? "Checking…" : "Ready to ship"}</p>
      <div aria-hidden className="mt-5 grid grid-cols-5 gap-1">
        {log.map(([n], i) => (
          <span key={n} className={cx("h-7 transition-colors duration-300", step > i ? "bg-sky" : "cell")} />
        ))}
      </div>
      <ol className="my-5" aria-live="polite">
        {log.map(([name, detail], i) => (
          <li key={name} className="flex min-h-10 items-center justify-between gap-4 border-t last:border-b">
            <span className={step > i ? "" : "text-mute"}>{name}</span>
            <span key={String(step > i)} className={cx("swap label text-mute", running && step === i && "pulse")}>{step > i ? detail : "Waiting"}</span>
          </li>
        ))}
      </ol>
      <Button className="mt-auto w-full" onClick={start} disabled={running}>
        {running ? "Shipping…" : done ? "Ship again" : "Ship it"}
      </Button>
    </>
  );
}
