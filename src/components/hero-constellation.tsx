"use client";

import { useEffect, useRef } from "react";
import { projects, type Project } from "@/lib/projects";

// Node colour follows the project's leading area, in the site's own palette.
const AREA_COLOR: [string, number][] = [
  ["hackathon", 0xc9822b],
  ["security", 0xd9461e],
  ["systems", 0x1f5f5b],
  ["web", 0x141414],
  ["writing", 0x6f6d66],
];
const colorFor = (p: Project) => AREA_COLOR.find(([a]) => p.areas.includes(a as Project["areas"][number]))?.[1] ?? 0x141414;
const hrefFor = (p: Project) => (p.feature ? `#${p.slug}` : "#index");

const RADIUS = 1.6;

/** Even spread of n points on a sphere (Fibonacci lattice). */
function spherePoints(n: number) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - ((i + 0.5) * 2) / n;
    const r = Math.sqrt(1 - y * y);
    return [Math.cos(i * golden) * r * RADIUS, y * RADIUS, Math.sin(i * golden) * r * RADIUS] as const;
  });
}

export function HeroConstellation() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const label = labelRef.current;
    if (!wrap || !label) return;

    let disposed = false;
    let teardown = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return; // No WebGL: the hero stays purely typographic, which is the designed fallback.
      }
      const canvas = renderer.domElement;
      canvas.className = "constellation-canvas absolute inset-0 h-full w-full";
      wrap.prepend(canvas);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0xf5f4ef, 5.2, 8.4); // fades the far side into the paper colour for depth
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.2;

      const tilt = new THREE.Group(); // leans toward the pointer
      const spin = new THREE.Group(); // drag, inertia and idle rotation
      tilt.add(spin);
      scene.add(tilt);

      // Outer cage: a geodesic shell for structure.
      const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(RADIUS * 1.16, 1));
      const cageMat = new THREE.LineBasicMaterial({ color: 0x141414, transparent: true, opacity: 0.1 });
      spin.add(new THREE.LineSegments(cageGeo, cageMat));

      // Project nodes.
      const points = spherePoints(projects.length);
      const nodes = projects.map((p, i) => {
        const size = p.feature ? 0.13 : 0.075;
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(size, 24, 16),
          new THREE.MeshBasicMaterial({ color: colorFor(p) }),
        );
        mesh.position.set(...points[i]);
        mesh.userData = { project: p, scale: 1 };
        spin.add(mesh);
        return mesh;
      });

      // Featured projects get a ring that always faces the camera.
      const rings = nodes
        .filter((n) => (n.userData.project as Project).feature)
        .map((n) => {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.2, 0.215, 48),
            new THREE.MeshBasicMaterial({ color: colorFor(n.userData.project), transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
          );
          n.add(ring);
          return ring;
        });

      // Links: each node to its three nearest neighbours.
      const linePos: number[] = [];
      const seen = new Set<string>();
      points.forEach((a, i) => {
        points
          .map((b, j) => ({ j, d: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) }))
          .filter((e) => e.j !== i)
          .sort((x, y) => x.d - y.d)
          .slice(0, 3)
          .forEach(({ j }) => {
            const key = i < j ? `${i}-${j}` : `${j}-${i}`;
            if (seen.has(key)) return;
            seen.add(key);
            linePos.push(...a, ...points[j]);
          });
      });
      const linkGeo = new THREE.BufferGeometry();
      linkGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
      const linkMat = new THREE.LineBasicMaterial({ color: 0x141414, transparent: true, opacity: 0.28 });
      spin.add(new THREE.LineSegments(linkGeo, linkMat));

      // --- Interaction state ---
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2(9, 9);
      const tiltTarget = { x: 0, y: 0 };
      const velocity = { x: 0, y: reduced ? 0 : 0.0016 };
      let dragging = false;
      let dragDistance = 0;
      let last = { x: 0, y: 0 };
      let hovered: (typeof nodes)[number] | null = null;
      let scrollY = window.scrollY;
      let width = 1;
      let height = 1;
      const born = performance.now();

      const resize = () => {
        width = wrap.clientWidth || 1;
        height = wrap.clientHeight || 1;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(wrap);

      const setPointer = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      };

      const onWindowPointer = (e: PointerEvent) => {
        if (reduced || e.pointerType !== "mouse") return;
        tiltTarget.y = (e.clientX / window.innerWidth - 0.5) * 0.6;
        tiltTarget.x = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      const onDown = (e: PointerEvent) => {
        dragDistance = 0;
        last = { x: e.clientX, y: e.clientY };
        setPointer(e);
        if (e.pointerType === "touch") return; // touch keeps scrolling the page; taps still pick nodes
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
      };
      const onMove = (e: PointerEvent) => {
        setPointer(e);
        if (!dragging) return;
        const dx = e.clientX - last.x;
        const dy = e.clientY - last.y;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        velocity.y = dx * 0.006;
        velocity.x = dy * 0.006;
        last = { x: e.clientX, y: e.clientY };
      };
      const onUp = (e: PointerEvent) => {
        if (dragging) canvas.releasePointerCapture(e.pointerId);
        dragging = false;
        canvas.style.cursor = "";
        setPointer(e);
        if (dragDistance < 6) {
          raycaster.setFromCamera(ndc, camera);
          const hit = raycaster.intersectObjects(nodes, false)[0];
          if (hit) window.location.hash = hrefFor(hit.object.userData.project as Project);
        }
      };
      const onLeave = () => ndc.set(9, 9);
      const onScroll = () => (scrollY = window.scrollY);

      window.addEventListener("pointermove", onWindowPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointerleave", onLeave);

      // --- Render loop, paused while the hero is off screen ---
      let frame = 0;
      let visible = true;
      const projected = new THREE.Vector3();
      const parentTurn = new THREE.Quaternion();
      const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(t, 1), 4);

      const render = () => {
        frame = 0;
        const t = (performance.now() - born) / 1000;

        // Entry: one authored moment, the constellation unfolds from a tight cluster.
        const grow = reduced ? 1 : 0.55 + 0.45 * easeOut(t / 1.4);
        spin.scale.setScalar(grow);

        // Parallax: the object drifts slower than the page and turns with the scroll.
        const progress = Math.min(scrollY / Math.max(window.innerHeight, 1), 1.5);
        if (!reduced) {
          wrap.style.transform = `translate3d(0, ${scrollY * 0.32}px, 0)`;
          camera.position.z = 6.2 + progress * 1.4;
        }

        if (!dragging) {
          velocity.x *= 0.94;
          const idle = reduced ? 0 : 0.0016;
          velocity.y = velocity.y * 0.95 + idle * 0.05;
        }
        spin.rotation.y += velocity.y;
        spin.rotation.x = Math.max(-1.1, Math.min(1.1, spin.rotation.x + velocity.x + (reduced ? 0 : progress * 0.0009)));

        tilt.rotation.x += (tiltTarget.x - tilt.rotation.x) * 0.06;
        tilt.rotation.y += (tiltTarget.y - tilt.rotation.y) * 0.06;

        // Hover: grow the node under the pointer and pin its label beside it.
        raycaster.setFromCamera(ndc, camera);
        const hit = raycaster.intersectObjects(nodes, false)[0]?.object as (typeof nodes)[number] | undefined;
        if (hit !== hovered) {
          hovered = hit ?? null;
          if (!dragging) canvas.style.cursor = hovered ? "pointer" : "";
          if (hovered) {
            const p = hovered.userData.project as Project;
            label.querySelector("[data-name]")!.textContent = p.name;
            label.querySelector("[data-kind]")!.textContent = p.kind;
          }
          label.dataset.show = hovered ? "true" : "false";
        }
        for (const n of nodes) {
          const target = n === hovered ? 1.7 : 1;
          n.userData.scale += (target - n.userData.scale) * 0.18;
          n.scale.setScalar(n.userData.scale);
        }
        // Rings face the camera: local turn = inverse(parent's world turn) × camera turn.
        rings.forEach((r) => r.quaternion.copy(camera.quaternion).premultiply(r.parent!.getWorldQuaternion(parentTurn).invert()));
        if (hovered) {
          hovered.getWorldPosition(projected).project(camera);
          const px = ((projected.x + 1) / 2) * width;
          const py = ((1 - projected.y) / 2) * height;
          const lw = label.offsetWidth;
          // Flip to the node's left when the label would run off the right edge.
          const lx = px + 14 + lw > width ? px - 14 - lw : px + 14;
          label.style.transform = `translate3d(${lx}px, ${py - 14}px, 0)`;
        }

        renderer.render(scene, camera);
        if (visible) frame = requestAnimationFrame(render);
      };

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(render);
      });
      io.observe(wrap);
      wrap.dataset.ready = "true";
      frame = requestAnimationFrame(render);

      teardown = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onWindowPointer);
        window.removeEventListener("scroll", onScroll);
        scene.traverse((o) => {
          const mesh = o as InstanceType<typeof THREE.Mesh>;
          mesh.geometry?.dispose();
          (mesh.material as { dispose?: () => void } | undefined)?.dispose?.();
        });
        renderer.dispose();
        canvas.remove();
      };
    };

    // Load Three.js only once the hero is actually on screen.
    const gate = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      gate.disconnect();
      void start();
    });
    gate.observe(wrap);

    return () => {
      disposed = true;
      gate.disconnect();
      teardown();
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className="constellation absolute inset-0">
      <div
        ref={labelRef}
        data-show="false"
        className="constellation-label pointer-events-none absolute left-0 top-0 z-10 rounded-full border border-rule bg-paper/95 px-3 py-1.5 shadow-[0_8px_20px_-10px_rgba(20,20,20,0.3)]"
      >
        <span data-name className="font-display text-[14px] font-medium" />
        <span data-kind className="ml-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted" />
      </div>
      <p className="constellation-hint absolute bottom-2 right-0 hidden font-mono sm:block text-[11px] text-muted">
        {projects.length} projects · <span className="hidden [@media(pointer:fine)]:inline">drag to turn, </span>pick a node
      </p>
    </div>
  );
}
