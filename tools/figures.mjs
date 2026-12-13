// 図面（SVG）の生成。特許図面の流儀: 細線、ハッチング、番号と引出線。
// 色は CSS クラスで与える（CSP でインライン style を使わないため）。

import { esc, pick, VENUE, STATION, haversineKm } from './lib.mjs';

/** 全ページ共通のパターン定義（ハッチング、点描、水の線） */
export const sprite = () => `<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="hatch45" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="hp" d="M0 0V6"/></pattern>
    <pattern id="hatchWide" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path class="hp" d="M0 0V9"/></pattern>
    <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle class="dp" cx="1.5" cy="1.5" r=".8"/><circle class="dp" cx="5" cy="5" r=".8"/></pattern>
    <pattern id="waves" width="14" height="9" patternUnits="userSpaceOnUse"><path class="hp" d="M0 6 Q3.5 2 7 6 T14 6"/></pattern>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="arrowhead" d="M0 1 L10 5 L0 9 Z"/></marker>
  </defs>
</svg>`;

/** 経度・緯度 → 図面座標（沼津中心部） */
const MAP = { lon0: 138.745, lon1: 138.915, lat0: 35.125, lat1: 35.005, w: 1000, h: 858 };
const X = (lon) => ((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w;
const Y = (lat) => ((MAP.lat0 - lat) / (MAP.lat0 - MAP.lat1)) * MAP.h;
const pt = (lon, lat) => [Math.round(X(lon) * 10) / 10, Math.round(Y(lat) * 10) / 10];
const path = (pts, close = false) =>
  `M${pts.map(([lo, la]) => pt(lo, la).join(' ')).join(' L')}${close ? ' Z' : ''}`;

/** 海岸線（略図）。北西の端から南へ、内浦湾の奥まで */
const COAST = [
  [138.745, 35.1215], [138.77, 35.1145], [138.795, 35.1075], [138.82, 35.1015], [138.835, 35.0975],
  [138.846, 35.0935], [138.8505, 35.0885], [138.8545, 35.082], [138.857, 35.0775], [138.8625, 35.0765],
  [138.8665, 35.0715], [138.87, 35.069], [138.876, 35.0675], [138.884, 35.0625], [138.889, 35.0555],
  [138.892, 35.047], [138.8945, 35.0405], [138.8962, 35.03], [138.898, 35.0235], [138.8975, 35.0195],
  [138.894, 35.0135], [138.883, 35.0095], [138.865, 35.0072], [138.845, 35.0062], [138.82, 35.0058],
];
const LAND_A = `${path(COAST)} L${pt(138.82, 35.005).join(' ')} L${pt(138.915, 35.005).join(' ')} L${pt(138.915, 35.125).join(' ')} L${pt(138.745, 35.125).join(' ')} Z`;
const LAND_B = path(
  [[138.745, 35.0125], [138.77, 35.0105], [138.788, 35.0095], [138.788, 35.03], [138.7885, 35.032], [138.7895, 35.03], [138.7905, 35.0095], [138.8, 35.0085], [138.82, 35.0058], [138.82, 35.005], [138.745, 35.005]],
  true,
);
const RIVER = [[138.8665, 35.125], [138.8635, 35.113], [138.859, 35.105], [138.8575, 35.095], [138.8565, 35.085], [138.857, 35.0775]];
const RAIL = [[138.76, 35.1215], [138.795, 35.1135], [138.82, 35.109], [138.845, 35.1045], [138.8608, 35.1003], [138.885, 35.108], [138.905, 35.122], [138.911, 35.127]];

/** 地図の海の線（海岸線を少しずつずらして水の線にする） */
const waterLines = () => {
  const lines = [];
  for (let k = 1; k <= 3; k++) {
    const pts = COAST.slice(0, 20).map(([lo, la]) => pt(lo, la)).map(([x, y]) => [x - 9 * k, y + 6 * k]);
    lines.push(`<path class="water w${k}" d="M${pts.map((p) => p.join(' ')).join(' L')}"/>`);
  }
  return lines.join('');
};

/**
 * Fig.1: 沼津中心部の位置関係図
 * parts: [{ref, lon, lat, lx, ly, name, href, kind}]
 */
export function figMap(lang, parts, copy) {
  const [vx, vy] = pt(VENUE.lon, VENUE.lat);
  const kmX = 64.6;
  const rings = [1, 3]
    .map((km) => `<circle class="ring" cx="${vx}" cy="${vy}" r="${Math.round(kmX * km)}"/>`)
    .join('');
  const ringLabels = [1, 3]
    .map((km) => {
      const a = (Math.PI * 5) / 6; // 左下の方向にラベル
      const x = vx + Math.cos(a) * kmX * km;
      const y = vy + Math.sin(a) * kmX * km;
      return `<text class="ringtxt" x="${x.toFixed(1)}" y="${(y + 14).toFixed(1)}" text-anchor="middle">${km} km</text>`;
    })
    .join('');
  const items = parts
    .map((p) => {
      const [tx, ty] = p.lon ? pt(p.lon, p.lat) : [p.tx, p.ty];
      const mx = (p.lx + tx) / 2 + (ty - p.ly) * 0.18;
      const my = (p.ly + ty) / 2 - (tx - p.lx) * 0.18;
      const subject = p.kind === 'subject' ? ' is-subject' : '';
      const mark =
        p.kind === 'subject'
          ? `<circle class="mark-ring" cx="${tx}" cy="${ty}" r="11"/><circle class="mark" cx="${tx}" cy="${ty}" r="4.5"/>`
          : p.kind === 'station'
            ? `<rect class="mark" x="${tx - 6}" y="${ty - 6}" width="12" height="12"/>`
            : p.kind === 'edge'
              ? ''
              : `<circle class="mark" cx="${tx}" cy="${ty}" r="4.5"/>`;
      const name = pick(p.name, lang);
      const tip = p.kind === 'edge' ? '' : `<title>${esc(`${p.ref} ${name}`)}</title>`;
      return `<a class="part${subject}" href="${esc(p.href)}" data-ref="${p.ref}" aria-label="${esc(`${p.ref}: ${name}`)}">${tip}
      <path class="leader" pathLength="1" d="M${p.lx} ${p.ly} Q${mx.toFixed(1)} ${my.toFixed(1)} ${tx} ${ty}"/>${mark}
      <circle class="hit" cx="${p.lx}" cy="${p.ly}" r="22"/>
      <text class="refnum" x="${p.lx}" y="${p.ly + 7}" text-anchor="middle">${p.ref}</text></a>`;
    })
    .join('\n');
  return `<svg class="fig fig-map" viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-labelledby="map-t map-d">
  <title id="map-t">${esc(copy.title)}</title>
  <desc id="map-d">${esc(copy.desc)}</desc>
  <defs>
    <clipPath id="seaclip"><path clip-rule="evenodd" d="M0 0H${MAP.w}V${MAP.h}H0Z ${LAND_A} ${LAND_B}"/></clipPath>
    <clipPath id="frameclip"><rect width="${MAP.w}" height="${MAP.h}"/></clipPath>
  </defs>
  <rect class="paper" width="${MAP.w}" height="${MAP.h}"/>
  <g clip-path="url(#seaclip)">${waterLines()}<path class="swell" d="M40 560 h120 M70 600 h90 M200 760 h130 M120 800 h100 M360 480 h110 M420 620 h90"/></g>
  <g clip-path="url(#frameclip)">
    <path class="land" d="${LAND_A}"/>
    <path class="land" d="${LAND_B}"/>
    <path class="coast" d="${path(COAST)}"/>
    <path class="coast" d="${LAND_B}"/>
    <g class="rings">${rings}${ringLabels}</g>
    <path class="river-o" d="${path(RIVER)}"/><path class="river-i" d="${path(RIVER)}"/>
    <path class="rail-o" d="${path(RAIL)}"/><path class="rail-i" d="${path(RAIL)}"/>
    <ellipse class="island" cx="${pt(138.8907, 35.0394)[0]}" cy="${pt(138.8907, 35.0394)[1]}" rx="9" ry="7"/>
  </g>
  <text class="maptxt" x="${pt(138.8545, 35.1075)[0] - 150}" y="${pt(138.8545, 35.1075)[1] - 24}">${esc(copy.rail)}</text>
  <text class="maptxt sea" x="130" y="470">${esc(copy.bay)}</text>
  <text class="maptxt" x="822" y="${pt(138.905, 35.122)[1] + 6}" text-anchor="middle">${esc(copy.mishima)}</text>
  <g class="north" transform="translate(944 66)"><path class="ln" d="M0 28V-26"/><path class="arrowhead" d="M0 -34 L-8 -14 L8 -14 Z"/><text class="maptxt" y="-42" text-anchor="middle">N</text></g>
  <g class="scalebar" transform="translate(48 806)"><path class="ln" d="M0 0H65M0 -6V6M65 -6V6"/><text class="maptxt" x="32" y="-12" text-anchor="middle">1 km</text></g>
  ${items}
  <rect class="sheetline" x="1" y="1" width="${MAP.w - 2}" height="${MAP.h - 2}"/>
</svg>`;
}

/** 地図で使う番号付きの部品の定義（ホーム用）。lx,ly は番号を置く位置 */
export const MAP_PARTS = [
  { ref: 10, kind: 'subject', lon: VENUE.lon, lat: VENUE.lat, lx: 738, ly: 84, key: 'venue' },
  { ref: 12, kind: 'station', lon: STATION.lon, lat: STATION.lat, lx: 790, ly: 196, key: 'station' },
  { ref: 14, lon: 138.85909, lat: 35.09602, lx: 586, ly: 150, key: 'kano' },
  { ref: 16, lon: 138.845687, lat: 35.094153, lx: 486, ly: 232, key: 'senbon' },
  { ref: 18, lon: 138.851623, lat: 35.087079, lx: 520, ly: 330, key: 'bokusui' },
  { ref: 20, lon: 138.8555, lat: 35.0825, lx: 604, ly: 398, key: 'port' },
  { ref: 22, lon: 138.8775, lat: 35.0945, lx: 880, ly: 266, key: 'kanuki' },
  { ref: 24, lon: 138.8733, lat: 35.071, lx: 862, ly: 440, key: 'goyotei' },
  { ref: 26, lon: 138.8907, lat: 35.0394, lx: 760, ly: 590, key: 'awashima' },
  { ref: 28, lon: 138.896, lat: 35.0195, lx: 792, ly: 742, key: 'mitosea' },
  { ref: 30, lon: 138.7885, lat: 35.0305, lx: 372, ly: 618, key: 'ose' },
  { ref: 32, kind: 'edge', tx: 28, ty: 836, lx: 78, ly: 786, key: 'heda' },
  { ref: 34, kind: 'edge', tx: 596, ty: 12, lx: 560, ly: 52, key: 'fuji' },
];

/** Fig.2: あじフライたるたるサンドの断面（模式図） */
export function figSandwich(lang, copy) {
  const lab = (n, y, x = 300) =>
    `<g class="part flat" data-ref="${n}"><path class="leader static" d="M${x} ${y} L452 ${y}"/><circle class="mark" cx="${x}" cy="${y}" r="3.5"/><text class="refnum" x="480" y="${y + 7}" text-anchor="middle">${n}</text></g>`;
  return `<svg class="fig fig-sandwich" viewBox="0 0 560 320" role="img" aria-labelledby="sw-t">
  <title id="sw-t">${esc(copy.title)}</title>
  <rect class="paper" width="560" height="320"/>
  <path class="bun fill-dots" d="M62 128 C58 66 138 36 250 36 C362 36 442 66 438 128 Z"/>
  <path class="ln" d="M120 70 C150 52 200 46 250 46" />
  <path class="tartar fill-hatch" d="M52 128 q16 -12 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 q12 -6 20 4 L448 150 q-14 8 -30 0 t-32 0 t-32 0 t-32 0 t-32 0 t-32 0 t-32 0 t-32 0 t-32 0 t-32 0 q-14 8 -18 -2 Z"/>
  <path class="fry" d="M30 190 C26 160 70 148 130 150 L370 150 C430 148 478 160 470 190 C464 212 420 214 380 208 L120 208 C80 214 36 212 30 190 Z"/>
  <path class="fry-tex fill-dots" d="M44 188 C42 166 78 158 132 160 L368 160 C420 158 458 168 456 188 C452 202 420 204 380 198 L120 198 C84 204 48 202 44 188 Z"/>
  <path class="bun fill-dots" d="M62 214 L438 214 L438 244 C438 270 410 284 380 284 L120 284 C90 284 62 270 62 244 Z"/>
  <path class="cut" d="M10 160 H40 M460 160 H550"/>
  <text class="figtxt" x="20" y="148">A</text><text class="figtxt" x="532" y="148">A</text>
  ${lab(202, 86, 330)}${lab(204, 134, 330)}${lab(206, 182, 330)}${lab(208, 250, 330)}
</svg>`;
}

/** Fig.3: 富士山の標高と駿河湾の水深（垂直方向のみ同縮尺） */
export function figSection(lang, copy) {
  const y0 = 250; // 海面
  const k = 0.0605; // px / m
  const peak = y0 - 3776 * k;
  const deep = y0 + 2500 * k;
  const ground = `M0 440 L0 250 L40 250 C120 240 190 120 236 38 L244 26 L250 ${peak.toFixed(1)} L256 26 L264 38 C310 120 380 240 460 250 L560 250 C600 262 640 330 700 372 S780 ${deep.toFixed(1)} 830 ${deep.toFixed(1)} C890 ${deep.toFixed(1)} 940 372 1000 320 L1000 440 Z`;
  return `<svg class="fig fig-section" viewBox="0 0 1000 440" role="img" aria-labelledby="sec-t sec-d">
  <title id="sec-t">${esc(copy.title)}</title>
  <desc id="sec-d">${esc(copy.desc)}</desc>
  <rect class="paper" width="1000" height="440"/>
  <path class="sea-fill" d="M560 250 H1000 V440 H560Z"/>
  <path class="ground-fill" d="${ground}"/>
  <path class="coast" d="${ground.replace(/ L1000 440 Z$/, '').replace(/^M0 440 L0 250/, 'M0 250')}"/>
  <path class="sealevel" d="M0 250 H1000"/>
  <path class="dim" d="M330 ${y0} V${peak.toFixed(1)}" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <path class="dim" d="M830 ${y0} V${deep.toFixed(1)}" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <path class="ext" d="M256 ${peak.toFixed(1)} H345 M810 250 H850 M810 ${deep.toFixed(1)} H850"/>
  <text class="dimtxt" x="342" y="150">3,776 m</text>
  <text class="dimtxt" x="846" y="340">${esc(copy.deep)}</text>
  <g class="part flat" data-ref="302"><path class="leader static" d="M214 70 L172 52"/><circle class="mark" cx="214" cy="70" r="3.5"/><text class="refnum" x="148" y="56" text-anchor="middle">302</text></g>
  <g class="part flat" data-ref="304"><path class="leader static" d="M620 250 L640 214"/><circle class="mark" cx="620" cy="250" r="3.5"/><text class="refnum" x="660" y="214" text-anchor="middle">304</text></g>
  <g class="part flat" data-ref="306"><path class="leader static" d="M700 372 L644 402"/><circle class="mark" cx="700" cy="372" r="3.5"/><text class="refnum" x="620" y="412" text-anchor="middle">306</text></g>
  <text class="figtxt" x="30" y="416">${esc(copy.note)}</text>
</svg>`;
}

/** Fig.4: スクーナー船の模式図（ヘダ号の図面ではない） */
export function figSchooner(lang, copy) {
  return `<svg class="fig fig-schooner" viewBox="0 0 560 320" role="img" aria-labelledby="sc-t">
  <title id="sc-t">${esc(copy.title)}</title>
  <rect class="paper" width="560" height="320"/>
  <path class="water w1" d="M20 262 q22 -9 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0"/>
  <path class="water w2" d="M50 282 q22 -9 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0"/>
  <path class="hull" d="M70 196 L470 196 C452 238 408 258 344 258 L190 258 C128 256 90 232 70 196 Z"/>
  <path class="hull-hatch fill-hatch" d="M86 214 L458 214 C440 240 404 252 344 252 L190 252 C132 250 100 236 86 214 Z"/>
  <path class="ln" d="M70 196 L470 196 M96 206 H444"/>
  <path class="mast" d="M200 196 V36 M338 196 V56"/>
  <path class="sail fill-hatch" d="M204 52 L204 186 L112 186 Z"/>
  <path class="sail" d="M198 58 L198 186 L128 186 L128 130 Z" fill="none"/>
  <path class="sail fill-hatch" d="M342 70 L342 186 L240 186 L240 118 Z"/>
  <path class="ln" d="M338 62 L470 190 M470 190 L540 172 M200 40 L470 190"/>
  <path class="jib fill-hatch" d="M344 74 L344 186 L466 190 Z"/>
  <path class="ln" d="M470 196 L540 172"/>
  <g class="part flat" data-ref="402"><path class="leader static" d="M160 120 L102 70"/><circle class="mark" cx="160" cy="120" r="3.5"/><text class="refnum" x="80" y="64" text-anchor="middle">402</text></g>
  <g class="part flat" data-ref="404"><path class="leader static" d="M300 140 L392 44"/><circle class="mark" cx="300" cy="140" r="3.5"/><text class="refnum" x="414" y="38" text-anchor="middle">404</text></g>
  <g class="part flat" data-ref="406"><path class="leader static" d="M260 232 L296 292"/><circle class="mark" cx="260" cy="232" r="3.5"/><text class="refnum" x="312" y="308" text-anchor="middle">406</text></g>
</svg>`;
}
