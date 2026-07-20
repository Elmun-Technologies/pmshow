/**
 * Yengil SVG ikonka to'plami (stroke = currentColor).
 * Prezentatsiyadagi chiziqli oltin ikonkalar uslubi.
 */
export type IconName =
  | "users"
  | "handshake"
  | "star"
  | "megaphone"
  | "chart"
  | "pin"
  | "car"
  | "flag"
  | "wrench"
  | "speaker"
  | "sliders"
  | "gear"
  | "tire"
  | "bolt"
  | "shield"
  | "calendar"
  | "trophy"
  | "phone"
  | "mail"
  | "ticket"
  | "check";

const P: Record<IconName, React.ReactNode> = {
  users: (
    <>
      <circle cx="9" cy="8" r="3" /><path d="M15.5 8a2.5 2.5 0 1 0 0-.01" />
      <path d="M4 20c0-2.8 2.2-5 5-5s5 2.2 5 5" /><path d="M15 15c2.5 0 5 1.8 5 5" />
    </>
  ),
  handshake: (
    <><path d="M8 12l3-3 3 3 3-3" /><path d="M3 10l5-4 4 3 4-3 5 4v6l-5 4-4-3-4 3-5-4z" /></>
  ),
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  megaphone: (
    <><path d="M3 11v2l11 4V7L3 11z" /><path d="M14 8c2 0 4 1.5 4 4s-2 4-4 4" /><path d="M6 13v4l3 1v-4" /></>
  ),
  chart: <><path d="M4 19V5" /><path d="M4 15l4-4 4 3 7-8" /><path d="M20 6v4h-4" /></>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  car: (
    <><path d="M3 13l2-5a3 3 0 0 1 3-2h8a3 3 0 0 1 3 2l2 5" /><path d="M3 13h18v4a1 1 0 0 1-1 1h-2v-2H6v2H4a1 1 0 0 1-1-1v-4z" /><circle cx="7.5" cy="15.5" r="1" /><circle cx="16.5" cy="15.5" r="1" /></>
  ),
  flag: <><path d="M5 21V4" /><path d="M5 5h11l-2 3 2 3H5" /></>,
  wrench: <path d="M15 4a5 5 0 0 0-5.9 6.3L3 16.4 6.6 20l6.1-6.1A5 5 0 0 0 20 8l-3 3-3-1-1-3 3-3z" />,
  speaker: (
    <><rect x="6" y="3" width="12" height="18" rx="2" /><circle cx="12" cy="14" r="3.5" /><circle cx="12" cy="6.5" r="1" /></>
  ),
  sliders: (
    <><path d="M4 8h10M18 8h2M4 16h4M12 16h8" /><circle cx="16" cy="8" r="2" /><circle cx="10" cy="16" r="2" /></>
  ),
  gear: (
    <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>
  ),
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.2" /><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /></>,
  bolt: <path d="M13 2L4 14h6l-1 8 9-12h-6z" />,
  shield: <><path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></>,
  calendar: (
    <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" /></>
  ),
  trophy: (
    <><path d="M7 4h10v4a5 5 0 0 1-10 0V4z" /><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" /><path d="M12 13v4M9 21h6M10 21v-2h4v2" /></>
  ),
  phone: <path d="M5 3h3l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  ticket: (
    <><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4 2 2 0 0 1 0-4 2 2 0 0 0 0-4z" /><path d="M15 6v12" /></>
  ),
  check: <path d="M4 12l5 5 11-11" />,
};

export default function Icon({
  name,
  className = "",
  size = 24,
}: {
  name: IconName;
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {P[name]}
    </svg>
  );
}
