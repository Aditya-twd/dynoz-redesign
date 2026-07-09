/* Compact, recognizable inline-SVG brand marks used inside the circular nodes.
   Each renders within a ~26px box, centered in its node. No external images. */

type IconProps = { className?: string };

export const OracleLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 120 34" className={className} role="img" aria-label="Oracle">
    <text
      x="60"
      y="24"
      textAnchor="middle"
      fontFamily="Arial, sans-serif"
      fontSize="20"
      fontWeight="700"
      letterSpacing="1"
      fill="#C74634"
    >
      ORACLE
    </text>
  </svg>
);

export const CloudbedsLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} role="img" aria-label="Cloudbeds">
    <path
      d="M9 20.5c-3.2 0-5.5-2.2-5.5-5s2.3-5 5.2-5c.9-2.6 3.4-4.4 6.3-4.4 3.4 0 6.2 2.4 6.7 5.6 2.6.2 4.5 2.2 4.5 4.7 0 2.7-2.2 4.5-5 4.5H9z"
      fill="#1B3A6B"
    />
    <rect x="9.5" y="16" width="13" height="4.5" rx="1" fill="#1B3A6B" />
    <rect x="8" y="18.5" width="16" height="3.2" rx="1.2" fill="#2E5C9A" />
  </svg>
);

export const HubSpotLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} role="img" aria-label="HubSpot">
    <path
      d="M20.5 12.6V9.3a2.4 2.4 0 1 0-2.2-.02V12.6a6.9 6.9 0 0 0-3.05 1.3L8.7 9.24a2.7 2.7 0 1 0-1.3 1.75l6.3 4.55a6.7 6.7 0 0 0-1.05 3.6 6.75 6.75 0 1 0 7.85-6.55zm-1.1 10.2a3.65 3.65 0 1 1 0-7.3 3.65 3.65 0 0 1 0 7.3z"
      fill="#FF7A59"
    />
  </svg>
);

export const SalesforceLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 24" className={className} role="img" aria-label="Salesforce">
    <path
      d="M13.4 5.2a4.6 4.6 0 0 1 7.9 1 5 5 0 0 1 6.1 4.9 5 5 0 0 1-5 5c-.3 0-.6 0-.9-.1a3.6 3.6 0 0 1-6.5.5 4.1 4.1 0 0 1-1.7.4A4.2 4.2 0 0 1 9 15a4 4 0 0 1 .2-1.3 4.5 4.5 0 0 1 1.9-8.6c.85 0 1.65.24 2.3.65z"
      fill="#00A1E0"
    />
  </svg>
);

export const SheetsLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 26 32" className={className} role="img" aria-label="Google Sheets">
    <path d="M4 0h11l7 7v21a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#0F9D58" />
    <path d="M15 0l7 7h-7V0z" fill="#0C8043" />
    <path
      d="M6.5 13h11v9h-11v-9zm1.6 1.5v1.6h3v-1.6h-3zm4.6 0v1.6h3.2v-1.6h-3.2zm-4.6 3v1.6h3v-1.6h-3zm4.6 0v1.6h3.2v-1.6h-3.2z"
      fill="#fff"
    />
  </svg>
);

export const MailchimpLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} role="img" aria-label="Mailchimp">
    <path
      d="M16 5.4c-.9 0-1.5.8-1.5 1.9 0 .3 0 .5.1.8-3.3 1.2-5.6 3.9-5.6 7.4 0 4.3 3.1 7.7 7 7.7s7-3.4 7-7.7c0-3.5-2.3-6.2-5.6-7.4.1-.3.1-.5.1-.8 0-1.1-.6-1.9-1.5-1.9z"
      fill="#241C15"
    />
    <circle cx="13.6" cy="14.4" r="1.15" fill="#fff" />
    <circle cx="18.4" cy="14.4" r="1.15" fill="#fff" />
    <circle cx="13.6" cy="14.4" r="0.5" fill="#241C15" />
    <circle cx="18.4" cy="14.4" r="0.5" fill="#241C15" />
    <path d="M13.4 18.4q2.6 1.6 5.2 0" stroke="#fff" strokeWidth="0.9" fill="none" strokeLinecap="round" />
  </svg>
);

