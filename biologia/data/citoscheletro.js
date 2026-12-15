// UNITÀ 5 (parte 4): citoscheletro
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('ci');
  BIO.contenuti.citoscheletro = {
    teoria: [
      { id: 'quadro', titolo: 'I tre filamenti a confronto', html: `
<table class="tab"><tr><th></th><th>Microtubuli</th><th>Actina</th><th>Intermedi</th></tr>
<tr><td>Diametro</td><td>25 nm</td><td>7 nm</td><td>10 nm</td></tr>
<tr><td>Subunità</td><td>α/β-tubulina</td><td>Actina G</td><td>Proteine fibrose, diverse per tessuto</td></tr>
<tr><td>Nucleotide</td><td>GTP</td><td>ATP</td><td><b>Nessuno</b></td></tr>
<tr><td>Polarità</td><td>Sì</td><td>Sì</td><td><b>No</b></td></tr>
<tr><td>Motori</td><td>Chinesine, dineine</td><td>Miosine</td><td><b>Nessuno</b></td></tr>
<tr><td>Funzione</td><td>Trasporto, fuso, ciglia</td><td>Forma, migrazione, contrazione, citodieresi</td><td>Resistenza meccanica</td></tr></table>` },
      { id: 'microtubuli', titolo: 'Microtubuli', html: `
<p>Cilindri cavi di <b>13 protofilamenti</b>. Estremità <b>più</b>: β-tubulina, cresce in fretta. Estremità <b>meno</b>: ancorata al <b>centrosoma</b>, dove la <b>γ-tubulina</b> (γ-TuRC) fa da stampo.</p>
<p><b>Instabilità dinamica</b>: con il cappuccio di GTP crescono; perso il cappuccio, <b>catastrofe</b>; poi salvataggio.</p>
<p>Centrosoma = 2 <b>centrioli</b> (9 <b>triplette</b>) + materiale pericentriolare.</p>
<p>Farmaci: <b>colchicina e vinblastina</b> impediscono la polimerizzazione, <b>taxolo</b> stabilizza. Entrambi bloccano la mitosi.</p>` },
      { id: 'motori', titolo: 'Motori, ciglia e flagelli', html: `
<p><b>Chinesine</b>: per lo più verso il <b>più</b>, dal centro alla periferia (anterogrado). <b>Dineine</b>: verso il <b>meno</b>, verso il centro (retrogrado). Entrambe usano ATP.</p>
<p>Ciglia e flagelli mobili: <b>assonema 9 + 2</b>. La <b>dineina ciliare</b> fa scorrere le coppie, i collegamenti trasformano lo scorrimento in piegamento. Alla base: <b>corpo basale</b> (9 triplette). Ciglio <b>primario</b>: 9 + 0, immobile, antenna sensoriale.</p>
<p><b>Kartagener</b> (discinesia ciliare primaria): infezioni respiratorie, sterilità maschile, spesso situs inversus.</p>` },
      { id: 'actina', titolo: 'Actina, Rho e migrazione', html: `
<p>Actina G (ATP) → actina F, due filamenti avvolti. <b>Arp2/3</b>: reti <b>ramificate</b> (70°), lamellipodi. <b>Formine</b>: filamenti <b>lunghi</b>.</p>
<table class="tab"><tr><th>GTPasi</th><th>Struttura</th></tr><tr><td><b>Rac</b></td><td>Lamellipodi</td></tr><tr><td><b>Cdc42</b></td><td>Filopodi</td></tr><tr><td><b>Rho</b></td><td>Fibre da stress, contrazione</td></tr></table>
<p>Migrazione: protrusione → adesione → contrazione → distacco della coda. Neutrofilo: Rac e Cdc42 davanti, Rho dietro.</p>` },
      { id: 'muscolo', titolo: 'Miosine, sarcomero e distrofina', html: `
<p>Miosina I (una testa), <b>II</b> (contrazione, citodieresi), V (trasporto). Quasi tutte vanno verso il <b>più</b> dell'actina.</p>
<p><b>Sarcomero</b>: da una linea <b>Z</b> all'altra. Nella contrazione i filamenti <b>scorrono</b> e <b>non si accorciano</b>.</p>
<p>Innesco: <b>Ca²⁺</b> → <b>troponina</b> → si sposta la <b>tropomiosina</b> → siti liberi per la miosina. L'<b>ATP serve a staccare</b> la testa dall'actina: senza ATP, rigor mortis.</p>
<p><b>Distrofina</b>: collega l'actina alla matrice. Assente → <b>Duchenne</b> (recessiva legata all'X); accorciata ma in parte funzionante → <b>Becker</b>.</p>` },
      { id: 'intermedi', titolo: 'Filamenti intermedi e LINC', html: `
<p>Dimero a spirale → tetramero <b>antiparallelo</b> (quindi non polarizzato) → corda.</p>
<table class="tab"><tr><th>Proteina</th><th>Dove</th></tr><tr><td>Cheratine</td><td>Epiteli (desmosomi, emidesmosomi)</td></tr><tr><td>Vimentina</td><td>Fibroblasti</td></tr><tr><td>Desmina</td><td>Muscolo</td></tr><tr><td>Neurofilamenti</td><td>Neuroni</td></tr><tr><td>Lamine</td><td>Nucleo, in quasi tutte le cellule</td></tr></table>
<p>Cheratine mutate → <b>epidermolisi bollosa semplice</b>. Lamina A → laminopatie, <b>progeria</b>. In mitosi <b>Cdk1</b> fosforila le lamine e la lamina si scioglie.</p>
<p><b>LINC</b>: proteine <b>SUN</b> (membrana interna, legano la lamina) + <b>KASH</b>/nesprine (esterna, legano il citoscheletro). Trasmette le forze fino alla cromatina.</p>` },
      { id: 'trappole', titolo: 'Trappole tipiche', html: `<ul>
<li>Tubulina con <b>GTP</b>, actina con <b>ATP</b>.</li><li>Centrioli e corpi basali: 9 triplette, nessun microtubulo centrale. Assonema: 9 <b>coppie</b> + 2.</li><li>I flagelli batterici non c'entrano: sono di flagellina e ruotano.</li><li>Anche il taxolo, che <i>stabilizza</i>, blocca la mitosi: il fuso ha bisogno di microtubuli dinamici.</li></ul>` },
    ],
    mappa: `flowchart TD
  C["Citoscheletro"]:::base --> M["Microtubuli<br/>GTP, 25 nm"]:::chiave
  C --> A["Actina<br/>ATP, 7 nm"]:::chiave
  C --> I["Filamenti intermedi<br/>10 nm, non polari"]:::chiave
  M --> K["Chinesine e dineine"]
  M --> CE["Centrosoma, fuso"]
  K --> CI["Ciglia 9+2"]
  A --> R["Rac, Cdc42, Rho<br/>migrazione"]
  A --> MY["Miosine, sarcomero"]
  MY --> D["Distrofina, Duchenne"]
  I --> CH["Cheratine"]
  I --> L["Lamine"]
  L --> LI["Complesso LINC"]
  click C "#/arg/citoscheletro/teoria/quadro"
  click M "#/arg/citoscheletro/teoria/microtubuli"
  click K "#/arg/citoscheletro/teoria/motori"
  click A "#/arg/citoscheletro/teoria/actina"
  click MY "#/arg/citoscheletro/teoria/muscolo"
  click I "#/arg/citoscheletro/teoria/intermedi"` + BIO.STILE,
    svolti: [
      { id: 'ci-s01', titolo: 'Colchicina o taxolo?', tipo: 'Ragionamento', testo: 'Un farmaco A scioglie i microtubuli, un farmaco B li rende stabilissimi. Perché entrambi fermano la mitosi nello stesso punto?',
        passi: [{ t: 'Cosa serve al fuso', h: 'Microtubuli che crescono e si accorciano per trovare i cinetocori e metterli in tensione.' }, { t: 'Effetto di A e di B', h: 'A: niente fuso. B: fuso rigido. In entrambi i casi gli agganci non sono corretti.' }, { t: 'Chi ferma il ciclo', h: 'Il checkpoint del fuso tiene spento APC/C-Cdc20.' }], risultato: 'Arresto prima dell\'anafase, per il checkpoint del fuso' },
      { id: 'ci-s02', titolo: 'Duchenne o Becker?', tipo: 'Ragionamento', testo: 'Due delezioni nel gene della distrofina: una toglie 300 nt codificanti, l\'altra 301. Quale dà probabilmente la forma più grave?',
        passi: [{ t: 'Multiplo di 3?', h: '300 / 3 = 100: perde 100 amminoacidi ma conserva la cornice.' }, { t: 'E 301', h: 'Non è multiplo di 3: frameshift, presto uno stop, proteina tronca o assente.' }], risultato: '301 nt: Duchenne. 300 nt: più probabile Becker', verifica: () => [['resto 300', 300 % 3 + 1, 1], ['resto 301', 301 % 3, 1]] },
    ],
    quiz: quiz([
      ['Quali filamenti NON hanno polarità né motori?', ['Filamenti intermedi', 'Microtubuli', 'Microfilamenti di actina', 'Filamenti spessi di miosina', 'Assonemi'], 'Il tetramero è antiparallelo, quindi le due estremità sono uguali.'],
      ['Una vescicola viaggia dal corpo cellulare del neurone alla sinapsi trainata da:', ['chinesina', 'dineina', 'miosina II', 'tropomiosina', 'integrina'], 'Trasporto anterogrado, verso l\'estremità più.'],
      ['Che cosa provoca la catastrofe di un microtubulo?', ['La perdita del cappuccio di GTP', 'L\'aggiunta di tubulina con GTP', 'Il legame della γ-tubulina', 'L\'idrolisi di ATP da parte dell\'actina', 'Il legame del taxolo'], 'I protofilamenti con GDP si incurvano e il microtubulo si accorcia di colpo.'],
      ['La nucleazione dei microtubuli nel centrosoma dipende da:', ['complesso ad anello della γ-tubulina', 'complesso Arp2/3', 'formine', 'centrioli con 9 + 2 microtubuli', 'lamina A'], 'Arp2/3 e formine nucleano l\'actina.'],
      ['La struttura interna di un flagello eucariotico mobile è:', ['9 coppie periferiche e 2 microtubuli centrali', '9 triplette e nessun microtubulo centrale', '13 coppie', '9 coppie senza microtubuli centrali', '2 triplette e 9 coppie centrali'], '9 triplette è la struttura di centrioli e corpi basali; 9 + 0 quella del ciglio primario.'],
      ['Quale GTPasi induce la formazione di lamellipodi?', ['Rac', 'Rho', 'Cdc42', 'Ran', 'Rab'], 'Attraverso Arp2/3. Cdc42 → filopodi, Rho → fibre da stress.'],
      ['Durante la contrazione del sarcomero:', ['i filamenti scorrono senza cambiare lunghezza', 'i filamenti di actina si accorciano per depolimerizzazione', 'i filamenti di miosina si accorciano', 'le linee Z si allontanano', 'la tropomiosina si depolimerizza'], 'È la teoria dello scorrimento dei filamenti.'],
      ['A che cosa si lega il Ca²⁺ per avviare la contrazione del muscolo scheletrico?', ['Troponina', 'Tropomiosina', 'Testa della miosina', 'Distrofina', 'Linea Z'], 'La troponina sposta poi la tropomiosina e scopre i siti sull\'actina.'],
      ['Nel ciclo della miosina, il legame dell\'ATP causa:', ['il distacco della testa dall\'actina', 'il colpo di potenza', 'l\'apertura dei canali del Ca²⁺', 'l\'accorciamento dell\'actina', 'il legame alla troponina'], 'Senza ATP le teste restano attaccate: rigor mortis.'],
      ['Mutazioni delle cheratine della cute causano:', ['epidermolisi bollosa semplice', 'progeria', 'distrofia di Duchenne', 'sindrome di Kartagener', 'pemfigo volgare'], 'Il pemfigo è autoimmune e colpisce le desmogleine, non le cheratine.'],
      ['Il complesso LINC collega:', ['citoscheletro e lamina nucleare', 'mitocondri e RE', 'integrine e fibronectina della matrice', 'centrosoma e cinetocore', 'actina e distrofina'], 'SUN sulla membrana nucleare interna, KASH su quella esterna.'],
      ['Infertilità maschile, infezioni respiratorie ricorrenti e situs inversus fanno pensare a un difetto di:', ['dineina ciliare', 'miosina II non muscolare', 'lamina A', 'distrofina', 'chinesina'], 'Sindrome di Kartagener: ciglia e flagelli non battono.'],
    ]),
    completa: completa([
      ['I microtubuli sono formati da dimeri di α e β-____.', ['tubulina']],
      ['L\'alternanza di crescita e accorciamento rapido dei microtubuli si chiama instabilità ____.', 'dinamica'],
      ['I motori che camminano verso l\'estremità meno dei microtubuli sono le ____.', ['dineine', 'dineina']],
      ['La struttura interna di ciglia e flagelli eucariotici si chiama ____.', ['assonema']],
      ['L\'unità contrattile del muscolo striato si chiama ____.', ['sarcomero']],
      ['Il complesso che crea reti ramificate di actina è ____.', ['Arp2/3', 'Arp 2/3', 'Arp2 3']],
      ['La proteina assente nella distrofia muscolare di Duchenne è la ____.', 'distrofina'],
      ['I filamenti intermedi tipici delle cellule epiteliali sono le ____.', ['cheratine', 'cheratina', 'citocheratine']],
      ['Il principale centro organizzatore dei microtubuli nelle cellule animali è il ____.', 'centrosoma'],
    ]),
    aperte: aperte([
      ['Come si muove un neutrofilo verso i batteri?', ['Chemiotassi', 'Rac e Cdc42 davanti', 'Adesione', 'Rho e miosina II dietro', 'Distacco della coda'], 'Le molecole chemiotattiche polarizzano la cellula. Davanti Rac e Cdc42 fanno crescere lamellipodi e filopodi, che si ancorano al substrato. Dietro Rho attiva la miosina II, il corpo si contrae e la coda si stacca. Il ciclo si ripete fino al focolaio.'],
      ['Descrivi gli eventi dalla liberazione del calcio al rilassamento muscolare.', ['Ca²⁺ dal reticolo sarcoplasmatico', 'Troponina e tropomiosina', 'Ciclo delle teste', 'ATP stacca', 'SERCA riporta il calcio'], 'Il Ca²⁺ esce dal reticolo sarcoplasmatico e si lega alla troponina, che sposta la tropomiosina. Le teste di miosina si legano all\'actina, ruotano e la tirano verso il centro; il legame di un nuovo ATP le stacca. Quando la pompa SERCA riporta il Ca²⁺ nel reticolo, la tropomiosina ricopre i siti e il muscolo si rilascia.'],
    ]),
    carte: carte([
      ['Diametri', 'Microtubuli 25 nm, intermedi 10 nm, actina 7 nm'],
      ['Estremità più del microtubulo', 'Cresce in fretta, espone β-tubulina'],
      ['γ-TuRC', 'Anello di γ-tubulina che fa da stampo ai microtubuli'],
      ['Centriolo', 'Cilindro di 9 triplette di microtubuli'],
      ['Colchicina e taxolo', 'Impedisce la polimerizzazione · stabilizza i microtubuli'],
      ['Chinesina e dineina', 'Verso il più, periferia · verso il meno, centro'],
      ['Ciglio primario', '9 + 0, immobile, sensoriale'],
      ['Arp2/3 e formine', 'Actina ramificata · filamenti lunghi'],
      ['Rac, Cdc42, Rho', 'Lamellipodi · filopodi · fibre da stress'],
      ['Miosina II', 'Contrazione muscolare e anello contrattile'],
      ['Troponina e tropomiosina', 'Lega il Ca²⁺ · copre i siti per la miosina sull\'actina'],
      ['Duchenne e Becker', 'Distrofina assente · accorciata ma in parte funzionante'],
      ['Vimentina, desmina, neurofilamenti', 'Fibroblasti · muscolo · neuroni'],
      ['Progeria di Hutchinson-Gilford', 'Mutazione della lamina A'],
      ['SUN e KASH', 'Membrana nucleare interna · esterna (complesso LINC)'],
    ]),
  };
})();
