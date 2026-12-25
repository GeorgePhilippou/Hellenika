/* ============================================================
   Hellenika — Alexander: the mint map and the sequence of coins
   Draws alexander-coins.js: a map of the mints at work in each
   period, the same mints as a table, and one card per coin design.
   ============================================================ */

import { esc } from '../util.js';
import { icon } from '../icons.js';
import * as db from '../db.js';
import { entityHref } from '../router.js';
import { sectionHead, confidenceBadge } from '../components/ui.js';
import { LAND } from './alexander-coast.js';
import { MAP_W, projection } from './alexander-partition-map.js';
import { commonsPage } from './alexander-pictures.js';
import { hydrateFiles } from '../components/images.js';
import { VIEWS, MINTS, PERIODS, COINS } from './alexander-coins.js';

const mintById = new Map(MINTS.map((m) => [m.id, m]));

/** The spans of a mint that overlap a period. */
export const spansIn = (mint, { years: [a, b] }) => mint.spans.filter(([from, to]) => from <= b && to >= a);
const isNew = (mint, { years: [a] }) => mint.spans[0][0] >= a;
const bc = ([from, to]) => `${-from}–${-to} BC`;

const cite = (ids) => ids.map((id) => {
  const s = db.getSource(id);
  return `${esc(s.author)}, <cite>${esc(s.title)}</cite>${s.year ? ` (${s.year})` : ''}`;
}).join('; ');

const LABEL = { r: [11, 4, 'start'], l: [-11, 4, 'end'], t: [0, -11, 'middle'], b: [0, 21, 'middle'] };

function mapSVG(period, viewId) {
  const { height, xy } = projection(VIEWS[viewId].box);
  const path = (ring) => `M${ring.map((p) => xy(p).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`;
  const dots = MINTS.filter((m) => spansIn(m, period).length).map((m) => {
    const [x, y] = xy(m.at);
    if (x < 8 || x > MAP_W - 8 || y < 8 || y > height - 8) return '';
    const [dx, dy, anchor] = LABEL[m.side];
    const cls = ['mint', isNew(m, period) && 'is-new', m.d && 'is-unsure'].filter(Boolean).join(' ');
    const label = viewId !== 'empire' || m.big;
    return `<g class="${cls}" data-mint="${m.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
      <title>${esc(`${m.name}${m.d ? ' (uncertain)' : ''}`)}</title>
      <circle class="mint-hit" r="14"/><circle class="mint-dot" r="6.5"/>
      ${label ? `<text x="${dx}" y="${dy}" text-anchor="${anchor}">${esc(m.name)}</text>` : ''}</g>`;
  });
  return `
    <svg class="part-svg" viewBox="0 0 ${MAP_W} ${height}" role="img"
         aria-label="${esc(`Map of mints, ${period.when}. The table below lists each one.`)}">
      <rect class="part-sea" width="${MAP_W}" height="${height}"/>
      <path class="part-land" fill-rule="evenodd" d="${LAND.map(path).join('')}"/>
      ${dots.join('')}
    </svg>`;
}

const nameHTML = (m) => (m.entity ? `<a href="${entityHref(m.entity)}">${esc(m.name)}</a>` : esc(m.name));
const unsure = '<span class="part-flag">Uncertain or disputed</span>';
const spansHTML = (spans) => spans.map((s) => `${bc(s)}: ${esc(s[2])}`).join('<br>');

const detailHTML = (m) => `
  <p><strong>${nameHTML(m)}</strong>${m.d ? ` ${unsure}` : ''}<br>${spansHTML(m.spans)}</p>
  <p>${esc(m.note)}</p>
  <p class="alex-cite"><strong>Evidence:</strong> ${cite(['silver-kbr', ...(m.src || [])])}</p>`;

const tableHTML = (period) => `
  <table class="alex-table part-table">
    <caption class="visually-hidden">${esc(`Mints at work, ${period.when}`)}</caption>
    <thead><tr><th scope="col">Mint</th><th scope="col">Dates and coins</th><th scope="col">Notes</th></tr></thead>
    <tbody>${MINTS.filter((m) => spansIn(m, period).length).map((m) => `
      <tr><th scope="row">${nameHTML(m)}</th><td>${spansHTML(spansIn(m, period))}</td>
        <td>${m.d ? `${unsure} ` : ''}${esc(m.note)}</td></tr>`).join('')}</tbody>
  </table>`;

