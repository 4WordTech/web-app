"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/ui";
import { footerNav, nav, site } from "@/lib/content";
import { cx } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const home = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => dialog.current?.close();
  const toTop = () => {
    window.scrollTo({ top: 0 });
    // The button fades out at the top, so hand focus on.
    home.current?.focus({ preventScroll: true });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-(--header) bg-canvas">
      <div className="fade wrap flex h-full items-center justify-between">
        <Link ref={home} href="/" aria-label={`${site.name} home`} className="mr-8 -ml-1 rounded-sm py-2">
          <Logo className="h-7 w-auto md:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isCurrent(n.href) ? "page" : undefined}
              className="rounded-sm px-3 py-2 text-[0.98rem] text-mute transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-iris aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {n.label}
            </Link>
          ))}
          <TopButton shown={scrolled} onClick={toTop} className="mr-1.5 ml-auto" />
          <ButtonLink href="/contact" arrow>
            Start a brief
          </ButtonLink>
        </nav>

        <TopButton shown={scrolled} onClick={toTop} className="mr-1 ml-auto lg:hidden" />
        <button
          type="button"
          className="-mr-2 flex h-12 items-center rounded-lg px-3 font-medium lg:hidden"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          Menu
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="tone-coal m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto p-0 lg:hidden"
      >
        <div className="flex min-h-full flex-col px-(--gutter) pb-8">
          <div className="flex h-(--header) shrink-0 items-center justify-between">
            <Logo variant="white" className="h-7 w-auto" />
            <button type="button" onClick={close} className="-mr-2 flex h-12 items-center rounded-lg px-3 font-medium">
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className={cx("flex flex-1 flex-col justify-center py-8", open && "stagger")}>
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={close}
                aria-current={isCurrent(n.href) ? "page" : undefined}
                className="rule border-b py-4 font-display text-[1.9rem] leading-tight font-medium tracking-[-0.025em]"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {footerNav.more.map((n) => (
                <Link key={n.href} href={n.href} onClick={close} className="soft py-1">
                  {n.label}
                </Link>
              ))}
            </div>
          </nav>
          <ButtonLink href="/contact" onClick={close} variant="invert" arrow className="w-full">
            Start a brief
          </ButtonLink>
        </div>
      </dialog>
    </header>
  );
}

function TopButton({ shown, onClick, className }: { shown: boolean; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={onClick}
      className={cx(
        "group/top btn-line grid size-[46px] place-items-center rounded-[2px] transition-[opacity,translate,visibility,box-shadow] duration-300 ease-out",
        !shown && "invisible translate-y-2 opacity-0",
        className,
      )}
    >
      <svg viewBox="0 0 20 20" className="size-[1.1em] transition-transform duration-300 ease-out group-hover/top:-translate-y-0.5" fill="none" aria-hidden>
        <path d="M10 17V4M5.5 8.5 10 4l4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </button>
  );
}
