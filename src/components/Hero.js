import { useEffect, useRef, useState } from 'react';
import { createTimeline, stagger } from 'animejs';
import { person } from '../data/profile';
import { attachMagnet, prefersReduced, scrambleTo } from '../lib/motion';
import { introStore, scrub } from '../lib/scroll';
import Split from './Split';

function useDubaiClock() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Dubai' }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero() {
  const ref = useRef(null);
  const rotRef = useRef(null);
  const time = useDubaiClock();

  // intro timeline once the loader lifts
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let tl;
    const unsub = introStore.sub((done) => {
      if (!done) return;
      el.classList.add('is-in');
      if (prefersReduced()) return;
      tl = createTimeline({ defaults: { ease: 'out(4)' } });
      tl.add(el.querySelectorAll('.hero-name .ch'), { y: ['105%', '0%'], rotateX: [-80, 0], opacity: [0, 1], duration: 1100, delay: stagger(38) }, 250)
        .add(el.querySelectorAll('.hero-kicker, .hero-line'), { opacity: [0, 1], y: [24, 0], duration: 900, delay: stagger(120) }, 650)
        .add(el.querySelectorAll('.hero-cta > *'), { opacity: [0, 1], y: [20, 0], scale: [0.94, 1], duration: 800, delay: stagger(90), ease: 'outBack(1.4)' }, 1000)
        .add(el.querySelectorAll('.hero-foot > *'), { opacity: [0, 1], duration: 900, delay: stagger(100) }, 1200);
    });
    return () => { unsub(); if (tl) tl.pause(); };
  }, []);

  // rotating "I build ___"
  useEffect(() => {
    const el = rotRef.current;
    if (!el || prefersReduced()) return undefined;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % person.builds.length;
      scrambleTo(el, person.builds[i], 700);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // the hero drifts and fades as you scroll away
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return undefined;
    const inner = el.querySelector('.hero-inner');
    return scrub(el, (p) => {
      inner.style.transform = `translate3d(0, ${p * -120}px, 0) scale(${1 - p * 0.06})`;
      inner.style.opacity = String(Math.max(0, 1 - p * 1.6));
    }, { mode: 'exit', smooth: 0.2 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const stops = Array.from(el.querySelectorAll('.magnet')).map((b) => attachMagnet(b, 0.3));
    return () => stops.forEach((s) => s());
  }, []);

  return (
    <section className="hero" id="top" ref={ref} data-scene="globe" data-chapter="top">
      <div className="hero-inner wrap">
        <p className="hero-kicker">
          <span className="live" aria-hidden="true" />
          {person.title} · {person.company}
        </p>
        <h1 className="hero-name">
          <Split text="Abuthakir" className="row" />
          <Split text="S." className="row grad" />
        </h1>
        <p className="hero-line big">
          I build <span className="rot" ref={rotRef}>{person.builds[0]}</span>
        </p>
        <p className="hero-line">from the first pixel to production, and I stay for the fix.</p>
        <div className="hero-cta">
          <a className="btn primary magnet" href="#who" data-cursor="Start">Start the tour <span aria-hidden="true">↓</span></a>
          <a className="btn ghost magnet" href="#work">Jump to the work</a>
        </div>
      </div>
      <div className="hero-foot wrap">
        <span className="scroll-cue"><i aria-hidden="true" />Scroll to explore</span>
        <span className="mono-sm">Dubai · {time} GST</span>
        <span className="mono-sm hide-sm">Shipping production code since 2023</span>
      </div>
    </section>
  );
}
