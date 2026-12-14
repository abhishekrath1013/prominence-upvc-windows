// The breadcrumb trail of every inner page, worked out from its address. A page can still pass its own trail
// (the product pages do, to name the series).

export interface Crumb {
  label: string;
  href?: string;
}

/** how each part of an address is named; a part with no page of its own is shown without a link */
const names: Record<string, string> = {
  products: 'Products',
  windows: 'uPVC Windows',
  doors: 'uPVC Doors',
  casement: 'Casement',
  sliding: 'Sliding',
  'tilt-turn': 'Tilt & Turn',
  'slide-fold': 'Slide & Fold',
  'why-prominance': 'About us',
  infrastructure: 'Infrastructure',
  'quality-standards': 'Quality Standards',
  resources: 'Resources',
  faqs: 'FAQs',
  downloads: 'Downloads',
  colours: 'Finishes',
  compare: 'Compare',
  projects: 'Projects',
  contact: 'Contact us',
  quote: 'Get a Quote',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
  locations: 'Locations',
  '404': 'Page not found',
};
const unlinked = new Set(['locations']);

export function crumbsFor(pathname: string): Crumb[] {
  const parts = pathname.replace(/\.html$/, '').split('/').filter(Boolean);
  const trail: Crumb[] = parts.map((part, i) => ({
    label: names[part] ?? part.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    href: unlinked.has(part) ? undefined : `/${parts.slice(0, i + 1).join('/')}/`,
  }));
  // the windows and doors pages belong to Products, so their trail passes through it (and "back" lands there)
  if (parts[0] === 'windows' || parts[0] === 'doors') trail.unshift({ label: names.products, href: '/products/' });
  return trail;
}
