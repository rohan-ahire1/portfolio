"use client";

import { ProjectArt } from "@/components/ProjectArt";
import type { Project } from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * A project's artwork can become the real app in place, without changing
 * the surrounding work spread or navigating the visitor away from the page.
 */
export function LiveInsert({ project }: { project: Project }) {
  const [active, setActive] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  if (!project.demo) {
    return (
      <div className="relative">
        <ProjectArt projectId={project.id} number={project.number} />
        <ProjectMeta project={project} />
      </div>
    );
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {active ? (
          <motion.div
            key="live"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            data-cursor-native
            role="region"
            aria-label={`${project.title} / live demo`}
            className="flex flex-col overflow-hidden border border-ink bg-paper"
          >
            <div className="flex items-center justify-between gap-3 border-b border-ink bg-ink px-3 py-2 mono text-xs text-paper">
              <span className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 bg-accent" aria-hidden />
                LIVE INSERT / {project.title}
              </span>
              <span className="flex items-center gap-3">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="slash-link text-paper"
                  data-cursor="OPEN ↗"
                >
                  OPEN FULL ↗
                </a>
                <button
                  onClick={() => {
                    setActive(false);
                    window.requestAnimationFrame(() => triggerRef.current?.focus());
                  }}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-paper px-1.5 py-0.5 text-paper invert-hover"
                  aria-label="Close live insert"
                  data-cursor="CLOSE"
                >
                  <span aria-hidden>×</span>
                </button>
              </span>
            </div>
            <iframe
              src={project.demo}
              title={`${project.title} / live demo`}
              className="aspect-[4/3] w-full bg-paper-2 lg:aspect-[4/5]"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
            <div className="border-t border-ink px-3 py-3 mono text-xs text-ink-soft">
              THE REAL APP, RUNNING IN THE PAGE. NOT A VIDEO.
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="art"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ProjectArt projectId={project.id} number={project.number} />
            <button
              ref={triggerRef}
              onClick={() => setActive(true)}
              data-cursor="PLAY ▶"
              className="display mt-3 inline-flex min-h-[44px] w-full items-center justify-center border border-ink bg-ink px-4 py-3 text-sm text-paper transition-colors duration-200 hover:border-accent hover:bg-accent md:text-base"
            >
              <span aria-hidden>▶</span>&nbsp; TRY {project.title}
            </button>
            <ProjectMeta project={project} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-rule pt-3 mono text-xs text-muted">
      <span className="text-accent">FIG. {project.number}</span>
      <span>{project.status}</span>
    </div>
  );
}
