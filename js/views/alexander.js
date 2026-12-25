/* ============================================================
   Hellenika — Alexander the Great
   His family, how it was destroyed, who divided his empire, his
   coins, and how we know. The tree is
   built from alexander-family.js; every person on it is a real
   button, with the lines drawn underneath in SVG.
   ============================================================ */

import { el, esc } from '../util.js';
import { icon } from '../icons.js';
import * as db from '../db.js';
import { entityHref } from '../router.js';
import { sectionHead, confidenceBadge, entityDate, entityPill } from '../components/ui.js';
import { FAMILY, UNIONS, DESCENT, DEATHS, TREE_ID } from './alexander-family.js';
import { partitionSection, mountPartition } from './alexander-partition-map.js';
import { coinsSection, mountCoins } from './alexander-coins-map.js';
import { hydrateFiles } from '../components/images.js';
import { picHTML, figureHTML, creditsHTML } from './alexander-pictures.js';

const byId = new Map(FAMILY.map((p) => [p.id, p]));
const datesOf = (p) => (p.entity ? entityDate(db.get(p.entity)) : p.dates);

/* ---------- Tree geometry (px) ---------- */
const CARD_W = 152, CARD_H = 92, COL = 160, ROW = 134;
const WIDTH = COL * 6.5 + CARD_W, HEIGHT = ROW * 5 + CARD_H;
const cx = (p) => p.col * COL + CARD_W / 2;
const top = (p) => p.row * ROW;
const bottom = (p) => top(p) + CARD_H;

function linesSVG() {
  const out = [];
  const line = (cls, people, d) =>
    out.push(`<path class="${cls}" data-people="${people.join(' ')}" d="${d}"/>`);

  for (const u of UNIONS) {
    const a = byId.get(u.of);
    for (const id of u.with) {
      const b = byId.get(id);
      const cls = `alex-line is-union${b.disputed ? ' is-disputed' : ''}`;
      if (a.row === b.row) {
        const y = top(a) + CARD_H / 2;
        line(cls, [a.id, b.id], `M${cx(a) + CARD_W / 2} ${y}H${cx(b) - CARD_W / 2}`);
      } else {
        // Adea has a parent line arriving too, so her two lines sit side by side.
        const x = cx(b) + (id === 'adea' ? 14 : 0);
        const y = bottom(a) + 25;
        line(cls, [a.id, b.id], `M${cx(a)} ${bottom(a)}V${y}H${x}V${top(b)}`);
      }
    }
  }
  for (const f of DESCENT) {
    const m = byId.get(f.mother);
    const father = f.father && byId.get(f.father);
    const couple = father && father.row === m.row;
    const x0 = couple ? (cx(m) + cx(father)) / 2 : cx(m);
    const y0 = couple ? top(m) + CARD_H / 2 : bottom(m);
    for (const id of f.children) {
      const c = byId.get(id);
      const x = cx(c) - (id === 'adea' ? 14 : 0);
      const y = top(c) - (id === 'adea' ? 13 : 25);
      line(`alex-line is-descent${c.disputed ? ' is-disputed' : ''}`,
        [m.id, father?.id, id].filter(Boolean), `M${x0} ${y0}V${y}H${x}V${top(c)}`);
    }
  }
  return `<svg class="alex-lines" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" aria-hidden="true">${out.join('')}</svg>`;
}

function personNode(p) {
  const cls = ['alex-person', p.id === 'alexander' && 'is-focus', p.disputed && 'is-disputed'].filter(Boolean).join(' ');
  return `
    <button type="button" class="${cls}" data-person="${p.id}" aria-pressed="false"
            style="left:${p.col * COL}px;top:${top(p)}px;width:${CARD_W}px;height:${CARD_H}px">
      ${picHTML(p.id)}
      <span class="alex-card-text">
        <span class="alex-role">${esc(p.role)}</span>
        <strong>${esc(p.name)}</strong>
        <span class="alex-dates">${esc(datesOf(p))}</span>
        ${p.spouse ? `<span class="alex-spouse">${esc(p.spouse)}</span>` : ''}
      </span>
    </button>`;
}

