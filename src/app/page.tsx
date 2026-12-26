import type { Metadata } from "next";
import { BriefBuilder } from "@/components/BriefBuilder";
import { Demos } from "@/components/demos/Demos";
import { Hero } from "@/components/home/Hero";
import { LeaveAnytime, ProcessGrid, ServicesGrid, StackIndex, Statement, WorkFeature } from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { CloseBand } from "@/components/ui";
import { processSteps, site } from "@/lib/content";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: IT services, websites, apps, cloud and AI` },
};

export default function Home() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: SITE_URL,
    logo: absoluteUrl("/logo.svg"),
    description: site.description,
    email: site.email,
    foundingDate: site.founded,
    sameAs: Object.values(site.socials),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      availableLanguage: ["English"],
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: SITE_URL,
    description: site.description,
    publisher: { "@type": "Organization", name: site.name, url: SITE_URL },
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How 4wordtech works",
    description:
      "From brief to live product: discovery, build, launch and support.",
    step: processSteps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.detail,
      url: absoluteUrl("/process"),
    })),
  };

  return (
    <>
      <JsonLd data={[organization, website, howTo]} />
      <Hero />
      <Statement />
      <Demos />
      <ServicesGrid />
      <ProcessGrid />
      <LeaveAnytime />
      <WorkFeature />
      <BriefBuilder />
      <StackIndex />
      <CloseBand title="Start with the thing that annoys you most." />
    </>
  );
}
