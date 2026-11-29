export type AppointmentProduct = { id: string; title: string; amountKurus: number };

const knownProducts: Record<string, AppointmentProduct> = {
  "51495859": { id: "51495859", title: "Aşk Rezonansı · 5 Günlük Yoğun Çalışma", amountKurus: 700_000 },
  "53443323": { id: "53443323", title: "Ayrılık Şifası · Grup Çalışması", amountKurus: 30_000 },
};

export const knownAppointmentProductIds = Object.keys(knownProducts);

export function getAppointmentProductMap(raw = process.env.SHOPIER_APPOINTMENT_PRODUCTS) {
  const products = { ...knownProducts };
  if (!raw?.trim()) return products;
  let custom: unknown;
  try { custom = JSON.parse(raw); } catch { throw new Error("SHOPIER_APPOINTMENT_PRODUCTS JSON biçiminde olmalı."); }
  if (!custom || typeof custom !== "object" || Array.isArray(custom)) throw new Error("Shopier hizmet ürün eşlemesi geçersiz.");
  for (const [id, value] of Object.entries(custom)) {
    if (!/^[0-9]{1,30}$/.test(id) || !value || typeof value !== "object" || Array.isArray(value)) throw new Error("Shopier hizmet ürün eşlemesi geçersiz.");
    const row = value as Record<string, unknown>;
    if (typeof row.title !== "string" || row.title.trim().length < 2 || row.title.trim().length > 160 || !Number.isSafeInteger(row.amountKurus) || Number(row.amountKurus) <= 0) throw new Error("Shopier hizmet adı veya sabit ücreti geçersiz.");
    products[id] = { id, title: row.title.trim(), amountKurus: Number(row.amountKurus) };
  }
  return products;
}

export function normalizeAppointmentPhone(value: unknown) {
  if (typeof value !== "string") return null;
  let digits = value.replace(/[^0-9]/g, "");
  if (/^05\d{9}$/.test(digits)) digits = `9${digits}`;
  else if (/^5\d{9}$/.test(digits)) digits = `90${digits}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

export function shopierAppointmentAutomationReady(productId: string, oauthConnected = false) {
  const products = getAppointmentProductMap();
  return process.env.SHOPIER_APPOINTMENT_AUTOMATION_ENABLED === "true" &&
    process.env.SHOPIER_WEBHOOK_CONFIGURED === "true" && !!products[productId] &&
    !!process.env.SHOPIER_CLIENT_ID && !!process.env.SHOPIER_CLIENT_SECRET &&
    !!process.env.SHOPIER_TOKEN_ENCRYPTION_KEY && !!process.env.SHOPIER_WEBHOOK_TOKEN && oauthConnected &&
    !!process.env.GROUP_EVENT_SUPABASE_SECRET_KEY && (process.env.GROUP_EVENT_RATE_SECRET?.length ?? 0) >= 32 &&
    !!process.env.WHATSAPP_ACCESS_TOKEN && /^\d+$/.test(process.env.WHATSAPP_PHONE_NUMBER_ID ?? "") &&
    /^v\d+\.\d+$/.test(process.env.WHATSAPP_GRAPH_VERSION ?? "") &&
    /^[a-z0-9_]+$/.test(process.env.WHATSAPP_APPOINTMENT_CUSTOMER_TEMPLATE ?? "") &&
    /^[a-z0-9_]+$/.test(process.env.WHATSAPP_APPOINTMENT_OWNER_TEMPLATE ?? "") &&
    process.env.WHATSAPP_APPOINTMENT_TEMPLATES_READY === "true" &&
    /^[1-9]\d{9,14}$/.test(process.env.WHATSAPP_APPOINTMENT_OWNER_PHONE ?? "");
}
