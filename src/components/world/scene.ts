import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  Float32BufferAttribute,
  Fog,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Quaternion,
  Raycaster,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Material,
  type Texture,
} from "three";
import { featuredProjects, projects, type Project } from "@/lib/projects";

// Same values as the CSS palette in globals.css.
const GROUND = 0x0b0b0a;
const RAISED = 0x1b1b19;
const INK = 0xf3f1ea;
const INK2 = 0xc9c6bc;
const MUTED = 0x8f8c82;
const ACCENT = 0xff6a3d;
const HONEY = 0xe3a04a;
const SPRUCE = 0x4fb3a8;

const AREA: [Project["areas"][number], number][] = [
  ["hackathon", HONEY],
  ["security", ACCENT],
  ["systems", SPRUCE],
  ["web", INK2],
  ["writing", MUTED],
];
const areaColor = (p: Project) => AREA.find(([a]) => p.areas.includes(a))?.[1] ?? INK2;
const hrefFor = (p: Project) => (p.feature ? `#${p.slug}` : "#index");

/** One room per section, in page order, spaced along the camera's flight path. */
const ROOM_IDS = ["top", "work", "index", "now", "about", "contact"] as const;
const GAP = 28;

type Room = { group: Group; update: (t: number) => void };

function spherePoints(n: number, radius: number) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - ((i + 0.5) * 2) / n;
    const r = Math.sqrt(1 - y * y);
    return new Vector3(Math.cos(i * golden) * r, y, Math.sin(i * golden) * r).multiplyScalar(radius);
  });
}

function nearestLinks(points: Vector3[], k: number) {
  const out: number[] = [];
  const seen = new Set<string>();
  points.forEach((a, i) => {
    points
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter((e) => e.j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, k)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) return;
        seen.add(key);
        out.push(a.x, a.y, a.z, points[j].x, points[j].y, points[j].z);
      });
  });
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(out, 3));
  return geo;
}

/* ---------- Rooms ---------- */

function constellationRoom() {
  const group = new Group();
  const spin = new Group();
  group.add(spin);
  const R = 1.9;

  spin.add(
    new LineSegments(
      new EdgesGeometry(new IcosahedronGeometry(R * 1.16, 1)),
      new LineBasicMaterial({ color: INK, transparent: true, opacity: 0.1 }),
    ),
  );

  const points = spherePoints(projects.length, R);
  const big = new SphereGeometry(0.15, 32, 20);
  const small = new SphereGeometry(0.09, 24, 16);
  const ringGeo = new RingGeometry(0.25, 0.265, 64);
  const rings: Mesh[] = [];
  const nodes = projects.map((p, i) => {
    const c = areaColor(p);
    const node = new Mesh(
      p.feature ? big : small,
      new MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.5, roughness: 0.35, metalness: 0.15 }),
    );
    node.position.copy(points[i]);
    node.userData = { project: p, scale: 1 };
    if (p.feature) {
      const ring = new Mesh(ringGeo, new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.6, side: DoubleSide }));
      node.add(ring);
      rings.push(ring);
    }
    spin.add(node);
    return node;
  });

  spin.add(new LineSegments(nearestLinks(points, 3), new LineBasicMaterial({ color: INK, transparent: true, opacity: 0.3 })));

  const room: Room = {
    group,
    update: (t) => {
      spin.rotation.y = t * 0.12;
      spin.rotation.x = Math.sin(t * 0.21) * 0.18;
    },
  };
  return { room, spin, nodes, rings };
}

function textPanel(project: Project, width: number) {
  const f = project.feature!;
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 800;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;

  const draw = () => {
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = f.colorSoft;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = f.color;
    ctx.font = "500 30px 'Geist Mono', ui-monospace, monospace";
    ctx.fillText(project.name.toUpperCase(), 80, 110);
    ctx.font = "500 76px Satoshi, system-ui, sans-serif";
    const words = `“${f.quote ?? project.tagline ?? project.summary}”`.split(" ");
    let line = "";
    let y = 250;
    for (const w of words) {
      const next = line ? `${line} ${w}` : w;
      if (ctx.measureText(next).width > canvas.width - 160 && line) {
        ctx.fillText(line, 80, y);
        line = w;
        y += 92;
      } else line = next;
    }
    ctx.fillText(line, 80, y);
    texture.needsUpdate = true;
  };
  draw();
  // Redraw once Satoshi has arrived from Fontshare, so the panel uses the site's face.
  document.fonts?.load("500 76px Satoshi").then(draw, () => {});

  return { texture, aspect: canvas.width / canvas.height, width };
}

