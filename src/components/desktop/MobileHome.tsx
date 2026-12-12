"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { appById, host, projectApps, readmeApp, systemApps, type AppId } from "./apps";
import { MailBody, PatternBody, ProjectCase, ProjectScreen, ReadmeBody } from "./Bodies";
import { Glyph } from "./Glyph";
import { useMumbaiTime } from "./MenuBar";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Phone layout: a home screen of apps; each opens as a full-screen sheet. */
export function MobileHome() {
  const reduce = useReducedMotion();
  const time = useMumbaiTime();
  const [sheet, setSheet] = useState<AppId | null>(null);
  const [live, setLive] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  const open = useCallback((id: AppId) => {
    if (id === "resume") {
      window.open(site.resume, "_blank", "noopener");
      return;
    }
    setLive(false);
    setSheet(id);
    history.pushState({ sheet: id }, "", `#${id}`);
  }, []);

  const close = useCallback(() => {
    if (history.state?.sheet) history.back();
    else setSheet(null);
  }, []);

  useEffect(() => {
    const onPop = () => setSheet((history.state?.sheet as AppId) ?? null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 899px), (max-height: 599px)").matches) return;
    const id = location.hash.slice(1);
    if (id && appById(id) && id !== "resume") {
      history.replaceState({ sheet: id }, "", `#${id}`);
      const t = setTimeout(() => setSheet(id as AppId), 0);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("sheet-open", !!sheet);
    if (sheet) requestAnimationFrame(() => sheetRef.current?.focus({ preventScroll: true }));
  }, [sheet]);

  const app = sheet ? appById(sheet) : undefined;
  const featured = projectApps.filter((a) => a.project?.image);

  return (
    <div className="phone-home">
      <header className="ph-bar">
        <span className="mb-me">
          <i aria-hidden="true" />
          {site.name}
        </span>
        <span className="tnum">Mumbai {time ?? ""}</span>
      </header>

      <section className="ph-hero">
        <h1 className="ph-word">
          Rohan
          <br />
          Ahire
        </h1>
        <p className="ph-pitch">Full-stack · AI engineer. I ship whole products. Tap any app to run it.</p>
        <p className="ph-proof">
          <b>Software Engineer II at Pattern, 3 yrs.</b> Billing for 48+ brands, commissions for 67,000+ ambassadors.
        </p>
        <p className="ph-avail">
          <i aria-hidden="true" />
          {site.availability} · {site.location.split(" · ")[0]}
        </p>
      </section>

      <section className="ph-shelf" aria-label="Featured projects">
        {featured.map((a) => {
          const p = a.project!;
          return (
            <button key={a.id} type="button" className="ph-card" onClick={() => open(a.id)}>
              <span className="ph-card-bar">
                <span className="lights-static" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="url">{host(p.live ?? "")}</span>
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized jpg */}
              <img src={p.frame === "phone" ? p.mobileImage : p.image} alt="" loading="lazy" className={p.frame === "phone" ? "is-phone" : ""} />
              <span className="ph-card-cap">
                <b>{p.name}</b>
                <span>{p.subtitle}</span>
              </span>
            </button>
          );
        })}
      </section>

      <nav className="ph-grid" aria-label="All projects and files">
        {[...projectApps, systemApps[0], readmeApp].map((a) => (
          <button key={a.id} type="button" className="icon" onClick={() => open(a.id)}>
            <span className="tile" style={{ background: a.tile, color: a.ink }}>
              <Glyph name={a.glyph} size={26} />
            </span>
            <span className="lbl">{a.label}</span>
          </button>
        ))}
      </nav>

      <nav className="ph-dock" aria-label="Contact">
        <button type="button" className="dock-btn dock-hot" onClick={() => open("mail")}>
          <Glyph name="mail" size={20} />
          Email
        </button>
        <a className="dock-btn" href={site.resume} target="_blank" rel="noreferrer">
          <Glyph name="resume" size={20} />
          Resume
        </a>
        <a className="dock-btn" href={site.linkedin} target="_blank" rel="noreferrer">
          <Glyph name="linkedin" size={20} />
          LinkedIn
        </a>
        <a className="dock-btn" href={site.github} target="_blank" rel="noreferrer">
          <Glyph name="github" size={20} />
          GitHub
        </a>
      </nav>

      <AnimatePresence>
        {app && (
          <motion.div
            key={app.id}
            ref={sheetRef}
            tabIndex={-1}
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={app.label}
            initial={reduce ? false : { y: "100%" }}
            animate={{ y: 0, transition: { duration: reduce ? 0 : 0.45, ease: EASE } }}
            exit={{ y: reduce ? 0 : "100%", opacity: reduce ? 0 : 1, transition: { duration: reduce ? 0 : 0.3, ease: EASE } }}
          >
            <header className="sheet-bar">
              <button type="button" className="sheet-back" onClick={close}>
                <Glyph name="back" size={18} stroke={2} />
                Home
              </button>
              <span className="title">{app.project ? host(app.project.live ?? app.label) : app.label}</span>
              {app.project?.live && (
                <a className="bar-btn" href={app.project.live} target="_blank" rel="noreferrer" aria-label={`Open ${app.label} in a new tab`}>
                  <Glyph name="external" size={16} />
                </a>
              )}
            </header>
            <div className="sheet-body">
              {app.project ? (
                <>
                  <div className={`sheet-view ${live ? "is-live" : ""}`}>
                    <ProjectScreen project={app.project} live={live} onRun={() => setLive(true)} mobile />
                  </div>
                  <ProjectCase project={app.project} />
                </>
              ) : app.id === "pattern" ? (
                <PatternBody />
              ) : app.id === "mail" ? (
                <MailBody />
              ) : (
                <ReadmeBody onOpen={(id) => open(id as AppId)} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
