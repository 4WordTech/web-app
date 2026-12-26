"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Starts entrances. One observer watches every [data-rv] block and adds data-in when it arrives.
 * Blocks that arrive together are offset slightly through --b, unless marked data-rv="solo".
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const waiting = () => document.querySelectorAll<HTMLElement>("[data-rv]:not([data-in])");
    const show = (el: HTMLElement, order = 0) => {
      if (order && el.dataset.rv !== "solo") el.style.setProperty("--b", `${Math.min(order, 5) * 90}ms`);
      el.dataset.in = "";
      io.unobserve(el);
    };
    // The top margin counts everything already scrolled past as arrived.
    const io = new IntersectionObserver(
      (entries) => {
        const order = new Map<Element | null, number>();
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const parent = e.target.parentElement;
          const n = order.get(parent) ?? 0;
          order.set(parent, n + 1);
          show(e.target as HTMLElement, n);
        }
      },
      { rootMargin: "100000px 0px -9% 0px" },
    );
    const watch = () => waiting().forEach((el) => io.observe(el));
    watch();

    // The last blocks may never clear the bottom margin.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) waiting().forEach((el) => show(el));
    };
    // Never leave a focused control invisible.
    const onFocus = (e: FocusEvent) => {
      for (let el = (e.target as Element).closest<HTMLElement>("[data-rv]"); el; el = el.parentElement?.closest<HTMLElement>("[data-rv]") ?? null) show(el);
    };
    const added = new MutationObserver(watch);
    added.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocus);
    onScroll();
    return () => {
      io.disconnect();
      added.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocus);
    };
  }, [pathname]);

  return null;
}
