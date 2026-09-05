"use client";

import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { CONTACT_LIMITS } from "@/lib/contact";
import { site } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error" | "not_configured";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const sendingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    sendingRef.current = true;
    setStatus("sending");
    setErrorDetail(null);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (res.status === 501 || payload?.error === "not_configured") {
        setStatus("not_configured");
        return;
      }
      if (res.status === 400 && payload?.error) {
        setErrorDetail(payload.error);
        setStatus("error");
        return;
      }
      if (!res.ok || !payload?.ok) throw new Error("failed");
      form.reset();
      setStatus("sent");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  }

  const busy = status === "sending";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Field
        label="Name"
        name="name"
        required
        placeholder="Your name"
        maxLength={CONTACT_LIMITS.name}
        disabled={busy}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        required
        placeholder="you@company.com"
        maxLength={CONTACT_LIMITS.email}
        disabled={busy}
      />
      <Field
        label="Company"
        name="company"
        placeholder="Optional"
        maxLength={CONTACT_LIMITS.company}
        disabled={busy}
      />
      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-sans text-sm font-light tracking-[-0.01em] text-muted"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={CONTACT_LIMITS.message}
          disabled={busy}
          placeholder="What IT work do you need?"
          className="w-full border border-ink/15 bg-white px-4 py-3 font-sans text-sm font-light tracking-[-0.01em] outline-none ring-accent/25 placeholder:text-muted focus:ring-2 disabled:opacity-60"
        />
      </div>
      <Button type="submit" className="w-full sm:w-auto" disabled={busy}>
        {busy ? "Sending…" : "Send message"}
      </Button>
      <div role="status" aria-live="polite">
        {status === "sent" ? (
          <p className="text-sm text-accent">Sent. We’ll get back to you soon.</p>
        ) : null}
        {status === "not_configured" ? (
          <p className="text-sm text-muted">
            Form isn’t live yet — email{" "}
            <a href={`mailto:${site.email}`} className="text-accent hover:underline">
              {site.email}
            </a>{" "}
            instead.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm text-red-600">
            {errorDetail ? `${errorDetail}. ` : "Something went wrong. "}
            Try{" "}
            <a href={`mailto:${site.email}`} className="underline">
              email
            </a>{" "}
            instead.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  maxLength,
  disabled,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  disabled?: boolean;
}) {
  const fallbackId = useId();
  const id = name || fallbackId;
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-sans text-sm font-light tracking-[-0.01em] text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        className="h-12 w-full border border-ink/15 bg-white px-4 font-sans text-sm font-light tracking-[-0.01em] outline-none ring-accent/25 placeholder:text-muted focus:ring-2 disabled:opacity-60"
      />
    </div>
  );
}
