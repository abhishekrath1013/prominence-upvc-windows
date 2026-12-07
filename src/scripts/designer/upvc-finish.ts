/* ==========================================================================
   How a uPVC profile is painted: a smooth extrusion with softly rounded edges,
   the shadow gaps between frame, sash and bead, and the fine fusion-weld line
   at each 45 degree corner. Laminated finishes use the brand's own swatches,
   with the grain running along every length.
   Used for the closed window (designer.ts) and the open sashes (open-leaves.ts).
   ========================================================================== */

export interface Finish {
  name: string;
  /** the finish's colour; for a laminate, the average of its swatch (used until the swatch has loaded) */
  colour: string;
  /** the laminate swatch, grain running left to right */
  swatch?: HTMLImageElement;
}

export type Part = "frame" | "sash" | "bead";

export interface RingPaint {
  /** the ring's size and the width of its four sides (mm) */
  w: number;
  h: number;
  s: { t: number; r: number; b: number; l: number };
  part: Part;
}

type Stop = [number, string];
const white = (a: number) => `rgba(255,255,255,${a})`;
const black = (a: number) => `rgba(0,0,0,${a})`;

/** the section of each profile, from its outer edge (0) to the edge nearest the glass (1) */
const SECTION: Record<Part, Stop[]> = {
  frame: [
    [0, black(0.16)], [0.04, white(0.45)], [0.13, white(0.08)], [0.62, white(0)], [0.68, black(0.1)],
    [0.73, white(0.22)], [0.84, black(0.04)], [0.94, black(0.16)], [1, black(0.32)],
  ],
  sash: [
    [0, black(0.34)], [0.06, white(0.42)], [0.16, white(0.07)], [0.58, white(0)], [0.64, black(0.16)],
    [0.69, white(0.3)], [0.82, white(0)], [0.93, black(0.12)], [1, black(0.28)],
  ],
  bead: [[0, black(0.22)], [0.14, white(0.34)], [0.55, white(0)], [1, black(0.2)]],
};

/** light from the upper left: how much each side is shaded */
const SHADE = { t: 0.03, l: 0, r: 0.09, b: 0.05 };

/** how many millimetres of window one swatch spans */
const BOARD = 700;

function laminate(c: CanvasRenderingContext2D, finish: Finish, upright: boolean) {
  const img = finish.swatch;
  if (!img?.naturalWidth) return finish.colour;
  const pattern = c.createPattern(img, "repeat");
  if (!pattern) return finish.colour;
  const k = BOARD / img.naturalWidth;
  const m = new DOMMatrix();
  if (upright) m.rotateSelf(90);
  m.scaleSelf(k, k);
  pattern.setTransform(m);
  return pattern;
}

/** Paints one mitred ring of profile. The context's units are millimetres, its origin the ring's top left corner. */
export function paintRing(c: CanvasRenderingContext2D, ring: RingPaint, finish: Finish) {
  const { w, h, s, part } = ring;

  (["t", "r", "b", "l"] as const).forEach((side) => {
    const D = s[side];
    const upright = side === "l" || side === "r";
    /** a point `d` in from the outer edge, at the start or end of this side (on its mitre) */
    const point = (d: number, end: boolean): [number, number] => {
      if (side === "l") return [d, end ? h - (d * s.b) / D : (d * s.t) / D];
      if (side === "r") return [w - d, end ? h - (d * s.b) / D : (d * s.t) / D];
      if (side === "t") return [end ? w - (d * s.r) / D : (d * s.l) / D, d];
      return [end ? w - (d * s.r) / D : (d * s.l) / D, h - d];
    };
    c.beginPath();
    c.moveTo(...point(0, false));
    c.lineTo(...point(0, true));
    c.lineTo(...point(D, true));
    c.lineTo(...point(D, false));
    c.closePath();

    c.fillStyle = laminate(c, finish, upright);
    c.fill();

    const [x0, y0] = point(0, false);
    const [x1, y1] = point(D, false);
    const g = upright ? c.createLinearGradient(x0, 0, x1, 0) : c.createLinearGradient(0, y0, 0, y1);
    for (const [at, colour] of SECTION[part]) g.addColorStop(at, colour);
    c.fillStyle = g;
    c.fill();

    if (SHADE[side]) {
      c.fillStyle = black(SHADE[side]);
      c.fill();
    }
  });

  /* the welded corners */
  const corners: [x: number, y: number, dx: number, dy: number][] = [
    [0, 0, s.l, s.t],
    [w, 0, -s.r, s.t],
    [0, h, s.l, -s.b],
    [w, h, -s.r, -s.b],
  ];
  c.lineCap = "round";
  for (const [x, y, dx, dy] of corners) {
    const draw = (off: number, width: number, colour: string) => {
      c.beginPath();
      c.moveTo(x + off, y);
      c.lineTo(x + dx + off, y + dy);
      c.lineWidth = width;
      c.strokeStyle = colour;
      c.stroke();
    };
    draw(0, 1.6, black(0.22));
    draw(2, 1.2, white(0.28));
  }
}

/** an upright mullion: the same extrusion, rounded on both edges */
function paintMullion(c: CanvasRenderingContext2D, w: number, h: number, finish: Finish) {
  c.fillStyle = laminate(c, finish, true);
  c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, w, 0);
  const stops: Stop[] = [
    [0, black(0.3)], [0.08, white(0.32)], [0.22, white(0)], [0.46, black(0.06)], [0.5, white(0.18)],
    [0.76, white(0)], [0.92, black(0.1)], [1, black(0.32)],
  ];
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
}

function prepare(canvas: HTMLCanvasElement, w: number, h: number, scale: number) {
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  const c = canvas.getContext("2d")!;
  c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
  return c;
}

/** A ring painted onto a canvas of its own, `scale` pixels to the millimetre. */
export function drawRing(canvas: HTMLCanvasElement, ring: RingPaint, finish: Finish, scale: number) {
  paintRing(prepare(canvas, ring.w, ring.h, scale), ring, finish);
}

export function drawMullion(canvas: HTMLCanvasElement, w: number, h: number, finish: Finish, scale: number) {
  paintMullion(prepare(canvas, w, h, scale), w, h, finish);
}

/** The depth of a sash seen edge on: the finish, falling into shadow towards the outside. */
export function drawEdge(canvas: HTMLCanvasElement, finish: Finish) {
  const c = prepare(canvas, 1000, 128, 0.512);
  c.fillStyle = laminate(c, finish, false);
  c.fillRect(0, 0, 1000, 128);
  const g = c.createLinearGradient(0, 0, 0, 128);
  const stops: Stop[] = [[0, white(0.3)], [0.1, white(0.02)], [0.45, black(0.1)], [0.5, white(0.1)], [0.9, black(0.2)], [1, black(0.36)]];
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  c.fillStyle = g;
  c.fillRect(0, 0, 1000, 128);
}
