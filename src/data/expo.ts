/**
 * The trade-show pop-up in the corner of every page (components/layout/ExpoPopup.astro).
 * To take it down after the show, set `until` to the last day (ISO date, e.g. '2026-12-20') and it
 * switches itself off the day after; set `enabled: false` to hide it straight away.
 */
export const expo = {
  enabled: true,
  until: '2026-12-12' as string | null,
  event: 'ZAK Doors & Windows Expo',
  hall: 'Hall No: 2',
  stall: 'Stall DB1 & DB2',
  cta: { label: 'Book a meeting', href: '/contact/' },
};
