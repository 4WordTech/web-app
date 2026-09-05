"use client";

import { useEffect } from "react";
import { HeroGlow } from "@/components/HeroGlow";
import { Button } from "@/components/ui";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative flex min-h-[70vh] flex-col items-start justify-center overflow-hidden px-5 pt-28 md:px-8">
      <HeroGlow />
      <div className="relative mx-auto w-full max-w-[1400px]">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Error
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.045em]">
          Something broke.
        </h1>
        <p className="mt-6 max-w-md font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted md:text-lg">
          An unexpected error stopped this page. Try again, or head home.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Back home
          </Button>
        </div>
      </div>
    </section>
  );
}
