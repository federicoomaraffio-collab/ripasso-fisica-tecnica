// ARGOMENTO: Quadro normativo
// Fonti: dispensa Maroni-Lobosco, Lezione 3 (22/10/2025) ed Esercitazione 1.2 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;

  // Classifica un intervento in base alla percentuale di involucro e all'impianto.
  const categoria = (perc, impiantoIntero) =>
    perc > 50 && impiantoIntero ? 'Ristrutturazione importante di 1° livello'
      : perc > 25 ? 'Ristrutturazione importante di 2° livello'
        : 'Riqualificazione energetica';

  FT.contenuti.normativa = {
    teoria: [
      {
        id: 'europa', titolo: 'Direttive europee, nZEB e ZEB',
        html: r`
<p>"L'unico modo di far evolvere la tecnica è imporre una normativa." Dal 2005-2008 le direttive europee introducono la <b>certificazione energetica</b> obbligatoria e i <b>requisiti minimi</b>.</p>
<ul>
<li><b>Direttiva 2010/31/UE</b>: dal 31/12/2020 tutti i nuovi edifici devono essere <b>nZEB</b> (dal 31/12/2018 quelli pubblici); metodologia di calcolo comune; requisiti minimi "ottimali in funzione dei costi"; valutazione di sistemi alternativi ad alta efficienza (pompe di calore, cogenerazione, teleriscaldamento) per gli edifici nuovi.</li>
<li><b>Direttiva 2018/844/UE</b>: elettromobilità (negli edifici non residenziali con più di 10 posti auto, almeno 1 su 10 con punto di ricarica), automazione e monitoraggio, <b>indicatore di intelligenza</b> dell'edificio.</li>
<li><b>Obiettivi UE</b>: −55% di gas serra al 2030 rispetto al 1990, neutralità climatica al 2050 (Green Deal).</li>
<li><b>Direttiva "case green" 2024 (EPBD IV)</b>, non ancora recepita in Italia.</li>
</ul>
<p><b>nZEB</b> (edificio a energia quasi zero): altissima prestazione, fabbisogno molto basso, coperto almeno al 60% da rinnovabili in loco o nelle vicinanze. <b>ZEB</b> (a emissioni zero): fabbisogno nullo o molto basso e <b>zero emissioni</b> in loco da combustibili fossili. <b>Net Zero Energy</b>: energia primaria consumata nell'anno ≤ energia rinnovabile prodotta in loco.</p>
<p><b>Costo globale</b>: costo iniziale + costi annui + dismissione + emissioni. Una classe A costa di più all'inizio ma può costare meno nell'intera vita. <b>ETS</b>: mercato europeo delle quote di emissione di CO₂ (chi emette meno vende le quote, chi emette di più le compra).</p>`,
      },
      {
        id: 'nazionale', titolo: 'Requisiti minimi e obbligo di rinnovabili',
        html: r`
<p><b>DM 26/06/2015 "Requisiti minimi"</b>: definisce come calcolare la prestazione energetica e i requisiti per nuove costruzioni e ristrutturazioni. La prestazione è l'energia primaria annua, calcolata mese per mese, per: riscaldamento, raffrescamento, ventilazione, acqua calda sanitaria (ACS) e, solo nel non residenziale, illuminazione e ascensori/scale mobili.</p>
<p>Le <b>Regioni</b> possono avere norme proprie, ma <b>non meno restrittive</b> di quelle nazionali (in Lombardia: DGR X/3868/2015 e decreto 6480/2015).</p>
<div class="nota">L'esercitazione cita il nuovo <b>DM 28/10/2025</b> e, per la Lombardia, il decreto regionale 6437/2025, entrambi in vigore dal 3/6/2026. Le soglie usate negli esercizi sono quelle riportate qui sotto.</div>
<h4>D.Lgs. 199/2021: obbligo di rinnovabili</h4>
<p>Per nuovi edifici e ristrutturazioni rilevanti (1° livello):</p>
<ul>
<li>rinnovabili per il <b>60% dei consumi di ACS</b>;</li>
<li>rinnovabili per il <b>60% di ACS + riscaldamento + raffrescamento</b>;</li>
<li>potenza elettrica minima da rinnovabili (di solito fotovoltaico):</li>
</ul>
\[P = K \cdot S\qquad K = 0{,}05\ \text{kW/m}^2\ \text{(nuovi)},\quad K = 0{,}025\ \text{kW/m}^2\ \text{(esistenti)}\]
<p>\(S\) è la <b>superficie in pianta</b> dell'edificio (la proiezione al suolo), senza pertinenze. Edifici pubblici: 65% invece di 60% e potenza +10%.</p>
<p><b>Integrazione architettonica</b>: su tetto a falda i moduli sono aderenti o integrati, con la stessa inclinazione e orientamento; su tetto piano non superano la balaustra o, se manca, 30 cm.</p>`,
      },
      {
        id: 'ambiti', titolo: 'Ambiti di intervento (come classificarli)',
        html: r`
<p>È il tipo di domanda più frequente. Procedi <b>in quest'ordine</b>:</p>
<ol>
<li><b>Esclusioni</b>: l'edificio è escluso dal decreto (luogo di culto, box, edificio isolato sotto 50 m²…) o dai soli requisiti (bene vincolato la cui alterazione comprometterebbe il carattere)? Se sì, ti fermi qui.</li>
<li><b>Nuova costruzione</b>: titolo abilitativo dopo l'entrata in vigore, demolizione e ricostruzione, oppure <b>ampliamento o recupero di volume</b> con nuovo volume climatizzato <b>&gt; 15%</b> dell'esistente <b>o &gt; 500 m³</b> (ne basta uno). Il recupero è assimilato a nuova costruzione solo per il nuovo volume.</li>
<li>Altrimenti calcola la <b>percentuale di involucro</b> interessata:</li>
</ol>
\[\%_{int} = \frac{S_{intervento}}{S_{disperdente\ lorda\ totale}}\]
<p>Il denominatore è <b>tutto l'involucro climatizzato</b>: pareti, copertura e pavimento (contro terra o su locali non riscaldati).</p>
<table class="tab"><tr><th>Condizione</th><th>Categoria</th></tr>
<tr><td>&gt; 50% <b>e</b> rifacimento dell'impianto di climatizzazione dell'intero edificio</td><td>Ristrutturazione importante di <b>1° livello</b></td></tr>
<tr><td>&gt; 25% (anche se &gt; 50% senza impianto)</td><td>Ristrutturazione importante di <b>2° livello</b></td></tr>
<tr><td>≤ 25%, oppure solo impianti</td><td><b>Riqualificazione energetica</b></td></tr></table>
<p>Per il 1° livello le due condizioni sono <b>congiunte</b>: se non si rifà l'impianto dell'intero edificio si scende al 2° livello.</p>`,
      },
      {
        id: 'esclusioni', titolo: 'Esclusioni',
        html: r`
<h4>Esclusi da tutto (requisiti minimi e APE)</h4>
<ul>
<li>edifici industriali e artigianali climatizzati per esigenze del processo produttivo;</li>
<li>edifici rurali non residenziali senza impianti di climatizzazione;</li>
<li>fabbricati isolati con superficie utile <b>&lt; 50 m²</b>;</li>
<li>edifici che per uso non prevedono climatizzazione: box, cantine, autorimesse, depositi, coperture stagionali rimovibili;</li>
<li><b>luoghi di culto</b> e attività religiose;</li>
<li>strutture temporanee autorizzate per non più di 6 mesi.</li>
</ul>
<h4>Esclusi dai soli requisiti minimi (ma serve l'APE)</h4>
<ul>
<li>beni vincolati (Codice dei beni culturali) e immobili in piani di recupero, <b>solo se</b> il rispetto delle prescrizioni ne altererebbe in modo sostanziale il carattere o l'aspetto;</li>
<li>rifacimento delle sole finiture (tinteggiatura, manto di copertura, pavimento) o di intonaco su meno del <b>10%</b> della superficie disperdente;</li>
<li>manutenzione ordinaria degli impianti.</li>
</ul>
<h4>Esclusi dall'obbligo di APE</h4>
<p>Donazioni e trasferimenti gratuiti, comodato gratuito, quote indivise e nuda proprietà, edifici inagibili, edifici "al rustico" senza agibilità (dichiarato nell'atto), manufatti che non sono edifici (piscine all'aperto, serre), locazione di porzioni di unità.</p>`,
      },
      {
        id: 'verifiche', titolo: 'Edificio di riferimento e verifiche',
        html: r`
<p><b>Edificio di riferimento</b>: identico al reale per geometria, orientamento, posizione, uso e condizioni al contorno, ma con caratteristiche termiche e impiantistiche fissate dalla norma.</p>
<table class="tab"><tr><th></th><th>Verifica progettuale</th><th>Classificazione energetica</th></tr>
<tr><td>Indice</td><td>energia primaria <b>totale</b></td><td>energia primaria <b>non rinnovabile</b></td></tr>
<tr><td>Involucro</td><td>predefinito</td><td>predefinito</td></tr>
<tr><td>Impianti</td><td>quelli reali, con efficienze fissate</td><td>"standard", senza rinnovabili</td></tr>
<tr><td>Scopo</td><td>rispettare i requisiti minimi</td><td>dare la classe e premiare efficienza e rinnovabili</td></tr></table>
<h4>Cosa si verifica</h4>
<ul>
<li><b>Nuovi e 1° livello</b>: coefficiente medio globale di scambio termico \(H'_T\); area solare equivalente estiva \(A_{sol,est}/A_{sup\ utile}\) (non troppo vetro, e schermato); indici EP (invernale, estivo, globale); schermature; massa superficiale e trasmittanza periodica (inerzia); efficienze medie stagionali degli impianti. Inoltre: predisposizione al teleriscaldamento se c'è una rete entro 1 km, regolazione per singolo locale o zona.</li>
<li><b>2° livello</b>: \(H'_T\) della porzione di involucro interessata (se rifai parte della parete sud, verifichi tutta la parete sud) e i requisiti della riqualificazione.</li>
<li><b>Riqualificazione</b>: trasmittanza U dei componenti sostituiti, fattore solare \(g_{gl+sh}\) dei serramenti esposti, valvole termostatiche.</li>
</ul>
<p>Prescrizioni per tutti: massimo contenimento dei consumi, relazione tecnica, limitazione dei consumi estivi (cool roof, tecniche passive).</p>`,
      },
      {
        id: 'ape', titolo: 'APE e classi energetiche',
        html: r`
<p>La classe si ricava dall'indice di prestazione energetica globale non rinnovabile:</p>
\[EP_{gl,nren} = \frac{E_{P,gl,nren}}{A_{utile}}\quad[\text{kWh/m}^2\text{anno}]\]
<p>Si confronta con quello dell'edificio di riferimento standard (\(EP_{gl,nren,rif,standard}\)): <b>sotto il 40% → A4</b>, <b>oltre 3,5 volte → G</b>. Dal 2015 le classi A sono A1–A4. Ogni edificio ha il <i>suo</i> riferimento, quindi una villetta e un grattacielo nella stessa classe possono consumare quantità diverse.</p>
<p><b>"Faccine"</b>: qualità dell'involucro senza impianti. In inverno si usa \(EP_{H,nd}\) [kWh/m²anno]; in estate la trasmittanza periodica \(Y_{IE}\) (esclusa la parete nord) e \(A_{sol,est}/A_{sup\ utile}\).</p>
<h4>APE (Attestato di Prestazione Energetica)</h4>
<ul>
<li>Valido al massimo <b>10 anni</b> dalla registrazione nel catasto energetico (CEER in Lombardia).</li>
<li>Decade prima se cambia la prestazione (lavori), se cambia la destinazione d'uso o se non si fanno i controlli degli impianti.</li>
<li>Serve per vendita e affitto; negli annunci vanno classe e indice.</li>
<li>Edifici aperti al pubblico &gt; 500 m²: APE esposto in modo visibile.</li>
<li>Certificatore: persona fisica accreditata, <b>terza</b> (senza conflitti d'interesse), con almeno un sopralluogo; conserva la documentazione per 5 anni.</li>
<li>5 pagine: classe e faccine; fonti, consumi, CO₂ e interventi consigliati; dati tecnici; certificatore; legenda.</li>
</ul>
<p><b>Confini</b>: il confine del sistema comprende fabbricato e impianti sul lotto. Una pala eolica in giardino conta, una fuori dal lotto no.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Calcolare la percentuale sulle <b>sole pareti</b> invece che su tutto l'involucro disperdente (es. 480/720 = 67% invece di 480/1120 = 43%).</li>
<li>Dire "1° livello" solo perché si supera il 50%: serve <b>anche</b> il rifacimento dell'impianto dell'intero edificio.</li>
<li>Applicare le percentuali prima di controllare le <b>esclusioni</b> (luoghi di culto, beni vincolati).</li>
<li>Pensare che un bene vincolato sia escluso automaticamente: lo è solo se l'intervento ne comprometterebbe il carattere.</li>
<li>Per i recuperi di volume: basta superare <b>una</b> delle due soglie (15% <i>o</i> 500 m³).</li>
<li>Nel fotovoltaico, \(S\) è la superficie <b>in pianta</b> (una sola volta), non la superficie utile di tutti i piani.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  UE["Direttive UE<br/>2010/31 · 2018/844 · 2024"]:::base --> NZEB["nZEB e ZEB"]
  UE --> DM["DM requisiti minimi<br/>(2015, nuovo DM 2025)"]:::chiave
  UE --> FER["D.Lgs 199/2021<br/>60% rinnovabili · P = K·S"]:::chiave
  DM --> REG["Regioni<br/>non meno restrittive"]
  DM --> ESC{"Esclusioni?"}
  ESC -->|"culto, box, sotto 50 m²"| X1["Escluso da tutto"]
  ESC -->|"vincolo che verrebbe alterato"| X2["Escluso dai requisiti<br/>ma con APE"]
  ESC -->|no| NC{"Nuovo volume<br/>oltre 15% o 500 m³?"}
  NC -->|sì| N["Nuova costruzione"]
  NC -->|no| PERC["% involucro =<br/>S intervento / S disperdente totale"]:::chiave
  PERC -->|"oltre 50% + impianto"| L1["1° livello"]
  PERC -->|"oltre 25%"| L2["2° livello"]
  PERC -->|"fino a 25%"| RQ["Riqualificazione"]
  DM --> RIF["Edificio di riferimento"]
  RIF --> APE["APE: classe A4…G<br/>EP_gl,nren · 10 anni"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click UE "#/arg/normativa/teoria/europa"
  click NZEB "#/arg/normativa/teoria/europa"
  click DM "#/arg/normativa/teoria/nazionale"
  click FER "#/arg/normativa/teoria/nazionale"
  click ESC "#/arg/normativa/teoria/esclusioni"
  click PERC "#/arg/normativa/teoria/ambiti"
  click RIF "#/arg/normativa/teoria/verifiche"
  click APE "#/arg/normativa/teoria/ape"`,

    formule: [
      { nome: 'Percentuale di involucro interessata', tex: r`\%_{int} = \frac{S_{intervento}}{S_{disp,tot}}`, simboli: r`\(S_{disp,tot}\) = pareti + copertura + pavimento`, unita: '%', memoria: true },
      { nome: 'Soglie degli ambiti', tex: r`>50\%\ +\ \text{impianto} \Rightarrow 1°;\quad >25\% \Rightarrow 2°;\quad \le 25\% \Rightarrow \text{riqualif.}`, simboli: '1° livello: condizioni congiunte', unita: '—', memoria: true },
      { nome: 'Nuova costruzione per ampliamento o recupero', tex: r`V_{nuovo} > 15\%\,V_{esist}\quad \text{oppure}\quad V_{nuovo} > 500\ \text{m}^3`, simboli: 'basta una delle due', unita: '—', memoria: true },
      { nome: 'Potenza minima da rinnovabili', tex: r`P = K\cdot S`, simboli: r`\(K = 0{,}05\) kW/m² nuovi, \(0{,}025\) esistenti; \(S\) superficie in pianta`, unita: 'kW', memoria: true },
      { nome: 'Indice di prestazione energetica', tex: r`EP_{gl,nren} = \frac{E_{P,gl,nren}}{A_{utile}}`, simboli: 'determina la classe energetica', unita: 'kWh/m²anno', memoria: true },
      { nome: 'Copertura da rinnovabili', tex: r`60\%\ \text{ACS}\quad\text{e}\quad 60\%\ (\text{ACS}+\text{risc.}+\text{raffr.})`, simboli: 'edifici pubblici 65%', unita: '—', memoria: true },
    ],

    svolti: [
      {
        id: 'no-s01', titolo: 'Villa nuova a Melzo', fonte: 'Esercitazione 1.2, es. 1', tipo: 'Ambito e fotovoltaico',
        testo: r`Una famiglia vuole costruire ex novo una villa unifamiliare a Melzo (MI), pianta 10 m × 8 m su due piani, con pompa di calore. Sul lotto non c'era nessun edificio. In che tipo di intervento si ricade? Va installato il fotovoltaico?`,
        passi: [
          { t: 'Ambito', h: r`Titolo abilitativo nuovo, nessun edificio precedente: <b>nuova costruzione</b>. Vanno rispettati tutti i requisiti minimi su involucro e impianti.` },
          { t: 'Obblighi da rinnovabili', h: r`D.Lgs. 199/2021: 60% dell'ACS da rinnovabili e una potenza elettrica minima \(P = K\cdot S\), con \(K = 0{,}05\) kW/m² per gli edifici nuovi.` },
          { t: 'Superficie in pianta', h: r`\(S = 10 \times 8 = 80\ \text{m}^2\). Si conta una volta sola, anche se i piani sono due: è la proiezione al suolo.` },
          { t: 'Potenza', h: r`\[P = 0{,}05 \times 80 = 4\ \text{kW}\]` },
        ],
        risultato: r`Nuova costruzione · fotovoltaico obbligatorio, almeno 4 kW`,
        verifica: () => [['P', 0.05 * 80, 4]],
      },
      {
        id: 'no-s02', titolo: 'Cappotto su due facciate (Bergamo)', fonte: 'Esercitazione 1.2, es. 2', tipo: 'Ambito di intervento',
        testo: r`Condominio di 4 piani fuori terra, pianta 20 m × 10 m, altezza totale 12 m, senza interrato. Si fa il cappotto solo sulle due pareti lunghe (nord e sud). La centrale termica non viene toccata. In che ambito si ricade?`,
        passi: [
          { t: 'Involucro disperdente totale', h: r`Copertura \(20 \times 10 = 200\ \text{m}^2\); pavimento \(200\ \text{m}^2\); pareti \(2 \times (20 \times 12) + 2 \times (10 \times 12) = 720\ \text{m}^2\).
\[S_{disp,tot} = 720 + 200 + 200 = 1120\ \text{m}^2\]` },
          { t: 'Superficie dell\'intervento', h: r`\(S_{int} = 2 \times (20 \times 12) = 480\ \text{m}^2\)` },
          { t: 'Percentuale', h: r`\[\%_{int} = \frac{480}{1120} = 42{,}86\%\]` },
          { t: 'Classificazione', h: r`25% &lt; 42,86% ≤ 50% ⇒ <b>ristrutturazione importante di 2° livello</b>.` },
          { t: 'Errore comune', h: r`Dividere solo per le pareti: 480/720 = 66,7% e concludere "oltre il 50%". Il denominatore comprende sempre copertura e pavimento.` },
        ],
        risultato: r`42,86% ⇒ ristrutturazione importante di 2° livello`,
        verifica: () => [['Stot', 720 + 400, 1120], ['perc', 480 / 1120 * 100, 42.86]],
      },
      {
        id: 'no-s03', titolo: 'Cappotto totale e nuova pompa di calore', fonte: 'Esercitazione 1.2, es. 3', tipo: 'Ambito di intervento',
        testo: r`Stesso condominio dell'esercizio precedente (20 × 10 m, H = 12 m). Si isolano tutte e 4 le pareti e la copertura, e si rifà completamente la centrale termica con una nuova pompa di calore centralizzata per tutto l'edificio. In che ambito si ricade?`,
        passi: [
          { t: 'Involucro totale', h: r`Come prima: \(S_{disp,tot} = 1120\ \text{m}^2\).` },
          { t: 'Superficie dell\'intervento', h: r`Pareti \(2 \times (20 + 10) \times 12 = 720\ \text{m}^2\) + copertura \(200\ \text{m}^2\) = \(920\ \text{m}^2\)` },
          { t: 'Percentuale', h: r`\[\%_{int} = \frac{920}{1120} = 82{,}14\%\]` },
          { t: 'Classificazione', h: r`Più del 50% <b>e</b> rifacimento dell'impianto dell'intero edificio ⇒ <b>ristrutturazione importante di 1° livello</b>.` },
          { t: 'E senza l\'impianto?', h: r`Con lo stesso 82% ma senza toccare la centrale termica sarebbe rimasto un <b>2° livello</b>: le due condizioni sono congiunte.` },
        ],
        risultato: r`82,14% + impianto ⇒ ristrutturazione importante di 1° livello`,
        verifica: () => [['perc', 920 / 1120 * 100, 82.14]],
      },
      {
        id: 'no-s04', titolo: 'Un solo appartamento cambia le finestre', fonte: 'Esercitazione 1.2, es. 4', tipo: 'Ambito di intervento',
        testo: r`In un condominio di Napoli (852 m² di superficie disperdente totale) un proprietario sostituisce 4 finestre da 1,2 × 1,4 m e installa una caldaia a condensazione autonoma. In che ambito si ricade?`,
        passi: [
          { t: 'Superficie dell\'intervento', h: r`\(A_{finestra} = 1{,}2 \times 1{,}4 = 1{,}68\ \text{m}^2\); \(S_{int} = 4 \times 1{,}68 = 6{,}72\ \text{m}^2\)` },
          { t: 'Percentuale', h: r`\[\%_{int} = \frac{6{,}72}{852} = 0{,}79\%\]` },
          { t: 'Classificazione', h: r`Molto meno del 25%, più un intervento sull'impianto ⇒ <b>riqualificazione energetica</b>. È la categoria "residua" per tutti gli interventi che hanno comunque un effetto sulla prestazione energetica.` },
        ],
        risultato: r`0,79% ⇒ riqualificazione energetica`,
        errata: r`Il PDF scrive "circa 8%", ma \(6{,}72/852 = 0{,}0079\), cioè lo <b>0,79%</b> (forse è stato letto come 7,9 per mille). La conclusione, riqualificazione energetica, non cambia.`,
        verifica: () => [['perc', 6.72 / 852 * 100, 0.79, 0.01]],
      },
      {
        id: 'no-s05', titolo: 'L\'attico che isola tutto il suo piano', fonte: 'Esercitazione 1.2, es. 4-bis', tipo: 'Ambito di intervento',
        testo: r`Condominio a Roma, pianta 16 × 9 m, 5 piani da 3 m (H = 15 m), tetto piano. Il proprietario dell'attico isola la copertura, cambia i suoi serramenti, isola le pareti del solo suo piano e sostituisce la caldaia autonoma. Il pavimento contro terra non si considera disperdente. Ambito?`,
        passi: [
          { t: 'Involucro totale', h: r`Copertura \(16 \times 9 = 144\ \text{m}^2\); pareti \(2 \times (16 \times 15) + 2 \times (9 \times 15) = 750\ \text{m}^2\).
\[S_{disp,tot} = 750 + 144 = 894\ \text{m}^2\]` },
          { t: 'Superficie dell\'intervento', h: r`Pareti dell'ultimo piano \(2 \times (16 + 9) \times 3 = 150\ \text{m}^2\) + copertura \(144\ \text{m}^2\) = \(294\ \text{m}^2\) (i serramenti sono già dentro le pareti).` },
          { t: 'Percentuale', h: r`\[\%_{int} = \frac{294}{894} = 32{,}89\%\]` },
          { t: 'Classificazione', h: r`Tra 25% e 50% ⇒ <b>ristrutturazione importante di 2° livello</b>. Il cambio della caldaia autonoma non basta per il 1° livello: non è l'impianto dell'intero edificio e la soglia del 50% non è superata. <b>Attenzione agli attici</b>: la copertura pesa molto.` },
        ],
        risultato: r`32,89% ⇒ ristrutturazione importante di 2° livello`,
        verifica: () => [['Stot', 750 + 144, 894], ['perc', 294 / 894 * 100, 32.89]],
      },
      {
        id: 'no-s06', titolo: 'Recupero di un sottotetto (Brescia)', fonte: 'Esercitazione 1.2, es. 5', tipo: 'Nuova costruzione',
        testo: r`Si recupera a fini abitativi un sottotetto non riscaldato, con nuova distribuzione, terminali e una pompa di calore dedicata. Edificio sottostante: 2 piani climatizzati, pianta 12 × 10 m, altezza 6 m. Il sottotetto ha altezza media 2,5 m. Ambito?`,
        passi: [
          { t: 'Volume esistente', h: r`\(V_{esist} = 12 \times 10 \times 6 = 720\ \text{m}^3\)` },
          { t: 'Volume recuperato', h: r`\(V_{rec} = 12 \times 10 \times 2{,}5 = 300\ \text{m}^3\)` },
          { t: 'Le due soglie', h: r`\(300 &lt; 500\ \text{m}^3\), ma \[\frac{V_{rec}}{V_{esist}} = \frac{300}{720} = 41{,}67\% > 15\%\] Basta superarne una.` },
          { t: 'Classificazione', h: r`<b>Nuova costruzione</b>, limitatamente al volume recuperato.` },
        ],
        risultato: r`41,67% &gt; 15% ⇒ assimilato a nuova costruzione (solo il sottotetto)`,
        verifica: () => [['Vrec', 300, 300], ['perc', 300 / 720 * 100, 41.67]],
      },
      {
        id: 'no-s07', titolo: 'Palazzo vincolato in Città Alta', fonte: 'Esercitazione 1.2, es. 6', tipo: 'Esclusioni',
        testo: r`Edificio del Settecento a Bergamo Alta, con vincolo diretto del Codice dei Beni Culturali. La proprietà vuole coibentare le facciate, ma la Soprintendenza segnala che un cappotto esterno altererebbe i decori in stucco. Ambito?`,
        passi: [
          { t: 'Prima le esclusioni', h: r`Prima di fare percentuali si controlla se l'edificio è escluso.` },
          { t: 'Il vincolo', h: r`I beni vincolati sono esclusi dai requisiti minimi <b>solo se</b> rispettarli ne comprometterebbe il carattere storico. Qui la Soprintendenza lo ha detto esplicitamente.` },
          { t: 'Conclusione', h: r`<b>Escluso dai requisiti minimi, ma con APE</b> (se venduto o affittato serve comunque).` },
          { t: 'Variante', h: r`Se la Soprintendenza approvasse un cappotto <i>interno</i>, che non tocca le facciate, l'esclusione non varrebbe più e si classificherebbe l'intervento con le percentuali.` },
        ],
        risultato: r`Escluso dai requisiti minimi, ma con obbligo di APE`,
        verifica: () => [],
      },
      {
        id: 'no-s08', titolo: 'Una cappella', fonte: 'Esercitazione 1.2, es. 7', tipo: 'Esclusioni',
        testo: r`Cappella di San Giuseppe (provincia di Roma), 10 × 6 m, altezza 5 m. Il parroco vuole rifare l'esterno e sostituire il generatore con una pompa di calore. Ambito?`,
        passi: [
          { t: 'Destinazione d\'uso', h: r`È un <b>luogo di culto</b>.` },
          { t: 'Esclusione totale', h: r`D.Lgs. 192/2005, art. 3: i luoghi di culto sono esclusi <b>sia dai requisiti minimi sia dall'APE</b>.` },
          { t: 'Errore da non fare', h: r`Calcolare la percentuale di involucro prima di verificare le esclusioni.` },
        ],
        risultato: r`Escluso sia dai requisiti minimi sia dall'APE`,
        verifica: () => [],
      },
    ],

    facsimili: [
      {
        id: 'no-f01', titolo: 'Capannone trasformato in uffici', tipo: 'Ambito e fotovoltaico',
        testo: r`Un edificio esistente per uffici, a un piano, ha pianta 30 × 15 m e altezza 4 m. Si sostituisce la copertura con una nuova isolata, si cambiano tutti i serramenti (90 m², già compresi nelle pareti) e si rifà l'impianto di climatizzazione dell'intero edificio. Il pavimento è contro terra.
<ol type="a"><li>Calcola la superficie disperdente totale e la percentuale di intervento.</li><li>Classifica l'intervento.</li><li>Se fosse obbligatorio il fotovoltaico come per un edificio esistente, quale potenza minima servirebbe?</li></ol>`,
        suggerimento: r`I serramenti stanno dentro le pareti: contali nell'intervento, ma non sommarli di nuovo al totale.`,
        passi: [
          { t: 'a) Totale', h: r`Pareti \(2 \times (30 + 15) \times 4 = 360\ \text{m}^2\); copertura \(450\); pavimento \(450\). \(S_{disp,tot} = 1260\ \text{m}^2\)` },
          { t: 'a) Intervento', h: r`Copertura \(450\) + serramenti \(90\) = \(540\ \text{m}^2\). \[\%_{int} = \frac{540}{1260} = 42{,}86\%\]` },
          { t: 'b) Classificazione', h: r`Meno del 50%: anche se l'impianto è rifatto, è una <b>ristrutturazione importante di 2° livello</b>.` },
          { t: 'c) Fotovoltaico', h: r`\(P = 0{,}025 \times 450 = 11{,}25\ \text{kW}\)` },
        ],
        risultato: r`42,86% ⇒ 2° livello · P = 11,25 kW`,
        verifica: () => [['Stot', 360 + 900, 1260], ['perc', 540 / 1260 * 100, 42.86], ['P', 0.025 * 450, 11.25]],
      },
      {
        id: 'no-f02', titolo: 'Ampliamento di una villetta', tipo: 'Nuova costruzione',
        testo: r`Una villetta ha un volume lordo climatizzato di 600 m³. Si costruisce un ampliamento di 8 × 5 m, alto 3 m, servito da una nuova pompa di calore dedicata. Come si classifica l'ampliamento? E se fosse alto 2,2 m?`,
        suggerimento: r`Confronta il nuovo volume con il 15% dell'esistente e con 500 m³.`,
        passi: [
          { t: 'Volume nuovo', h: r`\(V = 8 \times 5 \times 3 = 120\ \text{m}^3\)` },
          { t: 'Soglie', h: r`\(120/600 = 20\% > 15\%\) ⇒ <b>nuova costruzione</b> per la parte ampliata.` },
          { t: 'Variante 2,2 m', h: r`\(V = 88\ \text{m}^3\), \(88/600 = 14{,}7\% \le 15\%\) e \(\le 500\ \text{m}^3\) ⇒ <b>ampliamento minore</b>: non è nuova costruzione.` },
        ],
        risultato: r`20% ⇒ nuova costruzione; con 2,2 m (14,7%) no`,
        verifica: () => [['perc', 120 / 600 * 100, 20], ['perc2', 88 / 600 * 100, 14.67]],
      },
    ],

    interattivi: [
      {
        id: 'no-i01', titolo: 'Classifica l\'intervento su un condominio', tipo: 'Ambito di intervento',
        genera() {
          const v = { a: rnd(12, 30, 2), b: rnd(8, 14, 1), piani: rnd(2, 6, 1), hp: 3 };
          v.H = v.piani * v.hp;
          v.caso = scegli(['lunghe', 'tutte', 'tutte+tetto', 'tetto']);
          v.imp = scegli([true, false]);
          return v;
        },
        testo: v => {
          const lav = { lunghe: 'il cappotto sulle due pareti lunghe', tutte: 'il cappotto su tutte e quattro le pareti', 'tutte+tetto': 'il cappotto su tutte le pareti e l\'isolamento della copertura', tetto: 'l\'isolamento della sola copertura' }[v.caso];
          return r`Condominio di ${v.piani} piani da 3 m, pianta ${v.a} × ${v.b} m, pavimento disperdente verso terra. Si realizza ${lav}${v.imp ? ' e si rifà la centrale termica dell\'intero edificio' : '; l\'impianto non si tocca'}. Calcola la superficie disperdente totale e la percentuale di involucro interessata, poi classifica (la categoria è nella soluzione).`;
        },
        risposte: v => {
          const pianta = v.a * v.b, pareti = 2 * (v.a + v.b) * v.H, tot = pareti + 2 * pianta;
          const s = { lunghe: 2 * v.a * v.H, tutte: pareti, 'tutte+tetto': pareti + pianta, tetto: pianta }[v.caso];
          return [
            { nome: 'Superficie disperdente totale', unita: 'm²', calc: () => tot },
            { nome: 'Percentuale di intervento', unita: '%', calc: () => s / tot * 100 },
          ];
        },
        soluzione: v => {
          const pianta = v.a * v.b, pareti = 2 * (v.a + v.b) * v.H, tot = pareti + 2 * pianta;
          const s = { lunghe: 2 * v.a * v.H, tutte: pareti, 'tutte+tetto': pareti + pianta, tetto: pianta }[v.caso];
          const p = s / tot * 100;
          return r`Pareti \(2(${v.a}+${v.b}) \times ${v.H} = ${fmt(pareti)}\) m²; copertura e pavimento \(2 \times ${fmt(pianta)}\) m²<br>\(S_{tot} = ${fmt(tot)}\) m²; \(S_{int} = ${fmt(s)}\) m²<br>\(\%_{int} = ${fmt(p, 2)}\%\) ⇒ <b>${categoria(p, v.imp)}</b>${p > 50 && !v.imp ? ' (oltre il 50%, ma senza rifare l\'impianto dell\'intero edificio)' : ''}`;
        },
      },
      {
        id: 'no-i02', titolo: 'Potenza fotovoltaica obbligatoria', tipo: 'Rinnovabili',
        genera() { return { a: rnd(8, 40, 1), b: rnd(6, 20, 1), piani: rnd(1, 5, 1), nuovo: scegli([true, false]) }; },
        testo: v => r`Edificio ${v.nuovo ? 'di nuova costruzione' : 'esistente sottoposto a ristrutturazione importante'}, pianta ${v.a} × ${v.b} m, ${v.piani} piani. Quale potenza minima da rinnovabili impone il D.Lgs. 199/2021?`,
        risposte: v => [{ nome: 'Potenza minima P', unita: 'kW', calc: () => (v.nuovo ? 0.05 : 0.025) * v.a * v.b }],
        soluzione: v => r`\(S = ${v.a} \times ${v.b} = ${v.a * v.b}\) m² (in pianta: il numero di piani non conta)<br>\(K = ${v.nuovo ? '0{,}05' : '0{,}025'}\) kW/m²<br>\(P = K\cdot S = ${fmt((v.nuovo ? 0.05 : 0.025) * v.a * v.b, 2)}\) kW`,
      },
      {
        id: 'no-i03', titolo: 'Recupero o ampliamento: nuova costruzione?', tipo: 'Nuova costruzione',
        genera() { return { Ve: rnd(300, 4000, 50), a: rnd(5, 15, 1), b: rnd(4, 12, 1), h: rnd(2.4, 3.2, 0.2) }; },
        testo: v => r`Un edificio ha un volume climatizzato di ${fmt(v.Ve)} m³. Si recupera un volume non climatizzato di ${v.a} × ${v.b} m, alto ${fmt(v.h)} m, con un nuovo impianto dedicato. Calcola il volume recuperato e la sua percentuale rispetto all'esistente.`,
        risposte: v => [
          { nome: 'Volume recuperato', unita: 'm³', calc: () => v.a * v.b * v.h },
          { nome: 'Percentuale sull\'esistente', unita: '%', calc: () => v.a * v.b * v.h / v.Ve * 100 },
        ],
        soluzione: v => { const V = v.a * v.b * v.h, p = V / v.Ve * 100; return r`\(V_{rec} = ${v.a} \times ${v.b} \times ${fmt(v.h)} = ${fmt(V, 1)}\) m³; \(${fmt(V, 1)}/${fmt(v.Ve)} = ${fmt(p, 2)}\%\)<br>${p > 15 || V > 500 ? `<b>Nuova costruzione</b> (limitatamente al volume recuperato): ${p > 15 ? 'supera il 15%' : ''}${p > 15 && V > 500 ? ' e ' : ''}${V > 500 ? 'supera 500 m³' : ''}.` : '<b>Non</b> è nuova costruzione: ≤ 15% e ≤ 500 m³.'}`; },
      },
    ],

    quiz: [
      { id: 'no-q01', d: 'Un intervento interessa il 60% della superficie disperdente, ma l\'impianto non viene toccato. È:', o: ['ristrutturazione importante di 2° livello', 'ristrutturazione importante di 1° livello', 'riqualificazione energetica', 'nuova costruzione'], c: 0, s: 'Per il 1° livello servono entrambe le condizioni: >50% e rifacimento dell\'impianto dell\'intero edificio.' },
      { id: 'no-q02', d: 'Nel calcolo della percentuale di intervento, il denominatore è:', o: ['tutta la superficie disperdente: pareti, copertura e pavimento', 'solo le pareti verticali', 'la superficie utile calpestabile', 'la superficie in pianta'], c: 0, s: 'Errore classico: dividere solo per le pareti.' },
      { id: 'no-q03', d: 'Un luogo di culto è:', o: ['escluso sia dai requisiti minimi sia dall\'APE', 'escluso solo dai requisiti minimi', 'soggetto a tutto come gli altri edifici', 'escluso solo dall\'APE'], c: 0, s: 'D.Lgs. 192/2005 art. 3: esclusione totale.' },
      { id: 'no-q04', d: 'Un recupero di sottotetto di 300 m³ su un edificio di 720 m³ è:', o: ['assimilato a nuova costruzione', 'riqualificazione energetica', 'escluso perché sotto i 500 m³', 'ristrutturazione di 2° livello'], c: 0, s: '300/720 = 42% > 15%: basta superare una delle due soglie.' },
      { id: 'no-q05', d: 'Il coefficiente K per la potenza fotovoltaica di un edificio nuovo vale:', o: ['0,05 kW/m²', '0,025 kW/m²', '0,5 kW/m²', '5 kW/m²'], c: 0, s: '5 kW ogni 100 m² di superficie in pianta; 0,025 per gli esistenti.' },
      { id: 'no-q06', d: 'La classe energetica di un edificio si basa su:', o: ['EP_gl,nren, l\'energia primaria globale non rinnovabile per m²', 'la trasmittanza delle pareti', 'EP_gl,tot', 'la potenza della caldaia'], c: 0, s: 'Si confronta EP_gl,nren con quello dell\'edificio di riferimento standard.' },
      { id: 'no-q07', d: 'L\'APE ha una validità massima di:', o: ['10 anni', '5 anni', '20 anni', 'illimitata'], c: 0, s: 'Decade prima se cambiano la prestazione o la destinazione d\'uso, o se mancano i controlli degli impianti.' },
      { id: 'no-q08', d: 'Un nZEB deve coprire con rinnovabili almeno:', o: ['il 60% dei consumi', 'il 100% dei consumi', 'il 25% dei consumi', 'il 10% dei consumi'], c: 0, s: 'Rinnovabili prodotte in loco o nelle vicinanze. Lo ZEB ha in più zero emissioni da fossili in loco.' },
      { id: 'no-q09', d: 'Un edificio vincolato è escluso dai requisiti minimi:', o: ['solo se rispettarli ne altererebbe in modo sostanziale il carattere', 'sempre, per il solo fatto di essere vincolato', 'mai', 'solo se ha più di 100 anni'], c: 0, s: 'L\'esclusione non è automatica. L\'APE serve comunque.' },
      { id: 'no-q10', d: 'Nella classificazione energetica, gli impianti dell\'edificio di riferimento sono:', o: ['standard, senza fonti rinnovabili', 'quelli reali dell\'edificio', 'quelli reali con le rinnovabili', 'assenti'], c: 0, s: 'Così l\'edificio reale viene premiato se usa tecnologie più efficienti e rinnovabili.' },
      { id: 'no-q11', d: 'Le Regioni possono emanare norme sull\'efficienza energetica:', o: ['purché non meno restrittive di quelle nazionali', 'solo meno restrittive', 'no, vale solo la legge nazionale', 'solo per gli edifici pubblici'], c: 0, s: 'La Lombardia ha ad esempio anticipato gli nZEB al 2016.' },
      { id: 'no-q12', d: 'Sostituire 4 finestre in un condominio di 850 m² disperdenti è:', o: ['riqualificazione energetica', 'ristrutturazione importante di 2° livello', 'escluso da tutto', 'nuova costruzione'], c: 0, s: 'Meno dell\'1% dell\'involucro: è un intervento che comunque incide sulla prestazione.' },
      { id: 'no-q13', d: 'Un box auto è:', o: ['escluso da requisiti minimi e APE', 'soggetto ai requisiti minimi', 'soggetto solo all\'APE', 'nuova costruzione'], c: 0, s: 'Il suo uso normale non prevede climatizzazione.' },
      { id: 'no-q14', d: 'Con la direttiva 2018/844, negli edifici non residenziali con più di 10 posti auto serve:', o: ['almeno 1 punto di ricarica ogni 10 posti', 'un punto di ricarica per ogni posto', 'un impianto fotovoltaico da 10 kW', 'nessun obbligo'], c: 0, s: 'Elettromobilità: obbligo dal 1° gennaio 2025.' },
    ],

    aperte: [
      {
        id: 'no-a01', d: 'Descrivi gli ambiti di intervento previsti dal decreto requisiti minimi e come si distinguono.',
        punti: ['Nuova costruzione, anche ampliamenti/recuperi > 15% o > 500 m³', '1° livello: > 50% dell\'involucro + impianto dell\'intero edificio (congiunte)', '2° livello: > 25%', 'Riqualificazione: ≤ 25% o solo impianti', 'Percentuale su tutta la superficie disperdente', 'Prima si controllano le esclusioni'],
        modello: r`<p>Prima si verifica che l'edificio non sia escluso (luoghi di culto, box, fabbricati isolati sotto 50 m², beni vincolati la cui alterazione sarebbe sostanziale). Poi: è <b>nuova costruzione</b> un edificio con titolo abilitativo nuovo, una demolizione e ricostruzione, o un ampliamento/recupero con nuovo volume climatizzato oltre il 15% dell'esistente o oltre 500 m³. Per gli altri interventi si calcola la percentuale della superficie disperdente lorda <b>totale</b> (pareti, copertura e pavimento) interessata: oltre il 50% <b>e</b> con rifacimento dell'impianto dell'intero edificio è <b>ristrutturazione importante di 1° livello</b>; oltre il 25% è di <b>2° livello</b>; fino al 25%, o solo impianti, è <b>riqualificazione energetica</b>. Ogni categoria ha verifiche diverse: dalle più complete (H'T, EP, Asol,est, efficienze) per nuovo e 1° livello, fino alle sole trasmittanze dei componenti per la riqualificazione.</p>`,
      },
      {
        id: 'no-a02', d: 'Cosa prevede il D.Lgs. 199/2021 sull\'uso delle fonti rinnovabili negli edifici?',
        punti: ['Nuovi edifici e ristrutturazioni rilevanti', '60% ACS e 60% di ACS + riscaldamento + raffrescamento', 'P = K·S con K = 0,05 (nuovi) o 0,025 (esistenti) kW/m²', 'S superficie in pianta, senza pertinenze', 'Edifici pubblici: 65% e +10% di potenza', 'Integrazione architettonica dei moduli'],
        modello: r`<p>Il decreto impone che i nuovi edifici e quelli sottoposti a ristrutturazione rilevante coprano con fonti rinnovabili il 60% dei consumi per acqua calda sanitaria e il 60% della somma dei consumi di ACS, riscaldamento e raffrescamento. Impone inoltre una potenza elettrica minima da rinnovabili \(P = K\cdot S\), con \(K = 0{,}05\) kW/m² per gli edifici nuovi e \(0{,}025\) per gli esistenti, dove \(S\) è la superficie in pianta. Per gli edifici pubblici le quote salgono al 65% e la potenza del 10%. I moduli devono essere integrati: sui tetti a falda aderenti e con la stessa inclinazione, sui tetti piani non più alti della balaustra o di 30 cm.</p>`,
      },
      {
        id: 'no-a03', d: 'Che cos\'è l\'APE, quanto dura, quando decade e cosa contiene?',
        punti: ['Attestato della prestazione energetica, classe da EP_gl,nren', 'Validità massima 10 anni', 'Decade per lavori, cambio d\'uso o mancati controlli degli impianti', 'Obbligatorio in vendita e locazione; affisso negli edifici pubblici > 500 m²', 'Certificatore terzo e accreditato, con sopralluogo', 'Contenuto: classe, faccine, fonti, CO₂, interventi raccomandati'],
        modello: r`<p>L'<b>Attestato di Prestazione Energetica</b> certifica la prestazione dell'edificio calcolata in condizioni standard e ne indica la classe (A4…G), ottenuta confrontando \(EP_{gl,nren}\) con quello dell'edificio di riferimento. Vale al massimo 10 anni dalla registrazione nel catasto energetico, ma decade prima in caso di lavori che modificano la prestazione, cambio di destinazione d'uso o mancati controlli degli impianti. È obbligatorio per vendita e affitto e va esposto negli edifici aperti al pubblico con più di 500 m². Lo redige un certificatore accreditato e terzo, che deve fare almeno un sopralluogo. Contiene la classe e le "faccine" sulla qualità dell'involucro, le fonti energetiche usate, le emissioni di CO₂ e gli interventi raccomandati.</p>`,
      },
      {
        id: 'no-a04', d: 'Che differenza c\'è tra verifica progettuale e classificazione energetica?',
        punti: ['Entrambe usano un edificio di riferimento con stessa geometria, orientamento e uso', 'Verifica: energia primaria totale, impianti reali con efficienze fissate → rispetto dei requisiti minimi', 'Classificazione: energia primaria non rinnovabile, impianti standard senza FER → classe', 'La classificazione premia efficienza e rinnovabili'],
        modello: r`<p>Entrambe confrontano l'edificio reale con un <b>edificio di riferimento</b> uguale per geometria, orientamento, ubicazione e uso, ma con caratteristiche fissate dalla norma. La <b>verifica progettuale</b> lavora sull'energia primaria <i>totale</i> e usa gli impianti reali con efficienze predefinite: serve a dimostrare che il progetto rispetta i requisiti minimi. La <b>classificazione energetica</b> lavora sull'energia primaria <i>non rinnovabile</i> e usa per il riferimento impianti standard senza rinnovabili: in questo modo un edificio reale con impianti efficienti e fonti rinnovabili risulta migliore del riferimento e ottiene una classe più alta.</p>`,
      },
      {
        id: 'no-a05', d: 'Che cosa sono gli edifici nZEB e ZEB?',
        punti: ['nZEB: altissima prestazione, fabbisogno quasi nullo, ≥ 60% da rinnovabili in loco o vicine', 'Obbligo per tutti i nuovi edifici dal 2021 (pubblici dal 2019; Lombardia dal 2016)', 'ZEB: in più zero emissioni da fossili in loco', 'Obiettivi UE: −55% al 2030, neutralità al 2050'],
        modello: r`<p>Un <b>nZEB</b> (nearly Zero Energy Building) è un edificio ad altissima prestazione, con fabbisogno molto basso coperto almeno al 60% da rinnovabili prodotte in loco o nelle vicinanze. La direttiva 2010/31 lo ha reso obbligatorio per tutti i nuovi edifici dal 2021 (dal 2019 per quelli pubblici; la Lombardia lo ha anticipato al 2016). Lo <b>ZEB</b> (Zero Emission Building), introdotto dalla direttiva del 2024, va oltre: oltre al fabbisogno minimo non deve produrre emissioni in loco da combustibili fossili. Rientrano negli obiettivi europei: −55% di emissioni al 2030 rispetto al 1990 e neutralità climatica al 2050.</p>`,
      },
    ],

    flashcard: [
      { id: 'no-c01', f: 'Soglia per la ristrutturazione di 1° livello', r: '> 50% della superficie disperdente E rifacimento dell\'impianto dell\'intero edificio' },
      { id: 'no-c02', f: 'Soglia per la ristrutturazione di 2° livello', r: '> 25% della superficie disperdente' },
      { id: 'no-c03', f: 'Ampliamento o recupero = nuova costruzione quando…', r: 'nuovo volume > 15% dell\'esistente OPPURE > 500 m³' },
      { id: 'no-c04', f: 'Potenza minima da rinnovabili', r: r`\(P = K\cdot S\); K = 0,05 kW/m² (nuovi), 0,025 (esistenti); S in pianta` },
      { id: 'no-c05', f: 'Quote di rinnovabili (D.Lgs. 199/2021)', r: '60% dell\'ACS e 60% di ACS + riscaldamento + raffrescamento (65% pubblici)' },
      { id: 'no-c06', f: 'Esclusi da requisiti minimi e APE', r: 'Luoghi di culto, box/cantine/depositi, fabbricati isolati < 50 m², edifici industriali climatizzati per il processo, rurali senza impianti, strutture temporanee ≤ 6 mesi' },
      { id: 'no-c07', f: 'Validità dell\'APE', r: '10 anni al massimo' },
      { id: 'no-c08', f: 'Indice che dà la classe energetica', r: 'EP_gl,nren [kWh/m²anno], confrontato con l\'edificio di riferimento standard' },
      { id: 'no-c09', f: 'Classe A4 e classe G', r: 'A4: meno del 40% del riferimento. G: oltre 3,5 volte' },
      { id: 'no-c10', f: 'nZEB', r: 'Edificio a energia quasi zero: fabbisogno minimo, ≥ 60% coperto da rinnovabili' },
    ],
  };
})();
