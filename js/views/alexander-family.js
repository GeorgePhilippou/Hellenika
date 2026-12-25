/* ============================================================
   Hellenika — Alexander's family: tree data

   One record per person on the tree. `entity` points at the full entry
   when there is one, and dates then come from that entry so the two can
   never disagree. People known only from a line or two of ancient text
   have no entry and carry their own `name` and `dates`.

   col / row are grid positions (halves allowed). The seven wives are
   ordered for legibility, not by date of marriage.
   scripts/validate-alexander-family.mjs checks this file.
   ============================================================ */

export const FAMILY = [
  // ---- Philip's parents and brothers ----
  { id: 'amyntas-iii', name: 'Amyntas III', dates: 'reigned c. 393–370 BC', col: 2.5, row: 0,
    role: 'Grandfather', conf: 'established', cite: 'Diodorus 16.2; Justin 7.4',
    note: 'King of Macedon and father of three kings in succession: Alexander II, Perdiccas III and Philip II.' },
  { id: 'eurydice-i', name: 'Eurydice', dates: '4th century BC', col: 3.5, row: 0,
    role: 'Grandmother', conf: 'established', cite: 'Justin 7.4–5',
    note: 'Mother of Philip II. Justin accuses her of plotting against her husband and sons, a hostile story that many modern historians doubt.' },
  { id: 'alexander-ii', name: 'Alexander II', dates: 'reigned c. 370–368 BC', col: 2, row: 1,
    role: 'Uncle', conf: 'established', cite: 'Diodorus 16.2; Justin 7.4–5', killed: true,
    note: 'Philip’s eldest brother. King briefly, then assassinated.' },
  { id: 'perdiccas-iii', name: 'Perdiccas III', dates: 'reigned c. 365–359 BC', col: 3, row: 1,
    role: 'Uncle', conf: 'established', cite: 'Diodorus 16.2; Justin 7.5',
    note: 'Philip’s elder brother, killed fighting the Illyrians. His son Amyntas married Cynane and was put to death by Alexander.' },
  { id: 'philip', entity: 'philip-ii', name: 'Philip II', col: 4, row: 1, killed: true,
    role: 'Father', conf: 'established', cite: 'Plutarch, Alexander 2–3; Athenaeus 13.557b–e',
    note: 'Married seven women, according to his biographer Satyrus. The marriages overlapped and most sealed alliances, so his children had rival mothers and rival claims.' },

  // ---- Philip's wives ----
  { id: 'audata', name: 'Audata', dates: 'from Illyria', col: 0, row: 2,
    role: 'Father’s wife', conf: 'established', cite: 'Satyrus in Athenaeus 13.557b–c',
    note: 'An Illyrian, probably married to settle a peace after Philip’s early campaigns there. Mother of Cynane.' },
  { id: 'philinna', name: 'Philinna', dates: 'from Larissa, Thessaly', col: 1, row: 2,
    role: 'Father’s wife', conf: 'established', cite: 'Satyrus in Athenaeus 13.557c; Plutarch, Alexander 77.7',
    note: 'Mother of Philip III. Later writers call her a dancer or a commoner, which may be propaganda against her son.' },
  { id: 'nicesipolis', name: 'Nicesipolis', dates: 'from Pherae, Thessaly', col: 2, row: 2,
    role: 'Father’s wife', conf: 'established', cite: 'Satyrus in Athenaeus 13.557c',
    note: 'Philip’s second Thessalian partner in Satyrus’ list, and the mother of Thessalonike.' },
  { id: 'phila', name: 'Phila', dates: 'from Elimeia', col: 3, row: 2,
    role: 'Father’s wife', conf: 'established', cite: 'Satyrus in Athenaeus 13.557c',
    note: 'Sister of Derdas and Machatas, from the ruling house of Elimeia. Satyrus records no children.' },
  { id: 'olympias', entity: 'olympias', name: 'Olympias', col: 4, row: 2, killed: true,
    role: 'Mother', conf: 'established', cite: 'Plutarch, Alexander 2–3; Diodorus 19.11, 19.51',
    note: 'A princess of the Molossians in Epirus. She fought for her grandson’s throne after Alexander’s death, killed Philip III and Adea Eurydice, and was killed in turn by Cassander.' },
  { id: 'meda', name: 'Meda', dates: 'from Thrace', col: 5, row: 2,
    role: 'Father’s wife', conf: 'established', cite: 'Satyrus in Athenaeus 13.557d',
    note: 'Daughter of the Thracian king Cothelas. Satyrus records no children.' },
  { id: 'cleopatra-eurydice', entity: 'cleopatra-eurydice', name: 'Cleopatra', col: 6, row: 2, killed: true,
    role: 'Father’s last wife', conf: 'established', cite: 'Plutarch, Alexander 9.6–10; Justin 9.7.12',
    note: 'A Macedonian noblewoman married in 337 BC. The marriage drove Alexander and Olympias from court. Olympias had her and her daughter killed.' },

  // ---- Alexander and his siblings ----
  { id: 'cynane', entity: 'cynane', name: 'Cynane', col: 0, row: 3, killed: true,
    role: 'Half-sister', spouse: 'm. her cousin Amyntas', conf: 'established', cite: 'Athenaeus 13.557c; Polyaenus 8.60',
    note: 'Remembered as a war leader. Killed while bringing her daughter to marry the new king.' },
  { id: 'philip-iii', entity: 'philip-iii', name: 'Philip III Arrhidaeus', col: 1, row: 3, killed: true, heir: true,
    role: 'Half-brother', conf: 'established', cite: 'Diodorus 18.2, 19.11; Plutarch, Alexander 77.7',
    note: 'Proclaimed king by the infantry in 323 BC, although he could not govern for himself.' },
  { id: 'thessalonike', entity: 'thessalonike', name: 'Thessalonike', col: 2, row: 3, killed: true,
    role: 'Half-sister', spouse: 'm. Cassander', conf: 'established', cite: 'Athenaeus 13.557c; Diodorus 19.52.1',
    note: 'Married by Cassander for her royal blood. Thessalonica is named after her.' },
  { id: 'alexander', entity: 'alexander-the-great', name: 'Alexander the Great', col: 3.5, row: 3,
    role: 'King from 336 BC', conf: 'established', cite: 'Plutarch, Alexander 2–3, 76; Arrian, Anabasis 7.25–28',
    note: 'Born at Pella in 356 BC, king at twenty, dead at Babylon at thirty-two. He left no adult son and no agreed heir.' },
  { id: 'cleopatra', entity: 'cleopatra-of-macedon', name: 'Cleopatra', col: 4.5, row: 3, killed: true,
    role: 'Full sister', spouse: 'm. Alexander I of Epirus', conf: 'established', cite: 'Diodorus 16.91, 20.37',
    note: 'His only full sibling. After 323 BC the leading generals competed to marry her.' },
  { id: 'europa', name: 'Europa', dates: '336 BC', col: 5.5, row: 3, killed: true,
    role: 'Half-sister', conf: 'strong', cite: 'Athenaeus 13.557e; Justin 9.7.12',
    note: 'Born shortly before Philip’s murder and killed as an infant with her mother.' },
  { id: 'caranus', name: 'Caranus', dates: 'existence doubted', col: 6.5, row: 3, disputed: true,
    role: 'Half-brother?', conf: 'speculative', cite: 'Justin 11.2.3',
    note: 'Justin alone names him, as a stepmother’s son whom Alexander killed. He may have been Cleopatra’s child, another wife’s, or a mistake.' },

  // ---- Alexander's wives and companion; his niece ----
  { id: 'adea', entity: 'adea-eurydice', name: 'Adea Eurydice', col: 0.5, row: 4, killed: true,
    role: 'Niece and sister-in-law', conf: 'strong', cite: 'Arrian, Events after Alexander 1.22–23; Diodorus 19.11',
    note: 'Cynane’s daughter, who married her half-uncle Philip III and tried to rule for him. Olympias forced her to take her own life.' },
  { id: 'barsine', entity: 'barsine', name: 'Barsine', col: 2, row: 4, killed: true, disputed: true,
    role: 'Companion', conf: 'strong', cite: 'Plutarch, Alexander 21.7–9; Justin 11.10.2–3',
    note: 'Daughter of the Persian noble Artabazus. No ancient source records a marriage. She is a different woman from Darius’ daughter, whom Arrian also calls Barsine.' },
  { id: 'roxana', entity: 'roxana', name: 'Roxana', col: 3, row: 4, killed: true,
    role: 'Wife, 327 BC', conf: 'established', cite: 'Arrian, Anabasis 4.19.5, 7.4.4; Diodorus 19.105',
    note: 'Daughter of the Bactrian noble Oxyartes. She was pregnant when Alexander died.' },
  { id: 'stateira', entity: 'stateira', name: 'Stateira', col: 4, row: 4, killed: true,
    role: 'Wife, 324 BC', conf: 'established', cite: 'Diodorus 17.107.6; Plutarch, Alexander 70.3, 77.6',
    note: 'Elder daughter of Darius III, married at Susa. Plutarch says Roxana had her murdered.' },
  { id: 'parysatis', name: 'Parysatis', dates: 'married 324 BC', col: 5, row: 4,
    role: 'Wife, 324 BC', conf: 'probable', cite: 'Aristobulus in Arrian, Anabasis 7.4.4',
    note: 'Youngest daughter of Artaxerxes III. Only Aristobulus, quoted by Arrian, records the marriage, and her fate is unknown.' },

  // ---- The next generation ----
  { id: 'heracles', entity: 'heracles-of-macedon', name: 'Heracles', col: 2, row: 5, killed: true, heir: true, disputed: true,
    role: 'Son? (disputed)', conf: 'debated', cite: 'Diodorus 20.20, 20.28; Justin 13.2.7; Tarn 1921',
    note: 'Put forward as Alexander’s son in 309 BC and killed the same year. Ancient writers accept the claim, but some modern historians do not.' },
  { id: 'alexander-iv', entity: 'alexander-iv', name: 'Alexander IV', col: 3, row: 5, killed: true, heir: true,
    role: 'Son', conf: 'established', cite: 'Diodorus 19.52.4, 19.105; Justin 13.2.5',
    note: 'Born after his father’s death and king from birth. Murdered at about thirteen on Cassander’s orders.' },
];

