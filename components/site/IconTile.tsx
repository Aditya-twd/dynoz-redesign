import type { LucideIcon } from "lucide-react";

/** A plain black icon — no gradient tile, no white background. */
export function IconTile({
  icon: Icon,
  size = 48,
  iconSize,
  color = "#1a1a2e",
}: {
  icon: LucideIcon;
  size?: number;
  iconSize?: number;
  color?: string;
}) {
  const glyph = iconSize ?? Math.round(size * 0.6);
  return (
    <span className="inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <Icon size={glyph} strokeWidth={2} color={color} />
    </span>
  );
}
