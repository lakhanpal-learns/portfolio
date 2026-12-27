import type { ReactNode } from 'react';
import type { ArtVariant } from '../data/projects';

/**
 * Hand-built line-art covers for every project (olive + sage + clay on tinted paper).
 * viewBox 0 0 340 180 — drawn to sit on the right side of a project cover.
 */
export function ProjectArt({ variant }: { variant: ArtVariant }) {
  return (
    <svg
      viewBox="0 0 340 180"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {art[variant]}
    </svg>
  );
}

const art: Record<ArtVariant, ReactNode> = {
  /* ── 01 · Banking CDC — database → Debezium → Kafka → object store ── */
  cdc: (
    <>
      <path d="M196 178 V100 A62 62 0 0 1 320 100 V178 Z" fill="rgba(54,65,47,.08)" />
      <path d="M210 178 V104 A48 48 0 0 1 306 104 V178" stroke="#8C9A7B" strokeWidth="1.3" opacity=".85" />
      <g stroke="#4A5642" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1 7" opacity=".55">
        <path d="M70 92 H94" />
        <path d="M148 92 H168" />
        <path d="M240 92 H252" />
      </g>
      <g stroke="#8A6243" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M86 92 h6 m-3 -3 l3 3 l-3 3" />
        <path d="M160 92 h6 m-3 -3 l3 3 l-3 3" />
        <path d="M244 92 h6 m-3 -3 l3 3 l-3 3" />
      </g>
      <g stroke="#44513B" strokeWidth="1.6">
        <ellipse cx="44" cy="72" rx="26" ry="10" fill="#FBF8F2" />
        <path d="M18 72 V116 A26 10 0 0 0 70 116 V72" fill="rgba(54,65,47,.06)" />
        <path d="M18 94 A26 10 0 0 0 70 94" opacity=".5" strokeWidth="1.1" />
      </g>
      <g stroke="#8A6243" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M122 62 L148 77 V107 L122 122 L96 107 V77 Z" fill="rgba(176,137,104,.16)" />
        <path d="M122 77 L134 84 V100 L122 107 L110 100 V84 Z" fill="rgba(176,137,104,.3)" strokeWidth="1.1" />
      </g>
      <circle cx="122" cy="92" r="3.2" fill="#8A6243" />
      <g stroke="#44513B" strokeWidth="1.5">
        <path d="M196 76 L206 92 M196 108 L206 92" />
        <circle cx="193" cy="72" r="11" fill="#FBF8F2" />
        <circle cx="193" cy="112" r="11" fill="#FBF8F2" />
        <circle cx="215" cy="92" r="11" fill="#5C7050" stroke="#3F4E37" />
      </g>
      <g fill="#B08968">
        <circle cx="193" cy="72" r="2.6" />
        <circle cx="193" cy="112" r="2.6" />
      </g>
      <circle cx="215" cy="92" r="2.6" fill="#F8F4EC" />
      <g stroke="#44513B" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M258 73 V101 L286 116 V88 Z" fill="rgba(54,65,47,.07)" />
        <path d="M314 73 V101 L286 116 V88 Z" fill="rgba(54,65,47,.03)" />
        <path d="M286 58 L314 73 L286 88 L258 73 Z" fill="rgba(140,154,123,.45)" stroke="#4E6044" />
        <path d="M272 65.5 L300 80.5 M286 88 V102" opacity=".45" strokeWidth="1" stroke="#36412F" />
      </g>
      <g stroke="rgba(54,65,47,.25)" strokeWidth="1">
        <path d="M18 154 H320" />
        <path d="M44 150 v8" />
        <path d="M122 150 v8" />
        <path d="M205 150 v8" />
        <path d="M286 150 v8" />
      </g>
      <g fill="#B08968">
        <circle cx="44" cy="154" r="2.7" />
        <circle cx="122" cy="154" r="2.7" />
        <circle cx="205" cy="154" r="2.7" />
        <circle cx="286" cy="154" r="2.7" />
      </g>
    </>
  ),

  /* ── 04 · Stock market pipeline — candlesticks + trend ── */
  stock: (
    <>
      <path d="M204 178 V100 A62 62 0 0 1 328 100 V178 Z" fill="rgba(140,154,123,.2)" />
      <g stroke="rgba(54,65,47,.12)" strokeWidth="1">
        <path d="M26 44 H318" />
        <path d="M26 84 H318" />
        <path d="M26 124 H318" />
      </g>
      <g strokeLinecap="round">
        <path d="M60 62 V128" stroke="#36412F" strokeWidth="1.3" />
        <path d="M98 52 V116" stroke="#36412F" strokeWidth="1.3" />
        <path d="M136 70 V132" stroke="#8A6243" strokeWidth="1.3" />
        <path d="M174 40 V106" stroke="#36412F" strokeWidth="1.3" />
        <path d="M212 48 V120" stroke="#8A6243" strokeWidth="1.3" />
        <path d="M250 30 V94" stroke="#36412F" strokeWidth="1.3" />
        <path d="M288 20 V82" stroke="#36412F" strokeWidth="1.3" />
      </g>
      <g strokeWidth="1.3">
        <rect x="51" y="84" width="18" height="34" rx="2.5" fill="rgba(251,248,242,.9)" stroke="#36412F" />
        <rect x="89" y="62" width="18" height="40" rx="2.5" fill="rgba(140,154,123,.6)" stroke="#36412F" />
        <rect x="127" y="88" width="18" height="28" rx="2.5" fill="rgba(176,137,104,.45)" stroke="#8A6243" />
        <rect x="165" y="54" width="18" height="34" rx="2.5" fill="rgba(140,154,123,.6)" stroke="#36412F" />
        <rect x="203" y="76" width="18" height="30" rx="2.5" fill="rgba(176,137,104,.45)" stroke="#8A6243" />
        <rect x="241" y="42" width="18" height="34" rx="2.5" fill="rgba(140,154,123,.7)" stroke="#36412F" />
        <rect x="279" y="30" width="18" height="36" rx="2.5" fill="rgba(92,112,80,.75)" stroke="#3F4E37" />
      </g>
      <path d="M44 116 C 104 106, 168 82, 298 24" stroke="#8A6243" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 0" />
      <circle cx="298" cy="24" r="4.2" fill="#B08968" stroke="#FBF8F2" strokeWidth="1.6" />
      <g fill="rgba(54,65,47,.45)">
        <circle cx="60" cy="142" r="2" />
        <circle cx="98" cy="142" r="2" />
        <circle cx="136" cy="142" r="2" />
        <circle cx="174" cy="142" r="2" />
        <circle cx="212" cy="142" r="2" />
        <circle cx="250" cy="142" r="2" />
        <circle cx="288" cy="142" r="2" />
      </g>
    </>
  ),

  /* ── 08 · JPMorgan quant — forecast line with confidence band ── */
  jpm: (
    <>
      <path d="M204 178 V100 A62 62 0 0 1 328 100 V178 Z" fill="rgba(140,154,123,.24)" />
      <g stroke="rgba(54,65,47,.14)" strokeWidth="1">
        <path d="M46 58 H312" />
        <path d="M46 86 H312" />
        <path d="M46 114 H312" />
      </g>
      <path d="M46 28 V140 H312" stroke="rgba(54,65,47,.3)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M262 64 C 278 58, 290 48, 304 42 L304 78 C 290 80, 276 76, 262 64 Z" fill="rgba(176,137,104,.2)" />
      <path d="M46 122 C 78 112, 96 96, 124 102 C 150 108, 164 80, 196 84 C 220 88, 238 68, 262 64" stroke="#36412F" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M262 64 C 276 60, 290 48, 304 42" stroke="#8A6243" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 6" fill="none" />
      <circle cx="262" cy="64" r="4.5" fill="#FBF8F2" stroke="#36412F" strokeWidth="2" />
      <circle cx="304" cy="42" r="4.5" fill="#B08968" stroke="#FBF8F2" strokeWidth="1.6" />
      <g fill="rgba(54,65,47,.4)">
        <circle cx="70" cy="116" r="2" />
        <circle cx="124" cy="102" r="2" />
        <circle cx="196" cy="84" r="2" />
      </g>
      <path d="M56 36 h22 M56 42 h14" stroke="#8A6243" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
    </>
  ),

  /* ── 09 · Vrinda store — shopping bag + KPI tiles + donut ── */
  vrinda: (
    <>
      <path d="M204 178 V98 A64 64 0 0 1 332 98 V178 Z" fill="rgba(176,137,104,.2)" />
      <rect x="146" y="40" width="66" height="42" rx="9" fill="rgba(251,248,242,.82)" stroke="rgba(54,65,47,.16)" />
      <path d="M158 54 H184 M158 64 H174" stroke="#4A5642" strokeWidth="2" strokeLinecap="round" opacity=".55" />
      <circle cx="198" cy="54" r="5" fill="#B08968" />
      <rect x="146" y="94" width="66" height="46" rx="9" fill="rgba(251,248,242,.82)" stroke="rgba(54,65,47,.16)" />
      <rect x="158" y="116" width="8" height="16" rx="2" fill="#8C9A7B" />
      <rect x="170" y="106" width="8" height="26" rx="2" fill="#5C7050" />
      <rect x="182" y="112" width="8" height="20" rx="2" fill="#B08968" />
      <rect x="194" y="100" width="8" height="32" rx="2" fill="#3F4E37" />
      <g stroke="#36412F" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M28 72 H100 L108 134 H20 Z" fill="#FBF8F2" />
        <path d="M44 72 A20 20 0 0 1 84 72" fill="none" />
      </g>
      <rect x="42" y="98" width="10" height="22" rx="2" fill="rgba(140,154,123,.7)" />
      <rect x="58" y="88" width="10" height="32" rx="2" fill="rgba(92,112,80,.8)" />
      <rect x="74" y="102" width="10" height="18" rx="2" fill="rgba(176,137,104,.8)" />
      <circle cx="268" cy="80" r="24" stroke="rgba(54,65,47,.16)" strokeWidth="10" fill="none" />
      <path d="M268 56 A24 24 0 0 1 286.4 95.4" stroke="#B08968" strokeWidth="10" fill="none" />
      <circle cx="268" cy="80" r="9" fill="#FBF8F2" stroke="rgba(54,65,47,.25)" strokeWidth="1.2" />
    </>
  ),

  /* ── 10 · Global job tracker — globe + country bars ── */
  jobs: (
    <>
      <path d="M198 178 V100 A62 62 0 0 1 322 100 V178 Z" fill="rgba(140,154,123,.24)" />
      <circle cx="92" cy="86" r="46" fill="rgba(251,248,242,.72)" stroke="#36412F" strokeWidth="1.6" />
      <ellipse cx="92" cy="86" rx="20" ry="46" stroke="#4A5642" strokeWidth="1.1" opacity=".55" />
      <ellipse cx="92" cy="86" rx="36" ry="46" stroke="#4A5642" strokeWidth="1" opacity=".35" />
      <path d="M48 74 H136 M46 98 H138" stroke="#4A5642" strokeWidth="1.1" opacity=".45" />
      <g fill="#B08968">
        <circle cx="78" cy="62" r="3" />
        <circle cx="112" cy="76" r="3" />
        <circle cx="88" cy="104" r="3" />
        <circle cx="120" cy="102" r="2.4" />
        <circle cx="66" cy="88" r="2.4" />
      </g>
      <g stroke="rgba(54,65,47,.12)" strokeWidth="1">
        <path d="M168 120 H322" />
        <path d="M168 94 H322" />
        <path d="M168 68 H322" />
      </g>
      <rect x="180" y="98" width="15" height="34" rx="3" fill="rgba(140,154,123,.55)" />
      <rect x="204" y="84" width="15" height="48" rx="3" fill="rgba(140,154,123,.7)" />
      <rect x="228" y="92" width="15" height="40" rx="3" fill="rgba(92,112,80,.65)" />
      <rect x="252" y="66" width="15" height="66" rx="3" fill="rgba(92,112,80,.8)" />
      <rect x="276" y="76" width="15" height="56" rx="3" fill="rgba(176,137,104,.75)" />
      <rect x="300" y="50" width="15" height="82" rx="3" fill="#4E6044" />
      <path d="M188 84 L212 70 L236 78 L260 54 L284 62 L308 38" stroke="#36412F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="308" cy="38" r="4" fill="#B08968" stroke="#FBF8F2" strokeWidth="1.4" />
    </>
  ),

  /* ── 02 · Uber — streams into a layered lakehouse ── */
  uber: (
    <>
      <path d="M190 178 V98 A66 66 0 0 1 322 98 V178 Z" fill="rgba(176,137,104,.2)" />
      <path d="M204 178 V102 A52 52 0 0 1 308 102 V178" stroke="#B08968" strokeWidth="1.3" opacity=".8" />
      <g stroke="#4A5642" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="2 6" opacity=".6">
        <path d="M118 8 V48" />
        <path d="M142 2 V44" />
        <path d="M166 10 V46" />
        <path d="M196 6 V46" />
        <path d="M222 12 V48" />
      </g>
      <g fill="#B08968">
        <circle cx="118" cy="54" r="2.6" />
        <circle cx="166" cy="52" r="2.6" />
        <circle cx="222" cy="54" r="2.6" />
      </g>
      <path d="M64 126 v12 a96 30 0 0 0 192 0 v-12" fill="rgba(54,65,47,.07)" stroke="#6F7A66" strokeWidth="1.2" />
      <ellipse cx="160" cy="126" rx="96" ry="30" fill="rgba(54,65,47,.05)" stroke="#6F7A66" strokeWidth="1.3" />
      <path d="M64 96 v12 a96 30 0 0 0 192 0 v-12" fill="rgba(54,65,47,.09)" stroke="#44513B" strokeWidth="1.3" />
      <ellipse cx="160" cy="96" rx="96" ry="30" fill="rgba(54,65,47,.08)" stroke="#44513B" strokeWidth="1.4" />
      <path d="M64 66 v12 a96 30 0 0 0 192 0 v-12" fill="rgba(140,154,123,.4)" stroke="#4E6044" strokeWidth="1.7" />
      <ellipse cx="160" cy="66" rx="64" ry="18" stroke="#5C7050" strokeWidth="1" opacity=".8" />
      <ellipse cx="160" cy="66" rx="30" ry="8" fill="rgba(92,112,80,.26)" stroke="#5C7050" strokeWidth=".9" />
      <g stroke="#8A6243" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M292 122 V40" />
        <path d="M283 50 L292 39 L301 50" />
      </g>
      <g fill="#4A5642" opacity=".55">
        <circle cx="292" cy="92" r="2.1" />
        <circle cx="292" cy="74" r="2.1" />
      </g>
    </>
  ),

  /* ── 03 · Digital payments — gauge, KPI bars, trend ── */
  fintech: (
    <>
      <path d="M204 178 V100 A62 62 0 0 1 328 100 V178 Z" fill="rgba(140,154,123,.3)" />
      <rect x="14" y="24" width="160" height="132" rx="14" fill="rgba(251,248,242,.78)" stroke="rgba(54,65,47,.16)" />
      <rect x="184" y="24" width="146" height="132" rx="14" fill="rgba(251,248,242,.78)" stroke="rgba(54,65,47,.16)" />
      <path d="M48 112 A58 58 0 0 1 164 112" stroke="rgba(54,65,47,.14)" strokeWidth="6" strokeLinecap="round" />
      <path d="M48 112 A58 58 0 0 1 85.5 59.8" stroke="#8A6243" strokeWidth="6" strokeLinecap="round" />
      <g stroke="#36412F" strokeWidth="1" opacity=".45">
        <path d="M48 104 v-7" />
        <path d="M71 70 l-5 -5" />
        <path d="M106 54 v-8" />
        <path d="M141 70 l5 -5" />
        <path d="M164 104 v-7" />
      </g>
      <path d="M106 114 L133 82" stroke="#36412F" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="106" cy="114" r="6.5" fill="#FBF8F2" stroke="#8A6243" strokeWidth="2.4" />
      <circle cx="106" cy="114" r="2.2" fill="#8A6243" />
      <rect x="76" y="132" width="60" height="5" rx="2.5" fill="rgba(54,65,47,.2)" />
      <rect x="88" y="142" width="36" height="4" rx="2" fill="rgba(54,65,47,.12)" />
      <g stroke="rgba(54,65,47,.1)" strokeWidth="1">
        <path d="M204 62 H312" />
        <path d="M204 86 H312" />
        <path d="M204 110 H312" />
      </g>
      <rect x="210" y="100" width="16" height="40" rx="4" fill="rgba(92,112,80,.5)" />
      <rect x="238" y="76" width="16" height="64" rx="4" fill="rgba(92,112,80,.72)" />
      <rect x="266" y="90" width="16" height="50" rx="4" fill="rgba(92,112,80,.6)" />
      <rect x="294" y="56" width="16" height="84" rx="4" fill="#4E6044" />
      <path d="M218 84 L246 62 L274 74 L302 42" stroke="#36412F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="302" cy="42" r="3.9" fill="#B08968" stroke="#FBF8F2" strokeWidth="1.5" />
      <path d="M204 142 H320" stroke="#8A6243" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),

  /* ── 06 · Supply chain — parcel, route nodes, warehouse arch ── */
  supply: (
    <>
      <path d="M198 178 V100 A62 62 0 0 1 322 100 V178 Z" fill="rgba(140,154,123,.26)" />
      <path d="M212 178 V104 A48 48 0 0 1 308 104 V178" stroke="#8C9A7B" strokeWidth="1.3" opacity=".8" />
      <g stroke="#36412F" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M40 94 L66 80 L114 80 L88 94 Z" fill="rgba(140,154,123,.5)" />
        <path d="M40 94 V126 L88 126 V94" fill="rgba(251,248,242,.72)" />
        <path d="M88 94 L114 80 V112 L88 126 Z" fill="rgba(176,137,104,.35)" />
      </g>
      <g stroke="#4A5642" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1 7" opacity=".65">
        <path d="M120 100 C 150 96, 158 64, 186 58" />
        <path d="M186 58 C 214 56, 226 102, 254 104" />
        <path d="M120 108 C 156 120, 190 140, 236 136" />
      </g>
      <g stroke="#8A6243" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M176 52 h9 m-3.5 -3.5 l3.5 3.5 l-3.5 3.5" />
        <path d="M247 99 h9 m-3.5 -3.5 l3.5 3.5 l-3.5 3.5" />
      </g>
      <g stroke="#FBF8F2" strokeWidth="1.6">
        <circle cx="186" cy="58" r="6.5" fill="#B08968" />
        <circle cx="258" cy="104" r="6.5" fill="#5C7050" />
        <circle cx="240" cy="136" r="6.5" fill="#8C9A7B" />
      </g>
      <g stroke="#36412F" strokeWidth="1.2" opacity=".35">
        <path d="M272 126 H312 M272 138 H312 M272 114 H312" />
        <path d="M266 106 V146 M318 106 V146" />
      </g>
    </>
  ),

  /* ── 11 · Nifty 50 dashboard — area chart + moving average ── */
  nifty: (
    <>
      <path d="M204 178 V100 A62 62 0 0 1 328 100 V178 Z" fill="rgba(140,154,123,.24)" />
      <g stroke="rgba(54,65,47,.12)" strokeWidth="1">
        <path d="M34 60 H316" />
        <path d="M34 92 H316" />
        <path d="M34 124 H316" />
      </g>
      <path d="M34 30 V142 H316" stroke="rgba(54,65,47,.3)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M40 122 C 80 112, 100 96, 132 104 C 164 112, 180 78, 214 84 C 244 90, 262 58, 304 50 L304 142 H40 Z" fill="rgba(140,154,123,.32)" />
      <path d="M40 122 C 80 112, 100 96, 132 104 C 164 112, 180 78, 214 84 C 244 90, 262 58, 304 50" stroke="#3F4E37" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M40 114 C 90 108, 150 104, 200 88 C 240 76, 280 66, 304 60" stroke="#8A6243" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="5 6" fill="none" />
      <circle cx="304" cy="50" r="4.5" fill="#B08968" stroke="#FBF8F2" strokeWidth="1.6" />
      <g stroke="#4A5642" strokeWidth="1.2" opacity=".5">
        <path d="M72 118 V132" />
        <path d="M118 110 V132" />
        <path d="M180 96 V132" />
        <path d="M240 84 V132" />
        <path d="M286 62 V132" />
      </g>
    </>
  ),
};