const photoHTML = (p) => `
  <figure class="inline-figure" data-img-file="${esc(p.file)}" data-img-alt="${esc(p.cap)}">
    <figcaption>${esc(p.cap)}
      <small>Photo: <a href="${esc(commonsPage(p.file))}" target="_blank" rel="noopener noreferrer">${esc(p.by)}</a>, ${esc(p.licence)}</small>
    </figcaption>
  </figure>`;

const coinHTML = (c) => `
  <article class="coin-card${c.photos.length ? '' : ' no-photo'}">
    ${c.photos.length ? `<div class="coin-photos">${c.photos.map(photoHTML).join('')}</div>` : ''}
    <div>
      <div class="coin-head"><div><span class="coin-when">${esc(c.when)}</span><h4>${esc(c.title)}</h4></div>${confidenceBadge(c.conf)}</div>
      <dl><dt>Front</dt><dd>${esc(c.front)}</dd><dt>Back</dt><dd>${esc(c.back)}</dd><dt>Weight</dt><dd>${esc(c.weight)}</dd></dl>
      <p><strong>Why it matters:</strong> ${esc(c.change)}</p>
      <p class="alex-cite"><strong>Evidence:</strong> ${cite(c.src)}. <a href="${entityHref(c.entity)}">${esc(db.get(c.entity).name)} ${icon('arrowRight', { size: 12 })}</a></p>
    </div>
  </article>`;

const coinButton = (c, i) => `
  <button type="button" data-coin="${c.id}" aria-pressed="false">
    <span class="coin-thumb"${c.photos.length ? ` data-img-file="${esc(c.photos[0].file)}" data-img-thumb` : ''}>${c.photos.length ? '' : 'No free photograph'}</span>
    <strong>${i + 1}. ${esc(c.title)}</strong><span>${esc(c.when)}</span>
  </button>`;

export function coinsSection() {
  return `
    <section id="alex-designs" class="myth-section">
      ${sectionHead('How the coins changed', 'Eleven designs in order, from Alexander’s father to the cities that copied Alexander for two centuries. Coins were made at the time, so they are some of the best evidence for this period.')}
      <div class="coin-strip" role="group" aria-label="Choose a coin design">${COINS.map(coinButton).join('')}</div>
      <div class="coin-detail" aria-live="polite"></div>
      <div class="coin-steps">
        <button type="button" class="btn btn-sm" data-step="-1">${icon('arrowLeft', { size: 14 })} Previous design</button>
        <button type="button" class="btn btn-sm" data-step="1">Next design ${icon('arrowRight', { size: 14 })}</button>
      </div>
      <p class="alex-note">A tetradrachm is a large silver coin worth four drachms. A stater is the standard gold coin. Photographs show one example of each design.</p>
    </section>
    <section id="alex-coins" class="myth-section">
      ${sectionHead('Where the mints were', 'Alexander’s coins were struck in many cities, and his generals took the mints over. Step through four periods.')}
      <div class="part-stages" role="group" aria-label="Choose a period">
        ${PERIODS.map((p) => `<button type="button" data-period="${p.id}" aria-pressed="false"><strong>${esc(p.when)}</strong><span>${esc(p.title)}</span></button>`).join('')}
      </div>
      <div class="part-box">
        <div class="part-text" aria-live="polite"></div>
        <div class="alex-toolbar">
          <div class="row-wrap" role="group" aria-label="Map area">
            ${Object.entries(VIEWS).map(([id, v]) => `<button type="button" class="btn btn-sm" data-view="${id}" aria-pressed="false">${esc(v.label)}</button>`).join('')}
          </div>
          <ul class="alex-legend" aria-label="Key">
            <li><i class="mint-key is-new"></i>First appears in this period</li>
            <li><i class="mint-key"></i>Already at work</li>
            <li><i class="mint-key is-unsure"></i>Hollow: place or date uncertain</li>
          </ul>
        </div>
        <div class="part-scroll" tabindex="0" role="region" aria-label="Map of the mints"></div>
        <div class="part-detail"></div>
      </div>
      <p class="alex-note">This is a selection of ${MINTS.length} mints, not a full list. The coastline is the modern one: in antiquity Miletus was a port. Most dates come from the <a href="https://silver.kbr.be/" target="_blank" rel="noopener noreferrer">SILVER database</a> and are ranges proposed by specialists, so a mint did not necessarily work in every year shown. For individual coin types and photographs, see <a href="https://numismatics.org/pella/" target="_blank" rel="noopener noreferrer">PELLA</a>, the American Numismatic Society’s catalogue.</p>
      <details class="part-details">
        <summary>Mints as a table: <span class="part-when"></span></summary>
        <div class="alex-table-wrap" tabindex="0" role="region" aria-label="Mints in this period"></div>
      </details>
    </section>`;
}

