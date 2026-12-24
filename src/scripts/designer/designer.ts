/* ==========================================================================
   The window designer: a uPVC window in a furnished room, seen straight on.
   Ported from the Prominance aluminium site's "window in a wall" and rebuilt for
   uPVC, with welded profiles and the brand's uPVC finishes.

   – the profiles and glass are layered DOM, drawn to proportion in millimetres;
     styling lives in window-scene.css
   – profiles are painted on canvases from photographs of each finish (upvc-finish.ts)
   – while a casement, tilt-and-turn or slide-and-fold unit is open, its sashes
     are drawn as solid bodies (open-leaves.ts), fetched only when the visitor
     first shows interest in opening
   – the same designer draws a window or, in a taller opening, a door
   ========================================================================== */

import type { OpenLeaves, SolidSpec, LeafSpec, Widths } from "./open-leaves";
import { drawRing, HANDLE, HANDLE_TILT, PULL, type Finish, type Part, type RingPaint } from "./upvc-finish";
import { layouts, placeUnit, PROFILE_WIDTH, type Layout, type SceneKey, type TypeKey } from "../../data/windowTypes";

/** viewer distance used for the perspective of opening sashes */
const PERSP = 3600;
/** how far a casement sash swings open, and a folding leaf turns (degrees) */
const SWING = 58;
const FOLD = 74;
/** how far a tilt-and-turn sash leans in from its bottom edge, and swings into the room (degrees) */
const TILT = 13;
const TURN_IN = 32;
/** depth of a sash profile (mm) */
const DEPTH = 70;

const rad = (deg: number) => (deg * Math.PI) / 180;
const mm = (n: number) => `calc(var(--mm) * ${+n.toFixed(2)})`;
const even = (n: number): Widths => ({ t: n, r: n, b: n, l: n });

type Paint = (finish: Finish, scale: number) => void;

type Mode = "tilt" | "turn";

interface Built {
  group: HTMLElement;
  paints: Paint[];
  painted: string;
  solid?: SolidSpec;
  /** a tilt-and-turn sash opens two ways: chosen before it moves */
  setMode?: (mode: Mode) => void;
  update: (open: number) => void;
}

/** the photographs of the fittings */
interface Fittings {
  handle: string;
  plate: string;
  lever: string;
  pull: string;
}

/** the profile faces that go with a visible frame width; a door's sash is a heavier section */
const faces = (v: number, door: boolean) => ({ frame: v * 0.6, sash: v * (door ? 1 : 0.68), bead: v * 0.31 });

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

/** A handle photograph (white) recoated in a frame's colour, keeping its own light and shade. A white frame gets it in the white of the profile, so the fitting reads as part of the frame and not a cream add-on. */
async function coat(src: string, colour: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
  const img = new Image();
  img.src = src;
  try {
    await img.decode();
  } catch {
    return src;
  }
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const c = canvas.getContext("2d", { willReadFrequently: true })!;
  c.drawImage(img, 0, 0);
  const pixels = c.getImageData(0, 0, canvas.width, canvas.height);
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) {
    const light = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    const shade = light / 228; // the frame's own colour, with the handle's own light and shade (the photographs are white, about 228 on the flat)
    const gleam = Math.max(0, light - 232) * 0.9;
    d[i] = r * shade + gleam;
    d[i + 1] = g * shade + gleam;
    d[i + 2] = b * shade + gleam;
  }
  c.putImageData(pixels, 0, 0);
  return canvas.toDataURL("image/png");
}

/** a handle (or one of its parts) centred at (x, y) */
function handle(parent: Element, art: Fittings, part: keyof Fittings, x: number, y: number, cls = "wn-handle") {
  const img = el(parent, "img", cls);
  img.dataset.fitting = part; // so that a change of finish can swap it
  img.src = art[part];
  img.alt = "";
  const size = part === "handle" ? HANDLE : HANDLE_TILT;
  Object.assign(img.style, { left: mm(x - size.w / 2), top: mm(y - size.h / 2), width: mm(size.w), height: mm(size.h) });
  return img;
}

