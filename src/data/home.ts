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
    { icon: 'thickness', value: '2.3 – 2.8', unit: 'mm', label: 'Profile wall thickness' },
  ],
};
/* ------------------------------------------------------ 1b · trusted by (strip under the hero) */
// "700+ Fabricators" is from the client's design. The logos are the brochure's accreditation strip.
// CONFIRM: that each is current and may be shown, ift Rosenheim, ASTM, UWDMA and ISO 9001:2015 in particular.
// file: a name in assets/home/certs; height: on screen, set per logo so that they look equal in weight
export const trusted = {
  lead: 'trusted by',
  count: '700+',
  who: 'Fabricators',
  // the second line of the claim, from the client's change list
  also: { count: '530+', who: 'Channel Partners' },
  logosLabel: 'Accreditations, certifications and memberships',
  logos: [
    { file: 'skz', name: 'SKZ, Germany', height: 56 },
    { file: 'ift', name: 'ift Rosenheim', height: 66 },
    { file: 'astm', name: 'ASTM International', height: 68 },
    { file: 'sgs', name: 'SGS', height: 44 },
    { file: 'rohs', name: 'RoHS compliant', height: 68 },
    { file: 'lead-free', name: 'Lead-free', height: 64 },
    { file: 'uwdma', name: 'Member, uPVC Windows and Doors Manufacturers Association', height: 68 },
    { file: 'igbc', name: 'Indian Green Building Council', height: 70 },
    { file: 'cipet', name: 'CIPET', height: 70 },
    { file: 'iso', name: 'ISO 9001:2015', height: 64 },
  ],
};

/* ------------------------------------------------ 2 · Let Life In (APPROVED) */
// Heading and intro are the approved doc copy; the shorter card copy follows the client's redesign of this section.
// photo: a name in assets/home/comfort. layout: where the card sits in the three-column arrangement.
export const comfort = {
  title: ['Let Life In. Keep the', 'Worries Out.'],
  titleLabel: 'Let Life In. Keep the Worries Out.',
  intro:
    'The best things about home are the moments you enjoy inside it. Prominance uPVC windows are designed to create a more comfortable environment, helping protect your spaces from outside noise, harsh weather and everyday disturbances.',
  cta: { label: 'Discover Everyday Comfort', href: '/windows/' },
  // the brand film on YouTube; its still is assets/home/video-poster.jpg
  video: { id: '4js3Kf5gRCk', title: 'Shah Rukh Khan x Prominance | Windows for the World You Deserve' },
  cards: [
    {
      photo: 'quiet',
      layout: 'left',
      focus: '60% 85%',
      alt: 'Road works seen through a closed white uPVC window from a quiet room',
      title: ['Keep the Noise', 'Outside.'],
      text: 'Enjoy calmer mornings and peaceful evenings with precision sealing and glazing that reduce outdoor noise.',
      proof: 'Acoustic glazing, sealing gaskets and multi-chamber profiles.',
    },
    {
      photo: 'season',
      layout: 'top',
      focus: '38% 55%',
      alt: 'A cream sofa beside a white uPVC window on a sunny day',
      title: ['Comfort in', 'Every Season.'],
      text: 'Multi-chamber construction and tested thermal conductivity keep interiors comfortable.',
      proof: 'Multi-chamber design with tested thermal transmittance value of 1.6 & 1.7 W/m²K.',
    },
    {
      photo: 'skies',
      layout: 'bottom',
      focus: '50% 45%',
      alt: 'Rain running down a closed white uPVC window under a grey sky',
      title: ['Ready for', 'Changing Skies.'],
      text: 'Weather seals and drainage systems protect interiors from rain and air leaks.',
      proof: 'EPDM weather seals, water-drain holes and reinforced chambers.',
    },
    {
      photo: 'protect',
      layout: 'right',
      focus: '70% 12%',
      alt: 'A brushed metal locking handle on a white window frame',
      title: ['Protection You', 'Can Rely On.'],
      text: 'Reinforced profiles and multi-point locking systems add confidence to the moments and people that matter most.',
      proof: 'Galvanized steel reinforcement and multi-point locking.',
    },
  ],
};

