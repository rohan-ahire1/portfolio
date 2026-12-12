"use client";

import { useEffect, useRef, useState } from "react";
import { now, site, skills, type Project } from "@/lib/content";
import { host, mailto, statusLabel } from "./apps";
import { Glyph } from "./Glyph";
import { PrivateArt } from "./PrivateArt";

/* ---------- Project ---------- */

export function StatusPill({ status }: { status: string }) {
  const s = statusLabel[status] ?? { text: status, live: false };
  return (
    <span className={`pill ${s.live ? "pill-live" : ""}`}>
      <i aria-hidden="true" />
      {s.text}
    </span>
  );
}

const DESKTOP_W = 1280;

/** The running app, or its poster until the visitor asks for it. */
export function ProjectScreen({
  project,
  live,
  onRun,
  mobile = false,
  fit = false,
}: {
  project: Project;
  live: boolean;
  onRun: () => void;
  mobile?: boolean;
  /** Shrink the live site to a 1280px-wide desktop view so it matches the poster. */
  fit?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [scale, setScale] = useState(1);
  const box = useRef<HTMLDivElement>(null);
  const url = project.demo ?? project.live;
  const phone = project.frame === "phone";
  const poster = phone && (mobile || project.mobileImage) ? project.mobileImage ?? project.image : project.image;
  const scaled = fit && !phone && !mobile;

  useEffect(() => {
    const el = box.current;
    if (!scaled || !el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / DESKTOP_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [scaled]);

  if (!url && !project.image) {
    return (
      <div className="screen screen-private">
        <PrivateArt id={project.id} accent={project.accent} label={`${project.name}, drawn`} />
      </div>
    );
  }

  return (
    <div ref={box} className={`screen ${phone ? "screen-phone" : ""}`}>
      {live && url ? (
        <>
          <iframe
            src={url}
            title={`${project.name}, running live`}
            className={phone && !mobile ? "frame-phone" : scaled && scale < 1 ? "frame-fit" : "frame-full"}
            style={scaled && scale < 1 ? ({ "--s": scale } as React.CSSProperties) : undefined}
            allow="fullscreen; clipboard-write"
            onLoad={() => setLoaded(true)}
          />
          {!loaded && (
            <div className="screen-loading" role="status">
              <span className="spinner" aria-hidden="true" />
              Starting {host(url)}
            </div>
          )}
        </>
      ) : (
        <>
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized jpg
            <img src={poster} alt={`${project.name} screenshot`} draggable={false} />
          )}
          {url && (
            <button type="button" className="run" onClick={onRun}>
              <Glyph name="play" size={16} stroke={2} />
              Run it here
            </button>
          )}
        </>
      )}
    </div>
  );
}

export function ProjectCase({ project }: { project: Project }) {
  const url = project.live;
  const s = statusLabel[project.status];
  return (
    <div className="case">
      <div className="case-head">
        <h2>{project.name}</h2>
        <p className="case-sub">{project.subtitle}</p>
        <div className="case-meta">
          <StatusPill status={project.status} />
          <span className="tnum">{project.year}</span>
        </div>
      </div>
      {project.video && (
        <video className="case-video" src={project.video} controls muted playsInline preload="metadata" />
      )}
      <p className="case-blurb">{project.blurb}</p>
      <h3>Built with</h3>
      <ul className="stack">
        {project.stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="case-actions">
        {url && (
          <a className="btn btn-hot" href={url} target="_blank" rel="noreferrer">
            Open {host(url).split("/")[0]}
            <Glyph name="external" size={15} stroke={2} />
          </a>
        )}
        {project.github && (
          <a className="btn" href={project.github} target="_blank" rel="noreferrer">
            Source
            <Glyph name="external" size={15} stroke={2} />
          </a>
        )}
        {!url && s && !s.live && (
          <a className="btn btn-hot" href={mailto(`Hi Rohan, could you walk me through ${project.name}?`)}>
            Ask for a walkthrough
            <Glyph name="mail" size={15} stroke={2} />
          </a>
        )}
      </div>
    </div>
  );
}

/* ---------- README ---------- */

export function ReadmeBody({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="readme">
      {site.photo && (
        // eslint-disable-next-line @next/next/no-img-element -- static export
        <img className="readme-photo" src={site.photo} alt={site.name} />
      )}
      <p className="h"># {site.name}</p>
      <p>Software Engineer II at Pattern, 3 yrs.</p>
      <p className="dim">- billing + payments for 48+ brands</p>
      <p className="dim">- commissions for 67,000+ ambassadors</p>
      <p className="dim">- a read-only DB MCP server the team&apos;s</p>
      <p className="dim">&nbsp; AI agents query every day</p>
      <p>&nbsp;</p>
      <p className="h">## Right now</p>
      {now.map((n) => (
        <p key={n} className="dim">
          - {n}
        </p>
      ))}
      <p>&nbsp;</p>
      <p>
        Open a project on the right, or read{" "}
        <button type="button" className="link" onClick={() => onOpen("pattern")}>
          Pattern
        </button>{" "}
        for the day job.
      </p>
    </div>
  );
}

/* ---------- Pattern ---------- */

const measured = [
  { label: "Slow query", before: "~60 s", after: "0.5 s", note: "120× faster after indexing" },
  { label: "Ambassadors paid", after: "67,000+", note: "on the commission system I built" },
  { label: "Brands billed", after: "48+", note: "billing and payments" },
  { label: "Creators onboarded", after: "1,200+", note: "NextWave creator platform" },
  { label: "Role", before: "SE I", after: "SE II", note: "3 years" },
];

export function PatternBody() {
  return (
    <div className="doc">
      <h2>Three years at Pattern</h2>
      <p className="doc-lede">{site.bio}</p>
      <h3>Measured</h3>
      <table className="measure">
        <tbody>
          {measured.map((m) => (
            <tr key={m.label}>
              <th scope="row">{m.label}</th>
              <td className="tnum">
                {m.before && (
                  <>
                    <span className="before">{m.before}</span>
                    <span className="arrow" aria-label="to">
                      →
                    </span>
                  </>
                )}
                <b>{m.after}</b>
              </td>
              <td className="note">{m.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>AI tooling the team uses</h3>
      <ul className="plain">
        <li>A read-only database MCP server, so AI agents can query production data safely.</li>
        <li>An MCP chat that lets support dig into incidents without an engineer.</li>
        <li>A pipeline that triages errors and opens fixes.</li>
      </ul>
      <h3>Recognition</h3>
      <ul className="plain">
        <li>5th of 60+ teams, Pattern Innovation Cup 2026.</li>
      </ul>
      <h3>Tools</h3>
      <dl className="skills">
        {skills.map((g) => (
          <div key={g.group}>
            <dt>{g.group}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
      <p className="doc-foot">Client work at Pattern is under NDA, so it isn&apos;t shown here.</p>
    </div>
  );
}

/* ---------- Mail ---------- */

export function MailBody() {
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <form
      className="mail"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailto(body);
      }}
    >
      <div className="mail-row">
        <span>To</span>
        <span className="mail-to">{site.email}</span>
        <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
          <Glyph name={copied ? "check" : "copy"} size={16} />
        </button>
        <span className="sr-only" role="status">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
      <div className="mail-row">
        <span>Subject</span>
        <span>Hello — via rohanahire.com</span>
      </div>
      <label className="sr-only" htmlFor="mail-body">
        Message
      </label>
      <textarea
        id="mail-body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Hi Rohan, we're hiring for…"
        rows={6}
      />
      <div className="mail-actions">
        <button type="submit" className="btn btn-hot">
          Open in my mail app
          <Glyph name="mail" size={15} stroke={2} />
        </button>
        <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn" href={site.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
      <p className="mail-note">{site.location}. Open to remote roles in US and EU teams.</p>
    </form>
  );
}

/* ---------- Resume ---------- */

export function ResumeBody() {
  return (
    <div className="resume">
      <iframe src={`${site.resume}#view=FitH`} title="Rohan Ahire, resume (PDF)" />
    </div>
  );
}
