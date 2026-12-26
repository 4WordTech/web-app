import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Art } from "@/components/iso/Art";
import type { ArtKey, PrintKey, Tone } from "@/lib/content";
import { cx } from "@/lib/utils";

export { Art };

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cx("arrow h-[1em] w-[1em] shrink-0", className)} fill="none" aria-hidden>
      <path d="M3 10h13M11.5 5.5 16 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cx("h-[1.1em] w-[1.1em] shrink-0", className)} fill="none" aria-hidden>
      <path d="m4 10.5 4 4 8-9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

type Variant = "primary" | "invert" | "line";

export function ButtonLink({
  variant = "primary",
  arrow = false,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link className={cx("btn", `btn-${variant}`, className)} {...props}>
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  );
}

export function Button({ variant = "primary", className, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cx("btn", `btn-${variant}`, className)} {...props} />;
}

export function Tile({
  tone = "sand",
  pad = true,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { tone?: Tone; pad?: boolean }) {
  return (
    <div className={cx("tile", `tone-${tone}`, pad && "tile-pad", className)} {...props}>
      {children}
    </div>
  );
}

/** Headline whose words arrive one after another. Text before "|" stays muted. */
export function Words({ children }: { children: string }) {
  const cut = children.indexOf("|");
  const soft = cut < 0 ? 0 : children.slice(0, cut).trim().split(" ").length;
  return children
    .replace("|", " ")
    .split(" ")
    .filter(Boolean)
    .map((w, i) => (
      <span key={i}>
        <span className={cx("w inline-block", i < soft && "soft")} style={{ "--i": i } as CSSProperties}>
          {w}
        </span>{" "}
      </span>
    ));
}

/** Sets motion delays in milliseconds: d for a whole block, e for one part of it. */
export const delay = (d?: number, e?: number) => ({ ...(d === undefined ? {} : { "--d": `${d}ms` }), ...(e === undefined ? {} : { "--e": `${e}ms` }) }) as CSSProperties;

/** A Blender render printed as a two-tone halftone. Always decorative. */
export function Print({ name, className, sizes = "(min-width: 1024px) 33vw, 92vw" }: { name: PrintKey; className?: string; sizes?: string }) {
  return <Image src={`/prints/${name}.webp`} alt="" fill sizes={sizes} className={cx("object-cover", className)} />;
}

export function List({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul data-rv className={cx("stagger flex flex-col", className)}>
      {items.map((i) => (
        <li key={i} className="rule flex items-start gap-3 border-t py-2.5">
          <Check className="soft mt-[0.26em]" />
          {i}
        </li>
      ))}
    </ul>
  );
}

/** Opening of every inner page: headline and standfirst on the left, an optional drawing on the right. */
export function PageOpener({ title, lead, art, children }: { title: string; lead?: ReactNode; art?: ArtKey; children?: ReactNode }) {
  return (
    <section className="border-b pt-(--header)">
      <div className={cx("wrap grid items-center gap-x-10 gap-y-6 py-14 lg:grid-cols-12 lg:py-20", art && "lg:min-h-[min(620px,calc(100svh-var(--header)))]")}>
        <div className={art ? "lg:col-span-6" : "lg:col-span-9"}>
          <h1 className="t-mega max-w-[15ch]">
            <Words>{title}</Words>
          </h1>
          {lead ? <p className="f t-lead mt-6 max-w-[50ch] text-mute" style={delay(0, 380)}>{lead}</p> : null}
          {children ? <div className="f mt-8 flex flex-wrap gap-2.5" style={delay(0, 500)}>{children}</div> : null}
        </div>
        {art ? (
          <div className="f h-[320px] sm:h-[400px] lg:col-span-6 lg:h-[460px]" style={delay(0, 200)}>
            <Art name={art} described />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Dark closing call, running straight into the footer. */
export function CloseBand({
  title = "Tell us what you need built.",
  body = "Pick a few options and we’ll turn them into a brief you can send. It takes about a minute.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section data-rv className="tone-coal relative overflow-hidden">
      <Image src="/prints/foot-left.webp" alt="" width={720} height={960} sizes="28vw" style={delay(0, 200)} className="fade pointer-events-none absolute top-0 left-0 h-full w-[23%] object-cover object-left max-lg:hidden" />
      <Image src="/prints/foot-right.webp" alt="" width={720} height={960} sizes="28vw" style={delay(0, 350)} className="fade pointer-events-none absolute top-0 right-0 h-full w-[23%] object-cover object-right max-lg:hidden" />
      <div className="rule relative mx-auto flex lg:w-[54%] flex-col items-center border-x px-(--gutter) py-24 text-center max-lg:border-0 lg:px-10 lg:py-36">
        <h2 className="t-1">
          <Words>{title}</Words>
        </h2>
        <p className="f t-lead soft mt-6 max-w-[44ch]" style={delay(0, 450)}>{body}</p>
        <div className="f mt-9 flex flex-wrap justify-center gap-2.5" style={delay(0, 580)}>
          <ButtonLink href="/contact" variant="invert" arrow>
            Start a brief
          </ButtonLink>
          <ButtonLink href="/pricing" variant="line">
            See pricing
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
