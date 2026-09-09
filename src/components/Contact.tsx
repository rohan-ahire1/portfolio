"use client";

import { Magnetic } from "@/components/Magnetic";
import { contactHref, site } from "@/lib/content";
import { motion } from "framer-motion";

const colophon = [
  {
    label: "TYPE",
    lines: ["Inter Tight / display", "Source Serif 4 / body", "IBM Plex Mono / labels"],
  },
  {
    label: "STACK",
    lines: ["Next.js 16 / Tailwind 4 / Framer Motion", "Deployed from a laptop in India"],
  },
  {
    label: "EDITION",
    lines: ["Vol. 01 / Personal Issue", `Set and shipped ${new Date().getFullYear()}`, "No trackers, no cookies"],
  },
];

export function Contact() {
  return (
    <section id="contact" className="contact-finale relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4 py-20 md:px-8 md:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="display mb-8 max-w-[12ch] text-[clamp(3.3rem,10vw,8.5rem)] leading-[0.9] text-paper"
        >
          LET&apos;S BUILD
          <br />
          SOMETHING<span className="text-accent">.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 max-w-[55ch] text-lg leading-relaxed text-ink-soft md:text-2xl"
        >
          Have a product idea, a market system, or a messy workflow that needs software? Drop a line. I reply fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex min-w-0 flex-col gap-4 sm:flex-row sm:flex-wrap"
        >
          <Magnetic className="block min-w-0 max-w-full sm:inline-block">
            <a
              href={contactHref}
              data-cursor="WRITE"
              className="display inline-flex min-h-[56px] w-full max-w-full items-center justify-between gap-4 border border-paper bg-paper px-5 py-4 text-base text-ink transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-paper sm:w-auto sm:px-7 sm:text-xl md:text-2xl"
            >
              <span className="break-all sm:break-normal">{site.email}</span>
              <span aria-hidden className="text-accent">→</span>
            </a>
          </Magnetic>
          <Magnetic className="block sm:inline-block">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="CODE ↗"
              className="display inline-flex min-h-[56px] w-full items-center justify-center border border-paper px-5 py-4 text-base text-paper invert-hover sm:w-auto sm:px-7 sm:text-xl md:text-2xl"
            >
              GITHUB ↗
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <div className="border-t border-rule">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 md:grid-cols-3">
          {colophon.map((column, index) => (
            <div
              key={column.label}
              className={`p-5 mono text-xs leading-relaxed text-ink-soft md:p-6 ${
                index < colophon.length - 1 ? "border-b border-rule md:border-b-0 md:border-r" : ""
              }`}
            >
              <p className="mb-3 text-xs text-paper">{column.label}</p>
              {column.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 py-6 mono text-xs text-ink-soft md:px-8">
          <span>© {new Date().getFullYear()} {site.name.toUpperCase()}</span>
          <span>{site.availability.toUpperCase()}</span>
          <a href="#top" data-cursor="TOP ↑" className="slash-link inline-flex min-h-[44px] items-center text-paper">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
