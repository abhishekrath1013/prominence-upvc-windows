/**
 * The trade-show pop-up in the corner of every page (components/layout/ExpoPopup.astro).
 * Both the pop-up and the strip under the "trusted by" band on the home page switch themselves off at
 * `hideAt`: the exact moment, with its time zone (here 13 Dec 2026, 12:00 a.m. India time, i.e. the night the
 * show ends on 12 Dec). Set it to null to keep them up, or `enabled: false` to hide them straight away.
 */
export const expo = {
  enabled: true,
  hideAt: '2026-12-13T00:00:00+05:30' as string | null,
  event: 'ZAK Doors & Windows Expo',
  hall: 'Hall No: 2',
  stall: 'Stall DB1 & DB2',
  cta: { label: 'Book a meeting', href: '/contact/' },
};