/* ------------------------------------- 3 · the frame collection (product showroom) */
// Heading and intro are the client-approved "Product Collection" copy. Names and short lines follow the client's showroom
// design. The pictures (assets/home/range) are the client's cut-outs of each opening style, background removed, glass clear.
export const frames = {
  eyebrow: 'The frame collection',
  title: 'A Window for Every Way of Living.',
  intro:
    'From contemporary apartments to spacious independent homes, Prominance offers thoughtfully designed windows and doors to suit different spaces, opening requirements and architectural preferences.',
  more: 'Explore More',
  // "all" is selected when the page loads
  tabs: [
    { key: 'window', label: 'Windows' },
    { key: 'door', label: 'Doors' },
    { key: 'all', label: 'All Products' },
  ],
};

// image: a transparent render in assets/home/range. foot: for a sash that swings out below its frame, how far (as a share
// of the picture's height) the frame stands above the bottom edge, so the floor reflection still meets the frame.
export const frameList = [
  {
    image: 'door-sliding',
    name: 'Sliding Doors',
    group: 'door',
    text: 'Effortless movement. Expansive views. Ideal for modern living spaces.',
    href: '/doors/sliding/',
    alt: 'A white uPVC two-panel sliding door',
    foot: 0.0041,
  },
  {
    image: 'door-casement',
    name: 'Casement Doors',
    group: 'door',
    text: 'Dual seals for quieter spaces and multi-point locking for enhanced security.',
    href: '/doors/casement/',
    alt: 'A pair of white uPVC hinged casement doors',
    foot: 0,
  },
  {
    image: 'slide-fold',
    name: 'Slide & Fold Doors',
    group: 'door',
    text: 'Smooth folding operation, secure locking and expansive glass panels.',
    href: '/doors/slide-fold/',
    alt: 'A white uPVC slide-and-fold door in the 4-3-1 scheme: three leaves folded and slid aside, and one leaf open at 90° as a casement with a black lever handle',
    foot: 0.0041,
  },
  {
    image: 'low-threshold',
    name: 'Low Threshold Doors',
    group: 'door',
    text: 'A concealed aluminium threshold, almost flush with the floor and airtight against dust.',
    href: '/doors/',
    alt: 'A white uPVC door pair on a low, flat threshold',
    foot: 0.0039,
  },
  {
    image: 'casement-windows',
    name: 'Casement Windows',
    group: 'window',
    text: 'Twin gasket seals for quieter rooms, multi-point locking and clear views.',
    href: '/windows/casement/',
    alt: 'A white uPVC casement window with one sash swung open',
    foot: 0.0042,
  },
  {
    image: 'inventa-casement',
    name: 'Inventa Casement',
    group: 'window',
    text: 'Twin gasket sealing, multi-point locks and large fixed glass panels.',
    href: '/windows/casement/#inventa',
    alt: 'A wide white uPVC casement window with a large fixed centre pane',
    foot: 0.0065,
  },
  {
    image: 'optima-casement',
    name: 'Optima Casement',
    group: 'window',
    text: '100% opening for small-to-medium openings in medium-rise buildings.',
    href: '/windows/casement/#optima',
    alt: 'A compact white uPVC casement window opened fully',
    foot: 0.0256,
  },
  {
    image: 'inventa-sliding',
    name: 'Inventa Sliding',
    group: 'window',
    text: 'Sashes glide on rollers, with slim vertical separators for more glass.',
    href: '/windows/sliding/#inventa',
    alt: 'A wide white uPVC three-panel sliding window',
    foot: 0.007,
  },
  {
    image: 'optima-sliding',
    name: 'Optima Sliding',
    group: 'window',
    text: 'Compact and strong, with no opening clearance needed. Ideal for tight spaces.',
    href: '/windows/sliding/#optima',
    alt: 'A compact white uPVC two-panel sliding window',
    foot: 0.004,
  },
  {
    image: 'tilt-turn',
    name: 'Inventa Tilt & Turn',
    group: 'window',
    text: 'Tilt in for secure ventilation, or turn fully open for cleaning and airflow.',
    href: '/windows/tilt-turn/',
    alt: 'A white uPVC tilt-and-turn window in the tilted position',
    foot: 0.0032,
  },
] as const;

