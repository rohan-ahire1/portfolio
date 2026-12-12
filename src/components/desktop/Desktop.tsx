"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { appById, host, projectApps, systemApps, type App, type AppId } from "./apps";
import { MailBody, PatternBody, ProjectCase, ProjectScreen, ReadmeBody, ResumeBody } from "./Bodies";
import { Glyph } from "./Glyph";
import { MenuBar } from "./MenuBar";
import { MobileHome } from "./MobileHome";

type Rect = { x: number; y: number; w: number; h: number };

type Win = Rect & {
  id: AppId;
  z: number;
  min: boolean;
  max: boolean;
  live: boolean;
  caseOpen: boolean;
  prev?: Rect;
  /** Where the window grows from: the icon that opened it, in window coordinates. */
  origin: { x: number; y: number };
  delay: number;
};

const MENU_H = 34;
const ICON_COL = 206; // two 88px icon columns, gap and right margin
const PHONE_W = 228;
const CASE_W = 320;
const EASE = [0.16, 1, 0.3, 1] as const;

const phoneHeight = (w: number) => Math.round((w - 16) * (844 / 390)) + 16 + MENU_H;

function defaultRect(app: App, vw: number, vh: number, cascade: number): Rect {
  const right = vw - ICON_COL - 24;
  const off = (cascade % 6) * 28;
  if (app.project?.frame === "phone") {
    const w = PHONE_W;
    return { x: right - w - 40 - off, y: 30 + off, w, h: phoneHeight(w) };
  }
  if (app.project) {
    const w = Math.min(1040, right - 80);
    const h = Math.min(Math.round(w * 0.6) + MENU_H, vh - MENU_H - 60);
    return { x: Math.max(24, (right - w) / 2) + off, y: 22 + off, w, h };
  }
  const sizes: Partial<Record<AppId, [number, number]>> = {
    pattern: [680, 700],
    mail: [560, 470],
    resume: [760, 860],
    readme: [440, 420],
  };
  const [sw, sh] = sizes[app.id] ?? [560, 480];
  const w = Math.min(sw, right - 48);
  const h = Math.min(sh, vh - MENU_H - 40);
  return { x: Math.max(24, (right - w) / 2) + off, y: Math.max(16, (vh - MENU_H - h) / 2) + off / 2, w, h };
}

function bootWindows(vw: number, vh: number): Win[] {
  const dh = vh - MENU_H;
  const right = vw - ICON_COL - 24;
  const pw = Math.min(500, Math.round(vw * 0.34));
  const rw = Math.min(660, Math.round(vw * 0.45));
  const ry = Math.round(Math.max(230, dh * 0.33));
  const fy = Math.round(Math.min(dh * 0.44, dh - phoneHeight(200) - 16));
  const base = { min: false, max: false, live: false, caseOpen: false, origin: { x: 0, y: 0 } };
  return [
    { ...base, id: "readme", x: 40, y: dh < 820 ? 20 : 36, w: 440, h: 0, z: 1, delay: 0.05 },
    { ...base, id: "pointer", x: right - 70 - pw, y: 28, w: pw, h: Math.round((pw * 916) / 1200) + MENU_H, z: 2, delay: 0.12 },
    {
      ...base,
      id: "recoup",
      x: Math.round(vw * 0.32),
      y: ry,
      w: rw,
      h: Math.min(Math.round((rw * 916) / 1200) + MENU_H, dh - ry - 20),
      z: 4,
      delay: 0.2,
    },
    { ...base, id: "flaggo", x: right - 190, y: fy, w: 200, h: phoneHeight(200), z: 5, delay: 0.28 },
  ];
}

