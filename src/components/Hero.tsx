"use client";

import { Magnetic } from "@/components/Magnetic";
import { marquee, site } from "@/lib/content";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Fragment } from "react";

const MarketStatus = dynamic(
  () => import("@/components/MarketStatus").then((m) => m.MarketStatus),
  { ssr: false },
);

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const nameWords = site.name.toUpperCase().split(" ");
  let charIndex = 0;

  return (
    <section
      id="top"
      className="relative min-h-[100svh] pt-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Issue meta row */}
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="flex flex-wrap items-center justify-between gap-3 mono text-xs md:text-sm text-ink-soft border-b border-rule pb-3"
        >
          <span>VOL. 01 — PERSONAL ISSUE</span>
          <span className="hidden md:block">
            <MarketStatus />
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse" />
            {site.location}
          </span>
          <span className="hidden sm:inline">{site.role}</span>
        </motion.div>
      </div>

      {/* Giant name */}
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8 py-8 md:py-12 flex-1 flex flex-col justify-center">
        <div className="overflow-hidden">
          <h1
            className="display text-[clamp(3.2rem,14.5vw,11rem)] text-ink select-none"
            aria-label={site.name}
          >
            {nameWords.map((word, w) => (
              <Fragment key={`${word}-${w}`}>
                <span className="inline-block whitespace-nowrap">
                  {word.split("").map((ch, i) => (
                    <motion.span
                      key={`${ch}-${i}`}
                      className="inline-block"
                      initial={{ y: "110%", rotate: 6, opacity: 0 }}
                      animate={{ y: "0%", rotate: 0, opacity: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.35 + charIndex++ * 0.035,
                        ease,
                      }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
                {w < nameWords.length - 1 && " "}
              </Fragment>
            ))}
          </h1>
        </div>

        <div className="mt-5 md:mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
            className="md:col-span-7 text-xl md:text-3xl leading-snug max-w-[65ch] font-body text-ink-soft"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05, ease }}
            className="md:col-span-5 md:text-right space-y-4"
          >
            <p className="mono text-xs md:text-sm text-ink-soft leading-relaxed">
              The six projects I&apos;d show first —
              <br />
              markets, games, AI, mobile.
            </p>
            <div className="flex md:justify-end gap-3">
              <Magnetic>
                <a
                  href="#work"
                  data-cursor="READ"
                  className="display text-sm md:text-base border border-ink rounded bg-ink text-paper px-5 py-3 min-h-[44px] inline-flex items-center hover:bg-accent hover:border-accent transition-colors duration-300"
                >
                  READ THE WORK <span aria-hidden className="ml-1">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CODE ↗"
                  className="display text-sm md:text-base border border-ink rounded px-5 py-3 min-h-[44px] inline-flex items-center invert-hover"
                >
                  GITHUB
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Dual marquee (decorative loop: one sr-only copy for AT) */}
      <p className="sr-only">Tools of the trade: {marquee.join(", ")}.</p>
      <div className="border-y border-rule bg-ink text-paper overflow-hidden" aria-hidden="true">
        <div className="marquee-track flex animate-marquee whitespace-nowrap py-3">
          {[...marquee, ...marquee].map((item, i) => (
            <span
              key={`a-${i}`}
              className="display text-xl md:text-3xl mx-6 md:mx-10 inline-flex items-center gap-6"
            >
              {item}
              <span className="text-accent text-lg">■</span>
            </span>
          ))}
        </div>
      </div>
      <div className="border-b border-rule bg-paper overflow-hidden" aria-hidden="true">
        <div className="marquee-track flex animate-marquee-rev whitespace-nowrap py-2">
          {[...marquee].reverse().concat([...marquee].reverse()).map((item, i) => (
            <span
              key={`b-${i}`}
              className="mono text-xs mx-5 text-ink-soft"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
