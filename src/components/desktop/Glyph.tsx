import type { ReactNode } from "react";

// One drawn icon set: 24px grid, 1.75 stroke, round joins.
const paths: Record<string, ReactNode> = {
  recoup: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M14.6 9.6c-.45-.95-1.4-1.5-2.6-1.5-1.5 0-2.6.8-2.6 1.9s1.1 1.7 2.6 1.95 2.6.85 2.6 2.05-1.1 1.9-2.6 1.9c-1.25 0-2.2-.6-2.65-1.5M12 6.6v1.5M12 15.9v1.5" />
    </>
  ),
  pointer: <path d="M6 3.5l12.5 9.2-5.6 1.2 3 6.4-2.6 1.2-3-6.4L6 19z" />,
  scoutline: (
    <>
      <circle cx="10.5" cy="10.5" r="6.2" />
      <path d="M15.2 15.2l5.3 5.3" />
      <circle cx="10.5" cy="10.5" r="1.6" />
    </>
  ),
  multibagger: (
    <>
      <path d="M7 4.5v15M12 7v12M17 3.5v13" />
      <rect x="5.4" y="9" width="3.2" height="6.5" rx=".6" />
      <rect x="10.4" y="10.5" width="3.2" height="5" rx=".6" />
      <rect x="15.4" y="5.5" width="3.2" height="7.5" rx=".6" />
    </>
  ),
  flaggo: <path d="M5.5 21V3.8M5.5 4.5h11.8l-2.4 4.2 2.4 4.3H5.5" />,
  kokeandstone: (
    <>
      <path d="M3.8 17.6c0-2.6 3.6-4.4 8.2-4.4s8.2 1.8 8.2 4.4-3.6 3.2-8.2 3.2-8.2-.6-8.2-3.2z" />
      <path d="M12 13.2V8.6M12 9.4c0-2.6 2-4.3 4.8-4.3 0 2.6-2 4.3-4.8 4.3zM12 10.6c0-1.9-1.5-3.1-3.6-3.1 0 1.9 1.5 3.1 3.6 3.1z" />
    </>
  ),
  tideandtimber: (
    <>
      <path d="M3 13.5c1.5 0 1.5-1.4 3-1.4s1.5 1.4 3 1.4 1.5-1.4 3-1.4 1.5 1.4 3 1.4 1.5-1.4 3-1.4 1.5 1.4 3 1.4M3 18c1.5 0 1.5-1.4 3-1.4s1.5 1.4 3 1.4 1.5-1.4 3-1.4 1.5 1.4 3 1.4 1.5-1.4 3-1.4 1.5 1.4 3 1.4" />
      <path d="M12 9.5V3.5l5 5.2H7.6" />
    </>
  ),
  resume: (
    <>
      <path d="M6.5 2.8h7.6l4.4 4.4v14H6.5z" />
      <path d="M14 2.8v4.5h4.5M9.4 12h5.2M9.4 15h5.2M9.4 18h3.2" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.2" width="18" height="13.6" rx="2" />
      <path d="M3.6 6.8l8.4 6.4 8.4-6.4" />
    </>
  ),
  pattern: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V4.8h6V7M3 12.4h18M10.5 12.4v2h3v-2" />
    </>
  ),
  readme: (
    <>
      <path d="M5.5 2.8h13v18.4h-13z" />
      <path d="M8.5 7.5h7M8.5 10.5h7M8.5 13.5h7M8.5 16.5h4" />
    </>
  ),
  github: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.4 5.5l-2.8 13" />,
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M8 10.6v6.4M12 17v-6.4M12 13.4c0-1.7 1.1-2.8 2.5-2.8S17 11.6 17 13.4V17" />
      <circle cx="8" cy="7.6" r=".4" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  min: <path d="M5 12h14" />,
  max: <path d="M8 16l8-8M9.5 8H16v6.5" />,
  external: <path d="M14 4.5h5.5V10M19.5 4.5L11 13M17 14v5.5H4.5V7H10" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2" />
      <path d="M15.5 8.5V5.5A1.5 1.5 0 0014 4H5.5A1.5 1.5 0 004 5.5V14a1.5 1.5 0 001.5 1.5h3" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.6v.2" />
    </>
  ),
  chevron: <path d="M7 10l5 5 5-5" />,
  back: <path d="M15 5l-7 7 7 7" />,
  download: <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14" />,
};

export function Glyph({
  name,
  size = 24,
  stroke = 1.75,
  className,
}: {
  name: keyof typeof paths | string;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
