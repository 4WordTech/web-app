import { CtaBanner } from "@/components/CtaBanner";
import { AboutIntro } from "@/components/home/AboutIntro";
import { ClientsAndStack } from "@/components/home/ClientsAndStack";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { ProcessStrip } from "@/components/home/ProcessStrip";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { StatsBar } from "@/components/home/StatsBar";
import { TechMarquee } from "@/components/home/TechMarquee";
import { WhoWeHelp } from "@/components/home/WhoWeHelp";
import { WhyUs } from "@/components/home/WhyUs";
import { WorkPreview } from "@/components/home/WorkPreview";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/content";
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

  return (
    <>
      <JsonLd data={[organization, website]} />
      <Hero />
      <TechMarquee />
      <ServicesPreview />
      <WhyUs />
      <StatsBar />
      <WorkPreview />
      <ProcessStrip />
      <AboutIntro />
      <WhoWeHelp />
      <ClientsAndStack />
      <CtaBanner />
      <Newsletter />
    </>
  );
}
