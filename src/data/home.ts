// Home page copy — one place, so the page components stay markup only.
//
// Sources:
//   • docs/Prominance-Website-Content.docx (v1.1) — blue APPROVED blocks are verbatim client copy, keep them word for word.
//   • the Prominance uPVC brochure + laminates brochure (facts, test results, finishes).
//   • src/data/brand.ts — verified facts. Do not add claims here that are not in those three.
//
// Open CONFIRM items from the doc that touch this file are marked  // CONFIRM.

import { contact } from './brand';

/* ------------------------------------------------------------------ 1 · hero */
export const hero = {
  eyebrow: 'Prominance uPVC window systems',
  // two display lines: the first navy, the second brand blue
  title: ['Built to outlast', 'the weather'],
  // doc: the page's single H1 and the 46-word direct-answer block. Both are spoken/crawled text; the display headline above
  // is what people see.
  seoH1: 'Built to outlast the weather: lead-free uPVC windows and doors made in India',
  directAnswer:
    'Prominance makes uPVC windows and doors in Coimbatore, India. Every profile is lead-free, extruded in our own factory from European-sourced raw materials, and independently tested by SKZ Germany and BSI UK to EN 12608. Choose casement, sliding, tilt-and-turn or slide-and-fold, in the Optima or Inventa series.',
  // doc: "SUB-HEADLINE"
  sub: 'Lead-free, German-tested uPVC windows and doors, extruded in our own factory and proven for 25,000+ hours of simulated sun and rain before they reach your wall.',
  cta: { label: 'Explore products', href: '/products/' },
  trust: 'Tested by SKZ Germany · BSI UK · SGS · CIPET',
  // doc: Segment 2, "Supporting proof strip" (approved figures), set out as in the hero banner design
  proof: [
    { icon: 'weather', value: '25k', sup: '+', unit: 'hrs', label: 'Weatherability Testing' },
    { icon: 'leaf', value: '100%', label: 'Lead Free Profiles' },
    { icon: 'thickness', value: '2.3 – 2.5', unit: 'mm', label: 'Profile wall thickness' }, // CONFIRM: from the existing site, not the brochure
  ],
};
/* ------------------------------------------------ 2 · Let Life In (APPROVED) */
export const comfort = {
  title: ['Let Life In.', 'Keep the', 'Worries Out.'],
  titleLabel: 'Let Life In. Keep the Worries Out.',
  intro:
    'The best things about home are the moments you enjoy inside it. Prominance uPVC windows are designed to create a more comfortable environment, helping protect your spaces from outside noise, harsh weather and everyday disturbances.',
  cta: { label: 'Discover Everyday Comfort', href: '/windows/' },
  cards: [
    {
      n: '01',
      title: ['Keep the Noise', 'Outside.'],
      text: 'Make space for calmer mornings, uninterrupted conversations and peaceful evenings. Precision sealing and suitable glazing help reduce unwanted outdoor noise.',
      proof: 'Acoustic glazing, sealing gaskets and multi-chamber profiles.',
    },
    {
      n: '02',
      title: ['Comfort in', 'Every Season.'],
      text: 'From intense summer heat to cooler evenings, our insulating uPVC window systems help reduce heat transfer and support indoor comfort.',
      // CONFIRM: the approved tag says "tested thermal transmittance", but the brochure only reports the material's thermal
      // conductivity (0.137 W/mK, CIPET), not a window U-value. Worded to match the test that exists, as the doc suggests.
      proof: 'Multi-chamber construction and tested thermal conductivity (0.137 W/mK).',
    },
    {
      n: '03',
      title: ['Ready for', 'Changing Skies.'],
      text: 'Thoughtfully designed weather seals and drainage solutions help protect your interiors against wind-driven rain and unwanted air infiltration.',
      proof: 'EPDM weather seals, water-drain holes and reinforced chambers.',
    },
    {
      n: '04',
      title: ['Protection You', 'Can Rely On.'],
      text: 'Reinforced profiles and multi-point locking systems add confidence to the moments and people that matter most.',
      proof: 'Galvanized steel reinforcement and multi-point locking.',
    },
  ],
};

