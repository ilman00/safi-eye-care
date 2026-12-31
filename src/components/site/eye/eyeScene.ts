import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { PartId } from "./eyeParts";

/* The eye is about 1 unit in radius. In model space the Y axis is the line of sight, with the
   cornea at +Y. Most parts are a 2D outline [distance from axis, y] spun around that axis. */

export type EyeSceneApi = {
  select: (id: PartId, turnTo?: boolean) => void;
  setOpen: (open: boolean) => void;
  reset: () => void;
  dispose: () => void;
};

type Point = [number, number];
type Options = {
  container: HTMLElement;
  label: HTMLElement;
  initialPart: PartId;
  onPick: (id: PartId) => void;
};

const rad = THREE.MathUtils.degToRad;

/* The slice taken out of the eye, in degrees around the line of sight. */
const CUT_START = 55;
const CUT_SIZE = 110;

/* Direction each part is viewed from when chosen, and where its name is pinned. */
const START_VIEW = { yaw: -56, pitch: 16, zoom: 1 };
const views: Record<PartId, { yaw: number; pitch: number; zoom: number; pin: [number, number, number] }> = {
  cornea: { yaw: -34, pitch: 12, zoom: 1.1, pin: [0, 1.09, 0] },
  iris: { yaw: -26, pitch: 10, zoom: 1.15, pin: [0.3, 0.83, 0] },
  lens: { yaw: -58, pitch: 18, zoom: 1.1, pin: [0.22, 0.52, -0.08] },
  vitreous: { yaw: -74, pitch: 16, zoom: 1.05, pin: [0.25, -0.05, -0.1] },
  retina: { yaw: -62, pitch: 14, zoom: 1.1, pin: [-0.5, -0.72, 0] },
  nerve: { yaw: -118, pitch: 14, zoom: 0.9, pin: [-0.44, -1.35, -0.1] },
  muscles: { yaw: -72, pitch: 28, zoom: 1, pin: [0, 0, -1.07] },
  sclera: { yaw: 42, pitch: 12, zoom: 1.05, pin: [-0.7, 0.17, -0.7] },
};

/* Repeatable random numbers, so the eye looks the same on every visit. */
function randomFrom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function arc(radius: number, fromDeg: number, toDeg: number, centreY = 0, steps = 48): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = rad(fromDeg + ((toDeg - fromDeg) * i) / steps);
    return [Math.max(0, radius * Math.sin(a)), centreY + radius * Math.cos(a)];
  });
}

function onSphere(fromFrontDeg: number, aroundDeg: number, radius: number) {
  const t = rad(fromFrontDeg);
  const a = rad(aroundDeg);
  return new THREE.Vector3(
    radius * Math.sin(t) * Math.cos(a),
    radius * Math.cos(t),
    -radius * Math.sin(t) * Math.sin(a),
  );
}

function canvasTexture(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function irisTexture() {
  const random = randomFrom(7);
  return canvasTexture(1024, 1024, (c) => {
    const m = 512;
    const base = c.createRadialGradient(m, m, 150, m, m, 512);
    base.addColorStop(0, "#5b2f12");
    base.addColorStop(0.3, "#a8672b");
    base.addColorStop(0.75, "#7a441b");
    base.addColorStop(1, "#2a1509");
    c.fillStyle = base;
    c.fillRect(0, 0, 1024, 1024);
    const colours = ["#e0a559", "#c98a42", "#4b250f", "#38190a", "#f0c27a"];
    for (let i = 0; i < 900; i++) {
      const a = random() * Math.PI * 2;
      const from = 160 + random() * 150;
      const to = from + 60 + random() * 190;
      const bend = (random() - 0.5) * 0.09;
      c.strokeStyle = colours[Math.floor(random() * colours.length)];
      c.globalAlpha = 0.15 + random() * 0.4;
      c.lineWidth = 1 + random() * 3;
      c.beginPath();
      c.moveTo(m + Math.cos(a) * from, m + Math.sin(a) * from);
      c.lineTo(m + Math.cos(a + bend) * to, m + Math.sin(a + bend) * to);
      c.stroke();
    }
  });
}

function muscleTexture() {
  const random = randomFrom(21);
  return canvasTexture(256, 512, (c) => {
    c.fillStyle = "#b5433c";
    c.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 260; i++) {
      const x = random() * 256;
      c.strokeStyle = random() > 0.5 ? "#8c2a27" : "#d9776a";
      c.globalAlpha = 0.25 + random() * 0.35;
      c.lineWidth = 1 + random() * 2;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + (random() - 0.5) * 16, 512);
      c.stroke();
    }
    /* Pale tendon where the muscle joins the eye. */
    c.globalAlpha = 1;
    const tendon = c.createLinearGradient(0, 0, 0, 120);
    tendon.addColorStop(0, "#f1ddd2");
    tendon.addColorStop(1, "rgba(241,221,210,0)");
    c.fillStyle = tendon;
    c.fillRect(0, 0, 256, 120);
  });
}

