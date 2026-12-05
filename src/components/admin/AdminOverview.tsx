"use client";
import AdminVisitorDuration from "./AdminVisitorDuration";

import { usePathname } from "next/navigation";

import { adminMetricHint, formatAdminCount } from "../../lib/admin/access";
import type { AdminOverviewMetric } from "../../lib/admin/load";
import { AdminMetricIcon } from "./AdminIcons";
import { useAdminLive } from "./AdminLiveProvider";
import AdminVisitChart from "./AdminVisitChart";

export default function AdminOverview({
  metrics,
}: {
  metrics: AdminOverviewMetric[];
}) {
  const { live } = useAdminLive();
  const pathname = usePathname();
  const rows = live?.metrics ?? metrics;
  const liveNow = (live?.visitors ?? []).filter((visitor) => visitor.live);
  const primary = rows.slice(0, 4);
  const rest = rows.slice(4);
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
        <div className="adminOverview">
          {primary.map((metric) => {
            const liveOn = metric.id === "live" && metric.value > 0;
            const emptyLook = !metric.hasSource || metric.value <= 0;
            const selected =
              pathname === metric.href ||
              (metric.href !== "/admin" && pathname.startsWith(`${metric.href}/`));

            return (
              <a
                key={metric.id}
                href={metric.href}
                className={`adminMetric adminCard${emptyLook ? " isEmpty" : ""}${liveOn ? " isLive" : ""}${selected ? " isOn" : ""}`}
              >
                <span className="adminMetricIcon">
                  <AdminMetricIcon id={metric.id} />
                </span>
                <strong>
                  {liveOn ? <i className="adminLiveDot" aria-hidden="true" /> : null}
                  {formatAdminCount(metric.value)}
                </strong>
                <p>{metric.title}</p>
                <span className="adminCardHint">
                  {adminMetricHint(metric.id, metric.value, metric.empty)}
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {rest.length ? (
        <div className="adminPair">
          {rest.map((metric) => {
            const emptyLook = !metric.hasSource || metric.value <= 0;
            return (
              <a
                key={metric.id}
                href={metric.href}
                className={`adminMetric adminCard isPair${emptyLook ? " isEmpty" : ""}`}
              >
                <span className="adminMetricIcon">
                  <AdminMetricIcon id={metric.id} />
                </span>
                <div>
                  <strong>{formatAdminCount(metric.value)}</strong>
                  <p>{metric.title}</p>
                </div>
              </a>
            );
          })}
        </div>
      ) : null}

      <section className="adminPanel">
        <header className="adminPanelHead">
          <div>
            <h2>Şu an sitede</h2>
            <p className="adminSectionLabel">{liveNow.filter((person) => person.isMember).length} aktif üye · {liveNow.filter((person) => !person.isMember).length} ziyaretçi</p>
          </div>
          <span className={`adminBadge${liveNow.length ? " isLive" : ""}`}>
            {formatAdminCount(liveNow.length)}
          </span>
        </header>
        {liveNow.length === 0 ? (
          <div className="adminQuiet">
            <strong>Şu anda aktif ziyaretçi yok</strong>
            <span>Üye veya ziyaretçi siteyi kullandığında burada görünür.</span>
          </div>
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
      </section>

      <AdminVisitChart />

    </div>
  );
}
