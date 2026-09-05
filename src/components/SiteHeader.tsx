"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/Logo";
import { ease } from "@/lib/motion";
import { nav, site } from "@/lib/content";
import { cx } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuId = useId();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Hide on scroll-down only — keep header available near the reveal footer
      setHidden(y > last && y > 80 && !open);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    firstLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function closeMenu() {
    setOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <motion.header
        className={cx(
          "fixed inset-x-0 top-0 z-50 bg-transparent py-5 md:py-8",
          !open && "mix-blend-difference",
        )}
        animate={reduce ? undefined : { y: hidden ? -140 : 0 }}
        transition={{ duration: 0.35, ease }}
      >
        <div className="flex items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            className="flex h-10 shrink-0 items-center"
            aria-label={site.name}
          >
            <Logo className="h-7 md:h-8 brightness-0 invert" />
          </Link>

          <div className="flex h-10 items-center gap-6">
            <nav className="hidden h-10 items-center gap-6 lg:flex" aria-label="Primary">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="group relative inline-flex h-10 items-center text-sm leading-none text-white"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-1 h-px origin-right scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                  />
                </Link>
              ))}
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                className="group relative inline-flex h-10 items-center text-sm leading-none text-white"
              >
                Book a call
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-1 h-px origin-right scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                />
              </Link>
            </nav>

            <button
              ref={menuButtonRef}
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={menuId}
              aria-haspopup="dialog"
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={cx(
                  "absolute h-0.5 w-5 rounded-full bg-white transition-transform duration-300",
                  open ? "translate-y-0 rotate-45" : "-translate-y-1.5",
                )}
              />
              <span
                className={cx(
                  "absolute h-0.5 w-5 rounded-full bg-white transition-transform duration-300",
                  open ? "translate-y-0 -rotate-45" : "translate-y-1.5",
                )}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 bg-navy pt-20 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav className="flex h-full flex-col justify-between px-6 pb-10">
              <div className="flex flex-col gap-2 pt-8">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.45 }}
                  >
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={closeMenu}
                      className="font-display text-[clamp(2rem,8vw,3rem)] font-light tracking-[-0.045em] text-white"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <Link
                href="/contact"
                onClick={closeMenu}
                className="font-display text-xl font-light tracking-[-0.04em] text-white"
              >
                Book a free consultation
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
