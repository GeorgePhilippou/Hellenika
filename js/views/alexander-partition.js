/* ============================================================
   Hellenika — How Alexander's empire was divided: map data

   Seas, islands and regions are drawn by hand in [lon, lat] for a
   small-scale schematic map. The regions are the satrapies as listed by
   Diodorus 18.3 and 18.39; their edges are approximate, because no
   ancient source gives boundaries. Seas are painted over the regions, so
   a region's ring may run out to sea.

   STAGES says who held each region at each settlement. Every region must
   appear in every stage; scripts/validate-alexander-partition.mjs checks.
   ============================================================ */

/** Map window: [west, south, east, north]. */
export const VIEWS = {
  empire: { label: 'Whole empire', box: [18.8, 22.2, 76.4, 45.6] },
  west: { label: 'Aegean and Near East', box: [19.4, 29.6, 43.4, 43.6] },
};

export const SEAS = [
  // Mediterranean from the Adriatic to Libya
  [[17, 42.6], [18.8, 42.3], [19.4, 41.9], [19.5, 41.5], [19.4, 41], [19.35, 40.4], [19.95, 39.8], [20.3, 39.35], [20.75, 38.95], [20.75, 38.7], [21.1, 38.35], [21.5, 38.3], [21.8, 38.36], [22.4, 38.42], [22.75, 38.3], [23.15, 38.15], [23, 37.96], [22.7, 38.02], [22.2, 38.2], [21.75, 38.3], [21.35, 38.2], [21.15, 37.9], [21.35, 37.65], [21.6, 37.4], [21.6, 37.1], [21.7, 36.8], [21.95, 36.75], [22, 37], [22.15, 37], [22.38, 36.45], [22.5, 36.55], [22.6, 36.8], [22.8, 36.75], [23.15, 36.45], [23.05, 36.8], [22.9, 37.2], [22.75, 37.5], [23.1, 37.35], [23.5, 37.45], [23.15, 37.65], [23.05, 37.9], [23.3, 38], [23.6, 37.95], [24.05, 37.65], [24.05, 38.1], [23.65, 38.35], [23.1, 38.65], [22.65, 38.85], [23, 38.95], [23.05, 39.1], [22.9, 39.3], [23.15, 39.3], [23.35, 39.2], [22.9, 39.6], [22.65, 39.95], [22.6, 40.4], [22.9, 40.6], [22.85, 40.35], [23.35, 40.2], [23.4, 39.95], [23.7, 39.95], [23.45, 40.2], [23.75, 40.2], [24, 39.95], [23.8, 40.3], [24.35, 40.15], [23.8, 40.45], [23.85, 40.75], [24.4, 40.9], [25.1, 40.98], [25.9, 40.85], [26.1, 40.65], [26.8, 40.62], [26.2, 40.3], [26.15, 40.05], [26.3, 39.96], [26.15, 39.5], [26.9, 39.55], [26.7, 39.25], [26.9, 38.95], [26.8, 38.75], [27.1, 38.45], [26.4, 38.65], [26.35, 38.25], [27, 38.05], [27.25, 37.9], [27.05, 37.65], [27.3, 37.4], [27.25, 37.1], [28.2, 37.02], [27.4, 36.7], [28.1, 36.6], [28.3, 36.8], [28.7, 36.75], [29.1, 36.4], [29.7, 36.15], [30.4, 36.25], [30.6, 36.85], [31.3, 36.8], [32, 36.5], [32.8, 36.05], [33.7, 36.15], [34, 36.35], [34.6, 36.75], [35.5, 36.58], [35.9, 36.9], [36.2, 36.65], [35.8, 36.3], [35.95, 35.95], [35.75, 35.5], [35.95, 34.9], [35.9, 34.5], [35.6, 34.1], [35.2, 33.2], [34.95, 32.8], [34.75, 32.05], [34.25, 31.35], [33.1, 31.1], [32.3, 31.25], [31.9, 31.5], [31, 31.58], [30.3, 31.45], [29.9, 31.15], [29, 30.85], [28, 31.05], [27.3, 31.35], [26, 31.55], [25.2, 31.6], [25, 31.95], [23.2, 32.2], [23.1, 32.6], [22, 32.92], [21.3, 32.8], [20.6, 32.55], [20.05, 32.1], [20, 31], [19.5, 30.5], [18.5, 30.3], [17, 30.3]],
  // Black Sea and Sea of Azov
  [[27.9, 42.6], [28.1, 41.7], [29.1, 41.2], [30.3, 41.2], [31.4, 41.3], [32.3, 41.7], [33.4, 42.0], [34.9, 42.0], [35.5, 41.7], [36.3, 41.4], [37.3, 41.1], [38.4, 41.0], [39.7, 41.0], [40.9, 41.3], [41.6, 41.7], [41.4, 42.6], [40.3, 43.2], [39.0, 43.9], [37.6, 44.7], [36.7, 45.2], [35.4, 45.1], [34.2, 44.5], [33.5, 44.6], [32.7, 45.3], [33.2, 46.0], [31.8, 46.6], [30.6, 46.4], [29.7, 45.2], [28.7, 44.2], [28.5, 43.4]],
  [[36.7, 45.4], [38.0, 46.2], [38.8, 47.0], [36.6, 46.7], [35.1, 46.2], [35.0, 45.6]],
  // Propontis, with both straits
  [[26.1, 40.0], [26.5, 40.3], [26.9, 40.5], [27.4, 40.7], [28.0, 41.0], [28.9, 41.05], [29.1, 41.25], [29.2, 41.2], [29.1, 41.0], [29.8, 40.75], [29.0, 40.5], [28.8, 40.35], [27.9, 40.4], [27.3, 40.35], [26.8, 40.35], [26.3, 39.95]],
  // Caspian Sea
  [[47.6, 45.6], [49.2, 46.5], [51.6, 46.8], [53.0, 46.4], [52.9, 45.3], [51.2, 45.0], [50.3, 44.4], [51.3, 43.2], [52.6, 42.5], [52.8, 41.4], [53.4, 40.2], [53.4, 39.2], [53.9, 38.2], [53.9, 37.0], [52.4, 36.7], [51.0, 36.8], [49.9, 37.4], [49.0, 37.7], [48.9, 38.6], [49.3, 39.4], [50.2, 40.3], [49.2, 41.0], [48.2, 42.1], [47.6, 43.2], [46.9, 44.5]],
  // Red Sea, Suez and Aqaba
  [[32.5, 29.9], [33.0, 28.9], [33.7, 28.0], [34.2, 27.8], [34.6, 28.6], [34.95, 29.5], [34.8, 28.4], [35.4, 27.8], [36.4, 26.3], [37.3, 24.6], [38.6, 23.2], [39.2, 21.2], [37.2, 21.2], [36.6, 22.2], [35.5, 23.9], [34.7, 25.2], [33.9, 26.8], [33.4, 27.9], [32.7, 28.8], [32.3, 29.7]],
  // Persian Gulf, Gulf of Oman and Arabian Sea
  [[48.0, 29.9], [49.0, 30.3], [50.1, 30.0], [50.8, 28.9], [51.6, 27.8], [52.7, 27.4], [54.6, 26.6], [55.8, 26.9], [56.9, 27.1], [57.1, 26.0], [57.8, 25.6], [59.4, 25.4], [61.6, 25.1], [64.2, 25.3], [66.4, 25.4], [66.7, 24.8], [67.3, 24.1], [68.4, 23.5], [69.4, 22.6], [69.1, 21.0], [59.2, 21.0], [59.8, 22.5], [58.6, 23.6], [57.0, 24.0], [56.4, 24.9], [56.4, 26.2], [55.9, 25.7], [54.4, 24.4], [52.6, 24.2], [51.6, 24.5], [51.6, 25.8], [51.0, 26.0], [50.7, 25.0], [50.1, 26.2], [49.0, 27.5], [48.4, 28.6], [47.8, 29.4]],
];

