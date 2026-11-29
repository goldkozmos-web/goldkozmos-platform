import HomeNavbar from "../../components/HomeNavbar";
import GroupEventsSection from "../../components/group-events/GroupEventsSection";
import FooterSection from "../../components/FooterSection";
import "../../styles/home.css";

export default function EventsPage() {
  return (
    <main className="homeV3Page" id="top">
      <HomeNavbar />

      <GroupEventsSection home />
      <FooterSection />
    </main>
  );
}
