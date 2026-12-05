import type { Metadata } from "next";

import AdminClientGate from "../../components/admin/AdminClientGate";
import AdminOverview from "../../components/admin/AdminOverview";
import FooterSection from "../../components/FooterSection";
import Navbar from "../../components/Navbar";
import ProfilimDashboard from "../../components/profilim/ProfilimDashboard";
import { emptyAdminMetrics } from "../../lib/admin/access";
import { getAdminAccess } from "../../lib/admin/auth.server";
import { loadProfilimDashboard } from "../../lib/profilim/loadDashboard";
import "../../styles/admin.css";
import "../../styles/home.css";
import "../../styles/profilim-dashboard.css";
import "../../styles/daily-practice.css";
import "../../styles/ruya-tabirleri.css";
import "../../styles/profilim-premium.css";
import "../../styles/profilim-cards-refined.css";
import "../../styles/water-reminder-premium.css";
import "../../styles/profilim-welcome-refined.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profilim",
  robots: { index: false, follow: true },
  description:
    "GoldKozmos kişisel gelişim paneli: ilerlemen, kütüphanen, randevuların ve yolculuğun tek yerde.",
};

export default async function ProfilimPage() {
  const adminAccess = await getAdminAccess();
  if (adminAccess.status === "ok" && adminAccess.actor.role === "admin") {
    return (
      <main className="adminPage" id="top">
        <AdminClientGate initialAccess={adminAccess}>
          <AdminOverview metrics={emptyAdminMetrics()} />
        </AdminClientGate>
      </main>
    );
  }

  const data = await loadProfilimDashboard();

  return (
    <main className="homePage profilimPage" id="top">
      <Navbar />
      <ProfilimDashboard data={data} />
      <FooterSection />
    </main>
  );
}