function frame(map: Texture, width: number, aspect: number, edge: number) {
  const g = new Group();
  const h = width / aspect;
  g.add(
    new Mesh(
      new BoxGeometry(width + 0.12, h + 0.12, 0.06),
      new MeshStandardMaterial({ color: RAISED, roughness: 0.55, metalness: 0.35 }),
    ),
  );
  const face = new Mesh(new PlaneGeometry(width, h), new MeshBasicMaterial({ map, toneMapped: false }));
  face.position.z = 0.035;
  g.add(face);
  const rim = new LineSegments(
    new EdgesGeometry(new BoxGeometry(width + 0.12, h + 0.12, 0.06)),
    new LineBasicMaterial({ color: edge, transparent: true, opacity: 0.55 }),
  );
  g.add(rim);
  return g;
}

function galleryRoom(renderer: WebGLRenderer) {
  const group = new Group();
  const loader = new TextureLoader();
  const slots = [
    { pos: [0.4, 0.55, 0], rot: -0.3, w: 4.4 },
    { pos: [3.1, -1.0, 1.2], rot: -0.52, w: 1.45 },
    { pos: [-0.6, -2.0, -1.8], rot: -0.16, w: 3.3 },
    { pos: [3.4, 1.9, -2.4], rot: -0.4, w: 2.4 },
  ];
  const frames: { g: Group; base: number; phase: number }[] = [];
  let slot = 0;
  const place = (g: Group) => {
    const s = slots[slot++];
    g.position.set(s.pos[0], s.pos[1], s.pos[2]);
    g.rotation.y = s.rot;
    frames.push({ g, base: s.pos[1], phase: slot * 1.7 });
    group.add(g);
  };

  for (const p of featuredProjects) {
    const edge = new Color(p.feature.color).getHex();
    const images = p.feature.images ?? [];
    if (images.length) {
      for (const img of images) {
        if (slot >= slots.length) break;
        const tex = loader.load(img.src);
        tex.colorSpace = SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        place(frame(tex, slots[slot].w, img.width / img.height, edge));
      }
    } else if (slot < slots.length) {
      const panel = textPanel(p, slots[slot].w);
      place(frame(panel.texture, panel.width, panel.aspect, edge));
    }
    if (slot >= slots.length) break;
  }

  const light = new PointLight(HONEY, 40, 16, 2);
  light.position.set(2, 2.5, 3.5);
  group.add(light);

  const room: Room = {
    group,
    update: (t) => {
      for (const f of frames) {
        f.g.position.y = f.base + Math.sin(t * 0.7 + f.phase) * 0.12;
        f.g.rotation.x = Math.sin(t * 0.5 + f.phase) * 0.03;
      }
    },
  };
  return room;
}

function ringRoom() {
  const group = new Group();
  const ring = new Group();
  ring.rotation.set(0.42, 0, -0.12);
  group.add(ring);
  const tablet = new BoxGeometry(0.95, 1.3, 0.06);
  const tabletEdges = new EdgesGeometry(tablet);
  projects.forEach((p, i) => {
    const a = (i / projects.length) * Math.PI * 2;
    const c = areaColor(p);
    const m = new Mesh(
      tablet,
      new MeshStandardMaterial({ color: RAISED, emissive: c, emissiveIntensity: 0.22, roughness: 0.4, metalness: 0.45 }),
    );
    m.position.set(Math.cos(a) * 3.3, 0, Math.sin(a) * 3.3);
    m.lookAt(0, 0, 0);
    m.add(new LineSegments(tabletEdges, new LineBasicMaterial({ color: c, transparent: true, opacity: 0.85 })));
    ring.add(m);
  });
  const light = new PointLight(SPRUCE, 30, 14, 2);
  light.position.set(0, 3, 2);
  group.add(light);
  return { group, update: (t: number) => (ring.rotation.y = t * 0.16) } satisfies Room;
}

