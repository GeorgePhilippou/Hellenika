// Who got Alexander's empire: every stage covers every region, every link and
// date resolves, and each label sits inside the region it names.
import assert from 'node:assert/strict';
import * as db from '../js/db.js';
import { VIEWS, REGIONS, HOUSES, STAGES, FATES, HOLDER_ENTITIES } from '../js/views/alexander-partition.js';

const ids = REGIONS.map((r) => r.id);
assert.equal(new Set(ids).size, ids.length, 'duplicate region id');

const inside = ([x, y], ring) => ring.reduce((hit, [x1, y1], i) => {
  const [x2, y2] = ring[(i || ring.length) - 1];
  return (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !hit : hit;
}, false);
const [west, south, east, north] = VIEWS.empire.box;
for (const r of REGIONS) {
  assert(r.ring.length >= 4, `${r.id}: ring too short`);
  assert(inside(r.at, r.ring), `${r.id}: label is outside its region`);
  assert(r.at[0] > west && r.at[0] < east && r.at[1] > south && r.at[1] < north, `${r.id}: label is off the map`);
}

let previous = -Infinity;
for (const s of STAGES) {
  const year = -Number(s.year.match(/(\d+) BC/)[1]);
  assert(year > previous, `${s.id}: stages are out of order`);
  previous = year;
  assert(db.has(s.entity), `${s.id}: no entry "${s.entity}"`);
  assert(db.CONFIDENCE_META[s.conf] && s.cite && s.summary && s.change && s.caveat, `${s.id}: incomplete`);
  assert.deepEqual(Object.keys(s.hold).sort(), [...ids].sort(), `${s.id}: regions do not match the map`);
  for (const [region, h] of Object.entries(s.hold)) {
    assert(HOUSES[h.h] && h.who, `${s.id}/${region}: unknown house or no holder`);
    // A disputed region must say what is uncertain about it.
    assert(!h.d || h.note, `${s.id}/${region}: disputed without a note`);
    const holder = db.get(HOLDER_ENTITIES[h.who]);
    if (holder) assert(holder.end >= year, `${s.id}/${region}: ${h.who} was already dead`);
  }
}
for (const id of Object.values(HOLDER_ENTITIES)) assert(db.has(id), `no entry "${id}"`);
for (const f of FATES) {
  assert(db.has(f.id) && db.CONFIDENCE_META[f.conf] && f.cite, `fate of ${f.id}: incomplete`);
  const years = f.when.match(/\d+/g).map(Number);
  assert(years.includes(-db.get(f.id).end), `${f.id}: table says ${f.when}, entry says ${-db.get(f.id).end} BC`);
}
console.log(`Alexander partition validation passed: ${STAGES.length} stages × ${REGIONS.length} regions, ${FATES.length} generals.`);
