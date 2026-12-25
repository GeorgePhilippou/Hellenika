/* ============================================================
   Hellenika — Alexander: a picture for every person on the page

   Most of these people have no surviving portrait, so `kind` says what
   each picture really is, and the caption repeats it. Only the first two
   kinds show the person; they are drawn round, the rest square.

   Keys are tree ids for the family, entry ids for the generals and
   source ids for the ancient writers. Files load from Wikimedia Commons.
   `pos` is the CSS object-position used when a picture is cropped.
   ============================================================ */

import { esc } from '../util.js';

export const KINDS = {
  ancient: { label: 'Ancient image', shows: true },
  later: { label: 'Later artwork, imagined', shows: true },
  coin: { label: 'Coin, not a portrait', shows: false },
  link: { label: 'Connected object or place, not a portrait', shows: false },
};

const PD = 'Public domain';
const CNG = { by: 'Classical Numismatic Group', licence: 'CC BY-SA 2.5' };
const WOODCUT = { file: 'Woodcut illustration of Olympias, wife of Philip II of Macedon, and the deaths of Pausanias and of Cleopatra and her daughter - Penn Provenance Project.jpg', by: 'Penn Provenance Project', licence: 'CC BY 2.0', kind: 'later' };
const JUSTIN = { file: 'Iustinus - ita, negli anni dil signore MCCCCLXXVII ali giorni X semptembris - 913806 Scan00008.jpg', by: 'Venice edition, 1477', licence: PD, kind: 'link' };
const LEFT = '0% 50%';

