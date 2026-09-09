"use client";

import { LiveInsert } from "@/components/LiveInsert";
import { Magnetic } from "@/components/Magnetic";
import { projects, type Project } from "@/lib/content";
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
  const yArt = useTransform(scrollYProgress, [0, 1], [28, -36]);
  const yContent = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const flip = index % 2 === 1;

  return (
    <article ref={ref} id={project.id} data-cursor-zone={project.id} className="relative border-b border-rule">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-12 lg:items-start lg:gap-12">
        <motion.div
          style={{ y: yArt }}
          className={`lg:col-span-6 ${flip ? "lg:order-2" : "lg:order-1"}`}
        >
          <LiveInsert project={project} />
        </motion.div>

        <motion.div
          style={{ y: yContent }}
          className={`flex flex-col gap-10 lg:col-span-6 ${flip ? "lg:order-1" : "lg:order-2"}`}
        >
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule pb-3 mono text-xs text-ink-soft">
              <span className="text-accent">{project.number}</span>
              <span>{project.year}</span>
              <span className="h-3 w-px bg-rule" aria-hidden />
              <span>{project.status}</span>
              {project.tags.map((tag) => (
                <span key={tag} className="text-muted">
                  {tag}
                </span>
              ))}
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="display mb-4 text-[clamp(2.8rem,7vw,6.8rem)] text-ink"
            >
              {project.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 max-w-[34ch] text-xl leading-snug text-ink-soft md:text-2xl"
            >
              {project.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="max-w-[65ch] text-base leading-relaxed text-ink-soft md:text-lg"
            >
              {project.blurb}
            </motion.p>
          </div>

          <div className="flex flex-col gap-6 border-t border-rule pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex max-w-[40ch] flex-wrap gap-x-4 gap-y-2 mono text-xs text-muted">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="flex shrink-0 gap-3">
              {project.github && (
                <Magnetic>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="CODE ↗"
                    className="display inline-flex min-h-[44px] items-center border border-ink px-4 py-2 text-sm text-ink invert-hover"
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
                    className="display inline-flex min-h-[44px] items-center border border-ink bg-ink px-4 py-2 text-sm text-paper transition-colors duration-200 hover:border-accent hover:bg-accent"
                  >
                    LIVE ↗
                  </a>
                </Magnetic>
              )}
              {!project.live && !project.github && (
                <span className="self-center mono text-xs text-muted">Private / local</span>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="h-1 w-full bg-accent" aria-hidden />
    </article>
  );
}

export function Work() {
  const activeProject = useActiveSection(projectIds);

  return (
    <section id="work" className="relative">
      <div className="border-b border-rule bg-paper">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(3.4rem,9vw,8rem)] text-ink lg:col-span-8">
            SIX BUILDS
          </h2>
          <p className="max-w-[36ch] text-base leading-relaxed text-ink-soft lg:col-span-4 lg:pb-1">
            Trading systems, games, a chess coach, document AI, an Android utility, each taken from idea to working software.
          </p>
        </div>
      </div>

      <div className="relative z-30 border-b border-rule bg-paper lg:sticky lg:top-[60px]">
        <div className="overflow-x-auto" data-index-scroll>
          <div className="mx-auto flex min-w-max max-w-[1400px] px-4 md:min-w-0 md:flex-wrap md:px-8">
            {projects.map((project) => {
              const isActive = activeProject === project.id;
              return (
                <a
                  key={project.id}
                  href={`#${project.id}`}
                  data-cursor="JUMP"
                  aria-current={isActive ? "true" : undefined}
                  className={`group flex min-h-[44px] items-center gap-3 border-r border-rule px-4 py-4 transition-colors duration-200 ${
                    isActive
                      ? "bg-ink text-paper border-b-2 border-accent"
                      : "text-ink hover:bg-paper-2"
                  }`}
                >
                  <span className={`mono text-xs ${isActive ? "text-paper/65" : "text-accent"}`}>
                    {project.number}
                  </span>
                  <span className="display text-sm md:text-base">{project.title}</span>
                </a>
              );
            })}
          </div>
        </div>
        <div aria-hidden="true" className="index-fade pointer-events-none absolute inset-y-0 right-0 w-14 md:hidden" />
      </div>

      {projects.map((project, index) => (
        <ProjectSpread key={project.id} project={project} index={index} />
      ))}
    </section>
  );
}
