"use client";

import { useState, type ReactNode, type MouseEvent } from "react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

const INNER_BG = "#1a1a2e";
// flat button — a thin white border only, no 3d embossing or drop shadow
const INNER_SHADOW = "inset 0 0 0 1px rgba(255,255,255,0.55)";
const SECONDARY_SHADOW = "inset 0 0 0 1px rgba(0,0,0,0.12)";

export type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent) => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  loading?: boolean;
  disabled?: boolean;
  compact?: boolean;
  icon?: ReactNode;
  /** trailing element (e.g. an arrow) — swapped for the spinner while loading, text stays put */
  trailingIcon?: ReactNode;
  className?: string;
  navDelay?: number;
};

/**
 * The site's reusable button — a flat pill with a thin white border.
 *
 * - variant "primary" (default): dark ink pill, white text. Big CTA.
 * - variant "secondary": white pill, ink text. Quieter actions.
 *
 * Whenever pressed it plays the Dynoz waveform loader for a moment before
 * doing its thing (routes for internal links, submits for forms). External
 * links (`https://…`) open a new tab without the delay. Same-page hash links
 * (`#…`) scroll without a new tab.
 */
export function PrimaryButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  loading: loadingProp = false,
  disabled = false,
  compact = false,
  icon,
  trailingIcon,
  className = "",
  navDelay = 850,
}: ButtonProps) {
  const router = useRouter();
  const [navLoading, setNavLoading] = useState(false);
  const loading = loadingProp || navLoading;
  const isInternal = !!href && href.startsWith("/");
  const isHash = !!href && href.startsWith("#");
  const sameTab = isInternal || isHash;
  const isPrimary = variant === "primary";

  const innerPad = compact ? "px-5 py-2.5 text-[14px]" : "px-7 py-3.5 text-[15px]";
  // reserve width only for the loading-capable primary, so it never jumps
  const minWidth = isPrimary ? (compact ? 128 : 152) : undefined;

  const innerClass = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[filter] duration-200 hover:brightness-[1.06] ${innerPad} ${
    isPrimary ? "text-white" : "text-[#1a1a2e]"
  }`;
  const innerStyle = {
    background: isPrimary ? INNER_BG : "#ffffff",
    boxShadow: isPrimary ? INNER_SHADOW : SECONDARY_SHADOW,
    fontFamily: "'Outfit', sans-serif",
    minWidth,
  } as const;
  const spinner = (
    <Spinner
      size={16}
      stroke={2}
      color={isPrimary ? "#ffffff" : "#4a4866"}
      track={isPrimary ? "rgba(255,255,255,0.3)" : "rgba(74,72,102,0.22)"}
    />
  );
  // text always stays; the spinner only takes the trailing-icon slot (or trails the text)
  const content = (
    <>
      {icon}
      {children}
      {loading ? spinner : trailingIcon}
    </>
  );

  if (href) {
    const handle = (e: MouseEvent) => {
      if (isInternal) {
        e.preventDefault();
        if (loading) return;
        setNavLoading(true);
        setTimeout(() => router.push(href), navDelay);
      }
      onClick?.(e);
    };
    return (
      <div className={`inline-block rounded-full ${className}`}>
        <motion.a
          href={href}
          onClick={handle}
          target={sameTab ? undefined : "_blank"}
          rel={sameTab ? undefined : "noopener noreferrer"}
          aria-busy={loading}
          whileTap={{ scale: 0.97 }}
          className={innerClass}
          style={innerStyle}
        >
          {content}
        </motion.a>
      </div>
    );
  }

  return (
    <div className={`inline-block rounded-full ${className}`}>
      <motion.button
        type={type}
        onClick={onClick}
        disabled={disabled || loading}
        aria-busy={loading}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        className={`${innerClass} disabled:opacity-60`}
        style={innerStyle}
      >
        {content}
      </motion.button>
    </div>
  );
}

// alias so it can be imported as { Button } too
export { PrimaryButton as Button };
