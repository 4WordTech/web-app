import Image from "next/image";

const files = { ink: "logo-wordmark-ink", white: "logo-wordmark-white" };

/** Approved brand artwork only. Never recreate the wordmark in type. */
export function Logo({ className, variant = "ink" }: { className?: string; variant?: keyof typeof files }) {
  return (
    <Image
      src={`/brand/${files[variant]}.svg`}
      alt="4wordtech"
      width={970}
      height={270}
      className={className}
      unoptimized
      loading="eager"
    />
  );
}
