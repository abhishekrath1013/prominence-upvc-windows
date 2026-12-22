import * as THREE from "three";
import { drawEdge, drawRing, HANDLE, HANDLE_TILT, type Finish, type RingPaint } from "./upvc-finish";

/* ==========================================================================
   The opening sashes of the designer's window, drawn as solid bodies.
   Ported from the Prominance aluminium site, with uPVC profiles and fittings.

   Closed, the window is flat DOM (designer.ts), which looks right head on.
   A sash that swings is not head on: it needs depth, side faces and glass that
   shows as glass. So while a window is open its sashes are drawn here, with the
   same camera as the page's CSS perspective, so nothing jumps.
   Units are millimetres: x to the right, y up, z towards the room.
   ========================================================================== */

export interface Widths {
  t: number;
  r: number;
  b: number;
  l: number;
}

export interface LeafSpec {
  w: number;
  h: number;
  /** top edge, in the host's millimetres (measured downwards) */
  y: number;
  /** profile widths */
  s: Widths;
  /** which side the sash turns about */
  hinge: "left" | "right";
  /** centre of the handle, in the sash's own millimetres, if it has one */
  handle?: { x: number; y: number };
  /** the handle's lever turns on its backplate (tilt & turn) */
  lever?: boolean;
  /** tops of the hinges on the hinged edge, in the sash's own millimetres */
  hinges?: number[];
}

export interface LeafPose {
  /** where the hinged edge is */
  x: number;
  z: number;
  /** radians, same sign as CSS rotateY */
  turn: number;
  /** radians about the bottom edge; the top comes into the room */
  tilt?: number;
  /** the lever's angle in radians, same sign as CSS rotate */
  lever?: number;
}

export interface Rect {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export interface SolidSpec {
  /** the element the drawing fills; its size in millimetres */
  host: HTMLElement;
  w: number;
  h: number;
  leaves: LeafSpec[];
  pose: (open: number) => LeafPose[];
  /** the openings in the fixed frame, whose depth shows once a sash moves out of them */
  jambs: Rect[];
  /** the flat drawing that this replaces while open */
  flat: HTMLElement[];
  /** how far the drawing reaches past the host, for a sash that comes into the room (mm) */
  pad?: number;
}

/** viewer distance, equal to the CSS perspective */
const PERSP = 3600;
/** depth of a sash profile */
const DEPTH = 70;
/** how far above the middle of the handle its lever turns, as a share of the handle's height */
export const LEVER_RISE = 0.018;
/** how far behind the sash face the glass sits */
const GLASS = 24;
const JAMB = 92;

/** the hinges: caps in the colour of the profile, with the light on one side */
const FITTING = ["#a9adb2", "#dfe1e4", "#ffffff", "#e6e8ea", "#9b9fa5"];

function canvasTexture(image: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(image);
  t.colorSpace = THREE.SRGBColorSpace;
  // mirrored: the photographed strip repeats along long edges without a seam
  t.wrapS = THREE.MirroredRepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** clear glass: one soft reflection from the top left and the edge of the sealed unit */
function glassTexture() {
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 512;
  const c = cv.getContext("2d")!;
  const g = c.createLinearGradient(0, 0, 256, 174);
  g.addColorStop(0, "rgba(255,255,255,0.26)");
  g.addColorStop(0.42, "rgba(255,255,255,0.09)");
  g.addColorStop(0.5, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(255,255,255,0.03)");
  c.fillStyle = g;
  c.fillRect(0, 0, 256, 512);
  c.strokeStyle = "rgba(204,224,240,0.45)";
  c.lineWidth = 1.5;
  c.strokeRect(5, 5, 246, 502);
  return canvasTexture(cv);
}

/* ------------------------------ geometry ------------------------------ */
type P = [number, number, number];
type UV = [number, number];

/** collects flat four-cornered faces; `shade` is a brightness as it would be picked on screen */
class Faces {
  private pos: number[] = [];
  private uv: number[] = [];
  private col: number[] = [];

  quad(points: P[], uvs: UV[], shade = 1) {
    const k = Math.pow(shade, 2.2);
    for (const i of [0, 1, 2, 0, 2, 3]) {
      this.pos.push(...points[i]);
      this.uv.push(...uvs[i]);
      this.col.push(k, k, k);
    }
  }

  mesh(material: THREE.Material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    return new THREE.Mesh(g, material);
  }
}

/** the four corners of a rectangle, clockwise from top left (y is measured downwards here) */
const corners = (r: Rect): UV[] => [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]];
const at = ([x, y]: UV, z: number): P => [x, -y, z];
const METRE = 1 / 1000;

/** the flat face of a sash: its own painting laid over it, as the closed window has it */
function planar(f: Faces, outer: Rect, inner: Rect, z: number, shade: number) {
  const o = corners(outer);
  const n = corners(inner);
  const map = (p: UV): UV => [(p[0] - outer.x0) / (outer.x1 - outer.x0), 1 - (p[1] - outer.y0) / (outer.y1 - outer.y0)];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const quad = [o[i], o[j], n[j], n[i]];
    f.quad(quad.map((p) => at(p, z)), quad.map(map), shade);
  }
}

/** the four faces running from a rectangle at depth z0 back to depth z1 */
function walls(f: Faces, r: Rect, z0: number, z1: number, shades: number[]) {
  const c = corners(r);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const along = i % 2 ? 1 : 0;
    const u0 = c[i][along] * METRE;
    const u1 = c[j][along] * METRE;
    f.quad([at(c[i], z0), at(c[j], z0), at(c[j], z1), at(c[i], z1)], [[u0, 1], [u1, 1], [u1, 0], [u0, 0]], shades[i]);
  }
}

