import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Entrance } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageNewsletter } from "@/components/about-shared";
import type { EventStory } from "@/lib/event-content";

const photos = [
  ["moment-02-optimized.webp", "Pupils show the school bags they received at the outreach"],
  ["moment-03-optimized.webp", "Pupils in uniform hold their new school bags"],
  ["moment-04-optimized.webp", "Community representatives gather at the Omodaadaa Foundation outreach"],
  ["moment-05-optimized.webp", "Children and volunteers share a moment during the distribution"],
  ["moment-06-optimized.webp", "School supplies prepared for distribution to pupils"],
  ["moment-07-optimized.webp", "Community leaders and Omodaadaa Foundation supporters"],
  ["moment-08-optimized.webp", "Pupils receive school bags and supplies"],
  ["moment-09-optimized.webp", "Pupils proudly hold up their school bags"],
  ["moment-10-optimized.webp", "Children and community members celebrate the back-to-school outreach"],
] as const;

export function OmodaadaaPage({ event }: { event: EventStory }) {
  return <main className="events-page community-event-page">
    <section className="community-event-intro"><div className="event-container"><Link href="/events/all#event-stories" className="event-back"><ArrowLeft size={16}/> All Events</Link><Entrance><SectionHeading as="h1" eyebrow="OMODAADAA FOUNDATION">Back to school.<br/><em>A brighter start.</em></SectionHeading><p>{event.summary}</p></Entrance></div></section>
    <div className="event-container community-event-grid"><div>
      <Entrance><div className="community-event-poster"><Image src="/images/events/omodaadaa/moment-01-optimized.webp" alt="Pupils and community members at Omodaadaa Foundation’s back-to-school outreach" width={1400} height={1867} sizes="(max-width: 800px) 90vw, 58vw" priority style={{ width: "100%", height: "auto", objectFit: "cover" }}/></div></Entrance>
      <section className="community-event-gallery" aria-label="Omodaadaa Foundation outreach photo gallery"><Entrance><SectionHeading eyebrow="THE OUTREACH">A little support.<br/>A big school year.</SectionHeading><p>Omodaadaa Foundation works with communities to support children and families. At this back-to-school outreach, pupils received school bags and supplies to help them prepare for the classroom.</p></Entrance><div className="community-event-photos">{photos.map(([file, alt], index) => <Entrance key={file} className="community-event-photo" delay={index * .04}><Image src={`/images/events/omodaadaa/${file}`} alt={alt} fill sizes="(max-width: 800px) 90vw, 58vw" style={{ objectFit: "cover" }}/></Entrance>)}</div></section>
    </div><aside className="community-event-aside"><Entrance direction="right"><div className="community-event-info"><span className="event-eyebrow">AT A GLANCE</span><h2>Learning starts with support.</h2><dl><div><dt>Focus</dt><dd>Back-to-school support</dd></div><div><dt>For</dt><dd>Children and families</dd></div><div><dt>By</dt><dd>Omodaadaa Foundation</dd></div></dl></div><div className="community-event-ended"><span>COMMUNITY IMPACT</span><h2>Ready for what’s next.</h2><p>Thoughtful support can help pupils return to class with confidence and the tools they need.</p></div></Entrance></aside></div>
    <PageNewsletter/>
  </main>;
}
