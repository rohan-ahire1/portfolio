import { Desktop } from "@/components/desktop/Desktop";
import { contactHref, projects, site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Desktop />
      <noscript>
        <main className="doc" style={{ background: "#f3f2ee", maxWidth: 760, margin: "48px auto", borderRadius: 10 }}>
          <h2>{site.name}</h2>
          <p className="doc-lede">{site.bio}</p>
          {projects.map((p) => (
            <p key={p.id}>
              <b>{p.name}</b> — {p.subtitle}. {p.live && <a href={p.live}>{p.live}</a>}
            </p>
          ))}
          <p>
            <a href={site.resume}>Resume (PDF)</a> · <a href={contactHref}>{site.email}</a> ·{" "}
            <a href={site.linkedin}>LinkedIn</a> · <a href={site.github}>GitHub</a>
          </p>
        </main>
      </noscript>
    </>
  );
}
