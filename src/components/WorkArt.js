import { useEffect, useRef, useState } from 'react';
import { animate, createTimeline, stagger, svg } from 'animejs';
import { onceInView, prefersReduced } from '../lib/motion';

const C = { amber: '#ffb547', orange: '#ff7a1a', cyan: '#39d6ff', line: 'rgba(255,255,255,0.14)', text: '#cfd6e2', dim: '#5f6878' };

function PaymentsArt() {
  const nodes = ['Checkout', 'Pay-in', 'Redis', 'Webhook', 'Payout'];
  return (
    <svg viewBox="0 0 400 225">
      <path className="flow" d="M40 112 C 90 40, 130 40, 120 112 S 200 190, 200 112 S 270 40, 280 112 S 330 190, 360 112" fill="none" stroke={C.line} strokeWidth="2" />
      {nodes.map((n, i) => {
        const x = 40 + i * 80;
        return (
          <g key={n} className="node">
            <circle cx={x} cy={112} r="17" fill="#0d121c" stroke={i === 2 ? C.orange : C.cyan} strokeWidth="1.5" />
            <circle cx={x} cy={112} r="4" fill={i === 2 ? C.orange : C.cyan} />
            <text x={x} y={i % 2 ? 160 : 74} textAnchor="middle" fontSize="11" fill={C.text} fontFamily="JetBrains Mono">{n}</text>
          </g>
        );
      })}
      {[0, 1, 2].map((k) => <circle key={k} className="packet" r="5" style={{ opacity: 0 }} fill={k === 1 ? C.amber : '#7fe8ff'} />)}
      <text x="20" y="210" fontSize="10" fill={C.dim} fontFamily="JetBrains Mono">P2M · pay-in → settle → payout</text>
    </svg>
  );
}

function MicroArt() {
  const pts = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    return [200 + Math.cos(a) * 78, 112 + Math.sin(a) * 78];
  });
  return (
    <svg viewBox="0 0 400 225">
      {pts.map(([x, y], i) => (
        <line key={`l${i}`} className="spoke" x1="200" y1="112" x2={x} y2={y} stroke={C.line} strokeWidth="1.5" />
      ))}
      <circle cx="200" cy="112" r="26" fill="#140f09" stroke={C.orange} strokeWidth="1.5" />
      <text x="200" y="116" textAnchor="middle" fontSize="11" fill={C.amber} fontFamily="JetBrains Mono">PG</text>
      {pts.map(([x, y], i) => (
        <g key={`n${i}`} className="node">
          <polygon points={hex(x, y, 15)} fill="#0d121c" stroke={C.cyan} strokeWidth="1.4" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fill={C.text} fontFamily="JetBrains Mono">{`s${i + 1}`}</text>
        </g>
      ))}
      <text x="20" y="210" fontSize="10" fill={C.dim} fontFamily="JetBrains Mono">8+ services · WebSockets · 1 payment gateway</text>
    </svg>
  );
}

// LOOKSMATTER: storefront → API gateway → services, each with its own store.
function GatewayArt() {
  const nodes = [
    { x: 2, y: 97, w: 76, label: 'Storefront', stroke: C.cyan },
    { x: 104, y: 94, w: 72, h: 36, label: 'API gateway', stroke: C.orange, fill: '#140f09', color: C.amber },
    { x: 215, y: 47, w: 80, label: 'core', stroke: C.cyan },
    { x: 215, y: 147, w: 80, label: 'orders', stroke: C.cyan },
    { x: 318, y: 47, w: 66, label: 'MongoDB', stroke: C.line },
    { x: 318, y: 147, w: 66, label: 'UPI', stroke: C.amber, color: C.amber },
  ];
  return (
    <svg viewBox="0 0 400 225">
      <path className="flow" d="M40 112 L140 112 C 190 112, 205 162, 255 162 L351 162" fill="none" stroke={C.line} strokeWidth="2" />
      <path className="flow" d="M140 112 C 190 112, 205 62, 255 62 L351 62" fill="none" stroke={C.line} strokeWidth="2" />
      {/* packets travel under the boxes, so they show only between services */}
      {[0, 1, 2].map((k) => <circle key={k} className="packet" r="4.5" style={{ opacity: 0 }} fill={k === 1 ? C.amber : '#7fe8ff'} />)}
      {nodes.map((n) => {
        const h = n.h || 30;
        return (
          <g key={n.label} className="node">
            <rect x={n.x} y={n.y} width={n.w} height={h} rx="7" fill={n.fill || '#0d121c'} stroke={n.stroke} strokeWidth="1.4" />
            <text x={n.x + n.w / 2} y={n.y + h / 2 + 4} textAnchor="middle" fontSize="10" fill={n.color || C.text} fontFamily="JetBrains Mono">{n.label}</text>
          </g>
        );
      })}
      <text x="20" y="210" fontSize="10" fill={C.dim} fontFamily="JetBrains Mono">gateway · 2 services · DB per service · UPI</text>
    </svg>
  );
}
const hex = (x, y, r) => Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i + Math.PI / 6;
  return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

