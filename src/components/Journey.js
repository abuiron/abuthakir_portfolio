import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { journey } from '../data/profile';
import { prefersReduced } from '../lib/motion';
import { scrub } from '../lib/scroll';

// Chapter 05: the career path, drawn as a line that climbs from 2023 to now.
// Each milestone lights up when the line reaches it.
export default function Journey() {
  const ref = useRef(null);

  useEffect(() => {
    const sec = ref.current;
    if (!sec) return undefined;
    const list = sec.querySelector('.jr-list');
    const path = sec.querySelector('.jr-path');
    const head = sec.querySelector('.jr-head');
    const items = Array.from(sec.querySelectorAll('.jr-item'));
    const reduced = prefersReduced();
    const shown = new Set();
    const svgEl = path.ownerSVGElement;
    const track = sec.querySelector('.jr-track');
    let len = 0;
    // Build the wave in real pixels so the stroke never stretches.
    const measure = () => {
      const w = svgEl.clientWidth || 120;
      const h = list.offsetHeight || 1000;
      const X = (v) => ((v / 100) * w).toFixed(1);
      const Y = (v) => ((v / 1000) * h).toFixed(1);
      const d = `M${X(50)} ${Y(0)} C ${X(78)} ${Y(120)}, ${X(22)} ${Y(240)}, ${X(50)} ${Y(360)} S ${X(78)} ${Y(600)}, ${X(50)} ${Y(720)} S ${X(22)} ${Y(900)}, ${X(50)} ${Y(1000)}`;
      svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
      path.setAttribute('d', d);
      track.setAttribute('d', d);
      len = path.getTotalLength();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    const stop = scrub(list, (p) => {
      path.style.strokeDashoffset = String(1 - p);
      const pt = path.getPointAtLength(p * len);
      const sr = svgEl.getBoundingClientRect();
      const lr = list.getBoundingClientRect();
      const hx = sr.left - lr.left + pt.x;
      const hy = sr.top - lr.top + pt.y;
      head.style.transform = `translate(${hx.toFixed(1)}px, ${hy.toFixed(1)}px)`;
      const listTop = lr.top;
      const lh = list.offsetHeight;
      items.forEach((it, i) => {
        const at = (it.getBoundingClientRect().top - listTop + 40) / lh;
        if (p >= at && !shown.has(i)) {
          shown.add(i);
          it.classList.add('on');
          if (!reduced) {
            animate(it.querySelector('.jr-card'), { opacity: [0, 1], x: [it.classList.contains('left') ? -60 : 60, 0], rotateY: [it.classList.contains('left') ? 12 : -12, 0], duration: 1000, ease: 'out(4)' });
            animate(it.querySelectorAll('.chip'), { opacity: [0, 1], scale: [0.6, 1], duration: 600, delay: stagger(50, { start: 300 }), ease: 'outBack(1.8)' });
          }
        }
      });
    }, { mode: 'line', smooth: 0.12 });
    return () => { stop(); ro.disconnect(); };
  }, []);

  return (
    <section id="journey" className="journey" ref={ref} data-scene="journey" data-chapter="journey" aria-labelledby="jr-title">
      <div className="wrap">
        <div className="jr-headline">
          <p className="eyebrow">05 · Journey</p>
          <h2 id="jr-title" className="h2">From freelance stores<br /><span className="grad-text">to owning fintech products.</span></h2>
          <p className="lead">Every step added a layer: first the UI, then the full stack, then the cloud, then the team.</p>
        </div>
        <div className="jr-list">
          <svg className="jr-svg" aria-hidden="true">
            <path className="jr-track" />
            <path className="jr-path" pathLength="1" />
          </svg>
          <span className="jr-head" aria-hidden="true" />
          <ol>
            {journey.map((j, i) => (
              <li key={j.date} className={`jr-item ${i % 2 ? 'right' : 'left'} ${j.now ? 'now' : ''}`}>
                <span className="jr-dot" aria-hidden="true" />
                <div className="jr-card card">
                  <p className="jr-date">{j.date}{j.now && <span className="badge">Now</span>}</p>
                  <h3>{j.role}</h3>
                  <p className="jr-co">{j.company}</p>
                  <p className="jr-body">{j.body}</p>
                  <div className="jr-tags">{j.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
