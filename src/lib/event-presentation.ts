import { singWithLoudCover } from "@/lib/sing-with-loud-photos";
import { eventStories, type EventStory } from "@/lib/event-content";

// Presentation uses photographs only where a dedicated event gallery exists.
// Older listings retain their supplied artwork and original date labels.
const presentation: Record<string, { title: string; group: string; partnership?: boolean; photo?: string; alt?: string; startDate?: string }> = {
  "christmas-with-kaline": { title: "Christmas with Kaliné. An evening in harmony.", group: "Kaliné", startDate: "2026-12-03" },
  "omodaadaa-back-to-school": { title: "Omodaadaa Foundation. A brighter start for every child.", group: "Omodaadaa", photo: "/images/events/omodaadaa/moment-01-optimized.webp", alt: "Pupils and community members at Omodaadaa Foundation’s back-to-school outreach" },
  "sing-with-loud-2-0": { title: "Sing With Loud 2.0. December in harmony.", group: "Talentville", photo: singWithLoudCover.src, alt: singWithLoudCover.alt, startDate: "2026-12-22" },
  "swing-for-autism": { title: "Swing for Autism. A purpose in play.", group: "Play With Stephen", partnership: true, photo: "/images/events/play-with-stephen/golf-swing.webp", alt: "A golfer takes a swing at a Play With Stephen event", startDate: "2026-08-21" },
  "falz-community-hangout": { title: "Falz Community Hangout. Owambe edition.", group: "Falz", partnership: true, photo: "/images/events/falz/moment-2.webp", alt: "Guests arriving at the Falz Community Hangout", startDate: "2026-05-02" },
  "sip-and-share": { title: "communiTEEbyeba. Sip & Share.", group: "communiTEEbyeba", startDate: "2025-11-18" },
  "swing-for-autism-ghana": { title: "Let’s Swing for Autism. Ghana.", group: "Play With Stephen", partnership: true, startDate: "2025-08-24" },
  "movies-and-conversations": { title: "communiTEEbyeba. Movies & Conversations.", group: "communiTEEbyeba", photo: "/images/events/movies/moment-1.webp", alt: "Guests at The Eniivy Experience Movies and Conversations", startDate: "2025-07-20" },
  "independence-edition": { title: "It Can Only Be Naija. communiTEEbyeba.", group: "communiTEEbyeba", startDate: "2024-10-15" },
  "community-return": { title: "The CommuniTEE is back.", group: "communiTEEbyeba" },
};
export type PresentedEvent = EventStory & { displayTitle: string; group: string; partnership: boolean; cover: string | null; coverAlt: string; isPhotograph: boolean; startDate: string | null };
export const presentedEvents: PresentedEvent[] = eventStories.map(event => {
  const view = presentation[event.id];
  return { ...event, displayTitle: view?.title ?? event.title, group: view?.group ?? "Community", partnership: view?.partnership ?? false, cover: view?.photo ?? event.image, coverAlt: view?.alt ?? `Original event artwork for ${event.title}`, isPhotograph: Boolean(view?.photo), startDate: view?.startDate ?? null };
}).toSorted((a,b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""));