/* ------------------------------------------------------ 3b · laminate finishes */
// Heading, line and button are from the client's design. file: a name in assets/home/finishes.
// The ten finishes are the client's "Colors that captivate" list (MIW 23.12 change list); the same ten drive the colour page.
export const finishes = {
  title: ['uPVC', 'Laminate Finishes'],
  sub: 'Explore our premium colour options and bring your windows to life.',
  cta: { label: 'Explore', href: '/colours/' },
  listLabel: 'Laminate finishes',
  list: [
    { file: 'mahogany', name: 'Mahogany' },
    { file: 'dark-oak', name: 'Dark Oak' },
    { file: 'woodec-oak-malt', name: 'Woodec Oak Malt' },
    { file: 'anthracite-grey', name: 'Anthracite Grey' },
    { file: 'golden-oak', name: 'Golden Oak' },
    { file: 'black-smooth-2', name: 'Black Smooth 2' },
    { file: 'anthracite-grey-smooth-2', name: 'Anthracite Grey Smooth 2' },
    { file: 'walnut', name: 'Walnut' },
    { file: 'black-texture', name: 'Black Texture' },
    { file: 'woodec-oak-concrete', name: 'Woodec Oak Concrete' },
  ],
};

/* ------------------------------------------- 4 · statement + factory (new copy) */
export const craft = {
  statement: ['From powder', 'to profile.', 'One roof.', 'One standard.'],
  statementLabel: 'From powder to profile. One roof. One standard.',
  alt: 'Extrusion lines running side by side in the Prominance production hall',
  cta: { label: 'Take the factory tour', href: '/why-prominance/infrastructure/' },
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
  lead: [
    'Validated through 25,000 hours of accelerated weathering testing at SKZ Germany, with a measured colour change of just ΔE 1.6, well within the European standards-specified limit of ΔE 5.',
  ],
  // The brochure states the warranty is "against colour degradation"; the terms are not published yet.
  // CONFIRM: what is covered, who honours it, transferability, how to claim.
  small: '20 years warranty against discolouration and colour degradation.',
  way: 'The Prominance way.',
};

/* ------------------------------- 5b · in-house expertise (from the Prominance Window Systems site) */
// CONFIRM: 22,000 MT here, while other material says 30,000 MT.
// photo: a name in assets/home/infra
export const infra = {
  eyebrow: 'Our infrastructure',
  title: 'In-house expertise',
  lead: 'From precision blending to rigorous testing, our in-house capabilities create uPVC profiles engineered for Indian conditions.',
  capacity: { value: '22,000', label: 'MT annual production capacity', since: 'Manufacturing since 2011' },
  note: 'Engineered for UV resistance and mechanical performance beyond EN 12608-1:2016 requirements.',
  cards: [
    {
      photo: 'blending',
      alt: 'Automated weighing and batching',
      title: ['Precision in', 'every blend'],
      text: 'PLC- and SCADA-controlled batching ensures accurate weighing, mixing and temperature control for a consistent blend.',
    },
    {
      photo: 'tooling',
      alt: 'Tool design and maintenance',
      title: ['Expert tooling.', 'Lasting precision.'],
      text: 'In-house die design and specialist maintenance keep high-grade steel tooling production-ready and dimensions precise.',
    },
    {
      photo: 'extrusion',
      alt: 'Extruders and downstream equipment',
      title: ['European technology.', 'Consistent output.'],
      text: 'Imported extruders, advanced calibration and purified chilled water deliver consistent profiles with accurate dimensions.',
    },
    {
      photo: 'rnd',
      alt: 'Quality lab and research',
      title: ['Tested rigorously.', 'Developed in-house.'],
      text: 'European and Japanese lab equipment supports EN 12608 testing, backed by in-house R&D, 3D printing and prototyping.',
    },
  ],
};

/* -------------------------------------------- 6 · Every Component (APPROVED) */
export const anatomy = {
  eyebrow: 'Inside the frame',
  title: 'Every Component Has a Purpose.',
  intro:
    'True performance comes from the details working together. From profile construction and reinforcement to sealing, glazing and locking, every component contributes to the reliability of a Prominance window.',
  hint: 'Select a component',
  quote:
    'A Prominance uPVC window is more than its frame: a drainage cap, steel reinforcement, glass packers, sealants, an erection cap and frame and sash raiser blocks each do a job, and the window suffers when one is missing.',
};

