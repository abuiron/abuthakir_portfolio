import { useEffect, useRef } from 'react';
import { animate, createTimeline, stagger } from 'animejs';
import { incidents } from '../data/profile';
import { onceInView, prefersReduced } from '../lib/motion';

// Types a terminal session line by line, then flips the status to resolved.
function Terminal({ inc, delay }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const lines = Array.from(el.querySelectorAll('.tl'));
    const status = el.querySelector('.term-status');
    const finish = () => {
      status.textContent = 'resolved';
      status.classList.add('ok');
    };
    if (prefersReduced()) {
      lines.forEach((l) => { l.textContent = l.dataset.text; l.classList.add('shown'); });
      finish();
      return undefined;
    }
    let tl;
    const stop = onceInView(el, () => {
      tl = createTimeline({ delay });
      lines.forEach((l) => {
        const full = l.dataset.text;
        const st = { n: 0 };
        const isCmd = l.classList.contains('cmd');
        tl.add(st, {
          n: full.length,
          duration: isCmd ? full.length * 32 : 260,
          ease: isCmd ? 'linear' : 'out(2)',
          onBegin: () => l.classList.add('shown'),
          onUpdate: () => { l.textContent = full.slice(0, Math.round(st.n)); },
        }, '+=140');
      });
      tl.call(finish);
      tl.add(el, { boxShadow: ['0 0 0 1px rgba(34,197,94,0)', '0 0 0 1px rgba(34,197,94,.55)', '0 0 0 1px rgba(34,197,94,.18)'], duration: 1200 });
    }, '0px 0px -20% 0px');
    return () => { stop(); if (tl) tl.pause(); };
  }, [delay]);

  return (
    <article className="term" ref={ref}>
      <div className="term-bar">
        <i /><i /><i />
        <span className="term-code">{inc.code}</span>
        <span className="term-status">investigating</span>
      </div>
      <h3 className="term-title">{inc.title}</h3>
      <div className="term-body" aria-label={inc.lines.map((l) => l[1]).join('. ')}>
        {inc.lines.map(([type, text], i) => (
          <p key={i} className={`tl ${type}`} data-text={text} aria-hidden="true" />
        ))}
      </div>
      <p className="term-lesson"><span>Lesson</span>{inc.lesson}</p>
    </article>
  );
}

export default function Proof() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return undefined;
    return onceInView(el, () => {
      animate(el.querySelectorAll('.pf-anim'), { opacity: [0, 1], y: [50, 0], duration: 1000, delay: stagger(100), ease: 'out(4)' });
      animate(el.querySelectorAll('.term'), { opacity: [0, 1], y: [80, 0], scale: [0.96, 1], duration: 1100, delay: stagger(150, { start: 200 }), ease: 'out(4)' });
    }, '0px 0px -15% 0px');
  }, []);

  return (
    <section id="proof" className="proof" ref={ref} data-scene="proof" data-chapter="proof" aria-labelledby="pf-title">
      <div className="wrap">
        <div className="pf-head">
          <p className="eyebrow pf-anim">06 · Under pressure</p>
          <h2 id="pf-title" className="h2 pf-anim">When production breaks,<br /><span className="grad-text">I find the cause.</span></h2>
          <p className="lead pf-anim">Three real incidents. Each looked fine on the dashboard and wasn’t. These are the steps I took, replayed.</p>
        </div>
        <div className="terms">
          {incidents.map((inc, i) => <Terminal key={inc.code} inc={inc} delay={i * 500} />)}
        </div>
      </div>
    </section>
  );
}
