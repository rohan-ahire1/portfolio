import { projects, site, type Project } from "@/lib/content";

export type AppId = Project["id"] | "readme" | "pattern" | "resume" | "mail";

export type App = {
  id: AppId;
  label: string;
  glyph: string;
  tile: string;
  /** Glyph colour on the tile. */
  ink: string;
  project?: Project;
};

const CHROME = "#f3f2ee";
const INK = "#15161a";

export const projectApps: App[] = projects.map((p) => ({
  id: p.id,
  label: p.name,
  glyph: p.id,
  tile: p.accent,
  ink: "#fff",
  project: p,
}));

export const systemApps: App[] = [
  { id: "pattern", label: "Pattern", glyph: "pattern", tile: INK, ink: "#fff" },
  { id: "resume", label: "Resume.pdf", glyph: "resume", tile: CHROME, ink: INK },
  { id: "mail", label: "Email me", glyph: "mail", tile: "#ff6a2b", ink: "#fff" },
];

export const readmeApp: App = {
  id: "readme",
  label: "README.txt",
  glyph: "readme",
  tile: CHROME,
  ink: INK,
};

export const allApps: App[] = [...projectApps, ...systemApps, readmeApp];

export const appById = (id: string) => allApps.find((a) => a.id === id);

export const statusLabel: Record<string, { text: string; live: boolean }> = {
  Demo: { text: "Live demo", live: true },
  Live: { text: "Live", live: true },
  Concept: { text: "Live concept", live: true },
  Private: { text: "Private repo", live: false },
  Running: { text: "Runs privately", live: false },
};

export const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export const mailto = (body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent("Hello — via rohanahire.com")}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
