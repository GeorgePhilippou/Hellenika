# Handoff: filling the missing basics

A coverage check (Oct 2026) compared a standard list of ~400 ancient Greek
names against every entry's id, name and altNames. About 200 have no entry
of their own. This brief is everything needed to add them.

## Workflow (per batch of 5–7 entries)

1. **Check ids** you want to link to exist — ids are not always the obvious
   ones (see *Id gotchas*). `ls content/*/ | grep -i <word>`
2. **Write a spec** (JSON array, format below) in a scratch file outside the repo.
3. `node scripts/authoring/create-entries.mjs spec.json` — validates minimums,
   sources and relation targets, then writes `content/<dir>/<id>.md` and an
   image override. Relation targets must already exist **or be in the same
   batch**; if a target belongs to a later batch, drop that relation (the
   later entry can link back — inverse links are derived automatically).
4. `npm run content:build && npm test` — must end with
   `Project validation passed`.
5. Commit the batch (end the message with the Co-Authored-By line).
   Push after each group below.

Keep batches to 5–7 entries per tool call: longer outputs get cut off.

## Spec format

```json
[{"dir":"people","id":"hero-of-alexandria","image":"Hero of Alexandria",
  "fm":{"name":"Hero of Alexandria","altNames":["Ἥρων"],"type":"person",
    "subtype":"engineer","tint":"imperial","start":10,"end":70,"approx":true,
    "region":"Alexandria",
    "claims":[{"text":"…","evidence":"literary","confidence":"strong"}, …3+],
    "relations":[{"id":"alexandria","rel":"worked in"}, …2+],
    "sources":["lloyd1983","fraser1972"],
    "milestones":[{"year":1575,"kind":"printed","text":"At least six words of text."}]},
  "sections":{"summary":"12+ words…","significance":"…","body":"90+ words…"}}]
```

- **dir / type**: `people` → `person`; `places` → `site` or `city`;
  `events` → `event`, `battle` (add `combatants`, `outcome`), `war`;
  `artefacts` → `artefact` (add `material`, `museum`, `coords`);
  `texts` → `text` (add `author`, `language`, `survival`);
  `culture` → `theme`; `myth` → `myth` or `deity`.
- **Myth/deity entries** use sections `myth`, `earliestSource`, `religious`,
  `laterInterpretation` (optionally `historicalBackground`, `archaeology`)
  instead of `body`; their combined length must be 90+ words. Deities take a
  `domain` field. Copy `content/myth/ares.md` as the model.
- **Dates**: negative = BC. Use `approx: true` for circa dates, `floruit: true`
  when only active years are known, `date: "22 June 217 BC"` for exact days.
- **Post-1453 entries** (modern scholars, rediscoveries) take `modern: true`.
- **evidence**: archaeological, literary, epigraphic, numismatic, linguistic,
  tradition, consensus, debate. **confidence**: established, strong, probable,
  debated, speculative, legendary. Hedge anything uncertain — check doubtful
  facts with a web search rather than guessing.
- **milestone kinds**: written-down, edited, papyrus, manuscript, printed,
  translated, found, excavated, recovered, identified, deciphered, published,
  study, described, acquired, moved, restored, damaged. Text ≥ 6 words.
  Use them for artefacts and sites: when found, where, by whom.
- **tints** (period colours): neolithic, earlybronze, minoan, mycenaean,
  collapse, darkage, archaic, classical, macedon, alexander, hellenistic,
  ptolemaic, roman, imperial (Roman Greece, 30 BC–AD 330), byzantine.
- **image**: the Wikipedia article title whose lead image to show.
- **sources** must exist in `content/sources/`. Add new ones with
  `scripts/authoring/add-source.sh id "Author" year "Title"` (real books only).

## Style

Each page is a compact, accurate overview: who/what, **when** (clear period),
and for artefacts and sites **where and when it was found**. Summary one
sentence; significance one sentence on why it matters; body three short
paragraphs. Plain, impersonal voice. Link generously (relations) to
existing people, places and periods — e.g. period ids `classical-greece`,
`hellenistic-period`, `roman-greece`, `byzantine-empire`.

## Id gotchas

Battles are `battle-<name>` (`battle-leuctra`, `battle-chaeronea`);
`diodorus-siculus`; `demetrius-i` (Poliorcetes); `pausanias-geographer` /
`pausanias-regent`; `archelaus` is the philosopher, not the king;
`statue-of-zeus-olympia`; `acropolis-of-athens`, `agora-of-athens`;
`temple-of-olympian-zeus-athens`; `memphis-egypt`; `greek-leagues` (no
separate Achaean League entry). Islands like Chios, Kos, Naxos exist only as
map shapes (`content/geo/islands--*`), not entries — they still need entries.

## Re-run the check

`node scripts/authoring/check-coverage.mjs scripts/authoring/checklist.txt`
lists what is still missing (some hits are false positives — e.g. "Electra"
the play vs. the heroine; judge each).

## The gap list

All five groups of the original list (vital, myth, texts, artefacts, lesser
figures) were finished on 1 January 2027. The last session added 102 entries:
27 texts, 17 artefacts and 58 people.

The coverage check still names a few things. Most are false positives that
exist under another id (`vaphio-cups`, `dipylon-amphora`, `terme-boxer`,
`vergina-larnax`, `akrotiri-frescoes`, `draco-laws`) or are mentioned inside
another entry. Real gaps, if the site is ever extended:

- Places: Gela, Emporion, Brauron, Rhamnous, Lindos, Lemnos, Phylakopi, Aetolia, Phocis, Locris, the Hellespont
- Artefacts: Varvakeion Athena, Farnese Bull, Hirschfeld Krater, Strangford Shield, Aegina treasure, the kylix, lekythos, lyre, aulos and hoplite shield
- Events: the Lelantine War, the siege of Syracuse (213-212 BC)
- People: Thrasybulus of Miletus, Diomedes
- Texts: Batrachomyomachia, On the Sphere and Cylinder

## When done

Re-run the coverage check and update this file. New relation wordings need a
reverse form in `js/relation-inverses.js`, or `npm test` fails.
