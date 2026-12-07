// What the window designer on the product pages offers.

export type SceneKey = 'window' | 'door';

/** the opening in each room photograph, as a size in mm; each casement sash fits the published limit of 850 mm wide */
export const scenes: Record<SceneKey, { w: number; h: number }> = {
  window: { w: 1816, h: 1400 },
  door: { w: 1880, h: 2100 },
};

/** the frame-width slider (mm) */
export const FRAME = { min: 70, max: 110, start: 100 } as const;

export type TypeKey = 'sliding' | 'casement' | 'tilt' | 'fold' | 'fixed';

export const types: Record<TypeKey, { label: string; system: Record<SceneKey, string> }> = {
  sliding: { label: 'Sliding', system: { window: 'Sliding System', door: 'Sliding Door System' } },
  casement: { label: 'Casement', system: { window: 'Casement System', door: 'Casement Door System' } },
  tilt: { label: 'Tilt & Turn', system: { window: 'Tilt & Turn System', door: 'Tilt & Turn System' } },
  fold: { label: 'Slide & Fold', system: { window: 'Slide & Fold System', door: 'Slide & Fold Door System' } },
  fixed: { label: 'Fixed', system: { window: 'Fixed Glazing', door: 'Fixed Glazing' } },
};

/** finishes shown, as ids of the colours collection, dark to light and then the warm ones */
export const finishIds = ['walnut', 'slate-grey', 'mahogany', 'classic-white', 'sandstone', 'light-oak'];

export const START_FINISH = 'classic-white';
