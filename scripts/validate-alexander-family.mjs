// Alexander's family tree: every id resolves, the layout has no overlaps,
// and the parentage drawn on the tree matches the entries it links to.
import assert from 'node:assert/strict';
import * as db from '../js/db.js';
import { FAMILY, UNIONS, DESCENT, DEATHS } from '../js/views/alexander-family.js';
import { FATES } from '../js/views/alexander-partition.js';
import { PICTURES, KINDS } from '../js/views/alexander-pictures.js';

const byId = new Map(FAMILY.map((p) => [p.id, p]));
assert.equal(byId.size, FAMILY.length, 'duplicate person id');

for (const p of FAMILY) {
  if (p.entity) assert(db.has(p.entity), `${p.id}: no entry "${p.entity}"`);
  else assert(p.dates, `${p.id}: needs dates or an entry`);
  assert(db.CONFIDENCE_META[p.conf], `${p.id}: unknown confidence "${p.conf}"`);
  assert(p.cite && p.note && p.role, `${p.id}: needs a role, a note and a citation`);
  const clash = FAMILY.find((q) => q !== p && q.row === p.row && Math.abs(q.col - p.col) < 1);
  assert(!clash, `${p.id} overlaps ${clash?.id}`);
}

// Everyone has a picture, and every picture says what it is and whose it is.
for (const id of [...FAMILY, ...FATES].map((p) => p.id)) assert(PICTURES[id], `${id}: no picture`);
for (const [id, p] of Object.entries(PICTURES)) {
  assert(byId.has(id) || db.has(id) || db.getSource(id), `picture "${id}" belongs to nobody`);
  assert(KINDS[p.kind] && p.file && p.cap && p.by && p.licence, `${id}: picture needs a kind, caption and credit`);
}

const related = (a, b, pattern) => db.get(a).relations.some((r) => r.id === b && pattern.test(r.rel));
const person = (id) => { assert(byId.has(id), `unknown person "${id}"`); return byId.get(id); };
let checked = 0;
for (const f of DESCENT) {
  for (const parentId of [f.mother, f.father].filter(Boolean)) {
    const parent = person(parentId);
    for (const child of f.children.map(person)) {
      if (parentId === f.mother) assert.equal(child.row, parent.row + 1, `${child.id} is not one row below ${parentId}`);
      if (!parent.entity || !child.entity) continue;
      assert(related(child.entity, parent.entity, /^(son|daughter|child) of/),
        `${child.entity} does not name ${parent.entity} as a parent`);
      checked += 1;
    }
  }
}
for (const u of UNIONS) for (const id of [u.of, ...u.with]) person(id);
for (const d of DEATHS) {
  assert(db.CONFIDENCE_META[d.conf] && d.cite, `${d.when}: needs confidence and a citation`);
  for (const id of d.ids) {
    assert(db.has(id), `deaths: no entry "${id}"`);
    const year = Number(d.when.match(/(\d+) BC/)[1]);
    assert(Math.abs(db.get(id).end + year) <= 1, `${id}: table says ${d.when}, entry says ${-db.get(id).end} BC`);
  }
}
console.log(`Alexander family passed: ${FAMILY.length} people, ${checked} parent links and ${DEATHS.length} death records match their entries.`);
