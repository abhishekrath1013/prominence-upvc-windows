// What the window designer on the casement page offers.

/** the opening in the room photograph, as a window size in mm; each casement sash fits the published limit of 850 mm wide */
export const WINDOW = { w: 1816, h: 1400 } as const;

/** the frame-width slider (mm) */
export const FRAME = { min: 70, max: 110, start: 100 } as const;

export type TypeKey = 'sliding' | 'casement' | 'fold' | 'fixed';

export const types: { key: TypeKey; label: string; system: string }[] = [
  { key: 'sliding', label: 'Sliding', system: 'Sliding System' },
  { key: 'casement', label: 'Casement', system: 'Casement System' },
  { key: 'fold', label: 'Slide & Fold', system: 'Slide & Fold System' },
  { key: 'fixed', label: 'Fixed', system: 'Fixed Glazing' },
];

export const START_TYPE: TypeKey = 'casement';

/** finishes shown, as ids of the colours collection, dark to light and then the warm ones */
export const finishIds = ['walnut', 'slate-grey', 'mahogany', 'classic-white', 'sandstone', 'light-oak'];

export const START_FINISH = 'classic-white';
