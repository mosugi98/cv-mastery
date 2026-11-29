// Builds the "concept web" diagrams for the Core Diseases and puts them into the study site's data files.
//
//   node tools/concept-webs/build.mjs           draw the webs and patch the data files (safe to run again)
//   node tools/concept-webs/build.mjs --check   change nothing; exit 1 if the data files differ from spec.mjs
//
// What it changes, as plain text so the other data stays byte for byte as it was:
//   data/figures.json        one SVG figure per web (kind "diagram", drawn with the site's theme colours)
//   data/topics-N.json       the first topic of each disease gets the line [[figure:<id>]] at the top and the id in "figures"
//   sw.js                    the cache token (so installed copies fetch the new data)
//   upload-manifest.json     the new sizes of the files above
//
// If the site is exported again from an older source, run this again to put the webs back.
//
// Layout note: the study app shows a figure at 480 x (width / height) pixels, between 280 and 720. A tall figure would be shown
// small, so the web is drawn wide (about 960 x 650, shown at about 700 px) with short phrases in large text.
// The app also accepts an aspect only as whole numbers of at most three digits ("148/100"), so the ratio is rounded to that.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { WEBS, HEADINGS } from './spec.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// ---- layout (SVG units; the figure is 960 wide)
export const W = 960;
const M = 12, NW = 292, GAP = (W - 2 * M - 3 * NW) / 2, HEADH = 38, LH = 19, BULLET_GAP = 5, ROW_GAP = 30;
const HUB_W = 600, HUB_X = (W - HUB_W) / 2;
const WRAP_NODE = 33, WRAP_HUB = 70, WRAP_PROMPT = 56;
const COL = [M, M + NW + GAP, M + 2 * (NW + GAP)];
const NODE_COL = [0, 1, 2, 2, 1, 0]; // nodes 1 2 3 across the top, then 4 5 6 back along the bottom: a clockwise ring

