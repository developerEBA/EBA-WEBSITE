import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import EventHero from "@/components/event-hero";
import { ExperienceCollection } from "@/components/events/experience-collection";
import { ExperienceGallery } from "@/components/events/experience-gallery";
import { Entrance } from "@/components/shared/motion";
import "./events.css";
import "./events-refresh.css";
export const metadata: Metadata = { title: "Events & Experiences | Eni Brand Architect", description: "Explore EBA events, community gatherings and purpose-led experiences. Strategy, production and communications that bring people together." };
export default function EventsPage() {
  return <main className="events-page events-refresh" id="events-top">
    <EventHero />
    <section className="experience-intro experience-shell">
      <Entrance><span className="experience-eyebrow">A room is just the beginning.</span><h2>We bring people together.<br/><em>We make it mean something.</em></h2></Entrance>
      <Entrance delay={.1}><p>From the first invitation to the last conversation, we think about the whole experience. The idea, the people, the production and the story that carries on afterwards.</p></Entrance>
    </section>
    <section className="upcoming-event experience-shell" aria-labelledby="upcoming-event-title">
      <a className="upcoming-event-poster" href="https://juniorprefect.com/luc-swl" target="_blank" rel="noopener noreferrer" aria-label="View Sing With Loud 2.0 tickets on Junior Prefect">
        <Image src="/images/shop/loud-december-22-2026.jpg" alt="Sing With Loud 2.0 live in concert, December 22, 2026" fill sizes="(max-width: 760px) 90vw, 42vw" style={{ objectFit: "contain" }} />
      </a>
      <div className="upcoming-event-copy">
        <span className="upcoming-event-label">UP NEXT · LIVE MUSIC</span>
        <h2 id="upcoming-event-title">Sing With Loud <em>2.0</em></h2>
        <p>Loud Urban Choir returns for a festive evening of live music and familiar songs, reimagined in rich choral arrangements.</p>
        <div className="upcoming-event-facts"><span><CalendarDays size={17}/>December 22, 2026 · 7 PM</span><span><MapPin size={17}/>The Podium, Lekki, Lagos</span></div>
        <a className="upcoming-event-link" href="https://juniorprefect.com/luc-swl" target="_blank" rel="noopener noreferrer">Tickets &amp; event details <ArrowUpRight size={17}/></a>
        <small>Tickets and event information provided by Junior Prefect.</small>
      </div>
    </section>
    <section className="experience-feature experience-shell"><div className="experience-feature-photo"><Image src="/images/events/play-with-stephen/practice.webp" alt="Two Play With Stephen participants in smart golf attire practising together" fill sizes="(max-width: 760px) 90vw, 55vw" style={{objectFit:"cover",objectPosition:"50% 35%"}}/><span className="experience-feature-tag">Play With Stephen · Golf for Autism</span></div><div className="experience-feature-copy"><span className="experience-eyebrow">A recent experience / August 2026</span><h2>More than<br/><em>a round of golf.</em></h2><p>Play With Stephen brings golfers together around autism awareness. Discover the seventh edition of Swing for Autism at Lakowe Lakes.</p><span className="experience-feature-place">Lakowe Lakes, Lagos · 21–23 August 2026</span><Link href="/events/swing-for-autism">Inside the experience <ArrowRight size={18}/></Link></div></section>
    <ExperienceCollection/><ExperienceGallery/>
  </main>;
}
