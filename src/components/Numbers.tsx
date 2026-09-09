"use client";

import { stats } from "@/lib/content";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

function StatCell({
  stat,
  index,
  className = "",
}: {
  stat: (typeof stats)[number];
  index: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  // Start at the final value so SSR, bots, and no-JS readers see real
  // numbers; restart from zero for the count-up once scrolled into view.
  const count = useMotionValue(stat.value);
  const rounded = useTransform(count, (v) =>
    stat.decimals ? v.toFixed(stat.decimals) : Math.round(v).toLocaleString("en-IN"),
  );

  useEffect(() => {
    if (!inView) return;
    count.set(0);
    const controls = animate(count, stat.value, {
      duration: 1.4,
      delay: index * 0.12,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, count, stat.value, index]);

  // Assistive tech gets one stable final value, not the count-up frames.
  const finalText = stat.decimals
    ? `${stat.value.toFixed(stat.decimals)}${stat.suffix}`
    : `${Math.round(stat.value).toLocaleString("en-IN")}${stat.suffix}`;

  return (
    <div ref={ref} className={`signal-stat bg-paper p-6 md:p-8 ${className}`}>
      <p
        className="display text-[clamp(2.3rem,5.5vw,4rem)] text-ink leading-none"
        aria-label={`${finalText} ${stat.label}`}
      >
        <motion.span aria-hidden="true">{rounded}</motion.span>
        <span className="text-accent" aria-hidden="true">{stat.suffix}</span>
      </p>
      <p className="signal-stat-label mono text-sm text-ink mt-3">{stat.label}</p>
      <p className="signal-stat-note mono text-xs text-ink-soft mt-1">{stat.note}</p>
    </div>
  );
}

export function Numbers() {
  return (
    <section id="numbers" className="signal-numbers border-b border-rule bg-paper-secondary/40">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8 py-12 md:py-16">
        <h2 className="signal-numbers-title display text-[clamp(2rem,5vw,3.8rem)] mb-8">
          BY THE NUMBERS
        </h2>
        <div className="signal-stat-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px border-y border-rule bg-rule">
          {stats.map((s, i) => (
            <StatCell
              key={s.label}
              stat={s}
              index={i}
              // avoid an ink-colored hole when the 2-col layout has an odd cell
              className={
                i === stats.length - 1 && stats.length % 2 === 1
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
