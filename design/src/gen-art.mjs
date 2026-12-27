// Generates the "liquid gold data ribbon" SVG used in the design mockups.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
let seed = 20261227;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

const W = 760, H = 760;
const P = [[60, 640], [340, 700], [120, 170], [690, 120]]; // base cubic: start, c1, c2, end
const bez = (t, p = P) => {
  const u = 1 - t;
  return [
    u*u*u*p[0][0] + 3*u*u*t*p[1][0] + 3*u*t*t*p[2][0] + t*t*t*p[3][0],
    u*u*u*p[0][1] + 3*u*u*t*p[1][1] + 3*u*t*t*p[2][1] + t*t*t*p[3][1],
  ];
};
// offset a cubic's control points along a diagonal normal to create a silk band
const off = (k, f = 1) => [
  [P[0][0] + k * 9.5 * f, P[0][1] - k * 5.0 * f],
  [P[1][0] + k * 8.0 * f, P[1][1] - k * 4.2 * f],
  [P[2][0] + k * 9.0 * f, P[2][1] - k * 4.8 * f],
  [P[3][0] + k * 9.5 * f, P[3][1] - k * 5.0 * f],
];
const pathOf = (p) => `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} C${p[1][0].toFixed(1)} ${p[1][1].toFixed(1)} ${p[2][0].toFixed(1)} ${p[2][1].toFixed(1)} ${p[3][0].toFixed(1)} ${p[3][1].toFixed(1)}`;

let glow = '', sharp = '', sheen = '';
const RANGE = 9;
for (let i = -RANGE; i <= RANGE; i++) {
  const k = i + (rnd() - 0.5) * 0.35;
  const g = Math.exp(-Math.pow(k / 4.2, 2));
  const p = off(k, 0.92 + 0.16 * Math.exp(-Math.pow(k / 5, 2)));
  const d = pathOf(p);
  glow += `<path d="${d}" fill="none" stroke="url(#gold)" stroke-width="${(7 + 16 * g).toFixed(1)}" opacity="${(0.05 + 0.2 * g).toFixed(3)}"/>`;
  sharp += `<path d="${d}" fill="none" stroke="url(#gold)" stroke-width="${(0.9 + 1.9 * g).toFixed(2)}" opacity="${(0.16 + 0.74 * g).toFixed(3)}"/>`;
  if (Math.abs(k) < 1.2) {
    sheen += `<path d="${d}" fill="none" stroke="url(#sheen)" stroke-width="${(2.2 + 1.4 * g).toFixed(2)}" opacity=".9"/>`;
  }
}
// secondary thin counter-ribbon for depth
let counter = '';
for (let i = 0; i < 5; i++) {
  const p = [[70, 660 + i * 5], [250 - i * 12, 560], [430 + i * 10, 420], [700, 300 + i * 7]];
  counter += `<path d="${pathOf(p)}" fill="none" stroke="url(#gold)" stroke-width="${1.1 - i * 0.12}" opacity="${0.34 - i * 0.055}"/>`;
}

// particles drifting along the ribbon
let dots = '';
for (let n = 0; n < 120; n++) {
  const t = rnd();
  const b = bez(t);
  const spread = (rnd() + rnd() + rnd() - 1.5) * 62;
  const x = b[0] + spread * 0.88, y = b[1] - spread * 0.46;
  const r = 0.7 + rnd() * 1.9;
  const o = 0.18 + rnd() * 0.65;
  dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${rnd() > 0.75 ? '#F7E7BE' : '#D4AF6A'}" opacity="${o.toFixed(2)}"/>`;
}

// precision ring + ticks
const cx = 400, cy = 380;
let ticks = '';
for (let a = 0; a < 360; a += 6) {
  const rad = (a * Math.PI) / 180;
  const long = a % 30 === 0;
  const r1 = 300, r2 = long ? 314 : 307;
  ticks += `<line x1="${(cx + Math.cos(rad) * r1).toFixed(1)}" y1="${(cy + Math.sin(rad) * r1).toFixed(1)}" x2="${(cx + Math.cos(rad) * r2).toFixed(1)}" y2="${(cy + Math.sin(rad) * r2).toFixed(1)}" stroke="#D4AF6A" stroke-width="${long ? 1.1 : 0.7}" opacity="${long ? 0.5 : 0.26}"/>`;
}

// glowing nodes on the curve
const nodes = [0.14, 0.38, 0.62, 0.86].map((t, idx) => {
  const [x, y] = bez(t, off(0, 1));
  return `<g>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="url(#nodeGlow)"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="#F7E7BE"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="none" stroke="#D4AF6A" stroke-width="1" opacity=".7"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="24" fill="none" stroke="#D4AF6A" stroke-width=".7" opacity=".28" stroke-dasharray="2 5"/>
  </g>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <linearGradient id="gold" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#6E5225"/><stop offset=".22" stop-color="#D4AF6A"/>
    <stop offset=".48" stop-color="#F7E7BE"/><stop offset=".7" stop-color="#D4AF6A"/>
    <stop offset="1" stop-color="#7A5A2A"/>
  </linearGradient>
  <linearGradient id="sheen" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#D4AF6A" stop-opacity="0"/><stop offset=".35" stop-color="#D4AF6A" stop-opacity=".5"/>
    <stop offset=".5" stop-color="#FFF3D6"/><stop offset=".68" stop-color="#D4AF6A" stop-opacity=".5"/>
    <stop offset="1" stop-color="#D4AF6A" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="halo" cx=".55" cy=".5" r=".55">
    <stop offset="0" stop-color="#D4AF6A" stop-opacity=".26"/><stop offset=".5" stop-color="#B8914F" stop-opacity=".08"/><stop offset="1" stop-color="#0B0C10" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="nodeGlow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#F7E7BE" stop-opacity=".75"/><stop offset=".4" stop-color="#D4AF6A" stop-opacity=".3"/><stop offset="1" stop-color="#D4AF6A" stop-opacity="0"/>
  </radialGradient>
  <filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>
<circle cx="${cx}" cy="${cy}" r="370" fill="url(#halo)"/>
<g>
  <circle cx="${cx}" cy="${cy}" r="300" fill="none" stroke="#D4AF6A" stroke-width=".8" opacity=".2"/>
  <circle cx="${cx}" cy="${cy}" r="248" fill="none" stroke="#D4AF6A" stroke-width=".8" opacity=".12" stroke-dasharray="3 9"/>
  <circle cx="${cx}" cy="${cy}" r="330" fill="none" stroke="#D4AF6A" stroke-width=".6" opacity=".1"/>
  ${ticks}
</g>
<g filter="url(#blur)">${glow}</g>
<g filter="url(#soft)">${sharp}</g>
<g filter="url(#soft)">${sheen}</g>
<g>${counter}</g>
<g>${dots}</g>
<g>${nodes}</g>
</svg>`;
fs.writeFileSync(path.join(dir, 'ribbon.svg'), svg);
console.log('ribbon.svg written', svg.length);
