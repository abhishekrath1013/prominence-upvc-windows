/* ==========================================================================
   The window designer: a uPVC window in a furnished room, seen straight on.
   Ported from the Prominance aluminium site's "window in a wall" and rebuilt for
   uPVC, with welded profiles and the brand's uPVC finishes.

   – the profiles and glass are layered DOM, drawn to proportion in millimetres;
     styling lives in window-scene.css
   – profiles are painted on canvases from photographs of each finish (upvc-finish.ts)
   – while a casement or slide-and-fold window is open, its sashes are drawn as
     solid bodies (open-leaves.ts), fetched only when the visitor first shows
     interest in opening
   ========================================================================== */

import type { OpenLeaves, SolidSpec, LeafSpec, Widths } from "./open-leaves";
import { drawRing, HANDLE, type Finish, type Part, type RingPaint } from "./upvc-finish";
import { WINDOW, FRAME, START_TYPE, type TypeKey, types } from "../../data/windowTypes";

/** viewer distance used for the perspective of opening sashes */
const PERSP = 3600;
/** how far a casement sash swings open, and a folding leaf turns (degrees) */
const SWING = 58;
const FOLD = 74;
/** depth of a sash profile (mm) */
const DEPTH = 70;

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

/** the profile faces that go with a visible frame width */
const faces = (v: number) => ({ frame: v * 0.6, sash: v * 0.68, bead: v * 0.31 });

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

/** a mitred ring of profile; its gasket is part of the photograph */
function ring(parent: Element, paints: Paint[], kind: Part, x: number, y: number, w: number, h: number, s: Widths) {
  const g = box(parent, "wn-ring", x, y, w, h);
  /* a solid backing, so nothing can show through a hairline at the corners */
  const back = (bx: number, by: number, bw: number, bh: number) => void box(g, "wn-back", bx, by, bw, bh);
  back(0, 0, w, s.t);
  back(0, h - s.b, w, s.b);
  back(0, 0, s.l, h);
  back(w - s.r, 0, s.r, h);
  const canvas = el(g, "canvas", "wn-paint");
  const shape: RingPaint = { w, h, s, part: kind };
  paints.push((finish, scale) => drawRing(canvas, shape, finish, scale));
}

/** a handle centred at (x, y) */
function handle(parent: Element, src: string, x: number, y: number) {
  const img = el(parent, "img", "wn-handle");
  img.src = src;
  img.alt = "";
  Object.assign(img.style, { left: mm(x - HANDLE.w / 2), top: mm(y - HANDLE.h / 2), width: mm(HANDLE.w), height: mm(HANDLE.h) });
}

/** an opening sash: glass, gasket and the uPVC profile around them */
function sash(parent: Element, paints: Paint[], x: number, y: number, w: number, h: number, s: number) {
  const g = box(parent, "wn-sash", x, y, w, h);
  const gw = w - 2 * s;
  const gh = h - 2 * s;
  box(g, "wn-glass", s - 2, s - 2, gw + 4, gh + 4);
  ring(g, paints, "sash", 0, 0, w, h, even(s));
  return g;
}

/** a container whose sashes share one vanishing point at the middle of the window */
function perspective(parent: Element) {
  const p = box(parent, "wn-persp", 0, 0, WINDOW.w, WINDOW.h);
  p.style.perspective = mm(PERSP);
  p.style.perspectiveOrigin = "50% 50%";
  return p;
}

