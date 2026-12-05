import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { languages, projects, skillGroups } from '../data/profile';
import { prefersReduced } from '../lib/motion';
import { onFrame, rawProgress, scrollToProgress, scrub } from '../lib/scroll';
import Split from './Split';
import TechIcon, { TechChip } from './TechIcon';

const G = skillGroups.length;
const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

// Chapter 02: a pinned tour through seven skill groups. The particle field
// behind takes the shape of each group; the tools orbit around it.
export default function SkillTour({ onOpen }) {
  const secRef = useRef(null);
  const copyRef = useRef(null);
  const orbitRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const idxRef = useRef(0);
  const g = skillGroups[idx];

  // progress → active group
  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return undefined;
    const fills = sec.querySelectorAll('.rail-step i');
    return scrub(sec, (p) => {
      const pos = p * G;
      const next = Math.min(G - 1, Math.floor(pos));
      if (next !== idxRef.current) {
        idxRef.current = next;
        setIdx(next);
      }
      fills.forEach((f, i) => {
        f.style.transform = `scaleX(${Math.max(0, Math.min(1, pos - i))})`;
      });
    }, { smooth: 0.2 });
  }, []);

  // content change animation
  useEffect(() => {
    const el = copyRef.current;
    const orbit = orbitRef.current;
    if (!el || prefersReduced()) return;
    animate(el.querySelectorAll('.tour-title .ch'), { y: ['110%', '0%'], opacity: [0, 1], duration: 800, delay: stagger(16), ease: 'out(4)' });
    animate(el.querySelectorAll('.tour-fade'), { opacity: [0, 1], y: [24, 0], duration: 800, delay: stagger(70, { start: 150 }), ease: 'out(4)' });
    animate(el.querySelectorAll('.tour-does li'), { opacity: [0, 1], x: [-20, 0], duration: 700, delay: stagger(70, { start: 300 }), ease: 'out(3)' });
    if (orbit) animate(orbit.querySelectorAll('.orb-in'), { scale: [0, 1], opacity: [0, 1], duration: 900, delay: stagger(45, { start: 200 }), ease: 'outBack(1.8)' });
  }, [idx]);

  // tools orbit the shape
  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return undefined;
    const reduced = prefersReduced();
    let t0 = performance.now();
    return onFrame(() => {
      const r = sec.getBoundingClientRect();
      const orbit = orbitRef.current; // re-read: the orbit remounts per group
      if (!orbit || r.bottom < 0 || r.top > window.innerHeight) return;
      const chips = orbit.querySelectorAll('.orb');
      const n = chips.length;
      const now = performance.now();
      const t = reduced ? 0 : (now - t0) / 1000;
      if (t > 1e6) t0 = now;
      const w = orbit.clientWidth;
      const h = orbit.clientHeight;
      const rx = w * (w < 500 ? 0.38 : 0.46);
      const ry = h * 0.36;
      const scrollTurn = rawProgress(sec) * Math.PI * 2;
      chips.forEach((c, i) => {
        const a = (i / n) * Math.PI * 2 + t * 0.16 + scrollTurn;
        const ring = i % 2 ? 0.8 : 1;
        const x = Math.cos(a) * rx * ring;
        const y = Math.sin(a) * ry * ring;
        const depth = (Math.sin(a) + 1) / 2; // 0 = back, 1 = front
        c.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.72 + depth * 0.4).toFixed(3)})`;
        c.style.opacity = (0.35 + depth * 0.65).toFixed(3);
        c.style.zIndex = String(Math.round(depth * 10));
      });
    });
  }, []);

  const jump = (i) => () => {
    const sec = secRef.current;
    if (sec) scrollToProgress(sec, (i + 0.15) / G);
  };

  return (
    <section
      id="skills"
      className="tour"
      ref={secRef}
      data-scene={`skill-${g.key}`}
      data-chapter="skills"
      style={{ height: `${G * 85 + 100}vh`, '--acc': g.accent }}
      aria-label="Skill tour"
    >
      <div className="tour-pin">
        <div className="wrap tour-grid">
          <div className="tour-copy" ref={copyRef} key={g.key}>
            <p className="eyebrow">02 · Skill tour <span className="tour-count">{String(idx + 1).padStart(2, '0')} / {String(G).padStart(2, '0')}</span></p>
            <h2 className="tour-title"><Split text={g.title} /></h2>
            <p className="tour-line tour-fade">{g.line}</p>
            <ul className="tour-does">
              {g.does.map((d) => <li key={d}>{d}</li>)}
            </ul>
            {g.proof.length > 0 && (
              <div className="tour-proof tour-fade">
                <span className="mono-sm">Proven in</span>
                {g.proof.map((id) => (
                  <button key={id} type="button" className="proof-chip" onClick={(e) => onOpen(id, e)} data-cursor="Open">
                    {byId[id].title} <span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            )}
            {g.key === 'backend' && (
              <div className="tour-langs tour-fade">
                <span className="mono-sm">Languages</span>
                {languages.map((l) => <TechChip key={l} name={l} accent={g.accent} />)}
              </div>
            )}
          </div>

          <div className="tour-orbit" ref={orbitRef} aria-label={`${g.title} tools`} role="list" key={`o-${g.key}`}>
            {g.tools.map((t) => (
              <span key={t} className="orb" role="listitem">
                <span className="orb-in"><TechIcon name={t} size={18} accent={g.accent} />{t}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="tour-rail wrap" role="tablist" aria-label="Skill groups">
          {skillGroups.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`rail-step ${i === idx ? 'on' : ''}`}
              style={{ '--c': s.accent }}
              onClick={jump(i)}
            >
              <span>{s.title}</span>
              <b aria-hidden="true"><i /></b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
