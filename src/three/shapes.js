// Point-cloud shapes the particle field morphs between.
// Every generator returns a Float32Array of exactly n * 3 values, centred on the origin,
// roughly 5 units across.

function rng(seed) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function make(n, seed, fill) {
  const out = new Float32Array(n * 3);
  const r = rng(seed);
  const g = () => (r() + r() + r() - 1.5) / 1.5; // soft gaussian in -1..1
  let i = 0;
  const put = (x, y, z) => {
    if (i >= n) return;
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
    i += 1;
  };
  fill(put, r, g, n);
  // fill any remainder with a soft halo so counts always match
  while (i < n) {
    const a = r() * Math.PI * 2;
    const b = Math.acos(2 * r() - 1);
    const rad = 2.6 + r() * 2;
    put(rad * Math.sin(b) * Math.cos(a), rad * Math.cos(b), rad * Math.sin(b) * Math.sin(a));
  }
  return out;
}

// helpers -----------------------------------------------------------------
function rectEdge(put, r, cx, cy, w, h, z, count, jit = 0.02) {
  const per = 2 * (w + h);
  for (let k = 0; k < count; k += 1) {
    let d = r() * per;
    let x;
    let y;
    if (d < w) { x = cx - w / 2 + d; y = cy + h / 2; } else if ((d -= w) < h) { x = cx + w / 2; y = cy + h / 2 - d; } else if ((d -= h) < w) { x = cx + w / 2 - d; y = cy - h / 2; } else { d -= w; x = cx - w / 2; y = cy - h / 2 + d; }
    put(x + (r() - 0.5) * jit, y + (r() - 0.5) * jit, z + (r() - 0.5) * jit);
  }
}
function rectFill(put, r, cx, cy, w, h, z, count, jit = 0.02) {
  for (let k = 0; k < count; k += 1) put(cx + (r() - 0.5) * w, cy + (r() - 0.5) * h, z + (r() - 0.5) * jit);
}
function blob(put, r, g, cx, cy, cz, rad, count) {
  for (let k = 0; k < count; k += 1) put(cx + g() * rad, cy + g() * rad, cz + g() * rad);
}
function segment(put, r, a, b, count, jit = 0.03) {
  for (let k = 0; k < count; k += 1) {
    const t = r();
    put(a[0] + (b[0] - a[0]) * t + (r() - 0.5) * jit, a[1] + (b[1] - a[1]) * t + (r() - 0.5) * jit, a[2] + (b[2] - a[2]) * t + (r() - 0.5) * jit);
  }
}

