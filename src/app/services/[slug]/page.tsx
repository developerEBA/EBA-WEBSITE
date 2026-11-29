import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { serviceOfferings, allServiceOfferings } from "@/lib/service-offerings";
import { Entrance } from "@/components/shared/motion";
import { ActionLink } from "@/components/shared/action-link";
import "../services.css";

type Props = { params: Promise<{ slug: string }> };
const serviceArtwork: Record<string, { src: string; alt: string }> = {
  "brand-and-reputation": { src: "/images/work-brand-strategy.png", alt: "Brand strategy team working through ideas together" },
  "pr-and-strategic-communications": { src: "/images/work-pr.png", alt: "Communications and media relations work in progress" },
  "marketing-and-amplification": { src: "/images/work-event-amplification.png", alt: "A live event brought to audiences through media" },
  "social-media-and-community": { src: "/images/events/conversations.webp", alt: "Community members sharing a conversation" },
  "content-and-creative": { src: "/images/work-content-production.png", alt: "A creative production set prepared for filming" },
  "experiences-and-activations": { src: "/images/events/community-circle.webp", alt: "Guests gathered at a shared community experience" },
};
export function generateStaticParams() { return allServiceOfferings.map(service => ({ slug: service.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = allServiceOfferings.find(item => item.slug === slug);
  return { title: `${service?.title ?? "Service not found"} | EBA`, description: service?.description };
}
export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const service = allServiceOfferings.find(item => item.slug === slug);
  if (!service) notFound();
  const index = allServiceOfferings.indexOf(service);
  const artwork = serviceArtwork[slug] ?? serviceArtwork["brand-and-reputation"];
  return <main className="services-page service-detail-page">
    <section className={`service-detail-hero hero-${service.slug}`}>
      <div className="services-shell">
        <Link href="/services" className="service-back"><ArrowLeft size={16}/> Our services</Link>
        <div className="service-hero-layout">
          <Entrance className="service-hero-copy">
            <span className="services-eyebrow">EBA expertise / {String(index + 1).padStart(2, "0")}</span>
            <h1>{service.title}</h1>
          </Entrance>
          <div className="service-hero-side"><div className="service-hero-summary"><p>{service.intro}</p><ActionLink variant="green" href={`/consultation?service=${service.slug}`}>Discuss your brief</ActionLink></div><div className="service-hero-image"><Image src={artwork.src} alt={artwork.alt} fill priority sizes="(max-width: 760px) 90vw, 38vw" style={{ objectFit: "cover" }}/><span>STRATEGY · STORY · RELEVANCE</span></div></div>
        </div>
      </div>
    </section>

    <section className="services-shell service-detail-content">
      <Entrance className="service-detail-work">
        <div className="service-work-heading">
          <span className="services-eyebrow">The work</span>
          <h2>{service.workLead}</h2>
        </div>
        <div className="service-work-copy">
          {service.work.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Entrance>

      <Entrance className="service-detail-approach">
        <div className="service-approach-heading">
          <span className="services-eyebrow">How we approach it</span>
          <h2>Clear thinking.<br/><em>Work that moves.</em></h2>
        </div>
        <div className="service-approach-copy">
          {service.approach.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <p className="service-outcome"><strong>What you get</strong>{service.outcome}</p>
        </div>
      </Entrance>

      <div className="service-detail-capabilities">
        <div className="service-capability-heading">
          <div><span className="services-eyebrow">Our capabilities</span><h2>What we can help with</h2></div>
          <p>Choose the support that fits your brief. We can deliver it as a focused service or connect it with the rest of your strategy.</p>
        </div>
        <ol>
          {service.items.map(([title, description], i) => (
            <li key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="service-detail-related services-shell">
      <div className="service-related-heading"><span className="services-eyebrow">Keep exploring</span><h2>Connected expertise.</h2></div>
      <div>{serviceOfferings.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/services/${item.slug}`}>{item.short}<ArrowUpRight size={17}/></Link>)}</div>
    </section>
  </main>;
}




