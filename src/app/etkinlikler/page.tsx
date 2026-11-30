import HomeNavbar from "../../components/HomeNavbar";
import RecurringGroupProgramCatalog from "../../components/group-events/RecurringGroupProgramCatalog";
import FooterSection from "../../components/FooterSection";
import "../../styles/home.css";

export default function EventsPage() {
  return (
    <main className="homeV3Page" id="top">
      <HomeNavbar />

      <RecurringGroupProgramCatalog />
      <FooterSection />
    </main>
  );
}