// shapes ------------------------------------------------------------------
export const SHAPES = {
  // globe with a thin orbital ring
  sphere: (n) => make(n, 1, (put, r) => {
    const sp = Math.floor(n * 0.84);
    for (let i = 0; i < sp; i += 1) {
      const y = 1 - (i / (sp - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      const R = 2.1 + (r() - 0.5) * 0.03;
      put(Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R);
    }
    for (let i = sp; i < n; i += 1) {
      const a = r() * Math.PI * 2;
      const R = 2.9 + (r() - 0.5) * 0.18;
      put(Math.cos(a) * R, (r() - 0.5) * 0.03, Math.sin(a) * R);
    }
  }),

  // who I am: a double helix
  helix: (n) => make(n, 2, (put, r, g) => {
    const turns = 2.6;
    const H = 5.4;
    const R = 1.05;
    for (let i = 0; i < n; i += 1) {
      const t = r();
      const ang = t * turns * Math.PI * 2;
      const y = (t - 0.5) * H;
      if (i % 10 < 7) {
        const s = i % 2 ? Math.PI : 0;
        put(Math.cos(ang + s) * R + g() * 0.06, y + g() * 0.06, Math.sin(ang + s) * R + g() * 0.06);
      } else {
        const step = Math.round(t * 34) / 34;
        const a2 = step * turns * Math.PI * 2;
        const u = r() * 2 - 1;
        put(Math.cos(a2) * R * u, (step - 0.5) * H, Math.sin(a2) * R * u);
      }
    }
  }),

  // the three roles: three linked spheres
  triad: (n) => make(n, 3, (put, r) => {
    const centers = [[0, 1.45, 0], [-1.6, -1.05, 0], [1.6, -1.05, 0]];
    const links = Math.floor(n * 0.12);
    for (let i = 0; i < n - links; i += 1) {
      const c = centers[i % 3];
      const a = r() * Math.PI * 2;
      const b = Math.acos(2 * r() - 1);
      const R = 0.95;
      put(c[0] + R * Math.sin(b) * Math.cos(a), c[1] + R * Math.cos(b), c[2] + R * Math.sin(b) * Math.sin(a));
    }
    for (let k = 0; k < 3; k += 1) segment(put, r, centers[k], centers[(k + 1) % 3], Math.floor(links / 3), 0.04);
  }),

  // frontend: three stacked browser windows
  ui: (n) => make(n, 4, (put, r) => {
    const per = Math.floor(n / 3);
    for (let L = 0; L < 3; L += 1) {
      const ox = (L - 1) * 0.55;
      const oy = (1 - L) * 0.38;
      const z = (L - 1) * 0.9;
      const w = 3.6;
      const h = 2.4;
      rectEdge(put, r, ox, oy, w, h, z, Math.floor(per * 0.3));
      rectFill(put, r, ox, oy + h / 2 - 0.17, w, 0.3, z, Math.floor(per * 0.12));
      rectFill(put, r, ox - 0.55, oy + 0.35, 2.1, 0.75, z, Math.floor(per * 0.2), 0.02);
      for (let c = 0; c < 3; c += 1) rectEdge(put, r, ox - 1.15 + c * 1.15, oy - 0.65, 0.95, 0.7, z, Math.floor(per * 0.08));
      rectFill(put, r, ox + 1.2, oy + 0.55, 0.7, 0.12, z, Math.floor(per * 0.05));
      rectFill(put, r, ox + 1.2, oy + 0.25, 0.7, 0.12, z, Math.floor(per * 0.05));
    }
  }),

  // backend: a service graph on an icosahedron
  graph: (n) => make(n, 5, (put, r, g) => {
    const p = (1 + Math.sqrt(5)) / 2;
    const raw = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]];
    const k = 2.1 / Math.hypot(1, p);
    const v = raw.map((a) => a.map((x) => x * k));
    const edges = [];
    for (let a = 0; a < 12; a += 1) for (let b = a + 1; b < 12; b += 1) if (Math.abs(Math.hypot(raw[a][0] - raw[b][0], raw[a][1] - raw[b][1], raw[a][2] - raw[b][2]) - 2) < 0.01) edges.push([a, b]);
    const nodeCount = Math.floor(n * 0.3);
    for (let i = 0; i < nodeCount; i += 1) { const c = v[i % 12]; blob(put, r, g, c[0], c[1], c[2], 0.16, 1); }
    blob(put, r, g, 0, 0, 0, 0.45, Math.floor(n * 0.08));
    const per = Math.floor((n * 0.6) / edges.length);
    edges.forEach(([a, b]) => segment(put, r, v[a], v[b], per, 0.03));
  }),

  // payments: a card
  card: (n) => make(n, 6, (put, r, g) => {
    const W = 4.4;
    const H = 2.75;
    rectEdge(put, r, 0, 0, W, H, 0, Math.floor(n * 0.24), 0.03);
    rectFill(put, r, 0, 0, W, H, 0, Math.floor(n * 0.14), 0.05);
    rectFill(put, r, -1.35, 0.35, 0.7, 0.52, 0.02, Math.floor(n * 0.1));
    rectEdge(put, r, -1.35, 0.35, 0.7, 0.52, 0.03, Math.floor(n * 0.04));
    for (let gI = 0; gI < 4; gI += 1) for (let d = 0; d < 4; d += 1) blob(put, r, g, -1.65 + gI * 1.05 + d * 0.2, -0.4, 0.02, 0.035, Math.floor(n * 0.016));
    rectFill(put, r, -1.0, -0.95, 1.9, 0.08, 0.02, Math.floor(n * 0.05));
    for (let c = 0; c < 2; c += 1) {
      const cx = 1.35 + c * 0.38;
      const cnt = Math.floor(n * 0.04);
      for (let k = 0; k < cnt; k += 1) { const a = r() * Math.PI * 2; const R = 0.3 * Math.sqrt(r()); put(cx + Math.cos(a) * R, -0.85 + Math.sin(a) * R, 0.02); }
    }
    for (let k = 0; k < 3; k += 1) {
      const cnt = Math.floor(n * 0.012);
      for (let j = 0; j < cnt; j += 1) { const a = -0.7 + r() * 1.4; const R = 0.18 + k * 0.12; put(-0.75 + Math.cos(a) * R, 0.35 + Math.sin(a) * R, 0.02); }
    }
  }),

  // data: stacked database cylinders
  database: (n) => make(n, 7, (put, r) => {
    const R = 1.55;
    const h = 0.8;
    const ys = [1.05, 0, -1.05];
    ys.forEach((cy) => {
      const per = Math.floor(n / 3);
      for (let i = 0; i < per; i += 1) {
        const a = r() * Math.PI * 2;
        const m = r();
        if (m < 0.5) put(Math.cos(a) * R, cy + (r() - 0.5) * h, Math.sin(a) * R);
        else if (m < 0.8) put(Math.cos(a) * R, cy + (r() < 0.5 ? h / 2 : -h / 2), Math.sin(a) * R);
        else { const rr = R * Math.sqrt(r()); put(Math.cos(a) * rr, cy + h / 2, Math.sin(a) * rr); }
      }
    });
  }),

  // cloud: union of spheres with a flat base
  cloud: (n) => make(n, 8, (put, r) => {
    const S = [[-1.3, -0.15, 0, 0.95], [0, 0.35, 0, 1.25], [1.3, -0.1, 0, 1.0], [0.55, -0.45, 0.45, 0.85], [-0.6, -0.45, -0.35, 0.85]];
    let made = 0;
    let guard = 0;
    while (made < n && guard < n * 20) {
      guard += 1;
      const s = S[Math.floor(r() * S.length)];
      const a = r() * Math.PI * 2;
      const b = Math.acos(2 * r() - 1);
      const x = s[0] + s[3] * Math.sin(b) * Math.cos(a);
      const y = s[1] + s[3] * Math.cos(b);
      const z = s[2] + s[3] * Math.sin(b) * Math.sin(a);
      if (y < -0.95) continue;
      let inside = false;
      for (let j = 0; j < S.length; j += 1) {
        const o = S[j];
        if (o !== s && Math.hypot(x - o[0], y - o[1], z - o[2]) < o[3] * 0.97) { inside = true; break; }
      }
      if (inside) continue;
      put(x, y, z);
      made += 1;
    }
  }),

  // devops: the CI/CD infinity loop
  infinity: (n) => make(n, 9, (put, r, g) => {
    const a = 2.7;
    for (let i = 0; i < n; i += 1) {
      const t = r() * Math.PI * 2;
      const d = 1 + Math.sin(t) ** 2;
      const x = (a * Math.cos(t)) / d;
      const y = (a * Math.sin(t) * Math.cos(t)) / d;
      put(x + g() * 0.2, y + g() * 0.2, g() * 0.2);
    }
  }),

  // AI: a layered neural network
  neural: (n) => make(n, 10, (put, r, g) => {
    const xs = [-2.6, -1.3, 0, 1.3, 2.6];
    const counts = [3, 5, 6, 5, 3];
    const nodes = xs.map((x, li) => Array.from({ length: counts[li] }, (_, k) => [x, (k - (counts[li] - 1) / 2) * 0.72, (r() - 0.5) * 0.9]));
    const edges = [];
    for (let l = 0; l < xs.length - 1; l += 1) nodes[l].forEach((a) => nodes[l + 1].forEach((b) => edges.push([a, b])));
    const all = nodes.flat();
    const nodeCount = Math.floor(n * 0.38);
    for (let i = 0; i < nodeCount; i += 1) { const c = all[i % all.length]; blob(put, r, g, c[0], c[1], c[2], 0.11, 1); }
    const per = Math.floor((n * 0.62) / edges.length);
    edges.forEach(([a, b]) => segment(put, r, a, b, per, 0.015));
  }),

  // delivery loop: a ring with six stations
  torus: (n) => make(n, 11, (put, r, g) => {
    const R = 2.25;
    const ringCount = Math.floor(n * 0.78);
    for (let i = 0; i < ringCount; i += 1) {
      const u = r() * Math.PI * 2;
      const v = r() * Math.PI * 2;
      const rr = 0.16;
      put((R + rr * Math.cos(v)) * Math.cos(u), rr * Math.sin(v), (R + rr * Math.cos(v)) * Math.sin(u));
    }
    for (let k = 0; k < 6; k += 1) {
      const u = (k / 6) * Math.PI * 2;
      blob(put, r, g, Math.cos(u) * R, 0, Math.sin(u) * R, 0.28, Math.floor((n * 0.22) / 6));
    }
  }),

  // work: a spiral galaxy
  galaxy: (n) => make(n, 12, (put, r, g) => {
    const arms = 3;
    for (let i = 0; i < n; i += 1) {
      const rad = Math.pow(r(), 0.7) * 5.2;
      const arm = (i % arms) * ((Math.PI * 2) / arms);
      const ang = arm + rad * 0.85 + g() * (0.5 / (rad + 0.4));
      put(Math.cos(ang) * rad + g() * 0.12, g() * 0.18 * (1.2 - rad / 6), Math.sin(ang) * rad + g() * 0.12);
    }
  }),

  // journey: a rising spiral with milestones
  climb: (n) => make(n, 13, (put, r, g) => {
    const path = Math.floor(n * 0.74);
    for (let i = 0; i < path; i += 1) {
      const t = r();
      const ang = t * Math.PI * 2 * 2.2;
      const rad = 0.6 + t * 1.6;
      put(Math.cos(ang) * rad + g() * 0.05, (t - 0.5) * 4.8 + g() * 0.05, Math.sin(ang) * rad + g() * 0.05);
    }
    for (let k = 0; k < 6; k += 1) {
      const t = k / 5;
      const ang = t * Math.PI * 2 * 2.2;
      const rad = 0.6 + t * 1.6;
      blob(put, r, g, Math.cos(ang) * rad, (t - 0.5) * 4.8, Math.sin(ang) * rad, 0.14 + t * 0.12, Math.floor((n * 0.26) / 6));
    }
  }),

  // under pressure: a terminal window
  terminal: (n) => make(n, 14, (put, r, g) => {
    const W = 4.8;
    const H = 3.2;
    rectEdge(put, r, 0, 0, W, H, 0, Math.floor(n * 0.22), 0.03);
    rectFill(put, r, 0, H / 2 - 0.18, W, 0.34, 0, Math.floor(n * 0.1));
    [0, 1, 2].forEach((k) => blob(put, r, g, -W / 2 + 0.3 + k * 0.25, H / 2 - 0.18, 0.03, 0.05, Math.floor(n * 0.012)));
    const lens = [2.6, 1.9, 3.4, 1.2, 2.9, 2.2, 3.7, 1.6];
    const per = Math.floor((n * 0.6) / lens.length);
    lens.forEach((len, k) => rectFill(put, r, -W / 2 + 0.35 + len / 2, H / 2 - 0.65 - k * 0.32, len, 0.09, 0, per));
  }),

  // contact: a signal radiating out
  rings: (n) => make(n, 15, (put, r, g) => {
    const radii = [0.55, 1.05, 1.65, 2.3, 3.0];
    const total = radii.reduce((s, x) => s + x, 0);
    blob(put, r, g, 0, 0, 0, 0.28, Math.floor(n * 0.08));
    radii.forEach((R) => {
      const cnt = Math.floor((n * 0.92 * R) / total);
      for (let i = 0; i < cnt; i += 1) {
        const a = r() * Math.PI * 2;
        put(Math.cos(a) * (R + g() * 0.04), Math.sin(a) * (R + g() * 0.04), g() * 0.06);
      }
    });
  }),

  // before the intro: scattered dust
  scatter: (n) => make(n, 16, (put, r) => {
    for (let i = 0; i < n; i += 1) {
      const a = r() * Math.PI * 2;
      const b = Math.acos(2 * r() - 1);
      const rad = 6 + r() * 10;
      put(rad * Math.sin(b) * Math.cos(a), rad * Math.cos(b), rad * Math.sin(b) * Math.sin(a));
    }
  }),
};

