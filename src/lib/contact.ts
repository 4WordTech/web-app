export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  company: string | null;
};

type ContactValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  company: 120,
  message: 5000,
} as const;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContactPayload(body: unknown): ContactValidationResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid body" };
  }

  const record = body as Record<string, unknown>;
  const name = asString(record.name);
  const email = asString(record.email);
  const message = asString(record.message);
  const companyRaw = asString(record.company);
  const company = companyRaw || null;

  if (!name || !email || !message) {
    return { ok: false, error: "Missing fields" };
  }
  if (name.length > CONTACT_LIMITS.name) {
    return { ok: false, error: "Name too long" };
  }
  if (email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Invalid email" };
  }
  if (company && company.length > CONTACT_LIMITS.company) {
    return { ok: false, error: "Company too long" };
  }
  if (message.length > CONTACT_LIMITS.message) {
    return { ok: false, error: "Message too long" };
  }

  return { ok: true, data: { name, email, message, company } };
}

/** Reject non-HTTPS and clearly private/local webhook targets. */
export function isSafeWebhookUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;

  const host = url.hostname.toLowerCase();
  if (
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return false;
  }

  // Block common private / link-local IPv4 forms
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    const parts = host.split(".").map(Number);
    const [a, b] = parts;
    if (a === 10) return false;
    if (a === 127) return false;
    if (a === 0) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && b === 168) return false;
  }

  return true;
}
