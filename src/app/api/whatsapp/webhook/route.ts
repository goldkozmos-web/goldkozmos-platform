import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { readLimitedBody } from "../../../../lib/group-events/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 1_000_000;

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  const expected = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN;

  if (!expected || mode !== "subscribe" || !token || !safeEqual(token, expected) || !challenge) {
    return new Response("Forbidden", { status: 403 });
  }

  return new Response(challenge, { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const appSecret = process.env.META_APP_SECRET;
  const signature = request.headers.get("x-hub-signature-256") ?? "";
  if (!appSecret || !/^sha256=[a-f0-9]{64}$/i.test(signature)) {
    return NextResponse.json({ error: "Webhook imzası doğrulanamadı." }, { status: 401 });
  }

  let rawBody: string;
  try {
    rawBody = await readLimitedBody(request, MAX_BODY_BYTES);
  } catch {
    return NextResponse.json({ error: "Webhook boyutu sınırı aşıldı." }, { status: 413 });
  }
  const expectedSignature = `sha256=${createHmac("sha256", appSecret).update(rawBody, "utf8").digest("hex")}`;
  if (!safeEqual(signature.toLowerCase(), expectedSignature)) return NextResponse.json({ error: "Webhook imzası doğrulanamadı." }, { status: 401 });

  try {
    const payload: unknown = JSON.parse(rawBody);
    if (!payload || typeof payload !== "object" || Array.isArray(payload) || (payload as Record<string, unknown>).object !== "whatsapp_business_account") {
      return NextResponse.json({ error: "Webhook biçimi geçersiz." }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: "Webhook JSON biçimi geçersiz." }, { status: 400 });
  }

  return NextResponse.json({ received: true });
}
