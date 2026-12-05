import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { beyond, person } from '../data/profile';
import { attachTilt, onceInView, prefersReduced } from '../lib/motion';

export default function Beyond() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const tilts = Array.from(el.querySelectorAll('.bt')).map((c) => attachTilt(c, 5));
    const stop = onceInView(el, () => {
      if (prefersReduced()) return;
      animate(el.querySelector('.by-photo'), { clipPath: ['inset(100% 0 0 0 round 24px)', 'inset(0% 0 0 0 round 24px)'], duration: 1400, ease: 'inOut(4)' });
      animate(el.querySelector('.by-photo img'), { scale: [1.3, 1], duration: 1800, ease: 'out(3)' });
      animate(el.querySelectorAll('.by-anim'), { opacity: [0, 1], y: [40, 0], duration: 900, delay: stagger(90, { start: 200 }), ease: 'out(4)' });
      animate(el.querySelectorAll('.bt'), { opacity: [0, 1], y: [50, 0], duration: 900, delay: stagger(90, { start: 500 }), ease: 'out(4)' });
    }, '0px 0px -15% 0px');
    return () => { stop(); tilts.forEach((t) => t()); };
  }, []);

  return (
    <section className="beyond" ref={ref} data-scene="beyond" data-chapter="proof" aria-labelledby="by-title">
      <div className="wrap by-grid">
        <figure className="by-photo">
          <img src={`${process.env.PUBLIC_URL}/Image.jpg`} alt="Abuthakir S" loading="lazy" />
          <figcaption className="mono-sm">{person.location}</figcaption>
        </figure>
        <div className="by-copy">
          <p className="eyebrow by-anim">Beyond the job title</p>
          <h2 id="by-title" className="h2 by-anim">I learn in public,<br /><span className="grad-text">and I practise daily.</span></h2>
          <p className="lead by-anim">I write about the real problems I hit at work every day on LinkedIn: what broke, how I found it and what I changed. I keep my fundamentals sharp with DSA in Java and C/C++.</p>
          <div className="by-tiles">
            {beyond.map((b) => (
              <div className="bt card" key={b.title}>
                <span className="mono-sm">{b.k}</span>
                <strong>{b.title}</strong>
                <p>{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
