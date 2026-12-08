"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatThread } from "@/lib/chat/types";
import { chatDayKey, formatChatDay, formatChatListDate, formatChatTime } from "@/lib/chat/format";
import "@/styles/site-chat.css";

async function readJson(response: Response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Sohbet yüklenemedi.");
  return data;
}

export default function AdminChatDesk({ embedded = false }: { embedded?: boolean }) {
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [selected, setSelected] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [body, setBody] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState("");
  const bottom = useRef<HTMLDivElement>(null);
  const requestId = useRef<string | null>(null);
  const activeThread = threads.find((thread) => thread.id === selected);

  const refresh = useCallback(async (signal?: AbortSignal) => {
    const list = await readJson(await fetch("/api/admin/chat", { signal, cache: "no-store" }));
    setThreads(list.threads ?? []);
    if (!selected) return;
    const detail = await readJson(await fetch(`/api/admin/chat?thread=${selected}`, { signal, cache: "no-store" }));
    setMessages(detail.messages ?? []);
  }, [selected]);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    const poll = async () => {
      if (document.visibilityState !== "visible" || pending) return;
      pending = true;
      try { await refresh(controller.signal); setError(""); }
      catch (cause) { if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Bağlantı kurulamadı."); }
      finally { pending = false; }
    };
    void poll();
    const timer = window.setInterval(() => void poll(), 4000);
    document.addEventListener("visibilitychange", poll);
    return () => { controller.abort(); window.clearInterval(timer); document.removeEventListener("visibilitychange", poll); };
  }, [refresh]);

  const lastMessageId = messages.at(-1)?.id;
  useEffect(() => { bottom.current?.scrollIntoView({ block: "nearest" }); }, [lastMessageId]);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !selected || !body.trim()) return;
    setBusy(true); setError(""); requestId.current ??= crypto.randomUUID();
    try {
      await readJson(await fetch("/api/admin/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ thread: selected, body, requestId: requestId.current }) }));
      setBody(""); requestId.current = null; await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Yanıt gönderilemedi."); }
    finally { setBusy(false); }
  }

  async function deleteMessage(message: ChatMessage) {
    if (!selected || deleting || !window.confirm("Bu mesajı senden ve ziyaretçiden kalıcı olarak silmek istiyor musun?")) return;
    setDeleting(message.id); setError("");
    try {
      await readJson(await fetch("/api/admin/chat", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ thread: selected, message: message.id }) }));
      await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Mesaj silinemedi."); }
    finally { setDeleting(""); }
  }

  const filteredThreads = threads.filter((thread) => thread.name.toLocaleLowerCase("tr").includes(search.toLocaleLowerCase("tr")) || thread.last_message?.toLocaleLowerCase("tr").includes(search.toLocaleLowerCase("tr")));

  return <section className={`adminChatDesk adminInbox${embedded ? " adminInboxEmbedded" : ""}`}>
    {!embedded && <header className="adminInboxHeading"><p className="adminSectionLabel">CANLI SOHBET</p><h2>Gelen kutusu</h2><p className="adminHint">Ziyaretçilerinin mesajlarını yanıtla.</p></header>}
    <div className={`adminChatLayout adminInboxLayout ${selected ? "hasSelection" : ""}`}>
      <aside className="adminInboxList" aria-label="Sohbet listesi">
        <div className="adminInboxListHeading"><div><strong>Mesajlar</strong><span>{threads.length} sohbet</span></div><span className="adminInboxLive"><i/> Canlı</span></div>
        <label className="adminInboxSearch"><span aria-hidden="true">⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Sohbetlerde ara" aria-label="Sohbetlerde ara"/></label>
        <div className="adminInboxThreads">
          {!filteredThreads.length && <p className="adminInboxEmpty">{threads.length ? "Eşleşen sohbet bulunamadı." : "Henüz mesaj yok."}</p>}
          {filteredThreads.map((thread) => <button className="adminInboxThread" type="button" key={thread.id} disabled={busy || Boolean(deleting)} aria-pressed={selected === thread.id} onClick={() => { setSelected(thread.id); setMessages([]); setBody(""); setError(""); requestId.current = null; }}>
            <span className="adminInboxAvatar" aria-hidden="true">{thread.name.trim().slice(0, 1).toLocaleUpperCase("tr") || "Z"}</span>
            <span className="adminInboxThreadCopy"><span className="adminInboxThreadTop"><strong>{thread.name || "Ziyaretçi"}</strong><time dateTime={thread.last_message_at || thread.updated_at}>{formatChatListDate(thread.last_message_at || thread.updated_at)}</time></span><span className="adminInboxPreview">{thread.last_sender === "admin" ? "Sen: " : ""}{thread.last_message || "Henüz mesaj yok"}</span></span>
            {thread.unread > 0 && <span className="adminInboxUnread" aria-label={`${thread.unread} okunmamış mesaj`}>{thread.unread > 99 ? "99+" : thread.unread}</span>}
          </button>)}
        </div>
      </aside>

      <main className="adminInboxConversation" aria-label={activeThread ? `${activeThread.name} ile sohbet` : "Sohbet ayrıntısı"}>
        {activeThread ? <>
          <div className="adminInboxConversationHead"><button className="adminInboxBack" type="button" onClick={() => { setSelected(""); setMessages([]); setError(""); }} aria-label="Gelen kutusuna dön">‹ <span>Gelen kutusu</span></button><span className="adminInboxAvatar" aria-hidden="true">{activeThread.name.trim().slice(0, 1).toLocaleUpperCase("tr") || "Z"}</span><div><strong>{activeThread.name || "Ziyaretçi"}</strong><small>Canlı sohbet · İstanbul saati</small></div><i className="adminInboxLiveDot" aria-label="Sohbet güncel"/></div>
          <div className="adminInboxMessages siteChatMessages" role="log" aria-live="polite" aria-label={`${activeThread.name} mesajları`}>
            {!messages.length && <p className="adminInboxEmpty">Bu sohbette henüz mesaj yok.</p>}
            {messages.map((message, index) => {
              const previous = messages[index - 1];
              const showDay = !previous || chatDayKey(previous.created_at) !== chatDayKey(message.created_at);
              return <div className="adminInboxMessageWrap" key={message.id}>
                {showDay && <div className="adminInboxDay"><span>{formatChatDay(message.created_at)}</span></div>}
                <article className={`siteChatBubble ${message.sender === "admin" ? "visitor" : "admin"} adminInboxBubble`}>
                  <small>{message.sender === "admin" ? "Sen" : activeThread.name || "Ziyaretçi"}</small><p>{message.body}</p>
                  <div className="adminInboxMessageMeta"><time dateTime={message.created_at}>{formatChatTime(message.created_at)}</time>{message.sender === "admin" && <span className={message.read_at ? "isRead" : ""}>{message.read_at ? "Okundu" : "Gönderildi"}</span>}<button type="button" aria-label="Mesajı iki taraftan sil" title="İki taraftan sil" disabled={Boolean(deleting)} onClick={() => void deleteMessage(message)}>{deleting === message.id ? "…" : "Sil"}</button></div>
                </article>
              </div>;
            })}<div ref={bottom}/>
          </div>
          <form className="adminInboxReply" onSubmit={send}><label htmlFor="admin-chat-reply">Yanıtın</label><textarea id="admin-chat-reply" value={body} onChange={(event) => { setBody(event.target.value); requestId.current = null; }} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} rows={3} maxLength={2000} disabled={busy} required placeholder={`${activeThread.name} kişisine mesaj yaz…`}/><div><small>Enter ile gönder · Shift + Enter ile yeni satır</small><button disabled={busy || !body.trim()} type="submit">{busy ? "Gönderiliyor…" : "Yanıtla ↗"}</button></div></form>
        </> : <div className="adminInboxNoSelection"><span aria-hidden="true">✦</span><h3>Sohbeti seç</h3><p>Gelen kutusundan bir kişiyi seçerek konuşmayı aç.</p></div>}
      </main>
    </div>
    {error && <p role="alert" className="siteChatError adminInboxError">{error}</p>}
  </section>;
}
