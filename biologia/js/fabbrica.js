// Scorciatoie per scrivere i contenuti. Gli id nascono dalla posizione (ba-q01, ba-q02…):
// le voci nuove vanno aggiunte SEMPRE IN FONDO alla lista, altrimenti i progressi salvati si spostano.
// Nei quiz la PRIMA opzione è quella giusta: il sito le mescola da solo.
BIO.fabbrica = function (p) {
  const id = (t, i) => `${p}-${t}${String(i + 1).padStart(2, '0')}`;
  return {
    quiz: l => l.map(([d, o, s], i) => ({ id: id('q', i), d, o, s })),
    completa: l => l.map(([d, r, s], i) => ({ id: id('b', i), d, r: [].concat(r), s })),
    carte: l => l.map(([f, r], i) => ({ id: id('c', i), f, r })),
    aperte: l => l.map(([d, punti, modello], i) => ({ id: id('a', i), d, punti, modello: `<p>${modello}</p>` })),
  };
};
// Colori comuni delle mappe Mermaid
BIO.STILE = `
  classDef base fill:#e3f5f2,stroke:#0f766e,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233`;