/** Larger islands, painted as land without a holder. Cyprus is a region. */
export const ISLANDS = [
  [[22.85, 38.88], [23.3, 39.03], [24.1, 38.65], [24.2, 38.2], [24.55, 37.98], [24.35, 38.02], [23.95, 38.38], [23.6, 38.48], [23.25, 38.7]], // Euboea
  [[23.5, 35.25], [23.6, 35.55], [24.1, 35.55], [24.8, 35.4], [25.5, 35.35], [26.3, 35.25], [26.1, 35], [24.8, 34.95], [23.6, 35.2]], // Crete
  [[25.85, 39.25], [26.35, 39.38], [26.6, 39.05], [26.2, 39]], // Lesbos
  [[25.95, 38.58], [26.15, 38.55], [26.1, 38.2], [25.9, 38.25]], // Chios
  [[26.6, 37.75], [26.95, 37.8], [27.03, 37.72], [26.65, 37.67]], // Samos
  [[26.95, 36.75], [27.2, 36.9], [27.22, 36.82], [27, 36.68]], // Kos
  [[27.72, 36.15], [28.22, 36.45], [28.1, 36.1], [27.78, 35.9]], // Rhodes
  [[25.05, 39.95], [25.4, 39.98], [25.35, 39.8], [25.1, 39.82]], // Lemnos
  [[24.55, 40.7], [24.75, 40.78], [24.75, 40.6], [24.6, 40.6]], // Thasos
  [[25.45, 40.47], [25.7, 40.47], [25.6, 40.4]], // Samothrace
  [[25.38, 37.15], [25.55, 37.2], [25.55, 36.98], [25.4, 36.97]], // Naxos
  [[25.1, 37.1], [25.28, 37.1], [25.2, 36.97]], // Paros
  [[24.7, 37.97], [24.98, 37.75], [24.9, 37.7], [24.68, 37.9]], // Andros
  [[24.5, 38.97], [24.65, 38.85], [24.55, 38.77]], // Skyros
  [[19.65, 39.8], [19.93, 39.78], [20.1, 39.4], [19.85, 39.5]], // Corfu
  [[20.35, 38.3], [20.6, 38.4], [20.8, 38.1], [20.5, 38.1]], // Cephalonia
  [[20.65, 37.9], [20.95, 37.72], [20.85, 37.65], [20.7, 37.8]], // Zacynthus
];

