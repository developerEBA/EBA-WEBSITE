import { singWithLoudHeroPhotos, singWithLoudGalleryPhotos } from "@/lib/sing-with-loud-photos";
import { redRoomPhotos } from "@/lib/red-room";
import { playWithStephenPhotos } from "@/lib/play-with-stephen-photos";
import { loungePhotos, ebaTeamPhoto } from "@/lib/lounge-photos";

export const eventHeroPhotos = [
  { ...redRoomPhotos[0], position: "center 42%" },
  playWithStephenPhotos[7],
  { src: "/images/events/in-the-room.webp", alt: "Guests taking part in a communiTEEbyeba group conversation", position: "center 40%", caption: "communiTEEbyeba. In conversation." },
  ...singWithLoudHeroPhotos,
  ...redRoomPhotos.slice(1).map(photo => ({ ...photo, position: photo.position || "center 38%" })),
];

// Mix events, portraits, action and room details rather than grouping by source.
export const eventGalleryPhotos = [
  singWithLoudGalleryPhotos[0],
  loungePhotos[0],
  playWithStephenPhotos[0],
  singWithLoudGalleryPhotos[1],
  redRoomPhotos[0],
  ebaTeamPhoto,
  singWithLoudGalleryPhotos[2],
  playWithStephenPhotos[7],
  loungePhotos[2],
  singWithLoudGalleryPhotos[3],
  redRoomPhotos[2],
  playWithStephenPhotos[4],
  singWithLoudGalleryPhotos[4],
  loungePhotos[1],
  eventHeroPhotos[2],
  singWithLoudGalleryPhotos[5],
  redRoomPhotos[3],
  playWithStephenPhotos[1],
  singWithLoudGalleryPhotos[6],
  redRoomPhotos[1],
  loungePhotos[4],
  singWithLoudGalleryPhotos[7],
  playWithStephenPhotos[6],
  redRoomPhotos[5],
  singWithLoudGalleryPhotos[8],
  playWithStephenPhotos[2],
  loungePhotos[3],
  singWithLoudGalleryPhotos[9],
  redRoomPhotos[6],
  playWithStephenPhotos[3],
  singWithLoudGalleryPhotos[10],
  redRoomPhotos[4],
  playWithStephenPhotos[5],
  singWithLoudGalleryPhotos[11],
];

export type EventStory = {
  id: string;
  title: string;
  category: string;
  location?: string;
  date?: string;
  summary: string;
  image: string | null;
  externalUrl?: string;
  upcoming?: boolean;
  placeholder?: boolean;
  poster: "golf" | "culture" | "connection" | "community" | "brand" | "industry";
};

// Event artwork is independent of the shared hero slideshow. Replace image paths here anytime.
export const eventStories: EventStory[] = [
  {
    id: "christmas-with-kaline",
    title: "Christmas with Kaliné",
    category: "Live Music / Culture",
    location: "Terra Kulture, Lagos",
    date: "December 3, 2026 · Doors 6 PM · Show 7 PM",
    image: "/images/events/kaline-christmas-2026.webp",
    poster: "culture",
    summary: "Kaliné joined the AfroSymphonic Orchestra for a festive live music experience at Terra Kulture in Lagos.",
  },
  {
    id: "omodaadaa-back-to-school",
    title: "Omodaadaa Foundation Back-to-School Outreach",
    category: "Education / Community",
    summary: "Omodaadaa Foundation supports children and families through community initiatives. This back-to-school outreach put school bags and supplies into the hands of pupils, helping them return to class ready to learn.",
    image: "/images/events/omodaadaa/moment-01-optimized.webp",
    poster: "community",
  },
  {
    id: "sing-with-loud-2-0",
    title: "Sing With Loud 2.0",
    category: "Live Music / Culture",
    location: "The Podium, Lekki, Lagos",
    date: "December 22, 2026 · 7 PM",
    image: "/images/shop/loud-december-22-2026.webp",
    upcoming: false,
    poster: "culture",
    summary: "Loud Urban Choir returned to The Podium, Lekki, Lagos, on December 22, 2026 for a festive evening of familiar songs, rich choral arrangements and shared moments with the audience.",
  },
  {
    "id": "community-return",
    "title": "The Eniivy Experience (The CommuniTEE Is Back)",
    "category": "Community / Connection",
    "location": "Lagos",
    "date": "February 23",
    "image": "/images/events/past-events-2-img.webp",
    "poster": "community",
    "summary": "A community gathering built around honest conversations about love and heartbreak, sing-alongs and an after-party. The CommuniTEE returns with space to reconnect and share the room."
  },
  {
    "id": "independence-edition",
    "title": "The Eniivy Experience (It Can Only Be Naija)",
    "category": "Culture / Conversations",
    "location": "Victoria Island, Lagos",
    "date": "October 15–17, 2024",
    "image": "/images/events/past-events-1-img.webp",
    "poster": "community",
    "summary": "The Eniivy Experience brings the CommuniTEE together in Lagos for an evening of fun, movies and conversation. The Independence Edition poster adds games, networking and a town-hall question: what is the ‘it can only be in Naija’ moment you have had? It’s a chance to share the familiar, funny and unexpected stories that connect us."
  },
  {
    "id": "movies-and-conversations",
    "title": "The Eniivy Experience (Movies & Conversations)",
    "category": "Movies / Community",
    "location": "Lagos",
    "date": "July 20–21, 2025",
    "image": "/images/events/upcoming-events-3-img.webp",
    "poster": "culture",
    "summary": "An evening of movies and conversation with the CommuniTEE, alongside food, games, networking, popcorn and cocktails. A shared screen becomes a starting point for new connections."
  },
  {
    "id": "swing-for-autism-ghana",
    "title": "Let’s Swing for Autism",
    "category": "Golf / Purpose & Community",
    "location": "Achimota Golf Club, Ghana",
    "date": "August 24–25, 2025",
    "image": "/images/events/upcoming-events-4-img.webp",
    "poster": "golf",
    "summary": "Play With Stephen brings golf and purpose together at Achimota Golf Club in Ghana. The Swing for Autism tournament creates a setting for sport, community and autism awareness."
  },
  {
    "id": "sip-and-share",
    "title": "The Eniivy Experience (Sip & Share Edition)",
    "category": "Conversations / Connection",
    "location": "Lagos",
    "date": "November 18, 2025",
    "image": "/images/events/anticipate-sip-and-paint.webp",
    "poster": "connection",
    "summary": "The Sip & Share Edition of The Eniivy Experience invites people to slow down, connect and share conversation. An experience shaped around the people in the room and the connections they take away."
  },
  {
    "id": "falz-community-hangout",
    "title": "Falz Community Hangout (Owambe Edition)",
    "category": "Culture / Community",
    "location": "Lagos",
    "date": "May 2, 2026",
    "image": "/images/events/Falz.webp",
    "poster": "culture",
    "summary": "Falz Community Hangout brings an Owambe Edition to the community. The event artwork announces a gathering on May 2, 2026 at 4pm, with attendance strictly by registration."
  },
  {
    "id": "swing-for-autism",
    "title": "Play With Stephen — Swing For Autism (7th Edition)",
    "category": "Golf / Purpose & Community",
    "location": "Lakowe Lakes and Country Estate, Lagos",
    "date": "August 21–23, 2026",
    "image": "/images/events/swing-for-autism-2026.png",
    "poster": "golf",
    "summary": "The 2026 Play With Stephen Golf Tournament takes place at Lakowe Lakes and Country Estate from August 21 to 23. Swing for Autism brings the golf community together around sport and a shared purpose."
  }
];
