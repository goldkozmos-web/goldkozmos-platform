"use client";
import { useState } from "react";
import AdminVisitorDuration from "./AdminVisitorDuration";

import { formatAdminCount } from "../../lib/admin/access";
import type { AdminOverviewMetric } from "../../lib/admin/load";
import { useAdminLive } from "./AdminLiveProvider";
import AdminVisitChart from "./AdminVisitChart";
import AdminVisitHistory from "./AdminVisitHistory";

export default function AdminOverview({
  metrics,
}: {
  metrics: AdminOverviewMetric[];
}) {
  const { live } = useAdminLive();
  const [historyOpen, setHistoryOpen] = useState(false);
  const rows = live?.metrics ?? metrics;
  const liveNow = (live?.visitors ?? []).filter((visitor) => visitor.live);
  const quickLinks = [
    { label: "Üyeler", href: "/admin/kullanicilar", id: "members", hint: "Üye listesini aç" },
    { label: "Mesajlar", href: "/admin/mesajlar", id: "whatsapp", hint: "Gelen mesajlara bak" },
    { label: "Randevular", href: "/admin/randevular", id: "appointments", hint: "Randevuları yönet" },
    { label: "Satışlar", href: "/admin/satin-almalar", id: "purchases", hint: "Shopier geçişlerini gör" },
  ] as const;

  return (
    <div className="adminStack">
      <section className="adminPanel" aria-label="Bugünün özeti">
        <header className="adminPanelHead">
          <div>
            <h2>Yönetim özeti</h2>
            <p className="adminSectionLabel">Günlük hareketler ve hızlı işlemler</p>
          </div>
        </header>
        <nav className="adminQuickLinks" aria-label="Yönetim hızlı erişim">
          {quickLinks.map((item) => {
            const count = rows.find((metric) => metric.id === item.id)?.value ?? 0;
            return (
              <a href={item.href} key={item.id}>
                <span><strong>{item.label}</strong><small>{item.hint}</small></span>
                <b>{formatAdminCount(count)}</b>
                <i aria-hidden="true">↗</i>
              </a>
            );
          })}
        </nav>
      </section>

      <section className="adminPanel">
        <header className="adminPanelHead">
          <div>
            <h2>Şu an sitede</h2>
            <p className="adminSectionLabel">{liveNow.filter((person) => person.isMember).length} aktif üye · {liveNow.filter((person) => !person.isMember).length} ziyaretçi</p>
          </div>
          <div className="adminOverviewHistoryActions">
            <span className={`adminBadge${liveNow.length ? " isLive" : ""}`}>{formatAdminCount(liveNow.length)}</span>
            {liveNow.length > 0 ? <button type="button" className="adminQuietButton" aria-expanded={historyOpen} aria-controls="admin-visit-history" onClick={() => setHistoryOpen((open) => !open)}>{historyOpen ? "Geçmişi kapat" : "Geçmiş hareketler"}</button> : null}
          </div>
        </header>
        {liveNow.length === 0 ? (
          <button type="button" className="adminQuiet adminQuietButton adminOverviewHistoryTrigger" aria-expanded={historyOpen} aria-controls="admin-visit-history" onClick={() => setHistoryOpen((open) => !open)}>
            <strong>Şu anda aktif ziyaretçi yok</strong>
            <span>{historyOpen ? "Geçmiş hareketleri gizle ↑" : "Geçmiş ziyaretleri ve tıklamaları görmek için dokun ↓"}</span>
          </button>
        ) : (
          <div className="adminPresence">
            {liveNow.map((visitor) => (
              <article key={visitor.id} className="adminMember">
                <div className="adminMemberCopy">
                  <strong>{visitor.label} <span className="adminPresenceKind">{visitor.isMember ? "Üye" : "Ziyaretçi"}</span></strong>
                  <small>
                    {visitor.location}
                    {" · "}
                    {visitor.path}
                  </small>
                  <AdminVisitorDuration visitor={visitor} />
                </div>
                <span className="adminBadge isLive">Aktif</span>
              </article>
            ))}
          </div>
        )}
        {historyOpen ? <div id="admin-visit-history"><AdminVisitHistory /></div> : null}
      </section>

      <AdminVisitChart />

    </div>
  );
}