export const REGIONS = [
  { id: 'macedon', name: 'Macedonia and Thessaly', short: 'Macedonia', at: [22.0, 40.55], ring: [[20.8, 41.3], [22.6, 42.0], [24.2, 41.7], [24.4, 40.6], [24.6, 39.8], [23.3, 39.0], [22.6, 38.85], [21.3, 39.2], [21.0, 40.0]] },
  { id: 'greece', small: true, name: 'Southern Greece', short: 'Greece', at: [22.2, 37.75], ring: [[21.3, 39.2], [22.6, 38.85], [23.3, 39.0], [24.6, 38.5], [24.3, 37.2], [23.4, 36.0], [21.2, 36.2], [20.6, 38.0], [20.8, 39.0]] },
  { id: 'thrace', name: 'Thrace', at: [25.6, 42.4], ring: [[24.2, 41.7], [22.6, 42.0], [23.2, 43.4], [26.0, 43.8], [29.2, 43.9], [28.6, 42.0], [29.1, 41.2], [27.4, 40.8], [26.1, 40.05], [24.4, 40.6]] },
  { id: 'hellespontine-phrygia', small: true, name: 'Hellespontine Phrygia', short: 'Hell. Phrygia', at: [27.7, 39.85], ring: [[25.7, 40.0], [26.6, 40.4], [27.5, 40.7], [29.0, 40.7], [29.3, 39.7], [28.4, 39.35], [26.4, 39.3], [25.6, 39.5]] },
  { id: 'lydia', small: true, name: 'Lydia', at: [27.9, 38.6], ring: [[25.8, 39.3], [26.4, 39.3], [28.4, 39.35], [29.0, 38.6], [28.8, 37.95], [27.0, 37.7], [26.0, 37.9]] },
  { id: 'caria', small: true, name: 'Caria', at: [28.2, 37.35], ring: [[27.0, 37.7], [28.8, 37.95], [29.1, 37.3], [28.8, 36.6], [28.2, 36.3], [26.8, 36.5]] },
  { id: 'lycia-pamphylia', small: true, name: 'Lycia and Pamphylia', short: 'Lycia, Pamphylia', at: [30.5, 36.85], ring: [[29.1, 37.3], [30.3, 37.4], [31.9, 37.2], [32.3, 36.5], [32.3, 35.8], [28.8, 35.9], [28.2, 36.3], [28.8, 36.6]] },
  { id: 'great-phrygia', name: 'Great Phrygia', short: 'Phrygia', at: [31.0, 38.7], ring: [[29.3, 39.7], [30.4, 40.2], [31.6, 40.6], [32.9, 39.9], [33.4, 38.8], [33.0, 37.9], [32.8, 37.2], [31.9, 37.2], [30.3, 37.4], [29.1, 37.3], [28.8, 37.95], [29.0, 38.6], [28.4, 39.35]] },
  { id: 'cappadocia', name: 'Cappadocia and Paphlagonia', short: 'Cappadocia', at: [35.6, 39.5], ring: [[31.4, 41.5], [31.4, 42.3], [37.5, 42.0], [39.4, 41.3], [39.2, 39.8], [38.3, 38.6], [36.6, 37.9], [34.6, 37.5], [32.8, 37.2], [33.0, 37.9], [33.4, 38.8], [32.9, 39.9], [31.6, 40.6]] },
  { id: 'cilicia', small: true, name: 'Cilicia', at: [34.4, 36.85], ring: [[31.9, 37.2], [32.8, 37.2], [34.6, 37.5], [36.6, 37.9], [36.6, 37.0], [36.3, 36.5], [35.6, 36.0], [32.3, 35.8], [32.3, 36.5]] },
  { id: 'syria', small: true, name: 'Upper Syria', at: [37.3, 35.6], ring: [[36.3, 36.5], [36.6, 37.0], [36.6, 37.9], [38.3, 38.6], [38.0, 37.1], [38.3, 36.0], [39.5, 35.3], [38.5, 34.6], [36.4, 34.5], [35.0, 34.6], [35.0, 36.0], [35.6, 36.0]] },
  { id: 'coele-syria', small: true, name: 'Coele-Syria and Phoenicia', short: 'Coele-Syria', at: [36.2, 32.9], ring: [[34.6, 34.6], [35.0, 34.6], [36.4, 34.5], [38.5, 34.6], [37.4, 33.2], [36.4, 32.0], [35.6, 30.9], [34.3, 31.1], [33.8, 31.6]] },
  { id: 'cyprus', small: true, name: 'Cyprus', at: [33.2, 34.98], ring: [[32.25, 35.05], [32.9, 35.2], [32.95, 35.4], [33.6, 35.35], [34.6, 35.7], [33.95, 35.25], [34.05, 34.95], [33.6, 34.8], [33.0, 34.55], [32.4, 34.75]], island: true },
  { id: 'egypt', name: 'Egypt', at: [30.6, 27.6], westAt: [30.9, 30.4], ring: [[25.2, 32.2], [29.0, 32.0], [33.8, 31.6], [34.3, 31.1], [34.9, 29.5], [34.3, 27.6], [35.8, 24.0], [36.4, 21.6], [30.8, 21.6], [29.2, 25.5], [27.0, 28.6], [25.2, 29.0]] },
  { id: 'cyrenaica', small: true, name: 'Cyrenaica', at: [22.6, 31.5], ring: [[19.4, 33.2], [25.2, 33.2], [25.2, 29.0], [21.0, 29.4], [19.4, 30.2]] },
  { id: 'mesopotamia', name: 'Mesopotamia', at: [41.2, 36.1], ring: [[38.0, 37.1], [40.5, 37.7], [43.0, 37.4], [44.6, 36.6], [44.3, 35.0], [43.6, 34.0], [42.0, 33.8], [39.5, 35.3], [38.3, 36.0]] },
  { id: 'babylonia', name: 'Babylonia', at: [44.9, 32.2], ring: [[43.6, 34.0], [44.3, 35.0], [45.6, 34.2], [46.8, 33.0], [47.3, 31.6], [48.3, 30.3], [48.0, 29.6], [45.5, 30.2], [43.0, 32.0], [42.0, 33.8]] },
  { id: 'susiana', name: 'Susiana', at: [48.6, 31.7], ring: [[46.8, 33.0], [48.6, 32.9], [49.9, 31.7], [50.3, 30.3], [49.9, 29.7], [48.3, 30.0], [48.3, 30.3], [47.3, 31.6]] },
  { id: 'lesser-media', small: true, name: 'Lesser Media (Atropatene)', short: 'Atropatene', at: [47.0, 37.7], ring: [[44.8, 38.0], [46.0, 39.4], [49.4, 39.4], [49.4, 37.2], [48.0, 36.6], [46.0, 36.0], [44.6, 36.6]] },
  { id: 'media', name: 'Media', at: [49.2, 34.9], ring: [[44.6, 36.6], [46.0, 36.0], [48.0, 36.6], [49.4, 37.2], [49.9, 37.6], [52.4, 36.9], [52.4, 36.2], [53.2, 35.2], [52.6, 33.6], [51.4, 32.4], [49.9, 31.7], [48.6, 32.9], [46.8, 33.0], [45.6, 34.2], [44.3, 35.0]] },
  { id: 'persia', name: 'Persis (Persia)', short: 'Persis', at: [53.0, 29.7], ring: [[49.9, 31.7], [51.4, 32.4], [52.6, 33.6], [54.6, 32.4], [55.3, 30.6], [55.0, 28.5], [54.4, 26.4], [51.2, 27.2], [49.9, 29.7], [50.3, 30.3]] },
  { id: 'carmania', name: 'Carmania', at: [57.2, 28.9], ring: [[54.6, 32.4], [57.4, 32.8], [58.8, 31.2], [59.4, 27.6], [58.8, 25.2], [57.0, 25.4], [56.4, 26.6], [54.4, 26.4], [55.0, 28.5], [55.3, 30.6]] },
  { id: 'parthia-hyrcania', name: 'Parthia and Hyrcania', short: 'Parthia, Hyrcania', at: [56.6, 35.9], ring: [[52.4, 36.9], [52.4, 36.2], [53.2, 35.2], [52.6, 33.6], [54.6, 32.4], [57.4, 32.8], [59.6, 33.6], [60.4, 36.4], [58.4, 38.0], [55.0, 38.6], [53.2, 38.6]] },
  { id: 'aria-drangiana', name: 'Aria and Drangiana', short: 'Aria, Drangiana', at: [61.8, 33.0], ring: [[60.4, 36.4], [62.4, 36.2], [64.4, 35.3], [65.2, 34.0], [64.4, 32.2], [63.6, 30.4], [61.0, 29.8], [58.8, 31.2], [57.4, 32.8], [59.6, 33.6]] },
  { id: 'arachosia-gedrosia', name: 'Arachosia and Gedrosia', short: 'Arachosia', at: [63.8, 28.2], ring: [[65.2, 34.0], [66.8, 33.3], [67.6, 32.0], [67.4, 29.4], [66.8, 27.0], [66.6, 24.6], [58.8, 24.6], [58.8, 25.2], [59.4, 27.6], [58.8, 31.2], [61.0, 29.8], [63.6, 30.4], [64.4, 32.2]] },
  { id: 'bactria-sogdiana', name: 'Bactria and Sogdiana', short: 'Bactria, Sogdiana', at: [66.0, 38.0], ring: [[62.4, 36.2], [60.4, 36.4], [61.2, 38.2], [64.0, 39.6], [66.0, 41.0], [69.6, 41.0], [71.4, 39.4], [71.6, 37.0], [70.0, 35.9], [67.6, 35.4], [64.4, 35.3]] },
  { id: 'paropamisadae', small: true, name: 'Paropamisadae (Hindu Kush)', short: 'Paropamisadae', at: [67.9, 34.35], ring: [[64.4, 35.3], [67.6, 35.4], [70.0, 35.9], [71.2, 35.0], [70.6, 33.8], [68.8, 33.2], [66.8, 33.3], [65.2, 34.0]] },
  { id: 'indus', name: 'Lower and western Indus', short: 'Indus', at: [69.0, 28.6], ring: [[70.6, 33.8], [71.0, 31.2], [72.2, 29.4], [70.4, 27.2], [69.4, 24.6], [68.6, 23.0], [66.6, 24.6], [66.8, 27.0], [67.4, 29.4], [67.6, 32.0], [66.8, 33.3], [68.8, 33.2]] },
  { id: 'punjab', name: 'Kingdoms of Taxiles and Porus', short: 'Punjab', at: [73.0, 32.1], ring: [[71.2, 35.0], [72.6, 34.9], [74.4, 33.6], [75.4, 32.0], [74.6, 30.6], [72.2, 29.4], [71.0, 31.2], [70.6, 33.8]] },
];

