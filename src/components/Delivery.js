import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { delivery } from '../data/profile';
import { prefersReduced } from '../lib/motion';
import { scrollToProgress, scrub } from '../lib/scroll';
import { TechChip } from './TechIcon';

const S = delivery.length;
const R = 220;

// Chapter 03: the delivery loop. Scrolling turns the ring; the station at the
// top is the step being explained.
export default function Delivery() {
  const secRef = useRef(null);
  const ringRef = useRef(null);
  const copyRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const idxRef = useRef(0);
  const step = delivery[idx];

  useEffect(() => {
    const sec = secRef.current;
    const ring = ringRef.current;
    if (!sec || !ring) return undefined;
    const spin = ring.querySelector('.ring-spin');
    const arc = ring.querySelector('.ring-arc');
    const labels = Array.from(ring.querySelectorAll('.ring-node'));
    const head = ring.querySelector('.ring-head');
    return scrub(sec, (p) => {
      const pos = Math.min(S - 0.001, p * S);
      const rot = -(pos - 0.5) * (360 / S);
      spin.setAttribute('transform', `rotate(${rot.toFixed(2)})`);
      arc.style.strokeDashoffset = String(1 - pos / S);
      labels.forEach((l, k) => {
        const a = -90 + k * (360 / S);
        const x = Math.cos((a * Math.PI) / 180) * R;
        const y = Math.sin((a * Math.PI) / 180) * R;
        l.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-rot).toFixed(2)})`);
        l.classList.toggle('done', k < Math.floor(pos));
      });
      const ha = ((-90 + pos * (360 / S)) * Math.PI) / 180;
      head.setAttribute('cx', (Math.cos(ha) * R).toFixed(1));
      head.setAttribute('cy', (Math.sin(ha) * R).toFixed(1));
      const next = Math.floor(pos);
      if (next !== idxRef.current) {
        idxRef.current = next;
        setIdx(next);
      }
    }, { smooth: 0.16 });
  }, []);

  useEffect(() => {
    const el = copyRef.current;
    if (!el || prefersReduced()) return;
    animate(el.querySelectorAll('.dl-anim'), { opacity: [0, 1], y: [30, 0], duration: 800, delay: stagger(80), ease: 'out(4)' });
  }, [idx]);

  const jump = (k) => () => {
    if (secRef.current) scrollToProgress(secRef.current, (k + 0.5) / S);
  };

  return (
    <section id="delivery" className="delivery" ref={secRef} data-scene="delivery" data-chapter="delivery" style={{ height: `${S * 60 + 100}vh` }}>
      <div className="dl-pin">
        <div className="wrap dl-grid">
          <div className="dl-copy">
            <p className="eyebrow">03 · How I deliver</p>
            <h2 className="h2">One engineer,<br /><span className="grad-text">the whole loop.</span></h2>
            <div className="dl-step" ref={copyRef} key={step.key} aria-live="polite">
              <p className="dl-n dl-anim">{String(idx + 1).padStart(2, '0')} / {String(S).padStart(2, '0')}</p>
              <h3 className="dl-title dl-anim">{step.title}</h3>
              <p className="dl-body dl-anim">{step.body}</p>
              <div className="dl-tools dl-anim">
                {step.tools.map((t) => <TechChip key={t} name={t} />)}
              </div>
            </div>
          </div>

          <div className="dl-ring" ref={ringRef}>
            <svg viewBox="-300 -300 600 600" role="img" aria-label="Delivery loop: design, build, integrate, ship, operate, automate">
              <defs>
                <linearGradient id="dlg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffb547" />
                  <stop offset="1" stopColor="#ff7a1a" />
                </linearGradient>
              </defs>
              <circle r={R + 46} fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 10" />
              <g className="ring-spin">
                <circle r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <circle className="ring-arc" r={R} fill="none" stroke="url(#dlg)" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" transform="rotate(-90)" />
                <circle className="ring-head" r="7" fill="#ffb547" />
                {delivery.map((d, k) => (
                  <g key={d.key} className={`ring-node ${k === idx ? 'on' : ''}`} onClick={jump(k)} role="button" tabIndex={0} aria-label={d.title} onKeyDown={(e) => { if (e.key === 'Enter') jump(k)(); }}>
                    <circle r="34" />
                    <text y="5" textAnchor="middle">{String(k + 1).padStart(2, '0')}</text>
                    <text className="ring-label" y="60" textAnchor="middle">{d.title}</text>
                  </g>
                ))}
              </g>
              <text className="ring-center" y="-8" textAnchor="middle">{step.title}</text>
              <text className="ring-center-sub" y="22" textAnchor="middle">step {idx + 1} of {S}</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