/** Partners: [a, [partners], disputed partners]. */
export const UNIONS = [
  { of: 'amyntas-iii', with: ['eurydice-i'] },
  { of: 'philip', with: ['audata', 'philinna', 'nicesipolis', 'phila', 'olympias', 'meda', 'cleopatra-eurydice'] },
  { of: 'alexander', with: ['barsine', 'roxana', 'stateira', 'parysatis'] },
  { of: 'philip-iii', with: ['adea'] },
];

/** Children are drawn from their mother, or from the couple in row 0. */
export const DESCENT = [
  { mother: 'eurydice-i', father: 'amyntas-iii', children: ['alexander-ii', 'perdiccas-iii', 'philip'] },
  { mother: 'audata', father: 'philip', children: ['cynane'] },
  { mother: 'philinna', father: 'philip', children: ['philip-iii'] },
  { mother: 'nicesipolis', father: 'philip', children: ['thessalonike'] },
  { mother: 'olympias', father: 'philip', children: ['alexander', 'cleopatra'] },
  { mother: 'cleopatra-eurydice', father: 'philip', children: ['europa', 'caranus'] },
  { mother: 'cynane', father: null, children: ['adea'] },
  { mother: 'barsine', father: 'alexander', children: ['heracles'] },
  { mother: 'roxana', father: 'alexander', children: ['alexander-iv'] },
];