/** Colour groups. A house keeps its colour from the first stage it appears. */
export const HOUSES = {
  ptolemy: { label: 'Ptolemy and his son', entity: 'ptolemy-i' },
  seleucus: { label: 'Seleucus', entity: 'seleucus-i' },
  antigonus: { label: 'Antigonus and his heirs', entity: 'antigonus-i' },
  lysimachus: { label: 'Lysimachus', entity: 'lysimachus' },
  cassander: { label: 'Antipater, then his sons', entity: 'cassander' },
  other: { label: 'Other governors and rulers' },
};

// h = house, who = holder as shown, d = disputed or insecure, note = why.
const H = (h, who, note, d) => ({ h, who, ...(note && { note }), ...(d && { d: true }) });
const all = (ids, v) => Object.fromEntries(ids.map((id) => [id, v]));
const IRAN = ['susiana', 'media', 'persia', 'carmania', 'parthia-hyrcania', 'aria-drangiana', 'bactria-sogdiana'];
const EAST = ['mesopotamia', 'babylonia', ...IRAN];
const CEDED = ['arachosia-gedrosia', 'paropamisadae', 'indus'];
const ATROPATES = H('other', 'Atropates');
const ATROPATENE = H('other', 'Atropatid dynasty', 'Independent under the descendants of Atropates, from whom the region took its name.');
const MAURYA = H('other', 'Chandragupta Maurya', 'Ceded by Seleucus in return for 500 elephants. Strabo says only “some” of the lands along the Indus, so how far the grant reached is debated.', true);
const PUNJAB = H('other', 'Chandragupta Maurya', 'Not ceded but already his: Justin (15.4) says he had freed the region from Alexander’s governors.');

