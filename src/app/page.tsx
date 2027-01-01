import { pageMetadata } from "../lib/seo";
import UpcomingGoldlinkEvents from "../components/goldlink/UpcomingGoldlinkEvents";
import HomePageClient from "./HomePageClient";
import { groupEventOffers } from "../data/groupEvents";
import { bankRegistrationEnabled, groupWhatsAppRegistrationEnabled, selectionRegistrationEnabled } from "../lib/group-events/server";

export const metadata = pageMetadata("/", "Spiritüel Danışmanlık ve Kişisel Gelişim", "Goldkozmos’ta Özge Batıgün ile aşk ve ilişkiler, bolluk, özdeğer, ruhsal şifa odaklı spiritüel çalışmalar, tarot ve numeroloji seçeneklerini keşfet.");

export default function HomePage() {
  const manualCheckout = process.env.GROUP_EVENT_CHECKOUT_MODE !== "online";
  const upcomingEvents = <UpcomingGoldlinkEvents manualCheckout={manualCheckout}
    whatsappEnabled={manualCheckout && groupWhatsAppRegistrationEnabled()}
    bankEnabled={!manualCheckout && bankRegistrationEnabled()}
    enabledSelections={manualCheckout ? [] : groupEventOffers.filter(offer => selectionRegistrationEnabled(offer.events.map(event => event.id))).map(offer => offer.key)} />;
  return <HomePageClient upcomingEvents={upcomingEvents} />;
}
