"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type ReactNode } from "react";
import { BriefFields } from "@/components/BriefBuilder";
import { Button, delay } from "@/components/ui";
import { briefFromQuery, briefSentence, defaultBrief, type Brief } from "@/lib/brief";
import { CONTACT_LIMITS } from "@/lib/contact";
import { site } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "not_configured" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

/** Brief tiles on the left write the message on the right, until the visitor edits it. */
export function ContactDesk() {
  const query = useSearchParams();
  const [brief, setBrief] = useState<Brief>(() => briefFromQuery(new URLSearchParams(query)) ?? defaultBrief);
  const [own, setOwn] = useState<string | null>(null);
  const message = own ?? briefSentence(brief);

  const [status, setStatus] = useState<Status>("idle");
  const [detail, setDetail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const busy = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;

    const found: Errors = {};
    if (!data.name.trim()) found.name = "Add your name so we know who to reply to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) found.email = "Enter an email address like you@company.com.";
    if (!data.message.trim()) found.message = "Write a line or two about what you need.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    busy.current = true;
    setStatus("sending");
    setDetail("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.status === 501) setStatus("not_configured");
      else if (res.ok && payload?.ok) setStatus("sent");
      else {
        setDetail(res.status === 429 ? "That’s a few messages in a row. Wait a minute and try again." : "");
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project brief")}&body=${encodeURIComponent(message)}`;

  if (status === "sent") {
    return (
      <div className="tile tone-sage tile-pad min-h-[420px] justify-between gap-12" role="status">
        <h2 className="t-1 max-w-[14ch]">Got it. We’ll write back soon.</h2>
        <div>
          <p className="t-lead soft max-w-[60ch]">“{message}”</p>
          <Button className="mt-8" onClick={() => setStatus("idle")}>
            Send another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="stagger bento" style={delay(450)}>
      <div className="tile tone-sand tile-pad lg:col-span-6">
        <h2 className="t-3 mb-8">Pick what fits</h2>
        <BriefFields value={brief} onChange={setBrief} />
      </div>
      <form ref={formRef} noValidate onSubmit={onSubmit} className="tile tone-white tile-pad gap-5 lg:col-span-6">
        <h2 className="t-3 mb-2">Send it to us</h2>
        <Field label="Your brief" error={errors.message}>
          {(p) => (
            <textarea
              {...p}
              name="message"
              rows={6}
              maxLength={CONTACT_LIMITS.message}
              value={message}
              onChange={(e) => setOwn(e.target.value)}
              className="field resize-y text-lg"
            />
          )}
        </Field>
        {own !== null ? (
          <button type="button" className="link -mt-2 self-start py-1" onClick={() => setOwn(null)}>
            Use the version from the tiles
          </button>
        ) : null}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" error={errors.name}>
            {(p) => <input {...p} name="name" autoComplete="name" maxLength={CONTACT_LIMITS.name} className="field" />}
          </Field>
          <Field label="Email" error={errors.email}>
            {(p) => <input {...p} name="email" type="email" autoComplete="email" maxLength={CONTACT_LIMITS.email} className="field" />}
          </Field>
        </div>
        <Field label="Company (optional)">
          {(p) => <input {...p} name="company" autoComplete="organization" maxLength={CONTACT_LIMITS.company} className="field" />}
        </Field>
        <Button type="submit" disabled={status === "sending"} className="mt-2 w-full sm:self-start sm:w-auto">
          {status === "sending" ? "Sending…" : "Send brief"}
        </Button>
        <div role="status" aria-live="polite">
          {status === "not_configured" || status === "error" ? (
            <p className="bg-amber-wash p-4">
              {status === "not_configured"
                ? "This demo site isn’t connected to an inbox yet. "
                : detail || "Your brief didn’t go through. Your text is still here, so you can try again. "}{" "}
              <a href={mailto} className="link font-medium">
                Send it by email
              </a>
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}

type Control = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

function Field({ label, error, children }: { label: string; error?: string; children: (p: Control) => ReactNode }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block">
        {label}
      </label>
      {children({ id, ...(error ? { "aria-invalid": true, "aria-describedby": `${id}-e` } : {}) })}
      {error ? (
        <p id={`${id}-e`} className="mt-2 text-[#a5321a]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
