import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { createSupabaseServiceClient } from "./supabase/service";

const TOKEN_ENDPOINT = "https://api.shopier.com:8443/v1/oauth2/token";
const TOKEN_ROW_ID = "primary";

type ShopierOAuthTokenResponse = {
  access_token?: unknown;
  refresh_token?: unknown;
  expires_in?: unknown;
  token_type?: unknown;
};

type StoredTokens = {
  encrypted_access_token: string;
  encrypted_refresh_token: string;
  access_expires_at: string;
};

function serviceClient() {
  const client = createSupabaseServiceClient(process.env.GROUP_EVENT_SUPABASE_SECRET_KEY?.trim());
  if (!client) throw new Error("Shopier token deposu yapılandırılmadı.");
  return client;
}

function encryptionKey() {
  const value = process.env.SHOPIER_TOKEN_ENCRYPTION_KEY?.trim() ?? "";
  if (!/^[a-f0-9]{64}$/i.test(value)) throw new Error("Shopier token şifreleme anahtarı yapılandırılmadı.");
  return Buffer.from(value, "hex");
}

function encrypt(value: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64");
}

function decrypt(value: string) {
  const input = Buffer.from(value, "base64");
  if (input.length < 29) throw new Error("Shopier token kaydı okunamadı.");
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), input.subarray(0, 12));
  decipher.setAuthTag(input.subarray(12, 28));
  return Buffer.concat([decipher.update(input.subarray(28)), decipher.final()]).toString("utf8");
}

function validTokenResponse(value: unknown): value is ShopierOAuthTokenResponse & { access_token: string; refresh_token: string; expires_in: number } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const token = value as ShopierOAuthTokenResponse;
  return typeof token.access_token === "string" && token.access_token.length > 10 &&
    typeof token.refresh_token === "string" && token.refresh_token.length > 10 &&
    Number.isSafeInteger(token.expires_in) && Number(token.expires_in) > 0 && Number(token.expires_in) <= 259_200;
}

export async function saveShopierOAuthTokens(value: unknown) {
  if (!validTokenResponse(value)) throw new Error("Shopier erişim anahtarı yanıtı geçersiz.");
  const client = serviceClient();
  const accessExpiresAt = new Date(Date.now() + value.expires_in * 1000).toISOString();
  const { error } = await client.from("shopier_oauth_tokens").upsert({
    id: TOKEN_ROW_ID,
    encrypted_access_token: encrypt(value.access_token),
    encrypted_refresh_token: encrypt(value.refresh_token),
    access_expires_at: accessExpiresAt,
    refresh_locked_until: null,
    updated_at: new Date().toISOString(),
  });
  if (error) throw new Error("Shopier erişim anahtarları güvenli biçimde kaydedilemedi.");
}

async function readStoredTokens() {
  const client = serviceClient();
  const { data, error } = await client.from("shopier_oauth_tokens")
    .select("encrypted_access_token,encrypted_refresh_token,access_expires_at")
    .eq("id", TOKEN_ROW_ID)
    .maybeSingle();
  if (error) throw new Error("Shopier erişim anahtarları okunamadı.");
  return data as StoredTokens | null;
}

export async function hasShopierOAuthConnection() {
  try {
    const tokens = await readStoredTokens();
    return !!tokens?.encrypted_access_token && !!tokens.encrypted_refresh_token;
  } catch {
    return false;
  }
}

async function refreshTokens(refreshToken: string) {
  const clientId = process.env.SHOPIER_CLIENT_ID?.trim();
  const clientSecret = process.env.SHOPIER_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) throw new Error("Shopier OAuth uygulama kimlik bilgileri eksik.");
  const form = new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken, client_id: clientId, client_secret: clientSecret });
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`Shopier token yenileme başarısız (${response.status}).`);
  const token = await response.json() as unknown;
  if (!validTokenResponse(token)) throw new Error("Shopier token yenileme yanıtı geçersiz.");
  return token;
}

export async function getShopierOAuthAccessToken() {
  let stored = await readStoredTokens();
  if (!stored) throw new Error("Shopier hesabı henüz OAuth ile bağlanmadı.");
  if (Date.parse(stored.access_expires_at) > Date.now() + 60_000) return decrypt(stored.encrypted_access_token);

  const client = serviceClient();
  const now = new Date();
  const { data: claimed, error: claimError } = await client.rpc("shopier_oauth_claim_refresh", {
    p_now: now.toISOString(),
    p_lock_until: new Date(now.getTime() + 20_000).toISOString(),
  });
  if (claimError) throw new Error("Shopier token yenileme kilidi alınamadı.");
  if (claimed !== true) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      await new Promise(resolve => setTimeout(resolve, 300));
      stored = await readStoredTokens();
      if (stored && Date.parse(stored.access_expires_at) > Date.now() + 60_000) return decrypt(stored.encrypted_access_token);
    }
    throw new Error("Shopier erişim anahtarı yenileniyor; webhook daha sonra tekrar denenebilir.");
  }

  try {
    stored = await readStoredTokens();
    if (!stored) throw new Error("Shopier token kaydı bulunamadı.");
    if (Date.parse(stored.access_expires_at) > Date.now() + 60_000) return decrypt(stored.encrypted_access_token);
    await saveShopierOAuthTokens(await refreshTokens(decrypt(stored.encrypted_refresh_token)));
    const updated = await readStoredTokens();
    if (!updated) throw new Error("Shopier token yenilemesi kaydedilemedi.");
    return decrypt(updated.encrypted_access_token);
  } finally {
    await client.rpc("shopier_oauth_release_refresh");
  }
}

export async function exchangeShopierAuthorizationCode(code: string) {
  const clientId = process.env.SHOPIER_CLIENT_ID?.trim();
  const clientSecret = process.env.SHOPIER_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) throw new Error("Shopier OAuth uygulama kimlik bilgileri eksik.");
  const form = new URLSearchParams({ grant_type: "authorization_code", code, client_id: clientId, client_secret: clientSecret });
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`Shopier yetkilendirme kodu alınamadı (${response.status}).`);
  const token = await response.json() as unknown;
  await saveShopierOAuthTokens(token);
}