// "Key points before selecting windows": each part with what it is for (blurb) and what happens without it (detail).
// types: the window the part is shown on. A casement window has seven of them; a sliding window has those seven and four more
// (dust arrester, anti rattle stopper, bump stopper, touch bead spacer).
// Wording follows the client's key-points sheet, with typos tidied.
export type WindowType = 'casement' | 'sliding';
export const components = [
  {
    key: 'dust-arrester',
    types: ['sliding'] as WindowType[],
    name: 'Dust Arrester',
    kicker: 'Dust & insect seal',
    blurb: 'Conceals the gap between sash and frame, preventing dust particles and insects from the environment from entering.',
    detail: 'Without a Dust Arrester there is a risk of dust and insects entering the house.',
    image: 'dust-arrester',
    alt: 'A dust arrester: a flat grooved strip that closes the gap between sash and frame',
  },
  {
    key: 'drainage-cap',
    types: ['casement', 'sliding'] as WindowType[],
    name: 'Drainage Cap',
    kicker: 'Water drainage',
    blurb: 'When heavy rain falls, this cap directs the water outside through a drainage hole.',
    detail: 'Without it, insects and dust can block the drainage path, leading to water stagnation and whistling noise.',
    image: 'drain-holes',
    alt: 'A white drainage cap that covers the drainage hole on the outer face of the frame',
  },
  {
    key: 'reinforcement',
    types: ['casement', 'sliding'] as WindowType[],
    name: 'Reinforcement',
    kicker: 'Structure',
    blurb: 'Acts as the skeleton of the window, giving structural stability and resistance to wind loads such as hurricanes.',
    detail: 'Without reinforcement, windows deform and bend easily, resulting in poor strength and low wind resistance.',
    image: 'steel-reinforcement',
    alt: 'Galvanised steel reinforcement inside a uPVC profile chamber',
  },
  {
    key: 'glass-packer',
    types: ['casement', 'sliding'] as WindowType[],
    name: 'Glass Packer',
    kicker: 'Glazing',
    blurb: 'Aligns the glass inside the sash and balances the glass weight for proper operation.',
    detail: 'Without glass packers, weight is distributed badly and the glass sits out of line, so shutters sag, resulting in poor functionality and failure.',
    image: 'glass-packer',
    alt: 'A glass packer: a flat plastic plate that sits under the glass in the sash',
  },
  {
    key: 'sealant',
    types: ['casement', 'sliding'] as WindowType[],
    name: 'Internal and External Sealant',
    kicker: 'Wall sealing',
    blurb: 'Sealants conceal the gap between the window and the wall: UV-resistant on the outside, paintable on the inside, with a structural silicone for glazing.',
    detail: 'Without UV resistance the outer sealant cracks in extreme climate, and rainwater leaks through the walls.',
    image: 'sealant',
    alt: 'Two cartridges of Dowsil 995 structural silicone sealant',
  },
  {
    key: 'erection-cap',
    types: ['casement', 'sliding'] as WindowType[],
    name: 'Erection Cap with EPDM O-Ring',
    kicker: 'Corrosion protection',
    blurb: 'Prevents water from entering the reinforcement chamber and seeping through.',
    detail: 'Without it, water can reach the reinforcement chamber, leading to reinforcement corrosion and water seepage into the walls.',
    image: 'erection-cap',
    alt: 'A round erection cap with an EPDM O-ring that closes the reinforcement chamber',
  },
  {
    key: 'anti-rattle-stopper',
    types: ['sliding'] as WindowType[],
    name: 'Anti Rattle Stopper',
    kicker: 'Security & noise',
    blurb: 'Works as an anti-theft piece and limits the sash from rattling.',
    detail: 'Without it there is a risk of theft, because the sash is easy to remove, and the sash can rattle and make noise.',
    image: 'anti-rattle-stopper',
    alt: 'An anti rattle stopper: a small plastic bracket fixed to the sash',
  },
  {
    key: 'bump-stopper',
    types: ['sliding'] as WindowType[],
    name: 'Bump Stopper',
    kicker: 'Sash control',
    blurb: 'Restricts the sash travel over the wrong side.',
    detail: 'Without a bump stopper the sash moves uncontrolled, and the sash handles knock into each other.',
    image: 'bump-stopper',
    alt: 'A bump stopper: a rounded stop with a rubber face that limits how far the sash travels',
  },
  {
    key: 'frame-raiser-block',
    types: ['casement', 'sliding'] as WindowType[],
    name: 'Frame Raiser Block',
    kicker: 'Anti-sag support',
    blurb: 'Attached to the frame to restrict the sash from sagging.',
    detail: 'Without a frame raiser block the sash sags over a period of time.',
    image: 'frame-raiser-block',
    alt: 'A frame raiser block: a plastic block with two screw holes fixed to the frame',
  },
  {
    key: 'sash-raiser-block',
    types: ['casement', 'sliding'] as WindowType[],
    name: 'Sash Raiser Block',
    kicker: 'Anti-sag support',
    blurb: 'Attached to the sash, it takes support from the frame raiser block to stop the sash from sagging.',
    detail: 'Without a sash raiser block the sash tends to sag and will not close or function properly.',
    image: 'sash-raiser-block',
    alt: 'A sash raiser block: a plastic block with two screw holes fixed to the sash',
  },
  {
    key: 'touch-bead-spacer',
    types: ['sliding'] as WindowType[],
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
      text: 'After 25,000 hours of accelerated weathering at 50 GJ/m² of irradiance. The EN 12608 limit is 5.',
      lab: 'SKZ Germany',
      icon: 'sun',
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

/* ------------------------------------------------- 7b · nationwide presence */
// Copy and figures are from the client's design of this section; the map is the client's map.svg.
// CONFIRM: every figure, and the intro, which repeats the "Let Life In" paragraph and says nothing about the network.
export const presence = {
  eyebrow: 'Our nationwide presence',
  title: ['Nationwide', 'presence. Local', 'expertise.'],
  intro:
    'The best things about home are the moments you enjoy inside it. Prominance uPVC windows are designed to create a more comfortable environment, helping protect your spaces from outside noise, harsh weather and everyday disturbances.',
  // jumps to the enquiry form with this interest already chosen (one of cta.form.interests)
  cta: { label: 'Join us', interest: 'Dealer / fabricator partnership' },
  stats: [
    { value: '3+', label: 'Union Territories' },
    { value: '7', label: 'Warehouses' },
    { value: '12,000', label: 'Homes / month installed' },
    { value: '700+', label: 'Fabricators' },
    { value: '28', label: 'States' },
    { value: '860+', label: 'Cities' },
  ],
  mapLabel: 'Map of India showing our seven warehouses and the towns and cities we reach',
  // spot: where the card floats over the map on a wide screen
  audiences: [
    { icon: 'home', spot: 'home', title: 'Homeowners', text: 'Looking to upgrade your windows.' },
    { icon: 'helmet', spot: 'builder', title: 'Builders', text: 'High-performance, energy-efficient windows for your next project.' },
    { icon: 'window', spot: 'fabricator', title: 'Fabricators & window installers', text: 'Great value, market-leading windows.' },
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

/* ------------------------------------------ the colour options under Windows and Doors */
// "Colors that captivate", the ten finishes of the laminates brochure, in the order of the client's change list.
// file: a name in assets/home/finishes
export const colourOptions = [
  { file: 'mahogany', name: 'Mahogany', kind: 'wood', text: 'A deep shade of the original colour. Authentic in appearance, its parallel gradients and speckles conjure up a sense of comfort.' },
  { file: 'dark-oak', name: 'Dark Oak', kind: 'wood', text: 'The quintessential colour of the woods — an earthy brown that slips seamlessly into a modern piece or a rustic one.' },
  { file: 'woodec-oak-malt', name: 'Woodec Oak Malt', kind: 'wood', text: 'A light, malted oak grain — soft and natural, bright enough for airy rooms.' },
  { file: 'anthracite-grey', name: 'Anthracite Grey', kind: 'contemporary', text: 'A metallic-toned grey with a uniform finish — stern, sleek and ideal for modern or minimalist structures.' },
  { file: 'golden-oak', name: 'Golden Oak', kind: 'wood', text: 'These oak finishes shimmer out from the rest and elevate the ambience into something regal, with a radiant yellow-brown tone.' },
  { file: 'black-smooth-2', name: 'Black Smooth 2', kind: 'contemporary', text: 'A smooth, deep black — bold, clean-lined and highly endurable.' },
  { file: 'anthracite-grey-smooth-2', name: 'Anthracite Grey Smooth 2', kind: 'contemporary', text: 'A smooth, uniform anthracite — a sleek, contemporary frame.' },
  { file: 'walnut', name: 'Walnut', kind: 'wood', text: 'Rugged and bare, walnut brings the lines of nature closer to home — a perfect companion for an object that wants to stand apart.' },
  { file: 'black-texture', name: 'Black Texture', kind: 'contemporary', text: 'A deep black with a fine texture that softens the look of the frame.' },
  { file: 'woodec-oak-concrete', name: 'Woodec Oak Concrete', kind: 'wood', text: 'An oak grain with a cool, concrete-grey cast — natural texture with a modern tone.' },
] as const;