const ROLES = [
  { line: '--oxygen', soft: '--oxygen-soft' },
  { line: '--pulse', soft: '--pulse-soft' },
  { line: '--spark-deep', soft: '--spark-soft' },
  { line: '--monitor', soft: '--monitor-soft' },
  { line: '--ink', soft: '--surface-sunk' },
  { line: '--miss', soft: '--surface-sunk' },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function wrap(text, max) {
  const lines = [];
  let cur = '';
  for (const word of text.split(' ')) {
    if (cur && (cur + ' ' + word).length > max) { lines.push(cur); cur = word; } else cur = cur ? cur + ' ' + word : word;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** The app reads the aspect only as "a/b" with whole numbers of 1 to 3 digits. */
export const aspectOf = (width, height) => `${Math.max(1, Math.round((width / height) * 100))}/100`;

/** Draw one web. Returns the SVG text, its height and a plain-text description. */
export function renderWeb(web, index) {
  if (web.cards.length !== 6) throw new Error(`${web.id}: a web needs exactly 6 cards`);
  const headings = web.headings ?? HEADINGS; // a web may name its own six steps; the core webs use the same six questions
  if (headings.length !== 6) throw new Error(`${web.id}: a web needs exactly 6 headings`);
  const p = `cw${index}`;
  const parts = [];

  // nodes: wrap first so the nodes of a row get the same height
  const nodeLines = web.cards.map((items) => items.map((b) => wrap(b, WRAP_NODE)));
  const nodeH = nodeLines.map((items) => {
    const n = items.reduce((a, l) => a + l.length, 0);
    return HEADH + 24 + (n - 1) * LH + BULLET_GAP * (items.length - 1) + 14;
  });
  const rowH = [Math.max(...nodeH.slice(0, 3)), Math.max(...nodeH.slice(3))];

  // hub: the disease, said in one sentence, plus a picture to hold on to
  const sentence = wrap(web.sentence, WRAP_HUB);
  const picture = wrap('Picture it: ' + web.picture, WRAP_HUB);
  const rowY0 = M;
  const hubY = rowY0 + rowH[0] + ROW_GAP;
  const sentenceY0 = hubY + 74;
  const pictureY0 = sentenceY0 + (sentence.length - 1) * 22 + 28;
  const hubH = pictureY0 + (picture.length - 1) * 20 + 20 - hubY;
  const rowY1 = hubY + hubH + ROW_GAP;
  const rowY = [rowY0, rowY1];

  parts.push(`<rect x="${HUB_X}" y="${hubY}" width="${HUB_W}" height="${hubH}" rx="18" fill="var(--surface-raised)" stroke="var(--ink)" stroke-width="3"/>`);
  parts.push(`<text class="${p}-t" x="${W / 2}" y="${hubY + 44}" text-anchor="middle">${esc(web.title)}</text>`);
  sentence.forEach((l, i) => parts.push(`<text class="${p}-s" x="${W / 2}" y="${sentenceY0 + i * 22}" text-anchor="middle">${esc(l)}</text>`));
  picture.forEach((l, i) => parts.push(`<text class="${p}-p" x="${W / 2}" y="${pictureY0 + i * 20}" text-anchor="middle">${esc(l)}</text>`));

  // thin dashed spokes from the hub to every node: all six belong to this disease
  const geo = web.cards.map((_, i) => ({ x: COL[NODE_COL[i]], y: rowY[i < 3 ? 0 : 1], h: rowH[i < 3 ? 0 : 1] }));
  geo.forEach((g, i) => {
    const cx = g.x + NW / 2, px = clamp(cx, HUB_X + 40, HUB_X + HUB_W - 40);
    const top = i < 3;
    const y1 = top ? g.y + g.h : g.y, y2 = top ? hubY - 3 : hubY + hubH + 3;
    parts.push(`<path d="M${cx} ${y1} L${px} ${y2}" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="5 4" fill="none" marker-end="url(#${p}-dot)"/>`);
  });

  const desc = [`Concept web for ${web.title}.`, web.sentence, 'Picture it: ' + web.picture];
  web.cards.forEach((items, i) => {
    const { x, y, h } = geo[i], role = ROLES[i];
    parts.push(`<rect x="${x}" y="${y}" width="${NW}" height="${h}" rx="12" fill="var(--surface-raised)"/>`);
    parts.push(`<rect x="${x}" y="${y}" width="${NW}" height="${HEADH}" rx="12" fill="var(${role.soft})"/>`);
    parts.push(`<rect x="${x}" y="${y + HEADH - 12}" width="${NW}" height="12" fill="var(${role.soft})"/>`);
    parts.push(`<rect x="${x}" y="${y}" width="${NW}" height="${h}" rx="12" fill="none" stroke="var(${role.line})" stroke-width="2.4"/>`);
    parts.push(`<circle cx="${x + 22}" cy="${y + HEADH / 2}" r="12" fill="var(${role.line})"/>`);
    parts.push(`<text class="${p}-n" x="${x + 22}" y="${y + HEADH / 2 + 4.5}" text-anchor="middle">${i + 1}</text>`);
    parts.push(`<text class="${p}-h" x="${x + 42}" y="${y + HEADH / 2 + 6}">${esc(headings[i])}</text>`);
    let by = y + HEADH + 24;
    nodeLines[i].forEach((lines) => {
      parts.push(`<circle cx="${x + 16}" cy="${by - 5}" r="2.8" fill="var(${role.line})"/>`);
      lines.forEach((l, k) => parts.push(`<text class="${p}-b" x="${x + 27}" y="${by + k * LH}">${esc(l)}</text>`));
      by += lines.length * LH + BULLET_GAP;
    });
    desc.push(`${i + 1}. ${headings[i]}: ${items.join('; ')}.`);
  });

  // the chain 1 > 2 > 3 > 4 > 5 > 6, clockwise
  const headY = (r) => rowY[r] + HEADH / 2;
  const arrow = (d) => parts.push(`<path d="${d}" stroke="var(--ink-muted)" stroke-width="2.6" fill="none" marker-end="url(#${p}-arr)"/>`);
  arrow(`M${COL[0] + NW + 3} ${headY(0)} L${COL[1] - 4} ${headY(0)}`);
  arrow(`M${COL[1] + NW + 3} ${headY(0)} L${COL[2] - 4} ${headY(0)}`);
  arrow(`M${COL[2] + NW - 22} ${rowY0 + rowH[0] + 3} L${COL[2] + NW - 22} ${rowY1 - 5}`);
  arrow(`M${COL[2] - 3} ${headY(1)} L${COL[1] + NW + 4} ${headY(1)}`);
  arrow(`M${COL[1] - 3} ${headY(1)} L${COL[0] + NW + 4} ${headY(1)}`);

  // the Feynman check: say it back without looking
  const boxY = rowY1 + rowH[1] + 24;
  const promptLines = web.prompts.map((q) => wrap(q, WRAP_PROMPT));
  const boxH = 50 + (Math.max(...promptLines.map((l) => l.length)) - 1) * 20 + 22;
  parts.push(`<rect x="${M}" y="${boxY}" width="${W - 2 * M}" height="${boxH}" rx="14" fill="var(--surface-sunk)" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="7 5"/>`);
  parts.push(`<text class="${p}-q" x="${M + 28}" y="${boxY + 28}">Say it back in your own words, without looking</text>`);
  promptLines.forEach((lines, i) => {
    const x = M + 28 + i * 440;
    lines.forEach((l, k) => parts.push(`<text class="${p}-b" x="${x}" y="${boxY + 54 + k * 20}">${esc(l)}</text>`));
  });
  desc.push('Say it back in your own words, without looking: ' + web.prompts.join(' '));

  const H = Math.ceil(boxY + boxH + M);
  const style = [
    `text{font-family:var(--font-body,ui-sans-serif,system-ui,sans-serif);fill:var(--ink)}`,
    `.${p}-t{font-family:var(--font-display,ui-sans-serif,system-ui,sans-serif);font-size:30px;font-weight:800}`,
    `.${p}-s{font-size:16.5px}`,
    `.${p}-p{font-size:15px;font-style:italic;fill:var(--ink-muted)}`,
    `.${p}-h{font-size:17px;font-weight:800}`,
    `.${p}-b{font-size:15px}`,
    `.${p}-n{font-size:14px;font-weight:800;fill:var(--surface-raised)}`,
    `.${p}-q{font-size:16px;font-weight:800}`,
  ].join('');
  const defs = `<defs><marker id="${p}-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-muted)"/></marker>` +
    `<marker id="${p}-dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5"><circle cx="5" cy="5" r="4" fill="var(--line-strong)"/></marker></defs>`;
  const description = desc.join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Concept web: ${esc(web.title)}" style="color:var(--ink)">` +
    `<title>${esc(web.title)}: concept web</title><desc>${esc(description)}</desc><style>${style}</style>${defs}${parts.join('')}</svg>`;
  return { svg, height: H, description };
}

/** The figure record, with keys in the same (alphabetical) order as the other figures. */
export function figureRecord(web, index) {
  const { svg, height, description } = renderWeb(web, index);
  return {
    algorithm: null,
    alt_text: description,
    aspect: aspectOf(W, height),
    attribution: 'Original concept map written for this study site, in plain language. Not clinically reviewed: check against the current guideline.',
    caption: web.headings
      ? `A one-page map of this topic: ${web.title}. Follow the numbers 1 to 6 clockwise: ${web.headings.join(', ')}. Then try the two questions at the bottom out loud before you read the topic. On a phone, turn it sideways or pinch to zoom.`
      : `A one-page map of ${web.title.toLowerCase()}. Follow the numbers 1 to 6 clockwise: why it happens, what goes wrong inside, what the patient shows, how we confirm it, how we treat it and what can go wrong next. Then try the two questions at the bottom out loud before you read the topic. On a phone, turn it sideways or pinch to zoom.`,
    kind: 'diagram',
    slug: web.id,
    svg,
    title: `${web.title}: concept web`,
    video_provider: null,
    video_url: null,
  };
}

// The data files escape < > & ' the way Go's encoder does. Do the same so new text looks like the old text.
export const jsonText = (value) => JSON.stringify(value)
  .replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/'/g, '\\u0027')
  .replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const write = (rel, text) => fs.writeFileSync(path.join(root, rel), text, 'utf8');
const TOPIC_FILES = ['topics-1.json', 'topics-2.json', 'topics-3.json', 'topics-4.json', 'topics-5.json'].map((f) => `data/${f}`);

/** figures.json text with every concept web replaced by the current ones. */
export function patchedFigures(raw) {
  const cleaned = raw.replace(/,"concept-web-[a-z0-9-]+":\{[^\n]*?"video_url":null\}/g, '');
  const end = cleaned.lastIndexOf('}');
  if (end < 0) throw new Error('data/figures.json: closing brace not found');
  const add = WEBS.map((w, i) => `,"${w.id}":${jsonText(figureRecord(w, i))}`).join('');
  return cleaned.slice(0, end) + add + cleaned.slice(end);
}

/** One topic file with the figure line added to the first topic of each disease that lives in it. Returns the same text if nothing is needed. */
export function patchedTopics(raw) {
  let text = raw;
  for (const web of WEBS) {
    const at = text.indexOf(`"slug":"${web.topicSlug}","title":`);
    if (at < 0) continue;
    const start = text.lastIndexOf('{"figures":[', at);
    const head = /^\{"figures":\[([^\]]*)\],"node":"([a-z-]+)","sections":\[\{"body":"/.exec(text.slice(start, start + 4000));
    if (!head || head[2] !== web.node) throw new Error(`${web.topicSlug}: unexpected topic layout`);
    if (head[1].includes(`"${web.id}"`)) continue;
    const list = head[1] ? `${head[1]},"${web.id}"` : `"${web.id}"`;
    const newHead = `{"figures":[${list}],"node":"${web.node}","sections":[{"body":"[[figure:${web.id}]]\\n\\n`;
    text = text.slice(0, start) + newHead + text.slice(start + head[0].length);
  }
  return text;
}

const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name).split(path.sep).join('/')]));

/** The cache token: every file in assets/ and data/ (like tools/calc/build.mjs) plus index.html, which is precached too. */
export function cacheToken() {
  const h = crypto.createHash('sha256');
  for (const f of [...walk('assets'), ...walk('data')].sort()) { h.update(f); h.update(fs.readFileSync(path.join(root, f))); }
  h.update('index.html'); h.update(fs.readFileSync(path.join(root, 'index.html')));
  return h.digest('hex').slice(0, 12);
}

function setManifestSize(manifest, file) {
  const size = fs.statSync(path.join(root, file)).size;
  const re = new RegExp(`("path": "${file.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}",\\s*"size": )\\d+`);
  if (!re.test(manifest)) throw new Error(`upload-manifest.json has no entry for ${file}`);
  return manifest.replace(re, `$1${size}`);
}

function run() {
  const check = process.argv.includes('--check');
  const figuresRaw = read('data/figures.json');
  const figuresNew = patchedFigures(figuresRaw);
  const topics = TOPIC_FILES.map((f) => ({ f, raw: read(f) })).map((t) => ({ ...t, next: patchedTopics(t.raw) }));
  const changed = [];
  if (figuresNew !== figuresRaw) changed.push('data/figures.json');
  for (const t of topics) if (t.next !== t.raw) changed.push(t.f);
  if (check) {
    console.log(changed.length ? `Out of date: ${changed.join(', ')}` : `Concept webs are in place and match spec.mjs (${WEBS.length} figures).`);
    process.exit(changed.length ? 1 : 0);
  }
  if (!changed.length) { console.log('Nothing to change: the concept webs are already in place.'); return; }
  if (figuresNew !== figuresRaw) write('data/figures.json', figuresNew);
  for (const t of topics) if (t.next !== t.raw) write(t.f, t.next);

  const sw = read('sw.js');
  const old = /const HASH = "[0-9a-f]{12}";/.exec(sw);
  if (!old) throw new Error('sw.js: HASH line not found');
  write('sw.js', sw.replace(old[0], `const HASH = "${cacheToken()}";`));
  let manifest = read('upload-manifest.json');
  for (const f of [...changed, 'sw.js']) manifest = setManifestSize(manifest, f);
  write('upload-manifest.json', manifest);
  console.log(`Updated: ${[...changed, 'sw.js', 'upload-manifest.json'].join(', ')}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