function detailHTML(p) {
  const e = p.entity && db.get(p.entity);
  return `
    ${figureHTML(p.id)}
    <div>
      <h3>${esc(e ? e.name : p.name)} <span>${esc(p.role)} · ${esc(datesOf(p))}</span></h3>
      <p>${esc(p.note)}</p>
      <p class="alex-cite"><strong>Evidence:</strong> ${esc(p.cite)}</p>
    </div>
    <div class="alex-detail-side">
      ${confidenceBadge(p.conf)}
      ${e ? `<a class="btn btn-sm" href="${entityHref(e.id)}">Open full entry ${icon('arrowRight', { size: 14 })}</a>` : ''}
    </div>`;
}

const FILTERS = [
  ['all', 'Whole family', () => true],
  ['heir', 'Claimants to the throne after 323 BC', (p) => p.heir],
  ['killed', 'Killed or forced to suicide', (p) => p.killed],
];

const LIFE = [
  ['356 BC', 'Born at Pella', 'alexander-the-great', 'Son of Philip II and Olympias.'],
  ['338 BC', 'Chaeronea', 'battle-chaeronea', 'At eighteen he commands on the winning side as Philip defeats Athens and Thebes.'],
  ['336 BC', 'King of Macedon', 'philip-assassination', 'Philip is murdered at Aegae. Alexander takes the throne and removes his rivals.'],
  ['334 BC', 'Granicus', 'battle-granicus', 'He crosses into Asia and wins his first battle against Persian forces.'],
  ['333 BC', 'Issus', 'battle-issus', 'Darius III flees. His mother, wife and daughters are captured.'],
  ['331 BC', 'Gaugamela', 'battle-gaugamela', 'After taking Egypt he defeats Darius again and the Persian heartland falls.'],
  ['327 BC', 'Marriage to Roxana', 'roxana', 'He marries the daughter of a Bactrian noble during the war in Central Asia.'],
  ['326 BC', 'Hydaspes', 'battle-hydaspes', 'He defeats Porus in the Punjab. Soon afterwards the army refuses to go further.'],
  ['324 BC', 'The Susa weddings', 'stateira', 'He marries Stateira, daughter of Darius, and pairs his officers with Iranian noblewomen.'],
  ['323 BC', 'Death at Babylon', 'death-of-alexander', 'He dies aged thirty-two. Roxana is pregnant and no heir has been named.'],
];

const SOURCES = [
  ['diodorus-src', '1st century BC', 'About 270 years later', 'Book 17 covers the reign. Books 18–20 are the main narrative of the family’s destruction, drawing on the lost eyewitness Hieronymus of Cardia.'],
  ['curtius-src', '1st century AD', 'About 350 years later', 'Dramatic and rhetorical. Valuable for the crisis at Babylon, though its opening books are lost.'],
  ['plutarch-src', 'c. AD 100', 'About 420 years later', 'A biography interested in character. Our best source for his childhood and his parents’ marriage.'],
  ['arrian-src', '2nd century AD', 'About 460 years later', 'Based on Ptolemy and Aristobulus, who were both there. Usually preferred for the campaign, but favourable to Alexander and thin on his family.'],
  ['justin-src', '2nd–4th century AD', 'At least 450 years later', 'An abridgement of a lost history. Careless, but it keeps family details found nowhere else.'],
];

