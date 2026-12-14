"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import "@/styles/gia-assistant.css";

type GiaTurn = { role: "user" | "assistant"; content: string };

const welcome: GiaTurn = {
  role: "assistant",
  content: "Merhaba, ben GİA; Goldkozmos’un yapay zekâ asistanıyım. Çalışmaları ve site içeriklerini keşfetmene yardımcı olabilirim. Nereden başlamak istersin?",
};

const suggestions = ["Hangi çalışmalar var?", "Aşk Rezonansı nedir?", "Tarot açılımlarını anlat"];

export default function GiaAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [turns, setTurns] = useState<GiaTurn[]>([welcome]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const hidden = pathname === "/goldlink" || /^\/(admin|panel|auth)(\/|$)/.test(pathname);

  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/gia", { signal: controller.signal, cache: "no-store" })
      .then((response) => response.json())
      .then((data: { ready?: boolean }) => setConfigured(data.ready === true))
      .catch(() => setConfigured(false));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (open && !hidden) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open, hidden]);

  useEffect(() => {
    if (!open) return;
    bottom.current?.scrollIntoView({ block: "end" });
  }, [turns, busy, open]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  if (hidden) return null;

  function close() {
    setOpen(false);
  }

  async function send(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const text = (preset ?? draft).trim();
    if (!text || busy || configured === false) return;
    const nextTurns: GiaTurn[] = [...turns, { role: "user", content: text }];
    setTurns(nextTurns);
    setDraft("");
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/gia", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: nextTurns.slice(-10) }),
      });
      const data = (await response.json()) as { answer?: string; error?: string };
      if (!response.ok || !data.answer) throw new Error(data.error || "Yanıt alınamadı.");
      setTurns((current) => [...current, { role: "assistant", content: data.answer! }]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "GİA’ya şu an ulaşılamıyor.");
    } finally {
      setBusy(false);
      field.current?.focus();
    }
  }

  function reset() {
    setTurns([welcome]);
    setError("");
    setDraft("");
  }

  return (
    <>
      <button className="giaTrigger" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label="GİA yapay zekâ asistanını aç">
        <span className="giaTriggerIcon" aria-hidden="true">✦</span>
        <span>GİA’ya sor</span>
        <span className="giaTriggerSpark" aria-hidden="true">✧</span>
      </button>
      <dialog
        ref={dialog}
        className="giaDialog"
        aria-labelledby="gia-title"
        onCancel={close}
        onClick={(event) => { if (event.target === dialog.current) close(); }}
      >
        <header className="giaHeader">
          <div className="giaHeaderGlow" aria-hidden="true" />
          <div className="giaIdentityMark" aria-hidden="true">G<span>✦</span></div>
          <div className="giaIdentityText">
            <small>GOLDKOZMOS · YAPAY ZEKÂ ASİSTANI</small>
            <h2 id="gia-title">GİA ile keşfet.</h2>
            <p className={configured === false ? "isPreparing" : "isReady"}><i aria-hidden="true" /> {configured === false ? "Bağlantı hazırlanıyor" : configured === null ? "Bağlanıyor" : "Çevrimiçi asistan"}</p>
          </div>
          <div className="giaHeaderActions">
            <button type="button" onClick={reset} aria-label="Sohbeti temizle" title="Sohbeti temizle">↻</button>
            <button type="button" onClick={close} aria-label="GİA’yı kapat">×</button>
          </div>
        </header>
        <section className="giaChatLog" role="log" aria-label="GİA sohbeti" aria-live="polite">
          {turns.map((turn, index) => (
            <article className={`giaBubble ${turn.role}`} key={`${index}-${turn.role}`}>
              {turn.role === "assistant" && <small>GİA</small>}
              <p>{turn.content}</p>
            </article>
          ))}
          {busy && <div className="giaTyping" role="status"><i /><i /><i /><span>GİA yazıyor</span></div>}
          <div ref={bottom} />
        </section>
        {turns.length === 1 && (
          <div className="giaSuggestions" aria-label="Örnek sorular">
            {suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => void send(undefined, suggestion)} disabled={configured !== true}>{suggestion}</button>)}
          </div>
        )}
        {configured === false && <p className="giaSetupNotice" role="status">GİA hazırlanıyor. Yapay zekâ bağlantısı tamamlandığında burada sorularını yanıtlayacak.</p>}
        {error && <p className="giaError" role="alert">{error}</p>}
        <form className="giaComposer" onSubmit={(event) => void send(event)}>
          <label className="giaSrOnly" htmlFor="gia-message">GİA’ya mesaj yaz</label>
          <textarea
            ref={field}
            id="gia-message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={1200}
            rows={2}
            placeholder="Aklındaki soruyu yaz…"
            disabled={configured !== true || busy}
          />
          <button type="submit" disabled={configured !== true || busy || !draft.trim()} aria-label="Mesajı gönder">↗</button>
          <small>GİA yapay zekâdır. Mesajın yanıt için yapay zekâ sağlayıcısına iletilir; sohbet geçmişi bu sitede saklanmaz.</small>
        </form>
      </dialog>
    </>
  );
}