export const STAGES = [
  {
    id: 'babylon', year: '323 BC', title: 'The settlement at Babylon', entity: 'death-of-alexander',
    summary: 'Nobody was given a kingdom. The generals took governorships in the name of two kings who could not rule, Philip III and the unborn Alexander IV, with Perdiccas as regent.',
    change: 'Three future kings are already in place: Ptolemy in Egypt, Lysimachus in Thrace and Antigonus in Phrygia. Seleucus received a cavalry command, not a province.',
    conf: 'strong', cite: 'Diodorus 18.3; Justin 13.4; Arrian, Events after Alexander 1.5–8',
    caveat: 'Diodorus and Justin disagree in places. Where they do, the map follows Diodorus.',
    hold: {
      macedon: H('cassander', 'Antipater', 'Arrian adds that Craterus shared the command in Europe.'),
      greece: H('cassander', 'Antipater', 'Allied cities, not a province. Athens and others rose against him at once in the Lamian War.', true),
      thrace: H('lysimachus', 'Lysimachus'),
      'hellespontine-phrygia': H('other', 'Leonnatus', 'Killed in the Lamian War in 322 BC.'),
      lydia: H('other', 'Menander'),
      caria: H('other', 'Asander', 'Justin gives Caria to Cassander, probably by confusing the two names.'),
      'lycia-pamphylia': H('antigonus', 'Antigonus', 'Justin names Nearchus instead.'),
      'great-phrygia': H('antigonus', 'Antigonus'),
      cappadocia: H('other', 'Eumenes', 'Assigned before it was conquered. Alexander had passed it by, and Eumenes needed Perdiccas’ army to take it.', true),
      cilicia: H('other', 'Philotas'),
      ...all(['syria', 'coele-syria'], H('other', 'Laomedon')),
      cyprus: H('other', 'Its own city kings', 'Allied to Alexander and not listed as a province.'),
      egypt: H('ptolemy', 'Ptolemy'),
      cyrenaica: H('other', 'Independent cities', 'Ptolemy took control soon afterwards.'),
      mesopotamia: H('other', 'Arcesilaus'),
      babylonia: H('other', 'Archon'),
      susiana: H('other', 'Coenus', 'Named only by Justin. Diodorus leaves Susiana out.', true),
      'lesser-media': ATROPATES,
      media: H('other', 'Peithon, son of Crateuas'),
      persia: H('other', 'Peucestas'),
      carmania: H('other', 'Tlepolemus'),
      'parthia-hyrcania': H('other', 'Phrataphernes'),
      'aria-drangiana': H('other', 'Stasanor'),
      'arachosia-gedrosia': H('other', 'Sibyrtius'),
      'bactria-sogdiana': H('other', 'Philip', 'Justin names Amyntas for Bactria. This Philip is not the king.'),
      paropamisadae: H('other', 'Oxyartes', 'Roxana’s father.'),
      indus: H('other', 'Peithon, son of Agenor'),
      punjab: H('other', 'Taxiles and Porus', 'Indian kings left in place, as Alexander had arranged.'),
    },
  },
  {
    id: 'triparadeisos', year: 'c. 320 BC', title: 'The settlement at Triparadeisos', entity: 'perdiccas',
    summary: 'Perdiccas had been murdered after failing to invade Egypt. Antipater became regent, shared out the provinces again and took the two kings home to Macedon.',
    change: 'Seleucus gains Babylonia. Antigonus is given the royal army in Asia to destroy Eumenes, which becomes the basis of his power.',
    conf: 'strong', cite: 'Diodorus 18.39.5–7; Arrian, Events after Alexander 1.34–38',
    caveat: 'Some historians date this to 321 BC. The ancient chronology of these years is confused.',
    hold: {
      macedon: H('cassander', 'Antipater'),
      greece: H('cassander', 'Antipater', 'Controlled through garrisons and friendly governments after the Lamian War.'),
      thrace: H('lysimachus', 'Lysimachus', 'Not mentioned in the new list, but still in his hands.'),
      'hellespontine-phrygia': H('other', 'Arrhidaeus', 'The officer who had charge of Alexander’s funeral, not the king.'),
      lydia: H('other', 'Cleitus'),
      caria: H('other', 'Asander'),
      ...all(['lycia-pamphylia', 'great-phrygia'], H('antigonus', 'Antigonus')),
      cappadocia: H('other', 'Nicanor', 'A grant on paper. Eumenes, now an outlaw, still held it.', true),
      cilicia: H('other', 'Philoxenus'),
      ...all(['syria', 'coele-syria'], H('other', 'Laomedon', 'Ptolemy seized the region soon afterwards.')),
      cyprus: H('other', 'Its own city kings'),
      ...all(['egypt', 'cyrenaica'], H('ptolemy', 'Ptolemy', 'Diodorus says he held Egypt “as if it were a prize of war”.')),
      mesopotamia: H('other', 'Amphimachus'),
      babylonia: H('seleucus', 'Seleucus'),
      susiana: H('other', 'Antigenes', 'His reward for leading the attack on Perdiccas.'),
      'lesser-media': H('other', 'Atropates', 'Not mentioned in the new list; he seems to have stayed in place.', true),
      media: H('other', 'Peithon, son of Crateuas'),
      persia: H('other', 'Peucestas'),
      carmania: H('other', 'Tlepolemus'),
      'parthia-hyrcania': H('other', 'Philip'),
      'aria-drangiana': H('other', 'Stasander'),
      'arachosia-gedrosia': H('other', 'Sibyrtius', 'Diodorus omits him here, but he was still in office later.'),
      'bactria-sogdiana': H('other', 'Stasanor'),
      paropamisadae: H('other', 'Oxyartes'),
      indus: H('other', 'Peithon, son of Agenor'),
      punjab: H('other', 'Porus and Taxiles', 'Left alone because removing them would have needed a royal army.'),
    },
  },
  {
    id: 'kings', year: 'c. 303 BC', title: 'Five rival kings', entity: 'antigonus-i',
    summary: 'Alexander’s sons and half-brother were dead, so no king was left to rule for. Antigonus and his son Demetrius took the title of king in 306 BC, and Ptolemy, Lysimachus, Seleucus and Cassander followed.',
    change: 'Antigonus holds the centre, from the Aegean to Syria. Seleucus, driven out in 316 BC and back in Babylon in 312 BC, has won Iran and Central Asia and made peace with Chandragupta.',
    conf: 'strong', cite: 'Plutarch, Demetrius 18; Diodorus 19.90–92, 20.53, 20.106; Strabo 15.2.9; Appian, Syrian Wars 55',
    caveat: 'No source describes a division at this date. The map is pieced together from accounts of the wars.',
    hold: {
      macedon: H('cassander', 'Cassander', 'Demetrius was fighting him for Thessaly by 302 BC.'),
      greece: H('antigonus', 'Demetrius', 'Won city by city from 307 BC onwards. Cassander still had supporters and garrisons.', true),
      thrace: H('lysimachus', 'Lysimachus'),
      ...all(['hellespontine-phrygia', 'lydia', 'caria', 'lycia-pamphylia', 'great-phrygia', 'cilicia', 'syria', 'coele-syria'], H('antigonus', 'Antigonus')),
      cappadocia: H('antigonus', 'Antigonus', 'Local dynasts were beginning to break away in the north.', true),
      cyprus: H('antigonus', 'Demetrius', 'Taken from Ptolemy in 306 BC after the sea battle off Salamis.'),
      ...all(['egypt', 'cyrenaica'], H('ptolemy', 'Ptolemy')),
      ...all(EAST, H('seleucus', 'Seleucus')),
      mesopotamia: H('seleucus', 'Seleucus', 'The frontier with Antigonus. Its exact line is unknown.', true),
      'lesser-media': ATROPATENE,
      ...all(CEDED, MAURYA),
      punjab: PUNJAB,
    },
  },
  {
    id: 'ipsus', year: '301 BC', title: 'After the battle of Ipsus', entity: 'battle-ipsus',
    summary: 'The other kings combined against Antigonus and killed him at Ipsus in Phrygia. Plutarch says they carved up his domain “as if it had been a great carcass”.',
    change: 'Lysimachus crosses into Asia Minor and Seleucus reaches the Mediterranean. The hope of one empire ends here.',
    conf: 'strong', cite: 'Plutarch, Demetrius 30–31; Diodorus 21.1; Appian, Syrian Wars 55',
    caveat: 'The terms do not survive in full, and parts of southern and eastern Asia Minor are uncertain.',
    hold: {
      macedon: H('cassander', 'Cassander'),
      greece: H('other', 'Divided', 'Demetrius kept Corinth and other strongholds. Athens and several cities broke away.', true),
      ...all(['thrace', 'hellespontine-phrygia', 'lydia'], H('lysimachus', 'Lysimachus')),
      'great-phrygia': H('lysimachus', 'Lysimachus', 'Appian assigns “inland Phrygia” to Seleucus, but Lysimachus is usually thought to have held it.', true),
      caria: H('cassander', 'Pleistarchus?', 'Inscriptions suggest that Cassander’s brother Pleistarchus ruled here for a time.', true),
      'lycia-pamphylia': H('other', 'Uncertain', 'No source says clearly who received it.', true),
      cilicia: H('cassander', 'Pleistarchus', 'Cassander’s brother. Demetrius took it from him within a few years.'),
      cappadocia: H('other', 'Local dynasts', 'Ariarathes in the south and Mithridates in the north. Appian gives part of it to Seleucus.', true),
      syria: H('seleucus', 'Seleucus', 'He founded Antioch here in 300 BC.'),
      'coele-syria': H('ptolemy', 'Ptolemy', 'Awarded to Seleucus, but Ptolemy had already occupied it. Their descendants fought over it for more than a century.', true),
      cyprus: H('antigonus', 'Demetrius', 'He kept the island and his fleet until about 295 BC.'),
      ...all(['egypt', 'cyrenaica'], H('ptolemy', 'Ptolemy')),
      ...all(EAST, H('seleucus', 'Seleucus')),
      'lesser-media': ATROPATENE,
      ...all(CEDED, MAURYA),
      punjab: PUNJAB,
    },
  },
  {
    id: 'corupedium', year: '281 BC', title: 'After the battle of Corupedium', entity: 'battle-corupedium',
    summary: 'Seleucus defeated and killed Lysimachus, the last battle between men who had served Alexander. For about seven months he claimed almost everything outside Egypt.',
    change: 'Then he crossed to Europe and was murdered by Ptolemy Keraunos, a disinherited son of Ptolemy I. By the 270s three dynasties remained: Ptolemies, Seleucids and Antigonids.',
    conf: 'strong', cite: 'Justin 17.1–2; Appian, Syrian Wars 62–63; Memnon, FGrHist 434 F 5–8',
    caveat: 'This shows the moment before Seleucus was murdered. His hold on Macedonia and Thrace was a claim and never became real.',
    hold: {
      ...all(['macedon', 'thrace'], H('seleucus', 'Claimed by Seleucus', 'Lysimachus’ kingdom. Keraunos killed Seleucus and was proclaimed king there instead.', true)),
      greece: H('antigonus', 'Antigonus Gonatas', 'The son of Demetrius held Corinth, Demetrias and other bases. Most cities were independent.', true),
      ...all(['hellespontine-phrygia', 'lydia', 'great-phrygia', 'cilicia', 'syria'], H('seleucus', 'Seleucus')),
      caria: H('seleucus', 'Seleucus', 'Some coastal cities were in Ptolemaic hands.', true),
      'lycia-pamphylia': H('ptolemy', 'Ptolemy II', 'Ptolemaic control of the coast is attested about this time. The interior is unclear.', true),
      cappadocia: H('other', 'Local dynasts', 'The later kingdoms of Cappadocia and Pontus.'),
      'coele-syria': H('ptolemy', 'Ptolemy II'),
      cyprus: H('ptolemy', 'Ptolemy II'),
      egypt: H('ptolemy', 'Ptolemy II'),
      cyrenaica: H('ptolemy', 'Magas', 'Ptolemy II’s half-brother governed it and soon ruled as a king.'),
      ...all(EAST, H('seleucus', 'Seleucus')),
      'lesser-media': ATROPATENE,
      ...all(CEDED, { ...MAURYA, who: 'Mauryan Empire' }),
      punjab: { ...PUNJAB, who: 'Mauryan Empire', note: 'Ruled by Chandragupta’s son Bindusara by this time.' },
    },
  },
];

