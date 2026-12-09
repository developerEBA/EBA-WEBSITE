import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PresentedEvent } from "@/lib/event-presentation";
import { isEventDateUpcoming } from "@/lib/event-schedule";
export function ExperienceCard({ event }: { event: PresentedEvent }) {
  const href = event.externalUrl ?? `/events/${event.id}`;
  const externalProps = event.externalUrl ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const upcoming = Boolean(event.upcoming && event.startDate && isEventDateUpcoming(event.startDate));
  return <article className="experience-card"><a href={href} className="experience-card-image" aria-label={`Explore ${event.title}`} {...externalProps}><div className={event.isPhotograph ? "experience-card-picture" : "experience-card-picture is-artwork"}>{event.cover && <Image src={event.cover} alt={event.coverAlt} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw" style={{ objectFit: event.isPhotograph ? "cover" : "contain", objectPosition: event.isPhotograph ? "50% 35%" : "center" }}/>}</div><span className="experience-card-category">{event.group}</span>{upcoming && <span className="experience-card-upcoming">Upcoming</span>}</a><div className="experience-card-copy"><span className="experience-card-date">{event.date}</span><h3><a href={href} {...externalProps}>{event.displayTitle}</a></h3><div className="experience-card-bottom"><span>{event.location}</span><a href={href} aria-label={`View ${event.title}`} {...externalProps}><ArrowUpRight size={20}/></a></div></div></article>;
}
