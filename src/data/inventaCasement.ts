// Copy for the Inventa casement window page (src/pages/windows/casement.astro), as set out in the client's page design.

export const meta = {
  title: 'Casement uPVC Windows: Inventa & Optima',
  description:
    'Casement uPVC windows in two series. Inventa: twin gasket sealing and multi-point locking, with reinforced mullions for large openings. Optima: 100% opening for small-to-medium openings.',
};

export const hero = {
  crumbs: [
    // reached from the Products page, so the trail leads back there rather than to the windows hub
    { label: 'Products', href: '/products/' },
    { label: 'Casement' },
  ],
  title: ['Casement', 'uPVC Windows'],
  sub: 'Twin gasket sealing and multi-point locking for tight closure and thermal and acoustic comfort. Choose Inventa for strength and large openings, or Optima for small-to-medium openings.',
  facts: ['Homes facing busy and noisy streets', 'Large fixed glass · Better views · More light'],
};

export const overview = {
  eyebrow: 'Casement uPVC windows overview',
  title: ['Strength outside.', 'Comfort within.'],
  paragraphs: [
    'Inventa Casement uPVC Windows are designed for more strength and better performance with twin gasket sealing. It is very useful when both thermal and acoustic performance is of prime consideration.',
    'Thicker mullion profiles with reinforcements ensure sturdiness against heavy wind load. Mullions and transoms with external strengthening bars allow large windows to be designed with the required wind-load resistance.',
  ],
};

export const why = {
  heading: 'Why choose Inventa casement',
  lead: 'One of the strongest systems from Prominance against wind load, with a tight seal for quieter, more comfortable living.',
  benefits: [
    {
      title: 'Twin gasket sealing',
      description: 'The gasket sealing coupled with multi-point locking ensures tight closure with no gaps for proper sealing, thermal and acoustic performance.',
      photo: { image: 'showcase:windows-casement/strength', alt: 'A cut-away corner of a white uPVC casement profile, showing its multi-chambered section and the black gasket seating the glass' },
    },
    {
      title: 'Built for strength',
      description: 'Thicker mullion profiles with reinforcements provide sturdiness against heavy wind load. External strengthening bars support large-size windows.',
      photo: { image: 'showcase:windows-casement/wind-load', alt: 'A two-panel casement window with a slim dark frame holding firm in a living room while a storm bends the trees and rain lashes the glass outside' },
    },
    {
      title: 'More view. More light.',
      description: 'Supports large-sized fixed glass, enabling better views and more light. Ideal for halls and bedrooms facing busy and noisy streets.',
      photo: { image: 'showcase:windows-casement/benefit-3', alt: 'A white bedroom lit by a wide run of large windows' },
    },
  ],
};

export const sizing = {
  title: 'Specifications',
  system: ['Inventa Casement', 'uPVC Windows'],
  summary: 'Built for strength, thermal and acoustic performance, with the flexibility to create large openings.',
  caption: 'Sizing possibilities',
  rows: [
    { label: 'Window size', min: [600, 1950], max: [1000, 2400] },
    { label: 'Sash size', min: [600, 1950], max: [1000, 2400] },
  ],
  note: 'All dimensions are in mm, as per hardware limitations',
};

export const audiences = [
  { title: 'For your home', text: 'Hi-tech design and engineering with the flexibility to create an individual appearance for every home.' },
  { title: 'For fabricators', text: 'Design and technical services based on functional and aesthetic needs, with profiles manufactured under stringent conditions.' },
  { title: 'For architects', text: 'Robust uPVC systems developed for strenuous Indian conditions through state-of-the-art manufacturing.' },
];

export const closing = {
  title: 'Ready to see what Inventa windows would cost for your home?',
  sub: 'Tell us a little about your project. Our team can help you choose the right casement window system.',
};
