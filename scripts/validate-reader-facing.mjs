// What a reader sees: dates, connection labels and links. Each check here
// covers a bug that once shipped while the content checks passed.
import assert from 'node:assert/strict';
import * as db from '../js/db.js';
import { entityDate } from '../js/components/ui.js';
import { worldSites } from '../data/world.js';

// AD years must never print as BC.
assert.match(entityDate(db.get('justinian-i')), /^AD 482/);
for (const e of db.ALL) {
  if (e.start > 0 && !e.modern && e.start != null) {
    assert.doesNotMatch(entityDate(e), /BC/, `${e.id} is AD but shows ${entityDate(e)}`);
  }
}

// Derived back-links should name the relationship.
const derived = db.ALL.flatMap((e) => e.relations.filter((r) => r.derived));
const generic = derived.filter((r) => /^related to/.test(r.rel));
assert(generic.length / derived.length < 0.01,
  `${generic.length} of ${derived.length} back-links only say "related to": add inverses in js/relation-inverses.js`);

// Outer-world map sites have no entry page; the map must not link them.
const unlinked = worldSites.filter((s) => !db.has(s.id));
assert(unlinked.length, 'expected map-only sites');
const mapView = (await import('node:fs')).readFileSync(new URL('../js/views/map.js', import.meta.url), 'utf8');
assert(mapView.includes("db.has(e.id) ? 'a' : 'span'"), 'map list links entries that may not exist');

console.log(`Reader-facing checks passed: AD dates, ${derived.length - generic.length}/${derived.length} named back-links.`);
