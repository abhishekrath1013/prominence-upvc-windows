/* ==========================================================================
   The casement window designer: a window in a furnished room, seen straight on.
   Ported from the Prominance aluminium site's "window in a wall" and rebuilt for
   uPVC: casement designs only, with welded profiles, reinforced mullions and the
   brand's uPVC finishes.

   – the wall return, profiles and glass are layered DOM, drawn to proportion in
     millimetres; styling lives in window-scene.css
   – profiles are painted on canvases (upvc-finish.ts)
   – while a window is open its sashes are drawn as solid bodies (open-leaves.ts),
     fetched only when the visitor first shows interest in opening
   ========================================================================== */

import type { OpenLeaves, SolidSpec, Widths, Rect } from "./open-leaves";
import { drawRing, drawMullion, type Finish, type Part, type RingPaint } from "./upvc-finish";
import { designs, WINDOW, type Design, type Panel } from "../../data/casementDesigns";

/** Wall panel size and the centre of the window on it (mm). */
const WALL_W = 3150;
const CX = WALL_W / 2;
const CY = 1100;
/** visible depth of the wall's return around the frame */
const REVEAL = 16;
/** viewer distance used for the perspective of opening sashes */
const PERSP = 3600;
/** profile faces (mm) */
const FRAME = 62;
const SASH = 62;
const MULLION = 74;
const BEAD = 22;
const SEAL = 7;
/** how far a sash swings open (degrees) */
const SWING = 58;

const rad = (deg: number) => (deg * Math.PI) / 180;
const mm = (n: number) => `calc(var(--mm) * ${+n.toFixed(2)})`;
const even = (n: number): Widths => ({ t: n, r: n, b: n, l: n });

type Paint = (finish: Finish, scale: number) => void;

interface Built {
  group: HTMLElement;
  paints: Paint[];
  painted: string;
  solid?: SolidSpec;
  update: (open: number) => void;
}

function el<K extends keyof HTMLElementTagNameMap>(parent: Element, tag: K, cls: string) {
  const d = document.createElement(tag);
  d.className = cls;
  parent.appendChild(d);
  return d;
}

function box(parent: Element, cls: string, x: number, y: number, w: number, h: number) {
  const d = el(parent, "div", cls);
  Object.assign(d.style, { left: mm(x), top: mm(y), width: mm(w), height: mm(h) });
  return d;
}

/** a mitred ring of profile, or of gasket */
function ring(parent: Element, paints: Paint[], kind: Part | "gasket", x: number, y: number, w: number, h: number, s: Widths) {
  const g = box(parent, "wn-ring", x, y, w, h);
  /* a solid backing, so nothing can show through a hairline at the corners */
  const back = (bx: number, by: number, bw: number, bh: number) => void box(g, kind === "gasket" ? "wn-gasket" : "wn-back", bx, by, bw, bh);
  back(0, 0, w, s.t);
  back(0, h - s.b, w, s.b);
  back(0, 0, s.l, h);
  back(w - s.r, 0, s.r, h);
  if (kind === "gasket") return;
  const canvas = el(g, "canvas", "wn-paint");
  const shape: RingPaint = { w, h, s, part: kind };
  paints.push((finish, scale) => drawRing(canvas, shape, finish, scale));
}

/** a handle centred at (x, y) */
function handle(parent: Element, x: number, y: number) {
  const g = box(parent, "wn-handle", x - 15, y - 90, 30, 180);
  el(g, "div", "wn-handle__plate");
  el(g, "div", "wn-handle__lever");
}

/** an opening sash: glass, gasket and the uPVC profile around them */
function sash(parent: Element, paints: Paint[], x: number, y: number, w: number, h: number) {
  const g = box(parent, "wn-sash", x, y, w, h);
  const gw = w - 2 * SASH;
  const gh = h - 2 * SASH;
  box(g, "wn-glass", SASH - 2, SASH - 2, gw + 4, gh + 4);
  ring(g, paints, "gasket", SASH - 2, SASH - 2, gw + 4, gh + 4, even(SEAL + 2));
  ring(g, paints, "sash", 0, 0, w, h, even(SASH));
  return g;
}