/* ------------------------------------- 3 · the frame collection (product cards) */
// Heading and intro are the client-approved "Product Collection" copy; the card copy and chips follow the client's
// landing-page design. Photos and corner sections are from the brochure (src/assets/images/brochure).
export const frames = {
  eyebrow: 'The frame collection',
  title: 'A Window for Every Way of Living.',
  intro:
    'From contemporary apartments to spacious independent homes, Prominance offers thoughtfully designed windows and doors to suit different spaces, opening requirements and architectural preferences.',
  // "all" is selected when the page loads
  tabs: [
    { key: 'window', label: 'Windows' },
    { key: 'door', label: 'Doors' },
    { key: 'all', label: 'All Products' },
  ],
};

// photo: brochure photograph (name in brochure/photos); focus: the part of it kept in view when cropped;
// section: corner section (name in brochure/profiles). A card with only one of the two shows it across the whole picture.
export const frameList = [
  {
    key: 'casement-windows',
    name: 'Casement Windows',
    series: 'Optima and Inventa series',
    group: 'window',
    text: 'Outward-opening windows with twin gasket seals for quieter rooms, multi-point locking for security, and large glass panels for clear views.',
    facts: ['Twin gasket seals', 'Multi-point locking', 'Clear views'],
    href: '/windows/casement/',
    photo: 'inventa-casement-life',
    focus: '50% 40%',
    photoAlt: 'Casement windows in a bright living room, one sash open onto a balcony',
  },
  {
    key: 'inventa-casement',
    name: 'Inventa Casement',
    series: 'Inventa series',
    group: 'window',
    text: 'Designed for strength with twin gasket sealing and multi-point locks. Supports large fixed glass panels and is well suited to noisy streets.',
    facts: ['Twin gasket sealing', 'Multi-point locks', 'Large fixed glass panels'],
    href: '/windows/casement/',
    photo: 'inventa-casement-life',
    focus: '48% 50%',
    photoAlt: 'Inventa casement window with a sash open to the sky',
    section: 'inventa-casement',
    sectionAlt: 'Corner section of an Inventa casement window frame showing steel-reinforced chambers and glazing',
  },
  {
    key: 'optima-casement',
    name: 'Optima Casement',
    series: 'Optima series',
    group: 'window',
    text: 'Engineered for small-to-medium openings in medium-rise buildings, delivering 100% opening capability where Inventa’s larger reinforcement isn’t required.',
    facts: ['100% opening', 'Small-to-medium openings', 'Medium-rise buildings'],
    href: '/windows/casement/',
    photo: 'optima-casement-life',
    focus: '62% 50%',
    photoAlt: 'Optima casement window with the sash open in a living room',
    section: 'optima-casement',
    sectionAlt: 'Corner section of an Optima casement window frame',
  },
  {
    key: 'inventa-sliding',
    name: 'Inventa Sliding',
    series: 'Inventa series',
    group: 'window',
    text: 'Sashes glide on rollers within the frame, so nothing projects into the room. Slim vertical separators give more glass.',
    facts: ['Smooth roller movement', 'Space-saving opening', 'Slim vertical separators'],
    href: '/windows/sliding/',
    photo: 'inventa-sliding-life',
    focus: '37% 50%',
    photoAlt: 'Inventa sliding window in a home with a garden view',
    section: 'inventa-sliding',
    sectionAlt: 'Cross-section of an Inventa sliding window frame',
  },
  {
    key: 'optima-sliding',
    name: 'Optima Sliding',
    series: 'Optima series',
    group: 'window',
    text: 'Compact, simple and strong. Works in tight balconies and corridors because it needs no clearance to open.',
    facts: ['Compact and strong', 'No opening clearance', 'Ideal for tight spaces'],
    href: '/windows/sliding/',
    photo: 'optima-sliding-life',
    focus: '46% 50%',
    photoAlt: 'Optima sliding window set in a plastered wall',
    section: 'optima-sliding',
    sectionAlt: 'Corner section of an Optima sliding window frame',
  },
  {
    key: 'tilt-turn',
    name: 'Inventa Tilt & Turn',
    series: 'Inventa series',
    group: 'window',
    text: 'Tilt inward from the top for secure ventilation you can leave unattended, or turn fully open on a side hinge for cleaning and full airflow.',
    facts: ['Secure tilt ventilation', 'Full airflow', 'Easy cleaning'],
    href: '/windows/tilt-turn/',
    photo: 'tilt-turn-life',
    focus: '66% 50%',
    photoAlt: 'Tilt-and-turn window in a kitchen, one sash tilted open',
    section: 'tilt-turn-3g',
    sectionAlt: 'Corner section of a tilt-and-turn window frame with triple glazing',
  },
  {
    key: 'door-casement',
    name: 'Casement Door',
    series: 'Door',
    group: 'door',
    text: 'A side-hinged door for balcony and entry openings, built for weatherproofing and dust resistance.',
    facts: ['Side-hinged opening', 'Weatherproofing', 'Dust resistance'],
    href: '/doors/casement/',
    photo: 'door-casement-life',
    focus: '34% 50%',
    photoAlt: 'Casement door opening onto a room beside a sliding window',
    section: 'door-casement',
    sectionAlt: 'Cross-section of a uPVC casement door profile with steel reinforcement',
  },
  {
    key: 'door-sliding',
    name: 'Sliding Door',
    series: 'Door',
    group: 'door',
    text: 'Large glass panels that slide horizontally, built for maximum daylight and airflow across wide openings.',
    facts: ['Large glass panels', 'Maximum daylight', 'Wide openings'],
    href: '/doors/sliding/',
    photo: 'door-sliding-life',
    focus: '62% 50%',
    photoAlt: 'Sliding door with wide glass panels looking onto a garden',
    section: 'door-sliding',
    sectionAlt: 'Cross-section of a uPVC sliding door profile',
  },
  {
    key: 'door-slide-fold',
    name: 'Slide & Fold Door',
    series: 'Door',
    group: 'door',
    text: 'A bi-fold system where each leaf folds and slides back concertina-style, opening the entire width of the wall.',
    facts: ['Bi-fold system', 'Concertina-style opening', 'Full-width access'],
    href: '/doors/slide-fold/',
    photo: 'bifold-life',
    focus: '28% 50%',
    photoAlt: 'Slide-and-fold door opened across a wide wall onto a terrace',
    section: 'slide-fold',
    sectionAlt: 'Line drawing of slide-and-fold door configurations, from closed to fully folded back',
  },
  {
    key: 'low-threshold',
    name: 'Low Threshold',
    series: 'Door innovation',
    group: 'door',
    text: 'A concealed aluminium threshold that sits almost flush: easy to roll a trolley over, airtight to keep dust out.',
    facts: ['Concealed aluminium system', 'Almost flush with the floor', 'Airtight against dust'],
    href: '/doors/',
    section: 'low-threshold',
    sectionAlt: 'Corner section of a low-threshold door frame',
  },
] as const;

