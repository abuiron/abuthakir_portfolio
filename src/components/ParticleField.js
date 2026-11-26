import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SHAPES, SCENES } from '../three/shapes';
import { introStore, sceneStore } from '../lib/scroll';

// One full-screen particle field behind the whole page. Each chapter sets a
// scene; the particles flow into that scene's shape, colour and position.

const VERT = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uPR;
uniform float uBurst;
uniform vec2 uMouse;
attribute float aRand;
attribute vec3 aDir;
varying float vRand;
varying float vY;
varying float vTw;
void main() {
  vec3 p = position;
  float wave = sin(uTime * 0.9 + aRand * 40.0) * 0.035;
  p += aDir * (wave + uBurst * (0.4 + aRand * 1.8));
  vec4 world = modelMatrix * vec4(p, 1.0);
  vec2 d = world.xy - uMouse;
  float len = length(d);
  float f = smoothstep(1.25, 0.0, len);
  world.xy += (len > 0.0001 ? d / len : vec2(0.0)) * f * 0.6;
  world.z += f * 0.4;
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPR * (0.5 + aRand * 0.95) * (10.0 / -mv.z) * (1.0 + f * 1.2);
  vRand = aRand;
  vY = position.y;
  vTw = 0.55 + 0.45 * sin(uTime * 1.6 + aRand * 60.0);
}`;

const FRAG = /* glsl */ `
uniform vec3 uA;
uniform vec3 uB;
uniform float uOpacity;
varying float vRand;
varying float vY;
varying float vTw;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d);
  a = a * 0.55 + smoothstep(0.22, 0.0, d) * 0.6;
  float m = clamp(vRand * 0.75 + vY * 0.12 + 0.1, 0.0, 1.0);
  vec3 col = mix(uA, uB, m);
  gl_FragColor = vec4(col, a * vTw * uOpacity);
}`;

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export default function ParticleField() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 760px)').matches;
    const N = small ? 4200 : 9000;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      return undefined; // no WebGL: the page still works without the field
    }
    const PR = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(PR);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 10);
    const halfH = Math.tan(THREE.MathUtils.degToRad(20)) * 10;

    const outer = new THREE.Group();
    const inner = new THREE.Group();
    outer.add(inner);
    scene.add(outer);

    // geometry --------------------------------------------------------------
    const cache = {};
    const shape = (k) => {
      if (!cache[k]) cache[k] = SHAPES[k](N);
      return cache[k];
    };
    const cur = new Float32Array(shape(reduced ? 'sphere' : 'scatter'));
    let target = shape(reduced ? 'sphere' : 'scatter');
    const rand = new Float32Array(N);
    const dir = new Float32Array(N * 3);
    const speed = new Float32Array(N);
    for (let i = 0; i < N; i += 1) {
      rand[i] = Math.random();
      speed[i] = 0.028 + Math.random() * 0.05;
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      dir[i * 3] = Math.sin(b) * Math.cos(a);
      dir[i * 3 + 1] = Math.cos(b);
      dir[i * 3 + 2] = Math.sin(b) * Math.sin(a);
    }
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(cur, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
    geo.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);

    const uniforms = {
      uTime: { value: 0 },
      uSize: { value: small ? 4.2 : 4.0 },
      uPR: { value: PR },
      uBurst: { value: 0 },
      uMouse: { value: new THREE.Vector2(999, 999) },
      uA: { value: new THREE.Color(SCENES.globe.a) },
      uB: { value: new THREE.Color(SCENES.globe.b) },
      uOpacity: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    inner.add(points);

    // far star dust for depth
    const SD = small ? 500 : 1200;
    const sp = new Float32Array(SD * 3);
    for (let i = 0; i < SD; i += 1) {
      sp[i * 3] = (Math.random() - 0.5) * 40;
      sp[i * 3 + 1] = (Math.random() - 0.5) * 24;
      sp[i * 3 + 2] = -6 - Math.random() * 14;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.045, color: 0x8896ab, transparent: true, opacity: 0.45, depthWrite: false }));
    scene.add(stars);

    // state -----------------------------------------------------------------
    let cfg = reduced ? SCENES.globe : SCENES.intro;
    const colA = new THREE.Color(cfg.a);
    const colB = new THREE.Color(cfg.b);
    let aspect = 1;
    let mobile = small;

    const applyScene = (name) => {
      if (!introStore.get() && !reduced) return;
      const next = SCENES[name] || SCENES.globe;
      if (next === cfg) return;
      const shapeChanged = next.shape !== cfg.shape;
      cfg = next;
      target = shape(cfg.shape);
      colA.set(cfg.a);
      colB.set(cfg.b);
      if (shapeChanged && !reduced) uniforms.uBurst.value = Math.max(uniforms.uBurst.value, 0.55);
      if (reduced) {
        cur.set(target);
        posAttr.needsUpdate = true;
        uniforms.uA.value.copy(colA);
        uniforms.uB.value.copy(colB);
        placeInstant();
        render();
      }
    };

    const placeTargets = () => {
      const halfW = halfH * aspect;
      const fit = mobile ? Math.min(1, halfW / 2.9) : 1;
      return {
        x: (mobile ? 0 : cfg.x) * halfW,
        y: (mobile ? cfg.my || 0 : cfg.y) * halfH,
        s: cfg.s * fit * (mobile ? cfg.ms || 1 : 1),
        op: mobile ? cfg.mop ?? cfg.op * 0.6 : cfg.op,
      };
    };
    const placeInstant = () => {
      const t = placeTargets();
      outer.position.set(t.x, t.y, 0);
      outer.scale.setScalar(t.s);
      inner.rotation.x = cfg.rx || 0;
      inner.rotation.y = cfg.ry || 0;
      uniforms.uOpacity.value = t.op;
    };

    const render = () => renderer.render(scene, camera);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      aspect = w / h;
      mobile = w <= 760;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      if (reduced) {
        placeInstant();
        render();
      }
    };
    window.addEventListener('resize', resize);
    resize();

    // pointer ---------------------------------------------------------------
    const ndc = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();
    const mouseTarget = new THREE.Vector2(999, 999);
    const tilt = { x: 0, y: 0 };
    let hasMouse = false;
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit)) {
        mouseTarget.set(hit.x, hit.y);
        hasMouse = true;
      }
      tilt.x = ndc.x;
      tilt.y = ndc.y;
    };
    const onLeave = () => { mouseTarget.set(999, 999); hasMouse = false; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    const unsubScene = sceneStore.sub(applyScene);
    const unsubIntro = introStore.sub((done) => {
      if (done) {
        cfg = SCENES.intro;
        applyScene(sceneStore.get());
        uniforms.uBurst.value = 0;
      }
    });

    if (reduced) {
      cfg = SCENES.globe;
      placeInstant();
      render();
      return () => {
        unsubScene();
        unsubIntro();
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerleave', onLeave);
        geo.dispose(); mat.dispose(); sg.dispose(); stars.material.dispose(); renderer.dispose();
        if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      };
    }

    // loop ------------------------------------------------------------------
    const clock = new THREE.Clock();
    let raf = 0;
    let lastScroll = window.scrollY;
    let scrollVel = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.25);
      const t = clock.elapsedTime;
      uniforms.uTime.value = t;

      // morph
      const fr = dt * 60; // frame-rate independent easing
      const ez = (x) => 1 - Math.pow(1 - x, fr);
      for (let i = 0, j = 0; i < N; i += 1, j += 3) {
        const k = 1 - Math.pow(1 - speed[i], fr);
        cur[j] += (target[j] - cur[j]) * k;
        cur[j + 1] += (target[j + 1] - cur[j + 1]) * k;
        cur[j + 2] += (target[j + 2] - cur[j + 2]) * k;
      }
      posAttr.needsUpdate = true;
      uniforms.uBurst.value *= Math.pow(0.93, fr);

      // colour, placement, opacity
      uniforms.uA.value.lerp(colA, ez(0.04));
      uniforms.uB.value.lerp(colB, ez(0.04));
      const tg = placeTargets();
      outer.position.x += (tg.x - outer.position.x) * ez(0.045);
      outer.position.y += (tg.y - outer.position.y) * ez(0.045);
      const s = outer.scale.x + (tg.s - outer.scale.x) * ez(0.045);
      outer.scale.setScalar(s);
      uniforms.uOpacity.value += (tg.op - uniforms.uOpacity.value) * ez(0.04);

      // rotation: spin or sway, plus scroll momentum and pointer tilt
      const sy = window.scrollY;
      scrollVel += ((sy - lastScroll) * 0.0009 - scrollVel) * 0.2;
      lastScroll = sy;
      if (cfg.wobble) {
        const want = (cfg.ry || 0) + Math.sin(t * 0.45) * 0.32;
        inner.rotation.y += wrap(want - inner.rotation.y) * ez(0.04) + scrollVel;
      } else {
        inner.rotation.y += (cfg.spin || 0.1) * dt + scrollVel;
      }
      inner.rotation.x += ((cfg.rx || 0) - inner.rotation.x) * ez(0.04);
      outer.rotation.y += (tilt.x * 0.18 - outer.rotation.y) * ez(0.05);
      outer.rotation.x += (-tilt.y * 0.12 - outer.rotation.x) * ez(0.05);

      // mouse ripple, in the field's world space
      const m = uniforms.uMouse.value;
      if (hasMouse) {
        if (m.x > 900) m.copy(mouseTarget);
        m.lerp(mouseTarget, ez(0.18));
      } else {
        m.set(999, 999);
      }

      stars.rotation.y = t * 0.004;
      stars.position.y = sy * 0.0006;
      render();
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      unsubScene();
      unsubIntro();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      geo.dispose();
      mat.dispose();
      sg.dispose();
      stars.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="field" ref={mountRef} aria-hidden="true" />;
}
