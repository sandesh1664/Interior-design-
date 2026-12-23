import { NextResponse } from "next/server";

const limits = { service: 80, emirate: 40, timeline: 40, name: 100, email: 150, phone: 30, message: 2000 } as const;
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") return fail("Invalid request.");
  } catch {
    return fail("Invalid request.");
  }
  if (body.website) return fail("Unable to send this enquiry.");

  const data: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = body[key] ?? "";
    if (typeof value !== "string" || value.length > max) return fail(`Please check the ${key} field.`);
    data[key] = value.trim();
  }
  if (data.name.length < 2) return fail("Please tell us your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail("Please enter a valid email address.");

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ delivered: false });

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return fail("We could not deliver your enquiry just now. Please try again or email us.", 502);
  }
  return NextResponse.json({ delivered: true });
}