// Scene presets. x/y are fractions of the visible half-width/height.
// wobble: sway around ry instead of spinning. op: opacity.
// On phones: my = vertical position, ms = extra scale, mop = opacity.
export const SCENES = {
  intro: { shape: 'scatter', x: 0, y: 0, s: 1, rx: 0, spin: 0.02, a: '#39d6ff', b: '#ffb547', op: 0.6 },
  globe: { shape: 'sphere', x: 0.46, y: 0.02, s: 1, rx: 0.38, spin: 0.12, a: '#39d6ff', b: '#ffb547', op: 1, my: 0.36, mop: 0.55 },
  who: { shape: 'helix', x: 0.6, y: 0, s: 1, rx: 0.2, spin: 0.32, a: '#ffb547', b: '#ff5a1f', op: 0.7, mop: 0.25 },
  roles: { shape: 'triad', x: 0, y: 0, s: 1.25, rx: 0.1, spin: 0.08, a: '#39d6ff', b: '#ff7a1a', op: 0.38, mop: 0.22 },
  'skill-frontend': { shape: 'ui', my: 0.44, ms: 0.62, x: 0.5, y: 0, s: 1, rx: 0.12, ry: -0.5, wobble: true, a: '#39d6ff', b: '#a78bfa', op: 0.9 },
  'skill-backend': { shape: 'graph', my: 0.44, ms: 0.62, x: 0.5, y: 0, s: 1, rx: 0.3, spin: 0.22, a: '#7c9cff', b: '#39d6ff', op: 0.9 },
  'skill-fintech': { shape: 'card', my: 0.44, ms: 0.62, x: 0.5, y: 0, s: 1, rx: 0.3, ry: -0.55, wobble: true, a: '#ffb547', b: '#ff7a1a', op: 0.95 },
  'skill-data': { shape: 'database', my: 0.44, ms: 0.62, x: 0.5, y: 0, s: 1, rx: 0.42, spin: 0.25, a: '#5eead4', b: '#39d6ff', op: 0.9 },
  'skill-cloud': { shape: 'cloud', my: 0.44, ms: 0.62, x: 0.5, y: 0, s: 1.05, rx: 0.12, ry: 0, wobble: true, a: '#60a5fa', b: '#e0f2fe', op: 0.85 },
  'skill-devops': { shape: 'infinity', my: 0.44, ms: 0.62, x: 0.5, y: 0, s: 1, rx: 0.35, ry: 0, wobble: true, a: '#ff7a1a', b: '#ffb547', op: 0.95 },
  'skill-ai': { shape: 'neural', my: 0.44, ms: 0.62, x: 0.5, y: 0, s: 1, rx: 0.15, ry: -0.55, wobble: true, a: '#c084fc', b: '#39d6ff', op: 0.95 },
  stack: { shape: 'galaxy', x: 0, y: 0.1, s: 1.35, rx: 1.05, spin: 0.04, a: '#39d6ff', b: '#c084fc', op: 0.2, mop: 0.14 },
  delivery: { shape: 'torus', x: 0.36, y: 0, s: 1.05, rx: 1.2, spin: 0.14, a: '#ffb547', b: '#39d6ff', op: 0.5, mop: 0.14 },
  work: { shape: 'galaxy', x: 0, y: -0.15, s: 1.2, rx: 0.95, spin: 0.05, a: '#39d6ff', b: '#ff7a1a', op: 0.32, mop: 0.22 },
  journey: { shape: 'climb', x: 0.58, y: 0, s: 0.85, rx: 0.15, spin: 0.2, a: '#ffb547', b: '#39d6ff', op: 0.55, mop: 0.18 },
  proof: { shape: 'terminal', x: 0, y: 0, s: 1.45, rx: 0.08, ry: 0, wobble: true, a: '#22c55e', b: '#39d6ff', op: 0.22, mop: 0.15 },
  beyond: { shape: 'sphere', x: -0.55, y: 0, s: 0.85, rx: 0.38, spin: 0.1, a: '#a78bfa', b: '#39d6ff', op: 0.55, mop: 0.2 },
  contact: { shape: 'rings', x: 0, y: 0.05, s: 1.3, rx: 0, ry: 0, wobble: true, a: '#ffb547', b: '#ff7a1a', op: 0.75, mop: 0.4 },
};
