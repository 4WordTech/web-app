import Image from "next/image";
import { cx } from "@/lib/utils";

type LogoProps = {
  className?: string;
  title?: string;
};

/**
 * Brand artwork only — never recreate the wordmark in type.
 * SVGs are cropped to letter bounds for readable header sizes.
 */
export function Logo({ className, title = "4wordtech" }: LogoProps) {
  return (
    <span className={cx("inline-flex items-center", className)}>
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
