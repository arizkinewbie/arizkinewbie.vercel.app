/**
 * Interactive 3D Geodesic Neural-Lattice Scene for arizkinewbie.com 404 page.
 * Zero external dependencies, strict-CSP safe, HiDPI aware, respects reduced motion.
 */
(() => {
  if (typeof window === "undefined") return;
  if (window.__nf404Initialized) return;
  window.__nf404Initialized = true;

  // 1. Safe path readout & bilingual ID/EN auto-detection (textContent only)
  const rawPath = window.location.pathname || "/404";
  const displayPath = rawPath.length > 56 ? `${rawPath.slice(0, 55)}…` : rawPath;
  const pathEl = document.getElementById("nf-path");
  if (pathEl) {
    pathEl.textContent = `GET ${displayPath} → 404`;
  }

  const isEn = rawPath === "/en" || rawPath.startsWith("/en/");
  if (isEn) {
    document.documentElement.lang = "en";
    document.title = "Page Not Found | Arizki Putra Rahman";

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText("nf-chip-txt", "ERROR 404 · SIGNAL LOST");
    setText("nf-title", "This Route Isn't on the Map.");
    setText("nf-sub", "The address you opened may be mistyped, moved, or no longer exists.");
    setText("nf-primary-txt", "Back to Home");
    setText("nf-secondary", "Versi Indonesia");
    setText("nf-hint", "Move cursor or tap anywhere to interact with the 3D lattice");

    const primary = document.getElementById("nf-primary");
    if (primary instanceof HTMLAnchorElement) primary.href = "/en/";
    const secondary = document.getElementById("nf-secondary");
    if (secondary instanceof HTMLAnchorElement) secondary.href = "/";
    const brand = document.getElementById("nf-brand");
    if (brand instanceof HTMLAnchorElement) brand.href = "/en/";

    const quickNav = document.getElementById("nf-quick");
    if (quickNav) {
      quickNav.setAttribute("aria-label", "Quick navigation");
      quickNav.querySelectorAll("a[data-route]").forEach((link) => {
        if (!(link instanceof HTMLAnchorElement)) return;
        const route = link.getAttribute("data-route");
        const enLabel = link.getAttribute("data-en");
        if (route) link.href = `/en${route}`;
        if (enLabel) link.textContent = enLabel;
      });
    }
  }

  // 2. 3D Geodesic Lattice Canvas
  const canvas = document.getElementById("nf-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const container = canvas.parentElement || document.body;

  // Helpers: normalize 3D vector
  const norm = (v) => {
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
  };

  // Build regular icosahedron (12 vertices, 20 faces)
  const buildIcosahedron = () => {
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const verts = rawVerts.map(norm);
    const faces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];
    return { verts, faces };
  };

  // Build unique edges list from triangular faces
  const facesToEdges = (faces) => {
    const seen = new Set();
    const edges = [];
    for (const [a, b, c] of faces) {
      const pairs = [[a, b], [b, c], [c, a]];
      for (const [i, j] of pairs) {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          edges.push([i, j]);
        }
      }
    }
    return edges;
  };

  // Subdivide icosahedron once -> geodesic sphere (42 vertices, 120 edges)
  const buildGeodesic = () => {
    const { verts, faces } = buildIcosahedron();
    const outVerts = verts.slice();
    const midCache = new Map();

    const getMid = (i, j) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      const cached = midCache.get(key);
      if (cached !== undefined) return cached;
      const a = outVerts[i];
      const b = outVerts[j];
      const mid = norm([(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5]);
      const idx = outVerts.push(mid) - 1;
      midCache.set(key, idx);
      return idx;
    };

    const outFaces = [];
    for (const [a, b, c] of faces) {
      const ab = getMid(a, b);
      const bc = getMid(b, c);
      const ca = getMid(c, a);
      outFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    return { verts: outVerts, edges: facesToEdges(outFaces) };
  };

  const outerGeo = buildGeodesic();
  const innerBase = buildIcosahedron();
  const innerGeo = { verts: innerBase.verts, edges: facesToEdges(innerBase.faces) };

  // Deterministic-feeling random spherical shell particle constellation
  const createParticles = (count) => {
    const list = [];
    for (let i = 0; i < count; i += 1) {
      const theta = Math.acos(1 - 2 * Math.random());
      const phi = Math.random() * Math.PI * 2;
      const radius = 1.25 + Math.random() * 1.1;
      list.push({
        theta,
        phi,
        radius,
        speed: (0.04 + Math.random() * 0.1) * (Math.random() < 0.5 ? 1 : -1),
        wobble: Math.random() * Math.PI * 2,
        size: 1.0 + Math.random() * 1.9,
        gold: i % 3 === 0,
      });
    }
    return list;
  };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];

  const resize = () => {
    const rect = container.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 768 ? 55 : 105;
    if (particles.length !== targetCount) {
      particles = createParticles(targetCount);
    }
  };

  resize();

  // Rotation & interaction state
  let yaw = 0.45;
  let pitch = 0.25;
  let targetYaw = 0.45;
  let targetPitch = 0.25;
  let pointerYawOffset = 0;
  let pointerPitchOffset = 0;
  let time = 0;
  let lastTs = performance.now();
  let rafId = 0;
  let running = true;

  // Expanding shockwave pulses triggered on click/tap
  const pulses = [];
  let impulse = 0;

  const rotatePoint = (x, y, z, rx, ry, rz) => {
    // Rotate Y
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    // Rotate X
    const cx = Math.cos(rx);
    const sx = Math.sin(rx);
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    // Rotate Z
    const cz = Math.cos(rz);
    const sz = Math.sin(rz);
    const x3 = x1 * cz - y2 * sz;
    const y3 = x1 * sz + y2 * cz;
    return [x3, y3, z2];
  };

  const project = (x, y, z, centerX, centerY, radiusPx, fov) => {
    const scale = fov / (fov + z);
    return {
      sx: centerX + x * radiusPx * scale,
      sy: centerY + y * radiusPx * scale,
      z,
      scale,
    };
  };

  const renderFrame = (dt) => {
    time += dt;
    impulse *= Math.pow(0.08, dt);

    // Smooth auto-rotation combined with pointer easing
    const autoYaw = time * 0.22;
    const autoPitch = Math.sin(time * 0.17) * 0.26;
    targetYaw = autoYaw + pointerYawOffset;
    targetPitch = autoPitch + pointerPitchOffset;
    yaw += (targetYaw - yaw) * 0.06;
    pitch += (targetPitch - pitch) * 0.06;

    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const radiusPx = Math.min(width, height) * (width < 640 ? 0.36 : 0.33);
    const fov = 3.2;

    // 1. Project & breathe outer geodesic sphere
    const outerPts = outerGeo.verts.map((v, i) => {
      const wave = Math.sin(time * 1.8 + v[0] * 3.1 + v[1] * 2.4 + i * 0.15) * 0.032;
      const r = 1.0 + wave + impulse * (0.14 + 0.05 * Math.sin(i * 1.7 + time * 12));
      const [rx, ry, rz] = rotatePoint(v[0] * r, v[1] * r, v[2] * r, pitch, yaw, time * 0.06);
      return project(rx, ry, rz, cx, cy, radiusPx, fov);
    });

    // 2. Project inner counter-rotating amber core
    const innerPts = innerGeo.verts.map((v, i) => {
      const r = 0.48 + impulse * 0.09 + Math.sin(time * 2.5 + i) * 0.015;
      const [rx, ry, rz] = rotatePoint(
        v[0] * r,
        v[1] * r,
        v[2] * r,
        -pitch * 1.35 + time * 0.28,
        -yaw * 1.55,
        -time * 0.19
      );
      return project(rx, ry, rz, cx, cy, radiusPx, fov);
    });

    // 3. Project orbiting particle constellation
    const pPts = particles.map((p) => {
      const phi = p.phi + time * p.speed;
      const theta = p.theta + Math.sin(time * 0.35 + p.wobble) * 0.06;
      const r = p.radius + impulse * 0.22;
      const px = r * Math.sin(theta) * Math.cos(phi);
      const py = r * Math.cos(theta);
      const pz = r * Math.sin(theta) * Math.sin(phi);
      const [rx, ry, rz] = rotatePoint(px, py, pz, pitch * 0.45, yaw * 0.45, 0);
      const proj = project(rx, ry, rz, cx, cy, radiusPx, fov);
      return { ...proj, size: p.size, gold: p.gold };
    });

    // Subtle radial halo behind core
    const halo = ctx.createRadialGradient(cx, cy, radiusPx * 0.05, cx, cy, radiusPx * 1.35);
    halo.addColorStop(0, "rgba(232, 195, 126, 0.12)");
    halo.addColorStop(0.45, "rgba(56, 189, 248, 0.07)");
    halo.addColorStop(1, "rgba(8, 17, 31, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radiusPx * 1.35, 0, Math.PI * 2);
    ctx.fill();

    // Draw dynamic particle proximity lines
    ctx.lineWidth = 0.8;
    const maxDistSq = Math.pow(radiusPx * 0.42, 2);
    for (let i = 0; i < pPts.length; i += 1) {
      const a = pPts[i];
      if (a.z > 1.2) continue;
      for (let j = i + 1; j < pPts.length; j += 1) {
        const b = pPts[j];
        if (b.z > 1.2) continue;
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dSq = dx * dx + dy * dy;
        if (dSq < maxDistSq) {
          const proximity = 1 - dSq / maxDistSq;
          const depthAlpha = Math.max(0.05, (1.2 - (a.z + b.z) * 0.5) * 0.4);
          const alpha = proximity * depthAlpha * 0.55;
          ctx.strokeStyle =
            a.gold || b.gold
              ? `rgba(232, 195, 126, ${alpha.toFixed(3)})`
              : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    // Draw outer geodesic wireframe edges (cyan -> amber blend by depth)
    for (let i = 0; i < outerGeo.edges.length; i += 1) {
      const [ia, ib] = outerGeo.edges[i];
      const a = outerPts[ia];
      const b = outerPts[ib];
      const avgZ = (a.z + b.z) * 0.5;
      const t = Math.max(0, Math.min(1, (1.15 - avgZ) / 2.2));
      const rCol = Math.round(56 + (232 - 56) * t * 0.65);
      const gCol = Math.round(189 + (195 - 189) * t * 0.65);
      const bCol = Math.round(248 + (126 - 248) * t * 0.65);
      const alpha = 0.08 + t * 0.36 + impulse * 0.14;
      ctx.lineWidth = 0.75 + t * 0.9;
      ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${Math.min(0.8, alpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // Draw inner amber-gold core wireframe
    for (let i = 0; i < innerGeo.edges.length; i += 1) {
      const [ia, ib] = innerGeo.edges[i];
      const a = innerPts[ia];
      const b = innerPts[ib];
      const avgZ = (a.z + b.z) * 0.5;
      const t = Math.max(0, Math.min(1, (0.6 - avgZ) / 1.2));
      const alpha = 0.22 + t * 0.48 + impulse * 0.2;
      ctx.lineWidth = 1.0 + t * 1.1;
      ctx.strokeStyle =
        i % 4 === 0
          ? `rgba(217, 169, 78, ${Math.min(0.95, alpha).toFixed(3)})`
          : `rgba(232, 195, 126, ${Math.min(0.95, alpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // Additive glow pass for depth-sorted vertices & particles
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    const nodes = [];
    for (const p of outerPts) nodes.push({ sx: p.sx, sy: p.sy, z: p.z, r: 2.2 * p.scale, kind: "outer" });
    for (const p of innerPts) nodes.push({ sx: p.sx, sy: p.sy, z: p.z, r: 2.8 * p.scale, kind: "inner" });
    for (const p of pPts) nodes.push({ sx: p.sx, sy: p.sy, z: p.z, r: p.size * p.scale, kind: p.gold ? "pgold" : "pcyan" });
    nodes.sort((a, b) => b.z - a.z);

    for (const n of nodes) {
      const depth = Math.max(0.15, Math.min(1, (1.8 - n.z) / 2.6));
      const haloR = n.kind === "inner" ? n.r * 5.2 : n.kind === "outer" ? n.r * 4.2 : n.r * 3.0;
      const isGold = n.kind === "inner" || n.kind === "pgold";
      const glow = ctx.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, haloR);
      if (isGold) {
        glow.addColorStop(0, `rgba(232, 195, 126, ${(0.75 * depth).toFixed(3)})`);
        glow.addColorStop(0.35, `rgba(217, 169, 78, ${(0.28 * depth).toFixed(3)})`);
        glow.addColorStop(1, "rgba(217, 169, 78, 0)");
      } else {
        glow.addColorStop(0, `rgba(186, 230, 253, ${(0.7 * depth).toFixed(3)})`);
        glow.addColorStop(0.35, `rgba(56, 189, 248, ${(0.26 * depth).toFixed(3)})`);
        glow.addColorStop(1, "rgba(56, 189, 248, 0)");
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, haloR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Interactive expanding shockwave rings
    for (let i = pulses.length - 1; i >= 0; i -= 1) {
      const pl = pulses[i];
      pl.age += dt;
      const progress = pl.age / pl.maxAge;
      if (progress >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - progress, 3);
      const rad = 16 + ease * Math.min(width, height) * 0.42;
      const alpha = (1 - progress) * 0.65;
      ctx.lineWidth = 2.2 * (1 - progress * 0.6);
      ctx.strokeStyle =
        i % 2 === 0
          ? `rgba(232, 195, 126, ${alpha.toFixed(3)})`
          : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pl.x, pl.y, rad, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  };

  // Interactive pointer tracking & shockwave trigger
  const updatePointer = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    pointerYawOffset = nx * 1.1;
    pointerPitchOffset = ny * 0.85;
  };

  const triggerPulse = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    pulses.push({
      x: clientX - rect.left,
      y: clientY - rect.top,
      age: 0,
      maxAge: 0.95,
    });
    if (pulses.length > 6) pulses.shift();
    impulse = Math.min(1.0, impulse + 0.72);
  };

  if (reducedMotion) {
    renderFrame(0);
    window.addEventListener("resize", () => {
      resize();
      renderFrame(0);
    });
    return;
  }

  window.addEventListener("pointermove", (e) => updatePointer(e.clientX, e.clientY), { passive: true });
  container.addEventListener(
    "pointerdown",
    (e) => {
      updatePointer(e.clientX, e.clientY);
      triggerPulse(e.clientX, e.clientY);
    },
    { passive: true }
  );

  window.addEventListener("resize", resize);

  const loop = (ts) => {
    if (!running) return;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    renderFrame(dt);
    rafId = window.requestAnimationFrame(loop);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (!running) {
      running = true;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }
  });

  lastTs = performance.now();
  rafId = window.requestAnimationFrame(loop);
})();
