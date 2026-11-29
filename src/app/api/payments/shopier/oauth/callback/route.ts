import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { resolveAdminRequest } from "../../../../../../lib/admin/auth.server";
import { exchangeShopierAuthorizationCode } from "../../../../../../lib/shopier-oauth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function stateCookie(request: Request) {
  const value = request.headers.get("cookie")?.split(";").map(part => part.trim()).find(part => part.startsWith("shopier_oauth_state="))?.slice("shopier_oauth_state=".length);
  return value ? decodeURIComponent(value) : "";
}

function safeStateMatches(expected: string, received: string) {
  if (!/^[a-f0-9]{64}$/i.test(expected) || !/^[a-f0-9]{64}$/i.test(received)) return false;
  return timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(received, "hex"));
}

function responseWithCookie(request: Request, path: string, connected: boolean, status = 303) {
  const target = new URL(path, request.url);
  if (connected) target.searchParams.set("shopier", "connected");
  const response = NextResponse.redirect(target, status);
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set("shopier_oauth_state", "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api/payments/shopier/oauth/callback",
    maxAge: 0,
  });
  return response;
}

export async function GET(request: Request) {
  const { access } = await resolveAdminRequest(request);
  if (access.status !== "ok") return NextResponse.json({ error: "Shopier bağlantısını başlatan yönetici oturumu doğrulanamadı." }, { status: 401 });

  const url = new URL(request.url);
  const code = url.searchParams.get("code") ?? "";
  const receivedState = url.searchParams.get("state") ?? "";
  const expectedState = stateCookie(request);
  if (!safeStateMatches(expectedState, receivedState)) return NextResponse.json({ error: "Shopier yetkilendirme durumu doğrulanamadı. Bağlantıyı yeniden başlat." }, { status: 400 });
  if (url.searchParams.has("error")) return responseWithCookie(request, "/", false);
  // Shopier currently returns a long hexadecimal authorization code. Keep a
  // bounded printable-ASCII check, but do not reject valid codes at 512 chars.
  if (!/^[\x21-\x7E]{4,4096}$/.test(code)) return NextResponse.json({ error: "Shopier yetkilendirme kodu geçersiz." }, { status: 400 });

  try {
    await exchangeShopierAuthorizationCode(code);
    return responseWithCookie(request, "/", true);
  } catch {
    return NextResponse.json({ error: "Shopier hesabı bağlanamadı. Ayarları kontrol edip yeniden dene." }, { status: 503 });
  }
}
