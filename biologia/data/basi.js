// UNITÀ 1: Basi dell'organizzazione biologica e molecolare della vita
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('ba');
  BIO.contenuti.basi = {
    teoria: [
      { id: 'vita', titolo: 'Albero della vita e teoria cellulare', html: `
<p>Il confronto dell'<b>RNA ribosomiale</b> divide i viventi in tre <b>domini</b>: Batteri, Archei, Eucarioti. Batteri e Archei sono procarioti (niente nucleo), ma gli <b>Archei sono più vicini agli eucarioti</b> per trascrizione e istoni.</p>
<p><b>Teoria cellulare</b> (Schleiden, Schwann, Virchow): tutti gli organismi sono fatti di cellule; la cellula è l'unità strutturale e funzionale della vita; ogni cellula deriva da un'altra cellula (<i>omnis cellula e cellula</i>).</p>
<p>Il vivente si riconosce dalla <b>combinazione</b> di organizzazione, metabolismo, omeostasi, crescita, riproduzione, risposta agli stimoli ed evoluzione. Nessuna proprietà basta da sola.</p>` },
      { id: 'virus', titolo: 'Virus', html: `
<p>Non sono cellule: hanno un genoma (DNA <b>o</b> RNA) dentro un <b>capside</b> proteico, a volte con un <b>pericapside</b> (envelope) preso dalla membrana dell'ospite. Senza ribosomi né metabolismo sono <b>parassiti endocellulari obbligati</b>. Il recettore che riconoscono decide il <b>tropismo</b> (HIV → CD4 dei linfociti T helper).</p>
<table class="tab"><tr><th>Fago</th><th>Cosa succede</th></tr>
<tr><td>Ciclo litico</td><td>Replicazione immediata, la cellula scoppia e libera i virioni</td></tr>
<tr><td>Ciclo lisogenico</td><td>Il genoma si integra come <b>profago</b> e si copia con il batterio; un danno al DNA può riattivarlo</td></tr></table>
<p>Virus animali: adsorbimento → ingresso → scapsidazione → replicazione → assemblaggio → uscita. I virus <b>nudi</b> escono di solito per lisi, quelli <b>con envelope</b> per gemmazione.</p>
<p><b>Retrovirus</b> (HIV): RNA → DNA con la <b>trascrittasi inversa</b>, poi l'<b>integrasi</b> lo inserisce nel genoma (<b>provirus</b>). La trascrittasi inversa sbaglia spesso: ecco perché nascono in fretta varianti resistenti.</p>` },
      { id: 'procarioti', titolo: 'Cellula procariotica e trasferimento genico', html: `
<p>1-5 µm, DNA circolare nel <b>nucleoide</b>, <b>plasmidi</b> con geni accessori, ribosomi <b>70S</b>, parete di <b>peptidoglicano</b>. Possono avere capsula (contro la fagocitosi), flagelli, pili.</p>
<table class="tab"><tr><th></th><th>Gram +</th><th>Gram −</th></tr>
<tr><td>Peptidoglicano</td><td>Strato spesso</td><td>Strato sottile</td></tr>
<tr><td>Membrana esterna con LPS</td><td>No</td><td>Sì (endotossina)</td></tr>
<tr><td>Colore</td><td>Viola (cristalvioletto trattenuto)</td><td>Rosa</td></tr>
<tr><td>Penicillina</td><td>Più sensibili</td><td>Meno sensibili</td></tr></table>
<p>Gli <b>archei</b> non hanno peptidoglicano e hanno lipidi con legami <b>etere</b> (non estere).</p>
<p>Trasferimento genico <b>orizzontale</b>: <b>trasformazione</b> (DNA nudo dall'ambiente, Griffith) · <b>coniugazione</b> (pilo sessuale, da F⁺ a F⁻) · <b>trasduzione</b> (per mezzo di un fago). Spiega la diffusione rapida delle resistenze agli antibiotici.</p>` },
      { id: 'eucarioti', titolo: 'Cellula eucariotica ed endosimbiosi', html: `
<p>10-100 µm, con <b>compartimenti</b> che separano reazioni incompatibili. Il <b>sistema delle endomembrane</b> comprende involucro nucleare, RE, Golgi, endosomi, lisosomi e vescicole. <b>Mitocondri e perossisomi non ne fanno parte.</b></p>
<p><b>Teoria endosimbiotica</b> (Margulis): mitocondri da un <b>alfa-proteobatterio aerobio</b>, cloroplasti da un <b>cianobatterio</b>. Prove: doppia membrana, DNA circolare proprio, ribosomi di tipo batterico, divisione per scissione, <b>cardiolipina</b> nella membrana interna. Quasi tutti i geni sono poi passati al nucleo.</p>` },
      { id: 'zuccheri', titolo: 'Zuccheri e lipidi', html: `
<p>I polimeri si formano per <b>condensazione</b> (si elimina una molecola d'acqua) e si rompono per <b>idrolisi</b> (se ne consuma una).</p>
<p><b>Zuccheri</b>: legame <b>glicosidico</b>. Riserva: amido (piante), glicogeno (animali). Struttura: cellulosa.</p>
<p><b>Lipidi</b>: trigliceridi (glicerolo + 3 acidi grassi, riserva); <b>fosfolipidi</b>, anfipatici, che in acqua formano da soli doppi strati; <b>steroidi</b> a quattro anelli, come il colesterolo, da cui derivano gli ormoni steroidei.</p>` },
      { id: 'proteine', titolo: 'Proteine ed enzimi', html: `
<p>20 amminoacidi uniti da <b>legami peptidici</b>; la catena laterale R decide le proprietà.</p>
<table class="tab"><tr><th>Struttura</th><th>Che cos'è</th></tr>
<tr><td>Primaria</td><td>Sequenza degli amminoacidi</td></tr>
<tr><td>Secondaria</td><td>α-elica e foglietto β: legami a idrogeno dello <b>scheletro</b>, non delle catene laterali</td></tr>
<tr><td>Terziaria</td><td>Forma tridimensionale dell'intera catena</td></tr>
<tr><td>Quaternaria</td><td>Più catene associate (emoglobina)</td></tr></table>
<p><b>Enzimi</b>: abbassano l'<b>energia di attivazione</b>, non si consumano e <b>non spostano l'equilibrio</b>. Inibitore competitivo: occupa il sito attivo. Effettore allosterico: si lega altrove e cambia la forma.</p>
<p><b>Modificazioni post-traduzionali</b>: fosforilazione (Ser, Thr, Tyr), glicosilazione, acetilazione, ubiquitinazione, aggiunta di lipidi, taglio proteolitico (insulina).</p>` },
      { id: 'acidi', titolo: 'Acidi nucleici e metabolismo', html: `
<p>Nucleotide = pentoso + fosfato + base. <b>Purine</b> (A, G) a due anelli, <b>pirimidine</b> (C, T, U) a un anello. Legame <b>fosfodiesterico</b> tra il 3' di uno zucchero e il 5' del successivo.</p>
<p><b>DNA</b> (Watson e Crick, 1953): doppia elica destrorsa, filamenti <b>antiparalleli</b>, A-T con 2 legami a idrogeno e G-C con 3. <b>Chargaff</b>: A = T e G = C, ma solo nel DNA a doppio filamento. Al 5' c'è il fosfato, al 3' l'ossidrile.</p>
<p><b>RNA</b>: ribosio, uracile, di solito a singolo filamento. Alcuni RNA catalizzano reazioni (<b>ribozimi</b>).</p>
<p><b>Catabolismo</b>: demolisce e libera energia. <b>Anabolismo</b>: costruisce e la consuma. L'ATP accoppia i due.</p>` },
      { id: 'trappole', titolo: 'Trappole tipiche', html: `<ul>
<li>Un enzima accelera la reazione, ma <b>non cambia</b> l'equilibrio né il ΔG.</li>
<li>Le regole di Chargaff non valgono per RNA o DNA a singolo filamento.</li>
<li>Archeo = procariote, ma non è «un batterio»: niente peptidoglicano.</li>
<li>Non tutti i virus hanno l'envelope; il capside sì.</li>
<li>La trasduzione dei fagi e la trasduzione del segnale (Unità 6) sono cose diverse.</li></ul>` },
    ],
    mappa: `flowchart TD
  V["Cellula"]:::base --> P["Procariotica<br/>70S, nucleoide, parete"]:::chiave
  V --> E["Eucariotica<br/>compartimenti"]:::chiave
  P --> G["Gram + / Gram −"]
  P --> T["Trasferimento orizzontale<br/>trasformazione, coniugazione, trasduzione"]
  P --> S["Endosimbiosi"]:::chiave
  S --> E
  VI["Virus<br/>non sono cellule"] --> V
  E --> M["Macromolecole"]:::base
  M --> Z["Zuccheri e lipidi"]
  M --> PR["Proteine ed enzimi"]
  M --> N["DNA e RNA"]
  click VI "#/arg/basi/teoria/virus"
  click P "#/arg/basi/teoria/procarioti"
  click S "#/arg/basi/teoria/eucarioti"
  click Z "#/arg/basi/teoria/zuccheri"
  click PR "#/arg/basi/teoria/proteine"
  click N "#/arg/basi/teoria/acidi"` + BIO.STILE,
    svolti: [
      { id: 'ba-s01', titolo: 'Una base per trovarle tutte', tipo: 'Chargaff', testo: 'In un DNA a doppio filamento la citosina è il 22% delle basi. Quanto vale la percentuale di adenina?',
        passi: [{ t: 'G = C', h: 'G = 22%, quindi G + C = 44%.' }, { t: 'Il resto', h: 'A + T = 100 − 44 = 56%.' }, { t: 'A = T', h: 'A = 56 / 2 = 28%.' }], risultato: 'A = 28%', verifica: () => [['A', (100 - 2 * 22) / 2, 28]] },
      { id: 'ba-s02', titolo: 'Che acido nucleico è?', tipo: 'Chargaff', testo: 'Un virus contiene un acido nucleico con A 30%, U 22%, G 26%, C 22%. Che cosa puoi dire?',
        passi: [{ t: 'C\'è uracile', h: 'È RNA, non DNA.' }, { t: 'Confronta le coppie', h: 'A è diverso da U e G è diverso da C: le basi non sono tutte appaiate, quindi non può essere a doppio filamento.' }], risultato: 'RNA a singolo filamento' },
    ],
    interattivi: [
      { id: 'ba-i01', titolo: 'Percentuali delle basi', tipo: 'Chargaff',
        genera: () => ({ g: BIO.util.rnd(12, 38) }),
        testo: v => `In un DNA a doppio filamento la guanina è il ${v.g}% delle basi. Quanto valgono citosina e timina?`,
        risposte: [{ nome: 'Citosina', unita: '%', calc: v => v.g, tol: 0.001 }, { nome: 'Timina', unita: '%', calc: v => 50 - v.g, tol: 0.001 }],
        soluzione: v => `C = G = ${v.g}%. A + T = 100 − ${2 * v.g} = ${100 - 2 * v.g}%, e T è la metà.` },
      { id: 'ba-i02', titolo: 'Legami a idrogeno', tipo: 'Doppia elica',
        genera: () => { const n = BIO.util.rnd(20, 200, 10); return { n, gc: BIO.util.rnd(4, n - 4) }; },
        testo: v => `Un frammento di DNA è lungo ${v.n} coppie di basi, di cui ${v.gc} sono G-C. Quanti legami a idrogeno tengono insieme i due filamenti?`,
        risposte: [{ nome: 'Legami a idrogeno', unita: 'legami', calc: v => 2 * (v.n - v.gc) + 3 * v.gc, tol: 0.0001 }],
        soluzione: v => `Coppie A-T: ${v.n - v.gc}. Legami = 2 · ${v.n - v.gc} + 3 · ${v.gc} = ${2 * (v.n - v.gc) + 3 * v.gc}.` },
    ],
    quiz: quiz([
      ['Per quale caratteristica gli Archei somigliano più agli eucarioti che ai batteri?', ['Il macchinario di trascrizione', 'La presenza di un nucleo', 'La parete di peptidoglicano', 'La presenza di mitocondri', 'Il diametro di 10-100 µm'], 'Archei ed eucarioti condividono molti aspetti della trascrizione e gli istoni. Gli archei non hanno nucleo, né organuli, né peptidoglicano.'],
      ['Che cosa distingue il ciclo lisogenico da quello litico?', ['Il genoma fagico si integra nel cromosoma batterico', 'Il fago entra intero nel batterio', 'Il batterio viene lisato subito', 'Il genoma fagico viene copiato con la trascrittasi inversa', 'Vengono prodotti solo capsidi vuoti'], 'Nel ciclo lisogenico il profago viene copiato insieme al DNA batterico e resta silente, finché uno stimolo non lo riattiva.'],
      ['Quale enzima inserisce il DNA di HIV nel genoma della cellula ospite?', ['Integrasi', 'Trascrittasi inversa', 'Proteasi', 'Telomerasi', 'DNA ligasi batterica'], 'La trascrittasi inversa copia RNA in DNA; l\'integrasi lo inserisce nel cromosoma.'],
      ['Un batterio appare rosa alla colorazione di Gram. Quale struttura possiede?', ['Una membrana esterna con lipopolisaccaride', 'Uno strato molto spesso di peptidoglicano esterno', 'Una parete di cellulosa', 'Lipidi con legami etere', 'Un involucro nucleare'], 'I Gram negativi hanno peptidoglicano sottile tra due membrane; quella esterna contiene LPS.'],
      ['Un batteriofago porta un gene di resistenza da un batterio a un altro. Il processo si chiama:', ['trasduzione', 'trasformazione', 'coniugazione', 'trascrizione', 'scissione binaria'], 'Trasduzione = trasferimento tramite fago. Trasformazione = DNA nudo. Coniugazione = contatto tramite pilo.'],
      ['Quale di questi NON fa parte del sistema delle endomembrane?', ['Perossisoma', 'Apparato di Golgi', 'Involucro nucleare', 'Lisosoma', 'Reticolo endoplasmatico'], 'Mitocondri e perossisomi non rientrano nel sistema delle endomembrane.'],
      ['Quale osservazione sostiene l\'origine endosimbiotica dei mitocondri?', ['La membrana interna contiene cardiolipina', 'Hanno ribosomi 80S', 'Il loro DNA è lineare e associato a istoni', 'Derivano da vescicole del Golgi', 'Producono tutte le loro proteine'], 'La cardiolipina è tipica dei batteri. Quasi tutte le proteine mitocondriali sono invece codificate dal nucleo.'],
      ['Come agisce un enzima?', ['Abbassa l\'energia di attivazione', 'Sposta l\'equilibrio verso i prodotti', 'Rende esoergonica una reazione endoergonica', 'Si consuma durante la reazione', 'Aumenta l\'energia dei prodotti'], 'L\'enzima accelera il raggiungimento dell\'equilibrio, senza spostarlo.'],
      ['Quali legami stabilizzano α-eliche e foglietti β?', ['Legami a idrogeno tra i gruppi dello scheletro', 'Ponti disolfuro', 'Legami peptidici tra catene diverse', 'Legami a idrogeno tra le catene laterali', 'Interazioni idrofobiche tra le catene laterali'], 'La struttura secondaria dipende dai gruppi C=O e N-H dello scheletro peptidico.'],
      ['Quale base è una pirimidina tipica dell\'RNA e assente di norma nel DNA?', ['Uracile', 'Timina', 'Citosina', 'Adenina', 'Guanina'], 'L\'uracile sostituisce la timina. La citosina è una pirimidina, ma c\'è anche nel DNA.'],
      ['La formazione di un legame peptidico è una reazione di:', ['condensazione, con rilascio di una molecola d\'acqua', 'idrolisi, con consumo di una molecola d\'acqua', 'ossidazione, con rilascio di elettroni', 'decarbossilazione, con rilascio di CO₂', 'riduzione, con consumo di NADH'], 'Proteine, polisaccaridi e acidi nucleici si formano per condensazione e si scindono per idrolisi.'],
      ['Un inibitore competitivo:', ['si lega al sito attivo al posto del substrato', 'si lega a un sito diverso dal sito attivo', 'distrugge l\'enzima', 'aumenta l\'affinità per il substrato', 'modifica covalentemente il substrato'], 'Proprio perché compete per lo stesso sito, il suo effetto si supera aumentando il substrato.'],
    ]),
    completa: completa([
      ['L\'involucro proteico che racchiude il genoma di un virus si chiama ____.', 'capside'],
      ['Il DNA virale integrato nel cromosoma di un batterio si chiama ____.', 'profago', 'Per i retrovirus nelle cellule animali si parla di provirus.'],
      ['La regione della cellula procariotica che contiene il cromosoma si chiama ____.', 'nucleoide'],
      ['Il passaggio di DNA tra batteri attraverso un pilo sessuale è detto ____.', 'coniugazione'],
      ['Il polimero della parete batterica, detto anche mureina, è il ____.', 'peptidoglicano'],
      ['Le molecole con una parte idrofila e una idrofobica si dicono ____.', ['anfipatiche', 'anfipatica', 'anfifiliche', 'anfipatici', 'anfifile']],
      ['Più catene proteiche associate, come nell\'emoglobina, formano la struttura ____.', 'quaternaria'],
      ['I nucleotidi di un filamento sono uniti da legami ____.', ['fosfodiesterici', 'fosfodiesterico', 'fosfodiestere', 'fosfodiesteri']],
      ['Se in un DNA a doppio filamento A è il 20%, G è il ____ per cento.', ['30', '30%', 'trenta'], 'A + T = 40%, quindi G + C = 60% e G = 30%.'],
    ]),
    aperte: aperte([
      ['Quali prove sostengono la teoria endosimbiotica?', ['Doppia membrana', 'DNA circolare proprio', 'Ribosomi di tipo batterico', 'Divisione per scissione', 'Cardiolipina nella membrana interna'], 'Mitocondri e cloroplasti deriverebbero da procarioti inglobati e non digeriti: un alfa-proteobatterio aerobio e un cianobatterio. Hanno doppia membrana, un proprio DNA circolare, ribosomi simili a quelli batterici, si dividono per scissione e la membrana mitocondriale interna contiene cardiolipina. Nel tempo quasi tutti i geni sono passati al nucleo, perciò oggi non sono più autonomi.'],
      ['Perché la resistenza agli antibiotici si diffonde così in fretta?', ['Scissione binaria = cloni', 'Mutazioni', 'Plasmidi e coniugazione', 'Trasformazione e trasduzione', 'Anche tra specie diverse'], 'La scissione binaria produce cloni, quindi la variabilità viene dalle mutazioni e dal trasferimento orizzontale. I geni di resistenza stanno spesso su plasmidi, che passano da un batterio all\'altro per coniugazione; il DNA può passare anche nudo (trasformazione) o tramite fagi (trasduzione). L\'antibiotico seleziona poi i batteri resistenti.'],
    ]),
    carte: carte([
      ['Tre domini della vita', 'Batteri, Archei, Eucarioti (dal confronto dell\'rRNA)'],
      ['Tropismo virale', 'Insieme delle cellule che un virus può infettare, deciso dai recettori'],
      ['Envelope (pericapside)', 'Membrana lipidica presa dall\'ospite, con glicoproteine virali'],
      ['Provirus', 'DNA di un retrovirus integrato nel genoma della cellula ospite'],
      ['Trascrittasi inversa', 'Enzima che sintetizza DNA su stampo di RNA'],
      ['Ribosomi: procarioti ed eucarioti', '70S (30S + 50S) · 80S (40S + 60S)'],
      ['LPS', 'Lipopolisaccaride della membrana esterna dei Gram negativi; endotossina'],
      ['Trasformazione batterica', 'Assunzione di DNA nudo dall\'ambiente (esperimento di Griffith)'],
      ['Plasmide', 'Piccolo DNA circolare extracromosomico con geni accessori'],
      ['Cardiolipina', 'Lipide tipico dei batteri e della membrana mitocondriale interna'],
      ['Condensazione e idrolisi', 'La prima unisce monomeri eliminando acqua, la seconda li separa consumandola'],
      ['Dominio proteico', 'Unità che si ripiega in modo autonomo e ha una funzione propria'],
      ['Effettore allosterico', 'Si lega a un sito diverso da quello attivo e cambia la forma dell\'enzima'],
      ['Regole di Chargaff', 'A = T e G = C (solo nel DNA a doppio filamento)'],
      ['Purine e pirimidine', 'Purine: A, G (due anelli). Pirimidine: C, T, U (un anello)'],
      ['Ribozima', 'RNA con attività catalitica'],
    ]),
  };
})();