function build(layer: Element, type: TypeKey, v: number, grips: string): Built {
  const group = el(layer, "div", "wn-model");
  const paints: Paint[] = [];
  const { w: W, h: H } = WINDOW;
  const f = faces(v);
  const iw = W - 2 * f.frame;
  const ih = H - 2 * f.frame;
  const grip = ih / 2 + 40;
  const outer = () => ring(group, paints, "frame", 0, 0, W, H, even(f.frame));
  const base = { group, paints, painted: "" };

  if (type === "fixed") {
    box(group, "wn-glass", f.frame, f.frame, iw, ih);
    ring(group, paints, "bead", f.frame, f.frame, iw, ih, even(f.bead));
    outer();
    return { ...base, update: () => void 0 };
  }

  if (type === "sliding") {
    outer();
    /* where the two sashes cross, their stiles sit one behind the other */
    const sw = (iw + f.sash) / 2;
    sash(group, paints, f.frame, f.frame, sw, ih, f.sash);
    const front = sash(group, paints, f.frame + iw - sw, f.frame, sw, ih, f.sash);
    front.classList.add("wn-sash--front");
    handle(front, grips, f.sash / 2, grip);
    return { ...base, update: (open) => (front.style.transform = `translateX(${mm(-open * (iw - sw - 50))})`) };
  }

  outer();
  const persp = perspective(group);
  const folding = type === "fold";
  const n = folding ? 3 : 2;
  const w = iw / n;
  const leaves: LeafSpec[] = [];
  const flat: HTMLElement[] = [];
  for (let i = 0; i < n; i++) {
    const hinge = folding || i === 0 ? "left" : "right";
    const s = sash(persp, paints, f.frame + i * w, f.frame, w, ih, f.sash);
    s.style.transformOrigin = hinge === "left" ? "0 50%" : "100% 50%";
    /* a casement pair has a handle on each meeting stile; a folding set has one, on its leading leaf */
    const at = !folding || i === n - 1 ? { x: folding || hinge === "left" ? w - f.sash / 2 : f.sash / 2, y: grip } : undefined;
    if (at) handle(s, grips, at.x, at.y);
    if (!folding) for (const top of [180, ih - 270]) box(s, "wn-hinge", hinge === "left" ? -6 : w - 12, top, 18, 90);
    flat.push(s);
    leaves.push({ w, h: ih, y: f.frame, s: even(f.sash), hinge, handle: at, hinges: !folding });
  }

  const solid: SolidSpec = {
    host: persp,
    w: W,
    h: H,
    jambs: [{ x0: f.frame, x1: f.frame + iw, y0: f.frame, y1: f.frame + ih }],
    flat,
    leaves,
    pose: folding
      ? (open) => {
          const a = rad(open * FOLD);
          // the leaves have thickness: leave room for it, so the folded stack sits side by side
          let x = f.frame + DEPTH * Math.sin(a);
          return leaves.map((_, i) => {
            if (i) x += w * Math.cos(a) + (i % 2 ? 8 : 2 * DEPTH + 6) * Math.sin(a);
            return { x, z: i % 2 ? -w * Math.sin(a) : 0, turn: i % 2 ? -a : a };
          });
        }
      : /* a sash swinging outwards turns on its outer corner: the hinged edge moves in a little, so it stays inside the frame */
        (open) => {
          const a = rad(open * SWING);
          const clear = DEPTH * Math.sin(a);
          return [
            { x: f.frame + clear, z: 0, turn: a },
            { x: f.frame + 2 * w - clear, z: 0, turn: -a },
          ];
        },
  };

  return {
    ...base,
    solid,
    /* flat while closed; this stand-in transform is only seen if the solid drawing can't start */
    update: (open) => flat.forEach((s, i) => (s.style.transform = open ? `rotateY(${(leaves[i].hinge === "left" ? 1 : -1) * open * SWING}deg)` : "")),
  };
}

