# Abuthakir S · Portfolio

Live: https://abuthakir.netlify.app/

Software Engineer (SDE-I) at Assure Technologies, Dubai. I build fintech products end to end: pay-ins and payouts, KYC/KYB, microservices, AWS, Kubernetes, Terraform and AI agents.

## The site is a guided tour
| Chapter | What happens |
| --- | --- |
| 00 Intro | Loader, then the name assembles letter by letter over a 3D particle globe. |
| 01 Who I am | A pinned statement lights up word by word as you scroll, then three roles: Builder, Operator, Lead. |
| 02 Skill tour | Seven skill groups, pinned. The particles morph into each group's shape (browser windows, service graph, card, database, cloud, CI/CD loop, neural net) while the tools orbit around it. |
| 03 How I deliver | A ring that turns with scroll: design, build, integrate, ship, operate, automate. |
| 04 Work | A horizontal project tour. Every project opens a full-screen case study with an animated architecture flow. |
| 05 Journey | A path that draws itself from 2023 to SDE-I today. |
| 06 Under pressure | Three real production incidents replayed as typing terminals. |
| 07 Contact | Email, links and résumé. |

## How it's built
- **Three.js:** one full-screen particle field (`src/components/ParticleField.js`); the shapes and the per-chapter presets are in `src/three/shapes.js`. Sections choose a preset with `data-scene`.
- **anime.js:** intros, letter splits, counters, the cursor, menus, SVG line drawing and motion paths.
- **Scroll engine:** `src/lib/scroll.js` runs a single requestAnimationFrame loop that feeds smoothed progress to the pinned chapters.
- **Content:** all text lives in `src/data/profile.js`.
- **Accessibility:** visitors who prefer reduced motion get a still page with all content shown.

## Run
```bash
npm install
npm start        # http://localhost:3000
npm run build    # production build in /build (Netlify publish directory)
```

Netlify sets `CI=true`, so ESLint warnings fail the build. Run `CI=true npm run build` before pushing.
