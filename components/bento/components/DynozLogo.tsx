import type { SVGProps } from "react";

/**
 * Dynoz "D" mark — gradient monogram (blue → purple → pink).
 */
export function DynozLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <defs>
        <linearGradient id="dynoz-logo" x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="0.5" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      {/* Bold D built from a rounded stem + arc */}
      <path
        d="M9 5.5h9.5c8 0 13.5 5.6 13.5 14.5S26.5 34.5 18.5 34.5H9V5.5Z"
        fill="url(#dynoz-logo)"
      />
      <path
        d="M15.4 12.4h3.1c4 0 6.7 2.8 6.7 7.6s-2.7 7.6-6.7 7.6h-3.1V12.4Z"
        fill="#fff"
      />
    </svg>
  );
}
