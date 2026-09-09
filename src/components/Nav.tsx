"use client";

import { contactHref, site } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#now", label: "Now" },
  { href: "#contact", label: "Contact" },
];

const sectionIds = ["work", "about", "now", "contact"];

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useMotionValueEvent(scrollY, "change", (y) => {
    setSolid(y > 40);
  });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className={`signal-nav fixed top-0 inset-x-0 z-40 border-b border-rule transition-colors duration-300 ${
        solid || open ? "bg-paper" : "bg-transparent"
      }`}
    >
      <div className="signal-nav-inner mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2 md:px-8">
        <a href="#top" className="signal-brand display text-xl tracking-tight md:text-2xl">
          {site.handle}
          <span className="text-accent" aria-hidden="true">.</span>
        </a>

        <nav aria-label="Primary" className="signal-nav-links hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor="JUMP"
              aria-current={active === l.href.slice(1) ? "true" : undefined}
              className={`signal-nav-link mono text-sm text-ink slash-link ${
                active === l.href.slice(1) ? "slash-link-active" : ""
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="signal-nav-actions flex items-center gap-3">
          <a
            href={contactHref}
            data-cursor="WRITE"
            className="signal-availability mono hidden sm:inline-flex items-center gap-2 text-sm border border-ink rounded px-3 py-1.5 min-h-[44px] invert-hover"
          >
            <span aria-hidden className="signal-status-dot inline-block h-2 w-2 rounded-full bg-status" />
            {site.availability}
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="signal-menu-button mono md:hidden text-sm border border-ink rounded px-3 py-1.5 min-h-[44px] min-w-[44px] invert-hover"
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="signal-mobile-menu absolute inset-x-0 top-full z-40 flex flex-col bg-paper border-b border-rule shadow-[0_12px_24px_-16px_rgba(17,24,39,0.22)] md:hidden max-h-[calc(100dvh-100%)] overflow-y-auto"
          >
            <nav aria-label="Mobile" className="signal-mobile-links flex flex-col divide-y divide-rule border-t border-rule">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href.slice(1) ? "true" : undefined}
                  className={`signal-mobile-link slash-link display text-4xl px-6 py-5 ${
                    active === l.href.slice(1) ? "slash-link-active text-ink" : "text-ink"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href={contactHref}
              onClick={() => setOpen(false)}
              className="signal-mobile-availability mono text-sm px-6 py-6 text-ink-soft inline-flex items-center gap-2 min-h-[44px]"
            >
              <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-status" />
              {site.availability} <span aria-hidden className="text-accent">→</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
