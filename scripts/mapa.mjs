// Ecuador continental. Natural Earth via world-atlas, projected locally.
import { feature } from "topojson-client";
import { geoMercator, geoPath } from "d3-geo";
import atlas from "world-atlas/countries-10m.json" with { type: "json" };
import { writeFileSync } from "node:fs";
const ec = feature(
  atlas,
  atlas.objects.countries.geometries.find((g) => g.id == "218"),
).geometry;
ec.coordinates = ec.coordinates.filter((p) => p[0][0][0] > -84);
const projection = geoMercator().fitExtent(
  [
    [150, 13],
    [506, 343],
  ],
  ec,
);
const outline = geoPath(projection).digits(1)(ec);
const nodes = [
  [241, 76],
  [217, 151],
  [265, 228],
  [320, 286],
  [422, 103],
  [408, 197],
  [345, 97],
  [319, 202],
];
const circles = [77, 130, 182, 238, 300]
  .map(
    (r, i) =>
      '<circle cx="324" cy="167" r="' +
      r +
      '" stroke="#578dff" stroke-opacity="' +
      (i % 2 ? 0.23 : 0.16) +
      '" fill="none" ' +
      (i % 2 ? "" : 'stroke-dasharray="3 5"') +
      "/>",
  )
  .join("");
const lines = nodes
  .map(
    ([x, y], i) =>
      '<path d="M324 167Q' +
      (Math.floor((324 + x) / 2) + 29) +
      " " +
      (Math.floor((167 + y) / 2) - 18) +
      " " +
      x +
      " " +
      y +
      '" fill="none" stroke="#2666ef" stroke-width="1.2" stroke-dasharray="3 3" opacity=".53"/>',
  )
  .join("");
const marks = nodes
  .map(
    ([x, y], i) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')"><circle r="15" fill="#417af6" opacity=".16"/><circle r="8.5" stroke="#447af5" fill="white" stroke-width="1.2" /><circle r="5" fill="#1755ef"/></g>',
  )
  .join("");
const small = [
  [72, 140],
  [189, 51],
  [382, 25],
  [542, 260],
  [455, 302],
  [556, 77],
  [108, 280],
  [481, 162],
]
  .map(
    ([x, y]) =>
      '<path d="M' +
      x +
      " " +
      y +
      'h9m-4.5 -4.5v9" stroke="#719af2" opacity=".75"/>',
  )
  .join("");
writeFileSync(
  "public/ecuador.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 626 360">
<defs>
 <linearGradient id="sea" x2="0.9" y2="0.3"><stop stop-color="#93bbff"/><stop offset="1" stop-color="#508bff"/></linearGradient>
 <linearGradient id="dots" x2=".85" y2=".65"><stop stop-color="#236bf5"/><stop offset=".55" stop-color="#235df7"/><stop offset="1" stop-color="#609afe"/></linearGradient>
 <pattern id="p" width="5.1" height="5.1" patternUnits="userSpaceOnUse"><circle cx="2.55" cy="2.55" r="1.68" fill="white"/></pattern>
 <mask id="m"><rect width="100%" height="100%" fill="url(#p)"/></mask>
 <linearGradient id="shield" x2=".46" y2="1"><stop stop-color="#5097ff"/><stop offset=".54" stop-color="#1760ff"/><stop offset="1" stop-color="#1036ce"/></linearGradient>
 <linearGradient id="inner" x2=".8" y2="1"><stop stop-color="#b9dbff"/><stop offset="1" stop-color="#5a99ff"/></linearGradient>
 <filter id="shadow" x="-50%" y="-50%" width="210%" height="230%"><feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#123899" flood-opacity=".35"/></filter>
 <path id="shape" d="${outline}"/>
</defs>
${circles}${small}
<path d="M4 284Q280 272 589 53M109 37Q295 225 569 246" fill="none" stroke="#83abfa" stroke-opacity=".48" stroke-dasharray="3 6"/>
<use href="#shape" fill="url(#sea)" opacity=".26"/>
<use href="#shape" mask="url(#m)" fill="url(#dots)"/>
${lines}${marks}
<g transform="translate(324 164)" filter="url(#shadow)">
 <path d="M0 -52Q20 -39 44 -34L44 -5Q44 31 0 56Q-44 31 -44 -5L-44 -34Q-20 -39 0 -52Z" stroke="white" stroke-width="3.6" fill="url(#shield)"/>
 <path d="M0 -44Q18 -33 37 -29V-6Q37 26 0 48Q-37 26 -37 -6V-29Q-18 -33 0 -44Z" fill="none" stroke="url(#inner)" stroke-width="1.3"/>
 <path d="M0 -43L0 47Q36 25 36 -6V-28Q16 -33 0 -43Z" fill="#041bab" opacity=".17"/>
 <path d="M-12 -1v-9a12 12 0 0 1 24 0v9" fill="none" stroke="white" stroke-width="5.4"/>
 <rect x="-19" y="-5" width="38" height="28" rx="6" fill="white"/>
 <circle cy="6" r="4" fill="#1e56ec"/><path d="M0 7v7" stroke="#1e56ec" stroke-width="4" stroke-linecap="round"/>
</g>
</svg>`,
);