/** The destruction of the family, in order. `ids` are entities. */
export const DEATHS = [
  { when: '336 BC', ids: ['philip-ii'], how: 'Stabbed by his bodyguard Pausanias at his daughter’s wedding', by: 'Pausanias; others suspected', conf: 'established', cite: 'Diodorus 16.94' },
  { when: '336–335 BC', ids: ['cleopatra-eurydice'], extra: 'and her daughter Europa', how: 'Killed while Alexander was away', by: 'Olympias', conf: 'strong', cite: 'Justin 9.7.12; Pausanias 8.7.7' },
  { when: '323 BC', ids: ['alexander-the-great'], how: 'Fever at Babylon, aged thirty-two', by: 'Probably illness; poison was alleged', conf: 'strong', cite: 'Plutarch, Alexander 75–77; Arrian, Anabasis 7.25–27' },
  { when: '323 BC', ids: ['stateira'], extra: 'and her sister', how: 'Lured by a forged letter and murdered', by: 'Roxana, with Perdiccas', conf: 'probable', cite: 'Plutarch, Alexander 77.6' },
  { when: 'c. 322 BC', ids: ['cynane'], how: 'Killed confronting the army in Asia', by: 'Alcetas, brother of Perdiccas', conf: 'strong', cite: 'Arrian, Events after Alexander 1.22–23; Diodorus 19.52.5' },
  { when: '317 BC', ids: ['philip-iii', 'adea-eurydice'], how: 'He was stabbed; she was made to hang herself', by: 'Olympias', conf: 'strong', cite: 'Diodorus 19.11' },
  { when: '316 BC', ids: ['olympias'], how: 'Condemned by an assembly and killed after the siege of Pydna', by: 'Cassander', conf: 'strong', cite: 'Diodorus 19.51' },
  { when: 'c. 310 BC', ids: ['alexander-iv', 'roxana'], how: 'Murdered in custody at Amphipolis and secretly buried', by: 'Cassander', conf: 'strong', cite: 'Diodorus 19.105.2' },
  { when: '309 BC', ids: ['heracles-of-macedon', 'barsine'], how: 'Killed in a political bargain; only Justin includes his mother', by: 'Polyperchon, for Cassander', conf: 'strong', cite: 'Diodorus 20.28; Justin 15.2.3' },
  { when: '308 BC', ids: ['cleopatra-of-macedon'], how: 'Murdered at Sardis as she tried to reach Ptolemy', by: 'Antigonus', conf: 'strong', cite: 'Diodorus 20.37' },
  { when: 'c. 295 BC', ids: ['thessalonike'], how: 'Killed in a quarrel over the succession', by: 'Her son Antipater', conf: 'strong', cite: 'Plutarch, Demetrius 36; Justin 16.1' },
];

/** Entity id -> tree node id, for links from entries back to the tree. */
export const TREE_ID = Object.fromEntries(FAMILY.filter((p) => p.entity).map((p) => [p.entity, p.id]));
