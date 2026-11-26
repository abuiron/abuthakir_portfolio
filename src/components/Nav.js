import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { chapters, person } from '../data/profile';
import { chapterStore, introStore, onFrame } from '../lib/scroll';
import { prefersReduced, scrambleTo } from '../lib/motion';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  const barRef = useRef(null);
  const labelRef = useRef(null);
  const navRef = useRef(null);
  const menuRef = useRef(null);

  // progress bar
  useEffect(() => onFrame(() => {
    const el = barRef.current;
    if (!el) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    el.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  }), []);

  // chapter label with a scramble on change
  useEffect(() => chapterStore.sub((id) => {
    setActive(id);
    const el = labelRef.current;
    const ch = chapters.find((c) => c.id === id) || chapters[0];
    const text = `${ch.n} — ${ch.label}`;
    if (!el) return;
    scrambleTo(el, text, 600);
  }), []);

  // entrance after the loader
  useEffect(() => introStore.sub((done) => {
    if (!done || !navRef.current) return;
    if (prefersReduced()) { navRef.current.style.opacity = 1; return; }
    animate(navRef.current, { opacity: [0, 1], translateY: [-20, 0], duration: 900, delay: 500, ease: 'out(4)' });
  }), []);

  // full-screen menu
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return undefined;
    document.documentElement.classList.toggle('menu-open', open);
    if (open && !prefersReduced()) {
      animate(el.querySelectorAll('.menu-link'), { opacity: [0, 1], translateY: [60, 0], rotate: [3, 0], duration: 800, delay: stagger(55, { start: 150 }), ease: 'out(4)' });
      animate(el.querySelectorAll('.menu-side > *'), { opacity: [0, 1], translateX: [20, 0], duration: 700, delay: stagger(80, { start: 400 }), ease: 'out(3)' });
    }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="progress" aria-hidden="true"><i ref={barRef} /></div>
      <header className="nav" ref={navRef}>
        <a href="#top" className="brand" onClick={go('top')} aria-label="Abuthakir S, back to top">
          <span className="mono">AS</span>
          <span className="brand-name">Abuthakir S<small>SDE-I · Dubai</small></span>
        </a>
        <span className="nav-chapter" ref={labelRef} aria-live="polite">00 — Intro</span>
        <div className="nav-right">
          <a className="nav-cta" href={`mailto:${person.email}`}>Let’s talk</a>
          <button
            type="button"
            className={`burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <i /><i />
          </button>
        </div>
      </header>

      <nav className="rail" aria-label="Chapters">
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} onClick={go(c.id)} className={active === c.id ? 'on' : ''} aria-current={active === c.id ? 'true' : undefined}>
            <span>{c.label}</span>
          </a>
        ))}
      </nav>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} ref={menuRef} aria-hidden={!open}>
        <div className="menu-inner wrap">
          <ol className="menu-list">
            {chapters.map((c) => (
              <li key={c.id}>
                <a className="menu-link" href={`#${c.id}`} onClick={go(c.id)} tabIndex={open ? 0 : -1}>
                  <small>{c.n}</small>{c.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="menu-side">
            <p className="eyebrow">Say hello</p>
            <a href={`mailto:${person.email}`} tabIndex={open ? 0 : -1}>{person.email}</a>
            <a href={person.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>LinkedIn ↗</a>
            <a href={person.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>GitHub ↗</a>
            <a href={person.resume} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>Résumé ↗</a>
            <p className="menu-loc">{person.location}</p>
          </div>
        </div>
      </div>
    </>
  );
}
