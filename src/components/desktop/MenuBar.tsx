"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { projectApps, statusLabel } from "./apps";
import { Glyph } from "./Glyph";

export function useMumbaiTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function MenuBar({ onOpen }: { onOpen: (id: string) => void }) {
  const time = useMumbaiTime();
  const [menu, setMenu] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!menu) return;
    items.current[0]?.focus();
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener("pointerdown", away);
    return () => window.removeEventListener("pointerdown", away);
  }, [menu]);

  const onMenuKey = (e: React.KeyboardEvent) => {
    const list = items.current.filter(Boolean) as HTMLButtonElement[];
    const i = list.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      list[(i + 1) % list.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      list[(i - 1 + list.length) % list.length]?.focus();
    } else if (e.key === "Escape") {
      e.stopPropagation();
      setMenu(false);
      wrap.current?.querySelector<HTMLButtonElement>(".mb-trigger")?.focus();
    }
  };

  return (
    <header className="menubar">
      <span className="mb-me">
        <i aria-hidden="true" />
        {site.name}
      </span>
      <div className="mb-menu" ref={wrap}>
        <button
          type="button"
          className={`mb-item mb-trigger ${menu ? "is-open" : ""}`}
          aria-haspopup="menu"
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          Projects
        </button>
        {menu && (
          <div className="mb-drop" role="menu" aria-label="Projects" onKeyDown={onMenuKey}>
            {projectApps.map((a, i) => (
              <button
                key={a.id}
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                role="menuitem"
                className="mb-drop-item"
                onClick={() => {
                  setMenu(false);
                  onOpen(a.id);
                }}
              >
                <span className="mb-drop-tile" style={{ background: a.tile, color: a.ink }}>
                  <Glyph name={a.glyph} size={14} stroke={2} />
                </span>
                <span className="mb-drop-name">{a.label}</span>
                <span className="mb-drop-st">{statusLabel[a.project!.status]?.text}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <button type="button" className="mb-item" onClick={() => onOpen("pattern")}>
        Pattern
      </button>
      <button type="button" className="mb-item" onClick={() => onOpen("readme")}>
        About
      </button>
      <button type="button" className="mb-item" onClick={() => onOpen("resume")}>
        Resume
      </button>
      <button type="button" className="mb-item" onClick={() => onOpen("mail")}>
        Contact
      </button>
      <span className="mb-sp" />
      <span className="mb-st">
        <b>{site.availability}</b>
        <span aria-hidden="true"> · </span>
        <span className="tnum">Mumbai {time ?? ""}</span>
      </span>
    </header>
  );
}
