import { NextResponse } from "next/server";
import { shopierAppointmentAutomationReady } from "../../../../../lib/shopier-appointments";
import { hasShopierOAuthConnection } from "../../../../../lib/shopier-oauth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const productId = new URL(request.url).searchParams.get("productId") ?? "";
  const oauthConnected = await hasShopierOAuthConnection();
  return NextResponse.json({ ready: shopierAppointmentAutomationReady(productId, oauthConnected) }, { headers: { "Cache-Control": "no-store" } });
}