function IacArt() {
  const rows = [
    ['module "network"', 'VPC · 3 AZs'],
    ['module "eks_cluster"', 'Auto Mode · KMS'],
    ['module "k8s_microservice"', 'HPA · PDB · probes'],
    ['module "api_firewall"', 'WAF rate limits'],
    ['module "storefront_cdn"', 'S3 + CloudFront'],
  ];
  return (
    <svg viewBox="0 0 400 225">
      <text x="22" y="34" fontSize="11" fill={C.dim} fontFamily="JetBrains Mono">$ ./tf.sh prod apply</text>
      {rows.map(([m, d], i) => (
        <g key={m} className="node">
          <rect x="22" y={50 + i * 31} width="356" height="24" rx="6" fill="#0d121c" stroke={C.line} />
          <text x="34" y={66 + i * 31} fontSize="11" fill={C.cyan} fontFamily="JetBrains Mono">{m}</text>
          <text x="366" y={66 + i * 31} fontSize="10" fill={C.amber} textAnchor="end" fontFamily="JetBrains Mono">{d}</text>
        </g>
      ))}
    </svg>
  );
}

function MobileArt() {
  return (
    <svg viewBox="0 0 400 225">
      <rect x="150" y="18" width="100" height="190" rx="16" fill="#0d121c" stroke={C.line} strokeWidth="1.5" />
      <text x="200" y="50" textAnchor="middle" fontSize="11" fill={C.text} fontFamily="JetBrains Mono">Resale value</text>
      <text className="price" x="200" y="82" textAnchor="middle" fontSize="22" fill={C.amber} fontFamily="Space Grotesk" fontWeight="700">AED 0</text>
      <path className="flow" d="M165 170 L185 150 L200 158 L215 128 L235 116" fill="none" stroke={C.cyan} strokeWidth="2" />
      {[0, 1, 2].map((i) => <rect key={i} className="node" x={168} y={96 + i * 0} width={64 - i * 18} height="6" rx="3" fill={C.line} transform={`translate(0 ${i * 12})`} />)}
      <text x="20" y="210" fontSize="10" fill={C.dim} fontFamily="JetBrains Mono">price-evaluation engine</text>
    </svg>
  );
}

function StoresArt() {
  const stores = ['Fashion', 'Accessories', 'Sweets', 'Meat', 'Sports', 'More'];
  return (
    <svg viewBox="0 0 400 225">
      {stores.map((n, i) => {
        const x = 26 + (i % 3) * 122;
        const y = 22 + Math.floor(i / 3) * 92;
        return (
          <g key={n} className="node">
            <rect x={x} y={y} width="104" height="78" rx="10" fill="#0d121c" stroke={i === 0 ? C.amber : C.line} />
            <rect x={x + 10} y={y + 10} width="84" height="34" rx="6" fill={i % 2 ? 'rgba(57,214,255,0.12)' : 'rgba(255,181,71,0.12)'} />
            <text x={x + 10} y={y + 62} fontSize="11" fill={C.text} fontFamily="JetBrains Mono">{n}</text>
            <circle cx={x + 88} cy={y + 58} r="7" fill="none" stroke={i % 2 ? C.cyan : C.amber} strokeWidth="1.4" />
          </g>
        );
      })}
      <text x="26" y="216" fontSize="10" fill={C.dim} fontFamily="JetBrains Mono">10+ stores · all live</text>
    </svg>
  );
}

const ARTS = { payments: PaymentsArt, micro: MicroArt, gateway: GatewayArt, iac: IacArt, mobile: MobileArt, stores: StoresArt };

export default function WorkArt({ kind, image, title }) {
  const ref = useRef(null);
  const [imgOk, setImgOk] = useState(Boolean(image));
  const Art = ARTS[kind] || MicroArt;
  const showImage = image && imgOk;

  useEffect(() => {
    const el = ref.current;
    if (!el || showImage || prefersReduced()) return undefined;
    const anims = [];
    const stop = onceInView(el, () => {
      const flows = el.querySelectorAll('.flow, .spoke');
      if (flows.length) {
        anims.push(animate(svg.createDrawable(flows), { draw: ['0 0', '0 1'], duration: 1400, delay: stagger(80), ease: 'inOut(3)' }));
      }
      anims.push(animate(el.querySelectorAll('.node'), { opacity: [0, 1], scale: [0.6, 1], duration: 700, delay: stagger(90), ease: 'outBack(1.6)' }));
      const path = el.querySelector('path.flow');
      const packets = el.querySelectorAll('.packet');
      if (path && packets.length) {
        packets.forEach((p, i) => {
          anims.push(animate(p, { ...svg.createMotionPath(path), onBegin: () => { p.style.opacity = 1; }, duration: 3600, delay: 1200 + i * 1200, loop: true, ease: 'linear' }));
        });
      }
      const price = el.querySelector('.price');
      if (price) {
        const s = { v: 0 };
        anims.push(animate(s, { v: 1840, duration: 2200, delay: 600, ease: 'out(3)', onUpdate: () => { price.textContent = `AED ${Math.round(s.v)}`; } }));
      }
      if (el.querySelector('.spoke')) {
        const tl = createTimeline({ loop: true, delay: 1600 });
        tl.add(el.querySelectorAll('.node polygon'), { stroke: ['#39d6ff', '#ffb547', '#39d6ff'], duration: 900, delay: stagger(140) });
        anims.push(tl);
      }
    });
    return () => { stop(); anims.forEach((a) => a.revert && a.revert()); };
  }, [showImage]);

  return (
    <div className="work-art" ref={ref}>
      {showImage ? (
        <img src={image} alt={`${title} screenshot`} loading="lazy" onError={() => setImgOk(false)} />
      ) : (
        <Art />
      )}
    </div>
  );
}
