import { site } from "@/lib/content";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.name,
      item: absoluteUrl(i.path),
    })),
  };
}

export const provider = { "@type": "Organization", name: site.name, url: SITE_URL };
