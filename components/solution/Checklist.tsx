"use client";

import { Check } from "lucide-react";

export interface ChecklistProps {
  items: string[];
  /** tailwind classes for the check circle, e.g. "bg-blue-500 text-white" */
  checkTint: string;
}

export default function Checklist({ items, checkTint }: ChecklistProps) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.42) 100%)",
            backdropFilter: "blur(14px) saturate(150%)",
            WebkitBackdropFilter: "blur(14px) saturate(150%)",
            border: "1px solid rgba(255,255,255,0.95)",
            boxShadow:
              "0 8px 20px -8px rgba(60,50,90,0.14), 0 2px 6px rgba(17,17,17,0.04), inset 0 1px 0 rgba(255,255,255,1)",
          }}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${checkTint}`}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          <span className="text-[14px] font-medium text-neutral-700">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
