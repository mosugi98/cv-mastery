import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WEBS, HEADINGS } from '../spec.mjs';
import { root, renderWeb, figureRecord, patchedFigures, patchedTopics, aspectOf, W } from '../build.mjs';

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const figures = JSON.parse(read('data/figures.json'));
const topicFiles = ['topics-1.json', 'topics-2.json', 'topics-3.json', 'topics-4.json', 'topics-5.json'];
const allTopics = topicFiles.flatMap((f) => JSON.parse(read(`data/${f}`)));

const DISEASES = ['heart-failure', 'acute-coronary-syndrome', 'chronic-coronary-syndrome', 'hypertension', 'arrhythmias'];

test('the first five webs are the Core Diseases themselves, and every web belongs to one of them', () => {
  assert.deepEqual(WEBS.slice(0, 5).map((w) => w.node), DISEASES);
  for (const w of WEBS) assert.ok(DISEASES.includes(w.node), `${w.id}: unknown disease ${w.node}`);
  assert.equal(new Set(WEBS.map((w) => w.topicSlug)).size, WEBS.length, 'one web per topic');
});

test('every web has six nodes, six headings and two questions', () => {
  assert.equal(HEADINGS.length, 6);
  for (const w of WEBS) {
    assert.equal(w.cards.length, 6, w.id);
    assert.equal(w.prompts.length, 2, w.id);
    if (w.headings) { assert.equal(w.headings.length, 6, w.id); for (const h of w.headings) assert.ok(h.length <= 30, `${w.id}: heading too long: ${h}`); }
    assert.ok(w.title.length <= 36, `${w.id}: hub title too long to fit: ${w.title}`);
    assert.match(w.id, /^concept-web-[a-z0-9-]+$/);
    for (const items of w.cards) {
      assert.ok(items.length >= 2 && items.length <= 4, `${w.id}: 2 to 4 phrases per node`);
      for (const phrase of items) assert.ok(phrase.length <= 60, `${w.id}: phrase too long to stay readable: ${phrase}`);
    }
    for (const text of [w.sentence, w.picture, ...w.prompts]) assert.ok(text.length > 10 && !/undefined|\[object/.test(text), w.id);
  }
  assert.equal(new Set(WEBS.map((w) => w.id)).size, WEBS.length, 'ids are unique');
});

test('each web is drawn as safe, themed SVG that the app can size', () => {
  WEBS.forEach((w, i) => {
    const { svg, height } = renderWeb(w, i);
    const record = figureRecord(w, i);
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 960 \d+"/);
    assert.ok(Number.isInteger(height), 'the height is a whole number');
    assert.match(record.aspect, /^[1-9][0-9]{0,2}\/[1-9][0-9]{0,2}$/, 'the app accepts only this aspect format; anything else is shown as 16:9');
    assert.equal(record.aspect, aspectOf(W, height));
    assert.ok(parseInt(record.aspect, 10) >= 125, `${w.id}: wide enough that the app does not shrink it (${record.aspect})`);
    assert.equal(record.kind, 'diagram');
    assert.equal(record.slug, w.id);
    assert.doesNotMatch(svg, /<script|javascript:|\son[a-z]+=|<foreignObject|<image|href=/i, 'nothing that can run or load');
    assert.doesNotMatch(svg, /#[0-9a-fA-F]{3,8}\b/, 'colours come from the theme variables, so dark and high-contrast themes work');
    assert.ok(svg.includes('<title>') && svg.includes('<desc>') && svg.includes('role="img"'));
    assert.equal((svg.match(/<circle[^>]*r="12"/g) ?? []).length, 6, 'six numbered badges');
    for (const items of w.cards) for (const phrase of items) {
      // every phrase is drawn, possibly split over lines, so look for its first word
      assert.ok(svg.includes(phrase.split(' ')[0].replace(/&/g, '&amp;').replace(/</g, '&lt;')), `${w.id}: ${phrase}`);
    }
    assert.ok(record.alt_text.includes(w.sentence) && record.alt_text.includes(w.prompts[0]), 'the text description carries the content');
    assert.ok(!svg.includes('undefined') && !svg.includes('NaN'));
  });
});

test('the study site data is in step with spec.mjs (run node tools/concept-webs/build.mjs if this fails)', () => {
  assert.equal(patchedFigures(read('data/figures.json')), read('data/figures.json'), 'data/figures.json');
  for (const f of topicFiles) assert.equal(patchedTopics(read(`data/${f}`)), read(`data/${f}`), `data/${f}`);
});

test('each web is a figure the first topic of its disease shows at the top, once', () => {
  for (const w of WEBS) {
    assert.ok(figures[w.id], `${w.id} is in figures.json`);
    const topic = allTopics.find((t) => t.slug === w.topicSlug);
    assert.ok(topic, `${w.topicSlug} exists`);
    assert.equal(topic.node, w.node);
    assert.ok(topic.figures.includes(w.id), 'the topic lists the figure, so the app loads figures.json for it');
    assert.ok(topic.sections[0].body.startsWith(`[[figure:${w.id}]]\n\n`), 'the marker line is the first line of the first section');
    const everywhere = allTopics.flatMap((t) => t.sections.map((s) => s.body)).join('\n').split(`[[figure:${w.id}]]`).length - 1;
    assert.equal(everywhere, 1, `${w.id} is placed exactly once`);
  }
});

test('other figures are still there, and every topic figure id resolves', () => {
  assert.ok(Object.keys(figures).length >= 120 + WEBS.length - 5, 'no figure was lost');
  for (const t of allTopics) for (const id of t.figures) assert.ok(figures[id], `${t.slug} lists a figure that does not exist: ${id}`);
});
