"use client";

import { motion } from "motion/react";

const FEED = [
  {
    time: "7:42 PM",
    title: "Table for 4 reserved",
    detail: "Window seating confirmed for tonight",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M3 1v6a2 2 0 002 2v6h1.5V9A2 2 0 008.5 7V1H7v5H6V1H4.5v5h-1V1H3zm8 0v8h1.5v6H14V1c-1.7 0-3 1.8-3 4v4z" />
      </svg>
    ),
  },
  {
    time: "7:38 PM",
    title: "Order #218 status shared",
    detail: "Out for delivery, ETA 15 min",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M1 3h9v7H8.7a2 2 0 00-3.4 0H4.3a2 2 0 00-3.3-.9V3zm10 2h2.5L15 7.5V10h-.8a2 2 0 00-3.2-.9V5zM5.5 12.5a1 1 0 110-2 1 1 0 010 2zm7 0a1 1 0 110-2 1 1 0 010 2z" />
      </svg>
    ),
  },
  {
    time: "7:31 PM",
    title: "Allergen query answered",
    detail: "Gluten-free options read from tonight's menu",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm.8 10.5H7.2v-1.6h1.6v1.6zm0-2.9H7.2C7.2 6 9.4 6.2 9.4 4.9c0-.7-.6-1.2-1.4-1.2-.8 0-1.4.5-1.5 1.3H4.9C5 3.2 6.3 2 8 2s3 1.1 3 2.8c0 1.9-2.2 2-2.2 3.8z" />
      </svg>
    ),
  },
  {
    time: "7:26 PM",
    title: "Feedback collected",
    detail: "5-star review captured after dinner service",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M8 1l2.1 4.3 4.9.7-3.5 3.4.8 4.8L8 12l-4.3 2.2.8-4.8L1 6l4.9-.7L8 1z" />
      </svg>
    ),
  },
];

/**
 * Restaurants — a live front-of-house activity feed: timestamped events
 * running down a service timeline, closed by tonight's reservation count.
 */
export function RestaurantsPanel() {
  return (
    <div>
      <p className="max-w-sm text-[16px] leading-relaxed text-[#6e6e78]">
        From table bookings to order tracking, every call is answered while
        your team stays on the floor
      </p>

      {/* activity feed on a timeline rail */}
      <div className="relative mt-9 max-w-md">
        <div aria-hidden="true" className="absolute bottom-4 left-[19px] top-4 w-px bg-[#e6e6ec]" />
        <ul className="space-y-4">
          {FEED.slice(0, 3).map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.1 }}
              className="relative flex items-center gap-4 rounded-2xl bg-white py-3 pl-3 pr-4 shadow-[5px_5px_14px_rgba(176,172,192,0.45),-5px_-5px_14px_rgba(255,255,255,0.95)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#efeff3] text-[#1a1a2e]">
                {item.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold text-[#1a1a2e]">
                  {item.title}
                </span>
                <span className="block truncate text-[12.5px] text-[#6e6e78]">
                  {item.detail}
                </span>
              </span>
              <span className="shrink-0 text-[12px] font-medium tabular-nums text-[#a0a6b4]">
                {item.time}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* tonight's tally */}
      <p className="mt-8 text-[13px] text-[#6e6e78]">
        <span className="text-[16px] font-bold tracking-tight text-[#1a1a2e]">
          1,984
        </span>{" "}
        reservations handled today
      </p>
    </div>
  );
}
