"use client";
import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { portfolioClients } from "@/lib/client-portfolio";

export function ClientPortfolio() {
  const [paused, setPaused] = useState(false);
  return <section className="client-portfolio section-shell" id="client-portfolio" aria-labelledby="portfolio-title">
    <div className="client-portfolio-heading"><div><span className="case-eyebrow">The people & brands behind the work</span><h2 id="portfolio-title">Companies. Communities.<br/><em>Personal brands, too.</em></h2></div><p>From business reputations to individual voices, our portfolio brings together organisations, founders, talent and platforms we have worked with.</p></div>
    <div className={`portfolio-carousel${paused ? " is-paused" : ""}`} role="region" aria-label="EBA client and partner portfolio">
      <div className="portfolio-marquee-track">{[0, 1].map(copy => <div className="portfolio-marquee-set" key={copy} aria-hidden={copy === 1} role="list">{portfolioClients.map(client=><article key={`${copy}:${client.category}:${client.name}`} className="portfolio-marquee-item" role="listitem">
        <div className={`portfolio-marquee-art${client.background === "black" ? " is-black" : ""}`}>{client.logo ? <Image src={client.logo} alt={copy === 0 ? `${client.name} logo` : ""} fill sizes="140px" style={{objectFit:"contain"}}/> : client.portrait ? <Image src={client.portrait} alt={copy === 0 ? client.name : ""} width={52} height={52} className="client-portrait"/> : <span>{client.name}</span>}</div>
        <div className="portfolio-marquee-caption"><strong>{client.name}</strong><span>{client.category}</span></div>
      </article>)}</div>)}</div>
    </div>
    <button className="portfolio-carousel-toggle" type="button" aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused ? <Play size={13} aria-hidden="true"/> : <Pause size={13} aria-hidden="true"/>}{paused ? "Play carousel" : "Pause carousel"}</button>
  </section>;
}
