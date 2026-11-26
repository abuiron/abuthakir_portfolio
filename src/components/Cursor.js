import { useEffect, useRef } from 'react';
import { createAnimatable } from 'animejs';
import { prefersReduced } from '../lib/motion';

// A dot that tracks the pointer and a ring that trails it. The ring grows over
// links and shows a label for elements with data-cursor="Label".
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || prefersReduced() || window.matchMedia('(hover: none)').matches) return undefined;
    document.documentElement.classList.add('has-cursor');
    const d = createAnimatable(dot, { x: 60, y: 60, ease: 'out(2)' });
    const r = createAnimatable(ring, { x: 420, y: 420, ease: 'out(3)' });
    const move = (e) => {
      d.x(e.clientX);
      d.y(e.clientY);
      r.x(e.clientX);
      r.y(e.clientY);
    };
    const over = (e) => {
      const t = e.target.closest('a, button, [data-cursor]');
      const text = t && t.getAttribute('data-cursor');
      ring.classList.toggle('is-link', Boolean(t));
      ring.classList.toggle('is-label', Boolean(text));
      label.textContent = text || '';
    };
    const down = () => ring.classList.add('is-down');
    const up = () => ring.classList.remove('is-down');
    const hide = () => { dot.style.opacity = 0; ring.style.opacity = 0; };
    const show = () => { dot.style.opacity = 1; ring.style.opacity = 1; };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerleave', hide);
    document.addEventListener('pointerenter', show);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', hide);
      document.removeEventListener('pointerenter', show);
      d.revert();
      r.revert();
    };
  }, []);

  return (
    <>
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
      <div className="cur-ring" ref={ringRef} aria-hidden="true"><span ref={labelRef} /></div>
    </>
  );
}
