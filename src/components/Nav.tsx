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
      initial={{ y: -40 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className={`fixed inset-x-0 top-0 z-40 border-b border-rule transition-colors duration-300 ${
        solid || open ? "bg-paper" : "bg-paper/95"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2 md:px-8">
        <a href="#top" className="display text-xl tracking-tight md:text-2xl">
          {site.handle}
          <span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor="JUMP"
              aria-current={active === l.href.slice(1) ? "true" : undefined}
              className={`mono text-sm text-ink slash-link ${
                active === l.href.slice(1) ? "slash-link-active" : ""
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contactHref}
            data-cursor="WRITE"
            className="mono hidden min-h-[44px] items-center gap-2 border-b border-ink px-1 py-1.5 text-sm invert-hover sm:inline-flex"
          >
            <span aria-hidden className="inline-block h-2 w-2 bg-status" />
            {site.availability}
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="mono min-h-[44px] min-w-[44px] border border-ink px-3 py-1.5 text-sm invert-hover md:hidden"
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
            className="absolute inset-x-0 top-full z-40 flex max-h-[calc(100dvh-100%)] flex-col overflow-y-auto border-b border-rule bg-paper md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-rule border-t border-rule">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href.slice(1) ? "true" : undefined}
                  className={`slash-link display px-6 py-5 text-3xl ${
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
              className="mono inline-flex min-h-[44px] items-center gap-2 px-6 py-6 text-sm text-ink-soft"
            >
              <span aria-hidden className="inline-block h-2 w-2 bg-status" />
              {site.availability} <span aria-hidden className="text-accent">→</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