function fieldRoom() {
  const group = new Group();
  const count = 64;
  const mesh = new InstancedMesh(
    new IcosahedronGeometry(1, 0),
    new MeshStandardMaterial({ color: 0xffffff, flatShading: true, roughness: 0.45, metalness: 0.2 }),
    count,
  );
  const seeds = Array.from({ length: count }, (_, i) => {
    const dir = new Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
    // The first four are the open questions in "Right now": larger and in colour.
    const lead = i < 4;
    return {
      pos: dir.multiplyScalar(lead ? 1.4 + i * 0.5 : 1.2 + Math.random() * 3.2),
      scale: lead ? 0.42 : 0.08 + Math.random() * 0.2,
      axis: new Vector3(Math.random(), Math.random(), Math.random()).normalize(),
      speed: 0.2 + Math.random() * 0.5,
    };
  });
  const lead = [ACCENT, HONEY, SPRUCE, INK];
  seeds.forEach((_, i) => mesh.setColorAt(i, new Color(i < 4 ? lead[i] : 0x4a4843)));
  const dummy = new Object3D();
  group.add(mesh);
  const light = new PointLight(INK, 25, 14, 2);
  light.position.set(-1, 3, 3);
  group.add(light);
  return {
    group,
    update: (t: number) => {
      seeds.forEach((s, i) => {
        dummy.position.copy(s.pos);
        dummy.position.y += Math.sin(t * s.speed + i) * 0.15;
        dummy.quaternion.setFromAxisAngle(s.axis, t * s.speed);
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  } satisfies Room;
}

function stackRoom() {
  const group = new Group();
  const stack = new Group();
  stack.rotation.x = 0.32;
  group.add(stack);
  // Layers from the screen people touch (top, lit) down to the system underneath.
  const plates = Array.from({ length: 7 }, (_, i) => {
    const r = 1.95 - i * 0.12;
    const geo = new CylinderGeometry(r, r, 0.07, 96);
    const top = i === 0;
    const plate = new Mesh(
      geo,
      new MeshStandardMaterial({
        color: top ? INK : RAISED,
        emissive: top ? HONEY : GROUND,
        emissiveIntensity: top ? 0.25 : 0,
        roughness: top ? 0.3 : 0.5,
        metalness: 0.5,
        transparent: top,
        opacity: top ? 0.92 : 1,
      }),
    );
    plate.position.y = 1.1 - i * 0.36;
    plate.add(
      new LineSegments(new EdgesGeometry(geo, 20), new LineBasicMaterial({ color: i === 0 ? HONEY : MUTED, transparent: true, opacity: 0.6 })),
    );
    stack.add(plate);
    return plate;
  });
  const spine = new Mesh(
    new CylinderGeometry(0.035, 0.035, 3.4, 16),
    new MeshStandardMaterial({ color: ACCENT, emissive: ACCENT, emissiveIntensity: 1.2 }),
  );
  spine.position.y = 0;
  stack.add(spine);
  const light = new PointLight(HONEY, 30, 14, 2);
  light.position.set(1.5, 3, 2.5);
  group.add(light);
  return {
    group,
    update: (t: number) => {
      plates.forEach((p, i) => {
        p.rotation.y = t * (i % 2 ? -0.18 : 0.14) * (1 + i * 0.1);
        p.position.y = 1.1 - i * (0.36 + Math.sin(t * 0.6) * 0.04);
      });
    },
  } satisfies Room;
}

function signalRoom(camera: PerspectiveCamera) {
  const group = new Group();
  const core = new Mesh(
    new SphereGeometry(0.55, 48, 32),
    new MeshStandardMaterial({ color: ACCENT, emissive: ACCENT, emissiveIntensity: 1.5, roughness: 0.3 }),
  );
  group.add(core);
  const ringGeo = new RingGeometry(0.62, 0.66, 96);
  const halos = Array.from({ length: 3 }, () => {
    const m = new Mesh(
      ringGeo,
      new MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.5, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }),
    );
    group.add(m);
    return m;
  });
  const light = new PointLight(ACCENT, 35, 14, 2);
  light.position.set(0, 0, 2.2);
  group.add(light);
  return {
    group,
    update: (t: number) => {
      core.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
      halos.forEach((h, i) => {
        const k = (t * 0.35 + i / halos.length) % 1;
        h.scale.setScalar(1 + k * 3.5);
        (h.material as MeshBasicMaterial).opacity = 0.55 * (1 - k);
        h.quaternion.copy(camera.quaternion);
      });
    },
  } satisfies Room;
}

/* ---------- World ---------- */

/** Mounts the scroll-driven 3D world into `host`. Returns a teardown, or null when WebGL is unavailable. */
export function mountWorld(host: HTMLElement, label: HTMLElement): (() => void) | null {
  let renderer: WebGLRenderer;
  try {
    // Antialiasing is invisible on high-density screens and costly there, so only low-density ones get it.
    renderer = new WebGLRenderer({ antialias: window.devicePixelRatio < 1.5, powerPreference: "high-performance" });
  } catch {
    return null;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = () => window.innerWidth < 768;

  renderer.setClearColor(GROUND, 1);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.className = "world-canvas absolute inset-0 h-full w-full";
  host.prepend(canvas);

  const scene = new Scene();
  scene.fog = new Fog(GROUND, 9, 32); // the next room stays hidden until the camera approaches it
  const camera = new PerspectiveCamera(40, 1, 0.1, 140);
  scene.add(camera);
  scene.add(new HemisphereLight(0xf3efe6, GROUND, 0.9));
  const key = new DirectionalLight(0xfff1dc, 2.2);
  key.position.set(4, 6, 6);
  camera.add(key);
  camera.add(key.target);
  key.target.position.set(0, 0, -10);

  // Dust along the whole corridor: the near-field parallax that sells the depth.
  const dustCount = narrow() ? 500 : 1100;
  const dust = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dust[i * 3] = (Math.random() - 0.5) * 32;
    dust[i * 3 + 1] = (Math.random() - 0.5) * 20;
    dust[i * 3 + 2] = 14 - Math.random() * (ROOM_IDS.length * GAP + 24);
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute("position", new Float32BufferAttribute(dust, 3));
  scene.add(new Points(dustGeo, new PointsMaterial({ color: INK2, size: 0.05, transparent: true, opacity: 0.55, depthWrite: false })));

  const hero = constellationRoom();
  const rooms: Room[] = [hero.room, galleryRoom(renderer), ringRoom(), fieldRoom(), stackRoom(), signalRoom(camera)];
  rooms.forEach((r) => scene.add(r.group));

  // Room placement: objects sit to the right of the reading column on wide screens, centred on phones.
  let maxRatio = 1.5; // lowered by the frame-time check in tick()
  const poses: { pos: Vector3; look: Vector3 }[] = [];
  const layout = () => {
    const wide = !narrow();
    const ox = wide ? 3.3 : 0;
    poses.length = 0;
    rooms.forEach((r, i) => {
      const z = -i * GAP;
      r.group.position.set(ox, 0, z);
      poses.push({
        pos: new Vector3(0, 0.35, z + (wide ? 9 : 11.5)),
        look: new Vector3(wide ? ox * 0.34 : 0, 0, z),
      });
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, wide ? 1.5 : 1.25, maxRatio));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };

  // Scroll anchors: the scroll position at which each section takes over.
  let anchors: number[] = [];
  const measure = () => {
    anchors = ROOM_IDS.map((id, i) => {
      if (i === 0) return 0;
      const el = document.getElementById(id);
      const section = el?.closest("section") ?? el;
      return section ? section.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45 : Infinity;
    });
    for (let i = 1; i < anchors.length; i++) anchors[i] = Math.max(anchors[i], anchors[i - 1] + 1);
  };

  const onResize = () => {
    layout();
    measure();
  };
  onResize();
  const ro = new ResizeObserver(measure); // accordion opens, fonts arriving, images loading
  ro.observe(document.body);
  window.addEventListener("resize", onResize);

  // Pointer: parallax lean, and hover/click on constellation nodes. Listened on window because the
  // canvas sits behind the page content and never receives events itself.
  const ndc = new Vector2(9, 9);
  const lean = new Vector2();
  let hovered: Mesh | null = null;
  const onPointer = (e: PointerEvent) => {
    ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    if (!reduced && e.pointerType === "mouse") lean.set(ndc.x, ndc.y);
  };
  const interactive = (t: EventTarget | null) => t instanceof Element && t.closest("a,button,input,textarea,select,label,[role=button]");
  const onClick = (e: MouseEvent) => {
    if (!hovered || interactive(e.target)) return;
    window.location.hash = hrefFor(hovered.userData.project as Project);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("click", onClick);

  // --- Loop ---
  const raycaster = new Raycaster();
  const camPos = new Vector3().copy(poses[0].pos);
  const camLook = new Vector3().copy(poses[0].look);
  const targetPos = new Vector3();
  const targetLook = new Vector3();
  const projected = new Vector3();
  const parentTurn = new Quaternion();
  const nameEl = label.querySelector<HTMLElement>("[data-name]")!;
  const kindEl = label.querySelector<HTMLElement>("[data-kind]")!;
  let frameId = 0;
  let last = performance.now();
  let clock = 0;
  let smoothScroll = window.scrollY;
  let labelWidth = 0;
  // Adaptive resolution: if frames run slow for a second, render fewer pixels (never below 1x).
  let slowTime = 0;
  let sampleTime = 0;

  const tick = (now: number) => {
    frameId = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!reduced) clock += dt;
    sampleTime += dt;
    if (dt > 0.022) slowTime += dt;
    if (sampleTime > 1) {
      if (slowTime / sampleTime > 0.25 && maxRatio > 1) {
        maxRatio = Math.max(1, maxRatio - 0.25);
        layout();
      }
      slowTime = sampleTime = 0;
    }

    // Scroll is eased first, so wheel steps (often 100px jumps) become one continuous glide along the path.
    smoothScroll = reduced ? window.scrollY : smoothScroll + (window.scrollY - smoothScroll) * (1 - Math.exp(-dt * 4.5));
    const s = smoothScroll;
    let i = 0;
    while (i < anchors.length - 1 && s >= anchors[i + 1]) i++;
    const span = i < anchors.length - 1 ? anchors[i + 1] - anchors[i] : 1;
    const t = i < anchors.length - 1 ? MathUtils.clamp((s - anchors[i]) / span, 0, 1) : 0;
    const e = reduced ? (t < 0.5 ? 0 : 1) : MathUtils.smootherstep(t, 0.08, 0.96);
    const a = poses[i];
    const b = poses[Math.min(i + 1, poses.length - 1)];
    targetPos.lerpVectors(a.pos, b.pos, e);
    targetLook.lerpVectors(a.look, b.look, e);
    // An arc instead of a straight dolly: rise and swing out between rooms.
    targetPos.y += Math.sin(Math.PI * e) * 1.1;
    targetPos.x -= Math.sin(Math.PI * e) * 0.9;
    targetPos.x += lean.x * 0.55;
    targetPos.y += lean.y * 0.35;

    const k = reduced ? 1 : 1 - Math.exp(-dt * 6);
    camPos.lerp(targetPos, k);
    camLook.lerp(targetLook, k);
    camera.position.copy(camPos);
    camera.lookAt(camLook);

    // Only the room in view and its neighbours draw; fog hides the rest anyway.
    rooms.forEach((r, j) => {
      r.group.visible = Math.abs(j - (i + e)) < 1.6;
      if (r.group.visible) r.update(clock);
    });

    // Rings on featured nodes always face the camera.
    for (const ring of hero.rings) {
      ring.parent!.getWorldQuaternion(parentTurn).invert();
      ring.quaternion.copy(camera.quaternion).premultiply(parentTurn);
    }

    // Hover only while the constellation is the room in view.
    let hit: Mesh | null = null;
    if (i === 0 && e < 0.2) {
      raycaster.setFromCamera(ndc, camera);
      hit = (raycaster.intersectObjects(hero.nodes, false)[0]?.object as Mesh | undefined) ?? null;
    }
    if (hit !== hovered) {
      hovered = hit;
      document.documentElement.style.cursor = hovered ? "pointer" : "";
      if (hovered) {
        const p = hovered.userData.project as Project;
        nameEl.textContent = p.name;
        kindEl.textContent = p.kind;
        labelWidth = label.offsetWidth; // measured once per new label, not every frame
      }
      label.dataset.show = hovered ? "true" : "false";
    }
    for (const n of hero.nodes) {
      n.userData.scale += ((n === hovered ? 1.7 : 1) - n.userData.scale) * 0.18;
      n.scale.setScalar(n.userData.scale);
    }
    if (hovered) {
      hovered.getWorldPosition(projected).project(camera);
      const px = ((projected.x + 1) / 2) * window.innerWidth;
      const py = ((1 - projected.y) / 2) * window.innerHeight;
      const lw = labelWidth;
      const lx = px + 16 + lw > window.innerWidth - 8 ? px - 16 - lw : px + 16;
      label.style.transform = `translate3d(${lx}px, ${py - 16}px, 0)`;
    }

    renderer.render(scene, camera);
  };
  frameId = requestAnimationFrame(tick);
  document.documentElement.dataset.world = "on";

  return () => {
    cancelAnimationFrame(frameId);
    ro.disconnect();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("click", onClick);
    document.documentElement.style.cursor = "";
    delete document.documentElement.dataset.world;
    scene.traverse((o) => {
      const m = o as Mesh;
      m.geometry?.dispose();
      const mats = (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) as Material[];
      mats.forEach((mat) => {
        (mat as MeshBasicMaterial).map?.dispose();
        mat.dispose();
      });
    });
    renderer.dispose();
    canvas.remove();
  };
}
