import { Button, PlaceholderBadge, Reveal } from "@/components/ui";

export function CtaBanner({
  title = "Let’s talk about your IT needs.",
  body = "Book a free consultation. Tell us what you need built or supported — we’ll say if we’re a fit.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="bg-navy-glow mx-auto max-w-[1400px] overflow-hidden rounded-[28px] px-8 py-14 md:px-16 md:py-20">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-300">
                  Ready when you are
                </p>
                <PlaceholderBadge className="border-white/20 bg-white/10 text-blue-200" />
              </div>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-white md:text-6xl">
                {title}
              </h2>
              <p className="mt-4 max-w-lg text-navy-muted md:text-lg">{body}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Book a free consultation</Button>
              <Button href="/work" variant="onDark">
                See example work
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