/* ------------------------------------------- 4 · statement + factory (new copy) */
export const craft = {
  statement: ['From powder', 'to profile.', 'One roof.', 'One standard.'],
  statementLabel: 'From powder to profile. One roof. One standard.',
  alt: 'Aerial view of the Prominance manufacturing campus',
  cta: { label: 'Take the factory tour', href: '/why-prominance/infrastructure/' },
  // client-supplied copy, shown in the strip over the photograph.
  // CONFIRM: "6 lakh sq. ft." is the figure from the aluminium site; check it is the UPVC facility's area.
  note: 'Spanning an impressive 6 lakh sq. ft., our world-class manufacturing facility brings together cutting-edge robotics, sophisticated automation and an unwavering pursuit of excellence.',
  // doc: Segment 9 — the six stations, shown under the photograph
  stations: [
    'Raw materials',
    'Weighing & blending',
    'Tooling',
    'Extrusion',
    'Testing',
    'To your wall',
  ],
};

/* ---------------------------------- 5 · the 20-year lockup (replaces "21-day") */
export const warranty = {
  big: { n: '20', unit: 'YEAR', word: 'WARRANTY' },
  lead: [
    'Twenty years is a test result, not a slogan. ',
    'After 25,000 hours of accelerated weathering, colour change measured ΔE 1.6 against a European limit of 5. ',
    'Tested by independent labs in Germany and the UK.',
  ],
  // The brochure states the warranty is "against colour degradation"; the terms are not published yet.
  // CONFIRM: what is covered, who honours it, transferability, how to claim.
  small: '20-year warranty against colour degradation on profiles and laminates.',
  way: 'The Prominance way.',
};