/** fixed glass held by a slim bead */
function fixed(parent: Element, paints: Paint[], x: number, y: number, w: number, h: number) {
  box(parent, "wn-glass", x, y, w, h);
  ring(parent, paints, "gasket", x, y, w, h, even(BEAD + SEAL));
  ring(parent, paints, "bead", x, y, w, h, even(BEAD));
}

function build(layer: Element, design: Design): Built {
  const group = el(layer, "div", "wn-model");
  const paints: Paint[] = [];
  const { w: W, h: H } = WINDOW;
  const x0 = CX - W / 2;
  const y0 = CY - H / 2;

  box(group, "wn-recess", x0 - REVEAL, y0 - REVEAL, W + 2 * REVEAL, H + 2 * REVEAL);
  const win = box(group, "wn-window", x0, y0, W, H);
  const persp = box(win, "wn-persp", 0, 0, W, H);
  persp.style.perspective = mm(PERSP);
  persp.style.perspectiveOrigin = "50% 50%";

  const n = design.panels.length;
  const iw = W - 2 * FRAME;
  const ih = H - 2 * FRAME;
  const total = design.panels.reduce((sum, p) => sum + p.width, 0);
  const unit = (iw - (n - 1) * MULLION) / total;

  const sashes: { el: HTMLElement; x: number; w: number; panel: Panel }[] = [];
  const mullions: number[] = [];
  let x = FRAME;
  design.panels.forEach((panel, i) => {
    const w = panel.width * unit;
    if (panel.hinge) {
      const s = sash(persp, paints, x, FRAME, w, ih);
      s.style.transformOrigin = panel.hinge === "left" ? "0 50%" : "100% 50%";
      handle(s, panel.hinge === "left" ? w - SASH / 2 : SASH / 2, ih / 2 + 40);
      for (const top of [180, ih - 270]) box(s, "wn-hinge", panel.hinge === "left" ? -6 : w - 12, top, 18, 90);
      sashes.push({ el: s, x, w, panel });
    } else fixed(win, paints, x, FRAME, w, ih);
    x += w;
    if (i < n - 1) {
      mullions.push(x);
      x += MULLION;
    }
  });

  for (const at of mullions) {
    const m = box(win, "wn-mullion", at - 1, FRAME - 1, MULLION + 2, ih + 2);
    const canvas = el(m, "canvas", "wn-paint");
    paints.push((finish, scale) => drawMullion(canvas, MULLION + 2, ih + 2, finish, scale));
  }
  ring(win, paints, "frame", 0, 0, W, H, even(FRAME));

  /* sashes sit above the mullions and the frame, so an open one is drawn over them */
  win.appendChild(persp);

  const jambs: Rect[] = sashes.map((s) => ({ x0: s.x, x1: s.x + s.w, y0: FRAME, y1: FRAME + ih }));
  const solid: SolidSpec | undefined = sashes.length
    ? {
        host: persp,
        w: W,
        h: H,
        jambs,
        flat: sashes.map((s) => s.el),
        leaves: sashes.map((s) => ({
          w: s.w,
          h: ih,
          y: FRAME,
          s: even(SASH),
          seal: SEAL,
          hinge: s.panel.hinge!,
          handle: { x: s.panel.hinge === "left" ? s.w - SASH / 2 : SASH / 2, y: ih / 2 + 40 },
        })),
        /* a sash swinging outwards turns on its outer corner: the hinged edge moves in a little, so it stays inside the frame */
        pose: (open) => {
          const a = rad(open * SWING);
          const clear = 70 * Math.sin(a);
          return sashes.map((s) =>
            s.panel.hinge === "left" ? { x: s.x + clear, z: 0, turn: a } : { x: s.x + s.w - clear, z: 0, turn: -a }
          );
        },
      }
    : undefined;

  return {
    group,
    paints,
    painted: "",
    solid,
    /* flat while closed; this stand-in transform is only seen if the solid drawing can't start */
    update: (open) =>
      sashes.forEach((s) => (s.el.style.transform = open ? `rotateY(${(s.panel.hinge === "left" ? 1 : -1) * open * SWING}deg)` : "")),
  };
}

