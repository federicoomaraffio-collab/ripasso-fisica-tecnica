// UNITÀ 5 (parte 1): membrane, trasporto, potenziali
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('me');
  const { rnd, scegli, fmt } = BIO.util;
  const nernst = (z, fuori, dentro) => 61.5 / z * Math.log10(fuori / dentro); // mV a 37 °C
  BIO.contenuti.membrane = {
    teoria: [
      { id: 'mosaico', titolo: 'Il mosaico fluido', html: `
<p><b>Singer e Nicolson</b>, 1972: doppio strato lipidico (circa 5 nm) con proteine immerse o appoggiate. Fosfolipidi, sfingolipidi e colesterolo sono <b>anfipatici</b> e il doppio strato si chiude da solo.</p>
<table class="tab"><tr><th>Più fluida</th><th>Meno fluida</th></tr><tr><td>Code insature (doppi legami cis), corte, temperatura alta</td><td>Code sature, lunghe, temperatura bassa</td></tr></table>
<p><b>Colesterolo</b>: fa da tampone. A 37 °C irrigidisce, a freddo impedisce l'impaccamento.</p>
<p>I lipidi si spostano facilmente di lato; il <b>flip-flop</b> tra i foglietti è raro e richiede enzimi (<b>flippasi</b>, <b>scramblasi</b>).</p>
<p>Proteine: <b>integrali</b> (spesso α-eliche idrofobiche), <b>periferiche</b>, <b>ancorate ai lipidi</b> (per esempio GPI). <b>Zattere lipidiche</b>: zone ricche di colesterolo e sfingolipidi.</p>` },
      { id: 'asimmetria', titolo: 'Glicocalice e asimmetria', html: `
<p>Gli zuccheri stanno <b>solo all'esterno</b>, perché si aggiungono nel lume di RE e Golgi, che corrisponde all'esterno. Il <b>glicocalice</b> protegge e serve al riconoscimento (antigeni AB0, selectine).</p>
<p><b>Fosfatidilserina</b>: sul foglietto interno. Se compare fuori è il segnale «mangiami» dell'<b>apoptosi</b>.</p>` },
      { id: 'diffusione', titolo: 'Diffusione e osmosi', html: `
<p><b>Diffusione semplice</b>: O₂, CO₂, N₂, steroidi; poco etanolo e urea. <b>Non</b> passano gli ioni (nemmeno H⁺) e le molecole polari grandi (glucosio).</p>
<p><b>Osmosi</b>: l'acqua va verso la soluzione con più soluti; le <b>acquaporine</b> la accelerano.</p>
<table class="tab"><tr><th>Soluzione esterna</th><th>Globulo rosso</th></tr><tr><td>Ipotonica</td><td>Si gonfia, può scoppiare (emolisi)</td></tr><tr><td>Isotonica (NaCl 0,9%)</td><td>Invariato</td></tr><tr><td>Ipertonica</td><td>Raggrinzisce</td></tr></table>` },
      { id: 'mediato', titolo: 'Canali, trasportatori e pompe', html: `
<table class="tab"><tr><th></th><th>Energia</th><th>Esempio</th></tr>
<tr><td><b>Canale</b>: poro, velocissimo</td><td>No, secondo gradiente</td><td>Canali di Na⁺ e K⁺, acquaporine</td></tr>
<tr><td><b>Diffusione facilitata</b>: cambia forma, si <b>satura</b></td><td>No</td><td>GLUT</td></tr>
<tr><td><b>Attivo primario</b></td><td>ATP</td><td>Na⁺/K⁺-ATPasi, SERCA</td></tr>
<tr><td><b>Attivo secondario</b></td><td>Gradiente di un altro ione, di solito Na⁺</td><td>SGLT (simporto Na⁺-glucosio), scambiatore Na⁺/Ca²⁺ (antiporto)</td></tr></table>
<p>I canali si aprono per <b>voltaggio</b>, <b>ligando</b> o stimolo <b>meccanico</b>.</p>
<p><b>Na⁺/K⁺-ATPasi</b>: <b>3 Na⁺ fuori, 2 K⁺ dentro</b> per ATP. La inibisce la digossina.</p>
<table class="tab"><tr><th>ATPasi</th><th>Dove</th></tr><tr><td>Tipo P (si fosforila)</td><td>Na⁺/K⁺, Ca²⁺, pompa protonica dello stomaco</td></tr><tr><td>Tipo V</td><td>Acidifica lisosomi ed endosomi</td></tr><tr><td>Tipo F</td><td>ATP sintasi: lavora al contrario e <b>produce</b> ATP</td></tr><tr><td>ABC</td><td>MDR1 (espelle farmaci), <b>CFTR</b> (è un <b>canale</b> per Cl⁻)</td></tr></table>` },
      { id: 'riposo', titolo: 'Potenziale di riposo', html: `
<p>Interno <b>negativo</b>, tra −60 e −90 mV. Dentro: K⁺ circa 140 mM, Na⁺ 12 mM. Fuori: K⁺ 5 mM, Na⁺ 145 mM.</p>
<p>Causa principale: a riposo la membrana è molto più permeabile al <b>K⁺</b> (canali di dispersione). Il K⁺ esce finché la forza elettrica lo trattiene: equilibrio di <b>Nernst</b>.</p>
<p>A 37 °C: E = (61,5 / z) · log₁₀ ([fuori] / [dentro]) mV. Per il K⁺: 61,5 · log₁₀(5/140) ≈ −89 mV.</p>
<p>La pompa crea i gradienti; il suo contributo elettrico <b>diretto</b> è piccolo.</p>` },
      { id: 'azione', titolo: 'Potenziale d\'azione', html: `
<ol><li><b>Soglia</b> (circa −55 mV): si aprono i canali del <b>Na⁺</b> voltaggio-dipendenti, il Na⁺ entra, feedback positivo fino a circa +30 mV.</li><li>I canali del Na⁺ si <b>inattivano</b>; si aprono quelli del <b>K⁺</b>, il K⁺ esce: <b>ripolarizzazione</b>.</li><li>Iperpolarizzazione postuma, <b>periodo refrattario</b>: l'impulso va in una sola direzione.</li></ol>
<p><b>Tutto o nulla</b>: l'intensità dello stimolo è codificata dalla <b>frequenza</b>, non dall'ampiezza. Nelle fibre mieliniche la conduzione è <b>saltatoria</b>, da un nodo di Ranvier all'altro.</p>` },
      { id: 'trappole', titolo: 'Trappole tipiche', html: `<ul>
<li>«Trasporto passivo» comprende anche canali e diffusione facilitata: serve una proteina, ma non energia.</li><li>L'attivo secondario non usa ATP <i>direttamente</i>.</li><li>La ripolarizzazione <b>non</b> è opera della pompa, ma dell'uscita di K⁺.</li><li>Durante un potenziale d'azione le concentrazioni cambiano pochissimo.</li><li>CFTR è della famiglia ABC ma funziona da canale.</li></ul>` },
    ],
    mappa: `flowchart TD
  M["Membrana<br/>mosaico fluido"]:::base --> A["Asimmetria, glicocalice"]
  M --> T["Trasporto"]:::chiave
  T --> P["Passivo"]
  T --> AT["Attivo"]:::chiave
  P --> D["Diffusione semplice, osmosi"]
  P --> C["Canali e GLUT"]
  AT --> PR["Primario<br/>3 Na fuori, 2 K dentro"]
  AT --> SE["Secondario<br/>SGLT"]
  PR -->|gradienti| SE
  PR --> R["Potenziale di riposo<br/>permeabilità al K"]:::base
  C --> R
  R -->|soglia| PA["Potenziale d'azione"]:::chiave
  click M "#/arg/membrane/teoria/mosaico"
  click A "#/arg/membrane/teoria/asimmetria"
  click D "#/arg/membrane/teoria/diffusione"
  click T "#/arg/membrane/teoria/mediato"
  click R "#/arg/membrane/teoria/riposo"
  click PA "#/arg/membrane/teoria/azione"` + BIO.STILE,
    svolti: [
      { id: 'me-s01', titolo: 'Verso quale potenziale spinge il Na⁺?', tipo: 'Nernst', testo: 'Na⁺: 145 mM fuori, 12 mM dentro. Calcola il potenziale di equilibrio a 37 °C e spiega il picco del potenziale d\'azione.',
        passi: [{ t: 'Formula', h: 'E = 61,5 · log₁₀(145/12), con z = +1.' }, { t: 'Calcolo', h: 'log₁₀(12,08) = 1,082; E ≈ +66,6 mV.' }, { t: 'Significato', h: 'Con i canali del Na⁺ aperti la membrana corre verso +67 mV, ma si ferma a circa +30 perché i canali si inattivano e il K⁺ esce.' }], risultato: 'E(Na⁺) ≈ +67 mV', verifica: () => [['E', nernst(1, 145, 12), 66.6]] },
      { id: 'me-s02', titolo: 'Se raddoppio il K⁺ esterno?', tipo: 'Nernst', testo: 'Il K⁺ nel sangue passa da 5 a 10 mM (dentro 140 mM). Che cosa succede al potenziale di riposo?',
        passi: [{ t: 'Prima', h: '61,5 · log₁₀(5/140) = −89 mV.' }, { t: 'Dopo', h: '61,5 · log₁₀(10/140) = −70,5 mV.' }, { t: 'Conseguenza', h: 'La cellula si depolarizza e si avvicina alla soglia: per questo l\'iperkaliemia è pericolosa per il cuore.' }], risultato: 'Meno negativo di circa 18,5 mV', verifica: () => [['prima', nernst(1, 5, 140), -89], ['dopo', nernst(1, 10, 140), -70.5]] },
    ],
    interattivi: [
      { id: 'me-i01', titolo: 'Potenziale di equilibrio', tipo: 'Nernst',
        genera: () => scegli([{ ione: 'K⁺', z: 1, f: rnd(3, 8, 0.5), d: rnd(120, 150, 5) }, { ione: 'Na⁺', z: 1, f: rnd(135, 150, 5), d: rnd(8, 18) }, { ione: 'Cl⁻', z: -1, f: rnd(100, 120, 5), d: rnd(5, 15) }]),
        testo: v => `${v.ione}: ${fmt(v.f)} mM fuori, ${fmt(v.d)} mM dentro. Qual è il potenziale di equilibrio a 37 °C? (usa 61,5 mV e il segno)`,
        risposte: [{ nome: 'E', unita: 'mV', calc: v => nernst(v.z, v.f, v.d), tol: 0.03, puoNegativo: true }],
        soluzione: v => `E = (61,5 / ${v.z}) · log₁₀(${fmt(v.f)} / ${fmt(v.d)}) = ${fmt(nernst(v.z, v.f, v.d), 1)} mV.` },
      { id: 'me-i02', titolo: 'Quanti ioni sposta la pompa?', tipo: 'Na⁺/K⁺-ATPasi',
        genera: () => ({ n: rnd(10, 500, 10) }),
        testo: v => `La Na⁺/K⁺-ATPasi idrolizza ${v.n} ATP. Quanti Na⁺ escono e quante cariche positive nette lascia la cellula?`,
        risposte: [{ nome: 'Na⁺ usciti', unita: 'ioni', calc: v => 3 * v.n, tol: 0.0001 }, { nome: 'Cariche nette uscite', unita: 'cariche', calc: v => v.n, tol: 0.0001 }],
        soluzione: v => `3 · ${v.n} = ${3 * v.n} Na⁺ fuori e 2 · ${v.n} = ${2 * v.n} K⁺ dentro: differenza ${v.n}.` },
    ],
    quiz: quiz([
      ['Quale modifica aumenta la fluidità di una membrana?', ['Più acidi grassi insaturi', 'Code più lunghe', 'Più acidi grassi saturi', 'Temperatura più bassa', 'Più sfingolipidi saturi'], 'I doppi legami cis piegano le code e ostacolano l\'impaccamento.'],
      ['Gli zuccheri della membrana plasmatica si trovano:', ['solo sul lato extracellulare', 'solo sul lato citosolico', 'su entrambi i lati in parti uguali', 'nel cuore idrofobico', 'solo sulle proteine periferiche interne'], 'Vengono aggiunti nel lume di RE e Golgi, che dopo la fusione diventa l\'esterno.'],
      ['Quale sostanza attraversa il doppio strato per diffusione semplice?', ['CO₂', 'Na⁺', 'Glucosio', 'H⁺', 'Un amminoacido carico'], 'Passano bene le molecole piccole e apolari. Gli ioni, anche piccolissimi, no.'],
      ['Un globulo rosso in una soluzione ipertonica:', ['perde acqua e raggrinzisce', 'si gonfia e scoppia', 'resta invariato', 'assorbe soluti e si gonfia', 'si divide'], 'L\'acqua va dove i soluti sono più concentrati, cioè fuori.'],
      ['La velocità della diffusione facilitata, aumentando il soluto:', ['cresce fino a un massimo', 'cresce sempre in modo lineare', 'diminuisce', 'non cambia mai', 'dipende solo dall\'ATP'], 'I trasportatori sono in numero limitato: si saturano.'],
      ['Il simporto Na⁺-glucosio dell\'intestino è un esempio di:', ['trasporto attivo secondario', 'trasporto attivo primario', 'diffusione semplice', 'diffusione facilitata', 'endocitosi'], 'Usa il gradiente del Na⁺ creato dalla pompa, non ATP direttamente.'],
      ['La pompa Na⁺/K⁺ sposta per ogni ATP:', ['3 Na⁺ fuori e 2 K⁺ dentro', '2 Na⁺ fuori e 3 K⁺ dentro', '3 Na⁺ dentro e 2 K⁺ fuori', '1 Na⁺ fuori e 1 K⁺ dentro', '3 K⁺ fuori e 2 Na⁺ dentro'], 'Esce una carica positiva netta per ciclo.'],
      ['Quale ione determina soprattutto il potenziale di riposo?', ['K⁺', 'Na⁺', 'Ca²⁺', 'Mg²⁺', 'H⁺'], 'A riposo sono aperti soprattutto i canali di dispersione del potassio.'],
      ['La fase di depolarizzazione rapida del potenziale d\'azione è dovuta a:', ['ingresso di Na⁺', 'uscita di K⁺', 'ingresso di Cl⁻', 'attività della pompa Na⁺/K⁺', 'uscita di Na⁺'], 'I canali del Na⁺ si aprono alla soglia e innescano un feedback positivo.'],
      ['Uno stimolo più intenso (sopra soglia) provoca:', ['potenziali d\'azione più frequenti', 'potenziali d\'azione più ampi', 'un potenziale di riposo più negativo', 'una soglia più alta', 'la scomparsa del periodo refrattario'], 'Legge del tutto o nulla: l\'ampiezza è fissa.'],
      ['Quale ATPasi acidifica l\'interno dei lisosomi?', ['Tipo V', 'Tipo P', 'Tipo F', 'SERCA', 'MDR1'], 'Le pompe V spostano H⁺ nel lume. Le F, come l\'ATP sintasi, producono ATP.'],
      ['Una cellula tumorale resistente a molti chemioterapici spesso sovraesprime:', ['la glicoproteina P (MDR1)', 'GLUT4', 'l\'acquaporina 1', 'la pompa SERCA', 'il canale del sodio'], 'È un trasportatore ABC che espelle farmaci diversi usando ATP.'],
      ['Perché il potenziale d\'azione si propaga in una sola direzione?', ['Il tratto appena attivato è in periodo refrattario', 'La mielina blocca uno dei due lati dell\'assone attivo', 'Il K⁺ si muove solo in avanti', 'I canali del Na⁺ sono solo a valle', 'La pompa Na⁺/K⁺ è polarizzata'], 'I canali del Na⁺ inattivati non possono riaprirsi subito.'],
    ]),
    completa: completa([
      ['Il modello di membrana proposto da Singer e Nicolson è detto a mosaico ____.', 'fluido'],
      ['Il passaggio di un lipide da un foglietto all\'altro si chiama movimento ____.', ['flip-flop', 'flip flop']],
      ['I canali specifici per l\'acqua si chiamano ____.', ['acquaporine', 'acquaporina', 'aquaporine']],
      ['Un trasportatore che sposta due sostanze in direzioni opposte è un ____.', ['antiporto', 'antiporter', 'scambiatore']],
      ['Il movimento netto di acqua attraverso una membrana semipermeabile è detto ____.', 'osmosi'],
      ['Il lipide che, esposto sulla faccia esterna, segnala l\'apoptosi è la ____.', 'fosfatidilserina'],
      ['Nelle fibre mieliniche la conduzione è detta ____.', ['saltatoria', 'saltatorio']],
      ['Le interruzioni della guaina mielinica si chiamano nodi di ____.', 'Ranvier'],
      ['Lo strato di zuccheri sulla superficie esterna della cellula si chiama ____.', ['glicocalice', 'glicocalix']],
    ]),
    aperte: aperte([
      ['Da dove nasce il potenziale di riposo?', ['Pompa crea i gradienti', 'Permeabilità al K⁺', 'Equilibrio tra gradiente chimico ed elettrico', 'Nernst', 'Piccola permeabilità al Na⁺'], 'La pompa Na⁺/K⁺ mantiene il K⁺ alto dentro e il Na⁺ alto fuori. A riposo sono aperti soprattutto canali del K⁺: il potassio esce secondo gradiente e lascia l\'interno negativo, finché la forza elettrica lo bilancia (circa −90 mV). Il valore reale è un po\' meno negativo perché entra un poco di Na⁺.'],
      ['Come assorbe l\'intestino il glucosio anche contro gradiente?', ['Pompa Na⁺/K⁺ basale', 'Na⁺ basso nella cellula', 'SGLT apicale', 'GLUT2 verso il sangue'], 'La pompa Na⁺/K⁺ tiene basso il Na⁺ nella cellula. Sul lato del lume il simporto SGLT fa entrare Na⁺ secondo gradiente e trascina il glucosio contro gradiente (attivo secondario). Dal lato del sangue il glucosio esce con GLUT2 per diffusione facilitata.'],
    ]),
    carte: carte([
      ['Colesterolo nella membrana', 'Tampone della fluidità: irrigidisce al caldo, mantiene fluida al freddo'],
      ['Flippasi e scramblasi', 'Enzimi che spostano i lipidi tra i due foglietti'],
      ['Zattere lipidiche', 'Microdomini ricchi di colesterolo e sfingolipidi'],
      ['Ancora GPI', 'Lega una proteina al foglietto esterno'],
      ['Soluzione fisiologica', 'NaCl 0,9%, isotonica'],
      ['Uniporto, simporto, antiporto', 'Una sostanza · due nella stessa direzione · due in direzioni opposte'],
      ['GLUT e SGLT', 'Diffusione facilitata · attivo secondario con il Na⁺'],
      ['Na⁺/K⁺-ATPasi', '3 Na⁺ fuori, 2 K⁺ dentro, 1 ATP; tipo P; inibita dalla digossina'],
      ['ATPasi P, V, F', 'Si fosforilano · acidificano compartimenti · producono ATP'],
      ['CFTR', 'Proteina ABC che funziona da canale del Cl⁻; difettosa nella fibrosi cistica'],
      ['Concentrazioni di K⁺', 'Circa 140 mM dentro, 5 mM fuori'],
      ['Concentrazioni di Na⁺', 'Circa 12 mM dentro, 145 mM fuori'],
      ['Equazione di Nernst a 37 °C', 'E = (61,5/z) · log₁₀([fuori]/[dentro]) mV'],
      ['Soglia', 'Circa −55 mV'],
      ['Ripolarizzazione', 'Uscita di K⁺ dai canali voltaggio-dipendenti'],
      ['Periodo refrattario', 'Canali del Na⁺ inattivati: nessun nuovo impulso'],
    ]),
  };
})();
