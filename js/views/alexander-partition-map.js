/* ============================================================
   Hellenika — Alexander: the map of who held what
   Draws alexander-partition.js as an SVG map with a stage picker,
   and the same facts as a table for reading and for keyboards.
   ============================================================ */

import { esc } from '../util.js';
import { icon } from '../icons.js';
import * as db from '../db.js';
import { entityHref } from '../router.js';
import { sectionHead, confidenceBadge } from '../components/ui.js';
import { LAND } from './alexander-coast.js';
import { creditsHTML, picHTML } from './alexander-pictures.js';
import { VIEWS, REGIONS, HOUSES, STAGES, FATES, HOLDER_ENTITIES } from './alexander-partition.js';

const regionById = new Map(REGIONS.map((r) => [r.id, r]));

/* ---------- Geometry ---------- */
export const MAP_W = 960;
const LON = Math.cos((34 * Math.PI) / 180); // equal scale at 34° N

export function projection([west, south, east, north]) {
  const k = MAP_W / ((east - west) * LON);
  return {
    height: Math.round((north - south) * k),
    xy: ([lon, lat]) => [(lon - west) * LON * k, (north - lat) * k],
  };
}

const area = (ring) => Math.abs(ring.reduce((sum, [x, y], i) => {
  const [px, py] = ring[(i || ring.length) - 1];
  return sum + px * y - x * py;
}, 0));

