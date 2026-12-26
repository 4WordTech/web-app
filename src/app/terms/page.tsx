import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of use",
  description: `Terms for using the ${site.name} website and engaging our IT services.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      sections={[
        { title: "This website", body: `${site.name} provides this website for information. Projects are governed by a separate statement of work, signed by both sides.` },
        { title: "Prices", body: "Prices shown are starting points. They become firm only in a written scope." },
        { title: "Concept projects", body: "The projects on this site are concepts. Their companies, people and figures are invented." },
        { title: "Ownership", body: `The content, branding and images on this site belong to ${site.name} or their respective owners.` },
        { title: "Questions", body: <>Write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</> },
      ]}
    />
  );
}