const DEBATES = [
  { q: 'Was Heracles really Alexander’s son?', conf: 'debated', ids: ['heracles-of-macedon', 'barsine'],
    a: 'Diodorus, Justin and Plutarch say so. W. W. Tarn argued in 1921 that he was a pretender, because he was barely noticed in 323 BC. Others reply that a son born outside marriage would naturally have been passed over.', src: ['tarn1921'] },
  { q: 'Did Caranus exist?', conf: 'speculative', ids: ['cleopatra-eurydice'],
    a: 'Only Justin names this half-brother. Some scholars make him the son of Philip’s last wife, others the son of an earlier one, and others reject him altogether.', src: ['unz1985'] },
  { q: 'Who is buried in Tomb II at Vergina?', conf: 'debated', ids: ['vergina', 'philip-ii', 'philip-iii'],
    a: 'The excavator identified Philip II. Others argue for Philip III and Adea Eurydice. A 2015 study placed Philip II in Tomb I instead, and a 2025 scientific study rejected that identification.', src: ['borza1999', 'bartsiokas2015', 'maniatis2025'] },
  { q: 'Did Olympias or Alexander plan Philip’s murder?', conf: 'speculative', ids: ['philip-assassination', 'olympias'],
    a: 'Plutarch reports that Olympias was blamed and that some suspicion fell on Alexander. Both benefited, but no source offers proof, and the killer had a grievance of his own.', src: ['carney2006', 'worthington2008'] },
  { q: 'When did Alexander’s coinage begin?', conf: 'debated', ids: ['alexander-tetradrachm', 'battle-issus'],
    a: 'Price’s catalogue starts it in Macedonia in 336 BC. Le Rider and others start it at Tarsus in 333/2 BC, because the seated Zeus copies the Baal on that city’s coins. On the later date, the design was made for a war in Asia.', src: ['price1991', 'lerider1995'] },
  { q: 'Is the Heracles on the coins Alexander?', conf: 'debated', ids: ['heracles', 'alexander-tetradrachm'],
    a: 'The lion skin identifies Heracles, whom the Macedonian kings claimed as an ancestor. Many see Alexander’s features in some dies, and later viewers may well have read the head as his. No inscription says so.', src: ['price1991', 'stewart1993'] },
];

function citeSources(ids) {
  return ids.map((id) => db.getSource(id)).filter(Boolean)
    .map((s) => `${esc(s.author)}, <cite>${esc(s.title)}</cite>${s.year ? ` (${s.year})` : ''}`).join('; ');
}

