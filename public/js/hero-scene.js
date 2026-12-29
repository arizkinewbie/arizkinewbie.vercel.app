/**
 * Subtle 3D Geodesic Neural-Lattice for Homepage Hero (arizkinewbie.com).
 * Zero dependencies, strict-CSP safe, pauses automatically offscreen & respects reduced motion.
 */
(() => {
  if (typeof window === "undefined") return;
  if (window.__heroSceneInitialized) return;
  window.__heroSceneInitialized = true;
  window.__heroSceneActive = false;

  const canvas = document.getElementById("hero-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const heroEl = canvas.closest(".hero") || canvas.parentElement || document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const norm = (v) => {
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
  };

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

  const createParticles = (count) => {
    const list = [];
    for (let i = 0; i < count; i += 1) {
      const theta = Math.acos(1 - 2 * Math.random());
      const phi = Math.random() * Math.PI * 2;
      const radius = 1.2 + Math.random() * 1.1;
      list.push({
        theta,
        phi,
        radius,
        speed: (0.025 + Math.random() * 0.055) * (Math.random() < 0.5 ? 1 : -1),
        wobble: Math.random() * Math.PI * 2,
        size: 0.9 + Math.random() * 1.5,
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
    const rect = heroEl.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width >= 768 ? 68 : 28;
    if (particles.length !== targetCount) {
      particles = createParticles(targetCount);
    }
  };

  resize();

  let yaw = 0.52;
  let pitch = 0.22;
  let pointerYawOffset = 0;
  let pointerPitchOffset = 0;
  let time = 0;
  let lastTs = performance.now();
  let rafId = 0;
  let inView = true;
  let running = false;

  const rotatePoint = (x, y, z, rx, ry, rz) => {
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    const cx = Math.cos(rx);
    const sx = Math.sin(rx);
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    const cz = Math.cos(rz);
    const sz = Math.sin(rz);
    return [x1 * cz - y2 * sz, x1 * sz + y2 * cz, z2];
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

    const autoYaw = time * 0.1;
    const autoPitch = Math.sin(time * 0.09) * 0.18;
    const targetYaw = autoYaw + pointerYawOffset;
    const targetPitch = autoPitch + pointerPitchOffset;
    yaw += (targetYaw - yaw) * 0.04;
    pitch += (targetPitch - pitch) * 0.04;

    ctx.clearRect(0, 0, width, height);

    let cx = width * 0.77;
    let cy = height * 0.52;
    let radiusPx = Math.min(width * 0.24, height * 0.42);
    let opacityScale = 0.88;

    if (width < 640) {
      cx = width * 0.74;
      cy = height * 0.26;
      radiusPx = width * 0.38;
      opacityScale = 0.46;
    } else if (width < 1024) {
      cx = width * 0.78;
      cy = height * 0.44;
      radiusPx = Math.min(width * 0.3, height * 0.36);
      opacityScale = 0.72;
    }

    const fov = 3.25;

    const outerPts = outerGeo.verts.map((v, i) => {
      const wave = Math.sin(time * 1.15 + v[0] * 2.6 + v[1] * 2.1 + i * 0.12) * 0.022;
      const r = 1.0 + wave;
      const [rx, ry, rz] = rotatePoint(v[0] * r, v[1] * r, v[2] * r, pitch, yaw, time * 0.03);
      return project(rx, ry, rz, cx, cy, radiusPx, fov);
    });

    const innerPts = innerGeo.verts.map((v, i) => {
      const r = 0.46 + Math.sin(time * 1.4 + i) * 0.01;
      const [rx, ry, rz] = rotatePoint(
        v[0] * r,
        v[1] * r,
        v[2] * r,
        -pitch * 1.15 + time * 0.12,
        -yaw * 1.25,
        -time * 0.08
      );
      return project(rx, ry, rz, cx, cy, radiusPx, fov);
    });

    const pPts = particles.map((p) => {
      const phi = p.phi + time * p.speed;
      const theta = p.theta + Math.sin(time * 0.25 + p.wobble) * 0.04;
      const px = p.radius * Math.sin(theta) * Math.cos(phi);
      const py = p.radius * Math.cos(theta);
      const pz = p.radius * Math.sin(theta) * Math.sin(phi);
      const [rx, ry, rz] = rotatePoint(px, py, pz, pitch * 0.35, yaw * 0.35, 0);
      const proj = project(rx, ry, rz, cx, cy, radiusPx, fov);
      return { ...proj, size: p.size, gold: p.gold };
    });

    // Subtle warm-amber / sky radial glow behind the lattice
    const halo = ctx.createRadialGradient(cx, cy, radiusPx * 0.08, cx, cy, radiusPx * 1.38);
    halo.addColorStop(0, `rgba(232, 195, 126, ${(0.1 * opacityScale).toFixed(3)})`);
    halo.addColorStop(0.5, `rgba(56, 189, 248, ${(0.055 * opacityScale).toFixed(3)})`);
    halo.addColorStop(1, "rgba(8, 17, 31, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radiusPx * 1.38, 0, Math.PI * 2);
    ctx.fill();

    // Gentle proximity filaments between foreground orbiting particles
    ctx.lineWidth = 0.7;
    const maxDistSq = Math.pow(radiusPx * 0.44, 2);
    for (let i = 0; i < pPts.length; i += 1) {
      const a = pPts[i];
      if (a.z > 1.15) continue;
      for (let j = i + 1; j < pPts.length; j += 1) {
        const b = pPts[j];
        if (b.z > 1.15) continue;
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dSq = dx * dx + dy * dy;
        if (dSq < maxDistSq) {
          const proximity = 1 - dSq / maxDistSq;
          const depthAlpha = Math.max(0.08, (1.15 - (a.z + b.z) * 0.5) * 0.35);
          const alpha = Math.min(0.22, proximity * depthAlpha) * opacityScale;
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

    // Outer geodesic edges (amber + cool sky blend)
    for (let i = 0; i < outerGeo.edges.length; i += 1) {
      const [ia, ib] = outerGeo.edges[i];
      const a = outerPts[ia];
      const b = outerPts[ib];
      const avgZ = (a.z + b.z) * 0.5;
      const t = Math.max(0, Math.min(1, (1.15 - avgZ) / 2.2));
      const rCol = Math.round(56 + (232 - 56) * t * 0.7);
      const gCol = Math.round(189 + (195 - 189) * t * 0.7);
      const bCol = Math.round(248 + (126 - 248) * t * 0.7);
      const alpha = Math.min(0.36, 0.08 + t * 0.28) * opacityScale;
      ctx.lineWidth = 0.7 + t * 0.7;
      ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // Inner counter-rotating amber core
    for (let i = 0; i < innerGeo.edges.length; i += 1) {
      const [ia, ib] = innerGeo.edges[i];
      const a = innerPts[ia];
      const b = innerPts[ib];
      const avgZ = (a.z + b.z) * 0.5;
      const t = Math.max(0, Math.min(1, (0.6 - avgZ) / 1.2));
      const alpha = Math.min(0.46, 0.16 + t * 0.3) * opacityScale;
      ctx.lineWidth = 0.85 + t * 0.8;
      ctx.strokeStyle =
        i % 3 === 0
          ? `rgba(217, 169, 78, ${alpha.toFixed(3)})`
          : `rgba(232, 195, 126, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // Soft additive vertex glows
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    const nodes = [];
    for (const p of outerPts) nodes.push({ sx: p.sx, sy: p.sy, z: p.z, r: 1.9 * p.scale, kind: "outer" });
    for (const p of innerPts) nodes.push({ sx: p.sx, sy: p.sy, z: p.z, r: 2.3 * p.scale, kind: "inner" });
    for (const p of pPts) nodes.push({ sx: p.sx, sy: p.sy, z: p.z, r: p.size * p.scale, kind: p.gold ? "pgold" : "pcyan" });
    nodes.sort((a, b) => b.z - a.z);

    for (const n of nodes) {
      const depth = Math.max(0.15, Math.min(1, (1.8 - n.z) / 2.6)) * opacityScale;
      const haloR = n.kind === "inner" ? n.r * 4.6 : n.kind === "outer" ? n.r * 3.6 : n.r * 2.6;
      const isGold = n.kind === "inner" || n.kind === "pgold";
      const glow = ctx.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, haloR);
      if (isGold) {
        glow.addColorStop(0, `rgba(232, 195, 126, ${(0.58 * depth).toFixed(3)})`);
        glow.addColorStop(0.38, `rgba(217, 169, 78, ${(0.2 * depth).toFixed(3)})`);
        glow.addColorStop(1, "rgba(217, 169, 78, 0)");
      } else {
        glow.addColorStop(0, `rgba(186, 230, 253, ${(0.5 * depth).toFixed(3)})`);
        glow.addColorStop(0.38, `rgba(56, 189, 248, ${(0.18 * depth).toFixed(3)})`);
        glow.addColorStop(1, "rgba(56, 189, 248, 0)");
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, haloR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  if (reducedMotion) {
    renderFrame(0);
    window.__heroSceneActive = false;
    window.addEventListener("resize", () => {
      resize();
      renderFrame(0);
    });
    return;
  }

  const onPointerMove = (e) => {
    if (!running) return;
    const rect = heroEl.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    pointerYawOffset = Math.max(-1, Math.min(1, nx)) * 0.35;
    pointerPitchOffset = Math.max(-1, Math.min(1, ny)) * 0.28;
  };

  const loop = (ts) => {
    if (!running) return;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    renderFrame(dt);
    rafId = window.requestAnimationFrame(loop);
  };

  const syncRunningState = () => {
    const shouldRun = inView && !document.hidden;
    if (shouldRun && !running) {
      running = true;
      window.__heroSceneActive = true;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(loop);
    } else if (!shouldRun && running) {
      running = false;
      window.__heroSceneActive = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", syncRunningState);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;
        }
        syncRunningState();
      },
      { threshold: 0.01 }
    );
    io.observe(heroEl);
  }

  syncRunningState();
})();