/** shades a rounded fitting from its surface direction, like the flat handle's gradient */
function shaded(geometry: THREE.BufferGeometry) {
  const n = geometry.getAttribute("normal");
  const ramp = FITTING.map((c) => new THREE.Color(c));
  const colours: number[] = [];
  const mixed = new THREE.Color();
  for (let i = 0; i < n.count; i++) {
    const t = THREE.MathUtils.clamp((n.getX(i) + 1) / 2 + n.getY(i) * 0.12, 0, 0.999) * (ramp.length - 1);
    const k = Math.floor(t);
    mixed.copy(ramp[k]).lerp(ramp[k + 1], t - k);
    colours.push(mixed.r, mixed.g, mixed.b);
  }
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colours, 3));
  return geometry;
}

/* ------------------------------ the drawing ------------------------------ */
interface Body {
  /** stands on the bottom of the hinged edge; the sash turns and tilts about it */
  pivot: THREE.Group;
  lever?: THREE.Mesh;
  /** darkened as the sash turns away from the room's light */
  skins: THREE.MeshBasicMaterial[];
  glass: THREE.MeshBasicMaterial;
}
interface Model {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  bodies: Body[];
  /** materials that belong to this window alone */
  materials: THREE.MeshBasicMaterial[];
}

export interface OpenLeaves {
  setFinish(finish: Finish): void;
  /** swap the handle photographs, for those coated to match a finish */
  setFittings(handleSrc: string, plateSrc: string, leverSrc: string): void;
  /** draw the window this far open (0 – 1) into its host, taking over from the flat drawing */
  draw(spec: SolidSpec, open: number): void;
  /** put the flat drawing back */
  release(spec: SolidSpec): void;
  /** forget a window that has been rebuilt */
  dispose(spec: SolidSpec): void;
}

