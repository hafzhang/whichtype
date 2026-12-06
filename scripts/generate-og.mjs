import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const types = JSON.parse(await readFile(path.join(root, 'src', 'data', 'types.json'), 'utf8'));
const outDir = path.join(root, 'public', 'og');

const items = [
  {
    file: 'home.png',
    kicker: 'WHICHTYPE.APP',
    title: 'Which Dere Type Are You?',
    sub: '16 scenarios · 10 types · transparent scoring',
    accent: '#ff5f9e',
    accentAlt: '#8b5cf6',
  },
  {
    file: 'dere-types.png',
    kicker: 'DERE TYPES',
    title: 'All 10 Dere Types, Explained',
    sub: 'Chart, meanings, signals and guides',
    accent: '#b46cff',
    accentAlt: '#6f8dff',
  },
  ...types.map((type) => ({
    file: `dere-types-${type.id}.png`,
    kicker: 'DERE TYPE GUIDE',
    title: type.name,
    sub: type.tagline,
    accent: type.color,
    accentAlt: type.colorAlt,
  })),
  ...types.map((type) => ({
    file: `result-${type.id}.png`,
    kicker: 'DERE TEST RESULT',
    title: `${type.name} Result`,
    sub: type.tagline,
    accent: type.color,
    accentAlt: type.colorAlt,
  })),
  {
    file: 'tsundere-test.png',
    kicker: 'FOCUSED TEST',
    title: 'Tsundere Test',
    sub: '8 scenarios · instant match score',
    accent: '#ff5f8a',
    accentAlt: '#ff9ab5',
  },
  {
    file: 'yandere-test.png',
    kicker: 'FOCUSED TEST',
    title: 'Yandere Test',
    sub: '8 scenarios · how far the dial goes',
    accent: '#e0355c',
    accentAlt: '#ff7a92',
  },
  {
    file: 'compare-tsundere-vs-yandere.png',
    kicker: 'COMPARISON',
    title: 'Tsundere vs Yandere',
    sub: 'Where the intensity actually goes',
    accent: '#ff5f9e',
    accentAlt: '#b46cff',
  },
  {
    file: 'compare-tsundere-vs-kuudere.png',
    kicker: 'COMPARISON',
    title: 'Tsundere vs Kuudere',
    sub: 'Denial versus a quiet baseline',
    accent: '#ff5f8a',
    accentAlt: '#5aa9ff',
  },
  {
    file: 'compare-yandere-vs-kuudere.png',
    kicker: 'COMPARISON',
    title: 'Yandere vs Kuudere',
    sub: 'Maximum signal, minimum signal',
    accent: '#e0355c',
    accentAlt: '#5aa9ff',
  },
  {
    file: 'compare-tsundere-vs-deredere.png',
    kicker: 'COMPARISON',
    title: 'Tsundere vs Deredere',
    sub: 'Denial versus open affection',
    accent: '#ff5f8a',
    accentAlt: '#ffab3d',
  },
  {
    file: 'compare-dandere-vs-kuudere.png',
    kicker: 'COMPARISON',
    title: 'Dandere vs Kuudere',
    sub: 'Both quiet, different reasons',
    accent: '#9b8cff',
    accentAlt: '#5aa9ff',
  },
  {
    file: 'faq.png',
    kicker: 'FAQ',
    title: 'Dere Test FAQ',
    sub: 'Types, scoring, privacy and accuracy',
    accent: '#35d0bd',
    accentAlt: '#8ce8dc',
  },
  {
    file: 'dere-types-chart.png',
    kicker: 'COMPARISON CHART',
    title: 'Dere Types Chart',
    sub: 'All 10 types compared side by side',
    accent: '#b46cff',
    accentAlt: '#6f8dff',
  },
  {
    file: 'about.png',
    kicker: 'ABOUT',
    title: 'Who Makes the Dere Test',
    sub: 'Method, scoring and answer privacy',
    accent: '#35d0bd',
    accentAlt: '#8ce8dc',
  },
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapTitle(title, maxChars) {
  if (title.length <= maxChars) return [title];
  const words = title.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

function buildSvg(item) {
  const lines = wrapTitle(item.title, 22);
  const titleSize = lines.length > 1 ? 66 : 82;
  const titleStart = 292;
  const titleTspans = lines
    .map(
      (line, index) =>
        `<tspan x="76" dy="${index === 0 ? 0 : titleSize + 8}">${escapeXml(line)}</tspan>`,
    )
    .join('');
  const subSize = item.sub.length > 62 ? 22 : 27;
  const subY = titleStart + (lines.length - 1) * (titleSize + 8) + 96;

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#150b26"/>
      <stop offset="0.55" stop-color="#0d0819"/>
      <stop offset="1" stop-color="#07040d"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.08" r="0.85">
      <stop offset="0" stop-color="${item.accent}" stop-opacity="0.36"/>
      <stop offset="0.55" stop-color="${item.accent}" stop-opacity="0.08"/>
      <stop offset="1" stop-color="${item.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${item.accent}"/>
      <stop offset="1" stop-color="${item.accentAlt}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="36" y="36" width="1128" height="558" rx="28" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
  <text x="76" y="94" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="26" font-weight="700" fill="#f6f0ff">whichtype<tspan fill="${item.accent}">.app</tspan></text>
  <text x="76" y="172" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="21" font-weight="700" letter-spacing="4" fill="rgba(255,255,255,0.55)">${escapeXml(item.kicker)}</text>
  <text x="76" y="${titleStart}" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="${titleSize}" font-weight="800" fill="#ffffff">${titleTspans}</text>
  <rect x="76" y="${subY - 34}" width="86" height="6" rx="3" fill="url(#accent)"/>
  <text x="76" y="${subY}" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="${subSize}" font-weight="400" fill="rgba(255,255,255,0.72)">${escapeXml(item.sub)}</text>
  <text x="76" y="562" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="20" font-weight="400" fill="rgba(255,255,255,0.45)">which dere are you?</text>
  <text x="1124" y="562" text-anchor="end" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="${item.accent}">whichtype.app</text>
  <circle cx="1064" cy="112" r="16" fill="url(#accent)" opacity="0.9"/>
  <circle cx="1020" cy="112" r="7" fill="rgba(255,255,255,0.35)"/>
</svg>`;
}

await mkdir(outDir, { recursive: true });

for (const item of items) {
  const svg = buildSvg(item);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(outDir, item.file));
}

console.log(`Generated ${items.length} OG images in public/og/`);
