import { useEffect, useRef, useState } from 'react';
import { createTimeline, stagger } from 'animejs';
import { prefersReduced } from '../lib/motion';
import { introStore } from '../lib/scroll';

const WORD = 'ABUTHAKIR';

export default function Loader() {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    if (!el || prefersReduced()) {
      introStore.set(true);
      setGone(true);
      return undefined;
    }
    root.classList.add('is-loading');
    const count = el.querySelector('.ld-count');
    const state = { v: 0 };
    let tl;
    const start = () => {
      tl = createTimeline({ onComplete: () => setGone(true) });
      tl.add(el.querySelectorAll('.ld-word i'), { y: ['110%', '0%'], duration: 800, delay: stagger(45), ease: 'out(4)' }, 0)
        .add(el.querySelectorAll('.ld-meta > *'), { opacity: [0, 1], duration: 500, delay: stagger(80) }, 200)
        .add(state, { v: 100, duration: 1400, ease: 'inOut(2)', onUpdate: () => { count.textContent = String(Math.round(state.v)).padStart(3, '0'); } }, 0)
        .add(el.querySelector('.ld-bar i'), { scaleX: [0, 1], duration: 1400, ease: 'inOut(2)' }, 0)
        .add(el.querySelectorAll('.ld-word i'), { y: ['0%', '-110%'], duration: 550, delay: stagger(30), ease: 'in(3)' }, 1500)
        .add(el.querySelectorAll('.ld-meta > *'), { opacity: 0, duration: 300 }, 1500)
        .call(() => {
          root.classList.remove('is-loading');
          introStore.set(true);
        }, 1850)
        .add(el, { translateY: ['0%', '-100%'], duration: 900, ease: 'inOut(4)' }, 1850);
    };
    // wait for the display font so letters don't jump
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    let cancelled = false;
    Promise.race([fonts, new Promise((r) => setTimeout(r, 900))]).then(() => { if (!cancelled) start(); });
    return () => {
      cancelled = true;
      root.classList.remove('is-loading');
      if (tl) tl.pause();
    };
  }, []);

  if (gone) return null;
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="ld-word">
        {Array.from(WORD).map((c, i) => (
          <span key={i}><i>{c}</i></span>
        ))}
      </div>
      <div className="ld-meta">
        <span>Software Engineer · SDE-I</span>
        <span className="ld-bar"><i /></span>
        <span className="ld-count">000</span>
      </div>
    </div>
  );
}
