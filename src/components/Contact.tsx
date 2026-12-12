import { contactHref, site } from "@/lib/content";
import { Magnetic } from "@/components/Magnetic";

export function Contact() {
  return (
    <footer id="contact" className="contact-section">
      <div className="shell contact-inner">
        <div className="contact-copy">
          <p className="contact-kicker mono">Have a website that is not pulling its weight?</p>
          <h2>Send the website.</h2>
          <p>
            I will take a look, tell you what I would change, and we can decide if
            it is worth doing.
          </p>
        </div>
        <Magnetic className="contact-action-wrap">
          <a href={contactHref} className="contact-action">
            <span>Send your website</span>
            <span aria-hidden="true">↗</span>
          </a>
        </Magnetic>
        <div className="contact-meta">
          <span className="mono">{site.email}</span>
          <div className="contact-links">
            <a href={site.github} target="_blank" rel="noreferrer" className="text-link">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-link">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
      <div className="shell footer-bar mono">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href="#top" className="text-link">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
