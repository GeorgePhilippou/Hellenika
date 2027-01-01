import { el, esc } from '../util.js';
import { loadJSON } from '../../data/_load-json.js';
import { LAND } from './alexander-coast.js';
import { study } from './persian-study.js';

let entries;
export async function renderPersianWars(params, query) {
  entries ??= await loadJSON(import.meta.url, '../../data/persian-wars.json');
  const root = el('div', { class: 'view pw' });
  study(root, entries, LAND, params.chapter, query, {esc});
  return root;
}