/* Each chapter has its own address, so it can be linked and Back works. */
const CHAPTERS = [
  { id: 'life', label: 'Life', title: 'His life', teaser: 'The turning points, from Pella to Babylon.', pic: 'alexander',
    body: () => `<section id="alex-life" class="myth-section">
      ${sectionHead('Life in outline', 'The turning points, each linked to its full entry.', `<a class="btn btn-sm" href="#/collections/alexanders-campaign">Guided tour of the campaign ${icon('arrowRight', { size: 14 })}</a>`)}
      <ol class="alex-life">${LIFE.map(([when, title, id, text]) => `
        <li><span class="num">${esc(when)}</span><div><a href="${entityHref(id)}">${esc(title)}</a><p>${esc(text)}</p></div></li>`).join('')}
      </ol>
    </section>
    <section class="myth-section">
      ${sectionHead('Study him in five chapters', 'Read them in order, or go straight to what you need.')}
      <div class="alex-chapters">${CHAPTERS.slice(1).map((c, i) => `
        <a class="panel" href="${chapterHref(c.id)}">${picHTML(c.pic, 'is-large')}<span class="eyebrow">Chapter ${i + 2}</span><strong>${esc(c.title)}</strong><span>${esc(c.teaser)}</span></a>`).join('')}
      </div>
      ${creditsHTML(CHAPTERS.slice(1).map((c) => c.pic), pictureName)}
    </section>` },
  { id: 'family', label: 'Family', title: 'His family', teaser: 'Who they were, and how nearly all of them were killed.', pic: 'olympias',
    lede: 'Philip II married seven women, so Alexander grew up among rival heirs. Within thirty years of his death, nearly all his closest relatives had been killed.',
    body: () => `<section id="alex-tree" class="myth-section">
      ${sectionHead('The family tree', 'Select anyone to see who they were and what the evidence is. Roles are given in relation to Alexander.')}
      <div class="alex-toolbar">
        <div class="row-wrap" role="group" aria-label="Highlight on the tree">
          ${FILTERS.map(([id, label], i) => `<button type="button" class="btn btn-sm" data-filter="${id}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('')}
        </div>
        <ul class="alex-legend" aria-label="Key">
          <li><i class="is-union"></i>Marriage or partnership</li>
          <li><i class="is-descent"></i>Parent and child</li>
          <li><i class="is-disputed"></i>Disputed or informal</li>
          <li><i class="is-round"></i>Shows the person</li>
          <li><i class="is-square"></i>Coin, object or place</li>
        </ul>
      </div>
      <div class="alex-tree-box">
        <div class="alex-scroll" tabindex="0" role="region" aria-label="Family tree of Alexander the Great">
          <div class="alex-canvas" style="width:${WIDTH}px;height:${HEIGHT}px">
            ${linesSVG()}
            ${FAMILY.map(personNode).join('')}
          </div>
        </div>
        <div class="alex-detail" aria-live="polite"></div>
      </div>
      <p class="alex-note">Philip’s seven wives come from a single passage of Satyrus, quoted by Athenaeus. They are arranged here for clarity, not in order of marriage, which is itself debated. Many birth dates are estimates.</p>
      ${creditsHTML(FAMILY.map((p) => p.id), (id) => byId.get(id).name)}
    </section>
    <section id="alex-deaths" class="myth-section">
      ${sectionHead('What happened to them', 'Royal blood was a claim to the empire, so each of these people was useful or dangerous to someone.')}
      <div class="alex-table-wrap" tabindex="0" role="region" aria-label="Deaths in Alexander's family">
        <table class="alex-table">
          <thead><tr><th scope="col">Date</th><th scope="col">Who</th><th scope="col">What happened</th><th scope="col">Responsible</th><th scope="col">Evidence</th></tr></thead>
          <tbody>${DEATHS.map((d) => `
            <tr>
              <td class="num">${esc(d.when)}</td>
              <th scope="row"><span class="alex-who">${d.ids.map((id) => picHTML(TREE_ID[id])).join('')}<span>${d.ids.map((id) => `<a href="${entityHref(id)}">${esc(db.get(id).name)}</a>`).join(' and ')}${d.extra ? ` ${esc(d.extra)}` : ''}</span></span></th>
              <td>${esc(d.how)}</td>
              <td>${esc(d.by)}</td>
              <td>${confidenceBadge(d.conf)}<small>${esc(d.cite)}</small></td>
            </tr>`).join('')}</tbody>
        </table>
      </div>
    </section>
`, mount: mountTree },
  { id: 'empire', label: 'Empire', title: 'How the empire was divided', teaser: 'Five maps, from his death to the death of his last general.', pic: 'ptolemy-i',
    lede: 'Alexander left no adult heir. His generals governed in the name of two powerless kings, then fought each other for forty years until separate kingdoms emerged.',
    body: partitionSection, mount: mountPartition },
  { id: 'coins', label: 'Coins', title: 'Coins and mints', teaser: 'How the designs changed, and where they were struck.', pic: 'philip-iii',
    lede: 'Alexander gave much of his empire one silver design. After his death, his generals kept it, altered it and finally put their own faces in its place.',
    body: coinsSection, mount: mountCoins },
  { id: 'evidence', label: 'Evidence', title: 'How we know', teaser: 'The ancient writers, and what specialists still argue about.', pic: 'plutarch-src',
    lede: 'No history written in Alexander’s lifetime survives complete. What we know depends on later writers, inscriptions, coins and archaeology.',
    body: () => `<section id="alex-sources" class="myth-section">
      ${sectionHead('The ancient writers', 'Histories by people who knew Alexander are lost. The five main surviving narratives were written centuries later, using them.')}
      <div class="alex-sources">${SOURCES.map(([id, when, gap, text]) => {
        const s = db.getSource(id);
        return `<article class="panel">${picHTML(id, 'is-large')}<p class="eyebrow">${esc(when)}</p><h3>${esc(s.author)}</h3><p class="alex-gap">${esc(gap)}</p><p>${esc(text)}</p></article>`;
      }).join('')}</div>
      ${creditsHTML(SOURCES.map(([id]) => id), (id) => db.getSource(id).author)}
    </section>
    <section id="alex-debates" class="myth-section">
      ${sectionHead('Open questions', 'Where specialists disagree, and why.')}
      <div class="alex-debates">${DEBATES.map((d) => `
        <article class="panel">
          <div class="alex-detail-head"><h3>${esc(d.q)}</h3>${confidenceBadge(d.conf)}</div>
          <p>${esc(d.a)}</p>
          <div class="row-wrap">${d.ids.map((id) => entityPill(db.get(id))).join('')}</div>
          <p class="alex-cite"><strong>Read further:</strong> ${citeSources(d.src)}</p>
        </article>`).join('')}</div>
    </section>
` },
];
const chapterHref = (id) => (id === 'life' ? '#/alexander' : `#/alexander/${id}`);
const pictureName = (key) => byId.get(key)?.name || db.get(key)?.name || db.getSource(key).author;

/* Links from before the page had chapters name only the thing they show. */
const chapterFor = (params, query = {}) => CHAPTERS.find((c) => c.id === params?.chapter)
  || CHAPTERS.find((c) => c.id === ((query.person && 'family') || (query.stage && 'empire') || ((query.mints || query.coin) && 'coins') || 'life'));

export async function renderAlexander(params, query) {
  const chapter = chapterFor(params, query);
  const next = CHAPTERS[CHAPTERS.indexOf(chapter) + 1];
  document.title = `${chapter.id === 'life' ? '' : `${chapter.title} · `}Alexander the Great — Ἑλληνικά`;
  const root = el('div', { class: 'view alexander-view' });

  const intro = chapter.id === 'life' ? `
      <header class="alex-intro">
        <div>
          <p class="eyebrow">356–323 BC</p>
          <h1>Alexander the Great</h1>
          <p class="lede">He conquered the Persian Empire in about a decade and died without an adult heir. Within thirty years nearly everyone in his immediate family had been killed, most of them in the struggle over who would succeed him.</p>
          <div class="row-wrap">
            <a class="btn" href="${entityHref('alexander-the-great')}">Read his biography</a>
            <a class="btn" href="#/map/alexander">${icon('map', { size: 15 })} Follow the campaign</a>
          </div>
        </div>
        <div class="alex-portrait" data-img-id="alexander-the-great">${icon('person', { size: 46 })}</div>
      </header>` : `
      <header class="alex-intro is-compact">
        <p class="eyebrow">Alexander the Great</p>
        <h1>${esc(chapter.title)}</h1>
        <p class="lede">${esc(chapter.lede)}</p>
      </header>`;

  root.innerHTML = `
    <div class="wrap">
      ${intro}
      <nav class="myth-jump alex-tabs" aria-label="Chapters">
        ${CHAPTERS.map((c) => `<a href="${chapterHref(c.id)}"${c === chapter ? ' aria-current="page"' : ''}>${c.label}</a>`).join('')}
      </nav>
      ${chapter.body()}
      ${next && chapter.id !== 'life' ? `<a class="alex-next panel" href="${chapterHref(next.id)}"><span class="eyebrow">Next chapter</span><strong>${esc(next.title)} ${icon('arrowRight', { size: 18 })}</strong><span>${esc(next.teaser)}</span></a>` : ''}
    </div>`;

  root.__mount = () => chapter.mount?.(root, query);
  return root;
}

function mountTree(root, query) {
  const scroller = root.querySelector('.alex-scroll');
  const detail = root.querySelector('.alex-detail');
  const people = [...root.querySelectorAll('.alex-person')];
  const lines = [...root.querySelectorAll('.alex-line')];

  const centre = (id) => { scroller.scrollLeft = cx(byId.get(id)) - scroller.clientWidth / 2; };
  const select = (id) => {
    for (const b of people) b.setAttribute('aria-pressed', String(b.dataset.person === id));
    for (const l of lines) l.classList.toggle('is-active', l.dataset.people.split(' ').includes(id));
    detail.innerHTML = detailHTML(byId.get(id));
    hydrateFiles(detail);
  };
  for (const b of people) b.addEventListener('click', () => {
    // Pinned only once someone is chosen, so it never covers an untouched tree.
    detail.classList.add('is-pinned');
    select(b.dataset.person);
  });

  const filters = [...root.querySelectorAll('[data-filter]')];
  for (const f of filters) {
    f.addEventListener('click', () => {
      const test = FILTERS.find(([id]) => id === f.dataset.filter)[2];
      for (const x of filters) x.setAttribute('aria-pressed', String(x === f));
      for (const b of people) b.classList.toggle('is-dimmed', !test(byId.get(b.dataset.person)));
      root.querySelector('.alex-lines').classList.toggle('is-dimmed', f.dataset.filter !== 'all');
    });
  }

  const asked = byId.has(query?.person) ? query.person : null;
  select(asked || 'alexander');
  centre(asked || 'alexander');
  if (asked) {
    detail.classList.add('is-pinned');
    // The router scrolls to the top in the next frame, so wait for the one after.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const card = root.querySelector(`[data-person="${asked}"]`);
      card?.scrollIntoView({ block: 'center', inline: 'center' });
      card?.focus({ preventScroll: true });
    }));
  }
}