export const PICTURES = {
  // ---- Family ----
  'amyntas-iii': { file: 'Coin of Amyntas III-161113.jpg', by: 'Matia.gr', licence: PD, kind: 'coin', pos: LEFT, cap: 'Silver coin with his name. The head is Heracles, claimed as the family’s ancestor.' },
  'eurydice-i': { file: 'Royal Tomb at Vergina.jpg', by: 'MegAlexandrou', licence: 'CC BY-SA 4.0', kind: 'link', cap: 'Entrance to the royal tombs at Vergina, ancient Aegae, where dedications in her name have been found.' },
  'alexander-ii': { file: 'Alexander II of Macedon bronze coin.jpg', ...CNG, kind: 'coin', pos: LEFT, cap: 'Bronze coin with his name. Whether the young head is meant to be him is unknown.' },
  'perdiccas-iii': { file: 'Coin of Perdikkas III. 365-359 BCE.jpg', by: 'Classical Numismatic Group', licence: PD, kind: 'coin', pos: LEFT, cap: 'Bronze coin with his name. The head is Heracles.' },
  philip: { file: 'Phillip II, king of Macedonia, Roman copy of Greek original, Ny Carlsberg Glyptotek, Copenhagen (36420294055).jpg', by: 'Richard Mortel', licence: 'CC BY 2.0', kind: 'ancient', pos: '50% 20%', cap: 'Roman copy of a Greek portrait identified as Philip II. Copenhagen.' },
  audata: { file: 'Bronze helmet of Illyrian type MET DP21093.jpg', by: 'Metropolitan Museum of Art', licence: 'CC0', kind: 'link', cap: 'Bronze helmet of the type called Illyrian, after her homeland. No image of her is known.' },
  philinna: { file: 'Greece, Thessaly, 4th century BC - Drachma- Horse (reverse) - 1916.988.b - Cleveland Museum of Art.jpg', by: 'Cleveland Museum of Art', licence: 'CC0', kind: 'link', cap: 'Coin of Larissa, her home city, 4th century BC. No image of her is known.' },
  nicesipolis: { file: 'Pherai - 480-450 BC - silver drachma - Thessalos restraining bull - horse and fountain - Berlin MK AM.jpg', by: 'ArchaiOptix', licence: 'CC BY-SA 4.0', kind: 'link', cap: 'Coin of Pherae, her home city, 5th century BC. No image of her is known.' },
  phila: { file: 'Metalware and jewellery in the Archaeological Museum of Kozani 17.jpg', by: 'Deiadameian', licence: 'CC BY-SA 4.0', kind: 'link', pos: '50% 60%', cap: 'Helmet in the museum at Kozani, in the part of Upper Macedonia she came from. No image of her is known.' },
  olympias: { file: 'Roman - Medallion with Olympias - Walters 592 - Obverse.jpg', by: 'Walters Art Museum', licence: PD, kind: 'ancient', cap: 'Roman gold medallion, made some five centuries after her death. It is not a likeness from life.' },
  meda: { file: "Queen Medea's Gold Wreath from the antechamber of tomb of Philip II of Macedon Aigai Vergina 336 BCE.jpg", by: 'Mary Harrsch', licence: 'CC BY-SA 4.0', kind: 'link', cap: 'Gold myrtle wreath buried with a woman in Tomb II at Vergina. Some think she was Meda. This is disputed.' },
  'cleopatra-eurydice': { ...WOODCUT, pos: '88% 50%', cap: 'Hand-coloured woodcut from an early printed book. It shows her death, with Olympias on the left.' },
  cynane: { file: 'GR-vergina-tumulus.jpg', by: 'Bgabel', licence: 'CC BY-SA 3.0', kind: 'link', cap: 'The great burial mound at Vergina, ancient Aegae. Diodorus says Cassander had her buried at Aegae.' },
  'philip-iii': { file: 'Gold coin of Philip III Arrhidaios struck at the Babylon mint under Archon, Dokimos, or Seleukos I.jpg', by: 'Classical Numismatic Group, via LouisAragon', licence: 'CC BY-SA 2.5', kind: 'coin', pos: LEFT, cap: 'Gold stater struck at Babylon with his name. The head is Athena.' },
  thessalonike: { file: 'Thessaloniki-ancient inscription.png', by: 'Philly boy92', licence: PD, kind: 'link', cap: 'Base of a lost statue of her, 2nd century BC. It reads “Queen Thessalonike, daughter of Philip”.' },
  alexander: { file: 'Alexander Mosaic detail of Alexander the Great (3x4 cropped).jpg', by: 'House of the Faun, Pompeii', licence: PD, kind: 'ancient', pos: '50% 20%', cap: 'The Alexander Mosaic from Pompeii, probably after a Greek painting made close to his lifetime.' },
  cleopatra: { file: 'Pausanius assassinates Philip during the procession into the theatre by Andre Castaigne (1898-1899).jpg', by: 'André Castaigne', licence: PD, kind: 'link', pos: '50% 40%', cap: 'Philip’s murder during her wedding celebrations, drawn in 1898–99. She is not shown, and no image of her is known.' },
  europa: { ...WOODCUT, pos: '66% 80%', cap: 'Hand-coloured woodcut from an early printed book, showing the deaths of mother and child.' },
  caranus: { ...JUSTIN, cap: 'A page of Justin’s history, printed at Venice in 1477. Justin is the only writer to name Caranus.' },
  adea: { file: 'Golden gorytos from Vergina.jpg', by: 'Digitalphilologist', licence: 'CC BY-SA 4.0', kind: 'link', cap: 'Gold cover of a bow case, buried with the woman in Tomb II at Vergina. Some think she was Adea. This is disputed.' },
  barsine: { file: 'Funerary stele-Dascyleum-Istanbul Archaeological Museums.jpg', by: 'Yair Haklai', licence: 'CC BY-SA 4.0', kind: 'link', pos: '50% 30%', cap: 'Gravestone from Dascylium, seat of her father’s province, 5th century BC. No image of her is known.' },
  roxana: { file: 'Roxana with Alexander IV Aegus the son of Alexander the Great.jpg', by: 'Alessandro Varotari', licence: PD, kind: 'later', pos: '17% 20%', cap: 'Roxana with Alexander and their son, painted in 17th-century Italy. Alexander died before the child was born.' },
  stateira: { file: 'Fresco Alexander and Stateira.jpg', by: 'Wall painting, Pompeii', licence: PD, kind: 'ancient', pos: '72% 40%', cap: 'Pompeian wall painting often read as her wedding to Alexander. Others see Roxana, or Mars and Venus.' },
  parysatis: { file: 'Artaxerxes III on his tomb relief.jpg', by: 'Bernard Gagnon', licence: 'CC BY-SA 4.0', kind: 'link', pos: '50% 12%', cap: 'Her father, Artaxerxes III, on his tomb at Persepolis. No image of her is known.' },
  heracles: { file: 'Pergamon Acropolis.jpg', by: 'Ingo Mehling', licence: 'CC BY-SA 3.0', kind: 'link', cap: 'The hill of Pergamon, where Diodorus says he was brought up. No image of him is known.' },
  'alexander-iv': { file: 'Relief mural - Alexandre IV Aegos (Louvre E 10970).jpg', by: 'JackyM59', licence: 'CC BY-SA 4.0', kind: 'ancient', pos: '30% 40%', cap: 'Egyptian relief showing him as a grown pharaoh, though he was a child who never ruled. Louvre.' },

  // ---- Generals ----
  craterus: { file: 'Lion hunt mosaic from Pella.jpg', by: 'Pella Museum', licence: PD, kind: 'ancient', pos: '97% 50%', cap: 'Mosaic from Pella. The hunter on the right is often identified as Craterus.' },
  perdiccas: { file: 'Philip III Arrhidaios Babylon mint struck under Perdikkas circa 323 320 BC.jpg', by: 'Classical Numismatic Group', licence: 'CC BY-SA 3.0', kind: 'coin', pos: LEFT, cap: 'Silver coin struck at Babylon while he was regent. The head is Heracles.' },
  antipater: { file: "KINGS of MACEDON. Alexander III 'the Great'. 336-323 BC.jpg", by: 'Classical Numismatic Group', licence: 'CC BY-SA 3.0', kind: 'coin', pos: LEFT, cap: 'Silver coin struck in Macedonia under his government. The head is Heracles.' },
  'eumenes-of-cardia': { file: 'Eumenes of Cardia.jpg', by: 'Michael Burghers', licence: PD, kind: 'later', pos: '50% 6%', cap: 'Late 17th-century engraving made for an edition of Plutarch.' },
  'antigonus-i': { file: 'Antigone le Borgne (pièce).jpg', by: 'Unknown photographer', licence: 'Copyrighted free use', kind: 'coin', pos: LEFT, cap: 'Silver coin with Alexander’s design, catalogued as an issue of Antigonus.' },
  cassander: { file: 'Kassander316BC.jpg', by: 'Megistias', licence: 'CC BY-SA 3.0', kind: 'coin', pos: LEFT, cap: 'Bronze coin reading “of King Cassander”. The head is Heracles.' },
  'demetrius-i': { file: 'Demetrios Poliorketes MAN Napoli Inv6149.jpg', by: 'Marie-Lan Nguyen', licence: PD, kind: 'ancient', pos: '50% 15%', cap: 'Roman copy of a Greek portrait with small horns, identified as Demetrius. Naples.' },
  'ptolemy-i': { file: 'Ptolemy I Soter Louvre Ma849 A.jpg', by: 'Marie-Lan Nguyen', licence: PD, kind: 'ancient', pos: '50% 12%', cap: 'Marble portrait of Ptolemy I. Louvre.' },
  lysimachus: { file: 'Lisymachus, marble - Ephesus Museum.JPG', by: 'José Luiz', licence: 'CC BY-SA 3.0', kind: 'ancient', pos: '50% 25%', cap: 'Marble head from Ephesus, identified as Lysimachus.' },
  'seleucus-i': { file: 'Seleukos I Nikator Bronze Roman 100BCE-100CE Museo Archeologico Nazionale Naples AN 5590 1.jpg', by: 'Allan Gluck', licence: 'CC BY 4.0', kind: 'ancient', pos: '50% 18%', cap: 'Roman bronze copy of his portrait. Naples.' },

  // ---- Ancient writers ----
  'diodorus-src': { file: 'Diodoro siculo - storico di Agira.jpg', by: 'Unknown artist', licence: PD, kind: 'later', cap: 'A modern painting. No ancient portrait of Diodorus is known.' },
  'curtius-src': { file: 'Alexander de Grote te paard Titelpagina voor Quintus Curtius Rufus, Historia Alexandri Magni, 1664, RP-P-1996-227.jpg', by: 'Rijksmuseum', licence: 'CC0', kind: 'link', pos: '50% 25%', cap: 'Title page of a 1664 edition of his history, with Alexander on horseback.' },
  'plutarch-src': { file: 'Portrait of a philosopher, maybe Plutarch, 2nd century BC, AM Delphi, 0135.jpg', by: 'Zde', licence: 'CC BY-SA 4.0', kind: 'ancient', pos: '50% 15%', cap: 'Portrait of a philosopher from Delphi, possibly Plutarch.' },
  'arrian-src': { file: 'Arrian7.jpg', by: 'philosopedia.org', licence: 'CC BY 2.5', kind: 'later', pos: '50% 30%', cap: 'A modern graphic of an ancient head. No portrait of Arrian is securely identified.' },
  'justin-src': { ...JUSTIN, cap: 'A page of his work in Italian, printed at Venice in 1477.' },
};

