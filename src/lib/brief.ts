/** Options and sentence builder for the project brief. Shared by the home page and /contact. */
export const briefOptions = {
  need: [
    { id: "website", label: "A website", text: "a website" },
    { id: "webapp", label: "A web app", text: "a web app" },
    { id: "mobile", label: "A mobile app", text: "a mobile app" },
    { id: "dashboard", label: "A dashboard", text: "a dashboard" },
    { id: "automation", label: "Automation or AI", text: "some automation" },
    { id: "rescue", label: "Help with existing software", text: "help with software we already have" },
  ],
  extras: [
    { id: "payments", label: "Payments", text: "payments" },
    { id: "whatsapp", label: "WhatsApp", text: "WhatsApp messages" },
    { id: "crm", label: "CRM", text: "our CRM" },
    { id: "accounts", label: "User accounts", text: "user accounts" },
    { id: "reports", label: "Reports", text: "reports" },
    { id: "design", label: "New design", text: "a new design" },
  ],
  stage: [
    { id: "idea", label: "Just an idea", text: "It’s an idea so far" },
    { id: "designs", label: "Designs ready", text: "We have designs ready" },
    { id: "live", label: "Already live", text: "There’s a version live today" },
  ],
  when: [
    { id: "soon", label: "Within 6 weeks", text: "we’d like it live within six weeks" },
    { id: "quarter", label: "In 2 to 3 months", text: "we’d like it live in two to three months" },
    { id: "open", label: "No fixed date", text: "there’s no fixed date yet" },
  ],
} as const;

export type Brief = { need: string[]; extras: string[]; stage: string; when: string };

export const defaultBrief: Brief = { need: ["webapp"], extras: ["payments"], stage: "idea", when: "quarter" };

function join(items: string[]) {
  if (items.length < 2) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

const pick = (list: readonly { id: string; text: string }[], ids: string[]) =>
  list.filter((o) => ids.includes(o.id)).map((o) => o.text);

export function briefSentence(b: Brief) {
  const need = join(pick(briefOptions.need, b.need)) || "something built";
  const extras = join(pick(briefOptions.extras, b.extras));
  const stage = pick(briefOptions.stage, [b.stage])[0];
  const when = pick(briefOptions.when, [b.when])[0];
  return `We need ${need}${extras ? `, with ${extras}` : ""}. ${stage}, and ${when}.`;
}

/** Points at the package that usually fits. A guide for the visitor, never a quote. */
export function briefPackage(b: Brief): "Starter" | "Growth" | "Scale" {
  const heavy = b.need.filter((n) => n !== "website").length;
  if (heavy >= 3 || (b.need.includes("mobile") && heavy >= 2)) return "Scale";
  if (heavy >= 2 || b.need.includes("mobile") || b.extras.length >= 2) return "Growth";
  return "Starter";
}

export function briefToQuery(b: Brief) {
  return new URLSearchParams({ need: b.need.join("."), extras: b.extras.join("."), stage: b.stage, when: b.when }).toString();
}

export function briefFromQuery(q: URLSearchParams): Brief | null {
  if (!q.has("need")) return null;
  const many = (key: "need" | "extras") =>
    (q.get(key) ?? "").split(".").filter((id) => briefOptions[key].some((o) => o.id === id));
  const one = (key: "stage" | "when") => {
    const v = q.get(key);
    return briefOptions[key].some((o) => o.id === v) ? v! : defaultBrief[key];
  };
  return { need: many("need"), extras: many("extras"), stage: one("stage"), when: one("when") };
}