/* -------------------------------------------- 6 · Every Component (APPROVED) */
export const anatomy = {
  eyebrow: 'Inside the frame',
  title: 'Every Component Has a Purpose.',
  intro:
    'True performance comes from the details working together. From profile construction and reinforcement to sealing, glazing and locking, every component contributes to the reliability of a Prominance window.',
  hint: 'Select a component',
  quote:
    'A Prominance uPVC window is more than its frame: dust arresters, a drainage cap, steel reinforcement, glass packers, wool pile, sealants, an erection cap, an anti rattle stopper, a bump stopper, frame and sash raiser blocks and a touch bead spacer each do a job, and the window suffers when one is missing.',
};

// "Key points before selecting windows": twelve parts, each with what it is for (blurb) and what happens without it (detail).
// Wording follows the client's key-points sheet, with typos tidied.
export const components = [
  {
    key: 'dust-arrester',
    name: 'Dust Arrester',
    kicker: 'Dust & insect seal',
    blurb: 'Conceals the gap between sash and frame, preventing dust particles and insects from the environment from entering.',
    detail: 'Without a Dust Arrester there is a risk of dust and insects entering the house.',
    image: 'dust-arrester',
    alt: 'A dust arrester: a flat grooved strip that closes the gap between sash and frame',
  },
  {
    key: 'drainage-cap',
    name: 'Drainage Cap',
    kicker: 'Water drainage',
    blurb: 'When heavy rain falls, this cap directs the water outside through a drainage hole.',
    detail: 'Without it, insects and dust can block the drainage path, leading to water stagnation and whistling noise.',
    image: 'drain-holes',
    alt: 'A white drainage cap that covers the drainage hole on the outer face of the frame',
  },
  {
    key: 'reinforcement',
    name: 'Reinforcement',
    kicker: 'Structure',
    blurb: 'Acts as the skeleton of the window, giving structural stability and resistance to wind loads such as hurricanes.',
    detail: 'Without reinforcement, windows deform and bend easily, resulting in poor strength and low wind resistance.',
    image: 'steel-reinforcement',
    alt: 'Galvanised steel reinforcement inside a uPVC profile chamber',
  },
  {
    key: 'glass-packer',
    name: 'Glass Packer',
    kicker: 'Glazing',
    blurb: 'Aligns the glass inside the sash and balances the glass weight for proper operation.',
    detail: 'Without glass packers, weight is distributed badly and the glass sits out of line, so shutters sag, resulting in poor functionality and failure.',
    image: 'glass-packer',
    alt: 'A glass packer: a flat plastic plate that sits under the glass in the sash',
  },
  {
    key: 'wool-pile',
    name: 'Wool Pile',
    kicker: 'Dust & insect seal',
    blurb: 'Used all around the sash as a concealer between sash and frame, preventing dust and insects from entering the house.',
    detail: 'Without wool pile there is a risk of dust and insect invasion into the house.',
    image: 'wool-pile',
    alt: 'A strip of wool pile, the brush seal that runs around the sash',
  },
  {
    key: 'sealant',
    name: 'Internal and External Sealant',
    kicker: 'Wall sealing',
    blurb: 'Two grades of sealant conceal the gap between the window and the wall: UV-resistant on the outside, paintable on the inside.',
    detail: 'Without UV resistance the outer sealant cracks in extreme climate, and rainwater leaks through the walls.',
    image: 'sealant',
    alt: 'Two cartridges of sealant, one for the outside and one for the inside of the window',
  },
  {
    key: 'erection-cap',
    name: 'Erection Cap with EPDM O-Ring',
    kicker: 'Corrosion protection',
    blurb: 'Prevents water from entering the reinforcement chamber and seeping through.',
    detail: 'Without it, water can reach the reinforcement chamber, leading to reinforcement corrosion and water seepage into the walls.',
    image: 'erection-cap',
    alt: 'A round erection cap with an EPDM O-ring that closes the reinforcement chamber',
  },
  {
    key: 'anti-rattle-stopper',
    name: 'Anti Rattle Stopper',
    kicker: 'Security & noise',
    blurb: 'Works as an anti-theft piece and limits the sash from rattling.',
    detail: 'Without it there is a risk of theft, because the sash is easy to remove, and the sash can rattle and make noise.',
    image: 'anti-rattle-stopper',
    alt: 'An anti rattle stopper: a small plastic bracket fixed to the sash',
  },
  {
    key: 'bump-stopper',
    name: 'Bump Stopper',
    kicker: 'Sash control',
    blurb: 'Restricts the sash travel over the wrong side.',
    detail: 'Without a bump stopper the sash moves uncontrolled, and the sash handles knock into each other.',
    image: 'bump-stopper',
    alt: 'A bump stopper: a rounded stop with a rubber face that limits how far the sash travels',
  },
  {
    key: 'frame-raiser-block',
    name: 'Frame Raiser Block',
    kicker: 'Anti-sag support',
    blurb: 'Attached to the frame to restrict the sash from sagging.',
    detail: 'Without a frame raiser block the sash sags over a period of time.',
    image: 'frame-raiser-block',
    alt: 'A frame raiser block: a plastic block with two screw holes fixed to the frame',
  },
  {
    key: 'sash-raiser-block',
    name: 'Sash Raiser Block',
    kicker: 'Anti-sag support',
    blurb: 'Attached to the sash, it takes support from the frame raiser block to stop the sash from sagging.',
    detail: 'Without a sash raiser block the sash tends to sag and will not close or function properly.',
    image: 'sash-raiser-block',
    alt: 'A sash raiser block: a plastic block with two screw holes fixed to the sash',
  },
  {
    key: 'touch-bead-spacer',
    name: 'Touch Bead Spacer',
    kicker: 'Alignment',
    blurb: 'Maintains the overlap between sash and frame equally all over the window.',
    detail: 'Without a touch bead spacer the sash and frame misalign, making the window hard to lock.',
    image: 'touch-bead-spacer',
    alt: 'A touch bead spacer: a small white plastic spacer',
  },
] as const;

