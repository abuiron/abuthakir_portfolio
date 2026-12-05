import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Who from './components/Who';
import SkillTour from './components/SkillTour';
import Stack from './components/Stack';
import Delivery from './components/Delivery';
import WorkTour from './components/WorkTour';
import CaseStudy from './components/CaseStudy';
import Journey from './components/Journey';
import Proof from './components/Proof';
import Beyond from './components/Beyond';
import Contact from './components/Contact';
import { projects } from './data/profile';
import { watchSections } from './lib/scroll';

const ParticleField = lazy(() => import('./components/ParticleField'));

export default function App() {
  const [open, setOpen] = useState(null); // { id, origin }

  useEffect(() => {
    document.documentElement.classList.add('js');
    return watchSections();
  }, []);

  const openCase = useCallback((id, e) => {
    const origin = e && e.clientX ? { x: e.clientX, y: e.clientY } : null;
    setOpen({ id, origin });
  }, []);
  const closeCase = useCallback(() => setOpen(null), []);
  const navCase = useCallback((dir) => {
    setOpen((o) => {
      if (!o) return o;
      const i = projects.findIndex((p) => p.id === o.id);
      return { ...o, id: projects[(i + dir + projects.length) % projects.length].id };
    });
  }, []);

  return (
    <>
      <Loader />
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>
      <div className="vignette" aria-hidden="true" />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Who />
        <SkillTour onOpen={openCase} />
        <Stack />
        <Delivery />
        <WorkTour onOpen={openCase} />
        <Journey />
        <Proof />
        <Beyond />
        <Contact />
      </main>
      {open && <CaseStudy id={open.id} origin={open.origin} onClose={closeCase} onNav={navCase} />}
    </>
  );
}
