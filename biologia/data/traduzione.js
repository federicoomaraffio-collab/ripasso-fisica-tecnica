// UNITÀ 3 (seconda parte): traduzione, ripiegamento e degradazione delle proteine
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('td');
  const { rnd, scegli } = BIO.util;
  const SENSO = ['GCU', 'CCG', 'UUC', 'GGA', 'AAA', 'CUG', 'GUC', 'CAC', 'ACC', 'UCU'];
  const STOP = ['UAA', 'UAG', 'UGA'];
  // Conta gli amminoacidi partendo dal primo AUG: usata anche dalla verifica automatica
  const traduci = s => { const i = s.indexOf('AUG'); let n = 0; for (let k = i; i >= 0 && k + 3 <= s.length; k += 3) { if (STOP.includes(s.slice(k, k + 3))) return { n, stop: true }; n++; } return { n, stop: false }; };
  BIO.contenuti.traduzione = {
    teoria: [
      { id: 'codice', titolo: 'Il codice genetico', html: `
<p>4³ = <b>64 codoni</b>: 61 per gli amminoacidi, 3 di <b>stop</b> (UAA, UAG, UGA). <b>AUG</b> = metionina e inizio.</p>
<ul><li><b>Degenerato</b> (ridondante): più codoni per lo stesso amminoacido.</li><li><b>Non ambiguo</b>: un codone indica un solo amminoacido.</li><li><b>Senza interruzioni né sovrapposizioni</b>: l'inizio fissa la cornice di lettura.</li><li><b>Quasi universale</b>: eccezioni nei mitocondri (UGA = triptofano).</li></ul>
<p>Casi speciali: selenocisteina (UGA) e pirrolisina (UAG), in contesti particolari dell'mRNA.</p>` },
      { id: 'attori', titolo: 'tRNA, sintetasi e ribosoma', html: `
<p><b>tRNA</b>: anticodone da una parte, estremità <b>3' CCA</b> con l'amminoacido dall'altra. Terza posizione del codone flessibile: <b>vacillamento</b> (wobble).</p>
<p><b>Amminoacil-tRNA sintetasi</b>: venti, una per amminoacido. Con ATP caricano il tRNA e correggono gli errori. Sono loro a garantire il codice: <b>il ribosoma controlla solo codone e anticodone</b>.</p>
<table class="tab"><tr><th></th><th>Procarioti 70S</th><th>Eucarioti 80S</th></tr>
<tr><td>Minore (decodifica)</td><td>30S: rRNA 16S</td><td>40S: rRNA 18S</td></tr>
<tr><td>Maggiore (legame peptidico)</td><td>50S: rRNA 23S, 5S</td><td>60S: rRNA 28S, 5,8S, 5S</td></tr></table>
<p>Siti: <b>A</b> (entra l'amminoacil-tRNA), <b>P</b> (catena nascente), <b>E</b> (uscita). La peptidil-transferasi è l'<b>rRNA</b> della subunità maggiore: un <b>ribozima</b>.</p>` },
      { id: 'fasi', titolo: 'Inizio, allungamento, terminazione', html: `
<ol><li><b>Inizio</b>. Eucarioti: 40S + Met-tRNA + eIF2-GTP si lega al <b>cappuccio</b> (tramite eIF4F) e <b>scansiona</b> fino al primo AUG in un buon contesto (<b>Kozak</b>); poi arriva la 60S. Il tRNA iniziatore sta nel sito <b>P</b>. Batteri: sequenza di <b>Shine-Dalgarno</b>.</li>
<li><b>Allungamento</b>. Entra un tRNA nel sito A (eEF1A-GTP) → legame peptidico → <b>traslocazione</b> di un codone (eEF2-GTP).</li>
<li><b>Terminazione</b>. Lo stop nel sito A è letto da un <b>fattore di rilascio</b> (eRF1), una proteina: <b>nessun tRNA</b>.</li></ol>
<p>Più ribosomi sullo stesso mRNA = <b>poliribosoma</b>. Antibiotici: tetracicline → sito A; eritromicina → canale di uscita.</p>
<p>Controllo dell'mRNA: <b>nonsense-mediated decay</b> (stop prematuro), <b>nonstop decay</b> (manca lo stop), <b>no-go decay</b> (ribosoma bloccato).</p>` },
      { id: 'folding', titolo: 'Ripiegamento e chaperon', html: `
<p><b>Anfinsen</b> (ribonucleasi A): la sequenza determina la struttura. <b>Paradosso di Levinthal</b>: una proteina non può provare tutte le conformazioni, quindi segue vie preferenziali. Motore principale: il <b>collasso idrofobico</b>.</p>
<ul><li><b>Hsp70</b>: lega i tratti idrofobici esposti, anche durante la traduzione (ATP).</li><li><b>Chaperonine</b>: camera a barile in cui la proteina si ripiega isolata. GroEL/GroES nei batteri, Hsp60 nei mitocondri, TRiC/CCT nel citosol eucariotico.</li></ul>` },
      { id: 'malattie', titolo: 'Quando il ripiegamento fallisce', html: `
<table class="tab"><tr><th>Malattia</th><th>Proteina</th></tr>
<tr><td>Alzheimer</td><td>β-amiloide (fuori dalle cellule) e tau iperfosforilata (dentro)</td></tr><tr><td>Parkinson</td><td>α-sinucleina</td></tr><tr><td>Huntington</td><td>Huntingtina con troppe glutammine (CAG)</td></tr><tr><td>Creutzfeldt-Jakob, BSE, scrapie</td><td>Prione PrP<sup>Sc</sup></td></tr></table>
<p><b>Prioni</b>: la forma PrP<sup>Sc</sup>, ricca di foglietti β, induce PrP<sup>C</sup> ad assumere la sua conformazione. Nessun acido nucleico. Trasmissione infettiva, genetica o iatrogena.</p>
<p><b>Fibrosi cistica</b> (ΔF508): CFTR potrebbe in parte funzionare, ma il controllo di qualità la distrugge.</p>` },
      { id: 'degradazione', titolo: 'Ubiquitina e proteasoma', html: `
<p><b>E1</b> attiva l'ubiquitina (ATP) → <b>E2</b> la trasporta → <b>E3</b> (ligasi) <b>riconosce il bersaglio</b> e la attacca a una <b>lisina</b>. Una catena di almeno 4 ubiquitine manda al proteasoma.</p>
<p><b>Proteasoma 26S</b> = nucleo catalitico 20S + due cappucci 19S, che riconoscono, tolgono l'ubiquitina (riciclata) e srotolano con ATP. Esempi di bersagli: cicline, p53, IκB. I peptidi finiscono anche su MHC di classe I.</p>
<p>Simili all'ubiquitina: <b>SUMO</b> (localizzazione nucleare e trascrizione), <b>NEDD8</b> (attiva le culline, parte di molte E3), ISG15, FAT10. Una <b>singola</b> ubiquitina di solito non degrada: segnala, per esempio, l'endocitosi.</p>` },
      { id: 'trappole', titolo: 'Trappole e correzioni alle slide', html: `
<div class="errata"><b>Slide unità 3, pp. 146-147 (quiz 6)</b>: per CACUUUGUGAAUGAGAUGCGAUAAG… la risposta data è 2, leggendo a triplette <i>dalla prima base</i>. Ma la cornice parte dall'AUG, e il <b>primo AUG</b> è alla base 11 (CACUUUGUGA<b>AUG</b>AGA…): da lì si leggono 7 codoni completi senza incontrare uno stop. E «7» è tra le opzioni. Con la regola della scansione la risposta corretta è <b>7</b>, non 2.</div>
<div class="errata"><b>Slide unità 3, p. 172</b>: dice che i prioni trasmettono «informazioni genetiche». Trasmettono un'informazione <b>conformazionale</b>: la sequenza di PrP non cambia.</div>
<ul><li>«Degenerato» e «ambiguo» non sono sinonimi: il codice è degenerato ma non ambiguo.</li><li>Il codone di stop non codifica un amminoacido: non contarlo.</li><li>Anticodone e codone sono antiparalleli: per 5'-AUG-3' l'anticodone è 3'-UAC-5', cioè 5'-CAU-3'.</li></ul>` },
    ],
    mappa: `flowchart TD
  M["mRNA"]:::base --> R["Ribosoma<br/>siti A, P, E"]:::chiave
  C["Codice genetico<br/>64 codoni"] --> R
  S["Sintetasi"] --> T["tRNA carico"] --> R
  R --> F["Inizio, allungamento,<br/>terminazione"]
  F --> P["Catena polipeptidica"]:::base
  P --> CH["Chaperon<br/>Hsp70, chaperonine"]:::chiave
  CH --> N["Proteina nativa"]:::base
  CH --> X["Mal ripiegata"]
  X --> A["Amiloide, prioni"]
  X --> U["Ubiquitina E1, E2, E3"]:::chiave
  N --> U
  U --> PR["Proteasoma"]
  click C "#/arg/traduzione/teoria/codice"
  click R "#/arg/traduzione/teoria/attori"
  click F "#/arg/traduzione/teoria/fasi"
  click CH "#/arg/traduzione/teoria/folding"
  click A "#/arg/traduzione/teoria/malattie"
  click U "#/arg/traduzione/teoria/degradazione"` + BIO.STILE,
    svolti: [
      { id: 'td-s01', titolo: 'Quanti amminoacidi?', tipo: 'Cornice di lettura', testo: 'Quanti amminoacidi produce 5\'-GCAUGGCUCCGUUCUAAGG-3\' ?',
        passi: [{ t: 'Trova il primo AUG', h: 'GC<b>AUG</b>… : la cornice parte da lì, non dalla prima base.' }, { t: 'Leggi a triplette', h: 'AUG · GCU · CCG · UUC · <b>UAA</b>' }, { t: 'Fermati allo stop', h: 'UAA non aggiunge amminoacidi.' }], risultato: '4 amminoacidi', verifica: () => [['aa', traduci('GCAUGGCUCCGUUCUAAGG').n, 4]] },
      { id: 'td-s02', titolo: 'Il quesito ambiguo delle slide', tipo: 'Cornice di lettura', testo: 'Riprendi la sequenza del quiz 6 delle slide: CACUUUGUGAAUGAGAUGCGAUAAGAAAACCUC. Perché 2 e 7 sono entrambe risposte «sensate», e quale scegli?',
        errata: 'La soluzione riportata nelle slide è 2; applicando la scansione dal 5\' è 7.',
        passi: [{ t: 'Lettura delle slide', h: 'Dividendo dalla prima base: CAC-UUU-GUG-AAU-GAG-AUG-CGA-UAA. Da AUG allo stop: Met-Arg, cioè 2.' }, { t: 'Lettura con la scansione', h: 'Il primo AUG è alla base 11: AUG-AGA-UGC-GAU-AAG-AAA-ACC-UC. Sono 7 codoni completi e nessuno stop.' }, { t: 'Quale regola vale', h: 'Il ribosoma non divide l\'mRNA in triplette dall\'inizio: cerca l\'AUG. All\'esame usa questa regola.' }], risultato: '7 (senza codone di stop)', verifica: () => [['aa', traduci('CACUUUGUGAAUGAGAUGCGAUAAGAAAACCUC').n, 7], ['posizione AUG', 'CACUUUGUGAAUGAGAUGCGAUAAGAAAACCUC'.indexOf('AUG') + 1, 11]] },
      { id: 'td-s03', titolo: 'Quanta energia costa?', tipo: 'Traduzione', testo: 'Quanti legami ad alta energia servono, circa, per aggiungere un amminoacido alla catena?',
        passi: [{ t: 'Caricare il tRNA', h: 'ATP → AMP + PPi: equivale a 2 legami.' }, { t: 'Ingresso nel sito A', h: '1 GTP.' }, { t: 'Traslocazione', h: '1 GTP.' }], risultato: 'Circa 4 legami ad alta energia per amminoacido', verifica: () => [['legami', 2 + 1 + 1, 4]] },
    ],
    interattivi: [
      { id: 'td-i01', titolo: 'Traduci dal primo AUG', tipo: 'Cornice di lettura',
        genera: () => { const n = rnd(2, 6); return { s: scegli(['GC', 'CCG', 'G', 'ACGGC', 'CUCC']) + 'AUG' + Array.from({ length: n }, () => scegli(SENSO)).join('') + scegli(STOP) + scegli(['GCC', 'AGG', 'CUCU']) }; },
        testo: v => `Quanti amminoacidi ha il peptide prodotto da 5'-${v.s}-3'?`,
        risposte: [{ nome: 'Amminoacidi', unita: 'aa', calc: v => traduci(v.s).n, tol: 0 }],
        soluzione: v => `Dal primo AUG: ${v.s.slice(v.s.indexOf('AUG')).match(/.{3}/g).slice(0, traduci(v.s).n + 1).join(' · ')} (l'ultimo è lo stop e non si conta).` },
      { id: 'td-i02', titolo: 'Dalla proteina all\'mRNA', tipo: 'Codice genetico',
        genera: () => ({ aa: rnd(50, 900, 10) }),
        testo: v => `Una proteina appena tradotta ha ${v.aa} amminoacidi. Quanti nucleotidi è lunga la regione codificante, contando il codone di stop?`,
        risposte: [{ nome: 'Nucleotidi', unita: 'nt', calc: v => 3 * (v.aa + 1), tol: 0.00001 }],
        soluzione: v => `3 · (${v.aa} + 1) = ${3 * (v.aa + 1)}.` },
    ],
    quiz: quiz([
      ['«Il codice genetico è degenerato» significa che:', ['più codoni possono indicare lo stesso amminoacido', 'uno stesso codone può indicare più amminoacidi diversi', 'i codoni si sovrappongono', 'cambia da una specie all\'altra', 'contiene codoni senza significato'], 'Se un codone indicasse più amminoacidi sarebbe ambiguo, e non lo è.'],
      ['Chi garantisce che un tRNA porti l\'amminoacido giusto?', ['L\'amminoacil-tRNA sintetasi', 'La peptidil-transferasi', 'La subunità minore del ribosoma', 'Il fattore eIF2', 'La RNA polimerasi III'], 'Il ribosoma verifica solo l\'appaiamento codone-anticodone: un tRNA caricato male verrebbe usato lo stesso.'],
      ['L\'attività peptidil-transferasica appartiene:', ['all\'rRNA della subunità maggiore', 'a una proteina della subunità minore', 'all\'mRNA', 'al fattore di rilascio', 'al tRNA nel sito E'], 'Il ribosoma è un ribozima.'],
      ['Negli eucarioti la subunità ribosomiale minore si aggancia inizialmente:', ['al cappuccio 5\'', 'alla sequenza di Shine-Dalgarno', 'alla coda poli-A', 'al codone di stop', 'alla TATA box'], 'Poi scansiona la 5\' UTR fino all\'AUG. Shine-Dalgarno è dei batteri.'],
      ['Che cosa riconosce un codone di stop?', ['Un fattore di rilascio', 'Un tRNA senza amminoacido', 'La sintetasi della metionina', 'La subunità maggiore', 'La poli(A) polimerasi'], 'È una proteina che imita la forma di un tRNA e fa idrolizzare il legame con la catena.'],
      ['In quale sito entra l\'amminoacil-tRNA durante l\'allungamento?', ['A', 'P', 'E', 'Nel sito allosterico', 'Nel canale di uscita'], 'Fa eccezione il tRNA iniziatore, che si trova subito nel sito P.'],
      ['Gli esperimenti di Anfinsen sulla ribonucleasi dimostrarono che:', ['la sequenza contiene l\'informazione per il ripiegamento', 'ogni proteina ha bisogno di un chaperon per ripiegarsi bene', 'la denaturazione rompe i legami peptidici', 'il DNA è il materiale genetico', 'l\'RNA può essere catalitico'], 'Tolto il denaturante, la proteina riacquistava da sola struttura e attività.'],
      ['I chaperon Hsp70 riconoscono soprattutto:', ['tratti idrofobici esposti', 'catene di ubiquitina', 'zuccheri ricchi di mannosio', 'code poli-A', 'regioni ricche di lisina'], 'In una proteina ben ripiegata i tratti idrofobici sono nascosti all\'interno.'],
      ['Come si propaga un prione?', ['Induce la proteina normale ad assumere la sua conformazione', 'Codifica una trascrittasi inversa', 'Si integra nel genoma dei neuroni', 'Muta il gene della proteina normale nelle cellule infettate dell\'ospite', 'Si replica nei lisosomi con un RNA proprio'], 'Cambia la forma, non la sequenza: non c\'è acido nucleico.'],
      ['Quale componente dà specificità di substrato all\'ubiquitinazione?', ['E3', 'E1', 'E2', 'Il cappuccio 19S', 'SUMO'], 'Esistono pochissime E1, alcune decine di E2 e centinaia di E3.'],
      ['Che fine fa l\'ubiquitina quando la proteina entra nel proteasoma?', ['Viene staccata e riciclata', 'Viene degradata con la proteina', 'Resta legata ai peptidi', 'Viene secreta', 'Diventa un chaperon'], 'Il cappuccio 19S contiene enzimi deubiquitinanti.'],
      ['Il nonsense-mediated decay elimina mRNA con:', ['un codone di stop prematuro', 'una coda poli-A troppo lunga', 'due cappucci', 'nessun codone di stop', 'troppi codoni AUG'], 'Così si evita di produrre proteine tronche. Senza stop interviene il nonstop decay.'],
      ['Un mRNA contiene …UAC UGG… e una mutazione cambia UGG in UGA. L\'effetto è:', ['nonsenso', 'silente', 'missenso', 'frameshift', 'nessuno, per la degenerazione del codice'], 'UGG codifica il triptofano, UGA è uno stop: la proteina si interrompe.'],
    ]),
    completa: completa([
      ['I codoni che specificano un amminoacido sono ____ su 64.', ['61', 'sessantuno']],
      ['Il codone di inizio AUG codifica l\'amminoacido ____.', ['metionina', 'Met']],
      ['La flessibilità nell\'appaiamento della terza base del codone si chiama ____.', ['vacillamento', 'wobble', 'oscillazione', 'tentennamento']],
      ['Più ribosomi che traducono lo stesso mRNA formano un ____.', ['poliribosoma', 'polisoma']],
      ['Lo spostamento del ribosoma di un codone lungo l\'mRNA si chiama ____.', 'traslocazione'],
      ['Le proteine che assistono il ripiegamento di altre proteine si chiamano ____ molecolari.', ['chaperon', 'chaperoni', 'chaperone', 'chaperones']],
      ['Il complesso a barile che degrada le proteine ubiquitinate è il ____.', ['proteasoma', 'proteasoma 26S']],
      ['L\'ubiquitina si lega al gruppo laterale di una ____ della proteina bersaglio.', ['lisina', 'Lys']],
      ['Nella malattia di Parkinson si accumula la proteina ____.', ['α-sinucleina', 'sinucleina', 'alfa sinucleina']],
    ]),
    aperte: aperte([
      ['Come si assicura la cellula che la sequenza dell\'mRNA diventi la proteina corretta?', ['Sintetasi con proofreading', 'Appaiamento codone-anticodone', 'Cornice fissata dall\'AUG', 'Controllo con GTP', 'Decay degli mRNA difettosi'], 'Le amminoacil-tRNA sintetasi abbinano amminoacido e tRNA e correggono gli errori. Nel ribosoma la subunità minore controlla l\'appaiamento tra codone e anticodone; l\'idrolisi del GTP dà il tempo di scartare i tRNA sbagliati. Il primo AUG fissa la cornice. Gli mRNA con stop prematuri o mancanti vengono eliminati.'],
      ['Descrivi il percorso di una proteina destinata al proteasoma.', ['E1 con ATP', 'E2', 'E3 riconosce il bersaglio', 'Catena su lisina', '19S srotola, 20S taglia'], 'E1 attiva l\'ubiquitina con ATP e la passa a E2. E3 riconosce la proteina e fa trasferire l\'ubiquitina su una sua lisina; si forma una catena di almeno quattro unità. Il cappuccio 19S la riconosce, stacca e ricicla le ubiquitine e srotola la proteina con ATP; il nucleo 20S la taglia in peptidi.'],
    ]),
    carte: carte([
      ['Codoni di stop', 'UAA, UAG, UGA'],
      ['Estremità 3\' del tRNA', 'CCA: lì si lega l\'amminoacido'],
      ['Siti del ribosoma', 'A: ingresso · P: catena nascente · E: uscita'],
      ['Shine-Dalgarno e Kozak', 'Segnale di inizio nei batteri · contesto dell\'AUG negli eucarioti'],
      ['eIF2-GTP', 'Porta il tRNA iniziatore sulla subunità 40S'],
      ['eEF1A ed eEF2', 'Portano il tRNA nel sito A · spostano il ribosoma'],
      ['Poliribosoma', 'Più ribosomi sullo stesso mRNA'],
      ['Tetracicline ed eritromicina', 'Bloccano il sito A · il canale di uscita del ribosoma batterico'],
      ['Paradosso di Levinthal', 'Le conformazioni possibili sono troppe: il ripiegamento segue vie preferenziali'],
      ['Chaperonine', 'Camere a barile: GroEL/GroES, Hsp60, TRiC/CCT'],
      ['Alzheimer', 'β-amiloide extracellulare e tau iperfosforilata'],
      ['PrPC e PrPSc', 'Forma normale · forma patologica, ricca di foglietti β'],
      ['E1, E2, E3', 'Attiva · trasporta · riconosce il bersaglio'],
      ['Proteasoma 26S', '20S catalitico + cappucci 19S'],
      ['SUMO e NEDD8', 'Regolano proteine nucleari · attivano le culline'],
      ['Taglio proteolitico', 'Attiva precursori, per esempio proinsulina → insulina + peptide C'],
    ]),
  };
})();
