import { NextResponse } from "next/server";
import { isSafeWebhookUrl, validateContactPayload } from "@/lib/contact";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const WEBHOOK_TIMEOUT_MS = 8_000;

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limited = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 60_000 });
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = validateContactPayload(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      { ok: false, error: "not_configured" },
      { status: 501 },
    );
  }

  if (!isSafeWebhookUrl(webhookUrl)) {
    return NextResponse.json(
      { ok: false, error: "not_configured" },
      { status: 501 },
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!upstream.ok) {
      return NextResponse.json({ ok: false, error: "Upstream failed" }, { status: 502 });
    }
  } catch (err) {
    const timedOut =
      err instanceof Error &&
      (err.name === "TimeoutError" || err.name === "AbortError");
    return NextResponse.json(
      { ok: false, error: timedOut ? "Upstream timeout" : "Upstream failed" },
      { status: timedOut ? 504 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
