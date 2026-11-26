import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { manifesto, roles, stats } from '../data/profile';
import { attachTilt, countUp, onceInView, prefersReduced } from '../lib/motion';
import { scrub } from '../lib/scroll';

const words = manifesto.split(' ').map((w) => ({ hl: /^\*.*\*[.,]?$/.test(w), text: w.replace(/\*/g, '') }));

// Chapter 01: a pinned statement whose words light up as you scroll, then the
// three roles I play.
export default function Who() {
  const pinRef = useRef(null);
  const rolesRef = useRef(null);

  useEffect(() => {
    const sec = pinRef.current;
    if (!sec) return undefined;
    const spans = Array.from(sec.querySelectorAll('.who-text .wd'));
    const meta = sec.querySelector('.who-meta');
    const bar = sec.querySelector('.who-bar i');
    const lit = new Array(spans.length).fill(-1);
    return scrub(sec, (p) => {
      const pos = p * 1.25 * spans.length;
      for (let i = 0; i < spans.length; i += 1) {
        const v = Math.max(0.12, Math.min(1, pos - i));
        const q = Math.round(v * 50) / 50;
        if (q !== lit[i]) {
          lit[i] = q;
          spans[i].style.opacity = q;
          spans[i].classList.toggle('on', q >= 1);
        }
      }
      bar.style.transform = `scaleY(${p})`;
      meta.style.opacity = String(Math.max(0, Math.min(1, (p - 0.8) / 0.12)));
    }, { smooth: 0.18 });
  }, []);

  useEffect(() => {
    const el = rolesRef.current;
    if (!el) return undefined;
    const cards = el.querySelectorAll('.role');
    const tilts = Array.from(cards).map((c) => attachTilt(c, 6));
    const stop = onceInView(el, () => {
      el.querySelectorAll('[data-count]').forEach((n) => countUp(n, Number(n.dataset.count), n.dataset.suffix || ''));
      if (prefersReduced()) return;
      animate(el.querySelectorAll('.roles-head > *'), { opacity: [0, 1], y: [40, 0], duration: 900, delay: stagger(100), ease: 'out(4)' });
      animate(cards, { opacity: [0, 1], y: [120, 0], rotateX: [24, 0], duration: 1300, delay: stagger(140, { start: 200 }), ease: 'out(4)' });
      animate(el.querySelectorAll('.role li'), { opacity: [0, 1], x: [-14, 0], duration: 600, delay: stagger(45, { start: 700 }), ease: 'out(3)' });
      animate(el.querySelectorAll('.stat'), { opacity: [0, 1], y: [30, 0], duration: 900, delay: stagger(90, { start: 600 }), ease: 'out(4)' });
    }, '0px 0px -15% 0px');
    return () => { stop(); tilts.forEach((t) => t()); };
  }, []);

  return (
    <>
      <section id="who" className="who" ref={pinRef} data-scene="who" data-chapter="who">
        <div className="who-pin">
          <div className="wrap who-grid">
            <div className="who-side">
              <p className="eyebrow">01 · Who I am</p>
              <span className="who-bar" aria-hidden="true"><i /></span>
            </div>
            <p className="who-text">
              {words.map((w, i) => (
                <span key={i} className={`wd ${w.hl ? 'hl' : ''}`}>{w.text} </span>
              ))}
            </p>
          </div>
          <div className="wrap who-meta">
            <span>Indian engineer, working in Dubai</span>
            <span>B.Sc. Computer Science · 8.65 CGPA</span>
            <span>Building for real clients since 2023</span>
          </div>
        </div>
      </section>

      <section className="roles" ref={rolesRef} data-scene="roles" data-chapter="who" aria-labelledby="roles-title">
        <div className="wrap">
          <div className="roles-head">
            <p className="eyebrow">Three roles, one engineer</p>
            <h2 id="roles-title" className="h2">Not just a full-stack developer.<br /><span className="grad-text">The one who delivers the product.</span></h2>
          </div>
          <div className="roles-grid">
            {roles.map((r) => (
              <article className="role card" key={r.n}>
                <span className="role-n">{r.n}</span>
                <h3>{r.title}</h3>
                <p className="role-line">{r.line}</p>
                <ul>
                  {r.proof.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong data-count={s.value} data-suffix={s.suffix}>0{s.suffix}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
