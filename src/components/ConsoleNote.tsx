"use client";

import { site } from "@/lib/content";
import { useEffect } from "react";

let logged = false;

export function ConsoleNote() {
  useEffect(() => {
    if (logged) return;
    logged = true;
    console.log(
      "%c ROHAN. %c VOL. 01 / PERSONAL ISSUE %c\n\nInspecting the source? Correct instinct.\nThe whole thing is hand-set Next.js + Tailwind. No template.\nWant to talk shop? " +
        site.email,
      "background:#365cf5;color:#f5f1e8;font-family:monospace;font-size:14px;padding:4px 8px;",
      "background:#111827;color:#d9ff57;font-family:monospace;font-size:14px;padding:4px 8px;",
      "color:#59677a;font-family:monospace;font-size:12px;",
    );
  }, []);

  return null;
}
