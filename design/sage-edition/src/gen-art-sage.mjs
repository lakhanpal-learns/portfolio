// Generates the botanical "sage arch + olive branch + data berries" artwork for the Sage & Stone edition.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
let seed = 20261227;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

// ---- main olive branch (cubic) ----
const P = [[206, 742], [350, 668], [326, 236], [652, 88]];
const bez = (t) => {
  const u = 1 - t;
  return [
    u*u*u*P[0][0] + 3*u*u*t*P[1][0] + 3*u*t*t*P[2][0] + t*t*t*P[3][0],
    u*u*u*P[0][1] + 3*u*u*t*P[1][1] + 3*u*t*t*P[2][1] + t*t*t*P[3][1],
  ];
};
const deriv = (t) => {
  const u = 1 - t;
  return [
    3*u*u*(P[1][0]-P[0][0]) + 6*u*t*(P[2][0]-P[1][0]) + 3*t*t*(P[3][0]-P[2][0]),
    3*u*u*(P[1][1]-P[0][1]) + 6*u*t*(P[2][1]-P[1][1]) + 3*t*t*(P[3][1]-P[2][1]),
  ];
};
const angleAt = (t) => Math.atan2(deriv(t)[1], deriv(t)[0]) * 180 / Math.PI;

const leafPalette = ['#36412F', '#44513B', '#56684B', '#75876A', '#8E9E80', '#A3B095'];
function leaf(x, y, ang, L, W, fill, opacity = 1) {
  const d = `M0 0 Q${(L * 0.34).toFixed(1)} ${(-W).toFixed(1)} ${L.toFixed(1)} 0 Q${(L * 0.34).toFixed(1)} ${W.toFixed(1)} 0 0 Z`;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})" opacity="${opacity}">`
    + `<path d="${d}" fill="${fill}"/>`
    + `<path d="M${(L * 0.08).toFixed(1)} 0 L${(L * 0.86).toFixed(1)} 0" stroke="#F1EADC" stroke-width=".9" opacity=".3"/>`
    + `</g>`;
}

let leaves = '';
const spots = [0.10, 0.18, 0.27, 0.35, 0.44, 0.52, 0.61, 0.69, 0.78, 0.86, 0.93];
spots.forEach((t, i) => {
  const [x, y] = bez(t);
  const a = angleAt(t);
  const both = i % 3 !== 2;
  const sides = both ? [1, -1] : [i % 2 ? 1 : -1];
  sides.forEach((s, j) => {
    const tt = Math.min(0.98, t + (j ? 0.03 : 0));
    const [lx, ly] = bez(tt);
    const L = 50 + 30 * Math.sin(Math.PI * tt) + rnd() * 10;
    const W = L * (0.3 + rnd() * 0.06);
    const spread = 46 + rnd() * 16;
    const col = leafPalette[Math.floor(rnd() * leafPalette.length)];
    leaves += leaf(lx, ly, a + s * spread, L, W, col, 0.92 + rnd() * 0.08);
  });
});
// terminal leaf
{
  const [x, y] = bez(0.975);
  leaves += leaf(x, y, angleAt(0.975) - 4, 66, 21, '#44513B');
}

// ---- small secondary sprig ----
const P2 = [[120, 700], [200, 640], [230, 520], [316, 430]];
const bez2 = (t) => {
  const u = 1 - t;
  return [
    u*u*u*P2[0][0] + 3*u*u*t*P2[1][0] + 3*u*t*t*P2[2][0] + t*t*t*P2[3][0],
    u*u*u*P2[0][1] + 3*u*u*t*P2[1][1] + 3*u*t*t*P2[2][1] + t*t*t*P2[3][1],
  ];
};
const deriv2 = (t) => {
  const u = 1 - t;
  return [
    3*u*u*(P2[1][0]-P2[0][0]) + 6*u*t*(P2[2][0]-P2[1][0]) + 3*t*t*(P2[3][0]-P2[2][0]),
    3*u*u*(P2[1][1]-P2[0][1]) + 6*u*t*(P2[2][1]-P2[1][1]) + 3*t*t*(P2[3][1]-P2[2][1]),
  ];
};
let sprigLeaves = '';
[0.22, 0.42, 0.62, 0.82].forEach((t) => {
  const [x, y] = bez2(t);
  const a = Math.atan2(deriv2(t)[1], deriv2(t)[0]) * 180 / Math.PI;
  const L = 40 + 10 * Math.sin(Math.PI * t);
  sprigLeaves += leaf(x, y, a + 52, L, L * 0.32, leafPalette[1 + Math.floor(rnd() * 3)], 0.95);
  sprigLeaves += leaf(x, y, a - 50, L * 0.9, L * 0.3, leafPalette[2 + Math.floor(rnd() * 3)], 0.95);
});
{
  const [x, y] = bez2(0.985);
  const a = Math.atan2(deriv2(0.985)[1], deriv2(0.985)[0]) * 180 / Math.PI;
  sprigLeaves += leaf(x, y, a, 44, 14, leafPalette[2]);
}

