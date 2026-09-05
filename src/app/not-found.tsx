import { HeroGlow } from "@/components/HeroGlow";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-start justify-center overflow-hidden px-5 pt-28 md:px-8">
      <HeroGlow />
      <div className="relative mx-auto w-full max-w-[1400px]">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          404
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.045em]">
          This page didn’t ship.
        </h1>
        <p className="mt-6 max-w-md font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted md:text-lg">
          The URL is a dead end. Try one of these instead — or head home and start
          over.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back home</Button>
          <Button href="/services" variant="secondary">
            Services
          </Button>
          <Button href="/work" variant="secondary">
            Work
          </Button>
          <Button href="/contact" variant="secondary">
            Contact
          </Button>
        </div>
      </div>
    </section>
  );
}
