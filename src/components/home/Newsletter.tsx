"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, PlaceholderBadge, Reveal } from "@/components/ui";

export function Newsletter() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[28px] border border-line bg-surface p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-6">
              <div className="mb-3 flex items-center gap-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  Insights
                </p>
                <PlaceholderBadge />
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                Occasional notes on IT services and shipping software. No spam.
              </h2>
              <p className="mt-3 text-sm text-muted">
                Newsletter signup isn’t connected yet — replace this when your email tool is ready.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function NewsletterForm() {
  const [note, setNote] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:flex-wrap"
      onSubmit={(e) => {
        e.preventDefault();
        setNote("Newsletter isn’t live yet — check Insights or contact us.");
      }}
    >
      <input
        name="email"
        type="email"
        required
        aria-label="Email"
        placeholder="you@company.com"
        className="h-12 flex-1 rounded-full border border-line bg-white px-5 text-sm outline-none ring-accent/30 placeholder:text-muted focus:ring-2"
      />
      <Button type="submit">Subscribe</Button>
      {note ? (
        <p className="w-full text-sm text-muted" role="status">
          {note}{" "}
          <Link href="/blog" className="text-accent hover:underline">
            Insights
          </Link>
          {" · "}
          <Link href="/contact" className="text-accent hover:underline">
            Contact
          </Link>
        </p>
      ) : null}
    </form>
  );
}
