import Image from "next/image";
import { contactHref, site } from "@/lib/content";
import { Magnetic } from "@/components/Magnetic";

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="shell hero-inner">
        <div className="hero-status mono" aria-label="Availability and location">
          <span className="availability"><i aria-hidden="true" />{site.availability}</span>
          <span>{site.location}</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Design + build for service businesses</p>
            <h1>
              Websites that make a good business <span>easy to choose.</span>
            </h1>
            <p className="hero-deck">{site.tagline} I turn the first visit into a clear next step.</p>
            <div className="hero-actions">
              <Magnetic>
                <a href={contactHref} className="button button-primary">
                  Send your website <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#work" className="text-link">
                  See selected work <span aria-hidden="true">↓</span>
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="hero-visual" aria-label="Selected website and product work">
            <div className="hero-image hero-image-main">
              <Image
                src="/work/high-altitude-electric.png"
                alt="High Altitude Electric service-business website concept"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 58vw"
              />
            </div>
            <div className="hero-image hero-image-inset">
              <Image
                src="/work/scoutline-overview.png"
                alt="Scoutline workspace overview"
                fill
                sizes="(max-width: 760px) 44vw, 22vw"
              />
            </div>
            <div className="hero-visual-caption mono">
              <span>Recent work</span>
              <span>Real screens, clearly labelled</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
