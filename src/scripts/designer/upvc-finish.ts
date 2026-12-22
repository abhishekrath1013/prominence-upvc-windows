/* ==========================================================================
   How a uPVC profile is painted: from a photograph of a real-looking window in
   that finish (assets/designer/profiles), so the grain, the rounded edges, the
   gaskets and the welded corners are photographic.

   Each photograph is one square window, straight on: an outer frame, one sash
   and its glass. A ring of any size is cut from it in eight pieces: the four
   corners keep their mitres as photographed, and the four lengths between them
   are stretched to fit.
   Used for the closed window (designer.ts) and the open sashes (open-leaves.ts).
   ========================================================================== */

export interface Finish {
  name: string;
  /** the average colour of the finish, used until its photograph has loaded */
  colour: string;
  photo?: HTMLImageElement;
}

export type Part = "frame" | "sash" | "bead";

export interface RingPaint {
  /** the ring's size and the width of its four sides (mm) */
  w: number;
  h: number;
  s: { t: number; r: number; b: number; l: number };
  part: Part;
}

/** the photograph's measurements, on a square this many units wide */
const SQUARE = 3500;
/** each profile: how far in from the photograph's edge it starts, and how wide it is there */
const PROFILE: Record<Part, { from: number; band: number }> = {
  frame: { from: 0, band: 298 },
  sash: { from: 298, band: 266 },
  bead: { from: 444, band: 120 },
};

/** the handle's size on the window (mm), in the proportions of its photograph */
export const HANDLE = { w: 46, h: 170 } as const;
/** a tilt-and-turn handle's plate and lever (mm): the plate is long, so a lever turned up still sits on it */
export const HANDLE_TILT = { w: 40, h: 195 } as const;
/** the flush pull of a sliding sash (mm), in the proportions of its photograph */
export const PULL = { w: 34, h: 170 } as const;

/** Paints one mitred ring of profile. The context's units are millimetres, its origin the ring's top left corner. */
export function paintRing(c: CanvasRenderingContext2D, ring: RingPaint, finish: Finish) {
  const { w, h, s, part } = ring;
  const img = finish.photo;

  if (!img?.naturalWidth) {
    c.fillStyle = finish.colour;
    c.fillRect(0, 0, w, s.t);
    c.fillRect(0, h - s.b, w, s.b);
    c.fillRect(0, 0, s.l, h);
    c.fillRect(w - s.r, 0, s.r, h);
    return;
  }

  const k = img.naturalWidth / SQUARE;
  const from = PROFILE[part].from * k;
  const band = PROFILE[part].band * k;
  const size = (SQUARE - 2 * PROFILE[part].from) * k;
  const near = from;
  const far = from + size - band;
  const mid = from + band;
  const length = size - 2 * band;
  /** a hair of overlap, so no seam shows between the pieces */
  const lap = 0.6;

  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = "high";
  const piece = (sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number) =>
    c.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);

  // the lengths
  piece(mid, near, length, band, s.l - lap, 0, w - s.l - s.r + 2 * lap, s.t);
  piece(mid, far, length, band, s.l - lap, h - s.b, w - s.l - s.r + 2 * lap, s.b);
  piece(near, mid, band, length, 0, s.t - lap, s.l, h - s.t - s.b + 2 * lap);
  piece(far, mid, band, length, w - s.r, s.t - lap, s.r, h - s.t - s.b + 2 * lap);
  // the welded corners
  piece(near, near, band, band, 0, 0, s.l, s.t);
  piece(far, near, band, band, w - s.r, 0, s.r, s.t);
  piece(near, far, band, band, 0, h - s.b, s.l, s.b);
  piece(far, far, band, band, w - s.r, h - s.b, s.r, s.b);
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

/** The depth of a sash seen edge on: the flat face of the profile, falling into shadow towards the outside. */
export function drawEdge(canvas: HTMLCanvasElement, finish: Finish) {
  const c = prepare(canvas, 1000, 128, 0.512);
  const img = finish.photo;
  if (img?.naturalWidth) {
    const k = img.naturalWidth / SQUARE;
    c.drawImage(img, 500 * k, 12 * k, 2500 * k, 170 * k, 0, 0, 1000, 128);
  } else {
    c.fillStyle = finish.colour;
    c.fillRect(0, 0, 1000, 128);
  }
  const g = c.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, "rgba(255,255,255,0.12)");
  g.addColorStop(0.12, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.3)");
  c.fillStyle = g;
  c.fillRect(0, 0, 1000, 128);
}
