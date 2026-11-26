import { animate, stagger, utils } from 'animejs';

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Runs `fn` once when `el` scrolls into view. Returns a cleanup function.
export function onceInView(el, fn, rootMargin = '0px 0px -4% 0px') {
  if (!el) return () => {};
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    fn();
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          fn();
          io.disconnect();
        }
      });
    },
    { rootMargin }
  );
  io.observe(el);
  return () => io.disconnect();
}

// Fade/slide every [data-reveal] child of `root` in, staggered per group.
export function revealIn(root) {
  if (!root) return () => {};
  const items = root.querySelectorAll('[data-reveal]');
  if (!items.length) return () => {};
  if (prefersReduced()) {
    utils.set(items, { opacity: 1 });
    return () => {};
  }
  return onceInView(root, () => {
    animate(items, {
      opacity: [0, 1],
      translateY: [36, 0],
      filter: ['blur(6px)', 'blur(0px)'],
      duration: 900,
      delay: stagger(90),
      ease: 'out(4)',
    });
  });
}

// Counts a number up inside `el`.
export function countUp(el, to, suffix = '') {
  const state = { v: 0 };
  if (prefersReduced()) {
    el.textContent = `${to}${suffix}`;
    return;
  }
  animate(state, {
    v: to,
    duration: 1800,
    ease: 'out(3)',
    onUpdate: () => {
      el.textContent = `${Math.round(state.v)}${suffix}`;
    },
  });
}

// Mouse-follow spotlight on cards (CSS vars --mx/--my) plus a soft 3D tilt.
export function attachTilt(el, strength = 7) {
  if (!el || prefersReduced() || window.matchMedia('(hover: none)').matches) return () => {};
  const move = (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    animate(el, {
      rotateY: (px - 0.5) * strength,
      rotateX: (0.5 - py) * strength,
      duration: 500,
      ease: 'out(3)',
    });
  };
  const leave = () => animate(el, { rotateX: 0, rotateY: 0, duration: 800, ease: 'outElastic(1, .6)' });
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
  };
}

// Buttons that lean towards the cursor.
export function attachMagnet(el, pull = 0.25) {
  if (!el || prefersReduced() || window.matchMedia('(hover: none)').matches) return () => {};
  const move = (e) => {
    const r = el.getBoundingClientRect();
    animate(el, {
      x: (e.clientX - (r.left + r.width / 2)) * pull,
      y: (e.clientY - (r.top + r.height / 2)) * pull,
      duration: 400,
      ease: 'out(3)',
    });
  };
  const leave = () => animate(el, { x: 0, y: 0, duration: 700, ease: 'outElastic(1, .5)' });
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
  };
}

// Time-based text scramble: letters resolve left to right over `duration` ms.
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789<>/#*';
export function scrambleTo(el, text, duration = 700) {
  if (!el) return null;
  if (prefersReduced()) {
    el.textContent = text;
    return null;
  }
  const from = el.textContent;
  const len = Math.max(from.length, text.length);
  const st = { p: 0 };
  return animate(st, {
    p: 1,
    duration,
    ease: 'linear',
    onUpdate: () => {
      const done = Math.floor(st.p * len);
      let out = '';
      for (let i = 0; i < len; i += 1) {
        if (i < done) out += text[i] || '';
        else if (text[i] === ' ' || text[i] === undefined) out += text[i] ? ' ' : '';
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
    },
    onComplete: () => { el.textContent = text; },
  });
}