/* A flat band that follows a path: used for the muscles. */
function bandGeometry(path: THREE.Vector3[], out: THREE.Vector3, width: number[], thickness: number) {
  const curve = new THREE.CatmullRomCurve3(path);
  const steps = 48;
  const sides = 16;
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const centre = curve.getPoint(t);
    const along = curve.getTangent(t);
    const side = new THREE.Vector3().crossVectors(along, out).normalize();
    const up = new THREE.Vector3().crossVectors(side, along).normalize();
    const w = THREE.MathUtils.lerp(width[0], width[1], t);
    const h = thickness * (0.12 + 0.88 * Math.sin(Math.PI * Math.min(0.8, t * 0.9)));
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      const p = centre
        .clone()
        .addScaledVector(side, Math.cos(a) * w)
        .addScaledVector(up, Math.sin(a) * h);
      position.push(p.x, p.y, p.z);
      uv.push(j / sides, 1 - t);
      if (i < steps && j < sides) {
        const k = i * (sides + 1) + j;
        index.push(k, k + 1, k + sides + 1, k + 1, k + sides + 2, k + sides + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

function buildEye() {
  const eye = new THREE.Group();
  const door = new THREE.Group(); // the slice that closes the eye
  eye.add(door);

  function mesh(part: PartId, geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D = eye) {
    const m = new THREE.Mesh(geometry, material);
    m.userData.part = part;
    parent.add(m);
    return m;
  }

  /* Spins an outline around the line of sight. Each curve is smooth; corners between curves stay sharp. */
  function spin(part: PartId, curves: Point[][], material: THREE.Material, start = 0, size = 360, parent: THREE.Object3D = eye) {
    const made: THREE.Mesh[] = [];
    for (const curve of curves) {
      const points = curve.map(([r, y]) => new THREE.Vector2(r, y));
      made.push(
        mesh(part, new THREE.LatheGeometry(points, Math.ceil(size / 4), rad(start), rad(size)), material, parent),
      );
    }
    if (size < 360) {
      const outline = new THREE.Shape(curves.flat().map(([r, y]) => new THREE.Vector2(r, y)));
      for (const a of [rad(start), rad(start + size)]) {
        const cap = mesh(part, new THREE.ShapeGeometry(outline), material, parent);
        cap.applyMatrix4(
          new THREE.Matrix4().makeBasis(
            new THREE.Vector3(Math.sin(a), 0, Math.cos(a)),
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(-Math.cos(a), 0, Math.sin(a)),
          ),
        );
        made.push(cap);
      }
    }
    return made;
  }

  /* Same as spin, but split into the part that stays and the slice that opens. */
  function spinCut(part: PartId, curves: Point[][], material: THREE.Material) {
    return [
      ...spin(part, curves, material, CUT_START + CUT_SIZE, 360 - CUT_SIZE),
      ...spin(part, curves, material, CUT_START, CUT_SIZE, door),
    ];
  }

  const solid = (color: string, roughness: number, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness, side: THREE.DoubleSide, ...extra });

  const shell = (outer: number, inner: number, from: number): Point[][] => [
    arc(outer, from, 180),
    arc(inner, 180, from),
    [arc(inner, from, from, 0, 1)[0], arc(outer, from, from, 0, 1)[0]],
  ];

  /* Wall of the eye, from outside to inside */
  spinCut("sclera", shell(1, 0.95, 28.7), solid("#f6f1ea", 0.38, { clearcoat: 0.5, clearcoatRoughness: 0.3 }));
  spinCut("retina", shell(0.95, 0.918, 48), solid("#8e2f2a", 0.7));
  spinCut("retina", shell(0.918, 0.88, 60), solid("#e58f63", 0.55, { clearcoat: 0.25 }));

  /* Ring that holds the lens */
  spinCut(
    "lens",
    [
      arc(0.95, 33, 60),
      [
        [0.79, 0.45],
        [0.66, 0.58],
        [0.5, 0.63],
        [0.455, 0.69],
        [0.5, 0.77],
      ],
    ],
    solid("#7a3b2c", 0.75),
  );

  /* Threads between that ring and the lens */
  const threads: THREE.Vector3[] = [];
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    const at = (r: number, y: number) => new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r);
    threads.push(at(0.47, 0.67), at(0.35, i % 2 ? 0.65 : 0.59));
  }
  eye.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(threads),
      new THREE.LineBasicMaterial({ color: "#d9c3b0", transparent: true, opacity: 0.7 }),
    ),
  );

  /* Iris */
  const irisBack = solid("#3b1d10", 0.8);
  spin(
    "iris",
    [
      [
        [0.5, 0.79],
        [0.17, 0.805],
      ],
      [
        [0.17, 0.805],
        [0.155, 0.82],
        [0.17, 0.838],
      ],
    ],
    irisBack,
  );
  const irisFront = new THREE.RingGeometry(0.165, 0.505, 96, 6);
  irisFront.rotateX(-Math.PI / 2);
  const irisPoints = irisFront.getAttribute("position");
  for (let i = 0; i < irisPoints.count; i++) {
    const r = Math.hypot(irisPoints.getX(i), irisPoints.getZ(i));
    irisPoints.setY(i, 0.84 - (r - 0.165) * 0.12 + Math.sin((r - 0.165) * 16) * 0.006);
  }
  irisFront.computeVertexNormals();
  mesh("iris", irisFront, solid("#ffffff", 0.5, { map: irisTexture() }));

  /* The pupil looks black from the front; from behind this disc is not drawn. */
  const pupil = new THREE.CircleGeometry(0.175, 48);
  pupil.rotateX(-Math.PI / 2);
  pupil.translate(0, 0.803, 0);
  mesh("iris", pupil, solid("#050303", 0.9, { side: THREE.FrontSide }));

  /* Lens */
  const lensHalf = (depth: number, from: number, to: number): Point[] =>
    arc(1, from, to).map(([x, y]) => [x * 0.36, 0.62 + y * depth]);
  const lensMaterial = solid("#f5d98a", 0.08, {
    transparent: true,
    opacity: 0.82,
    clearcoat: 1,
    side: THREE.FrontSide,
  });
  for (const m of spin("lens", [[...lensHalf(0.13, 0, 90), ...lensHalf(0.19, 90, 180).slice(1)].reverse()], lensMaterial)) {
    m.renderOrder = 2;
  }

  /* Gel */
  const gel = solid("#a9d8ea", 0.15, { transparent: true, opacity: 0.14, depthWrite: false });
  const gelOutline: Point[][] = [
    arc(0.878, 62, 180),
    [...lensHalf(0.2, 90, 180)].reverse(),
    [
      [0.36, 0.62],
      [0.5, 0.62],
      [0.66, 0.57],
      [0.775, 0.412],
    ],
  ];
  for (const m of spinCut("vitreous", gelOutline, gel)) m.renderOrder = 1;

  /* Cornea: kept whole, because it is clear */
  const corneaMaterial = solid("#cfe9f2", 0.03, {
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
  });
  for (const m of spin("cornea", [arc(0.65, 0, 47.6, 0.439), arc(0.6, 47.6, 0, 0.439)], corneaMaterial)) {
    m.renderOrder = 3;
  }

  /* Blood vessels of the retina, spreading from the optic disc. [across, up] in degrees from the back pole. */
  const inCut = (u: number, v: number) => {
    const a = (((Math.atan2(v, u) * 180) / Math.PI + 90 - CUT_START + 720) % 360) - CUT_SIZE;
    return a < 3 || a > 360 - CUT_SIZE - 3;
  };
  const artery = solid("#b3211f", 0.4);
  const vein = solid("#6d1626", 0.45);
  const tubes = new Map<THREE.Material, THREE.BufferGeometry[]>([
    [artery, []],
    [vein, []],
  ]);
  const random = randomFrom(11);
  function vessel(points: Point[], radius: number, material: THREE.Material, depth = 0) {
    const cutAt = points.findIndex(([u, v], i) => i > 0 && inCut(u, v));
    const kept = cutAt === -1 ? points : points.slice(0, cutAt);
    if (kept.length < 2) return;
    const path = kept.map(([u, v]) =>
      onSphere(180 - Math.hypot(u, v), (Math.atan2(v, u) * 180) / Math.PI, 0.877),
    );
    tubes.get(material)?.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), depth ? 16 : 40, radius, 6));
    if (depth > 1) return;
    for (let i = 1; i < kept.length; i++) {
      const [u, v] = kept[i];
      const heading = Math.atan2(v - kept[i - 1][1], u - kept[i - 1][0]);
      const turn = heading + (i % 2 ? 1 : -1) * (0.5 + random() * 0.4);
      const branch: Point[] = [[u, v]];
      for (let s = 1; s <= 4; s++) {
        const reach = s * (depth ? 4 : 7);
        const wobble = turn + (random() - 0.5) * 0.35;
        branch.push([u + Math.cos(wobble) * reach, v + Math.sin(wobble) * reach]);
      }
      vessel(branch, radius * 0.6, material, depth + 1);
    }
  }
  for (const up of [1, -1]) {
    vessel([[-17, 0], [-15, 11 * up], [-6, 21 * up], [8, 27 * up], [24, 30 * up], [42, 28 * up]], 0.011, artery);
    vessel([[-17, 0], [-18, 13 * up], [-9, 26 * up], [6, 33 * up], [22, 38 * up], [40, 40 * up]], 0.014, vein);
    vessel([[-17, 0], [-27, 9 * up], [-41, 19 * up], [-58, 27 * up], [-78, 34 * up]], 0.01, artery);
    vessel([[-17, 0], [-26, 15 * up], [-38, 29 * up], [-52, 42 * up], [-68, 55 * up]], 0.013, vein);
  }

  for (const [material, list] of tubes) {
    mesh("retina", mergeGeometries(list), material);
    for (const geometry of list) geometry.dispose();
  }

  /* Optic disc and macula: thin discs lying on the retina */
  function spot(part: PartId, u: number, v: number, size: number, material: THREE.Material) {
    const centre = onSphere(180 - Math.hypot(u, v), (Math.atan2(v, u) * 180) / Math.PI, 0.879);
    const m = mesh(part, new THREE.SphereGeometry(size, 32, 16), material);
    m.scale.z = 0.08;
    m.position.copy(centre);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), centre.clone().normalize());
  }
  spot("nerve", -17, 0, 0.085, solid("#f2c66a", 0.5));
  spot("retina", -3.5, 0, 0.055, solid("#a9482f", 0.6));

  /* Optic nerve */
  const nerveStart = onSphere(163, 180, 0.96);
  const nervePath = new THREE.CatmullRomCurve3([
    nerveStart,
    nerveStart.clone().multiplyScalar(1.25),
    new THREE.Vector3(-0.44, -1.55, 0.02),
    new THREE.Vector3(-0.42, -1.95, 0.05),
  ]);
  const sheath = solid("#e6c88c", 0.55);
  const core = solid("#e8ab3c", 0.6);
  mesh("nerve", new THREE.TubeGeometry(nervePath, 40, 0.125, 28), sheath);
  mesh("nerve", new THREE.TubeGeometry(nervePath, 40, 0.095, 28), core);
  const end = nervePath.getPoint(1);
  const endFacing = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), nervePath.getTangent(1));
  const rim = mesh("nerve", new THREE.RingGeometry(0.093, 0.125, 32), sheath);
  const face = mesh("nerve", new THREE.CircleGeometry(0.096, 32), core);
  for (const m of [rim, face]) {
    m.position.copy(end);
    m.quaternion.copy(endFacing);
  }

  /* Four straight muscles. The one over the slice opens with it. */
  const muscleMaterial = solid("#ffffff", 0.5, { map: muscleTexture(), clearcoat: 0.2 });
  for (const around of [0, 90, 180, 270]) {
    const out = onSphere(90, around, 1);
    const path = [44, 58, 74, 90, 106].map((t, i) => onSphere(t, around, 1 + i * 0.012));
    path.push(
      out.clone().multiplyScalar(0.8).add(new THREE.Vector3(-0.07, -0.85, 0)),
      out.clone().multiplyScalar(0.52).add(new THREE.Vector3(-0.21, -1.4, 0)),
      out.clone().multiplyScalar(0.3).add(new THREE.Vector3(-0.34, -1.8, 0)),
    );
    mesh("muscles", bandGeometry(path, out, [0.2, 0.09], 0.07), muscleMaterial, around === 0 ? door : eye);
  }

  door.visible = false;
  return { eye, door };
}

