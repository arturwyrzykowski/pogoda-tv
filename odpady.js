// Harmonogram odbioru odpadow 2026 — Zambski Koscielne (gmina Obryte; RDF; odbior od 8:00)
// Zrodlo: obryte.biuletyn.net, Harmonogram_Obryte_2026.pdf (zmieszane/tworzywa: rejon III; papier/szklo/bio/popiol: rejon II)
const ODPADY_2026 = {
  "Zmieszane": [[21],[25],[31],[16,27],[15,27],[10,25],[6,22],[7,19],[4,18],[2,14,26],[23],[14]],
  "Tworzywa":  [[28],[16],[16],[24],[21],[18],[16],[25],[25],[21],[20],[17]],
  "Papier":    [[],[],[27],[],[],[29],[],[],[28],[],[],[29]],
  "Szkło":     [[],[],[4],[],[],[1],[],[],[7],[],[],[4]],
  "Bio":       [[23],[18],[20],[3,17],[4,22],[5,19],[3,17,31],[10,28],[11,23],[9,23],[25],[30]],
  "Popiół":    [[30],[27],[25],[],[],[],[],[],[],[27],[27],[18]],
  "Wielkogabaryty": [[],[],[],[],[],[],[],[27],[],[],[],[]],
  "Opony":     [[],[],[],[],[],[],[],[31],[],[],[],[]]
};
// mapa "RRRR-M-D" -> ["Tworzywa", ...]
const ODPADY = (() => {
  const m = {};
  for (const [rodz, mies] of Object.entries(ODPADY_2026))
    mies.forEach((dni, i) => dni.forEach(d => { const k = "2026-"+(i+1)+"-"+d; (m[k] = m[k] || []).push(rodz); }));
  return m;
})();
