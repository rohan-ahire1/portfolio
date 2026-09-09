"use client";

import { site, skills } from "@/lib/content";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="border-b border-rule">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="display text-[clamp(3.2rem,7vw,6.5rem)] text-ink">
            THE
            <br />
            BUILDER
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="mt-7 h-0.5 max-w-[120px] bg-accent"
            aria-hidden
          />
          <p className="mt-7 mono text-xs text-ink-soft">
            {site.location}
            <br />
            {site.role}
          </p>
        </div>

        <div className="space-y-12 lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[34ch] text-2xl leading-snug text-ink md:text-4xl"
          >
            {site.bio}
          </motion.p>

          <div className="grid grid-cols-1 border-t border-rule sm:grid-cols-2">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`border-b border-rule py-5 pr-6 md:py-6 md:pr-8 ${
                  index % 2 === 0 ? "sm:border-r sm:pr-8" : "sm:pl-8"
                }`}
              >
                <p className="mono mb-4 text-xs text-accent">{skill.group}</p>
                <ul className="space-y-1">
                  {skill.items.map((item) => (
                    <li key={item} className="display text-xl tracking-tight text-ink md:text-2xl">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-5">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="mono inline-flex min-h-[44px] items-center border-b border-ink py-2 text-sm text-ink invert-hover"
            >
              GitHub ↗
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mono inline-flex min-h-[44px] items-center border-b border-ink py-2 text-sm text-ink invert-hover"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
