"use client";

import { Marquee } from "@/components/ui";
import { services } from "@/lib/content";

export function TechMarquee() {
  return <Marquee items={services.map((s) => s.title)} />;
}
