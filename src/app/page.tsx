import { ShopInvitation } from "@/components/shop/shop-invitation";
import { SectionHeading } from "@/components/shared/section-heading";
import { ActionLink } from "@/components/shared/action-link";
import Link from "next/link";
import { serviceDetails } from "@/lib/services";
import { PortfolioMap } from "@/components/portfolio-map";
import { AboutVideo } from "@/components/about-video";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Entrance, HeroVideo, TypedHeadline, Counters, Reveal } from "@/components/home-interactions";

const sectors = [
  { slug: "impact-and-development", title: "Impact & Development" },
  { slug: "media-and-entertainment", title: "Media & Entertainment" },
  { slug: "corporate-and-professional", title: "Corporate & Professional" },
  { slug: "culture-and-creative-industries", title: "Culture & Creative Industries" },
];
export default function Home() {
  return <main id="home">
    <section className="hero"><HeroVideo src="/videos/the-bouncer-6.mp4"/><div className="hero-shade"/><div className="hero-content"><h1>Great Brands<br/>Don’t Just Exist.<br/><TypedHeadline/></h1><p>We turn ambitious ideas into compelling stories, meaningful connections, and unforgettable brand experiences. Through strategic PR, communications, and marketing, we help brands stand out, build influence, and stay relevant.</p><div className="hero-buttons"><ActionLink variant="yellow" href="/consultation" arrowSize={16}>Book a Consultation</ActionLink><ActionLink variant="outline-light" href="/case-studies" showArrow={false}>Explore Our Work</ActionLink></div><Counters/></div><span className="hero-signature">Visibility<br/>Credibility<br/>Impact</span></section>
    <Reveal className="about section-shell" ><div className="about-copy" id="about"><SectionHeading eyebrow="About EBA" eyebrowClassName="eyebrow">Visibility. Influence.<br/><span>Ecosystem Building.</span></SectionHeading><p className="handwritten">Visibility opens doors. Influence shapes possibilities.</p><p>At EBA, we believe great brands deserve more than just attention. Through strategic PR, compelling storytelling, creative marketing, and meaningful experiences, we help them build credibility, connect with the right audiences, strengthen their influence, and turn visibility into lasting impact and measurable growth.</p><ActionLink href="/about/our-story" variant="yellow" arrowSize={16}>Learn More About EBA</ActionLink></div><Entrance className="about-film-wrap" direction="right"><AboutVideo /></Entrance></Reveal>
    <section className="home-services" id="services"><div className="section-shell"><Reveal><SectionHeading eyebrow="What we do" eyebrowClassName="eyebrow">One partner. Six ways forward.</SectionHeading><p>Connected expertise. A clear direction for your brand.</p></Reveal><div className="home-service-grid">{serviceDetails.map((service,i)=><Entrance key={service.slug} delay={(i%3)*.06}><Link href={`/services/${service.slug}`}><span>0{i+1}</span><h3>{service.title}</h3><ArrowUpRight size={21}/></Link></Entrance>)}</div></div></section>
    <section className="sectors sectors-compact section-shell" id="sectors"><div className="sector-feature-card"><div className="sector-feature-meta"><span>SECTOR COLLECTION</span><span className="sector-feature-count"><strong>4</strong> SECTORS</span></div><div className="sector-feature-copy"><h2>Four sectors, one editorial approach.</h2><p>Stories that connect purpose, business and culture with the audiences that matter.</p></div><nav className="sector-feature-links" aria-label="Explore our sectors">{sectors.map((sector,index)=><Link key={sector.slug} href={`/about/sectors/${sector.slug}`}><span className="sector-feature-number">0{index+1}</span><span>{sector.title}</span><ArrowUpRight size={16} aria-hidden="true"/></Link>)}</nav></div></section>
    <PortfolioMap/>
    <Reveal className="approach approach-medium section-shell" ><div className="section-intro" id="approach"><div><SectionHeading eyebrow="How we do" eyebrowClassName="eyebrow">Clarity first. Then<br/>momentum.</SectionHeading></div><ActionLink href="/get-in-touch" variant="yellow" arrowSize={15}>Let’s find your direction</ActionLink></div><div className="approach-grid">{[["DISCOVER", "Find.", "We get close to your brand, your challenge and your audience. Before we make noise, we ask the right questions.", "INSIGHT. CLARITY. CONTEXT."], ["DESIGN", "Create.", "We turn insight into a clear strategy, distinctive ideas and communications with a reason to exist.", "STRATEGY. STORY. COMMUNICATION."], ["DELIVER", "Execute.", "We bring the plan to life across channels, platforms and experiences — keeping every moving part aligned.", "CAMPAIGNS. CONTENT. EXPERIENCES."]].map(([label, title, text, end], i) => <Entrance as="article" key={title} delay={i * 0.18} tilt={i === 1 ? -3 : 3}><div className="step-label">0{i + 1} / {label}<ArrowRight size={16}/></div><h3>{title}</h3><p>{text}</p><span>{end}</span></Entrance>)}</div></Reveal>
    <ShopInvitation/>
  </main>;
}










