import { site } from "@/lib/content";

export function Now() {
  return (
    <section id="now" className="now-section" aria-label="Now">
      <div className="shell now-inner">
        <span className="now-label mono">Now</span>
        <p>
          Building Scoutline, testing a clearer outreach workflow, and looking for
          service businesses with a website that could work harder.
        </p>
        <span className="mono now-location">{site.location}</span>
      </div>
    </section>
  );
}