export function Desktop() {
  const reduce = useReducedMotion();
  const [desk, setDesk] = useState<boolean | null>(null);
  const [wins, setWins] = useState<Win[]>([]);
  const [selected, setSelected] = useState<AppId | null>(null);
  const [focused, setFocused] = useState<AppId | null>(null);
  const iconRefs = useRef(new Map<string, HTMLButtonElement>());
  const winRefs = useRef(new Map<string, HTMLElement>());
  const zTop = useRef(10);
  const cascade = useRef(0);
  const vp = useRef({ w: 1440, h: 900 });

  const originFor = (id: string, r: Rect) => {
    const el = iconRefs.current.get(id);
    if (!el) return { x: r.w / 2, y: 0 };
    const b = el.getBoundingClientRect();
    return { x: b.left + b.width / 2 - r.x, y: b.top + b.height / 2 - r.y };
  };

  const focus = useCallback((id: AppId) => {
    setWins((ws) => {
      const top = Math.max(0, ...ws.map((w) => w.z));
      if (ws.find((w) => w.id === id)?.z === top) return ws;
      zTop.current = top + 1;
      return ws.map((w) => (w.id === id ? { ...w, z: top + 1, min: false } : w));
    });
  }, []);

  const open = useCallback(
    (id: string, opts: { live?: boolean } = {}) => {
      const app = appById(id);
      if (!app) return;
      if (app.id === "resume" && !desk) {
        window.open(site.resume, "_blank", "noopener");
        return;
      }
      setSelected(app.id);
      setFocused(app.id);
      setWins((ws) => {
        const top = Math.max(0, ...ws.map((w) => w.z)) + 1;
        const found = ws.find((w) => w.id === app.id);
        if (found) {
          return ws.map((w) =>
            w.id === app.id ? { ...w, z: top, min: false, live: w.live || !!opts.live } : w,
          );
        }
        const r = defaultRect(app, vp.current.w, vp.current.h, cascade.current++);
        const wide = r.w >= 860;
        return [
          ...ws,
          {
            ...r,
            id: app.id,
            z: top,
            min: false,
            max: false,
            live: !!opts.live,
            caseOpen: !!app.project && (wide || app.project.frame === "phone"),
            origin: originFor(app.id, r),
            delay: 0,
          },
        ];
      });
      history.replaceState(null, "", `#${app.id}`);
      requestAnimationFrame(() => winRefs.current.get(app.id)?.focus({ preventScroll: true }));
    },
    [desk],
  );

  const patch = useCallback((id: AppId, p: Partial<Win> | ((w: Win) => Partial<Win>)) => {
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...(typeof p === "function" ? p(w) : p) } : w)));
  }, []);

  const close = useCallback((id: AppId) => {
    setWins((ws) => ws.filter((w) => w.id !== id));
    if (location.hash === `#${id}`) history.replaceState(null, "", location.pathname);
  }, []);

  // Decide desktop vs phone, then boot.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (min-height: 600px)");
    const set = () => {
      vp.current = { w: window.innerWidth, h: window.innerHeight };
      setDesk(mq.matches);
    };
    set();
    mq.addEventListener("change", set);
    window.addEventListener("resize", set);
    return () => {
      mq.removeEventListener("change", set);
      window.removeEventListener("resize", set);
    };
  }, []);

  const booted = useRef(false);
  useEffect(() => {
    if (!desk || booted.current) return;
    booted.current = true;
    const ws = bootWindows(vp.current.w, vp.current.h).map((w) => ({ ...w, origin: originFor(w.id, w) }));
    const hash = location.hash.slice(1);
    setWins(ws);
    setSelected("recoup");
    setFocused("recoup");
    if (hash && appById(hash)) setTimeout(() => open(hash), 400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desk]);

  // The front window swaps its poster for the running app once the page is idle.
  useEffect(() => {
    if (!desk) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || (conn?.effectiveType && conn.effectiveType !== "4g")) return;
    const t = setTimeout(() => patch("recoup", { live: true }), 2600);
    return () => clearTimeout(t);
  }, [desk, patch]);

  // Esc closes the window that has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const el = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>("[data-win]");
      if (el?.dataset.win) close(el.dataset.win as AppId);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const openIds = new Set(wins.map((w) => w.id));

  return (
    <div className="os">
      <MenuBar onOpen={open} />

      {/* Phone layout. Rendered for every visitor; CSS shows one shell or the other. */}
      <MobileHome />

      <div className="desk" aria-label="Desktop">
        <div className="wordmark">
          <h1>
            Rohan
            <br />
            Ahire
          </h1>
          <p>Full-stack · AI engineer. I ship whole products. Open any icon to run the project right here.</p>
        </div>

        <nav className="icons" aria-label="Projects and files">
          {[...projectApps, ...systemApps].map((app) => (
            <button
              key={app.id}
              type="button"
              ref={(el) => {
                if (el) iconRefs.current.set(app.id, el);
              }}
              className={`icon ${selected === app.id ? "is-sel" : ""}`}
              onClick={() => open(app.id)}
              aria-label={`Open ${app.label}${app.project ? `, ${app.project.subtitle}` : ""}`}
            >
              <span className="tile" style={{ background: app.tile, color: app.ink }}>
                <Glyph name={app.glyph} size={28} />
              </span>
              <span className="lbl">{app.label}</span>
              {openIds.has(app.id) && <i className="running" aria-hidden="true" />}
            </button>
          ))}
        </nav>

        <AnimatePresence>
          {desk &&
            wins.map((w) => {
              const app = appById(w.id)!;
              return (
                <Window
                  key={w.id}
                  win={w}
                  app={app}
                  front={w.id === focused}
                  reduce={!!reduce}
                  register={(el) => {
                    if (el) winRefs.current.set(w.id, el);
                    else winRefs.current.delete(w.id);
                  }}
                  onFocus={() => {
                    focus(w.id);
                    setSelected(w.id);
                    setFocused(w.id);
                  }}
                  onClose={() => close(w.id)}
                  onMin={() => patch(w.id, { min: true })}
                  onMax={() =>
                    patch(w.id, (cur) =>
                      cur.max
                        ? { max: false, ...cur.prev }
                        : {
                            max: true,
                            prev: { x: cur.x, y: cur.y, w: cur.w, h: cur.h },
                            x: 0,
                            y: 0,
                            w: window.innerWidth,
                            h: window.innerHeight - MENU_H,
                          },
                    )
                  }
                  onMove={(x, y) => patch(w.id, { x, y, max: false })}
                  onResize={(rw, rh) => patch(w.id, { w: rw, h: rh, max: false })}
                  onRun={() => patch(w.id, { live: true })}
                  onCase={() => patch(w.id, (cur) => ({ caseOpen: !cur.caseOpen }))}
                  onOpen={open}
                />
              );
            })}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Window ---------- */

function Window({
  win,
  app,
  front,
  reduce,
  register,
  onFocus,
  onClose,
  onMin,
  onMax,
  onMove,
  onResize,
  onRun,
  onCase,
  onOpen,
}: {
  win: Win;
  app: App;
  front: boolean;
  reduce: boolean;
  register: (el: HTMLElement | null) => void;
  onFocus: () => void;
  onClose: () => void;
  onMin: () => void;
  onMax: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number) => void;
  onRun: () => void;
  onCase: () => void;
  onOpen: (id: string) => void;
}) {
  const p = app.project;
  const phone = p?.frame === "phone";
  const url = p ? p.demo ?? p.live : undefined;
  const docked = !!p && !phone && win.caseOpen && win.w >= 860;

  const drag = (e: React.PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button, a")) return;
    onFocus();
    const sx = e.clientX;
    const sy = e.clientY;
    const ox = win.max && win.prev ? e.clientX - win.prev.w / 2 : win.x;
    const oy = win.y;
    document.body.classList.add("is-dragging");
    const move = (ev: PointerEvent) => {
      const x = Math.min(window.innerWidth - 120, Math.max(120 - win.w, ox + ev.clientX - sx));
      const y = Math.min(window.innerHeight - MENU_H - 40, Math.max(0, oy + ev.clientY - sy));
      onMove(x, y);
    };
    const up = () => {
      document.body.classList.remove("is-dragging");
      window.removeEventListener("pointermove", move);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up, { once: true });
  };

  const resize = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onFocus();
    const sx = e.clientX;
    const sy = e.clientY;
    const ow = win.w;
    const oh = win.h;
    document.body.classList.add("is-dragging", "is-resizing");
    const move = (ev: PointerEvent) =>
      onResize(Math.max(420, ow + ev.clientX - sx), Math.max(280, oh + ev.clientY - sy));
    const up = () => {
      document.body.classList.remove("is-dragging", "is-resizing");
      window.removeEventListener("pointermove", move);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up, { once: true });
  };

  const fixedHeight = win.h > 0 && !phone;
  const width = phone ? win.w + (win.caseOpen ? CASE_W : 0) : win.w;

  return (
    <motion.section
      ref={register}
      data-win={win.id}
      tabIndex={-1}
      aria-label={app.label}
      className={`win ${front ? "is-front" : ""} ${phone ? "win-phone" : ""} ${win.max ? "is-max" : ""}`}
      style={{
        left: win.x,
        top: win.y,
        width,
        height: fixedHeight ? win.h : undefined,
        zIndex: 10 + win.z,
        transformOrigin: `${win.origin.x}px ${win.origin.y}px`,
        visibility: win.min ? "hidden" : undefined,
      }}
      initial={reduce ? false : { opacity: 0, scale: 0.18, filter: "blur(6px)" }}
      animate={{
        opacity: win.min ? 0 : 1,
        scale: win.min ? 0.18 : 1,
        filter: "blur(0px)",
        transition: { duration: reduce ? 0 : 0.55, ease: EASE, delay: reduce ? 0 : win.delay },
      }}
      exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.18, filter: "blur(6px)", transition: { duration: 0.32, ease: EASE } }}
      onPointerDownCapture={onFocus}
    >
      <header className="bar" onPointerDown={drag} onDoubleClick={(e) => !(e.target as HTMLElement).closest("button, a") && onMax()}>
        <span className="lights">
          <button type="button" className="light l-close" onClick={onClose} aria-label={`Close ${app.label}`}>
            <Glyph name="close" size={8} stroke={3} />
          </button>
          <button type="button" className="light l-min" onClick={onMin} aria-label={`Minimise ${app.label}`}>
            <Glyph name="min" size={8} stroke={3} />
          </button>
          <button type="button" className="light l-max" onClick={onMax} aria-label={win.max ? `Restore ${app.label}` : `Maximise ${app.label}`} disabled={phone}>
            <Glyph name="max" size={8} stroke={3} />
          </button>
        </span>
        {url ? (
          <span className="url">{host(url)}</span>
        ) : (
          <span className="title">{app.label}</span>
        )}
        {p && url && win.live && !phone && (
          <span className="live-badge">Live</span>
        )}
        {p && (
          <button
            type="button"
            className={`bar-btn ${win.caseOpen ? "is-on" : ""}`}
            onClick={onCase}
            aria-pressed={win.caseOpen}
          >
            <Glyph name="info" size={15} />
            <span>How it&apos;s built</span>
          </button>
        )}
        {url && (
          <a className="bar-btn" href={p!.live ?? url} target="_blank" rel="noreferrer" aria-label={`Open ${app.label} in a new tab`}>
            <Glyph name="external" size={15} />
          </a>
        )}
        {app.id === "resume" && (
          <a className="bar-btn" href={site.resume} download aria-label="Download resume PDF">
            <Glyph name="download" size={15} />
            <span>Download</span>
          </a>
        )}
      </header>

      <div className={`win-body ${docked ? "is-docked" : ""} ${phone ? "is-phone" : ""}`}>
        {p ? (
          <>
            <div
              className="win-view"
              style={phone ? ({ width: win.w, "--s": (win.w - 16) / 390 } as React.CSSProperties) : undefined}
            >
              <ProjectScreen project={p} live={win.live} onRun={onRun} fit={!win.max} />
            </div>
            <AnimatePresence initial={false}>
              {win.caseOpen && (
                <motion.aside
                  key="case"
                  className={`win-case ${docked || phone ? "is-docked" : "is-over"}`}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } }}
                  exit={{ opacity: 0, x: 24, transition: { duration: reduce ? 0 : 0.2 } }}
                  aria-label={`${app.label}: how it's built`}
                >
                  <ProjectCase project={p} />
                </motion.aside>
              )}
            </AnimatePresence>
          </>
        ) : app.id === "readme" ? (
          <ReadmeBody onOpen={onOpen} />
        ) : app.id === "pattern" ? (
          <PatternBody />
        ) : app.id === "mail" ? (
          <MailBody />
        ) : app.id === "resume" ? (
          <ResumeBody />
        ) : null}
      </div>

      {fixedHeight && !win.max && (
        <span className="grip" onPointerDown={resize} aria-hidden="true" />
      )}
    </motion.section>
  );
}
