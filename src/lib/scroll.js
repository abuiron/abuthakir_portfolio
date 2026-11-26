import { prefersReduced } from './motion';

// One requestAnimationFrame loop for every scroll-driven effect on the page.
const jobs = new Set();
let started = false;
function loop() {
  jobs.forEach((j) => j());
  requestAnimationFrame(loop);
}
export function onFrame(fn) {
  jobs.add(fn);
  if (!started) {
    started = true;
    requestAnimationFrame(loop);
  }
  return () => jobs.delete(fn);
}

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// pin:  0 when the section's top reaches the top of the viewport, 1 when its bottom reaches the bottom.
// line: 0 when the top passes 65% of the viewport, 1 when the bottom does.
// pass: 0 when the top enters at the bottom, 1 when the bottom leaves at the top.
// exit: 0 while the top is at the top of the viewport, 1 once it has scrolled fully away.
export function rawProgress(el, mode = 'pin') {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  if (mode === 'line') return clamp01((vh * 0.65 - r.top) / r.height);
  if (mode === 'pass') return clamp01((vh - r.top) / (vh + r.height));
  if (mode === 'exit') return clamp01(-r.top / r.height);
  const total = r.height - vh;
  return total > 0 ? clamp01(-r.top / total) : 0;
}

// Calls cb(progress) with an eased (smoothed) progress whenever it changes.
export function scrub(el, cb, { mode = 'pin', smooth = 0.14 } = {}) {
  if (!el) return () => {};
  const k = prefersReduced() ? 1 : smooth;
  let cur = null;
  let last = -1;
  let lastT = performance.now();
  return onFrame(() => {
    const now = performance.now();
    const fr = Math.min((now - lastT) / 16.67, 15);
    lastT = now;
    const p = rawProgress(el, mode);
    cur = cur === null ? p : cur + (p - cur) * (1 - Math.pow(1 - k, fr));
    if (Math.abs(p - cur) < 0.0003) cur = p;
    if (cur !== last) {
      last = cur;
      cb(cur);
    }
  });
}

// Scroll an element's pinned progress to a value.
export function scrollToProgress(el, p) {
  const r = el.getBoundingClientRect();
  const total = r.height - window.innerHeight;
  window.scrollTo({ top: window.scrollY + r.top + total * p + 2, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

// Tiny observable values shared between components.
export function store(initial) {
  let v = initial;
  const ls = new Set();
  return {
    get: () => v,
    set: (n) => {
      if (n !== v) {
        v = n;
        ls.forEach((f) => f(v));
      }
    },
    sub: (f) => {
      ls.add(f);
      f(v);
      return () => ls.delete(f);
    },
  };
}

export const sceneStore = store('globe'); // which particle shape is showing
export const chapterStore = store('top'); // which chapter the reader is in
export const introStore = store(false); // true once the loader has finished

// Reads data-scene / data-chapter from whatever sits in the middle of the viewport.
export function watchSections() {
  return onFrame(() => {
    const mid = window.innerHeight * 0.5;
    const pick = (sel, attr, target) => {
      const els = document.querySelectorAll(sel);
      for (let i = 0; i < els.length; i += 1) {
        const r = els[i].getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          target.set(els[i].getAttribute(attr));
          return;
        }
      }
    };
    pick('[data-scene]', 'data-scene', sceneStore);
    pick('[data-chapter]', 'data-chapter', chapterStore);
  });
}