export const commonsPage = (file) => `https://commons.wikimedia.org/wiki/${encodeURIComponent(`File:${file}`.replace(/ /g, '_'))}`;

export const creditHTML = (p) => `<a href="${esc(commonsPage(p.file))}" target="_blank" rel="noopener noreferrer">${esc(p.by)}</a>, ${esc(p.licence)}`;

/** A small decorative thumbnail; the name always stands beside it. */
export function picHTML(key, cls = '') {
  const p = PICTURES[key];
  return `<span class="alex-pic ${KINDS[p.kind].shows ? 'is-round' : ''} ${cls}" data-img-file="${esc(p.file)}" data-img-thumb style="--pos:${p.pos || '50% 50%'}" title="${esc(`${KINDS[p.kind].label}. ${p.cap}`)}"></span>`;
}

/** The larger picture with its caption and credit. */
export function figureHTML(key) {
  const p = PICTURES[key];
  return `
    <figure class="alex-figure inline-figure" data-img-file="${esc(p.file)}" data-img-alt="${esc(p.cap)}">
      <figcaption><strong>${KINDS[p.kind].label}.</strong> ${esc(p.cap)} <small>Photo: ${creditHTML(p)}</small></figcaption>
    </figure>`;
}

/** Every thumbnail on a page needs its credit somewhere on that page. */
export function creditsHTML(keys, nameOf) {
  return `
    <details class="part-details alex-credits">
      <summary>About the pictures</summary>
      <p>Few of these people have a surviving portrait. A round picture shows the person, though it may be a later guess. A square one shows a coin, object or place connected with them.</p>
      <ul>${keys.map((k) => {
        const p = PICTURES[k];
        return `<li><strong>${esc(nameOf(k))}.</strong> ${KINDS[p.kind].label}. ${esc(p.cap)} ${creditHTML(p)}.</li>`;
      }).join('')}</ul>
    </details>`;
}
