import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { singWithLoudPhotos } from "@/lib/sing-with-loud-photos";
import "./sing-with-loud-recap.css";

const recapPhotos = [0, 2, 12, 11, 3, 4, 5, 6, 1, 7, 8, 9, 10].map(index => singWithLoudPhotos[index]);

export function SingWithLoudRecap({ caseStudy = false }: { caseStudy?: boolean }) {
  return (
    <section className="loud-recap" id="concert-gallery" aria-labelledby="loud-recap-title">
      <div className="loud-recap-inner">
        <header className="loud-recap-header">
          <div>
            <span className="loud-recap-date">December 22, 2026 · The Podium, Lekki</span>
            <h2 id="loud-recap-title">{caseStudy ? "Sing With Loud 2.0." : "A night in pictures."}</h2>
          </div>
          <p>From the anticipation in the room to the final bow, relive the voices, the crowd and the shared energy of Loud Urban Choir’s festive concert.</p>
        </header>
        <div className="loud-recap-grid">
          {recapPhotos.map((photo, index) => (
            <figure key={photo.src} className={index === 0 ? "loud-recap-lead" : undefined}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
                sizes={index === 0 ? "(max-width: 1280px) 94vw, 1200px" : "(max-width: 560px) 94vw, (max-width: 900px) 46vw, 390px"} />
              <figcaption>{photo.caption.replace("Sing With Loud 2.0. ", "")}</figcaption>
            </figure>
          ))}
        </div>
        <Link className="loud-recap-link" href={caseStudy ? "/events/sing-with-loud-2-0#concert-gallery" : "/case-studies/talentville-africa"}>
          {caseStudy ? "Explore the concert recap" : "Explore the Talentville Africa case study"} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
