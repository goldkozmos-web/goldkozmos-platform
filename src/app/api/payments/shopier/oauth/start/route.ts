import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { resolveAdminRequest } from "../../../../../../lib/admin/auth.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const redirectUri = "https://goldkozmos.com/api/payments/shopier/oauth/callback";

export async function GET(request: Request) {
  const { access } = await resolveAdminRequest(request);
  if (access.status !== "ok") return NextResponse.json({ error: "Bu bağlantıyı yalnızca site yöneticisi başlatabilir." }, { status: 401 });
  const clientId = process.env.SHOPIER_CLIENT_ID?.trim();
  if (!clientId) return NextResponse.json({ error: "Shopier uygulaması henüz yapılandırılmadı." }, { status: 503 });

  const state = randomBytes(32).toString("hex");
  const authorizeUrl = new URL("https://shopier.com/m/login.php");
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl, 302);
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set("shopier_oauth_state", state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api/payments/shopier/oauth/callback",
    maxAge: 600,
  });
  return response;
}