export function mountCoins(root, query) {
  const box = root.querySelector('#alex-coins');
  const $ = (sel) => box.querySelector(sel);
  const periodButtons = [...box.querySelectorAll('[data-period]')];
  const viewButtons = [...box.querySelectorAll('[data-view]')];
  let period = PERIODS.find((p) => p.id === query?.mints) || PERIODS[0];
  let view = 'west';
  let picked = null;

  const show = (id) => {
    for (const g of box.querySelectorAll('.mint')) g.classList.toggle('is-active', g.dataset.mint === id);
    $('.part-detail').innerHTML = id ? detailHTML(mintById.get(id))
      : '<p>Point at or tap a mint to see its dates, whose coins it struck and what is uncertain.</p>';
  };
  const press = (buttons, key, value) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset[key] === value));
  };
  const draw = () => {
    press(periodButtons, 'period', period.id);
    press(viewButtons, 'view', view);
    $('.part-scroll').innerHTML = mapSVG(period, view);
    if (picked && !$(`[data-mint="${picked}"]`)) picked = null;
    show(picked);
  };
  const setPeriod = (next) => {
    period = next;
    $('.part-text').innerHTML = `
      <div class="alex-detail-head"><h3>${esc(period.title)}, ${esc(period.when)}</h3>${confidenceBadge(period.conf)}</div>
      <p>${esc(period.text)}</p>
      <p><strong>Take care:</strong> ${esc(period.care)}</p>
      <p class="alex-cite"><strong>Evidence:</strong> ${cite(period.src)}</p>`;
    $('.part-when').textContent = `${period.title}, ${period.when}`;
    $('.part-details .alex-table-wrap').innerHTML = tableHTML(period);
    draw();
  };

  for (const b of periodButtons) b.addEventListener('click', () => setPeriod(PERIODS.find((p) => p.id === b.dataset.period)));
  for (const b of viewButtons) b.addEventListener('click', () => { view = b.dataset.view; draw(); });
  const scroller = $('.part-scroll');
  const mintAt = (event) => event.target.closest?.('.mint')?.dataset.mint || null;
  scroller.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') show(mintAt(e) || picked); });
  scroller.addEventListener('pointerleave', () => show(picked));
  scroller.addEventListener('click', (e) => { picked = mintAt(e); show(picked); });

  setPeriod(period);
  mountDesigns(root, query);
  // The router scrolls to the top in the next frame, so wait for the one after.
  if (query?.mints) requestAnimationFrame(() => requestAnimationFrame(() => box.scrollIntoView({ block: 'start' })));
}

function mountDesigns(root, query) {
  const box = root.querySelector('#alex-designs');
  const buttons = [...box.querySelectorAll('[data-coin]')];
  const steps = [...box.querySelectorAll('[data-step]')];
  let at = 0;
  const pick = (i) => {
    at = i;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === at)));
    steps[0].disabled = at === 0;
    steps[1].disabled = at === COINS.length - 1;
    const detail = box.querySelector('.coin-detail');
    detail.innerHTML = coinHTML(COINS[at]);
    hydrateFiles(detail);
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => pick(i)));
  for (const s of steps) s.addEventListener('click', () => pick(at + Number(s.dataset.step)));
  // Opens on Alexander's own silver, the coin the rest are compared with.
  const asked = COINS.findIndex((c) => c.id === (query?.coin || 'silver'));
  pick(Math.max(0, asked));
}