export function createEyeScene({ container, label, initialPart, onPick }: Options): EyeSceneApi {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab";
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  room.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.65;
  const key = new THREE.DirectionalLight("#ffffff", 2);
  key.position.set(-2, 3, 4);
  const fill = new THREE.DirectionalLight("#dff5f0", 0.9);
  fill.position.set(4, 0.5, 3);
  scene.add(key, fill);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  const { eye, door } = buildEye();
  eye.rotation.x = Math.PI / 2; // point the line of sight at the viewer
  eye.position.z = 0.3;
  const turntable = new THREE.Group();
  turntable.add(eye);
  scene.add(turntable);

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const now = { ...START_VIEW };
  const goal = { ...START_VIEW };
  const pin = new THREE.Vector3();
  let selected = initialPart;
  let touched = calm; // the slow sway stops at the first interaction
  let visible = true;
  let frame = 0;
  let width = 1;
  let height = 1;
  let distance = 7;
  let last = 0;

  /* The chosen part glows in its own colour; the clear parts become less clear. */
  function highlight() {
    eye.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const material = object.material as THREE.MeshPhysicalMaterial;
      const on = object.userData.part === selected;
      material.userData.opacity ??= material.opacity;
      material.opacity = material.userData.opacity * (on && !material.depthWrite ? 2.6 : 1);
      material.emissive.copy(material.color);
      material.emissiveMap = material.map;
      material.emissiveIntensity = on ? 0.38 : 0;
    });
  }

  /* The name is hidden while the wall of the eye is in front of its pin. */
  const wall = eye.children.concat(door.children).filter((o) => o.userData.part === "sclera");
  const pinRay = new THREE.Raycaster();
  function pinHidden(point: THREE.Vector3) {
    const toPin = point.clone().sub(camera.position);
    pinRay.set(camera.position, toPin.clone().normalize());
    pinRay.far = toPin.length() - 0.06;
    return pinRay.intersectObjects(wall.filter((o) => door.visible || o.parent !== door), false).length > 0;
  }

  function draw(time: number) {
    frame = 0;
    const step = Math.min(0.05, (time - last) / 1000 || 0.016);
    last = time;
    if (!touched) goal.yaw = START_VIEW.yaw + Math.sin(time / 2200) * 14;
    const ease = calm ? 1 : 1 - Math.exp(-step * 7);
    let moving = !touched;
    for (const k of ["yaw", "pitch", "zoom"] as const) {
      now[k] += (goal[k] - now[k]) * ease;
      if (Math.abs(goal[k] - now[k]) > (k === "zoom" ? 0.001 : 0.02)) moving = true;
      else now[k] = goal[k];
    }
    turntable.rotation.set(rad(now.pitch), rad(now.yaw), 0);
    camera.position.z = distance / now.zoom;
    turntable.updateMatrixWorld();
    camera.updateMatrixWorld();
    renderer.render(scene, camera);

    pin.set(...views[selected].pin).applyMatrix4(eye.matrixWorld);
    label.style.opacity = pinHidden(pin) ? "0" : "1";
    pin.project(camera);
    const x = THREE.MathUtils.clamp(((pin.x + 1) / 2) * width, 60, width - 60);
    const y = THREE.MathUtils.clamp(((1 - pin.y) / 2) * height, 48, height - 12);
    label.style.transform = `translate(${x}px, ${y}px)`;
    if (moving) redraw();
  }
  function redraw() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }

  function resize() {
    width = container.clientWidth || 1;
    height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    distance = 5.9 * Math.max(1, 1.12 / camera.aspect);
    redraw();
  }

  function select(id: PartId, turnTo = true) {
    touched = true;
    selected = id;
    highlight();
    if (turnTo) {
      const view = views[id];
      /* Take the short way round. */
      goal.yaw = view.yaw + Math.round((now.yaw - view.yaw) / 360) * 360;
      goal.pitch = view.pitch;
      goal.zoom = view.zoom;
    }
    redraw();
  }

  const ray = new THREE.Raycaster();
  function partAt(event: PointerEvent): PartId | null {
    const box = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new THREE.Vector2(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        1 - ((event.clientY - box.top) / box.height) * 2,
      ),
      camera,
    );
    const hits = ray
      .intersectObject(turntable, true)
      .filter((hit) => hit.object.userData.part && (door.visible || hit.object.parent !== door))
      .map((hit) => hit.object.userData.part as PartId);
    /* The gel and the cornea are clear, so a tap goes to what is seen through them.
       The iris seen through the cornea still counts as the iris; the cornea's edge is the cornea. */
    return hits.find((part) => part !== "vitreous" && part !== "cornea") ?? hits[0] ?? null;
  }

  let drag: { id: number; x: number; y: number; moved: boolean } | null = null;
  function down(event: PointerEvent) {
    if (drag || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  }
  function move(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      if (!touched) Object.assign(goal, now);
      touched = true;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = "grabbing";
    }
    drag.x = event.clientX;
    drag.y = event.clientY;
    goal.yaw += dx * 0.45;
    goal.pitch = THREE.MathUtils.clamp(goal.pitch + dy * 0.35, -80, 80);
    redraw();
  }
  function up(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    const tapped = !drag.moved && event.type === "pointerup";
    drag = null;
    canvas.style.cursor = "grab";
    if (!tapped) return;
    const part = partAt(event);
    if (part) {
      select(part, false);
      onPick(part);
    }
  }
  function keyDown(event: KeyboardEvent) {
    const turn = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[event.key];
    if (!turn) return;
    event.preventDefault();
    if (!touched) Object.assign(goal, now);
    touched = true;
    goal.yaw += turn[0];
    goal.pitch = THREE.MathUtils.clamp(goal.pitch + turn[1], -80, 80);
    redraw();
  }

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  container.addEventListener("keydown", keyDown);
  const sizes = new ResizeObserver(resize);
  sizes.observe(container);
  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    redraw();
  });
  onScreen.observe(container);
  highlight();
  resize();

  return {
    select,
    setOpen(open) {
      door.visible = !open;
      redraw();
    },
    reset() {
      touched = true;
      Object.assign(goal, START_VIEW);
      goal.yaw += Math.round((now.yaw - START_VIEW.yaw) / 360) * 360;
      redraw();
    },
    dispose() {
      visible = false;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      onScreen.disconnect();
      container.removeEventListener("keydown", keyDown);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.LineSegments)) return;
        object.geometry.dispose();
        const material = object.material as THREE.MeshPhysicalMaterial;
        material.map?.dispose();
        material.dispose();
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      label.style.opacity = "0";
    },
  };
}
