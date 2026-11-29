import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Shopier order handling stays manual for now. Acknowledge callbacks so
 * Shopier does not retry, but do not persist buyer details or send messages.
 */
export async function POST() {
  return NextResponse.json({ received: true, followUp: "manual" });
}
