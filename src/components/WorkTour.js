import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { earlier, projects } from '../data/profile';
import { onceInView, prefersReduced } from '../lib/motion';
import { scrub } from '../lib/scroll';
import WorkArt from './WorkArt';
import { TechChip } from './TechIcon';

const isNarrow = () => window.matchMedia('(max-width: 900px)').matches;

// Chapter 04: a horizontal tour through the work. Vertical scroll moves the
// track sideways; every panel opens a full case study.
export default function WorkTour({ onOpen }) {
  const secRef = useRef(null);
  const trackRef = useRef(null);
  const [cur, setCur] = useState(0);
  const curRef = useRef(0);

  // size the section so the sideways distance equals the scroll distance
  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    if (!sec || !track) return undefined;
    const size = () => {
      if (isNarrow()) {
        sec.style.height = '';
        track.style.transform = '';
        return;
      }
      const dist = track.scrollWidth - window.innerWidth;
      sec.style.height = `${dist + window.innerHeight}px`;
    };
    const ro = new ResizeObserver(size);
    ro.observe(track);
    window.addEventListener('resize', size);
    size();
    return () => { ro.disconnect(); window.removeEventListener('resize', size); };
  }, []);

  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    if (!sec || !track) return undefined;
    const panels = Array.from(track.querySelectorAll('.wpanel'));
    const bar = sec.querySelector('.work-bar i');
    return scrub(sec, (p) => {
      if (isNarrow()) return;
      const dist = track.scrollWidth - window.innerWidth;
      track.style.transform = `translate3d(${(-p * dist).toFixed(1)}px, 0, 0)`;
      bar.style.transform = `scaleX(${p})`;
      const vw = window.innerWidth;
      let best = 0;
      let bestD = Infinity;
      panels.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const off = (r.left + r.width / 2 - vw / 2) / vw; // -1..1 around the centre
        const vis = el.querySelector('.wp-visual');
        if (vis) vis.style.transform = `perspective(1400px) rotateY(${(off * -16).toFixed(2)}deg) translateX(${(off * -40).toFixed(1)}px)`;
        const big = el.querySelector('.wp-num');
        if (big) big.style.transform = `translateX(${(off * 120).toFixed(1)}px)`;
        const d = Math.abs(off);
        if (d < bestD) { bestD = d; best = i; }
      });
      if (best !== curRef.current) {
        curRef.current = best;
        setCur(best);
      }
    }, { smooth: 0.12 });
  }, []);

  // intro text and per-panel reveals
  useEffect(() => {
    const sec = secRef.current;
    if (!sec || prefersReduced()) return undefined;
    return onceInView(sec, () => {
      animate(sec.querySelectorAll('.wi-anim'), { opacity: [0, 1], y: [60, 0], duration: 1000, delay: stagger(110), ease: 'out(4)' });
    }, '0px 0px -20% 0px');
  }, []);

  const total = projects.length;
  const shown = Math.min(total, Math.max(1, cur));

  return (
    <section id="work" className="work" ref={secRef} data-scene="work" data-chapter="work" aria-label="Selected work">
      <div className="work-pin">
        <div className="work-head wrap">
          <p className="eyebrow">04 · Selected work</p>
          <span className="mono-sm work-count" aria-hidden="true">{String(shown).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <span className="work-bar" aria-hidden="true"><i /></span>
        </div>
        <div className="work-track" ref={trackRef}>
          <div className="wpanel wintro">
            <p className="eyebrow wi-anim">The work</p>
            <h2 className="wi-title wi-anim">Products I<br /><span className="grad-text">shipped.</span></h2>
            <p className="wi-sub wi-anim">Payments, identity checks, 3D websites, internal platforms and the infrastructure under them. Each one is live, and each one has a story.</p>
            <p className="mono-sm wi-anim wi-hint">Keep scrolling <span aria-hidden="true">→</span></p>
          </div>

          {projects.map((p, i) => (
            <article className="wpanel wp" key={p.id} style={{ '--i': i }}>
              <span className="wp-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="wp-copy">
                <p className="wp-cat">{p.category}</p>
                <h3 className="wp-title">{p.title}</h3>
                <p className="wp-one">{p.oneLiner}</p>
                <p className="wp-role"><span>My role</span>{p.role}</p>
                <div className="wp-stack">
                  {p.stack.slice(0, 5).map((s) => <TechChip key={s} name={s} />)}
                </div>
                <div className="wp-actions">
                  <button type="button" className="btn primary" onClick={(e) => onOpen(p.id, e)} data-cursor="Open">Open case study</button>
                  {p.link && <a className="btn ghost" href={p.link} target="_blank" rel="noreferrer">{p.link.includes('github') ? 'GitHub' : 'Live site'} ↗</a>}
                </div>
              </div>
              <div className="wp-visual" onClick={(e) => onOpen(p.id, e)} data-cursor="View" aria-hidden="true">
                <span className="browser">
                  <span className="browser-bar">
                    <i /><i /><i />
                    <span className="browser-url">{p.domain === 'confidential' ? '🔒 confidential' : p.domain}</span>
                  </span>
                  <WorkArt kind={p.art} image={p.image} title={p.title} />
                </span>
              </div>
            </article>
          ))}

          <div className="wpanel wouter">
            <p className="eyebrow">Earlier projects</p>
            <h3 className="wo-title">Where it started.</h3>
            <ul className="wo-list">
              {earlier.map((e) => (
                <li key={e.title}>
                  <a href={e.link} target="_blank" rel="noreferrer">
                    <strong>{e.title}</strong>
                    <span>{e.tags}</span>
                    <i aria-hidden="true">↗</i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