/** Entries for holders named on the map. */
export const HOLDER_ENTITIES = {
  Antipater: 'antipater', Cassander: 'cassander', Lysimachus: 'lysimachus', Antigonus: 'antigonus-i',
  Demetrius: 'demetrius-i', Ptolemy: 'ptolemy-i', 'Ptolemy II': 'ptolemy-ii', Seleucus: 'seleucus-i',
  Eumenes: 'eumenes-of-cardia', 'Antigonus Gonatas': 'antigonus-ii',
};

export const FATES = [
  { id: 'craterus', had: 'Europe, shared with Antipater', when: '321 or 320 BC', end: 'Killed in battle against Eumenes in Asia Minor.', legacy: 'None', conf: 'strong', cite: 'Diodorus 18.30' },
  { id: 'perdiccas', had: 'Regent for the two kings', when: '321 or 320 BC', end: 'Murdered by his own officers after failing to cross the Nile.', legacy: 'None', conf: 'strong', cite: 'Diodorus 18.33–36' },
  { id: 'antipater', had: 'Macedonia, then the regency', when: '319 BC', end: 'Died of illness in old age. He passed over his son Cassander, which started a new war.', legacy: 'Cassander took Macedonia by force', conf: 'strong', cite: 'Diodorus 18.48' },
  { id: 'eumenes-of-cardia', had: 'Cappadocia and Paphlagonia', when: '316 BC', end: 'Handed over by his own troops and executed by Antigonus.', legacy: 'None', conf: 'strong', cite: 'Diodorus 19.43–44; Plutarch, Eumenes 17–19' },
  { id: 'antigonus-i', had: 'Phrygia, then most of Asia', when: '301 BC', end: 'Killed at Ipsus when he was over eighty.', legacy: 'His grandson won Macedonia; the dynasty lasted until 168 BC', conf: 'established', cite: 'Plutarch, Demetrius 29; Appian, Syrian Wars 55' },
  { id: 'cassander', had: 'Macedonia', when: '297 BC', end: 'Died of illness.', legacy: 'His sons destroyed each other and the line within a few years', conf: 'strong', cite: 'Justin 15.4, 16.1–2' },
  { id: 'demetrius-i', had: 'Greece, Cyprus and a fleet; Macedonia 294–288 BC', when: '283 BC', end: 'Died in comfortable captivity after surrendering to Seleucus.', legacy: 'Father of Antigonus Gonatas', conf: 'strong', cite: 'Plutarch, Demetrius 49–53' },
  { id: 'ptolemy-i', had: 'Egypt', when: '282 BC', end: 'Died naturally, having already handed power to his son.', legacy: 'The Ptolemies ruled Egypt until 30 BC', conf: 'established', cite: 'Justin 16.2.7' },
  { id: 'lysimachus', had: 'Thrace, then Asia Minor and Macedonia', when: '281 BC', end: 'Killed fighting Seleucus at Corupedium, aged seventy-four according to Justin.', legacy: 'His kingdom vanished', conf: 'established', cite: 'Justin 17.1–2; Appian, Syrian Wars 62' },
  { id: 'seleucus-i', had: 'Babylonia, then most of Asia', when: '281 BC', end: 'Murdered by Ptolemy Keraunos about seven months after his victory.', legacy: 'The Seleucids ruled in Syria until the 60s BC', conf: 'established', cite: 'Justin 17.2.4; Appian, Syrian Wars 62–63' },
];
