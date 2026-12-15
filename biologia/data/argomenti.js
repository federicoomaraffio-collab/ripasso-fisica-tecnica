// Elenco degli argomenti, nell'ordine del Syllabus di Biologia 2026 (MUR).
// Il contenuto di ogni argomento sta in data/<id>.js
BIO.cfu = { 1: 0.5, 2: 0.5, 3: 1, 4: 0.75, 5: 1.75, 6: 0.75, 7: 0.75 };
const _soloDoc = 'Syllabus sviluppato (mancano le slide)';
BIO.argomenti = [
  { id: 'basi',         unita: 1, icona: '🦠', titolo: 'Basi della vita e macromolecole', descrizione: 'Virus, procarioti ed eucarioti, endosimbiosi, zuccheri, lipidi, proteine, acidi nucleici.' },
  { id: 'genoma',       unita: 2, icona: '🧬', titolo: 'Cromatina, epigenetica e genoma', descrizione: 'Centromeri e telomeri, nucleosomi, metilazione, codice istonico, sequenze ripetute, trasposoni.' },
  { id: 'trascrizione', unita: 3, icona: '📝', titolo: 'Replicazione e trascrizione',     descrizione: 'Forcella, telomerasi, operone lac, RNA polimerasi, splicing, editing, microRNA.' },
  { id: 'traduzione',   unita: 3, icona: '🏭', titolo: 'Traduzione e vita delle proteine', descrizione: 'Codice genetico, ribosoma, chaperon, prioni, ubiquitina e proteasoma.' },
  { id: 'mutazioni',    unita: 4, icona: '🎲', titolo: 'Mutazioni, riparazione e Mendel', descrizione: 'Tipi di mutazione, sistemi di riparazione, leggi di Mendel ed eccezioni, linkage.' },
  { id: 'cromosomi',    unita: 4, icona: '🌳', titolo: 'Cariotipo e alberi genealogici',  descrizione: 'Aneuploidie, alterazioni strutturali, imprinting, modi di ereditarietà.' },
  { id: 'membrane',     unita: 5, icona: '🫧', titolo: 'Membrane, trasporto e potenziali', descrizione: 'Mosaico fluido, osmosi, canali e pompe, potenziale di riposo e d\'azione.' },
  { id: 'organelli',    unita: 5, icona: '🔋', titolo: 'Nucleo, mitocondri e perossisomi', descrizione: 'Smistamento, pori nucleari e Ran, respirazione, import mitocondriale, Zellweger.' },
  { id: 'traffico',     unita: 5, icona: '📦', titolo: 'Via secretoria ed endocitosi',    descrizione: 'RE, Golgi, vescicole, SNARE, lisosomi, autofagia.' },
  { id: 'citoscheletro', unita: 5, icona: '🏗️', titolo: 'Citoscheletro',                  descrizione: 'Microtubuli, actina, filamenti intermedi, motori, sarcomero, complesso LINC.' },
  { id: 'segnali',      unita: 6, icona: '📡', titolo: 'Adesione e segnalazione',         descrizione: 'Matrice, integrine, giunzioni, proteine G, secondi messaggeri, RTK, Ras e insulina.' },
  { id: 'ciclo',        unita: 7, icona: '🔄', titolo: 'Ciclo cellulare, mitosi e meiosi', descrizione: 'Cicline e Cdk, checkpoint, fuso, APC/C, crossing over, gametogenesi.' },
  { id: 'morte',        unita: 7, icona: '⚰️', titolo: 'Cancro, staminali e apoptosi',    descrizione: 'p53 e Rb, oncogeni e oncosoppressori, staminali, caspasi, famiglia BCL2.' },
];
BIO.argomenti.forEach(a => { a.fonte = `Unità ${a.unita} · ${[2, 3, 4, 7].includes(a.unita) ? 'Slide e syllabus sviluppato' : _soloDoc}`; });
