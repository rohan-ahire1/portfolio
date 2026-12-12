import Image from "next/image";
import { caseStudies, site } from "@/lib/content";
import { Magnetic } from "@/components/Magnetic";

export function Work() {
  return (
    <section id="work" className="work-section">
      <div className="shell">
        <div className="section-intro work-intro">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2>Two ways I think through a website.</h2>
          </div>
          <p>
            One product I built for my own outreach. One service-business concept
            that shows how I turn a first visit into a clear next step.
          </p>
        </div>

        <div className="case-list">
          {caseStudies.map((study, index) => (
            <article key={study.id} id={study.id} className={`case-study case-study-${index + 1}`}>
              <div className="case-media">
                <Image
                  src={study.image}
                  alt={study.imageAlt}
                  fill
                  sizes="(max-width: 760px) 100vw, 64vw"
                />
              </div>
              <div className="case-copy">
                <div className="case-meta mono">
                  <span>{study.type}</span>
                  <span>{study.year}</span>
                </div>
                <h3>{study.title}</h3>
                <p className="case-description">{study.description}</p>

                <dl className="case-details">
                  <div>
                    <dt className="mono">Role</dt>
                    <dd>{study.role}</dd>
                  </div>
                  <div>
                    <dt className="mono">Focus</dt>
                    <dd>{study.focus}</dd>
                  </div>
                </dl>

                {study.href ? (
                  <Magnetic>
                    <a href={study.href} className="text-link">
                      {study.linkLabel ?? "View project"} <span aria-hidden="true">↗</span>
                    </a>
                  </Magnetic>
                ) : null}
                <p className="case-note mono">{study.note}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="work-foot">
          <span className="mono">More experiments and source</span>
          <a href={site.github} target="_blank" rel="noreferrer" className="text-link">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
