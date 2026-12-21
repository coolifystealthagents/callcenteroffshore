import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  headset: <><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14a2 2 0 0 1 2-2h2v7H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v7h2a2 2 0 0 0 2-2zM17 19v1a2 2 0 0 1-2 2h-3"/></>,
  settings: <><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  wallet: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-5 5h2m-11 2h4"/></>,
};

const serviceIcons: Record<string, string> = {
  "inbound-customer-care": "headset",
  "technical-help-desk": "settings",
  "order-and-billing-support": "wallet",
  "appointment-scheduling": "calendar",
  "after-hours-answering": "clock",
  "outbound-lead-qualification": "target",
};

export function HomeServiceIcon({ slug }: { slug: string }) {
  const icon = icons[serviceIcons[slug]];
  if (!icon) return null;
  return (
    <svg data-home-service-icon="" aria-hidden="true" focusable="false"
      width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      style={{ flex: "0 0 24px", marginTop: 1, color: "var(--rf-ink)" }}>
      {icon}
    </svg>
  );
}
