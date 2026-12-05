import { useEffect, useRef } from 'react';
import { animate, stagger, svg } from 'animejs';
import { projects } from '../data/profile';
import { prefersReduced } from '../lib/motion';
import WorkArt from './WorkArt';
import { TechChip } from './TechIcon';

// Animated flow diagram: nodes connected by a line, with a packet travelling through.
function Flow({ steps }) {
  const ref = useRef(null);
  const gap = 150;
  const W = steps.length * gap + 20;
  const y = 54;
  const xs = steps.map((_, i) => 10 + gap / 2 + i * gap);
  const d = `M ${xs[0]} ${y} ${xs.slice(1).map((x, i) => `C ${xs[i] + gap / 2} ${i % 2 ? y + 34 : y - 34}, ${x - gap / 2} ${i % 2 ? y + 34 : y - 34}, ${x} ${y}`).join(' ')}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return undefined;
    const anims = [];
    const line = el.querySelector('.flow-line');
    anims.push(animate(svg.createDrawable(line), { draw: ['0 0', '0 1'], duration: 1600, delay: 500, ease: 'inOut(3)' }));
    anims.push(animate(el.querySelectorAll('.flow-node'), { opacity: [0, 1], scale: [0.5, 1], duration: 700, delay: stagger(160, { start: 450 }), ease: 'outBack(1.7)' }));
    el.querySelectorAll('.flow-packet').forEach((pk, i) => {
      anims.push(animate(pk, { ...svg.createMotionPath(line), onBegin: () => { pk.style.opacity = 1; }, duration: 3800, delay: 2000 + i * 1900, loop: true, ease: 'inOut(1.5)' }));
    });
    return () => anims.forEach((a) => a.revert());
  }, [steps]);

  return (
    <div className="flow" ref={ref}>
      <svg viewBox={`0 0 ${W} 120`} style={{ minWidth: `${Math.min(W, 760)}px` }} role="img" aria-label={`How it works: ${steps.join(', then ')}`}>
        <path className="flow-line" d={d} fill="none" stroke="url(#flowg)" strokeWidth="2" />
        <defs>
          <linearGradient id="flowg" x1="0" x2="1">
            <stop offset="0" stopColor="#39d6ff" />
            <stop offset="1" stopColor="#ffb547" />
          </linearGradient>
        </defs>
        {steps.map((s, i) => (
          <g key={s} className="flow-node" style={{ transformOrigin: `${xs[i]}px ${y}px` }}>
            <circle cx={xs[i]} cy={y} r="11" fill="#0b0f17" stroke={i === 0 || i === steps.length - 1 ? '#ffb547' : '#39d6ff'} strokeWidth="2" />
            <circle cx={xs[i]} cy={y} r="3.5" fill={i === 0 || i === steps.length - 1 ? '#ffb547' : '#39d6ff'} />
            <text x={xs[i]} y={i % 2 ? y - 24 : y + 34} textAnchor="middle">{s}</text>
          </g>
        ))}
        {[0, 1].map((k) => <circle key={k} className="flow-packet" r="5" fill={k ? '#ffb547' : '#7fe8ff'} style={{ opacity: 0 }} />)}
      </svg>
    </div>
  );
}

export default function CaseStudy({ id, origin, onClose, onNav }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const i = projects.findIndex((p) => p.id === id);
  const p = projects[i];

  // open: a circle grows from where you clicked
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const prev = document.activeElement;
    document.documentElement.classList.add('modal-open');
    closeRef.current?.focus({ preventScroll: true });
    if (!prefersReduced()) {
      const ox = origin ? origin.x : window.innerWidth / 2;
      const oy = origin ? origin.y : window.innerHeight / 2;
      animate(el, { clipPath: [`circle(0px at ${ox}px ${oy}px)`, `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at ${ox}px ${oy}px)`], duration: 900, ease: 'inOut(3)' });
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
      if (e.key === 'Tab') {
        const f = el.querySelectorAll('a[href], button');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('modal-open');
      if (prev && prev.focus) prev.focus({ preventScroll: true });
    };
    // origin only matters for the first open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // content entrance on open and on every next/prev
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelector('.cs-scroll').scrollTop = 0;
    if (prefersReduced()) return;
    animate(el.querySelectorAll('.cs-anim'), { opacity: [0, 1], y: [40, 0], duration: 900, delay: stagger(70, { start: 250 }), ease: 'out(4)' });
    animate(el.querySelectorAll('.cs-built li'), { opacity: [0, 1], x: [-20, 0], duration: 700, delay: stagger(60, { start: 650 }), ease: 'out(3)' });
  }, [id]);

  if (!p) return null;
  const prevP = projects[(i - 1 + projects.length) % projects.length];
  const nextP = projects[(i + 1) % projects.length];

  return (
    <div className="cs" ref={ref} role="dialog" aria-modal="true" aria-labelledby="cs-title">
      <div className="cs-top">
        <span className="mono-sm">Case study {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
        <div className="cs-top-r">
          <button type="button" className="cs-nav" onClick={() => onNav(-1)} aria-label={`Previous: ${prevP.title}`}>←</button>
          <button type="button" className="cs-nav" onClick={() => onNav(1)} aria-label={`Next: ${nextP.title}`}>→</button>
          <button type="button" className="cs-close" onClick={onClose} ref={closeRef} data-cursor="Close">Close <span aria-hidden="true">✕</span></button>
        </div>
      </div>
      <div className="cs-scroll">
        <div className="wrap cs-body" key={p.id}>
          <header className="cs-head">
            <p className="eyebrow cs-anim">{p.category}</p>
            <h2 id="cs-title" className="cs-title cs-anim">{p.title}</h2>
            <p className="cs-one cs-anim">{p.oneLiner}</p>
            <div className="cs-meta cs-anim">
              <div><span>My role</span>{p.role}</div>
              <div><span>Status</span>{p.outcome}</div>
              {p.link && (
                <div><span>Link</span><a href={p.link} target="_blank" rel="noreferrer">{p.link.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗</a></div>
              )}
            </div>
          </header>

          <div className="cs-visual cs-anim">
            <span className="browser">
              <span className="browser-bar"><i /><i /><i /><span className="browser-url">{p.domain === 'confidential' ? '🔒 confidential' : p.domain}</span></span>
              <WorkArt kind={p.art} image={p.image} title={p.title} />
            </span>
          </div>

          <div className="cs-cols">
            <section className="cs-anim">
              <h3 className="cs-h">The brief</h3>
              <p className="cs-p">{p.brief}</p>
            </section>
            <section>
              <h3 className="cs-h cs-anim">What I built</h3>
              <ul className="cs-built">
                {p.built.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </section>
          </div>

          <section className="cs-anim">
            <h3 className="cs-h">How it fits together</h3>
            <Flow steps={p.flow} key={p.id} />
          </section>

          <section className="cs-anim">
            <h3 className="cs-h">Stack</h3>
            <div className="cs-stack">{p.stack.map((s) => <TechChip key={s} name={s} />)}</div>
          </section>

          <button type="button" className="cs-next cs-anim" onClick={() => onNav(1)} data-cursor="Next">
            <span className="mono-sm">Next case study</span>
            <strong>{nextP.title} <span aria-hidden="true">→</span></strong>
          </button>
        </div>
      </div>
    </div>
  );
}