const inside = ([x, y], ring) => ring.reduce((hit, [x1, y1], i) => {
  const [x2, y2] = ring[(i || ring.length) - 1];
  return (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !hit : hit;
}, false);
// An island region (Cyprus) takes its true outline. The other islands, being
// neither that nor the mainland, are painted plain over any region they meet.
const coastOf = (r) => LAND.find((ring) => inside(r.at, ring));
const mainland = LAND.reduce((a, b) => (area(b) > area(a) ? b : a));
const islandRegions = new Set(REGIONS.filter((r) => r.island).map(coastOf));
const ISLES = LAND.filter((ring) => ring !== mainland && !islandRegions.has(ring) && !inside(ring[0], mainland));

const holderHTML = (who) => {
  const id = HOLDER_ENTITIES[who];
  return id ? `<a href="${entityHref(id)}">${esc(who)}</a>` : esc(who);
};

function mapSVG(stage, viewId) {
  const { height, xy } = projection(VIEWS[viewId].box);
  const path = (ring) => `M${ring.map((p) => xy(p).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`;
  const region = (r) => {
    const h = stage.hold[r.id];
    const d = path(r.island ? coastOf(r) : r.ring);
    return `<g class="part-region" data-region="${r.id}" style="--house:var(--part-${h.h})">
      <title>${esc(`${r.name}: ${h.who}${h.d ? ' (uncertain or disputed)' : ''}`)}</title>
      <path class="part-fill" d="${d}"/>${h.d ? `<path class="part-hatch" d="${d}"/>` : ''}</g>`;
  };
  const placed = REGIONS.filter((r) => viewId === 'west' || !r.small || r.wideAt)
    .map((r) => ({ r, who: stage.hold[r.id].who, xy: xy((viewId === 'west' ? r.westAt : r.wideAt) || r.at) }))
    .filter(({ xy: [x, y] }) => x > 40 && x < MAP_W - 40 && y > 16 && y < height - 20);
  const labels = placed.map((p) => {
    const name = p.r.short || p.r.name;
    const who = p.who.replace(/, son of .*/, '');
    // Keep long names inside the frame; bold 12px text runs to about 7.5 units a letter.
    const half = Math.max(name.length, who.length) * 3.75 + 4;
    const x = Math.min(Math.max(p.xy[0], half), MAP_W - half).toFixed(1);
    return `<text x="${x}" y="${p.xy[1].toFixed(1)}"><tspan class="part-name">${esc(name)}</tspan><tspan class="part-who" x="${x}" dy="1.15em">${esc(who)}</tspan></text>`;
  });
  return `
    <svg class="part-svg" viewBox="0 0 ${MAP_W} ${height}" role="img"
         aria-label="${esc(`Map of Alexander’s empire, ${stage.year}: ${stage.title}. The table below lists every region and its holder.`)}">
      <defs><pattern id="part-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7"/></pattern></defs>
      <rect class="part-land" width="${MAP_W}" height="${height}"/>
      ${REGIONS.filter((r) => !r.island).map(region).join('')}
      <path class="part-outline"/>
      <path class="part-sea" fill-rule="evenodd" d="M-2 -2H${MAP_W + 2}V${height + 2}H-2Z${LAND.map(path).join('')}"/>
      <path class="part-isle" d="${ISLES.map(path).join('')}"/>
      ${REGIONS.filter((r) => r.island).map(region).join('')}
      <g class="part-labels" aria-hidden="true">${labels.join('')}</g>
    </svg>`;
}

function detailHTML(stage, regionId) {
  const h = stage.hold[regionId];
  return `<p><strong>${esc(regionById.get(regionId).name)}</strong> · ${holderHTML(h.who)}${
    h.d ? ' <span class="part-flag">Uncertain or disputed</span>' : ''}${h.note ? `<br>${esc(h.note)}` : ''}</p>`;
}

function tableHTML(stage) {
  return `<table class="alex-table part-table">
    <caption class="visually-hidden">${esc(`Holders of each region, ${stage.year}`)}</caption>
    <thead><tr><th scope="col">Region</th><th scope="col">Held by</th><th scope="col">Notes</th></tr></thead>
    <tbody>${REGIONS.map((r) => {
      const h = stage.hold[r.id];
      return `<tr data-row="${r.id}"><th scope="row">${esc(r.name)}</th>
        <td><i class="part-key" style="--house:var(--part-${h.h})"></i>${holderHTML(h.who)}</td>
        <td>${h.d ? '<span class="part-flag">Uncertain or disputed</span> ' : ''}${esc(h.note || '')}</td></tr>`;
    }).join('')}</tbody></table>`;
}

export function partitionSection() {
  return `
    <section id="alex-partition" class="myth-section">
      ${sectionHead('Who got which region', 'Five moments between Alexander’s death and the death of the last of his generals. Step through them to see each region change hands.')}
      <div class="part-stages" role="group" aria-label="Choose a date">
        ${STAGES.map((s) => `<button type="button" data-stage="${s.id}" aria-pressed="false"><strong>${esc(s.year)}</strong><span>${esc(s.title)}</span></button>`).join('')}
      </div>
      <div class="part-box">
        <div class="part-text" aria-live="polite"></div>
        <div class="alex-toolbar">
          <div class="row-wrap" role="group" aria-label="Map area">
            ${Object.entries(VIEWS).map(([id, v]) => `<button type="button" class="btn btn-sm" data-view="${id}" aria-pressed="false">${esc(v.label)}</button>`).join('')}
          </div>
          <ul class="alex-legend part-legend" aria-label="Key">
            ${Object.entries(HOUSES).map(([id, h]) => `<li><i class="part-key" style="--house:var(--part-${id})"></i>${esc(h.label)}</li>`).join('')}
            <li><i class="part-key is-hatched"></i>Uncertain or disputed</li>
          </ul>
        </div>
        <div class="part-scroll" tabindex="0" role="region" aria-label="Map of the divided empire"></div>
        <div class="part-detail"></div>
      </div>
      <p class="alex-note">Regions follow the provinces named by Diodorus. Their edges are approximate, because no ancient source records exact boundaries. The coastline is the modern one, and islands other than Cyprus are left plain. Three small regions in western Asia Minor (Hellespontine Phrygia, Lydia and Caria) are labelled only in the closer view. Control was often looser than a solid colour suggests.</p>
      <details class="part-details">
        <summary>Every region as a table: <span class="part-when"></span></summary>
        <div class="alex-table-wrap" tabindex="0" role="region" aria-label="Regions and their holders"></div>
      </details>

      <h3 class="part-sub">What became of the generals</h3>
      <div class="alex-table-wrap" tabindex="0" role="region" aria-label="What became of the generals">
        <table class="alex-table">
          <thead><tr><th scope="col">Died</th><th scope="col">Who</th><th scope="col">What he held</th><th scope="col">How it ended</th><th scope="col">What he left</th><th scope="col">Evidence</th></tr></thead>
          <tbody>${FATES.map((f) => `
            <tr><td class="num">${esc(f.when)}</td>
              <th scope="row"><span class="alex-who">${picHTML(f.id)}<a href="${entityHref(f.id)}">${esc(db.get(f.id).name)}</a></span></th>
              <td>${esc(f.had)}</td><td>${esc(f.end)}</td><td>${esc(f.legacy)}</td>
              <td>${confidenceBadge(f.conf)}<small>${esc(f.cite)}</small></td></tr>`).join('')}</tbody>
        </table>
      </div>
      ${creditsHTML(FATES.map((f) => f.id), (id) => db.get(id).name)}
    </section>`;
}

export function mountPartition(root, query) {
  const box = root.querySelector('#alex-partition');
  const $ = (sel) => box.querySelector(sel);
  const stageButtons = [...box.querySelectorAll('[data-stage]')];
  const viewButtons = [...box.querySelectorAll('[data-view]')];
  let stage = STAGES.find((s) => s.id === query?.stage) || STAGES[0];
  let view = 'empire';
  let picked = null;

  const show = (id) => {
    for (const g of box.querySelectorAll('.part-region')) g.classList.toggle('is-active', g.dataset.region === id);
    // Drawn over the neighbours but under the sea, where rings run past the coast.
    const active = box.querySelector('.part-region.is-active .part-fill');
    $('.part-outline').setAttribute('d', active && !regionById.get(id).island ? active.getAttribute('d') : '');
    $('.part-detail').innerHTML = id ? detailHTML(stage, id)
      : '<p>Point at or tap a region to see who held it and what is uncertain.</p>';
  };
  const drawMap = () => { $('.part-scroll').innerHTML = mapSVG(stage, view); show(picked); };
  const press = (buttons, key, value) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset[key] === value));
  };
  const setStage = (next) => {
    stage = next;
    press(stageButtons, 'stage', stage.id);
    $('.part-text').innerHTML = `
      <div class="alex-detail-head"><h3>${esc(stage.title)}, ${esc(stage.year)}</h3>${confidenceBadge(stage.conf)}</div>
      <p>${esc(stage.summary)}</p>
      <p><strong>What changed:</strong> ${esc(stage.change)}</p>
      <p><strong>Take care:</strong> ${esc(stage.caveat)}</p>
      <p class="alex-cite"><strong>Evidence:</strong> ${esc(stage.cite)}. <a href="${entityHref(stage.entity)}">${esc(db.get(stage.entity).name)} ${icon('arrowRight', { size: 12 })}</a></p>`;
    $('.part-when').textContent = `${stage.title}, ${stage.year}`;
    $('.part-details .alex-table-wrap').innerHTML = tableHTML(stage);
    drawMap();
  };

  for (const b of stageButtons) b.addEventListener('click', () => setStage(STAGES.find((s) => s.id === b.dataset.stage)));
  for (const b of viewButtons) b.addEventListener('click', () => {
    view = b.dataset.view;
    press(viewButtons, 'view', view);
    drawMap();
  });
  const scroller = $('.part-scroll');
  const regionAt = (event) => event.target.closest?.('.part-region')?.dataset.region || null;
  scroller.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') show(regionAt(e) || picked); });
  scroller.addEventListener('pointerleave', () => show(picked));
  scroller.addEventListener('click', (e) => { picked = regionAt(e); show(picked); });

  press(viewButtons, 'view', view);
  setStage(stage);
}
