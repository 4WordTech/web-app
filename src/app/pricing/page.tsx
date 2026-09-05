import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { Button, PageHero, PlaceholderBadge, Reveal } from "@/components/ui";
import { pricing } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cx } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Clear IT service packages from 4wordtech — Starter, Growth, and Scale — so you know what’s in scope before you start.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Packages you can actually say out loud."
        body="Numbers are starting-from placeholders. Replace with your real rates before you go live."
        badge={<PlaceholderBadge />}
      />

      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
        <div className="grid gap-0 border border-ink/20 lg:grid-cols-3">
          {pricing.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <article
                className={cx(
                  "flex h-full flex-col border-b border-ink/20 p-8 md:p-10 lg:border-b-0",
                  i > 0 && "lg:border-l",
                  plan.highlight ? "bg-white" : "bg-transparent",
                )}
              >
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  {plan.intent}
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light tracking-[-0.04em]">
                  {plan.name}
                </h2>
                <p className="mt-4 font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-muted">
                  {plan.description}
                </p>
                <p className="mt-10 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-light leading-none tracking-[-0.045em]">
                  {plan.price}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  {plan.period}
                </p>
                <ul className="mt-10 flex-1 space-y-3 font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-ink/85">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Button
                  href="/contact"
                  className="mt-10 w-full"
                  variant={plan.highlight ? "primary" : "secondary"}
                >
                  Get started
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Need something in between?"
        body="Most work is scoped after a 30-minute call. Packages are a starting point, not a cage."
      />
    </>
  );
}
