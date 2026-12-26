import type { Metadata } from "next";
import { ButtonLink, PageOpener } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
      <PageOpener art="missing" title="This piece is missing." lead="The page you’re after has moved, or never shipped. These ones are in place.">
          <ButtonLink href="/" arrow>
            Go home
          </ButtonLink>
          <ButtonLink href="/services" variant="line">
            Services
          </ButtonLink>
          <ButtonLink href="/work" variant="line">
            Work
          </ButtonLink>
      </PageOpener>
  );
}
