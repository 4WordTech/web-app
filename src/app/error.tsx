"use client";

import { useEffect } from "react";
import { Button, ButtonLink, PageOpener } from "@/components/ui";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
      <PageOpener art="missing" title="Something broke on our side." lead="Trying again often fixes it. If it doesn’t, the home page still works.">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <ButtonLink href="/" variant="line">
            Go home
          </ButtonLink>
      </PageOpener>
  );
}
