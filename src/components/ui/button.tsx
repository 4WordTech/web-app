import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  external?: boolean;
  disabled?: boolean;
};

function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  onClick,
  external,
  disabled,
}: ButtonProps) {
  const styles = {
    primary: "bg-ink text-white hover:bg-ink/85",
    secondary:
      "border border-ink/20 bg-transparent text-ink hover:border-ink/40 hover:bg-surface",
  }[variant];

  const cls = cx(
    "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-sans text-sm font-medium tracking-tight transition-colors duration-300",
    styles,
    disabled && "pointer-events-none opacity-60",
    className,
  );

  if (href) {
    const asExternal = external || isExternalHref(href);
    if (asExternal) {
      const isWeb = /^https?:/i.test(href);
      return (
        <a
          href={href}
          className={cls}
          target={isWeb ? "_blank" : undefined}
          rel="noopener noreferrer"
          onClick={onClick}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}