// ---- terracotta "berries" as data nodes on the main stem ----
let berries = '';
[[0.30, 7], [0.50, 8.5], [0.70, 7], [0.885, 6]].forEach(([t, r]) => {
  const [x, y] = bez(t);
  berries += `<g>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 9).toFixed(1)}" fill="none" stroke="#44513B" stroke-width=".9" stroke-dasharray="2 5" opacity=".55"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 2.6).toFixed(1)}" fill="#F1EADC" opacity=".9"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#B08968"/>
    <circle cx="${(x - r * 0.3).toFixed(1)}" cy="${(y - r * 0.3).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#D9BCA0" opacity=".8"/>
  </g>`;
});

const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 760" width="760" height="760">
<defs>
  <linearGradient id="sage" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#A0AD92"/><stop offset=".5" stop-color="#8C9A7B"/><stop offset="1" stop-color="#738469"/>
  </linearGradient>
  <linearGradient id="clay" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#D2AE8B"/><stop offset=".55" stop-color="#B98E68"/><stop offset="1" stop-color="#9E7553"/>
  </linearGradient>
  <radialGradient id="sun" cx=".3" cy=".22" r=".7">
    <stop offset="0" stop-color="#DCE5D2" stop-opacity=".5"/><stop offset="1" stop-color="#DCE5D2" stop-opacity="0"/>
  </radialGradient>
  <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".06"/></feComponentTransfer><feComposite operator="in" in2="SourceGraphic"/></filter>
</defs>

<!-- ground shadow -->
<ellipse cx="392" cy="737" rx="270" ry="13" fill="#36412F" opacity=".14" filter="url(#softShadow)"/>

<!-- sage arch -->
<path d="M166 738 V332 A214 214 0 0 1 594 332 V738 Z" fill="url(#sage)"/>
<path d="M166 738 V332 A214 214 0 0 1 594 332 V738 Z" fill="url(#sun)"/>
<path d="M196 738 V334 A184 184 0 0 1 564 334 V738" fill="none" stroke="#C5CEB8" stroke-width="1.3" opacity=".45"/>
<path d="M120 738 V332 A260 260 0 0 1 640 332" fill="none" stroke="#8C9A7B" stroke-width="1" opacity=".32"/>

<!-- terracotta disc -->
<circle cx="568" cy="596" r="96" fill="url(#clay)"/>
<circle cx="568" cy="596" r="72" fill="none" stroke="#E7CDB2" stroke-width="1.1" opacity=".4"/>
<ellipse cx="536" cy="562" rx="30" ry="18" fill="#E7CDB2" opacity=".28" transform="rotate(-32 536 562)"/>

<!-- small sage pebble / bowl -->
<g>
  <ellipse cx="236" cy="716" rx="72" ry="18" fill="#3E4C38" opacity=".25" filter="url(#softShadow)"/>
  <path d="M166 688 Q236 728 306 688 Q300 716 236 722 Q172 716 166 688 Z" fill="#5C6E52"/>
  <ellipse cx="236" cy="688" rx="70" ry="17" fill="#44543C"/>
  <ellipse cx="236" cy="691" rx="54" ry="11" fill="#6F8164"/>
</g>

<!-- branch stem -->
<path d="M112 730 C 190 690 214 650 236 610" fill="none" stroke="#44513B" stroke-width="3" stroke-linecap="round" opacity=".85"/>
<path d="M210 740 C 350 668 326 236 652 88" fill="none" stroke="#3E4B37" stroke-width="3.6" stroke-linecap="round"/>
<path d="M120 702 C 200 644 232 522 318 434" fill="none" stroke="#4C5C42" stroke-width="2.4" stroke-linecap="round"/>

<g>${sprigLeaves}</g>
<g>${leaves}</g>
<g>${berries}</g>
</svg>`;

fs.writeFileSync(path.join(dir, 'hero-art.svg'), art);

// ---- soft blurred leaf shadows for section backgrounds (transparent, 900x620) ----
const shadowLeaf = (x, y, ang, L, W) =>
  `<path d="M0 0 Q${(L * 0.38).toFixed(0)} ${(-W).toFixed(0)} ${L} 0 Q${(L * 0.38).toFixed(0)} ${W.toFixed(0)} 0 0 Z" transform="translate(${x} ${y}) rotate(${ang})" fill="#4E5A45"/>`;
const shadowDefs = [[40, 160, 35, 300, 84], [120, 30, 52, 280, 76], [250, 150, 20, 270, 68], [10, 300, 12, 250, 70], [330, 40, 64, 240, 60], [180, 360, 40, 230, 60], [360, 300, 28, 260, 66], [430, 120, 48, 220, 58]];
const shadows = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 520" width="720" height="520">
<defs><filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>
<g filter="url(#b)" opacity=".16">${shadowDefs.map(d => shadowLeaf(...d)).join('')}<path d="M20 250 C 160 220 300 160 520 20" stroke="#4E5A45" stroke-width="5" fill="none"/></g>
</svg>`;
fs.writeFileSync(path.join(dir, 'leaf-shadows.svg'), shadows);
console.log('hero-art.svg + leaf-shadows.svg written');