export const SlackLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} role="img" aria-label="Slack">
    <path d="M8.8 19.6a2.4 2.4 0 1 1-2.4-2.4h2.4v2.4z" fill="#E01E5A" />
    <path d="M10 19.6a2.4 2.4 0 0 1 4.8 0v6a2.4 2.4 0 0 1-4.8 0v-6z" fill="#E01E5A" />
    <path d="M12.4 8.8a2.4 2.4 0 1 1 2.4-2.4v2.4h-2.4z" fill="#36C5F0" />
    <path d="M12.4 10a2.4 2.4 0 0 1 0 4.8h-6a2.4 2.4 0 0 1 0-4.8h6z" fill="#36C5F0" />
    <path d="M23.2 12.4a2.4 2.4 0 1 1 2.4 2.4h-2.4v-2.4z" fill="#2EB67D" />
    <path d="M22 12.4a2.4 2.4 0 0 1-4.8 0v-6a2.4 2.4 0 0 1 4.8 0v6z" fill="#2EB67D" />
    <path d="M19.6 23.2a2.4 2.4 0 1 1-2.4 2.4v-2.4h2.4z" fill="#ECB22E" />
    <path d="M19.6 22a2.4 2.4 0 0 1 0-4.8h6a2.4 2.4 0 0 1 0 4.8h-6z" fill="#ECB22E" />
  </svg>
);

export const WhatsAppLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} role="img" aria-label="WhatsApp">
    <path
      d="M16 3a13 13 0 0 0-11 19.8L3.5 29l6.4-1.7A13 13 0 1 0 16 3z"
      fill="#25D366"
    />
    <path
      d="M12.2 9.4c-.3-.6-.5-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.8 5.9 5.1 2.9 1.1 3.5.9 4.1.9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.2-.7-.4-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.4-.2-1.5-.6-2.9-1.8-1.1-.9-1.8-2.1-2-2.5-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.4-.6.1-.2 0-.4 0-.6l-.5-2z"
      fill="#fff"
    />
  </svg>
);

export const LinkedInLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} role="img" aria-label="LinkedIn">
    <rect width="32" height="32" rx="6" fill="#0A66C2" />
    <path
      d="M8.2 12.4h3v9.6h-3v-9.6zm1.5-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM13.6 12.4h2.9v1.3h.05c.4-.75 1.4-1.55 2.85-1.55 3.05 0 3.6 2 3.6 4.6v5.25h-3v-4.65c0-1.1-.02-2.55-1.55-2.55-1.55 0-1.8 1.2-1.8 2.45v4.75h-3v-9.6z"
      fill="#fff"
    />
  </svg>
);

export const AnalyticsLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 32" className={className} role="img" aria-label="Google Analytics">
    <rect x="15" y="3" width="6" height="26" rx="3" fill="#F9AB00" />
    <rect x="8" y="12" width="6" height="17" rx="3" fill="#E37400" />
    <circle cx="4" cy="26" r="3.4" fill="#E37400" />
  </svg>
);

export const MewsLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 34 24" className={className} role="img" aria-label="Mews">
    <path d="M2 22 8 3l4.5 12L17 3l4.5 12L26 3l6 19h-4.8l-2.4-8-3.4 8h-1.2l-3.4-8-2.4 8H2z" fill="#111827" />
    <path d="M2 22 8 3l4.5 12L17 3l1.5 4-4 15h-1.2l-3.4-8-2.4 8H2z" fill="#5B3FF0" />
  </svg>
);

export const StripeLogo = ({ className }: IconProps) => (
  <svg viewBox="0 0 120 40" className={className} role="img" aria-label="Stripe">
    <text
      x="60"
      y="29"
      textAnchor="middle"
      fontFamily="Arial, sans-serif"
      fontSize="26"
      fontWeight="800"
      letterSpacing="-0.5"
      fill="#635BFF"
    >
      stripe
    </text>
  </svg>
);
