import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { person } from '../data/profile';
import { attachMagnet, onceInView, prefersReduced } from '../lib/motion';
import Icon from './Icon';
import Split from './Split';

export default function Contact() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const mags = Array.from(el.querySelectorAll('.magnet')).map((b) => attachMagnet(b, 0.3));
    const chars = Array.from(el.querySelectorAll('.ct-title .ch'));
    const hovers = [];
    if (!prefersReduced() && !window.matchMedia('(hover: none)').matches) {
      chars.forEach((c) => {
        const h = () => animate(c, { y: [{ to: -18, duration: 220, ease: 'out(3)' }, { to: 0, duration: 900, ease: 'outElastic(1, .4)' }], rotate: [{ to: c.textContent.charCodeAt(0) % 2 ? -8 : 8, duration: 220 }, { to: 0, duration: 900, ease: 'outElastic(1, .4)' }] });
        c.addEventListener('pointerenter', h);
        hovers.push(() => c.removeEventListener('pointerenter', h));
      });
    }
    const stop = onceInView(el, () => {
      if (prefersReduced()) return;
      animate(el.querySelectorAll('.ct-title .ch'), { y: ['110%', '0%'], opacity: [0, 1], duration: 1000, delay: stagger(22), ease: 'out(4)' });
      animate(el.querySelectorAll('.ct-anim'), { opacity: [0, 1], y: [30, 0], duration: 900, delay: stagger(90, { start: 500 }), ease: 'out(4)' });
    }, '0px 0px -20% 0px');
    return () => { stop(); mags.forEach((m) => m()); hovers.forEach((h) => h()); };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section id="contact" className="contact" ref={ref} data-scene="contact" data-chapter="contact" aria-labelledby="ct-title">
      <div className="wrap ct-inner">
        <p className="eyebrow ct-anim">07 · Contact</p>
        <h2 id="ct-title" className="ct-title">
          <Split text="Have a product" className="row" />
          <Split text="to ship?" className="row grad" />
        </h2>
        <p className="lead ct-anim">I’m open to {person.openTo}. Tell me what you’re building.</p>
        <div className="ct-mail ct-anim">
          <a className="ct-email magnet" href={`mailto:${person.email}`} data-cursor="Write">{person.email}</a>
          <button type="button" className="btn ghost" onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</button>
        </div>
        <div className="ct-links ct-anim">
          <a className="btn ghost magnet" href={person.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={18} /> LinkedIn</a>
          <a className="btn ghost magnet" href={person.github} target="_blank" rel="noreferrer"><Icon name="github" size={18} /> GitHub</a>
          <a className="btn ghost magnet" href={person.resume} target="_blank" rel="noreferrer"><Icon name="download" size={18} /> Résumé</a>
        </div>
      </div>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} Abuthakir S</span>
        <span>Built with React, Three.js and anime.js</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