export function createOpenLeaves(handleSrc: string, plateSrc: string, leverSrc: string): OpenLeaves {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const surface = renderer.domElement;
  surface.className = "wn-solid";

  let finish: Finish = { name: "White", colour: "#f4f4f2" };
  const edgeCanvas = document.createElement("canvas");
  drawEdge(edgeCanvas, finish);
  const edgeMap = canvasTexture(edgeCanvas);
  const glassMap = glassTexture();
  /** each sash face has a painting of its own, redone when the finish changes */
  const paintings = new Map<THREE.MeshBasicMaterial, RingPaint>();
  function repaint(m: THREE.MeshBasicMaterial, shape: RingPaint) {
    const cv = document.createElement("canvas");
    drawRing(cv, shape, finish, 1);
    m.map?.dispose();
    m.map = canvasTexture(cv);
    m.map.wrapS = THREE.ClampToEdgeWrapping;
  }

  const basic = (opts: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, ...opts });
  const fittingMaterial = basic({ vertexColors: true });
  /* the handle is the same photograph the closed window shows */
  let redraw = () => {};
  const fittingPhoto = (src: string) => {
    const map = new THREE.TextureLoader().load(src, () => redraw());
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    return basic({ map, transparent: true, alphaTest: 0.05 });
  };
  const photos = new Map<string, THREE.MeshBasicMaterial>();
  const photo = (src: string) => photos.get(src) ?? photos.set(src, fittingPhoto(src)).get(src)!;
  const src = { handle: handleSrc, plate: plateSrc, lever: leverSrc };
  /** every handle part on every sash, with the photograph it wears */
  const worn: { mesh: THREE.Mesh; part: keyof typeof src }[] = [];
  const wear = (geometry: THREE.BufferGeometry, part: keyof typeof src) => {
    const mesh = new THREE.Mesh(geometry, photo(src[part]));
    worn.push({ mesh, part });
    return mesh;
  };

  function leaf(spec: LeafSpec): Body {
    const group = new THREE.Group();
    const x0 = spec.hinge === "left" ? 0 : -spec.w;
    const outer: Rect = { x0, x1: x0 + spec.w, y0: 0, y1: spec.h };
    const { s } = spec;
    const inner: Rect = { x0: outer.x0 + s.l, x1: outer.x1 - s.r, y0: s.t, y1: spec.h - s.b };

    const face = basic({ vertexColors: true });
    const shape: RingPaint = { w: spec.w, h: spec.h, s, part: "sash" };
    paintings.set(face, shape);
    repaint(face, shape);
    const front = new Faces();
    planar(front, outer, inner, 0, 1);
    planar(front, outer, inner, -DEPTH, 0.86);
    group.add(front.mesh(face));

    // edges: top, right, bottom, left
    const side = basic({ map: edgeMap, vertexColors: true });
    const edges = new Faces();
    walls(edges, outer, 0, -DEPTH, [1.05, 0.8, 0.72, 0.9]);
    walls(edges, inner, 0, -GLASS, [0.72, 0.85, 1.02, 0.85]);
    group.add(edges.mesh(side));

    const pane = new Faces();
    pane.quad(corners(inner).map((p) => at(p, -GLASS)), [[0, 1], [1, 1], [1, 0], [0, 0]]);
    const glass = basic({ map: glassMap, transparent: true, depthWrite: false });
    const mesh = pane.mesh(glass);
    mesh.renderOrder = 1;
    group.add(mesh);

    const fitting = (g: THREE.BufferGeometry, x: number, y: number, z: number) => {
      const m = new THREE.Mesh(shaded(g), fittingMaterial);
      m.position.set(x0 + x, -y, z);
      group.add(m);
    };
    let lever: THREE.Mesh | undefined;
    if (spec.handle) {
      const { x, y } = spec.handle;
      const size = spec.lever ? HANDLE_TILT : HANDLE;
      const grip = wear(new THREE.PlaneGeometry(size.w, size.h), spec.lever ? "plate" : "handle");
      grip.position.set(x0 + x, -y, 12);
      grip.renderOrder = 2;
      group.add(grip);
      if (spec.lever) {
        // the lever turns about its own boss, a little above the middle of the plate
        const rise = size.h * LEVER_RISE;
        const plane = new THREE.PlaneGeometry(size.w, size.h);
        plane.translate(0, -rise, 0);
        lever = wear(plane, "lever");
        lever.position.set(x0 + x, -y + rise, 20);
        lever.renderOrder = 3;
        group.add(lever);
      }
    }
    for (const top of spec.hinges ?? []) {
      fitting(new THREE.CylinderGeometry(9, 9, 90, 24), spec.hinge === "left" ? 3 : spec.w - 3, top + 45, 5);
    }

    const pivot = new THREE.Group();
    group.position.y = spec.h;
    pivot.add(group);
    return { pivot, lever, skins: [face, side], glass };
  }

  const models = new Map<SolidSpec, Model>();
  function build(spec: SolidSpec) {
    let model = models.get(spec);
    if (model) return model;
    const scene = new THREE.Scene();
    const pad = spec.pad ?? 0;
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan((spec.h / 2 + pad) / PERSP));
    const camera = new THREE.PerspectiveCamera(fov, (spec.w + 2 * pad) / (spec.h + 2 * pad), 200, 12000);
    camera.position.set(spec.w / 2, -spec.h / 2, PERSP);

    const materials: THREE.MeshBasicMaterial[] = [];
    const jambMaterial = basic({ map: edgeMap, vertexColors: true });
    materials.push(jambMaterial);
    const depth = new Faces();
    // the top faces down and is in shade; the bottom one catches the sky
    for (const r of spec.jambs) walls(depth, { x0: r.x0 - 1, x1: r.x1 + 1, y0: r.y0 - 1, y1: r.y1 + 1 }, 0, -JAMB, [0.66, 0.8, 1.04, 0.8]);
    scene.add(depth.mesh(jambMaterial));

    const bodies = spec.leaves.map((l) => {
      const body = leaf(l);
      scene.add(body.pivot);
      materials.push(...body.skins, body.glass);
      return body;
    });
    model = { scene, camera, bodies, materials };
    models.set(spec, model);
    return model;
  }

  const release = (spec: SolidSpec) => {
    redraw = () => {};
    for (const el of spec.flat) el.style.visibility = "";
    if (surface.parentElement === spec.host) surface.remove();
  };

  return {
    release,
    dispose(spec) {
      release(spec);
      const model = models.get(spec);
      if (!model) return;
      model.scene.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose());
      for (const m of model.materials) {
        if (paintings.delete(m)) m.map?.dispose();
        m.dispose();
      }
      models.delete(spec);
    },
    setFittings(handle, plate, lever) {
      Object.assign(src, { handle, plate, lever });
      for (const { mesh, part } of worn) mesh.material = photo(src[part]);
    },
    setFinish(next) {
      finish = next;
      fittingMaterial.color.set(finish.colour);
      drawEdge(edgeCanvas, finish);
      edgeMap.needsUpdate = true;
      for (const [m, shape] of paintings) repaint(m, shape);
    },
    draw(spec, open) {
      const model = build(spec);
      const pad = spec.pad ?? 0;
      const perMm = Math.max(1, spec.host.offsetWidth) / spec.w;
      const w = Math.max(1, Math.round((spec.w + 2 * pad) * perMm));
      const h = Math.max(1, Math.round((spec.h + 2 * pad) * perMm));
      if (surface.parentElement !== spec.host) spec.host.appendChild(surface);
      const across = (n: number, of: number) => `${(100 * n) / of}%`;
      Object.assign(surface.style, {
        left: across(-pad, spec.w),
        top: across(-pad, spec.h),
        width: across(spec.w + 2 * pad, spec.w),
        height: across(spec.h + 2 * pad, spec.h),
      });
      // a fitting's photograph may arrive after the sash has stopped moving
      redraw = () => renderer.render(model.scene, model.camera);
      // drawn a little finer than the screen, so thin slanted edges stay clean
      const ratio = Math.min(Math.max(devicePixelRatio * 1.25, 1.5), 2.5);
      if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
      const size = renderer.getSize(new THREE.Vector2());
      if (size.x !== w || size.y !== h) renderer.setSize(w, h, false);

      const poses = spec.pose(open);
      model.bodies.forEach((body, i) => {
        const p = poses[i];
        body.pivot.position.set(p.x, -(spec.leaves[i].y + spec.leaves[i].h), p.z);
        body.pivot.rotation.set(p.tilt ?? 0, p.turn, 0);
        if (body.lever) body.lever.rotation.z = -(p.lever ?? 0);
        const away = Math.abs(Math.sin(p.turn || (p.tilt ?? 0)));
        const light = Math.pow(1 - 0.14 * away, 2.2);
        for (const m of body.skins) m.color.setScalar(light);
        // glass seen at an angle reflects more
        body.glass.opacity = 0.4 + 0.6 * away;
      });
      renderer.render(model.scene, model.camera);
      for (const el of spec.flat) el.style.visibility = "hidden";
    },
  };
}
