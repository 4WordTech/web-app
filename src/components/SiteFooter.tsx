import Link from "next/link";
import { DrawnWordmark } from "@/components/DrawnWordmark";
import { footerNav, services, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="tone-coal rule flex min-h-[calc(100dvh-var(--header))] flex-col border-t">
      <div className="wrap flex flex-1 flex-col pt-7 pb-4 sm:pt-14 sm:pb-8 lg:pt-[clamp(2rem,6vh,4rem)]">
        <div data-rv className="stagger grid gap-5 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-3 max-w-[20ch]">Have something half-built, or not started? Write to us.</p>
            <a href={`mailto:${site.email}`} className="link mt-3 sm:mt-5 inline-block break-all">
              {site.email}
            </a>
            <p className="soft mt-3 sm:mt-8">{site.location}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 sm:gap-10 lg:col-span-7">
            <Column title="Services" links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))} className="col-span-2 sm:col-span-1" split />
            <Column title="Studio" links={footerNav.studio} />
            <Column title="More" links={footerNav.more} />
          </nav>
        </div>
        {/* Takes whatever height is left, so the footer fills exactly one screen. */}
        <div data-rv className="relative my-4 min-h-16 flex-1 sm:my-[clamp(1.25rem,4vh,2.5rem)]">
          <DrawnWordmark className="absolute inset-0 h-full w-full" />
        </div>
        <div className="rule soft t-cap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t pt-4 sm:gap-y-3 sm:pt-[clamp(1rem,2.6vh,1.5rem)]">
          <p>© {new Date().getFullYear()} {site.name}. Projects shown are concepts.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-6">
            {[
              ...footerNav.legal,
              { href: site.socials.linkedin, label: "LinkedIn" },
              { href: site.socials.twitter, label: "X" },
              { href: site.whatsapp, label: "WhatsApp" },
            ].map((l) => (
              <li key={l.href}>
                {l.href.startsWith("/") ? (
                  <Link href={l.href} className="inline-block py-1 hover:text-white">{l.label}</Link>
                ) : (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-white">{l.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function Column({ title, links, className, split }: { title: string; links: { href: string; label: string }[]; className?: string; split?: boolean }) {
  return (
    <div className={className}>
      <h2 className="font-sans font-medium">{title}</h2>
      <ul className={split ? "mt-2 grid grid-cols-2 gap-x-6 sm:mt-3 sm:block" : "mt-2 sm:mt-3"}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="soft inline-block py-1 max-sm:text-[0.94rem] sm:py-[clamp(0.15rem,0.65vh,0.375rem)] transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
