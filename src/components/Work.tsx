"use client";

import { projects, type Project } from "@/lib/content";
import { LiveInsert } from "@/components/LiveInsert";
import { Magnetic } from "@/components/Magnetic";
import { useActiveSection } from "@/lib/useActiveSection";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const projectIds = projects.map((p) => p.id);

function ProjectSpread({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yNum = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const yContent = useTransform(scrollYProgress, [0, 1], [30, -20]);
  const flip = index % 2 === 1;

  return (
    <article
      ref={ref}
      id={project.id}
      data-cursor-zone={project.id}
      className="signal-project relative border-b border-rule"
    >
      <div className="signal-project-grid mx-auto max-w-[1400px] px-4 md:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Art column */}
        <motion.div
          style={{ y: yNum }}
          className={`signal-project-art lg:col-span-5 ${flip ? "lg:order-2" : ""}`}
        >
          <LiveInsert project={project} />
        </motion.div>

        {/* Content */}
        <motion.div
          style={{ y: yContent }}
          className={`signal-project-copy lg:col-span-7 flex flex-col justify-between gap-8 ${
            flip ? "lg:order-1" : ""
          }`}
        >
          <div>
            <div className="signal-project-meta flex flex-wrap items-center gap-3 mb-4">
              <span className="mono text-xs text-ink-soft">{project.year}</span>
              <span className="h-px w-8 bg-rule" aria-hidden />
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="signal-tag mono text-xs border border-rule rounded-full px-2.5 py-0.5 text-ink-soft"
                >
                  {t}
                </span>
              ))}
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="signal-project-title display text-[clamp(2.3rem,7.25vw,5.9rem)] mb-3"
            >
              {project.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="signal-project-subtitle editorial text-2xl md:text-4xl text-ink mb-6 max-w-[24ch] leading-[1.05]"
            >
              {project.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="signal-project-blurb text-base md:text-lg leading-relaxed text-ink-soft max-w-[65ch]"
            >
              {project.blurb}
            </motion.p>
          </div>

          <div className="signal-project-footer flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-rule pt-6">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="signal-tech mono text-xs bg-paper-secondary rounded px-2 py-1 border border-rule text-ink-soft"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              {project.github && (
                <Magnetic>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="CODE ↗"
                    className="signal-button display text-sm border border-ink rounded px-4 py-2 min-h-[44px] inline-flex items-center invert-hover"
                  >
                    SOURCE ↗
                  </a>
                </Magnetic>
              )}
              {project.live && (
                <Magnetic>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="VISIT ↗"
                    className="signal-button signal-button-primary display text-sm border border-ink rounded bg-ink text-paper px-4 py-2 min-h-[44px] inline-flex items-center hover:bg-accent hover:border-accent transition-colors"
                  >
                    LIVE ↗
                  </a>
                </Magnetic>
              )}
              {!project.live && !project.github && (
                <span className="mono text-xs text-ink-soft self-center">
                  Private / local
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Accent strip */}
      <div
        className="signal-project-accent h-1.5 w-full"
        aria-hidden
      />
    </article>
  );
}

export function Work() {
  const activeProject = useActiveSection(projectIds);

  return (
    <section id="work" className="relative">
      {/* Section masthead */}
      <div className="signal-work-heading border-b border-rule bg-ink text-paper">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8 py-10 md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono text-sm text-paper/70 mb-3">
                SELECTED WORK
              </p>
              <h2 className="display text-[clamp(2.3rem,9vw,6.3rem)]">
                SIX BUILDS
              </h2>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="mt-4 h-[3px] max-w-[120px] bg-accent"
                aria-hidden
              />
            </div>
            <p className="signal-work-intro max-w-sm text-sm md:text-base text-paper/70 leading-relaxed">
              Trading systems, games, a chess coach, document AI, an Android
              utility. Each taken from idea to working software.
            </p>
          </div>
        </div>
      </div>

      {/* Index strip: horizontal scroll retained; edge fade + swipe cue on small screens */}
      <div className="signal-project-index relative border-b border-rule lg:sticky lg:top-[60px] z-30 bg-paper">
        <div className="overflow-x-auto" data-index-scroll>
          <div className="mx-auto max-w-[1400px] px-4 md:px-8 flex min-w-max md:min-w-0 md:flex-wrap">
            {projects.map((p) => {
              const isActive = activeProject === p.id;
              return (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  data-cursor="JUMP"
                  aria-current={isActive ? "true" : undefined}
                  className={`group flex items-center gap-3 border-r border-rule px-4 py-4 min-h-[44px] transition-colors duration-300 ${
                    isActive
                      ? "bg-ink text-paper shadow-[inset_0_-3px_0_var(--color-accent)]"
                      : "hover:bg-ink hover:text-paper"
                  }`}
                >
                  <span
                    className={`mono text-xs ${
                      isActive ? "text-paper/60" : "text-ink-soft group-hover:text-paper/60"
                    }`}
                  >
                    {p.number}
                  </span>
                  <span className="display text-sm md:text-base">{p.title}</span>
                </a>
              );
            })}
          </div>
        </div>
        <div aria-hidden="true" className="index-fade pointer-events-none absolute inset-y-0 right-0 w-16 md:hidden" />
      </div>

      {projects.map((p, i) => (
        <ProjectSpread key={p.id} project={p} index={i} />
      ))}
    </section>
  );
}
