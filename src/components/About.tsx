import { site } from "@/lib/content";

const process = [
  {
    title: "Find the story",
    body: "We get clear on the service, the proof, and what a good enquiry looks like.",
  },
  {
    title: "Make it obvious",
    body: "I shape the page so the right visitor understands the offer and the next step quickly.",
  },
  {
    title: "Ship the details",
    body: "I build the responsive page, wire the essentials, and leave you with something you can use.",
  },
];

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="shell about-inner">
        <div className="about-lead">
          <h2>Clear from the first scroll.</h2>
          <p>
            Your website should answer three questions quickly: what you do, why
            someone should trust you, and how to start.
          </p>
        </div>

        <ol className="process-list">
          {process.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="about-footer">
          <p className="mono">Independent builder. Based in {site.location}.</p>
          <div className="about-links">
            <a href={site.github} target="_blank" rel="noreferrer" className="text-link">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-link">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
