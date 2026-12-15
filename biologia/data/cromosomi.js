// UNITÀ 4 (seconda parte): cariotipo, alterazioni cromosomiche, imprinting, alberi genealogici
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('cr');
  const { scegli, albero } = BIO.util;
  // Alberi usati negli esercizi (inventati per questo sito)
  const AR = albero([['I-1', 1, 0, 'm', 0], ['I-2', 2, 0, 'f', 0], ['II-1', 0.5, 1, 'm', 0], ['II-2', 1.5, 1, 'f', 1], ['II-3', 2.5, 1, 'm', 0]], [['I-1', 'I-2', ['II-1', 'II-2', 'II-3']]]);
  const XR = albero([['I-1', 1, 0, 'm', 1], ['I-2', 2, 0, 'f', 0], ['II-1', 0, 1, 'm', 0], ['II-2', 1, 1, 'f', 0], ['II-3', 2, 1, 'f', 0], ['II-4', 3, 1, 'm', 0], ['III-1', 0, 2, 'm', 1], ['III-2', 1, 2, 'f', 0], ['III-3', 2, 2, 'm', 0], ['III-4', 3, 2, 'm', 1]], [['I-1', 'I-2', ['II-2', 'II-3']], ['II-1', 'II-2', ['III-1', 'III-2']], ['II-3', 'II-4', ['III-3', 'III-4']]]);
  const MT = albero([['I-1', 1, 0, 'm', 0], ['I-2', 2, 0, 'f', 1], ['II-1', 0, 1, 'f', 0], ['II-2', 1, 1, 'm', 1], ['II-3', 2, 1, 'f', 1], ['II-4', 3, 1, 'm', 0], ['III-1', 0, 2, 'm', 0], ['III-2', 1, 2, 'f', 0], ['III-3', 2, 2, 'm', 1], ['III-4', 3, 2, 'f', 1]], [['I-1', 'I-2', ['II-2', 'II-3']], ['II-1', 'II-2', ['III-1', 'III-2']], ['II-3', 'II-4', ['III-3', 'III-4']]]);
  const sindromi = [['47,XX,+21', 47, 1], ['45,X', 45, 0], ['47,XXY', 47, 1], ['47,XXX', 47, 2], ['46,XX', 46, 1], ['48,XXXY', 48, 2], ['47,XYY', 47, 0], ['47,XY,+18', 47, 0]];
  BIO.contenuti.cromosomi = {
    teoria: [
      { id: 'cariotipo', titolo: 'Cariotipo e bandeggio', html: `
<p>Cromosomi in <b>metafase</b> (cellule bloccate con colchicina), ordinati per dimensione, centromero e bande. Normale: <b>46,XX</b> o <b>46,XY</b>.</p>
<table class="tab"><tr><th>Bandeggio</th><th>Cosa mostra</th></tr><tr><td>G (tripsina + Giemsa)</td><td>Bande scure ricche di AT, chiare ricche di GC</td></tr><tr><td>Q (quinacrina)</td><td>Fluorescenti le zone AT</td></tr><tr><td>R</td><td>Inverso del G</td></tr><tr><td>C</td><td>Eterocromatina costitutiva, centromeri</td></tr></table>` },
      { id: 'numero', titolo: 'Alterazioni di numero', html: `
<p><b>Aneuploidia</b>: 2n + 1 (trisomia) o 2n − 1 (monosomia). Causa principale: <b>non disgiunzione</b>; rischio che cresce con l'età materna. <b>Poliploidia</b>: 3n, 4n; nell'embrione umano è incompatibile con la vita.</p>
<table class="tab"><tr><th>Sindrome</th><th>Cariotipo</th><th>Note</th></tr>
<tr><td>Down</td><td>+21</td><td>Circa 1 su 700 nati; disabilità intellettiva, ipotonia, cardiopatie</td></tr>
<tr><td>Edwards</td><td>+18</td><td>Molto grave</td></tr><tr><td>Patau</td><td>+13</td><td>Molto grave</td></tr>
<tr><td>Turner</td><td><b>45,X</b></td><td>Femmina, bassa statura, sterilità. Unica monosomia completa compatibile con la vita</td></tr>
<tr><td>Klinefelter</td><td><b>47,XXY</b></td><td>Maschio, ipogonadismo, sterilità</td></tr></table>
<p>Down: circa il 95% è trisomia libera; il resto è traslocazione robertsoniana o mosaicismo. La forma da <b>traslocazione</b> può venire da un genitore portatore sano e quindi <b>ripresentarsi</b>.</p>` },
      { id: 'struttura', titolo: 'Alterazioni di struttura', html: `
<ul><li><b>Delezione</b>: perdita (cri du chat, 5p−).</li><li><b>Duplicazione</b>: un tratto in più.</li><li><b>Inversione</b>: ruotato di 180°. <b>Pericentrica</b> se comprende il centromero, <b>paracentrica</b> se no.</li><li><b>Inserzione</b>: un tratto trasferito altrove.</li>
<li><b>Traslocazione reciproca</b>: scambio tra cromosomi non omologhi. Se <b>bilanciata</b> il portatore è di solito sano, ma può formare gameti sbilanciati. t(9;22) → cromosoma <b>Philadelphia</b>, BCR-ABL, leucemia mieloide cronica.</li>
<li><b>Traslocazione robertsoniana</b>: fusione di due cromosomi <b>acrocentrici</b> (13, 14, 15, 21, 22). Il portatore sano ha <b>45</b> cromosomi.</li></ul>` },
      { id: 'imprinting', titolo: 'Imprinting genomico', html: `
<p>Per un centinaio di geni conta <b>da quale genitore</b> arriva la copia: l'altra è spenta, soprattutto con la metilazione del DNA. Il marchio si cancella e si riscrive nei gameti, secondo il sesso di chi li produce.</p>
<table class="tab"><tr><th>Regione 15q11-13</th><th>Sindrome</th></tr><tr><td>Manca la copia <b>paterna</b></td><td><b>Prader-Willi</b>: ipotonia, fame eccessiva, obesità</td></tr><tr><td>Manca la copia <b>materna</b></td><td><b>Angelman</b>: disabilità grave, epilessia, riso frequente</td></tr></table>
<p>Aiuto: <b>P</b>rader = <b>P</b>adre.</p>` },
      { id: 'alberi', titolo: 'Leggere un albero genealogico', html: `
<table class="tab"><tr><th>Modo</th><th>Indizi</th><th>Esempi</th></tr>
<tr><td>Autosomico dominante</td><td>Ogni affetto ha un genitore affetto; ogni generazione; anche da padre a figlio</td><td>Huntington, Marfan, acondroplasia</td></tr>
<tr><td>Autosomico recessivo</td><td><b>Genitori sani con figli affetti</b>; maschi e femmine; consanguinei</td><td>Fibrosi cistica, anemia falciforme, PKU, albinismo</td></tr>
<tr><td>Recessivo legato all'X</td><td>Quasi solo maschi, madri portatrici; <b>mai da padre a figlio maschio</b></td><td>Emofilia, Duchenne, daltonismo, G6PD</td></tr>
<tr><td>Dominante legato all'X</td><td>Padre affetto → <b>tutte</b> le figlie, <b>nessun</b> figlio maschio</td><td>Rachitismo ipofosfatemico, Rett</td></tr>
<tr><td>Legato all'Y</td><td>Da padre a tutti i figli maschi</td><td>Alcune infertilità (AZF)</td></tr>
<tr><td>Mitocondriale</td><td>Madre affetta → tutti i figli; <b>mai dal padre</b></td><td>Leber, MELAS</td></tr></table>
<p><b>Metodo</b>: (1) due sani con un figlio affetto? Allora recessivo. (2) Un <b>padre sano</b> ha una <b>figlia affetta</b>? Allora autosomico, non legato all'X. (3) Trasmissione da padre a figlio maschio? Esclude X e mitocondri. (4) Passa solo dalle madri? Mitocondriale.</p>
<p>Il maschio è <b>emizigote</b> per l'X. Mitocondri: <b>eteroplasmia</b> = copie normali e mutate insieme, quindi gravità variabile.</p>` },
      { id: 'trappole', titolo: 'Trappole e note sulle fonti', html: `
<div class="errata"><b>Le tue fonti danno percentuali diverse</b> per la sindrome di Down. Slide: trisomia libera 95%, traslocazione 3%, mosaicismo 2%. Syllabus sviluppato: 95%, 4%, 1%. Sono stime di studi diversi: impara «circa 95% libera» e l'ordine delle altre due.</div>
<ul><li>Poliploide ≠ aneuploide: il primo ha corredi <b>interi</b> in più.</li><li>45,X è aneuploide; un portatore di robertsoniana bilanciata ha 45 cromosomi ma quasi tutto il materiale genetico.</li><li>«Colpisce di più i maschi» non basta per dire legato all'X: cerca la trasmissione padre → figlio.</li></ul>` },
    ],
    mappa: `flowchart TD
  K["Cariotipo<br/>46,XX o 46,XY"]:::base --> N["Numero"]:::chiave
  K --> S["Struttura"]:::chiave
  ND["Non disgiunzione"] --> N
  N --> T["Trisomie 21, 18, 13<br/>XXY"]
  N --> TU["Monosomia X"]
  S --> TR["Traslocazioni<br/>reciproca, robertsoniana"]
  S --> DE["Delezione, duplicazione,<br/>inversione"]
  TR --> T
  I["Imprinting<br/>Prader-Willi, Angelman"]
  DE --> I
  A["Alberi genealogici"]:::base --> AU["Autosomici"]
  A --> X["Legati all'X"]
  A --> M["Mitocondriali<br/>solo dalla madre"]
  click K "#/arg/cromosomi/teoria/cariotipo"
  click N "#/arg/cromosomi/teoria/numero"
  click S "#/arg/cromosomi/teoria/struttura"
  click I "#/arg/cromosomi/teoria/imprinting"
  click A "#/arg/cromosomi/teoria/alberi"` + BIO.STILE,
    svolti: [
      { id: 'cr-s01', titolo: 'Albero 1', tipo: 'Alberi genealogici', testo: AR + '<p>Qual è il modo di trasmissione? Qual è la probabilità che II-3 sia portatore?</p>',
        passi: [{ t: 'Dominante o recessivo?', h: 'Genitori sani, figlia affetta: recessivo (escludendo penetranza incompleta e mutazioni nuove).' }, { t: 'Autosomico o X?', h: 'Se fosse legato all\'X, il padre di una femmina affetta sarebbe affetto. I-1 è sano: autosomico.' }, { t: 'II-3', h: 'Figlio sano di due Aa: 2/3.' }], risultato: 'Autosomico recessivo; 2/3', verifica: () => [['p', 2 / 3, 0.6667]] },
      { id: 'cr-s02', titolo: 'Albero 2', tipo: 'Alberi genealogici', testo: XR + '<p>Qual è il modo più probabile? Con quale probabilità III-2 è portatrice?</p>',
        passi: [{ t: 'Osserva', h: 'Solo maschi affetti; la malattia salta la generazione II passando dalle figlie di I-1.' }, { t: 'Interpreta', h: 'I-1 dà il suo X mutato a tutte le figlie: II-2 e II-3 sono portatrici obbligate.' }, { t: 'III-2', h: 'Riceve dalla madre portatrice l\'X mutato con probabilità 1/2, e dal padre un X sano.' }], risultato: 'Recessivo legato all\'X; 1/2', verifica: () => [['p', 1 / 2, 0.5]] },
      { id: 'cr-s03', titolo: 'Albero 3', tipo: 'Alberi genealogici', testo: MT + '<p>II-2 e II-3 sono fratelli, entrambi affetti. Perché solo II-3 ha figli affetti?</p>',
        passi: [{ t: 'Madre affetta', h: 'I-2 trasmette a tutti i figli, maschi e femmine.' }, { t: 'Padre affetto', h: 'II-2 non trasmette a nessuno.' }, { t: 'Conclusione', h: 'I mitocondri vengono dall\'ovocita.' }], risultato: 'Eredità mitocondriale' },
      { id: 'cr-s04', titolo: 'Emofilia', tipo: 'Legato all\'X', testo: 'Una donna sana, figlia di un emofilico, ha figli con un uomo sano. Probabilità che un figlio (sesso ignoto) sia emofilico?',
        passi: [{ t: 'Genotipo della donna', h: 'Ha ricevuto l\'unico X del padre: è portatrice certa.' }, { t: 'Figli', h: 'XᴴXᴴ, XᴴXʰ, XᴴY, XʰY, ciascuno 1/4.' }, { t: 'Affetti', h: 'Solo XʰY. Tra i soli maschi sarebbe 1/2.' }], risultato: '1/4', verifica: () => [['p', 1 / 2 * 1 / 2, 0.25]] },
    ],
    interattivi: [
      { id: 'cr-i01', titolo: 'Leggi il cariotipo', tipo: 'Cariotipo',
        genera: () => ({ s: scegli(sindromi) }),
        testo: v => `Cariotipo <b>${v.s[0]}</b>. Quanti cromosomi ci sono in ogni cellula somatica in G1? Quanti corpi di Barr ti aspetti?`,
        risposte: [{ nome: 'Cromosomi', unita: '', calc: v => v.s[1], tol: 0 }, { nome: 'Corpi di Barr', unita: '', calc: v => v.s[2], tol: 0, puoNegativo: true }],
        soluzione: v => `Il primo numero è il totale: ${v.s[1]}. Corpi di Barr = numero di X − 1 = ${v.s[2]}.` },
    ],
    quiz: quiz([
      ['Quale cariotipo corrisponde alla sindrome di Klinefelter?', ['47,XXY', '45,X', '47,XYY', '47,XXX', '46,XY'], 'Maschio con un X in più. 45,X è la sindrome di Turner.'],
      ['Una cellula umana con 69 cromosomi è:', ['triploide', 'trisomica', 'diploide', 'monosomica', 'tetraploide'], '69 = 3 · 23: tre corredi completi. Una trisomia avrebbe 47 cromosomi.'],
      ['Un portatore sano di traslocazione robertsoniana bilanciata ha di solito:', ['45 cromosomi', '46 cromosomi', '47 cromosomi', '44 cromosomi', '48 cromosomi'], 'Due acrocentrici sono fusi in uno. I bracci corti persi contengono geni ripetuti altrove.'],
      ['Un\'inversione che comprende il centromero è detta:', ['pericentrica', 'paracentrica', 'robertsoniana', 'interstiziale', 'reciproca'], 'Paracentrica: entrambe le rotture sono su un solo braccio.'],
      ['Il cromosoma Philadelphia deriva da:', ['una traslocazione tra i cromosomi 9 e 22', 'una delezione del cromosoma 5', 'una trisomia del cromosoma 22 nel midollo', 'un\'inversione del cromosoma 9', 'una fusione dei cromosomi 14 e 21'], 'Crea il gene di fusione BCR-ABL, una tirosin-chinasi sempre attiva, bersaglio dell\'imatinib.'],
      ['La perdita della regione 15q11-13 di origine paterna causa:', ['la sindrome di Prader-Willi', 'la sindrome di Angelman', 'la sindrome di Down', 'la sindrome di Turner', 'la sindrome del cri du chat'], 'La stessa perdita sul cromosoma materno dà la sindrome di Angelman.'],
      ['Quale osservazione esclude un\'eredità recessiva legata all\'X?', ['Una figlia affetta con padre sano', 'Un figlio affetto con madre sana', 'Un nonno materno affetto', 'Solo maschi affetti', 'Una donna portatrice sana'], 'Una femmina affetta riceve un X mutato anche dal padre, che essendo emizigote sarebbe malato.'],
      ['Un uomo con una malattia dominante legata all\'X e una donna sana avranno:', ['tutte le figlie affette e nessun figlio affetto', 'tutti i figli maschi affetti', 'metà delle figlie e metà dei figli affetti', 'nessun figlio o figlia affetti', 'tutti affetti, maschi e femmine'], 'Il padre dà l\'X alle figlie e l\'Y ai figli.'],
      ['La gravità variabile delle malattie mitocondriali dipende soprattutto da:', ['eteroplasmia', 'imprinting', 'inattivazione dell\'X', 'epistasi', 'poliploidia'], 'Conta la proporzione tra DNA mitocondriale normale e mutato in ogni tessuto.'],
      ['Perché per il cariotipo si usa la colchicina?', ['Blocca le cellule in metafase', 'Colora le bande ricche di AT', 'Stimola la divisione dei linfociti', 'Digerisce le proteine istoniche', 'Rende fluorescente il DNA'], 'Impedisce la polimerizzazione dei microtubuli: senza fuso la cellula si ferma quando i cromosomi sono più condensati.'],
      ['Due genitori sani hanno una figlia con una malattia rara. L\'ipotesi più semplice è:', ['autosomica recessiva', 'autosomica dominante', 'recessiva legata all\'X', 'dominante legata all\'X', 'legata all\'Y'], 'Genitori sani → recessiva. Figlia affetta con padre sano → autosomica.'],
      ['La forma di sindrome di Down con il rischio di ricorrenza familiare più alto è quella da:', ['traslocazione robertsoniana ereditata', 'trisomia libera', 'mosaicismo', 'non disgiunzione nella meiosi paterna', 'triploidia'], 'Un genitore può essere portatore bilanciato e sano.'],
    ]),
    completa: completa([
      ['La mancata separazione dei cromosomi durante la meiosi si chiama non ____.', ['disgiunzione']],
      ['La presenza di un numero di cromosomi non multiplo di n si chiama ____.', ['aneuploidia']],
      ['La sindrome 45,X è detta sindrome di ____.', 'Turner'],
      ['La fusione di due cromosomi acrocentrici è una traslocazione ____.', 'robertsoniana'],
      ['Un maschio, avendo un solo cromosoma X, per i geni su questo cromosoma è detto ____.', ['emizigote', 'emizigotico', 'emizigoto']],
      ['L\'espressione di un gene che dipende dal genitore da cui proviene si chiama ____ genomico.', 'imprinting'],
      ['La compresenza di DNA mitocondriale normale e mutato nella stessa cellula è detta ____.', ['eteroplasmia']],
      ['La trisomia del cromosoma 18 è la sindrome di ____.', ['Edwards', 'Edward']],
      ['La presenza in un individuo di due linee cellulari con cariotipo diverso si chiama ____.', ['mosaicismo', 'mosaico']],
    ]),
    aperte: aperte([
      ['Come distingui un albero autosomico dominante da uno mitocondriale, se entrambi compaiono in ogni generazione?', ['Guarda i figli dei maschi affetti', 'Padre-figlio', 'Madre affetta: tutti o metà'], 'Nell\'autosomico dominante un padre affetto trasmette a circa metà dei figli, maschi compresi, e anche una madre eterozigote a circa metà. Nel mitocondriale la madre trasmette a tutti i figli e il padre a nessuno. Basta quindi un figlio affetto con padre affetto e madre sana per escludere l\'eredità mitocondriale.'],
      ['Perché le aneuploidie dei cromosomi sessuali sono meglio tollerate di quelle autosomiche?', ['Inattivazione dell\'X', 'Y con pochi geni', 'Dosaggio genico', 'Non sono senza effetti'], 'Gli X in più vengono in gran parte inattivati e l\'Y contiene pochi geni, quindi lo squilibrio di dosaggio è piccolo. Gli effetti restano perché alcuni geni dell\'X sfuggono all\'inattivazione, e perché in X0 quei geni sono in singola dose.'],
    ]),
    carte: carte([
      ['Bandeggio G', 'Tripsina + Giemsa; bande scure ricche di AT'],
      ['Aneuploidia e poliploidia', 'Cromosomi singoli in più o in meno · corredi interi in più'],
      ['Trisomie autosomiche vitali', '21 Down, 18 Edwards, 13 Patau'],
      ['Sindrome di Turner', '45,X: bassa statura, sterilità'],
      ['Sindrome di Klinefelter', '47,XXY: ipogonadismo, sterilità'],
      ['Cri du chat', 'Delezione del braccio corto del cromosoma 5'],
      ['Cromosomi acrocentrici', '13, 14, 15, 21, 22'],
      ['Cromosoma Philadelphia', 't(9;22), BCR-ABL, leucemia mieloide cronica'],
      ['Prader-Willi e Angelman', 'Manca la copia paterna · materna di 15q11-13'],
      ['Recessiva legata all\'X: regola chiave', 'Mai da padre a figlio maschio'],
      ['Dominante legata all\'X: regola chiave', 'Padre affetto: tutte le figlie, nessun figlio'],
      ['Eredità mitocondriale', 'Dalla madre a tutti i figli; mai dal padre'],
      ['Eteroplasmia', 'DNA mitocondriale normale e mutato nella stessa cellula'],
      ['Geni sull\'Y', 'SRY (sesso maschile), AZF (spermatogenesi)'],
      ['Esempi di autosomiche dominanti', 'Huntington, Marfan, acondroplasia'],
      ['Esempi di recessive legate all\'X', 'Emofilia, Duchenne, daltonismo, deficit di G6PD'],
    ]),
  };
})();
