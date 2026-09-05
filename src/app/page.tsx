import { CtaBanner } from "@/components/CtaBanner";
import { ClientsAndStack } from "@/components/home/ClientsAndStack";
import { Hero } from "@/components/home/Hero";
import { ProcessStrip } from "@/components/home/ProcessStrip";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { Statement } from "@/components/home/Statement";
import { WhyUs } from "@/components/home/WhyUs";
import { JsonLd } from "@/components/JsonLd";
import { processSteps, site } from "@/lib/content";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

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
      "A calm path from brief to live product: discovery, build, launch, and support.",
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
      <ServicesPreview />
      <WhyUs />
      <ProcessStrip />
      <ClientsAndStack />
      <CtaBanner />
    </>
  );
}
