import { pageMetadata } from "../lib/seo";
import UpcomingGoldlinkEvents from "../components/goldlink/UpcomingGoldlinkEvents";
import HomePageClient from "./HomePageClient";
import { groupEventOffers } from "../data/groupEvents";
import { bankRegistrationEnabled, groupWhatsAppRegistrationEnabled, selectionRegistrationEnabled } from "../lib/group-events/server";

export const metadata = pageMetadata("/", "Spiritüel Danışmanlık, Ruhsal Şifa ve Enerji Çalışmaları", "GoldKozmos’ta Özge Batıgün ile online spiritüel danışmanlık, ruhsal denge, çakra, karma, nazar ve dişil-eril enerji çalışmalarını, tarot ve numeroloji rehberlerini keşfet.");

export default function HomePage() {
  const manualCheckout = process.env.GROUP_EVENT_CHECKOUT_MODE !== "online";
  const upcomingEvents = <UpcomingGoldlinkEvents manualCheckout={manualCheckout}
    whatsappEnabled={manualCheckout && groupWhatsAppRegistrationEnabled()}
    bankEnabled={!manualCheckout && bankRegistrationEnabled()}
    enabledSelections={manualCheckout ? [] : groupEventOffers.filter(offer => selectionRegistrationEnabled(offer.events.map(event => event.id))).map(offer => offer.key)} />;
  return <HomePageClient upcomingEvents={upcomingEvents} />;
}
