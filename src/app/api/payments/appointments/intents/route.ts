import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { createSupabaseServiceClient } from "../../../../../lib/supabase/service";
import { requireSameOrigin, readLimitedBody } from "../../../../../lib/group-events/server";
import { getAppointmentProductMap, normalizeAppointmentPhone, shopierAppointmentAutomationReady } from "../../../../../lib/shopier-appointments";
import { hasShopierOAuthConnection } from "../../../../../lib/shopier-oauth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONSENT_VERSION = "appointment-whatsapp-confirmation-2026-11-28-v1";

export async function POST(request: Request) {
  try { requireSameOrigin(request); }
  catch { return NextResponse.json({ error: "Güvenli form kaynağı doğrulanamadı." }, { status: 403 }); }

  let input: unknown;
  try { input = JSON.parse(await readLimitedBody(request, 4_000)); }
  catch { return NextResponse.json({ error: "Form bilgilerini kontrol edip tekrar dene." }, { status: 400 }); }
  if (!input || typeof input !== "object" || Array.isArray(input)) return NextResponse.json({ error: "Form bilgileri geçersiz." }, { status: 400 });
  const body = input as Record<string, unknown>;
  const productId = typeof body.productId === "string" ? body.productId : "";
  const product = getAppointmentProductMap()[productId];
  const name = typeof body.fullName === "string" ? body.fullName.trim().replace(/\s+/g, " ") : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = normalizeAppointmentPhone(body.phone);
  const oauthConnected = await hasShopierOAuthConnection();
  if (!product || !shopierAppointmentAutomationReady(productId, oauthConnected)) return NextResponse.json({ error: "Ödeme sonrası otomatik doğrulama henüz bu ürün için etkin değil. Lütfen WhatsApp üzerinden randevu talebi oluştur." }, { status: 503 });
  if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !phone) return NextResponse.json({ error: "Adını, geçerli e-posta adresini ve WhatsApp telefon numaranı kontrol et." }, { status: 400 });
  if (body.whatsappConsent !== true) return NextResponse.json({ error: "Ödeme ve randevu bilgilendirmelerini WhatsApp’tan alabilmek için açık iznini işaretlemen gerekiyor." }, { status: 400 });

  const client = createSupabaseServiceClient(process.env.GROUP_EVENT_SUPABASE_SECRET_KEY?.trim());
  if (!client) return NextResponse.json({ error: "Güvenli kayıt sistemi şu an kullanılamıyor." }, { status: 503 });

  try {
    const now = new Date().toISOString();
    const hour = Math.floor(Date.now() / 3_600_000);
    const ip = (request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
    const bucket = createHmac("sha256", process.env.GROUP_EVENT_RATE_SECRET!).update(`${hour}:${ip}`).digest("hex");
    const { data: allowed, error: rateError } = await client.rpc("shopier_appointment_take_rate_limit", { p_bucket: bucket, p_limit: 8, p_expires_at: new Date((hour + 1) * 3_600_000).toISOString() });
    if (rateError) throw new Error("Başvuru sınırı kontrol edilemedi.");
    if (allowed !== true) return NextResponse.json({ error: "Çok fazla deneme yapıldı. Lütfen daha sonra tekrar dene." }, { status: 429 });
    await client.from("shopier_appointment_intents").delete().lt("expires_at", now).eq("status", "pending");
    const { data, error } = await client.from("shopier_appointment_intents").insert({
      product_id: product.id,
      product_title: product.title,
      amount_kurus: product.amountKurus,
      full_name: name,
      email,
      phone,
      whatsapp_opt_in_at: now,
      consent_version: CONSENT_VERSION,
    }).select("id").single();
    if (error || !data) throw new Error("Kayıt oluşturulamadı.");
    return NextResponse.json({ intentId: data.id, productTitle: product.title }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Ödeme öncesi güvenli kayıt oluşturulamadı; lütfen biraz sonra tekrar dene." }, { status: 503 });
  }
}
