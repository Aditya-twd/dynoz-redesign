"use client";

import { motion } from "motion/react";

interface IndustryVisualCardProps {
  src: string;
  alt: string;
  title: string;
  accent: string; // hex used for the card frame
}

/**
 * The visual card used in every row — identical dimensions across all
 * five industries. Image sits inside a parent frame; the industry title
 * lives below the image, inside the card.
 */
export function IndustryVisualCard({ src, alt, title, accent }: IndustryVisualCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full overflow-hidden rounded-[40px] bg-white p-3"
      style={{
        // each industry's own accent colours its frame
        border: `10px solid ${accent}`,
        boxShadow:
          "inset 0 0 28px 6px rgba(120,115,140,0.55), 8px 8px 20px rgba(120,115,140,0.35)",
      }}
    >
      {/* image frame — fixed height so every card matches exactly; the
          full photo is shown uncropped and any spare space stays white
          so it blends into the card surface */}
      <div className="relative h-[240px] w-full overflow-hidden rounded-[18px] bg-white sm:h-[290px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full scale-[1.3] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.34]"
        />
        <div className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-black/5" />
      </div>

      {/* industry title — below the image, not in the info column */}
      <div className="flex items-center justify-center pb-3.5 pt-3">
        <h3 className="text-[34px] font-bold tracking-tight text-[#1a1a2e]">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}
