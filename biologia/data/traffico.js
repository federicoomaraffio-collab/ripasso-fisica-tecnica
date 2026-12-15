// UNITÀ 5 (parte 3): reticolo, Golgi, vescicole, endocitosi, lisosomi, autofagia
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('tf');
  BIO.contenuti.traffico = {
    teoria: [
      { id: 're', titolo: 'Reticolo endoplasmatico', html: `
<table class="tab"><tr><th>Ruvido</th><th>Liscio</th></tr><tr><td>Ribosomi: proteine di membrana, secrete, di RE, Golgi e lisosomi. Abbondante in plasmacellule, pancreas</td><td>Lipidi, steroidi, <b>detossificazione</b> (citocromo P450), deposito di <b>Ca²⁺</b> (reticolo sarcoplasmatico)</td></tr></table>
<p><b>Ingresso co-traduzionale</b>: peptide segnale → <b>SRP</b> (RNA + proteine) rallenta la traduzione → recettore di SRP → <b>traslocone Sec61</b> → la peptidasi del segnale taglia. SRP e il suo recettore usano <b>GTP</b>.</p>
<p>Proteina solubile: passa tutta. Proteina di membrana: una <b>sequenza di stop</b> idrofobica esce di lato dal traslocone e resta nel doppio strato.</p>` },
      { id: 'qualita', titolo: 'Glicosilazione e controllo di qualità', html: `
<p><b>N-glicosilazione</b>: 14 zuccheri trasferiti <b>in blocco</b> dal <b>dolicolo</b> all'<b>asparagina</b> di Asn-X-Ser/Thr.</p>
<p><b>Calnexina</b> (di membrana) e <b>calreticulina</b> (solubile) trattengono le proteine con <b>un glucosio</b>. Tolto quello, se la proteina non è a posto il sensore <b>UGGT</b> ne rimette uno e il ciclo ricomincia. Altri aiuti: BiP, proteina disolfuro isomerasi.</p>
<p><b>ERAD</b>: la proteina irrecuperabile torna nel <b>citosol</b> → ubiquitina → proteasoma. È la sorte di CFTR ΔF508.</p>
<p><b>UPR</b>: troppe proteine mal ripiegate sequestrano BiP e attivano <b>IRE1, PERK, ATF6</b> → meno traduzione, più chaperon, RE più grande; se non basta, apoptosi.</p>` },
      { id: 'golgi', titolo: 'Golgi e secrezione', html: `
<p>Faccia <b>cis</b> (arrivo dal RE) → mediale → <b>trans</b> (partenza). Rimaneggia gli N-zuccheri, fa la <b>O-glicosilazione</b> (Ser, Thr), aggiunge il <b>mannosio-6-fosfato</b>. Il <b>trans-Golgi network</b> smista.</p>
<p><b>Secrezione costitutiva</b>: continua, in tutte le cellule, via predefinita. <b>Regolata</b>: granuli che aspettano un segnale, di solito <b>Ca²⁺</b> (insulina, neurotrasmettitori).</p>` },
      { id: 'vescicole', titolo: 'Vescicole: rivestimento, attracco, fusione', html: `
<table class="tab"><tr><th>Rivestimento</th><th>Percorso</th><th>GTPasi</th></tr>
<tr><td><b>COPII</b></td><td>RE → Golgi</td><td>Sar1</td></tr><tr><td><b>COPI</b></td><td>Golgi → RE (KDEL)</td><td>ARF</td></tr><tr><td><b>Clatrina</b></td><td>Membrana plasmatica o TGN → endosomi</td><td>ARF nel TGN; <b>dinamina</b> per staccare</td></tr></table>
<ol><li><b>Rab</b>-GTP: identità e aggancio a distanza.</li><li><b>v-SNARE</b> + <b>t-SNARE</b>: cerniera a quattro eliche che fonde le membrane.</li><li><b>NSF</b> (ATP) con <b>SNAP</b>: separa le SNARE dopo l'uso.</li></ol>
<p>Nelle sinapsi il sensore del Ca²⁺ è la <b>sinaptotagmina</b>. Le tossine <b>botulinica e tetanica</b> tagliano le SNARE.</p>
<p><b>Fosfoinositidi</b>, etichette delle membrane: PI(4,5)P₂ membrana plasmatica, PI(4)P Golgi, PI(3)P endosomi precoci.</p>` },
      { id: 'endocitosi', titolo: 'Endocitosi', html: `
<p><b>Pinocitosi</b>: liquido, non selettiva. <b>Mediata da recettori</b>: fossette di clatrina. <b>Fagocitosi</b>: particelle grandi, pseudopodi di <b>actina</b>. <b>Transcitosi</b>: da un lato all'altro della cellula (IgA).</p>
<table class="tab"><tr><th>Ligando</th><th>Ligando finisce</th><th>Recettore finisce</th></tr>
<tr><td>LDL</td><td>Lisosoma: libera colesterolo</td><td>Riciclato</td></tr><tr><td>Transferrina</td><td>Cede il ferro a pH acido, poi <b>torna fuori</b></td><td>Riciclato</td></tr><tr><td>EGF</td><td>Degradato</td><td><b>Degradato</b>: il segnale si spegne</td></tr></table>
<p><b>Ipercolesterolemia familiare</b>: recettore delle LDL difettoso, aterosclerosi precoce.</p>` },
      { id: 'lisosomi', titolo: 'Lisosomi e malattie da accumulo', html: `
<p>Endosoma precoce (pH circa 6) → tardivo → lisosoma (<b>pH 4,5-5</b>, pompe V). Circa 50 <b>idrolasi acide</b>: fuori, a pH 7,2, sono poco attive.</p>
<p>L'etichetta <b>M6P</b> si aggiunge nel <b>cis-Golgi</b>; il recettore nel trans-Golgi porta gli enzimi agli endosomi.</p>
<table class="tab"><tr><th>Malattia</th><th>Manca</th></tr><tr><td><b>Cellule I</b> (mucolipidosi II)</td><td>La fosfotransferasi: gli enzimi vengono <b>secreti</b></td></tr><tr><td>Tay-Sachs</td><td>Esosaminidasi A: gangliosidi nei neuroni</td></tr><tr><td>Gaucher</td><td>Glucocerebrosidasi</td></tr><tr><td>Pompe</td><td>Maltasi acida: glicogeno</td></tr></table>` },
      { id: 'autofagia', titolo: 'Autofagia', html: `
<p>Degrada pezzi della cellula stessa. Si attiva nel digiuno; la frena <b>mTOR</b>.</p>
<ul><li><b>Macroautofagia</b>: fagoforo → <b>autofagosoma</b> a <b>doppia membrana</b> → lisosoma. Proteine ATG, marcatore <b>LC3</b>.</li><li><b>Microautofagia</b>: si invagina la membrana del lisosoma.</li><li><b>Mediata da chaperon</b>: sequenza KFERQ, Hsc70, LAMP-2A; nessuna vescicola.</li></ul>
<p><b>Mitofagia</b>: mitocondrio senza potenziale → si accumula <b>PINK1</b> → richiama <b>Parkin</b> (E3). Mutate nel Parkinson ereditario.</p>` },
      { id: 'trappole', titolo: 'Trappole tipiche', html: `<ul>
<li>COP<b>II</b> va <b>avanti</b> (RE → Golgi), COP<b>I</b> torna indietro.</li><li>N-glicosilazione: asparagina, inizia nel RE. O-glicosilazione: serina e treonina, nel Golgi.</li><li>Il proteasoma sta nel citosol e nel nucleo: ERAD deve riportare <b>fuori</b> dal RE la proteina.</li><li>SNAP adattatore di NSF e SNAP-25 (una SNARE) sono proteine diverse.</li><li>Autofagosoma: due membrane. Fagosoma: una.</li></ul>` },
    ],
    mappa: `flowchart LR
  RE["RE ruvido<br/>SRP, Sec61"]:::base -->|COPII| G["Golgi<br/>cis verso trans"]:::base
  G -->|COPI, KDEL| RE
  RE --> Q["Controllo qualità<br/>ERAD, UPR"]
  G -->|costitutiva o regolata| PM["Membrana plasmatica"]:::base
  G -->|M6P, clatrina| E["Endosomi"]:::chiave
  PM -->|clatrina, dinamina| E
  E -->|riciclo| PM
  E --> L["Lisosoma<br/>pH 4,5-5"]:::chiave
  A["Autofagosoma<br/>LC3"] --> L
  V["Rab, SNARE, NSF"] --> PM
  click RE "#/arg/traffico/teoria/re"
  click Q "#/arg/traffico/teoria/qualita"
  click G "#/arg/traffico/teoria/golgi"
  click V "#/arg/traffico/teoria/vescicole"
  click E "#/arg/traffico/teoria/endocitosi"
  click L "#/arg/traffico/teoria/lisosomi"
  click A "#/arg/traffico/teoria/autofagia"` + BIO.STILE,
    svolti: [
      { id: 'tf-s01', titolo: 'Dov\'è il guasto?', tipo: 'Ragionamento', testo: 'In un paziente gli enzimi lisosomiali sono normali ma si trovano nel sangue, e i lisosomi sono pieni di materiale non digerito. Cosa non funziona?',
        passi: [{ t: 'Escludi l\'enzima', h: 'Gli enzimi sono attivi e tanti: non è il difetto di un singolo enzima.' }, { t: 'Perché sono fuori', h: 'La secrezione costitutiva è la via predefinita: ci finiscono se manca l\'etichetta per i lisosomi.' }, { t: 'Etichetta', h: 'Manca il mannosio-6-fosfato, quindi la fosfotransferasi del cis-Golgi.' }], risultato: 'Malattia delle cellule I' },
      { id: 'tf-s02', titolo: 'Dentro o fuori?', tipo: 'Topologia', testo: 'Una proteina di membrana ha uno zucchero legato al dominio che sta nel lume del RE. Dove sarà lo zucchero nella membrana plasmatica?',
        passi: [{ t: 'Regola', h: 'Gemmazione e fusione conservano l\'orientamento.' }, { t: 'Segui il lume', h: 'Lume del RE → lume del Golgi → lume della vescicola → esterno.' }], risultato: 'All\'esterno della cellula' },
    ],
    quiz: quiz([
      ['Qual è la funzione di SRP?', ['Portare il ribosoma alla membrana del RE', 'Tagliare il peptide segnale nel lume del RE', 'Ripiegare le proteine nel lume', 'Rivestire le vescicole COPII', 'Fosforilare il mannosio'], 'Riconosce il peptide segnale mentre esce dal ribosoma e rallenta la traduzione.'],
      ['L\'N-glicosilazione avviene sul residuo di:', ['asparagina', 'serina', 'treonina', 'lisina', 'tirosina'], 'Nella sequenza Asn-X-Ser/Thr. Serina e treonina ricevono la O-glicosilazione.'],
      ['La calnexina trattiene nel RE le proteine che hanno:', ['un solo glucosio sull\'oligosaccaride', 'un mannosio-6-fosfato', 'una catena di ubiquitina', 'la sequenza KDEL esposta al C-terminale', 'tre glucosi'], 'È una lectina: riconosce lo zucchero, non la sequenza della proteina.'],
      ['Una proteina solubile residente del RE è finita nel Golgi. Come torna indietro?', ['Con vescicole COPI, grazie al segnale KDEL', 'Con vescicole COPII, grazie a Sar1', 'Con vescicole di clatrina, grazie al M6P', 'Attraverso il traslocone Sec61', 'Non può tornare: viene secreta'], 'Il recettore KDEL la riconosce nel Golgi.'],
      ['Quale proteina separa i complessi SNARE dopo la fusione?', ['NSF', 'Dinamina', 'Rab', 'Sinaptotagmina', 'Clatrina'], 'È un\'ATPasi che lavora con le proteine adattatrici SNAP.'],
      ['La tossina botulinica causa paralisi perché:', ['taglia le SNARE neuronali', 'blocca i canali del Na⁺', 'inibisce l\'acetilcolinesterasi', 'attiva permanentemente Gₛ', 'distrugge la mielina'], 'L\'acetilcolina non viene rilasciata alla giunzione neuromuscolare.'],
      ['Che cosa succede alla transferrina dopo l\'endocitosi?', ['Cede il ferro e torna fuori dalla cellula', 'Viene degradata nel lisosoma insieme al ferro', 'Passa nel nucleo', 'Viene secreta dal lato opposto', 'Resta per sempre nell\'endosoma'], 'A pH acido il ferro si stacca, ma la proteina resta legata al recettore e torna in superficie.'],
      ['Perché la rottura di un lisosoma non distrugge subito la cellula?', ['Le idrolasi sono poco attive al pH del citosol', 'Le idrolasi vengono subito secrete', 'Nel citosol non ci sono substrati', 'Il proteasoma le attiva', 'Le idrolasi restano legate alla membrana rotta'], 'Lavorano a pH 4,5-5; il citosol è a circa 7,2.'],
      ['Nella malattia di Tay-Sachs manca:', ['l\'esosaminidasi A', 'la glucocerebrosidasi', 'la maltasi acida', 'la fosfotransferasi del M6P', 'il recettore delle LDL'], 'Si accumulano gangliosidi nei neuroni.'],
      ['Quale struttura è delimitata da due membrane?', ['Autofagosoma', 'Fagosoma', 'Lisosoma', 'Endosoma precoce', 'Perossisoma'], 'Nasce dal fagoforo, una coppa che si chiude attorno al citoplasma.'],
      ['Nella mitofagia, l\'accumulo di PINK1 sul mitocondrio:', ['richiama la ubiquitina ligasi Parkin', 'avvia la fusione dei mitocondri', 'aumenta il potenziale di membrana', 'attiva mTOR', 'apre il traslocone Sec61'], 'In un mitocondrio sano PINK1 viene importata e degradata.'],
      ['Quale risposta scatta quando nel RE si accumulano proteine mal ripiegate?', ['UPR', 'NHEJ', 'ciclo lisogenico', 'transcitosi', 'secrezione regolata'], 'IRE1, PERK e ATF6 riducono la traduzione e aumentano i chaperon.'],
      ['Le vescicole COPII trasportano il carico:', ['dal RE al Golgi', 'dal Golgi al RE', 'dalla membrana plasmatica agli endosomi', 'dal trans-Golgi ai lisosomi', 'dall\'endosoma alla membrana plasmatica'], 'Sono reclutate dalla GTPasi Sar1.'],
    ]),
    completa: completa([
      ['Il canale proteico che fa entrare le proteine nel RE si chiama ____.', ['traslocone', 'Sec61', 'traslocone Sec61', 'traslocatore']],
      ['Il lipide su cui si costruisce l\'oligosaccaride per la N-glicosilazione è il ____.', ['dolicolo', 'dolicolfosfato']],
      ['La degradazione nel citosol delle proteine mal ripiegate del RE ha sigla ____.', 'ERAD'],
      ['La faccia del Golgi che riceve le vescicole dal RE è detta ____.', 'cis'],
      ['La GTPasi che stacca le vescicole rivestite di clatrina è la ____.', 'dinamina'],
      ['Le piccole GTPasi che danno identità ai compartimenti e guidano l\'attracco sono le proteine ____.', 'Rab'],
      ['L\'etichetta che manda gli enzimi ai lisosomi è il ____-6-fosfato.', 'mannosio'],
      ['Il passaggio di materiale da un lato all\'altro di una cellula, dentro vescicole, si chiama ____.', ['transcitosi', 'trancitosi']],
      ['La chinasi che inibisce l\'autofagia quando i nutrienti abbondano è ____.', ['mTOR', 'mTORC1']],
      ['La secrezione continua, che non richiede segnali, è detta ____.', 'costitutiva'],
    ]),
    aperte: aperte([
      ['Segui l\'insulina dalla sintesi alla secrezione.', ['Peptide segnale, SRP, Sec61', 'Ponti disolfuro nel RE', 'COPII', 'Granuli e taglio della proinsulina', 'Ca²⁺ ed esocitosi'], 'Il peptide segnale porta il ribosoma al RE, la catena entra dal traslocone e il segnale viene tagliato. Nel lume si formano i ponti disolfuro. Vescicole COPII la portano al Golgi; nel trans-Golgi finisce in granuli dove la proinsulina è tagliata in insulina e peptide C. Quando sale la glicemia aumenta il Ca²⁺ e i granuli si fondono con la membrana tramite le SNARE.'],
      ['Perché nella fibrosi cistica una proteina «quasi buona» non arriva in membrana?', ['ΔF508', 'Controllo di qualità', 'ERAD', 'Correttori e potenziatori'], 'La CFTR ΔF508 potrebbe in parte funzionare, ma si ripiega lentamente e non supera il controllo di qualità del RE: viene riportata nel citosol, ubiquitinata e degradata (ERAD). I correttori ne aiutano il ripiegamento, i potenziatori ne aumentano l\'apertura una volta in membrana.'],
    ]),
    carte: carte([
      ['SRP', 'Particella di RNA e proteine che riconosce il peptide segnale'],
      ['BiP', 'Chaperon Hsp70 del lume del RE'],
      ['UGGT', 'Sensore: rimette un glucosio alle proteine non ripiegate'],
      ['UPR', 'Risposta allo stress del RE: IRE1, PERK, ATF6'],
      ['COPII, COPI, clatrina', 'RE → Golgi · Golgi → RE · membrana o TGN → endosomi'],
      ['v-SNARE e t-SNARE', 'Sulla vescicola · sul bersaglio'],
      ['Sinaptotagmina', 'Sensore del Ca²⁺ nelle sinapsi'],
      ['PI(4,5)P₂ e PI(3)P', 'Membrana plasmatica · endosomi precoci'],
      ['Recettore delle LDL', 'Difettoso nell\'ipercolesterolemia familiare'],
      ['Malattia delle cellule I', 'Manca la fosfotransferasi: niente M6P, enzimi secreti'],
      ['Gaucher e Pompe', 'Glucocerebrosidasi · maltasi acida (glicogeno)'],
      ['Corpi multivescicolari', 'Endosomi con vescicole interne: proteine di membrana da degradare'],
      ['Opsonizzazione', 'Rivestimento con anticorpi o complemento che facilita la fagocitosi'],
      ['LC3', 'Marcatore dell\'autofagosoma'],
      ['KFERQ e LAMP-2A', 'Segnale e recettore dell\'autofagia mediata da chaperon'],
      ['PINK1 e Parkin', 'Mitofagia; mutate nel Parkinson ereditario'],
    ]),
  };
})();
