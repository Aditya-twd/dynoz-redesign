/**
 * Shared design tokens for the Dynoz site — one source of truth so a colour or
 * shadow change happens in a single place instead of per page.
 */

// metallic graphite — the black-and-white icon / title accent (top to bottom)
export const GRAPHITE = "linear-gradient(180deg, #8a8a92 0%, #45454c 48%, #17171b 100%)";
export const ACCENT = GRAPHITE;

// neumorphic icon tile (white ring + raised face)
export const ICON_RING =
  "3px 3px 8px rgba(176,172,192,0.5), -3px -3px 8px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)";
export const ICON_FACE =
  "inset 0 1.5px 0 rgba(255,255,255,0.35), inset 0 -3px 6px rgba(0,0,0,0.5), 0 6px 14px -5px rgba(0,0,0,0.55)";

// big CTA button — white ring wrapping a dark ink pill
export const BTN_RING =
  "8px 8px 20px rgba(176,172,192,0.62), -8px -8px 20px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)";
export const BTN_BG = "linear-gradient(180deg, #2c2c48 0%, #1a1a2e 100%)";
export const BTN_INNER =
  "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 5px rgba(0,0,0,0.38), 0 10px 22px -9px rgba(26,26,46,0.6)";

// card surface
export const CARD = "0 18px 44px -24px rgba(84,78,104,0.42), 0 2px 8px -5px rgba(84,78,104,0.12)";
export const cardStyle = { border: "1px solid rgba(176,172,192,0.35)", boxShadow: CARD } as const;