export function mountDesigner(root: HTMLElement) {
  const wall = root.querySelector<HTMLElement>("[data-wn]")!;
  const layer = wall.querySelector<HTMLElement>("[data-wn-windows]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slider = root.querySelector<HTMLInputElement>("[data-cw-frame]")!;
  const grips = root.dataset.cwHandle!;

  /* ---------- finishes ---------- */
  const finishButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-cw-finish]"));
  const finishes: Finish[] = finishButtons.map((b) => ({ name: b.dataset.name!, colour: b.dataset.colour! }));
  const startFinish = Math.max(0, finishButtons.findIndex((b) => b.getAttribute("aria-pressed") === "true"));
  let finish = finishes[startFinish];

  /** fetch a finish's photograph the first time it is wanted */
  function load(i: number) {
    const f = finishes[i];
    if (f.photo) return Promise.resolve();
    const img = new Image();
    img.src = finishButtons[i].dataset.photo!;
    return img.decode().then(
      () => void (f.photo = img),
      () => void 0
    );
  }

  /* ---------- sashes drawn as solid bodies while open ---------- */
  let leaves: OpenLeaves | null = null;
  let loading: Promise<void> | null = null;
  const loadLeaves = () =>
    (loading ??= import("./open-leaves")
      .then((m) => {
        leaves = m.createOpenLeaves(grips);
        leaves.setFinish(finish);
      })
      .catch((e) => console.warn("Solid window drawing unavailable, using the flat one:", e)));

  /* ---------- drawing ---------- */
  const built = new Map<TypeKey, Built>();
  let current: TypeKey = START_TYPE;
  let width = Number(slider.value);
  let openTarget = 0;
  let openCur = 0;
  let raf = 0;
  let last = 0;

  /** canvas pixels to the millimetre: a little finer than the screen, so the fine lines stay even */
  const fineness = () => Math.min(1.3, Math.max(0.35, (wall.clientWidth / WINDOW.w) * Math.min(devicePixelRatio, 2) * 1.25));

  function varnish() {
    const b = built.get(current);
    if (!b) return;
    const scale = fineness();
    const key = `${finish.name}${finish.photo ? "+" : ""}@${scale.toFixed(1)}`;
    if (b.painted === key) return;
    b.painted = key;
    for (const paint of b.paints) paint(finish, scale);
  }

  function paint() {
    const b = built.get(current);
    if (!b) return;
    b.update(openCur);
    if (!b.solid || !leaves) return;
    if (openCur > 0) leaves.draw(b.solid, openCur);
    else leaves.release(b.solid);
  }

  function show(type: TypeKey) {
    let b = built.get(type);
    if (!b) {
      b = build(layer, type, width, grips);
      built.set(type, b);
    }
    built.forEach((x) => {
      x.group.hidden = x !== b;
      if (x !== b && x.solid) leaves?.release(x.solid);
    });
    current = type;
    varnish();
    paint();
  }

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

  /* ---------- type ---------- */
  const press = (all: HTMLElement[], on: HTMLElement) => all.forEach((x) => x.setAttribute("aria-pressed", String(x === on)));
  const typeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-cw-type]"));
  const seg = root.querySelector<HTMLElement>("[data-cw-seg]")!;
  const system = root.querySelector<HTMLElement>("[data-cw-system]")!;
  function placeThumb() {
    const on = typeButtons.find((b) => b.getAttribute("aria-pressed") === "true");
    if (!on || !on.offsetWidth) return;
    seg.style.setProperty("--x", `${on.offsetLeft}px`);
    seg.style.setProperty("--w", `${on.offsetWidth}px`);
    seg.classList.add("is-live");
  }
  typeButtons.forEach((b) =>
    b.addEventListener("click", () => {
      const type = types.find((t) => t.key === b.dataset.cwType)!;
      press(typeButtons, b);
      system.textContent = type.system;
      seg.classList.add("is-moving");
      placeThumb();
      openBtn.disabled = type.key === "fixed";
      // the new window starts closed
      setOpen(0);
      openCur = 0;
      show(type.key);
    })
  );
  // a resize moves the buttons: follow them at once, without the slide
  new ResizeObserver(() => {
    seg.classList.remove("is-moving");
    placeThumb();
  }).observe(seg);
  void document.fonts?.ready.then(placeThumb);

  /* ---------- finish ---------- */
  let wanted = startFinish;
  async function pickFinish(i: number) {
    wanted = i;
    press(finishButtons, finishButtons[i]);
    await load(i);
    if (wanted !== i) return;
    finish = finishes[i];
    wall.style.setProperty("--frame", finish.colour);
    leaves?.setFinish(finish);
    varnish();
    if (openCur > 0) paint();
  }
  finishButtons.forEach((b, i) => b.addEventListener("click", () => void pickFinish(i)));

  /* ---------- frame width ---------- */
  const figure = root.querySelector<HTMLElement>("[data-cw-width]")!;
  function report() {
    figure.textContent = `${slider.value} mm`;
    slider.setAttribute("aria-valuetext", `${slider.value} millimetres`);
    slider.style.setProperty("--fill", `${((Number(slider.value) - FRAME.min) / (FRAME.max - FRAME.min)) * 100}%`);
  }
  let queued = 0;
  slider.addEventListener("input", () => {
    report();
    // dragging fires faster than the screen redraws: rebuild once per frame
    queued ||= requestAnimationFrame(() => {
      queued = 0;
      if (Number(slider.value) === width) return;
      width = Number(slider.value);
      built.forEach((b) => {
        if (b.solid) leaves?.dispose(b.solid);
        b.group.remove();
      });
      built.clear();
      show(current);
    });
  });

  /* ---------- reset ---------- */
  root.querySelector<HTMLButtonElement>("[data-cw-reset]")!.addEventListener("click", () => {
    typeButtons.find((b) => b.dataset.cwType === START_TYPE)!.click();
    void pickFinish(startFinish);
    slider.value = String(FRAME.start);
    slider.dispatchEvent(new Event("input"));
  });

  // a window is repainted, and an open one redrawn, when it changes size
  new ResizeObserver(() => {
    varnish();
    if (openCur > 0) paint();
  }).observe(wall);

  wall.style.setProperty("--frame", finish.colour);
  report();
  show(current);
  void pickFinish(startFinish); // repaints once the photograph is in

  /* while the room reaches the lower part of the screen, the page's floating buttons hide so they cover no control */
  new IntersectionObserver(([entry]) => document.documentElement.classList.toggle("cw-in-view", entry.isIntersecting), {
    rootMargin: "-65% 0px -5% 0px",
  }).observe(root);
}
