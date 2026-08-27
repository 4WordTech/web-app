import Image from "next/image";
import { cx } from "@/lib/utils";

type LogoProps = {
  className?: string;
  title?: string;
  variant?: "wordmark" | "mark";
  /** When true, wraps artwork in a white plate for navy surfaces */
  onDark?: boolean;
};

/**
 * Brand artwork only — never recreate the wordmark in type.
 * SVGs are cropped to letter bounds for readable header sizes.
 */
export function Logo({
  className,
  title = "4wordtech",
  variant = "wordmark",
  onDark = false,
}: LogoProps) {
  if (variant === "mark") {
    return (
      <span
        className={cx(
          "inline-flex items-center justify-center",
          onDark && "rounded-xl bg-white p-1.5",
          className,
        )}
      >
        <Image
          src="/brand/logo-mark.svg"
          alt={title}
          width={40}
          height={54}
          className="h-full w-auto"
          priority
          unoptimized
        />
      </span>
    );
  }

  return (
    <span
      className={cx(
        "inline-flex items-center",
        onDark && "rounded-lg bg-white px-2 py-1",
        className,
      )}
    >
      <Image
        src="/brand/logo-wordmark.svg"
        alt={title}
        width={160}
        height={44}
        className="h-full w-auto"
        priority
        unoptimized
      />
    </span>
  );
}
