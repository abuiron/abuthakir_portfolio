import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { stack } from '../data/profile';
import { onceInView, prefersReduced } from '../lib/motion';
import { onFrame } from '../lib/scroll';
import TechIcon from './TechIcon';

const COPIES = 3; // enough copies of each row to fill any screen while it loops
const BASE = 38; // px per second at rest
const total = new Set(stack.flatMap((g) => g.items)).size;

function Pill({ name, accent, big }) {
  return (
    <span className={`tk${big ? ' tk-lg' : ''}`}>
      <span className="tk-ico"><TechIcon name={name} size={big ? 26 : 20} accent={accent} lazy={false} /></span>
      <span className="tk-name">{name}</span>
    </span>
  );
}

// "All my skills": every skill on the résumé, with its logo, in rows that
// scroll sideways. Scrolling the page speeds them up (and reverses them when
// you scroll back up); hovering a row brings it to a stop.
export default function Stack() {
  const ref = useRef(null);
  const [grid, setGrid] = useState(() => prefersReduced());
  const gridRef = useRef(grid);
  gridRef.current = grid;

  // entrance
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return onceInView(el, () => {
      if (prefersReduced()) return;
      animate(el.querySelectorAll('.st-anim'), { opacity: [0, 1], y: [40, 0], duration: 900, delay: stagger(90), ease: 'out(4)' });
      animate(el.querySelectorAll('.srow'), { opacity: [0, 1], x: [(_, i) => (i % 2 ? 80 : -80), 0], duration: 1100, delay: stagger(70, { start: 250 }), ease: 'out(4)' });
    }, '0px 0px -10% 0px');
  }, []);

  // marquee motion
  useEffect(() => {
    const el = ref.current;
    if (!el || grid) return undefined;
    const rows = Array.from(el.querySelectorAll('.srow')).map((r, i) => ({
      r,
      track: r.querySelector('.strack'),
      set: r.querySelector('.sset'),
      dir: i % 2 ? 1 : -1,
      x: 0,
      w: 1,
      hover: 0,
      speed: 1,
    }));
    const measure = () => rows.forEach((o) => { o.w = o.set.offsetWidth || 1; });
    measure();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    if (ro) rows.forEach((o) => ro.observe(o.set));
    const enter = rows.map((o) => {
      const on = () => { o.hover = 1; };
      const off = () => { o.hover = 0; };
      o.r.addEventListener('pointerenter', on);
      o.r.addEventListener('pointerleave', off);
      o.r.addEventListener('focusin', on);
      o.r.addEventListener('focusout', off);
      return () => {
        o.r.removeEventListener('pointerenter', on);
        o.r.removeEventListener('pointerleave', off);
        o.r.removeEventListener('focusin', on);
        o.r.removeEventListener('focusout', off);
      };
    });

    let lastT = performance.now();
    let lastY = window.scrollY;
    let vel = 0; // page scroll speed, px per second, smoothed
    const stop = onFrame(() => {
      const now = performance.now();
      const dt = Math.min((now - lastT) / 1000, 0.05);
      lastT = now;
      const y = window.scrollY;
      const v = dt > 0 ? (y - lastY) / dt : 0;
      lastY = y;
      vel += (v - vel) * Math.min(1, dt * 6);
      const box = el.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight || gridRef.current) return;
      const push = Math.max(-1600, Math.min(1600, vel)) * 0.22;
      const skew = Math.max(-6, Math.min(6, vel * -0.004));
      el.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
      rows.forEach((o) => {
        o.speed += ((o.hover ? 0 : 1) - o.speed) * Math.min(1, dt * 5);
        o.x += o.dir * (BASE + push) * o.speed * dt;
        o.x = ((o.x % o.w) + o.w) % o.w;
        o.track.style.transform = `translate3d(${(-o.x).toFixed(2)}px, 0, 0)`;
      });
    });

    return () => {
      stop();
      if (ro) ro.disconnect();
      enter.forEach((f) => f());
      el.style.removeProperty('--skew');
      rows.forEach((o) => { o.track.style.transform = ''; });
    };
  }, [grid]);

  return (
    <section id="stack" className={`stack${grid ? ' is-grid' : ''}`} ref={ref} data-scene="stack" data-chapter="skills" aria-labelledby="stack-title">
      <div className="wrap stack-head">
        <p className="eyebrow st-anim">All my skills · {total} tools across {stack.length} areas</p>
        <h2 id="stack-title" className="h2 st-anim">Everything I build with.<br /><span className="grad-text">In one place.</span></h2>
        <div className="stack-bar st-anim">
          <p className="lead">The same list as my résumé, from the languages I think in to the tools I run production with.</p>
          <div className="stack-toggle" role="group" aria-label="How to show the skills">
            <button type="button" aria-pressed={!grid} onClick={() => setGrid(false)}>Moving</button>
            <button type="button" aria-pressed={grid} onClick={() => setGrid(true)}>Grid</button>
            <i aria-hidden="true" style={{ transform: `translateX(${grid ? 100 : 0}%)` }} />
          </div>
        </div>
      </div>

      <div className="stack-rows">
        {stack.map((g, i) => (
          <div className={`srow${i === 0 ? ' srow-lg' : ''}`} key={g.key} style={{ '--acc': g.accent }}>
            <div className="srow-label">
              <span className="srow-n">{String(i + 1).padStart(2, '0')}</span>
              <strong>{g.title}</strong>
              <span className="srow-count">{g.items.length}</span>
            </div>
            <div className="srow-view">
              <div className="strack">
                {Array.from({ length: grid ? 1 : COPIES }, (_, c) => (
                  <ul className="sset" key={c} aria-hidden={c > 0 ? 'true' : undefined} aria-label={c === 0 ? g.title : undefined}>
                    {g.items.map((name) => (
                      <li key={name}><Pill name={name} accent={g.accent} big={i === 0} /></li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
