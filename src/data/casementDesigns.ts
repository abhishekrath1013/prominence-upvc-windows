// The designs offered by the casement window designer. Every one fits the published Inventa casement sizing limits
// (src/data/inventaCasement.ts): the window is 2800 x 1600 mm and no opening sash is wider than 850 mm or taller than 1800 mm.

export interface Panel {
  /** share of the window's width, against the other panels */
  width: number;
  /** the side an opening sash is hinged on; fixed glass has none */
  hinge?: 'left' | 'right';
}

export interface Design {
  key: string;
  label: string;
  summary: string;
  panels: Panel[];
}

export const WINDOW = { w: 2800, h: 1600 } as const;

export const designs: Design[] = [
  {
    key: 'twin',
    label: 'Twin sash',
    summary: 'Two sashes, fixed centre',
    panels: [{ width: 3, hinge: 'left' }, { width: 5 }, { width: 3, hinge: 'right' }],
  },
  {
    key: 'centre',
    label: 'Centre pair',
    summary: 'Centre pair, fixed sides',
    panels: [{ width: 1 }, { width: 1, hinge: 'left' }, { width: 1, hinge: 'right' }, { width: 1 }],
  },
  {
    key: 'single',
    label: 'Single sash',
    summary: 'One sash, wide fixed glass',
    panels: [{ width: 3, hinge: 'left' }, { width: 8 }],
  },
  {
    key: 'fixed',
    label: 'Fixed',
    summary: 'Large fixed glass',
    panels: [{ width: 1 }, { width: 2 }, { width: 1 }],
  },
];
