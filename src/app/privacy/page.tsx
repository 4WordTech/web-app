import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `How ${site.name} collects and uses contact information on this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      sections={[
        { title: "What we collect", body: `${site.name} collects only what we need to reply to you: your name, email, company and message when you use the brief form.` },
        { title: "What we do with it", body: "We use it to answer you and to prepare a proposal if you ask for one. We do not sell personal data." },
        { title: "Analytics", body: "This site does not run analytics today. If that changes, this page will say which tool we use and what it records." },
        { title: "Demos on this site", body: "The interactive demos run in your browser on sample data. Nothing you do in them is sent to us." },
        { title: "Ask us", body: <>To see, correct or delete what we hold about you, write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</> },
      ]}
    />
  );
}
