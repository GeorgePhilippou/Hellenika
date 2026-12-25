// Alexander's mints and coins: every date, link, source and photo credit holds
// together, and every mint can be found on the map in some period.
import assert from 'node:assert/strict';
import * as db from '../js/db.js';
import { VIEWS, MINTS, PERIODS, COINS } from '../js/views/alexander-coins.js';

const sources = (item) => {
  for (const id of item.src || []) assert(db.getSource(id), `${item.id}: no source "${id}"`);
};
const [west, south, east, north] = VIEWS.empire.box;
assert.equal(new Set(MINTS.map((m) => m.id)).size, MINTS.length, 'duplicate mint id');
for (const m of MINTS) {
  const [lon, lat] = m.at;
  assert(lon > west && lon < east && lat > south && lat < north, `${m.id}: off the map`);
  assert('rltb'.includes(m.side) && m.note, `${m.id}: needs a label side and a note`);
  assert(!m.entity || db.has(m.entity), `${m.id}: no entry "${m.entity}"`);
  sources(m);
  let last = -Infinity;
  for (const [from, to, what] of m.spans) {
    assert(from > last && from < to && to < 0 && what, `${m.id}: bad span ${from}–${to}`);
    last = to;
    assert(PERIODS.some(({ years: [a, b] }) => from <= b && to >= a), `${m.id}: span ${from}–${to} is never shown`);
  }
  // Where the wiki has the place, the two maps must agree on where it is.
  const place = m.entity && db.get(m.entity).coords;
  if (place) assert(Math.hypot(place[0] - lat, place[1] - lon) < 0.35, `${m.id}: entry puts it at ${place}`);
}
PERIODS.forEach((p, i) => {
  assert(db.CONFIDENCE_META[p.conf] && p.text && p.care && p.src.length, `${p.id}: incomplete`);
  sources(p);
  if (i) assert.equal(p.years[0], PERIODS[i - 1].years[1] + 1, `${p.id}: gap or overlap between periods`);
});
let last = -Infinity;
for (const c of COINS) {
  assert(c.from >= last, `${c.id}: out of order`);
  last = c.from;
  assert(db.CONFIDENCE_META[c.conf] && c.when && c.front && c.back && c.weight && c.change && c.src.length, `${c.id}: incomplete`);
  assert(db.has(c.entity), `${c.id}: no entry "${c.entity}"`);
  sources(c);
  // Creative Commons photographs must carry an author and a licence.
  for (const p of c.photos) assert(p.file && p.cap && p.by && p.licence, `${c.id}: photo credit incomplete`);
}
console.log(`Alexander coins validation passed: ${MINTS.length} mints, ${PERIODS.length} periods, ${COINS.length} coin designs.`);
