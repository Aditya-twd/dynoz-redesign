import type { SVGProps } from "react";

/**
 * Friendly SVG guest avatar (no external image — CSP-safe).
 */
export function Avatar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 44 44" {...props}>
      <defs>
        <linearGradient id="avatar-bg" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5D0C5" />
          <stop offset="1" stopColor="#E7B7D6" />
        </linearGradient>
        <clipPath id="avatar-clip">
          <circle cx="22" cy="22" r="22" />
        </clipPath>
      </defs>
      <g clipPath="url(#avatar-clip)">
        <rect width="44" height="44" fill="url(#avatar-bg)" />
        {/* hair back */}
        <path d="M8 24c0-9 6.3-15 14-15s14 6 14 15v20H8V24Z" fill="#5B3A2E" />
        {/* shoulders */}
        <path d="M6 44c1.5-7 7.8-11 16-11s14.5 4 16 11H6Z" fill="#7C5CE0" />
        {/* neck */}
        <rect x="18.5" y="26" width="7" height="9" rx="3.5" fill="#EFC1A8" />
        {/* face */}
        <circle cx="22" cy="20" r="8.5" fill="#F4CBB0" />
        {/* hair front */}
        <path d="M13.5 20c0-6 4-9.5 8.5-9.5S30.5 14 30.5 20c-1.6-2-3.4-3.2-5-3.4-2.6-.3-3.7 1.2-6.5 1.6-1.8.3-4 .2-5.5 1.8Z" fill="#5B3A2E" />
        {/* eyes + smile */}
        <circle cx="18.8" cy="20" r="1" fill="#3B2A24" />
        <circle cx="25.2" cy="20" r="1" fill="#3B2A24" />
        <path d="M19.5 23.4c1.5 1.2 3.5 1.2 5 0" stroke="#B5766B" strokeWidth="1" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}
