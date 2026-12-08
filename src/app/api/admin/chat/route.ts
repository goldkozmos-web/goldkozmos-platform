import { NextResponse } from "next/server";
import { resolveAdminRequest } from "@/lib/admin/auth.server";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
const uuid = /^[a-f0-9-]{36}$/i;
export async function GET(request: Request) {
 const { access, client } = await resolveAdminRequest(request);
 if (access.status !== "ok" || !client) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401, headers });
 const id = new URL(request.url).searchParams.get("thread");
 if (id) {
  if (!uuid.test(id)) return NextResponse.json({ error: "Geçersiz sohbet." }, { status: 400, headers });
  const marked = await client.rpc("chat_admin_mark_read", { p_thread: id });
  if (marked.error) return NextResponse.json({ error: "Sohbet okundu olarak işaretlenemedi. Veritabanı güncellemesi gerekli olabilir." }, { status: 503, headers });
  const { data, error } = await client.from("chat_messages").select("id,sender,body,created_at,read_at").eq("thread_id",id).order("created_at",{ascending:false}).order("id",{ascending:false}).limit(200);
  if (error) return NextResponse.json({ error: "Mesajlar yüklenemedi." }, { status: 503, headers });
  return NextResponse.json({ messages: (data ?? []).reverse() }, { headers });
 }
 const { data, error } = await client.from("chat_threads").select("id,name,updated_at,unread,is_important").order("is_important",{ascending:false}).order("updated_at",{ascending:false}).limit(100);
 if (error) return NextResponse.json({ error: "Sohbetler yüklenemedi." }, { status: 503, headers });
 const threads = data ?? [];
 if (!threads.length) return NextResponse.json({ threads }, { headers });
 const latest = await client.from("chat_messages").select("thread_id,sender,body,created_at").in("thread_id",threads.map((thread) => thread.id)).order("created_at",{ascending:false}).order("id",{ascending:false}).limit(100);
 if (latest.error) return NextResponse.json({ error: "Sohbet önizlemeleri yüklenemedi." }, { status: 503, headers });
 const latestByThread = new Map<string, { sender: "visitor" | "admin"; body: string; created_at: string }>();
 for (const message of latest.data ?? []) if (!latestByThread.has(message.thread_id)) latestByThread.set(message.thread_id, message);
 return NextResponse.json({ threads: threads.map((thread) => ({ ...thread, ...(() => { const message = latestByThread.get(thread.id); return message ? { last_message: message.body, last_sender: message.sender, last_message_at: message.created_at } : {}; })() })) }, { headers });
}
export async function POST(request: Request) {
 if (request.headers.get("origin") !== new URL(request.url).origin) return NextResponse.json({ error: "Geçersiz kaynak." }, { status: 403, headers });
 const { access, client } = await resolveAdminRequest(request);
 if (access.status !== "ok" || !client) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401, headers });
 const raw = await request.json().catch(() => null);
 if (typeof raw?.thread !== "string" || !uuid.test(raw.thread) || typeof raw.body !== "string" || !raw.body.trim() || raw.body.length > 2000 || typeof raw.requestId !== "string" || !uuid.test(raw.requestId)) return NextResponse.json({ error: "Mesajını kontrol et." }, { status: 400, headers });
 const { error } = await client.rpc("chat_admin_reply", { p_thread: raw.thread, p_body: raw.body.trim(), p_request: raw.requestId });
 if (error) return NextResponse.json({ error: "Cevap gönderilemedi." }, { status: 503, headers });
 return NextResponse.json({ ok: true }, { headers });
}

export async function DELETE(request: Request) {
 if (request.headers.get("origin") !== new URL(request.url).origin) return NextResponse.json({ error: "Geçersiz kaynak." }, { status: 403, headers });
 const { access, client } = await resolveAdminRequest(request);
 if (access.status !== "ok" || !client) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401, headers });
 const raw = await request.json().catch(() => null);
 if (typeof raw?.thread !== "string" || !uuid.test(raw.thread)) return NextResponse.json({ error: "Sohbeti kontrol et." }, { status: 400, headers });
 if (typeof raw.message === "string" && uuid.test(raw.message)) {
  const { error } = await client.rpc("chat_admin_delete_message", { p_thread: raw.thread, p_message: raw.message });
  if (error) return NextResponse.json({ error: "Mesaj silinemedi." }, { status: 503, headers });
 } else {
  const { error } = await client.rpc("chat_admin_delete_thread", { p_thread: raw.thread });
  if (error) return NextResponse.json({ error: "Sohbet silinemedi." }, { status: 503, headers });
 }
 return NextResponse.json({ ok: true }, { headers });
}

export async function PATCH(request: Request) {
 if (request.headers.get("origin") !== new URL(request.url).origin) return NextResponse.json({ error: "Geçersiz kaynak." }, { status: 403, headers });
 const { access, client } = await resolveAdminRequest(request);
 if (access.status !== "ok" || !client) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401, headers });
 const raw = await request.json().catch(() => null);
 if (typeof raw?.thread !== "string" || !uuid.test(raw.thread)) return NextResponse.json({ error: "Sohbeti kontrol et." }, { status: 400, headers });
 if (raw.action === "unread") {
  const { error } = await client.rpc("chat_admin_mark_unread", { p_thread: raw.thread });
  if (error) return NextResponse.json({ error: "Sohbet okunmadı olarak işaretlenemedi." }, { status: 503, headers });
 } else if (raw.action === "important" && typeof raw.important === "boolean") {
  const { error } = await client.rpc("chat_admin_set_important", { p_thread: raw.thread, p_important: raw.important });
  if (error) return NextResponse.json({ error: "Önemli işareti güncellenemedi." }, { status: 503, headers });
 } else return NextResponse.json({ error: "İşlemi kontrol et." }, { status: 400, headers });
 return NextResponse.json({ ok: true }, { headers });
}

