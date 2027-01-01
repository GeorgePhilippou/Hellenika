import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { get } from '../js/db.js';
import { chapters, campaigns, battles, people, debates } from '../js/views/persian-study.js';

const entries = JSON.parse(readFileSync(new URL('../data/persian-wars.json', import.meta.url)));
const ids = new Set(entries.map(e=>e.id));
const sources = new Set();
assert.equal(ids.size,entries.length);
assert.equal(chapters.length,new Set(chapters.map(c=>c[0])).size);
for (const e of entries) {
  assert.match(e.id,/^[a-z0-9-]+$/);
  for (const field of ['period','label','question','text','context']) assert.ok(e[field]?.trim(), e.id);
  assert.ok(get(e.wiki),e.wiki);
  assert.ok(e.sources.some(s=>s.type!=='Secondary scholarship'),e.id);
  for (const s of e.sources) {
    assert.equal(new URL(s.url).protocol,'https:');
    assert.ok(s.title && s.type);
    sources.add(s.url);
  }
}
for (const [id,,anchor] of people) {
  assert.ok(get(id),id);
  assert.ok(ids.has(anchor),anchor);
}
for (const id of [...campaigns.map(c=>c[7]), ...battles.map(b=>b[0]), ...debates.map(d=>d[2])]) assert.ok(ids.has(id),id);
console.log('Persian Wars passed', entries.length,'entries,',sources.size,'source links.');
