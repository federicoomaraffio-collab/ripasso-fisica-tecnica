// UNITÀ 7 (prima parte): ciclo cellulare, mitosi, meiosi, gametogenesi e fecondazione
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('cc');
  const { rnd, scegli } = BIO.util;
  // [fase, ploidia, quantità di DNA in c, cromosomi in unità di n, cromatidi in unità di n]
  const FASI = [['G1', '2n', 2, 2, 2], ['G2', '2n', 4, 2, 4], ['metafase della mitosi', '2n', 4, 2, 4], ['anafase della mitosi', '2n', 4, 4, 4], ['metafase I', '2n', 4, 2, 4], ['profase II (una delle due cellule)', 'n', 2, 1, 2], ['spermatidio', 'n', 1, 1, 1]];
  BIO.contenuti.ciclo = {
    teoria: [
      { id: 'fasi', titolo: 'Fasi del ciclo', html: `
<p><b>Interfase</b>: G1 (crescita, decisione), <b>S</b> (replicazione del DNA e duplicazione del centrosoma), G2 (preparazione). <b>Fase M</b>: mitosi + citodieresi, circa 1 ora su 24. <b>G0</b>: quiescenza.</p>
<table class="tab"><tr><th>Cellule (Bizzozero)</th><th>Esempi</th></tr><tr><td>Labili: si dividono sempre</td><td>Epidermide, midollo osseo</td></tr><tr><td>Stabili: rientrano se stimolate</td><td>Fegato</td></tr><tr><td>Perenni: restano in G0</td><td>Neuroni, muscolo cardiaco</td></tr></table>` },
      { id: 'cicline', titolo: 'Cicline, Cdk e checkpoint', html: `
<p>Le <b>Cdk</b> sono in quantità costante, ma attive solo con una <b>ciclina</b>, il cui livello oscilla (sintesi e proteasoma).</p>
<table class="tab"><tr><th>Complesso</th><th>Quando</th></tr><tr><td>Ciclina <b>D</b> – Cdk4/6</td><td>G1, dopo i fattori di crescita</td></tr><tr><td>Ciclina <b>E</b> – Cdk2</td><td>G1/S</td></tr><tr><td>Ciclina <b>A</b> – Cdk2 (poi Cdk1)</td><td>S e G2</td></tr><tr><td>Ciclina <b>B</b> – Cdk1 (MPF)</td><td>G2/M</td></tr></table>
<p>Cdk1: frenata da <b>Wee1</b>, attivata da <b>Cdc25</b>. Inibitori (CKI): <b>INK4</b> (p16…) blocca Cdk4/6; <b>Cip/Kip</b> (p21, p27, p57) soprattutto i complessi con Cdk2.</p>
<p><b>Punto di restrizione</b> (fine G1): ciclina D-Cdk4/6 fosforila <b>Rb</b> → Rb lascia <b>E2F</b> → geni della fase S e ciclina E → altra fosforilazione di Rb. Da qui non serve più il fattore di crescita.</p>
<p>Checkpoint: <b>G1</b> (ambiente e DNA), <b>G2/M</b> (DNA replicato e integro), <b>fuso</b> (tutti i cinetocori agganciati).</p>` },
      { id: 'mitosi', titolo: 'Mitosi e citodieresi', html: `
<table class="tab"><tr><th>Fase</th><th>Evento chiave</th></tr>
<tr><td>Profase</td><td>Condensazione, i centrosomi si separano, sparisce il nucleolo</td></tr><tr><td>Prometafase</td><td>L'involucro si frammenta (Cdk1 fosforila le <b>lamine</b>); i microtubuli catturano i cinetocori</td></tr><tr><td>Metafase</td><td>Piastra equatoriale, massima condensazione</td></tr><tr><td>Anafase</td><td>Si separano i <b>cromatidi fratelli</b>. A: si accorciano i microtubuli del cinetocore. B: si allontanano i poli</td></tr><tr><td>Telofase</td><td>Decondensazione, nuovi involucri</td></tr></table>
<p>Microtubuli: del <b>cinetocore</b>, <b>polari</b>, <b>astrali</b>. Il complesso <b>NDC80</b> li aggancia; <b>Aurora B</b> stacca gli agganci senza tensione.</p>
<p><b>APC/C-Cdc20</b> (ubiquitina ligasi) marca: <b>securina</b> → si libera la <b>separasi</b> → taglia le coesine → anafase; <b>ciclina B</b> → Cdk1 si spegne → uscita dalla mitosi.</p>
<p><b>Citodieresi</b>. Animali: anello di <b>actina e miosina II</b>. Piante: <b>piastra cellulare</b> da vescicole del Golgi. <b>Mitosi asimmetrica</b>: le figlie ricevono determinanti diversi.</p>` },
      { id: 'meiosi', titolo: 'Meiosi', html: `
<p>Una replicazione, <b>due</b> divisioni → 4 cellule aploidi diverse. <b>Meiosi I riduzionale</b>: si separano gli <b>omologhi</b>. <b>Meiosi II equazionale</b>: i cromatidi fratelli, <b>senza</b> nuova fase S.</p>
<p>Profase I: <b>L</b>eptotene (condensazione), <b>Z</b>igotene (sinapsi), <b>P</b>achitene (<b>crossing over</b>), <b>D</b>iplotene (chiasmi visibili), <b>D</b>iacinesi. «<b>L</b>e <b>Z</b>ie <b>P</b>azze <b>D</b>i <b>D</b>iana».</p>
<p>Variabilità: assortimento indipendente (<b>2²³</b>, oltre 8 milioni), crossing over, fecondazione.</p>
<table class="tab"><tr><th>Uomo</th><th>Ploidia</th><th>DNA</th><th>Cromosomi</th><th>Cromatidi</th></tr>
<tr><td>G1</td><td>2n</td><td>2c</td><td>46</td><td>46</td></tr><tr><td>G2, metafase</td><td>2n</td><td>4c</td><td>46</td><td>92</td></tr><tr><td>Anafase mitotica</td><td>2n (4n per alcuni testi)</td><td>4c</td><td>92</td><td>92</td></tr><tr><td>Dopo la meiosi I</td><td>n</td><td>2c</td><td>23</td><td>46</td></tr><tr><td>Dopo la meiosi II</td><td>n</td><td>c</td><td>23</td><td>23</td></tr></table>
<p>Il numero di cromosomi si conta dai <b>centromeri</b>.</p>` },
      { id: 'aneuploidia', titolo: 'Cause di aneuploidia', html: `
<p><b>Non disgiunzione in meiosi I</b>: tutti i gameti sono anomali (2 con n+1, 2 con n−1). <b>In meiosi II</b>: metà normali, uno n+1, uno n−1. <b>In mitosi</b>: mosaicismo.</p>
<p>Altre cause: checkpoint del fuso difettoso, perdita di coesine, centrosomi in più. <b>Età materna</b>: l'ovocita resta in diplotene per decenni e le coesine si deteriorano.</p>` },
      { id: 'gameti', titolo: 'Gametogenesi e fecondazione', html: `
<table class="tab"><tr><th></th><th>Spermatogenesi</th><th>Ovogenesi</th></tr>
<tr><td>Inizio</td><td>Pubertà, continua</td><td>Vita fetale</td></tr><tr><td>Blocchi</td><td>Nessuno</td><td><b>Profase I</b> (fino all'ovulazione), <b>metafase II</b> (fino alla fecondazione)</td></tr><tr><td>Prodotti</td><td>4 spermatozoi</td><td>1 uovo + globuli polari</td></tr></table>
<p>Spermatogonio (2n) → spermatocita I (2n, <b>4c</b>) → II (n, 2c) → spermatidio (n, c) → <b>spermiogenesi</b>: acrosoma, flagello. Sostegno: cellule del <b>Sertoli</b>.</p>
<p>Fecondazione, di solito nella tuba: capacitazione → reazione acrosomiale → fusione → <b>reazione corticale</b> (blocca la polispermia) → fine della meiosi II → pronuclei → zigote.</p>` },
      { id: 'trappole', titolo: 'Trappole e correzioni alle slide', html: `
<div class="errata"><b>Slide unità 7, pp. 104 e 106</b>: spermatociti I e ovociti I sono indicati come (2n, 2c). Entrano in meiosi <b>dopo</b> la replicazione, quindi sono <b>2n, 4c</b>, come dice la tabella a p. 93 delle stesse slide.</div>
<div class="errata"><b>Slide unità 7, p. 74</b>: chiama la tetrade «quattro cromatidi fratelli». Sono quattro cromatidi, ma fratelli solo <b>a due a due</b>; il crossing over avviene tra i <b>non</b> fratelli.</div>
<div class="errata"><b>Slide unità 7, p. 103</b>: dice che lo spermatozoo acquista motilità nell'epididimo «con l'aggiunta della coda». Il flagello si forma prima, nella <b>spermiogenesi</b> (p. 104); nell'epididimo matura la motilità.</div>
<ul><li>In fase S raddoppia il <b>DNA</b>, non il numero di cromosomi.</li><li>L'ovulazione rilascia un ovocita <b>II</b> in metafase II, non un uovo.</li><li>Cinetocore: uno per cromatidio.</li></ul>` },
    ],
    mappa: `flowchart TD
  FC["Fattori di crescita"] --> D["Ciclina D, Cdk4/6"]:::chiave
  D --> RB["Rb fosforilata, E2F libero"]:::chiave
  RB --> S["Fase S"]:::base
  S --> G2["G2, ciclina B, Cdk1"]
  G2 --> M["Mitosi<br/>2n in 2n"]:::base
  G2 --> ME["Meiosi<br/>2n in n"]:::base
  M --> AP["APC/C<br/>securina, ciclina B"]:::chiave
  AP --> AN["Anafase e citodieresi"]
  ME --> CO["Crossing over<br/>pachitene"]
  ME --> ND["Non disgiunzione"]
  ME --> GA["Gameti"]
  click D "#/arg/ciclo/teoria/cicline"
  click S "#/arg/ciclo/teoria/fasi"
  click M "#/arg/ciclo/teoria/mitosi"
  click ME "#/arg/ciclo/teoria/meiosi"
  click ND "#/arg/ciclo/teoria/aneuploidia"
  click GA "#/arg/ciclo/teoria/gameti"` + BIO.STILE,
    svolti: [
      { id: 'cc-s01', titolo: 'Un animale con 2n = 8', tipo: 'Ploidia', testo: 'Una cellula ha 2n = 8. Quanti cromosomi e cromatidi ha in metafase della mitosi? E ciascuna cellula dopo la meiosi I?',
        passi: [{ t: 'Metafase', h: 'DNA già replicato: 8 cromosomi, ciascuno con 2 cromatidi = 16.' }, { t: 'Meiosi I', h: 'Si separano gli omologhi: 4 cromosomi per cellula, ancora doppi = 8 cromatidi.' }], risultato: 'Metafase 8 e 16; dopo la meiosi I 4 e 8', verifica: () => [['cromatidi', 8 * 2, 16], ['dopo MI', 8 / 2 * 2, 8]] },
      { id: 'cc-s02', titolo: 'In quale divisione è avvenuto l\'errore?', tipo: 'Non disgiunzione', testo: 'Un ragazzo 47,XXY ha ricevuto due X, entrambi diversi tra loro e uguali ai due X della madre. Dove è avvenuta la non disgiunzione? E se i due X fossero stati identici tra loro?',
        passi: [{ t: 'Due X diversi', h: 'Sono i due omologhi: non si sono separati in meiosi I materna.' }, { t: 'Due X identici', h: 'Sono cromatidi fratelli: errore in meiosi II materna.' }, { t: 'Attenzione', h: 'Il crossing over complica il quadro: si confrontano marcatori vicini al centromero.' }], risultato: 'Meiosi I materna; con X identici, meiosi II' },
      { id: 'cc-s03', titolo: 'Una ciclina B indistruttibile', tipo: 'Ragionamento', testo: 'Una cellula esprime una ciclina B che APC/C non riesce a marcare. Dove si ferma?',
        passi: [{ t: 'Cosa funziona ancora', h: 'APC/C degrada la securina: la separasi taglia le coesine e i cromatidi si separano.' }, { t: 'Cosa manca', h: 'Cdk1 resta attiva: niente decondensazione, niente involucri, niente citodieresi.' }], risultato: 'In tarda anafase: non esce dalla mitosi' },
    ],
    interattivi: [
      { id: 'cc-i01', titolo: 'Cromosomi e cromatidi', tipo: 'Ploidia',
        genera: () => ({ n: rnd(2, 24), f: scegli(FASI) }),
        testo: v => `Una specie ha 2n = ${2 * v.n}. In <b>${v.f[0]}</b>, quanti cromosomi e quante molecole di DNA (cromatidi) ha la cellula?`,
        risposte: [{ nome: 'Cromosomi', unita: '', calc: v => v.f[3] * v.n, tol: 0 }, { nome: 'Cromatidi', unita: '', calc: v => v.f[4] * v.n, tol: 0 }],
        soluzione: v => `n = ${v.n}. Ploidia ${v.f[1]}, DNA ${v.f[2] === 1 ? '' : v.f[2]}c: ${v.f[3] * v.n} cromosomi (conta i centromeri) e ${v.f[4] * v.n} cromatidi.` },
      { id: 'cc-i02', titolo: 'Gameti per assortimento', tipo: 'Meiosi',
        genera: () => ({ n: rnd(2, 12) }),
        testo: v => `Senza crossing over, quanti tipi di gameti può produrre un organismo con 2n = ${2 * v.n}?`,
        risposte: [{ nome: 'Tipi di gameti', unita: '', calc: v => 2 ** v.n, tol: 0 }],
        soluzione: v => `2<sup>n</sup> = 2<sup>${v.n}</sup> = ${2 ** v.n}.` },
    ],
    quiz: quiz([
      ['Il livello delle cicline varia nel ciclo perché:', ['vengono sintetizzate e poi degradate dal proteasoma', 'vengono secrete dalla cellula', 'il loro gene viene perso a ogni mitosi e poi recuperato', 'si legano al DNA in fase S', 'sono attive solo in G0'], 'Le Cdk invece restano circa costanti.'],
      ['Quale complesso avvia l\'ingresso in mitosi?', ['Ciclina B – Cdk1', 'Ciclina D – Cdk4', 'Ciclina E – Cdk2', 'Ciclina A – Cdk4', 'Ciclina D – Cdk6'], 'È l\'MPF.'],
      ['Quando Rb viene fosforilata:', ['rilascia E2F', 'lega E2F più saldamente', 'viene secreta', 'attiva p21', 'taglia le coesine'], 'E2F libero accende i geni della fase S.'],
      ['Che cosa impedisce il passaggio da metafase ad anafase se un cinetocore non è agganciato?', ['Il checkpoint del fuso, che inibisce APC/C', 'p53, che induce p21', 'Rb, che lega E2F', 'La separasi attiva, che blocca la securina', 'Wee1, che fosforila Cdk4'], 'Basta un solo cinetocore libero.'],
      ['La separasi viene attivata quando:', ['la securina è degradata', 'la ciclina D si accumula', 'la coesina è fosforilata da Aurora B', 'la lamina si ricostituisce', 'il DNA viene replicato'], 'APC/C marca la securina, che la teneva inattiva.'],
      ['In quale fase i cromosomi si osservano meglio per il cariotipo?', ['Metafase', 'Interfase', 'Telofase', 'Fase S', 'Anafase'], 'Sono al massimo della condensazione.'],
      ['In anafase I della meiosi si separano:', ['i cromosomi omologhi', 'i cromatidi fratelli', 'i centrioli', 'i due filamenti del DNA', 'i globuli polari'], 'I cromatidi fratelli restano uniti al centromero fino all\'anafase II.'],
      ['Il crossing over avviene in:', ['pachitene', 'leptotene', 'zigotene', 'diplotene', 'diacinesi'], 'I chiasmi diventano visibili dopo, in diplotene.'],
      ['Uno spermatocita secondario umano ha:', ['23 cromosomi e 46 cromatidi', '46 cromosomi e 92 cromatidi', '23 cromosomi e 23 cromatidi', '46 cromosomi e 46 cromatidi', '46 cromosomi e 23 cromatidi'], 'È n, 2c: la meiosi I ha separato gli omologhi, non i cromatidi.'],
      ['L\'ovocita secondario completa la meiosi II:', ['al momento della fecondazione', 'alla pubertà', 'prima della nascita, nell\'ovaio fetale', 'durante l\'ovulazione', 'all\'impianto in utero'], 'È bloccato in metafase II.'],
      ['Se la non disgiunzione avviene in meiosi I, i quattro prodotti sono:', ['tutti anomali: due n+1 e due n−1', 'due normali, uno n+1 e uno n−1', 'tutti normali', 'tutti n+1', 'tre normali e uno n+1'], 'Due normali si ottengono se l\'errore è in meiosi II.'],
      ['Nelle cellule animali la citodieresi richiede:', ['un anello di actina e miosina II', 'una piastra di vescicole del Golgi', 'un anello di filamenti intermedi', 'la contrazione dei microtubuli astrali', 'la formazione di un setto di peptidoglicano'], 'La piastra cellulare è delle piante, il setto dei batteri.'],
      ['Durante la fase S di una cellula umana:', ['il DNA raddoppia ma i cromosomi restano 46', 'i cromosomi diventano 92', 'la ploidia passa da 2n a 4n fino alla mitosi successiva', 'si forma il fuso', 'gli omologhi si appaiano'], 'Ogni cromosoma passa da uno a due cromatidi.'],
      ['La proteina p16 ferma il ciclo inibendo:', ['Cdk4 e Cdk6', 'Cdk1', 'APC/C', 'Cdc25', 'la telomerasi'], 'È della famiglia INK4. p21 appartiene invece a Cip/Kip.'],
    ]),
    completa: completa([
      ['La fase di quiescenza in cui la cellula non si divide si indica con ____.', ['G0', 'G zero', 'fase G0']],
      ['Il momento di G1 oltre il quale la cellula completa il ciclo anche senza fattori di crescita è il punto di ____.', 'restrizione'],
      ['Nell\'anafase della mitosi si separano i ____ fratelli.', ['cromatidi', 'cromatidi']],
      ['La proteina che tiene inattiva la separasi è la ____.', 'securina'],
      ['L\'appaiamento dei cromosomi omologhi in profase I si chiama ____.', 'sinapsi'],
      ['I punti in cui restano uniti gli omologhi dopo il crossing over si chiamano ____.', ['chiasmi', 'chiasma']],
      ['La meiosi I è detta ____ perché dimezza il numero di cromosomi.', ['riduzionale']],
      ['La trasformazione degli spermatidi in spermatozoi si chiama ____.', ['spermiogenesi', 'spermioistogenesi']],
      ['L\'ubiquitina ligasi che avvia l\'anafase ha sigla ____.', ['APC/C', 'APC', 'ciclosoma']],
      ['La vescicola enzimatica sulla testa dello spermatozoo si chiama ____.', ['acrosoma']],
    ]),
    aperte: aperte([
      ['Come un fattore di crescita porta una cellula in fase S?', ['RTK e Ras-MAPK', 'Ciclina D', 'Rb fosforilata', 'E2F', 'Ciclina E e feedback positivo'], 'Il fattore attiva un recettore tirosin-chinasico e la via Ras-MAPK, che fa sintetizzare ciclina D. Ciclina D-Cdk4/6 fosforila Rb, che lascia E2F. E2F accende i geni della fase S e la ciclina E; ciclina E-Cdk2 fosforila ancora Rb. Il feedback positivo rende la decisione irreversibile: punto di restrizione superato.'],
      ['Perché il rischio di trisomia 21 aumenta con l\'età materna?', ['Ovociti in meiosi dalla vita fetale', 'Blocco in profase I', 'Coesine non rinnovate', 'Non disgiunzione', 'Differenza con lo sperma'], 'Gli ovociti entrano in meiosi I prima della nascita e restano in diplotene fino all\'ovulazione, anche per 40 anni. Le coesine che tengono insieme omologhi e cromatidi si perdono e non vengono sostituite, quindi la separazione è meno affidabile. Gli spermatozoi vengono invece prodotti di continuo.'],
    ]),
    carte: carte([
      ['MPF', 'Ciclina B-Cdk1: avvia la mitosi'],
      ['Wee1 e Cdc25', 'Chinasi che inibisce Cdk1 · fosfatasi che la attiva'],
      ['INK4 e Cip/Kip', 'p15, p16, p18, p19 · p21, p27, p57'],
      ['E2F', 'Fattore di trascrizione trattenuto da Rb'],
      ['NDC80', 'Aggancia il cinetocore ai microtubuli'],
      ['Aurora B', 'Stacca gli agganci sbagliati, privi di tensione'],
      ['Anafase A e B', 'I cromatidi vanno ai poli · i poli si allontanano'],
      ['Microtubuli astrali', 'Posizionano il fuso, ancorati alla corteccia'],
      ['Fasi della profase I', 'Leptotene, zigotene, pachitene, diplotene, diacinesi'],
      ['Complesso sinaptonemale', 'Tiene appaiati gli omologhi durante la sinapsi'],
      ['Numero di gameti per assortimento', '2²³, oltre 8 milioni'],
      ['Spermatocita I e II', '2n, 4c · n, 2c'],
      ['Blocchi dell\'ovocita', 'Profase I (diplotene) e metafase II'],
      ['Reazione corticale', 'Dopo la fusione, impedisce la polispermia'],
      ['Cellule labili, stabili, perenni', 'Epidermide · fegato · neuroni'],
      ['Cellule del Sertoli', 'Sostengono la spermatogenesi nei tubuli seminiferi'],
    ]),
  };
})();
