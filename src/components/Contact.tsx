"use client";

import { Magnetic } from "@/components/Magnetic";
import { contactHref, site } from "@/lib/content";
import { motion } from "framer-motion";

const colophon = [
  {
    label: "TYPE",
    lines: ["Space Grotesk — display", "Source Serif 4 — body", "IBM Plex Mono — labels"],
  },
  {
    label: "STACK",
    lines: ["Next.js 16 · Tailwind 4 · Framer Motion", "Deployed from a laptop in India"],
  },
  {
    label: "EDITION",
    lines: [
      "Vol. 01 — Personal Issue",
      `Set & shipped ${new Date().getFullYear()}`,
      "No trackers, no cookies",
    ],
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden stripes">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8 py-20 md:py-32">
        <p className="mono text-sm text-ink-soft mb-4">SECTION 05 — CONTACT</p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="display text-[clamp(2.6rem,11vw,8rem)] leading-[0.95] mb-8 max-w-full min-w-0 break-words"
        >
          LET&apos;S BUILD
          <br />
          SOMETHING
          <span className="text-accent">.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-2xl text-ink-soft max-w-[65ch] mb-12"
        >
          Have a product idea, a market system, or a messy workflow that needs
          software? Drop a line — I reply fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row flex-wrap gap-4 min-w-0"
        >
          <Magnetic className="block sm:inline-block min-w-0 max-w-full">
            <a
              href={contactHref}
              data-cursor="WRITE"
              className="display text-sm sm:text-lg md:text-3xl border-2 border-ink rounded-md bg-ink text-paper px-5 py-4 sm:px-8 sm:py-5 hover:bg-accent hover:border-accent transition-colors duration-300 inline-flex w-full sm:w-auto max-w-full justify-center items-center gap-3 sm:gap-4 break-words"
            >
              {site.email}
              <span aria-hidden>→</span>
            </a>
          </Magnetic>
          <Magnetic className="block sm:inline-block">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="CODE ↗"
              className="display text-sm sm:text-lg md:text-3xl border-2 border-ink rounded-md px-5 py-4 sm:px-8 sm:py-5 min-h-[44px] invert-hover inline-flex w-full sm:w-auto justify-center items-center"
            >
              GITHUB ↗
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* Colophon */}
      <div className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-3">
          {colophon.map((col, i) => (
            <div
              key={col.label}
              className={`p-5 md:p-6 mono text-xs text-ink-soft leading-relaxed ${
                i < colophon.length - 1 ? "border-b md:border-b-0 md:border-r border-rule" : ""
              }`}
            >
              <p className="text-ink text-xs mb-3 flex items-center gap-2">
                <span aria-hidden className="inline-block h-2 w-2 bg-accent" />
                {col.label}
              </p>
              {col.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8 py-6 flex flex-wrap items-center justify-between gap-4 mono text-xs text-ink-soft">
          <span>
            © {new Date().getFullYear()} {site.name.toUpperCase()}
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-status animate-pulse" />
            {site.availability.toUpperCase()}
          </span>
          <a href="#top" data-cursor="TOP ↑" className="slash-link text-ink inline-flex items-center min-h-[44px]">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
