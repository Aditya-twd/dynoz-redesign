import type { SVGProps } from "react";

/**
 * Reusable line/solid SVG icons used across the Dynoz bento section.
 * Line icons inherit `currentColor`; brand marks carry their own fills.
 */

type IconProps = SVGProps<SVGSVGElement>;

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <path d="M20 6.5 9.2 17.3 4 12.1" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <path d="M6.6 3.5c.5 0 .9.3 1.1.8l1.1 2.7c.2.5.1 1-.3 1.4l-1.1 1c-.2.2-.3.5-.1.8a11 11 0 0 0 4.6 4.6c.3.2.6.1.8-.1l1-1.1c.4-.4.9-.5 1.4-.3l2.7 1.1c.5.2.8.6.8 1.1V19a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3.5 6.7 2 2 0 0 1 5.5 4.5h1.1Z" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <rect x="4" y="5.5" width="16" height="15" rx="3" />
      <path d="M4 9.5h16M8 3.5v4M16 3.5v4" />
    </svg>
  );
}

export function BellIcon(props: IconProps) {
  // Concierge / service bell
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        d="M3.5 18h17M12 6.6a7 7 0 0 0-7 7V18h14v-4.4a7 7 0 0 0-7-7Z"
        fill="currentColor"
      />
      <circle cx="12" cy="5" r="1.4" fill="currentColor" />
      <path d="M12 20.6v0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function BedIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <path d="M3 8v11M3 14h18v5M21 14v-2.5a2.5 2.5 0 0 0-2.5-2.5H10v5" />
      <circle cx="6.5" cy="11" r="1.6" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9 1-2.2.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.5 0 1.1Z"
      />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="m4 8 6.6 4.6a2.4 2.4 0 0 0 2.8 0L20 8" />
    </svg>
  );
}

export function BoltIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M13.2 2.2 4.6 12.9c-.4.5 0 1.2.6 1.2H10l-1.4 7.4c-.1.7.8 1.1 1.2.5l8.6-10.7c.4-.5 0-1.2-.6-1.2H13l1.4-7.4c.1-.7-.8-1.1-1.2-.5Z"
      />
    </svg>
  );
}

export function TrendUpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <path d="M4 16.5 10 10l3.5 3.5L20 7" />
      <path d="M15 7h5v5" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...line} {...props}>
      <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props} fill="currentColor">
      <path d="M12 2c.3 3.6 1.4 5.6 3.6 6.6C13.4 9.6 12.3 11.6 12 15c-.3-3.4-1.4-5.4-3.6-6.4C10.6 7.6 11.7 5.6 12 2Z" />
      <path d="M18.5 12c.2 2.2.9 3.4 2.3 4-1.4.6-2.1 1.8-2.3 4-.2-2.2-.9-3.4-2.3-4 1.4-.6 2.1-1.8 2.3-4Z" opacity=".7" />
    </svg>
  );
}

export function AsteriskIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M12 4v16M4.8 7.5l14.4 9M19.2 7.5 4.8 16.5" />
    </svg>
  );
}

export function DotsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props} fill="currentColor">
      <circle cx="6" cy="12" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="18" cy="12" r="1.7" />
    </svg>
  );
}

export function BadgeCheckIcon(props: IconProps) {
  // Rounded-square success "tag" with a small folded corner
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect x="4" y="4" width="16" height="16" rx="5" fill="currentColor" />
      <path d="M15 4h1a4 4 0 0 1 4 4v1l-5-5Z" fill="#000" opacity="0.12" />
      <path d="M8.4 12.1 11 14.7l4.6-4.9" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
