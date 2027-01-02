// What the window designer on the product pages offers.

export type SceneKey = 'window' | 'door';

export type TypeKey = 'sliding' | 'casement' | 'tilt' | 'fold' | 'fixed';

export const types: Record<TypeKey, { label: string; system: Record<SceneKey, string> }> = {
  sliding: { label: 'Sliding', system: { window: 'Sliding System', door: 'Sliding Door System' } },
  casement: { label: 'Casement', system: { window: 'Casement System', door: 'Casement Door System' } },
  tilt: { label: 'Tilt & Turn', system: { window: 'Tilt & Turn System', door: 'Tilt & Turn System' } },
  fold: { label: 'Slide & Fold', system: { window: 'Slide & Fold System', door: 'Slide & Fold Door System' } },
  fixed: { label: 'Fixed', system: { window: 'Fixed Glazing', door: 'Fixed Glazing' } },
};

/**
 * One way a unit can be divided. `panels` has a letter for each, from the left:
 *   F  fixed light
 *   L  casement sash hinged on the left      R  hinged on the right
 *   T  tilt-and-turn sash hinged right       t  hinged left
 *   S  sliding shutter or folding leaf
 * `w` is the whole unit's width in mm; casement sashes stay within the published limits (850 mm windows, 1000 mm doors).
 */
export interface Layout {
  panels: string;
  w: number;
}

// CONFIRM: that each of these is a configuration Prominance supplies, and at these widths.
export const layouts: Record<SceneKey, Record<TypeKey, { list: Layout[]; start: number }>> = {
  window: {
    sliding: { list: [{ panels: 'SS', w: 1816 }, { panels: 'SSS', w: 2250 }, { panels: 'SSSS', w: 2250 }], start: 0 },
    casement: { list: [{ panels: 'L', w: 900 }, { panels: 'LR', w: 1816 }, { panels: 'LFR', w: 2250 }, { panels: 'LFFR', w: 2250 }], start: 1 },
    tilt: { list: [{ panels: 'T', w: 900 }, { panels: 'FT', w: 1816 }, { panels: 'tFT', w: 2250 }], start: 1 },
    fold: { list: [{ panels: 'SS', w: 1500 }, { panels: 'SSS', w: 1816 }, { panels: 'SSSS', w: 2250 }], start: 1 },
    fixed: { list: [{ panels: 'F', w: 1500 }, { panels: 'FF', w: 1816 }, { panels: 'FFF', w: 2250 }], start: 0 },
  },
  door: {
    sliding: { list: [{ panels: 'SS', w: 1880 }, { panels: 'SSS', w: 2400 }, { panels: 'SSSS', w: 2800 }, { panels: 'SSSSSS', w: 2800 }], start: 1 },
    casement: { list: [{ panels: 'L', w: 1000 }, { panels: 'LR', w: 1880 }, { panels: 'LFR', w: 2700 }, { panels: 'FLRF', w: 2800 }], start: 1 },
    tilt: { list: [{ panels: 'T', w: 1000 }, { panels: 'FT', w: 1880 }], start: 1 },
    fold: { list: [{ panels: 'SSS', w: 1880 }, { panels: 'SSSS', w: 2500 }, { panels: 'SSSSS', w: 2800 }], start: 0 },
    fixed: { list: [{ panels: 'F', w: 1500 }, { panels: 'FF', w: 1880 }, { panels: 'FFF', w: 2800 }], start: 0 },
  },
};

export const layoutLabel = (scene: SceneKey, l: Layout) => `${l.panels.length} ${scene === 'door' ? 'door' : 'panel'}${l.panels.length > 1 ? 's' : ''}`;

/** the visible profile width the unit is drawn with (mm) */
export const PROFILE_WIDTH = 100;

/**
 * Where a unit stands in the room, in the design's units across the room photograph (2196 x 823.5): `mm` is how big a millimetre is,
 * `base` the sill or floor line it stands on, `centre` and `right` where it sits, and `widest` the most it may take up;
 * anything wider is drawn smaller.
 */
const places: Record<SceneKey, { h: number; mm: number; base: number; centre: number; right: number; widest: number }> = {
  window: { h: 1400, mm: 501.4 / 1816, base: 603, centre: 780, right: 1075, widest: 580 },
  door: { h: 2100, mm: 418 / 1880, base: 682, centre: 750, right: 1010, widest: 520 },
};

export function placeUnit(scene: SceneKey, l: Layout) {
  const p = places[scene];
  const width = Math.min(l.w * p.mm, p.widest);
  return { width, left: Math.min(p.centre - width / 2, p.right - width), base: p.base, h: p.h };
}

/** finishes shown, as ids of the colours collection: white, then the client's ten laminate finishes in their order */
export const finishIds = [
  'classic-white',
  'mahogany',
  'dark-oak',
  'woodec-oak-malt',
  'anthracite-grey',
  'golden-oak',
  'black-smooth-2',
  'anthracite-grey-smooth-2',
  'walnut',
  'black-texture',
  'woodec-oak-concrete',
];

export const START_FINISH = 'classic-white';