/** a sliding sash's flush pull: a slim plate set into the stile with a recessed finger grip, as on a real sliding window (not a casement lever) */
function pull(parent: Element, art: Fittings, x: number, y: number) {
  const img = el(parent, "img", "wn-handle wn-pull");
  img.dataset.fitting = "pull"; // so that a change of finish can swap it
  img.src = art.pull;
  img.alt = "";
  Object.assign(img.style, { left: mm(x - PULL.w / 2), top: mm(y - PULL.h / 2), width: mm(PULL.w), height: mm(PULL.h) });
  return img;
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
function perspective(parent: Element, w: number, h: number) {
  const p = box(parent, "wn-persp", 0, 0, w, h);
  p.style.perspective = mm(PERSP);
  p.style.perspectiveOrigin = "50% 50%";
  return p;
}

function build(layer: Element, type: TypeKey, layout: Layout, art: Fittings, scene: SceneKey): Built {
  const group = el(layer, "div", "wn-model");
  const paints: Paint[] = [];
  const W = layout.w;
  const { h: H } = placeUnit(scene, layout);
  const door = scene === "door";
  const f = faces(PROFILE_WIDTH, door);
  const iw = W - 2 * f.frame;
  const ih = H - 2 * f.frame;
  const panels = [...layout.panels];
  const n = panels.length;
  /* the handle's height: a little below the middle of a window, about a metre off the floor on a door */
  const grip = door ? ih - 960 : ih / 2 + 40;
  /* hinge caps are left out of every drawing and 3D view, so the frames read clean; the sashes still swing on their hinged edge */
  const hingesAt: number[] = [];
  const outer = () => ring(group, paints, "frame", 0, 0, W, H, even(f.frame));
  const base = { group, paints, painted: "" };

  /** where each panel of a casement, tilt-and-turn or fixed unit sits: a bar of frame stands beside every fixed light */
  function divide() {
    const bar = f.frame;
    const barred = panels.map((p, i) => i > 0 && (p === "F" || panels[i - 1] === "F"));
    const w = (iw - bar * barred.filter(Boolean).length) / n;
    let x = f.frame;
    return panels.map((kind, i) => {
      if (barred[i]) {
        ring(group, paints, "frame", x, f.frame, bar, ih, { t: 0, b: 0, l: bar / 2, r: bar / 2 });
        x += bar;
      }
      const at = x;
      x += w;
      return { kind, x: at, w };
    });
  }
  const light = (x: number, w: number) => {
    box(group, "wn-glass", x, f.frame, w, ih);
    ring(group, paints, "bead", x, f.frame, w, ih, even(f.bead));
  };

  if (type === "fixed") {
    for (const p of divide()) light(p.x, p.w);
    outer();
    return { ...base, update: () => void 0 };
  }

  if (type === "sliding") {
    outer();
    /* up to three shutters all run to the left; four or six part in the middle, each half running to its own side.
       Where shutters cross, their stiles sit one behind the other. */
    const parted = n > 3;
    const half = n / 2;
    const sw = (iw + (parted ? n - 2 : n - 1) * f.sash) / n;
    const step = sw - f.sash;
    const run = step - 50;
    const shutters = panels.map((_, i) => {
      const x = parted && i >= half ? f.frame + iw - (n - i) * sw + (n - 1 - i) * f.sash : f.frame + i * step;
      return sash(group, paints, x, f.frame, sw, ih, f.sash);
    });
    /* how many places each shutter moves, and which way */
    const travel = panels.map((_, i) => (!parted ? -i : i < half ? -i : n - 1 - i));
    shutters.forEach((s, i) => {
      s.style.zIndex = String(1 + Math.abs(travel[i]));
      if (travel[i]) s.classList.add("wn-sash--front", ...(travel[i] > 0 ? ["wn-sash--rightward"] : []));
    });
    /* the pull sits on the outer stile of each shutter that moves, the one nearest the frame (where it is gripped and where the
       lock hooks in), not on the meeting stiles in the middle of the unit */
    if (parted) {
      pull(shutters[half - 1], art, f.sash / 2, grip);
      pull(shutters[half], art, sw - f.sash / 2, grip);
    } else pull(shutters[n - 1], art, sw - f.sash / 2, grip);
    return {
      ...base,
      update: (open) => shutters.forEach((s, i) => travel[i] && (s.style.transform = `translateX(${mm(open * travel[i] * run)})`)),
    };
  }

  if (type === "tilt") {
    outer();
    const cells = divide();
    for (const c of cells) if (c.kind === "F") light(c.x, c.w);
    const persp = perspective(group, W, H);
    /* each opening sash tilts or turns into the room, on hinges at one side */
    const sashes = cells
      .filter((c) => c.kind !== "F")
      .map((c) => {
        const right = c.kind === "T";
        const s = sash(persp, paints, c.x, f.frame, c.w, ih, f.sash);
        const at = { x: right ? f.sash / 2 : c.w - f.sash / 2, y: grip };
        handle(s, art, "plate", at.x, at.y);
        const lever = handle(s, art, "lever", at.x, at.y, "wn-handle wn-lever");
        for (const top of hingesAt) box(s, "wn-hinge", right ? c.w - 12 : -6, top, 18, 90);
        return { ...c, s, at, lever, right };
      });

    let mode: Mode = "tilt";
    /* the handle turns first, then the sash moves; closing runs the other way round */
    const handleAt = (open: number) => Math.min(1, open / 0.3) * (mode === "turn" ? -90 : -180);
    const sashAt = (open: number) => Math.max(0, (open - 0.3) / 0.7);
    const solid: SolidSpec = {
      host: persp,
      w: W,
      h: H,
      pad: 150,
      jambs: sashes.map((c) => ({ x0: c.x, x1: c.x + c.w, y0: f.frame, y1: f.frame + ih })),
      flat: sashes.map((c) => c.s),
      leaves: sashes.map((c) => ({ w: c.w, h: ih, y: f.frame, s: even(f.sash), hinge: c.right ? "right" : "left", handle: c.at, lever: true, hinges: hingesAt })),
      pose: (open) =>
        sashes.map((c) => ({
          x: c.right ? c.x + c.w : c.x,
          z: 0,
          turn: mode === "turn" ? rad(sashAt(open) * TURN_IN) * (c.right ? 1 : -1) : 0,
          tilt: mode === "tilt" ? rad(sashAt(open) * TILT) : 0,
          lever: rad(handleAt(open)),
        })),
    };
    return {
      ...base,
      solid,
      setMode: (next) => (mode = next),
      update: (open) => {
        const a = sashAt(open);
        for (const c of sashes) {
          c.lever.style.transform = open ? `rotate(${handleAt(open)}deg)` : "";
          c.s.style.transformOrigin = mode === "tilt" ? "50% 100%" : c.right ? "100% 50%" : "0 50%";
          c.s.style.transform = !a ? "" : mode === "tilt" ? `rotateX(${-a * TILT}deg)` : `rotateY(${a * TURN_IN * (c.right ? 1 : -1)}deg)`;
        }
      },
    };
  }

  outer();
  const folding = type === "fold";
  const cells = folding ? panels.map((kind, i) => ({ kind, x: f.frame + (i * iw) / n, w: iw / n })) : divide();
  for (const c of cells) if (c.kind === "F") light(c.x, c.w);
  const persp = perspective(group, W, H);
  const opening = cells.filter((c) => c.kind !== "F");
  const leaves: LeafSpec[] = [];
  const flat: HTMLElement[] = [];
  opening.forEach((c, i) => {
    const hinge = folding || c.kind === "L" ? "left" : "right";
    const s = sash(persp, paints, c.x, f.frame, c.w, ih, f.sash);
    s.style.transformOrigin = hinge === "left" ? "0 50%" : "100% 50%";
    /* a casement sash has its handle on the stile away from the hinges; a folding set has one, on its leading leaf */
    const at = !folding || i === opening.length - 1 ? { x: folding || hinge === "left" ? c.w - f.sash / 2 : f.sash / 2, y: grip } : undefined;
    if (at) handle(s, art, "handle", at.x, at.y);
    const hinges = folding ? [] : hingesAt;
    for (const top of hinges) box(s, "wn-hinge", hinge === "left" ? -6 : c.w - 12, top, 18, 90);
    flat.push(s);
    leaves.push({ w: c.w, h: ih, y: f.frame, s: even(f.sash), hinge, handle: at, hinges });
  });

  const solid: SolidSpec = {
    host: persp,
    w: W,
    h: H,
    jambs: folding
      ? [{ x0: f.frame, x1: f.frame + iw, y0: f.frame, y1: f.frame + ih }]
      : opening.map((c) => ({ x0: c.x, x1: c.x + c.w, y0: f.frame, y1: f.frame + ih })),
    flat,
    leaves,
    pose: folding
      ? (open) => {
          const a = rad(open * FOLD);
          const w = iw / n;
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
          return opening.map((c, i) =>
            leaves[i].hinge === "left" ? { x: c.x + clear, z: 0, turn: a } : { x: c.x + c.w - clear, z: 0, turn: -a }
          );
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
  /** the handles as photographed (white), and those in use: they are coated to match the finish */
  const bare: Fittings = { handle: root.dataset.cwHandle!, plate: root.dataset.cwPlate!, lever: root.dataset.cwLever!, pull: root.dataset.cwPull! };
  let art = bare;
  const coats = new Map<string, Promise<Fittings>>();
  function fittingsIn(f: Finish) {
    let set = coats.get(f.colour);
    if (!set) {
      set = Promise.all([coat(bare.handle, f.colour), coat(bare.plate, f.colour), coat(bare.lever, f.colour), coat(bare.pull, f.colour)]).then(
        ([handle, plate, lever, pull]) => ({ handle, plate, lever, pull })
      );
      coats.set(f.colour, set);
    }
    return set;
  }
  const scene = (root.dataset.cwScene ?? "window") as SceneKey;
  const startType = root.dataset.cwStart as TypeKey;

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
        leaves = m.createOpenLeaves(art.handle, art.plate, art.lever);
        leaves.setFinish(finish);
      })
      .catch((e) => console.warn("Solid window drawing unavailable, using the flat one:", e)));

  /* ---------- drawing ---------- */
  const built = new Map<string, Built>();
  let current: TypeKey = startType;
  /** the configuration chosen for each type */
  const chosen = new Map<TypeKey, number>();
  const choice = (type: TypeKey) => chosen.get(type) ?? layouts[scene][type].start;
  const layoutNow = () => layouts[scene][current].list[choice(current)];
  const key = () => `${current}:${choice(current)}`;
  let openTarget = 0;
  let openCur = 0;
  /** the way a tilt-and-turn sash is open, and the way it goes to once it has shut */
  let mode: Mode = "tilt";
  let next: Mode | null = null;
  let raf = 0;
  let last = 0;

  /** canvas pixels to the millimetre: a little finer than the screen, so the fine lines stay even */
  const fineness = () => Math.min(1.3, Math.max(0.35, (wall.clientWidth / layoutNow().w) * Math.min(devicePixelRatio, 2) * 1.25));

  function varnish() {
    const b = built.get(key());
    if (!b) return;
    const scale = fineness();
    const coat = `${finish.name}${finish.photo ? "+" : ""}@${scale.toFixed(1)}`;
    if (b.painted === coat) return;
    b.painted = coat;
    for (const paint of b.paints) paint(finish, scale);
  }

  function paint() {
    const b = built.get(key());
    if (!b) return;
    b.update(openCur);
    if (!b.solid || !leaves) return;
    if (openCur > 0) leaves.draw(b.solid, openCur);
    else leaves.release(b.solid);
  }

  /** draw the current type in its chosen configuration, and give it its place in the room */
  function show() {
    const layout = layoutNow();
    const place = placeUnit(scene, layout);
    root.style.setProperty("--unit-w", place.width.toFixed(1));
    root.style.setProperty("--unit-l", place.left.toFixed(1));
    wall.style.setProperty("--wn-w", String(layout.w));
    let b = built.get(key());
    if (!b) {
      b = build(layer, current, layout, art, scene);
      built.set(key(), b);
    }
    built.forEach((x) => {
      x.group.hidden = x !== b;
      if (x !== b && x.solid) leaves?.release(x.solid);
    });
    b.setMode?.(mode);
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
    if (openCur === openTarget && next) {
      // shut in one position: turn the handle the other way and open again
      mode = next;
      next = null;
      built.get(key())?.setMode?.(mode);
      openTarget = 1;
    }
    raf = openCur === openTarget ? 0 : requestAnimationFrame(step);
  }
  function animate() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(step);
  }

  const openBtn = root.querySelector<HTMLButtonElement>("[data-cw-open]")!;
  const openLabel = openBtn.querySelector<HTMLElement>("[data-cw-open-label]")!;
  /** the button says what pressing it will do: Open / Close, or Tilt, Turn, Close */
  function label() {
    const opening = openTarget > 0 || next !== null;
    const turns = current === "tilt";
    const tilted = opening && turns && next === null && mode === "tilt";
    openLabel.textContent = !opening ? (turns ? "Tilt" : "Open") : tilted ? "Turn" : "Close";
    openBtn.setAttribute("aria-pressed", String(opening && !tilted));
  }
  function setOpen(v: number) {
    openTarget = v;
    next = null;
    label();
  }
  for (const type of ["pointerenter", "focus", "touchstart"]) openBtn.addEventListener(type, () => void loadLeaves(), { once: true, passive: true });
  openBtn.addEventListener("click", async () => {
    const open = openTarget > 0 || next !== null;
    if (current !== "tilt") setOpen(open ? 0 : 1);
    else if (!open) {
      if (openCur === 0) {
        mode = "tilt";
        built.get(key())?.setMode?.(mode);
        setOpen(1);
      } else setOpen(mode === "tilt" ? 1 : 0); // still closing: carry on, or reopen the way it was
    } else if (mode === "tilt" && next === null) {
      openTarget = 0;
      next = "turn";
      label();
    } else setOpen(0);
    await loadLeaves(); // start moving only once the sashes can be drawn properly
    animate();
  });

  /** a newly chosen unit starts closed */
  function present() {
    openBtn.disabled = current === "fixed";
    openCur = 0;
    mode = "tilt";
    openTarget = 0;
    next = null;
    show();
    label();
  }

  /* ---------- type and configuration ---------- */
  const press = (all: HTMLElement[], on: HTMLElement) => all.forEach((x) => x.setAttribute("aria-pressed", String(x === on)));
  const typeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-cw-type]"));
  const sets = Array.from(root.querySelectorAll<HTMLElement>("[data-cw-layouts]"));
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
      current = b.dataset.cwType as TypeKey;
      press(typeButtons, b);
      system.textContent = b.dataset.system!;
      seg.classList.add("is-moving");
      placeThumb();
      for (const set of sets) set.hidden = set.dataset.cwLayouts !== current;
      present();
    })
  );
  sets.forEach((set) => {
    const type = set.dataset.cwLayouts as TypeKey;
    const buttons = Array.from(set.querySelectorAll<HTMLButtonElement>("[data-cw-layout]"));
    buttons.forEach((b, i) =>
      b.addEventListener("click", () => {
        chosen.set(type, i);
        press(buttons, b);
        present();
      })
    );
  });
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
    const [, fittings] = await Promise.all([load(i), fittingsIn(finishes[i])]);
    if (wanted !== i) return;
    finish = finishes[i];
    art = fittings;
    wall.style.setProperty("--frame", finish.colour);
    for (const img of layer.querySelectorAll<HTMLImageElement>("img[data-fitting]")) img.src = art[img.dataset.fitting as keyof Fittings];
    leaves?.setFittings(art.handle, art.plate, art.lever);
    leaves?.setFinish(finish);
    varnish();
    if (openCur > 0) paint();
  }
  finishButtons.forEach((b, i) => b.addEventListener("click", () => void pickFinish(i)));

  /* ---------- reset ---------- */
  root.querySelector<HTMLButtonElement>("[data-cw-reset]")!.addEventListener("click", () => {
    chosen.clear();
    for (const set of sets) {
      const buttons = Array.from(set.querySelectorAll<HTMLButtonElement>("[data-cw-layout]"));
      press(buttons, buttons[layouts[scene][set.dataset.cwLayouts as TypeKey].start]);
    }
    typeButtons.find((b) => b.dataset.cwType === startType)!.click();
    void pickFinish(startFinish);
  });

  // a window is repainted, and an open one redrawn, when it changes size
  new ResizeObserver(() => {
    varnish();
    if (openCur > 0) paint();
  }).observe(wall);

  wall.style.setProperty("--frame", finish.colour);
  show();
  void pickFinish(startFinish); // repaints once the photograph is in

  /* while the room reaches the lower part of the screen, the page's floating buttons hide so they cover no control */
  new IntersectionObserver(([entry]) => document.documentElement.classList.toggle("cw-in-view", entry.isIntersecting), {
    rootMargin: "-65% 0px -5% 0px",
  }).observe(root);
}
