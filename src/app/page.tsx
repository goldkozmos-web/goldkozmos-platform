import { pageMetadata } from "../lib/seo";
import UpcomingGoldlinkEvents from "../components/goldlink/UpcomingGoldlinkEvents";
import HomePageClient from "./HomePageClient";
import { groupEventOffers } from "../data/groupEvents";
import { bankRegistrationEnabled, groupWhatsAppRegistrationEnabled, selectionRegistrationEnabled } from "../lib/group-events/server";

export const metadata = pageMetadata("/", "Aşk Rezonansı | Aşk, İlişkiler ve Kendine Dönüş — Goldkozmos®", "Aşkın her hâlinde kendine dönüş. Ayrılık sonrası yas, özdeğer, sınırlar, güven ve ilişki döngülerine odaklanan birebir Aşk Rezonansı. Tanışma seansı ve beş günlük çalışma seçeneklerini incele.");

export default function HomePage() {
  const manualCheckout = process.env.GROUP_EVENT_CHECKOUT_MODE !== "online";
  const upcomingEvents = <UpcomingGoldlinkEvents manualCheckout={manualCheckout}
    whatsappEnabled={manualCheckout && groupWhatsAppRegistrationEnabled()}
    bankEnabled={!manualCheckout && bankRegistrationEnabled()}
    enabledSelections={manualCheckout ? [] : groupEventOffers.filter(offer => selectionRegistrationEnabled(offer.events.map(event => event.id))).map(offer => offer.key)} />;
  return <HomePageClient upcomingEvents={upcomingEvents} />;
}
