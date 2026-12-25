import type { Metadata } from "next";
import { connection } from "next/server";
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
export default async function EventsPage() {
  await connection();
  return <main className="events-page events-refresh" id="events-top">
    <EventHero />
    <section className="experience-intro experience-shell">
      <Entrance><span className="experience-eyebrow">A room is just the beginning.</span><h2>We bring people together.<br/><em>We make it mean something.</em></h2></Entrance>
      <Entrance delay={.1}><p>From the first invitation to the last conversation, we think about the whole experience. The idea, the people, the production and the story that carries on afterwards.</p></Entrance>
    </section>
    <section className="featured-event-cards experience-shell" aria-label="Featured experiences">
      <article className="featured-event-card" aria-labelledby="sing-with-loud-title">
        <Link href="/events/sing-with-loud-2-0" className="featured-event-poster" aria-label="Explore Sing With Loud 2.0">
          <Image src="/images/shop/loud-december-22-2026.webp" alt="Sing With Loud 2.0 concert poster" fill sizes="(max-width: 540px) 110px, 170px" style={{ objectFit: "contain" }} />
        </Link>
        <div className="featured-event-copy">
          <span className="featured-event-type">Live music</span>
          <h2 id="sing-with-loud-title">Sing With Loud <em>2.0</em></h2>
          <p>An evening of live music and familiar songs, reimagined in rich choral arrangements by Loud Urban Choir.</p>
          <div className="featured-event-facts"><span><CalendarDays size={14} aria-hidden="true"/>December 22, 2026 · 7 PM</span><span><MapPin size={14} aria-hidden="true"/>The Podium, Lekki, Lagos</span></div>
          <a className="featured-event-link" href="https://juniorprefect.com/luc-swl" target="_blank" rel="noopener noreferrer">Event details <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
      </article>
      <article className="featured-event-card" aria-labelledby="kaline-event-title">
        <Link href="/events/christmas-with-kaline" className="featured-event-poster" aria-label="Explore Christmas with Kaliné">
          <Image src="/images/events/kaline-christmas-2026.webp" alt="Christmas with Kaliné featuring the AfroSymphonic Orchestra at Terra Kulture, Lagos" fill sizes="(max-width: 540px) 110px, 170px" style={{ objectFit: "contain" }} />
        </Link>
        <div className="featured-event-copy">
          <span className="featured-event-type">Live music</span>
          <h2 id="kaline-event-title">Christmas with <em>Kaliné.</em></h2>
          <p>Kaliné joined the AfroSymphonic Orchestra for a festive live music experience at Terra Kulture in Lagos.</p>
          <div className="featured-event-facts"><span><CalendarDays size={14} aria-hidden="true"/>December 3, 2026</span><span><MapPin size={14} aria-hidden="true"/>Terra Kulture, Lagos</span></div>
          <Link className="featured-event-link" href="/events/christmas-with-kaline">Inside the experience <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </article>
    </section>
    <ExperienceCollection/><ExperienceGallery/>
  </main>;
}