export function mountDesigner(root: HTMLElement) {
  const wall = root.querySelector<HTMLElement>("[data-wn]")!;
  const view = wall.querySelector<HTMLElement>("[data-wn-view]")!;
  const layer = wall.querySelector<HTMLElement>("[data-wn-windows]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- finishes ---------- */
  const finishButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-cw-finish]"));
  const finishName = root.querySelector<HTMLElement>("[data-cw-finish-name]")!;
  const finishes: Finish[] = finishButtons.map((b) => ({ name: b.dataset.name!, colour: b.dataset.colour! }));
  let finish = finishes[0];

  /** fetch a laminate swatch the first time it is wanted */
  function load(i: number) {
    const src = finishButtons[i].dataset.swatch;
    const f = finishes[i];
    if (!src || f.swatch) return Promise.resolve();
    const img = new Image();
    img.src = src;
    return img.decode().then(
      () => void (f.swatch = img),
      () => void 0
    );
  }

  /* ---------- sashes drawn as solid bodies while open ---------- */
  let leaves: OpenLeaves | null = null;
  let loading: Promise<void> | null = null;
  const loadLeaves = () =>
    (loading ??= import("./open-leaves")
      .then((m) => {
        leaves = m.createOpenLeaves();
        leaves.setFinish(finish);
      })
      .catch((e) => console.warn("Solid window drawing unavailable, using the flat one:", e)));

  /* ---------- drawing ---------- */
  const built = new Map<string, Built>();
  let current = designs[0];
  let openTarget = 0;
  let openCur = 0;
  let raf = 0;
  let last = 0;

  /** canvas pixels to the millimetre: a little finer than the screen, so the fine lines stay even */
  const fineness = () => Math.min(1.3, Math.max(0.35, (wall.clientWidth / WALL_W) * Math.min(devicePixelRatio, 2) * 1.25));

  function varnish() {
    const b = built.get(current.key);
    if (!b) return;
    const scale = fineness();
    const key = `${finish.name}${finish.swatch ? "+" : ""}@${scale.toFixed(1)}`;
    if (b.painted === key) return;
    b.painted = key;
    for (const paint of b.paints) paint(finish, scale);
  }

  function paint() {
    const b = built.get(current.key);
    if (!b) return;
    b.update(openCur);
    if (!b.solid || !leaves) return;
    if (openCur > 0) leaves.draw(b.solid, openCur);
    else leaves.release(b.solid);
  }

  function show(design: Design) {
    let b = built.get(design.key);
    if (!b) {
      b = build(layer, design);
      built.set(design.key, b);
    }
    built.forEach((x) => {
      x.group.hidden = x !== b;
      if (x !== b && x.solid) leaves?.release(x.solid);
    });
    current = design;
    varnish();
    paint();
  }

  /* the view fills the opening, stopping a little inside the wall's return */
  const k = REVEAL * 0.4;
  Object.assign(view.style, {
    left: mm(CX - WINDOW.w / 2 - k),
    top: mm(CY - WINDOW.h / 2 - k),
    width: mm(WINDOW.w + 2 * k),
    height: mm(WINDOW.h + 2 * k),
  });

  /* ---------- opening ---------- */
  function step(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    openCur += (openTarget - openCur) * (1 - Math.exp(-dt * 4.5));
    if (reduced || Math.abs(openTarget - openCur) < 0.001) openCur = openTarget;
    paint();
    raf = openCur === openTarget ? 0 : requestAnimationFrame(step);
  }
  function animate() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(step);
  }

  const openBtn = root.querySelector<HTMLButtonElement>("[data-cw-open]")!;
  const openLabel = openBtn.querySelector<HTMLElement>("[data-cw-open-label]")!;
  function setOpen(v: number) {
    openTarget = v;
    openLabel.textContent = v ? "Close" : "Open";
    openBtn.setAttribute("aria-pressed", String(!!v));
  }
  for (const type of ["pointerenter", "focus", "touchstart"]) openBtn.addEventListener(type, () => void loadLeaves(), { once: true, passive: true });
  openBtn.addEventListener("click", async () => {
    setOpen(openTarget ? 0 : 1);
    await loadLeaves(); // start moving only once the sashes can be drawn properly
    animate();
  });

  /* ---------- design ---------- */
  const press = (all: HTMLElement[], on: HTMLElement) => all.forEach((x) => x.setAttribute("aria-pressed", String(x === on)));
  const designButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-cw-design]"));
  const seg = root.querySelector<HTMLElement>("[data-cw-seg]")!;
  const sub = root.querySelector<HTMLElement>("[data-cw-sub]")!;
  function placeThumb() {
    const on = designButtons.find((b) => b.getAttribute("aria-pressed") === "true");
    if (!on || !on.offsetWidth) return;
    seg.style.setProperty("--x", `${on.offsetLeft}px`);
    seg.style.setProperty("--w", `${on.offsetWidth}px`);
    seg.classList.add("is-live");
  }
  designButtons.forEach((b) =>
    b.addEventListener("click", () => {
      const design = designs.find((d) => d.key === b.dataset.cwDesign)!;
      press(designButtons, b);
      sub.textContent = design.summary;
      seg.classList.add("is-moving");
      placeThumb();
      openBtn.disabled = !design.panels.some((p) => p.hinge);
      // the new window starts closed
      setOpen(0);
      openCur = 0;
      show(design);
    })
  );
  // a resize moves the buttons: follow them at once, without the slide
  new ResizeObserver(() => {
    seg.classList.remove("is-moving");
    placeThumb();
  }).observe(seg);
  void document.fonts?.ready.then(placeThumb);

  /* ---------- finish ---------- */
  let wanted = 0;
  async function pickFinish(i: number) {
    wanted = i;
    press(finishButtons, finishButtons[i]);
    finishName.textContent = finishes[i].name;
    await load(i);
    if (wanted !== i) return;
    finish = finishes[i];
    wall.style.setProperty("--frame", finish.colour);
    leaves?.setFinish(finish);
    varnish();
    if (openCur > 0) paint();
  }
  finishButtons.forEach((b, i) => b.addEventListener("click", () => void pickFinish(i)));

  /* ---------- reset ---------- */
  root.querySelector<HTMLButtonElement>("[data-cw-reset]")!.addEventListener("click", () => {
    designButtons[0].click();
    void pickFinish(0);
  });

  // a window is repainted, and an open one redrawn, when the wall changes size
  new ResizeObserver(() => {
    varnish();
    if (openCur > 0) paint();
  }).observe(wall);

  wall.style.setProperty("--frame", finish.colour);
  show(current);

  /* the controls sit low in the room: while the room reaches the lower part of the screen, the floating buttons hide */
  new IntersectionObserver(([entry]) => document.documentElement.classList.toggle("cw-in-view", entry.isIntersecting), {
    rootMargin: "-65% 0px -5% 0px",
  }).observe(root);

  if (reduced) return;

  /* ---------- the panel rises into place the first time the section is reached ---------- */
  const bar = root.querySelector<HTMLElement>(".cw__bar")!;
  root.dataset.anim = "";
  const seen = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      root.dataset.seen = "";
      seen.disconnect();
    },
    { threshold: 0.4 }
  );
  seen.observe(root);

  /* ---------- depth: the view and the panel's highlight follow the pointer ---------- */
  const target = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  let drifting = 0;
  function drift() {
    now.x += (target.x - now.x) * 0.07;
    now.y += (target.y - now.y) * 0.07;
    root.style.setProperty("--lx", now.x.toFixed(4));
    root.style.setProperty("--ly", now.y.toFixed(4));
    drifting = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.002 ? requestAnimationFrame(drift) : 0;
  }
  const aim = (x: number, y: number) => {
    target.x = x;
    target.y = y;
    drifting ||= requestAnimationFrame(drift);
  };
  root.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = root.getBoundingClientRect();
    aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    const p = bar.getBoundingClientRect();
    bar.style.setProperty("--mx", `${e.clientX - p.left}px`);
    bar.style.setProperty("--my", `${e.clientY - p.top}px`);
  });
  root.addEventListener("pointerleave", () => aim(0, 0));
}
