// UNITÀ 5 (parte 2): smistamento delle proteine, nucleo, mitocondri, perossisomi
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('or');
  const { rnd } = BIO.util;
  BIO.contenuti.organelli = {
    teoria: [
      { id: 'segnali', titolo: 'Segnali di indirizzamento', html: `
<p>Quasi tutte le proteine nascono nel citosol. Senza segnale, restano lì.</p>
<table class="tab"><tr><th>Destinazione</th><th>Segnale</th><th>Come</th></tr>
<tr><td>RE</td><td>Peptide segnale <b>idrofobico</b>, N-terminale</td><td>Co-traduzionale, SRP</td></tr>
<tr><td>Ritorno al RE</td><td><b>KDEL</b>, C-terminale</td><td>Recupero dal Golgi</td></tr>
<tr><td>Mitocondri</td><td>Presequenza N-terminale <b>anfipatica</b>, positiva</td><td>TOM e TIM, proteina srotolata</td></tr>
<tr><td>Nucleo</td><td><b>NLS</b>: lisine e arginine</td><td>Importine, proteina ripiegata</td></tr>
<tr><td>Uscita dal nucleo</td><td><b>NES</b>: leucine</td><td>Esportine</td></tr>
<tr><td>Perossisomi</td><td><b>SKL</b> (PTS1), C-terminale</td><td>Pex5 e perossine</td></tr>
<tr><td>Lisosomi</td><td><b>Mannosio-6-fosfato</b></td><td>Recettore del M6P, nel Golgi</td></tr></table>
<p>Tre vie: pori regolati (nucleo), attraverso la membrana (RE, mitocondri, perossisomi), vescicole.</p>` },
      { id: 'nucleo', titolo: 'Nucleo e trasporto nucleare', html: `
<p><b>Doppia membrana</b>, quella esterna in continuità con il RE. Sotto quella interna c'è la <b>lamina</b> (filamenti intermedi). Il <b>nucleolo</b>, senza membrana, sta attorno ai geni dell'rRNA e assembla le subunità ribosomiali.</p>
<p><b>Pori</b>: circa 30 tipi di <b>nucleoporine</b>, simmetria ottagonale. Sotto circa 40 kDa si diffonde; sopra serve un recettore che interagisca con le ripetizioni <b>FG</b>.</p>
<p><b>Ran</b> dà la direzione:</p>
<table class="tab"><tr><th></th><th>Nucleo</th><th>Citosol</th></tr><tr><td>Forma prevalente</td><td><b>Ran-GTP</b> (GEF: RCC1, sulla cromatina)</td><td><b>Ran-GDP</b> (GAP citosolica)</td></tr><tr><td>Importina</td><td>Ran-GTP le fa <b>lasciare</b> il carico</td><td>Lega il carico</td></tr><tr><td>Esportina</td><td>Lega carico <b>e</b> Ran-GTP</td><td>Rilascia con l'idrolisi del GTP</td></tr></table>` },
      { id: 'regolazione', titolo: 'Regolare l\'ingresso nel nucleo', html: `
<ul><li><b>Recettore dei glucocorticoidi</b>: trattenuto nel citosol dai chaperon finché arriva l'ormone.</li><li><b>NF-κB</b>: trattenuto da <b>IκB</b>; segnali infiammatori → IκB fosforilata, ubiquitinata, distrutta → NF-κB entra.</li><li><b>SREBP</b>: sta nella membrana del RE; con poco colesterolo va al Golgi, due proteasi la tagliano e il frammento entra nel nucleo.</li></ul>
<p>L'mRNA maturo esce con <b>NXF1</b>, <b>senza</b> Ran; tRNA, subunità ribosomiali e pre-miRNA usano esportine con Ran-GTP.</p>` },
      { id: 'mitocondri', titolo: 'Mitocondri: struttura e genoma', html: `
<p>Membrana <b>esterna</b>: porine, permeabile alle molecole piccole. Membrana <b>interna</b>: <b>creste</b>, impermeabile anche ai protoni, cardiolipina, catena respiratoria. <b>Matrice</b>: Krebs, β-ossidazione, DNA, ribosomi.</p>
<p><b>mtDNA</b>: circolare, 16 569 bp, <b>37 geni</b> = 13 proteine + 22 tRNA + 2 rRNA. Senza introni, eredità materna, UGA = triptofano. Le altre proteine, più di mille, vengono dal nucleo.</p>
<p><b>Fusione</b>: mitofusine (MFN1 e 2, membrana esterna), OPA1 (interna). <b>Fissione</b>: DRP1. Tutte GTPasi. MFN2 mutata → Charcot-Marie-Tooth 2A; OPA1 → atrofia ottica dominante.</p>` },
      { id: 'respirazione', titolo: 'Dal glucosio all\'ATP', html: `
<table class="tab"><tr><th>Fase</th><th>Dove</th><th>Resa per glucosio</th></tr>
<tr><td>Glicolisi</td><td>Citosol, senza O₂</td><td>2 ATP netti, 2 NADH, 2 piruvato</td></tr>
<tr><td>Piruvato → acetil-CoA</td><td>Matrice</td><td>2 NADH, 2 CO₂</td></tr>
<tr><td>Krebs (2 giri)</td><td>Matrice</td><td>2 GTP, 6 NADH, 2 FADH₂, 4 CO₂</td></tr>
<tr><td>Fosforilazione ossidativa</td><td>Membrana interna</td><td>Circa 26-28 ATP</td></tr>
<tr><td><b>Totale</b></td><td></td><td><b>Circa 30-32 ATP</b></td></tr></table>
<p>Elettroni: complessi I-IV fino all'<b>ossigeno</b> → acqua. Pompano protoni i complessi <b>I, III, IV</b> (<b>non il II</b>), dalla matrice allo spazio intermembrana. I protoni rientrano dall'<b>ATP sintasi</b> (teoria <b>chemiosmotica</b>, Mitchell).</p>
<p>Senza O₂: piruvato → <b>lattato</b>, per rigenerare <b>NAD⁺</b>. <b>Cianuro</b>: blocca il complesso IV. <b>Disaccoppianti</b> (DNP, UCP1): i protoni rientrano senza fare ATP, si produce calore.</p>` },
      { id: 'importazione', titolo: 'Importazione nei mitocondri', html: `
<table class="tab"><tr><th>Complesso</th><th>Compito</th></tr>
<tr><td><b>TOM</b> (esterna)</td><td>Ingresso comune</td></tr><tr><td><b>TIM23</b> (interna)</td><td>Verso la matrice; serve il <b>potenziale di membrana</b>, poi Hsp70 con ATP</td></tr><tr><td><b>TIM22</b> (interna)</td><td>Proteine con più tratti transmembrana</td></tr><tr><td><b>SAM</b> (esterna)</td><td>Proteine a barile β (porine)</td></tr><tr><td><b>OXA</b> (interna)</td><td>Inserisce dalla matrice, anche quelle fatte lì</td></tr></table>` },
      { id: 'perossisomi', titolo: 'Perossisomi', html: `
<p>Una membrana, niente DNA né ribosomi. Ossidasi che producono <b>H₂O₂</b> e <b>catalasi</b> che lo elimina. Funzioni: β-ossidazione degli acidi grassi a catena <b>molto lunga</b>, <b>plasmalogeni</b> (mielina), acidi biliari.</p>
<p>Le proteine entrano <b>già ripiegate</b> (a differenza di RE e mitocondri).</p>
<p><b>Zellweger</b>: mutazioni nei geni <b>PEX</b>, perossisomi vuoti («fantasma»), morte di solito nel primo anno. <b>Adrenoleucodistrofia</b> (legata all'X): manca il trasportatore ABC degli acidi grassi a catena molto lunga.</p>` },
      { id: 'trappole', titolo: 'Trappole tipiche', html: `<ul>
<li>Ran-GTP nel nucleo fa <b>staccare</b> il carico dall'importina ma lo fa <b>legare</b> all'esportina.</li><li>La CO₂ viene da piruvato deidrogenasi e Krebs; l'O₂ diventa <b>acqua</b>, non CO₂.</li><li>Il Krebs non usa O₂ direttamente, ma senza O₂ si ferma perché finisce il NAD⁺.</li><li>I globuli rossi maturi non hanno mitocondri: vivono di glicolisi.</li><li>Perossisomi: una membrana. Mitocondri e nucleo: due.</li></ul>` },
    ],
    mappa: `flowchart TD
  C["Proteina nel citosol"]:::base --> N["Nucleo<br/>NLS, importina, Ran"]:::chiave
  C --> MI["Mitocondrio<br/>presequenza, TOM/TIM"]:::chiave
  C --> PE["Perossisoma<br/>SKL, Pex5"]
  C --> RE["RE<br/>peptide segnale"]
  N --> RG["NF-κB, SREBP, glucocorticoidi"]
  MI --> K["Krebs, matrice"]
  G["Glicolisi, citosol"]:::base --> K
  K --> CT["Catena respiratoria<br/>gradiente di protoni"]:::chiave
  CT --> A["ATP sintasi<br/>30-32 ATP"]:::base
  PE --> Z["Zellweger"]
  click C "#/arg/organelli/teoria/segnali"
  click N "#/arg/organelli/teoria/nucleo"
  click RG "#/arg/organelli/teoria/regolazione"
  click MI "#/arg/organelli/teoria/importazione"
  click CT "#/arg/organelli/teoria/respirazione"
  click PE "#/arg/organelli/teoria/perossisomi"` + BIO.STILE,
    svolti: [
      { id: 'or-s01', titolo: 'Due segnali sulla stessa proteina', tipo: 'Smistamento', testo: 'Con l\'ingegneria genetica metti su una proteina citosolica un peptide segnale per il RE all\'N-terminale e una NLS interna. Dove finisce?',
        passi: [{ t: 'Chi arriva prima', h: 'Il peptide segnale è riconosciuto da SRP durante la sintesi, prima che la proteina sia completa.' }, { t: 'Conseguenza', h: 'La proteina entra nel RE e non incontra più le importine, che stanno nel citosol.' }, { t: 'Destino', h: 'Senza altri segnali segue la via predefinita.' }], risultato: 'Viene secreta, non va nel nucleo' },
      { id: 'or-s02', titolo: 'Perché 30-32 ATP?', tipo: 'Respirazione', testo: 'Stima l\'ATP per glucosio usando 2,5 ATP per NADH e 1,5 per FADH₂. Perché il totale è un intervallo?',
        passi: [{ t: 'Conta i trasportatori', h: 'NADH: 2 (glicolisi) + 2 (piruvato) + 6 (Krebs) = 10. FADH₂: 2.' }, { t: 'ATP ossidativi', h: '10 · 2,5 + 2 · 1,5 = 28.' }, { t: 'Più quelli diretti', h: '2 (glicolisi) + 2 (GTP di Krebs) = 4. Totale 32.' }, { t: 'L\'intervallo', h: 'I 2 NADH della glicolisi sono nel citosol: se i loro elettroni entrano con la navetta che li cede al FAD rendono 1,5 invece di 2,5, e il totale scende a 30.' }], risultato: '32, oppure 30 secondo la navetta', verifica: () => [['max', 10 * 2.5 + 2 * 1.5 + 4, 32], ['min', 8 * 2.5 + 2 * 1.5 + 2 * 1.5 + 4, 30]] },
    ],
    interattivi: [
      { id: 'or-i01', titolo: 'Glicolisi e Krebs', tipo: 'Respirazione',
        genera: () => ({ n: rnd(2, 30) }),
        testo: v => `${v.n} molecole di glucosio vengono ossidate completamente. Quante molecole di CO₂ si liberano e quanti ATP netti dà la sola glicolisi?`,
        risposte: [{ nome: 'CO₂', unita: 'molecole', calc: v => 6 * v.n, tol: 0.0001 }, { nome: 'ATP netti della glicolisi', unita: 'ATP', calc: v => 2 * v.n, tol: 0.0001 }],
        soluzione: v => `Il glucosio ha 6 carboni: 6 · ${v.n} CO₂ (2 dal piruvato e 4 dal Krebs per glucosio). Glicolisi: 4 prodotti − 2 spesi = 2 per glucosio.` },
    ],
    quiz: quiz([
      ['Quale segnale porta una proteina nel nucleo?', ['Una sequenza ricca di lisina e arginina', 'La sequenza KDEL', 'La sequenza SKL al C-terminale', 'Il mannosio-6-fosfato', 'Un tratto idrofobico all\'estremità N-terminale'], 'È la NLS, riconosciuta dalle importine.'],
      ['Che cosa fa rilasciare il carico all\'importina?', ['Il legame di Ran-GTP nel nucleo', 'L\'idrolisi di ATP nel poro', 'Il legame di Ran-GDP nel citosol', 'Il taglio della NLS', 'Il potenziale della membrana nucleare'], 'La NLS non viene tagliata: la proteina deve poter rientrare dopo la mitosi.'],
      ['Dove si trova il fattore di scambio che produce Ran-GTP?', ['Legato alla cromatina', 'Sulla faccia citosolica del poro', 'Nel lume del RE', 'Nella matrice mitocondriale', 'Nella membrana plasmatica'], 'RCC1 nel nucleo e la GAP nel citosol creano il gradiente di Ran-GTP.'],
      ['Come viene attivato NF-κB?', ['IκB viene degradata dal proteasoma', 'NF-κB viene tagliato nel Golgi', 'NF-κB lega un ormone steroideo', 'IκB entra nel nucleo con NF-κB', 'NF-κB viene N-glicosilato'], 'Tolta IκB, la NLS di NF-κB resta scoperta.'],
      ['Quante proteine codifica il DNA mitocondriale umano?', ['13', '37', '22', '2', 'più di 1000'], '37 è il numero totale dei geni: 13 proteine, 22 tRNA, 2 rRNA.'],
      ['Dove avviene la glicolisi?', ['Nel citosol', 'Nella matrice mitocondriale', 'Sulla membrana interna', 'Nello spazio intermembrana', 'Nel perossisoma'], 'Non richiede né mitocondri né ossigeno.'],
      ['Quale complesso della catena respiratoria NON pompa protoni?', ['Complesso II', 'Complesso I', 'Complesso III', 'Complesso IV', 'Tutti pompano protoni'], 'Per questo il FADH₂, che cede gli elettroni tramite il complesso II, rende meno ATP del NADH.'],
      ['Perché la fermentazione lattica è utile senza ossigeno?', ['Rigenera NAD⁺ per la glicolisi', 'Produce altro ATP dal lattato', 'Fa funzionare il ciclo di Krebs', 'Elimina CO₂', 'Pompa protoni nella matrice'], 'Senza NAD⁺ la glicolisi si fermerebbe. La fermentazione in sé non produce ATP.'],
      ['Un disaccoppiante come il dinitrofenolo:', ['dissipa il gradiente protonico come calore', 'blocca il passaggio di elettroni al complesso IV', 'inibisce la glicolisi', 'chiude l\'ATP sintasi', 'ferma il consumo di ossigeno'], 'La respirazione continua, anzi accelera, ma produce calore invece di ATP.'],
      ['L\'ingresso di una proteina nella matrice mitocondriale richiede:', ['il potenziale della membrana interna e ATP', 'solo la diffusione attraverso le porine', 'Ran-GTP', 'clatrina e dinamina', 'il riconoscimento da parte di SRP'], 'Il potenziale attira la presequenza positiva attraverso TIM23; Hsp70 mitocondriale completa il lavoro.'],
      ['Nella sindrome di Zellweger è difettosa:', ['l\'importazione delle proteine nei perossisomi', 'la catalasi soltanto', 'la fusione dei mitocondri', 'la fosforilazione del mannosio nel cis-Golgi, cioè il M6P', 'la lamina nucleare'], 'Mutazioni nei geni PEX: i perossisomi restano vuoti.'],
      ['Quale proteina strozza il mitocondrio durante la fissione?', ['DRP1', 'OPA1', 'MFN2', 'Pex5', 'TOM'], 'OPA1 e mitofusine servono alla fusione.'],
      ['Quale proteina entra nel suo organello già ripiegata?', ['Un enzima della matrice perossisomiale', 'Una proteina della matrice mitocondriale', 'Una proteina secreta', 'Una porina mitocondriale', 'Un recettore di membrana'], 'Perossisomi e nucleo accettano proteine ripiegate; i traslocatori di RE e mitocondri no.'],
    ]),
    completa: completa([
      ['La rete di filamenti intermedi sotto la membrana nucleare interna è la ____ nucleare.', ['lamina']],
      ['La piccola GTPasi che dà direzione al trasporto nucleare si chiama ____.', 'Ran'],
      ['La regione del nucleo in cui si assemblano le subunità ribosomiali è il ____.', 'nucleolo'],
      ['Le pieghe della membrana mitocondriale interna si chiamano ____.', ['creste', 'creste mitocondriali']],
      ['L\'accettore finale degli elettroni nella catena respiratoria è l\'____.', ['ossigeno', 'O2']],
      ['La teoria di Mitchell sulla sintesi di ATP è detta ____.', ['chemiosmotica', 'chemioosmotica', 'chemiosmosi']],
      ['L\'enzima perossisomiale che decompone il perossido di idrogeno è la ____.', 'catalasi'],
      ['Il complesso d\'ingresso comune alle proteine mitocondriali, sulla membrana esterna, ha sigla ____.', 'TOM'],
      ['In assenza di ossigeno, nel muscolo il piruvato è ridotto a ____.', ['lattato', 'acido lattico']],
      ['Il DNA mitocondriale si eredita per via ____.', 'materna'],
    ]),
    aperte: aperte([
      ['Segui una proteina con NLS dal ribosoma al nucleo.', ['Sintesi nel citosol', 'Importina', 'Poro e ripetizioni FG', 'Ran-GTP libera il carico', 'Riciclo'], 'La proteina completa si ripiega nel citosol. L\'importina riconosce la NLS e attraversa il poro interagendo con le ripetizioni FG. Nel nucleo Ran-GTP si lega all\'importina, che rilascia il carico. Il complesso importina-Ran-GTP torna nel citosol, dove la GAP fa idrolizzare il GTP e l\'importina è pronta per un altro ciclo.'],
      ['Perché il cianuro uccide in fretta?', ['Complesso IV', 'Elettroni bloccati', 'Niente gradiente', 'Krebs fermo', 'Glicolisi insufficiente'], 'Blocca il complesso IV, quindi gli elettroni non arrivano all\'ossigeno. Tutta la catena si ferma, non si pompano protoni e l\'ATP sintasi non lavora. Il NADH si accumula e si fermano Krebs e ossidazione del piruvato. Resta la glicolisi, che non basta a cervello e cuore.'],
    ]),
    carte: carte([
      ['NLS e NES', 'Ingresso: lisine e arginine · uscita: leucine'],
      ['KDEL', 'Segnale di recupero delle proteine residenti del RE'],
      ['SKL (PTS1)', 'Segnale C-terminale per i perossisomi, riconosciuto da Pex5'],
      ['Ripetizioni FG', 'Filtro delle nucleoporine nel poro'],
      ['RCC1 e RanGAP', 'Nel nucleo carica Ran di GTP · nel citosol lo fa idrolizzare'],
      ['NXF1', 'Esporta l\'mRNA senza Ran'],
      ['IκB', 'Inibitore che trattiene NF-κB nel citosol'],
      ['SREBP', 'Fattore nella membrana del RE, attivato quando il colesterolo è basso'],
      ['DNA mitocondriale', '16 569 bp, 37 geni: 13 proteine, 22 tRNA, 2 rRNA'],
      ['Fusione e fissione', 'MFN1/2 e OPA1 · DRP1'],
      ['Resa della glicolisi', '2 ATP netti, 2 NADH, 2 piruvato'],
      ['Complessi che pompano protoni', 'I, III, IV'],
      ['UCP1', 'Disaccoppiante del tessuto adiposo bruno: calore invece di ATP'],
      ['TIM23 e TIM22', 'Verso la matrice · inserzione nella membrana interna'],
      ['Plasmalogeni', 'Fosfolipidi della mielina, sintesi iniziata nei perossisomi'],
      ['Adrenoleucodistrofia', 'Legata all\'X: manca il trasportatore ABC degli acidi grassi a catena molto lunga'],
    ]),
  };
})();