/* -------------------------------------------- 7 · tested to the limit (new copy) */
// All results from the doc's Test Lab table / brochure (EN 12608-1:2016). Impact is stated as a multiple so it is true
// whichever of 74.4 / 74.5 kJ/m² the current report shows (CONFIRM).
export const lab = {
  title: ['Tested', 'to the', 'limit.'],
  titleLabel: 'Tested to the limit.',
  sub: 'Independent labs in Germany and the UK. Every number, every lab, in plain English.',
  cta: { label: 'See the Test Lab', href: '/why-prominance/quality-standards/' },
  cards: [
    {
      title: ['Colour', 'Stability'],
      big: 'ΔE 1.6',
      text: 'After 25,000 hours of accelerated weathering. The EN 12608 limit is 5.',
      lab: 'SKZ Germany · BSI UK',
      icon: 'sun',
    },
    {
      title: ['Impact', 'Strength'],
      big: '3.7×',
      text: 'The EN 12608 minimum for Charpy impact strength, so profiles resist knocks in fabrication, transport and use.',
      lab: 'SKZ · BSI',
      icon: 'hit',
    },
    {
      title: ['Weld', 'Strength'],
      big: '25.32 MPa',
      text: 'Individual specimen result against a 20 MPa minimum, so corners stay put.',
      lab: 'BSI UK',
      icon: 'weld',
    },
    {
      title: ['Lead', 'Free'],
      big: 'Not detected',
      text: 'Calcium-zinc stabilisers instead of lead. Tested against RoHS Directive 2011/65/EU.',
      lab: 'SGS',
      icon: 'leaf',
    },
    {
      title: ['Fire', 'Behaviour'],
      big: 'UL 94 V0',
      text: 'Flammability rating for the profile material.',
      lab: 'CIPET',
      icon: 'flame',
    },
    {
      title: ['Heat &', 'Cold'],
      big: 'Pass',
      text: 'Heat reversion, behaviour after 150 °C and impact resistance at −10 °C all pass EN 12608-1:2016.',
      lab: 'BSI UK',
      icon: 'temp',
    },
  ],
};

/* ------------------------------------------------------------- 8 · contact CTA */
export const cta = {
  eyebrow: 'Let’s build something better',
  title: ['Your windows', 'should be the', 'last thing you', 'worry about.'],
  titleLabel: 'Your windows should be the last thing you worry about.',
  lead: 'Tell us about your home or project. A technical advisor will recommend the right system, glass and finish. No pressure, no jargon.',
  talk: 'Prefer to talk?',
  phone: contact.tollFree,
  phoneHref: contact.tollFreeHref,
  email: contact.email,
  form: {
    title: 'Let’s find your perfect fit.',
    sub: 'Request a free consultation',
    interests: ['uPVC windows', 'uPVC doors', 'Windows and doors', 'Dealer / fabricator partnership', 'Export enquiry', 'Not sure yet'],
    fine: 'By submitting, you agree to be contacted about your enquiry.',
    submit: 'Request a callback',
  },
};
