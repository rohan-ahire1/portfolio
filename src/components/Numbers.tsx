import { skills } from "@/lib/content";

export function Numbers() {
  return (
    <section id="numbers" className="credibility-section">
      <div className="shell credibility-inner">
        <div className="credibility-copy">
          <h2>The page is only half the job.</h2>
          <p>
            I care about the parts visitors do not see too: fast loading, useful
            content structure, responsive behavior, and a handoff that stays simple.
          </p>
        </div>
        <div className="toolkit" aria-label="Technical toolkit">
          {skills.map((group) => (
            <div key={group.group} className="toolkit-group">
              <h3>{group.group}</h3>
              <p>{group.items.join(" / ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
