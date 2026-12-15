// UNITÀ 7 (seconda parte): p53, cancro, cellule staminali, morte cellulare
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('mo');
  BIO.contenuti.morte = {
    teoria: [
      { id: 'p53', titolo: 'p53, guardiano del genoma', html: `
<p>È un <b>fattore di trascrizione</b>. Di norma <b>MDM2</b> (ubiquitina ligasi) la manda al proteasoma. Danno al DNA → <b>ATM</b> (rotture a doppio filamento) o <b>ATR</b> (DNA a singolo filamento, stress replicativo) → Chk → p53 fosforilata, si stacca da MDM2 e si accumula.</p>
<table class="tab"><tr><th>Danno</th><th>p53 accende</th></tr><tr><td>Riparabile</td><td><b>p21</b> (ferma le Cdk), GADD45 (riparazione)</td></tr><tr><td>Troppo grave</td><td><b>PUMA, NOXA, BAX</b> → apoptosi, oppure senescenza</td></tr></table>
<p>Mutata in circa metà dei tumori. Ereditata mutata: <b>Li-Fraumeni</b>.</p>` },
      { id: 'cancro', titolo: 'Oncogeni e oncosoppressori', html: `
<table class="tab"><tr><th></th><th>Proto-oncogene → oncogene</th><th>Oncosoppressore</th></tr>
<tr><td>Ruolo</td><td>Acceleratore</td><td>Freno</td></tr><tr><td>Mutazione</td><td><b>Guadagno</b> di funzione</td><td><b>Perdita</b> di funzione</td></tr><tr><td>Alleli da colpire</td><td><b>Uno</b> (dominante)</td><td><b>Due</b> (recessivo a livello cellulare)</td></tr><tr><td>Esempi</td><td>RAS, MYC, HER2</td><td>RB, TP53, p16, PTEN, APC, BRCA1/2</td></tr></table>
<p><b>Knudson, due colpi</b>: retinoblastoma <b>ereditario</b> (primo colpo già in tutte le cellule) → precoce, spesso bilaterale; <b>sporadico</b> → più tardi, un occhio solo. Nelle famiglie la <b>predisposizione</b> si trasmette come carattere <b>dominante</b>.</p>` },
      { id: 'virus', titolo: 'Virus e tumori', html: `
<ul><li><b>Sarcoma di Rous</b>: retrovirus con l'oncogene <b>src</b>, preso da una cellula ospite.</li><li><b>HPV</b> ad alto rischio: <b>E6 → p53</b> degradata; <b>E7 → Rb</b> legata, E2F libero. Carcinoma della cervice; esiste un vaccino.</li><li>Epstein-Barr (linfomi), epatite B e C (fegato), HTLV-1 (leucemia a cellule T).</li></ul>` },
      { id: 'staminali', titolo: 'Cellule staminali', html: `
<p>Si <b>autorinnovano</b> e si <b>differenziano</b>.</p>
<table class="tab"><tr><th>Potenza</th><th>Cosa generano</th><th>Esempio</th></tr><tr><td>Totipotenti</td><td>Tutto, annessi compresi</td><td>Zigote, primissime divisioni</td></tr><tr><td>Pluripotenti</td><td>I tre foglietti, <b>non la placenta</b></td><td>Massa interna della blastocisti, iPS</td></tr><tr><td>Multipotenti</td><td>Più tipi di un tessuto</td><td>Ematopoietiche</td></tr><tr><td>Unipotenti</td><td>Un solo tipo</td><td>Spermatogoni</td></tr></table>
<p><b>iPS</b> (Yamanaka, 2006): <b>Oct4, Sox2, Klf4, c-Myc</b>. Le staminali adulte stanno in <b>nicchie</b>.</p>` },
      { id: 'necrosi', titolo: 'Necrosi e apoptosi', html: `
<table class="tab"><tr><th></th><th>Necrosi</th><th>Apoptosi</th></tr>
<tr><td>Natura</td><td>Passiva, accidentale</td><td>Programmata, richiede <b>ATP</b></td></tr><tr><td>Volume</td><td>Si <b>gonfia</b></td><td>Si <b>restringe</b></td></tr><tr><td>Membrana</td><td>Si rompe</td><td>Integra, corpi apoptotici, fosfatidilserina fuori</td></tr><tr><td>DNA</td><td>Degradato a caso</td><td>Tagliato tra i nucleosomi: «scala»</td></tr><tr><td>Infiammazione</td><td><b>Sì</b></td><td><b>No</b></td></tr></table>
<p><b>Necroptosi</b>: regolata come l'apoptosi, ma con rottura della membrana e infiammazione.</p>
<p>L'apoptosi serve allo sviluppo (dita, neuroni), elimina cellule danneggiate e linfociti autoreattivi.</p>` },
      { id: 'vie', titolo: 'Caspasi, via intrinseca ed estrinseca', html: `
<p><b>Caspasi</b>: proteasi con <b>cisteina</b> che tagliano dopo un <b>aspartato</b>; nascono come procaspasi. <b>Iniziatrici</b>: 8, 9. <b>Esecutrici</b>: 3, 6, 7.</p>
<ul><li><b>Intrinseca</b> (danno al DNA, stress): solo-BH3 → <b>BAX/BAK</b> → <b>MOMP</b> → <b>citocromo c</b> + Apaf-1 + dATP = <b>apoptosoma</b> → caspasi <b>9</b>. Smac/DIABLO neutralizza le IAP.</li>
<li><b>Estrinseca</b>: FasL o TRAIL → recettore di morte → <b>FADD</b> + procaspasi 8 = <b>DISC</b> → caspasi <b>8</b>.</li></ul>
<p>Ponte: la caspasi 8 taglia <b>BID</b> → tBID → mitocondrio.</p>
<table class="tab"><tr><th>Famiglia BCL2</th><th>Membri</th></tr><tr><td>Anti-apoptotiche</td><td><b>BCL2, BCL-XL</b></td></tr><tr><td>Effettrici pro-apoptotiche</td><td><b>BAX, BAK</b></td></tr><tr><td>Solo BH3 (sensori)</td><td>BID, BIM, PUMA, NOXA</td></tr></table>
<p><b>Linfoma follicolare</b>: t(14;18), troppa BCL2. Venetoclax la inibisce.</p>` },
      { id: 'trappole', titolo: 'Trappole e correzioni alle slide', html: `
<div class="errata"><b>Slide unità 7, p. 125</b>: dice che i recettori di morte sono «recettori tirosin-chinasi». <b>È sbagliato</b>: Fas e TNF-R1 non hanno attività enzimatica. Appartengono alla famiglia del recettore del TNF e reclutano FADD con il <b>dominio di morte</b>. La figura della stessa slide lo mostra.</div>
<div class="errata"><b>Slide unità 7, p. 119</b>: «TBF-R1» è un refuso per <b>TNF-R1</b>.</div>
<ul><li>BCL2 è un oncogene che <b>blocca la morte</b>, non che accelera la divisione.</li><li>Il citocromo c ha due vite: trasportatore di elettroni nel mitocondrio, segnale di morte nel citosol.</li><li>Oncosoppressore: recessivo nella <b>cellula</b>, ma la predisposizione è dominante nella <b>famiglia</b>.</li></ul>` },
    ],
    mappa: `flowchart TD
  DA["Danno al DNA"]:::base --> P["p53"]:::chiave
  P --> P21["p21: ciclo fermo"]
  P --> BH["PUMA, NOXA, BAX"]
  BH --> MO["MOMP, citocromo c"]:::chiave
  BC["BCL2, BCL-XL"] -->|bloccano| MO
  MO --> C9["Apoptosoma, caspasi 9"]
  FA["Fas ligando"]:::base --> C8["DISC, caspasi 8"]:::chiave
  C8 -->|BID| MO
  C8 --> C3["Caspasi 3 e 7"]
  C9 --> C3
  C3 --> AP["Apoptosi"]:::base
  P -->|mutata| CA["Cancro"]
  ON["Oncogeni, HPV"] --> CA
  click P "#/arg/morte/teoria/p53"
  click ON "#/arg/morte/teoria/cancro"
  click CA "#/arg/morte/teoria/virus"
  click AP "#/arg/morte/teoria/necrosi"
  click MO "#/arg/morte/teoria/vie"
  click C8 "#/arg/morte/teoria/vie"` + BIO.STILE,
    svolti: [
      { id: 'mo-s01', titolo: 'Due colpi, due probabilità', tipo: 'Knudson', testo: 'Supponi che un allele RB venga colpito con probabilità 1 su un milione per cellula, e che la retina in sviluppo abbia 2 milioni di cellule (numeri semplificati). Confronta forma ereditaria e sporadica.',
        passi: [{ t: 'Ereditaria', h: 'Serve 1 colpo: 2·10⁶ · 10⁻⁶ = 2 cellule attese. Quasi sempre tumore, spesso in più punti.' }, { t: 'Sporadica', h: 'Servono 2 colpi nella stessa cellula: 2·10⁶ · 10⁻¹² = 0,000002.' }], risultato: 'Circa 2 cellule attese contro 2 su un milione', verifica: () => [['ereditaria', 2e6 * 1e-6, 2], ['sporadica', 2e6 * 1e-12, 2e-6]] },
      { id: 'mo-s02', titolo: 'Cosa succede senza Apaf-1?', tipo: 'Ragionamento', testo: 'Una cellula senza Apaf-1 riceve raggi X e poi, separatamente, Fas ligando. Può morire per apoptosi?',
        passi: [{ t: 'Raggi X', h: 'Via intrinseca: il citocromo c esce ma l\'apoptosoma non si forma, la caspasi 9 non si attiva.' }, { t: 'Fas ligando', h: 'Via estrinseca: la caspasi 8 attiva direttamente le esecutrici, senza Apaf-1.' }, { t: 'Nota', h: 'In alcune cellule la via estrinseca ha bisogno dell\'amplificazione mitocondriale: lì sarebbe più debole.' }], risultato: 'Resistente ai raggi X, ma può morire con Fas ligando' },
    ],
    quiz: quiz([
      ['In una cellula sana p53 è scarsa perché:', ['MDM2 la ubiquitina e il proteasoma la degrada', 'il suo gene è metilato', 'viene secreta', 'è trattenuta nei lisosomi', 'la ciclina B la fosforila e così la inattiva'], 'Il danno al DNA interrompe il legame con MDM2 e p53 si accumula.'],
      ['Quale gene bersaglio di p53 arresta il ciclo cellulare?', ['p21', 'PUMA', 'NOXA', 'BAX', 'BCL2'], 'Gli altri geni pro-apoptotici sono PUMA, NOXA e BAX.'],
      ['Un oncosoppressore, per perdere la sua funzione nella cellula, di solito richiede:', ['l\'inattivazione di entrambi gli alleli', 'una mutazione dominante in un solo allele', 'un\'amplificazione genica', 'un guadagno di funzione', 'l\'integrazione di un retrovirus'], 'È l\'ipotesi dei due colpi di Knudson.'],
      ['Quale di questi è un proto-oncogene?', ['RAS', 'RB', 'TP53', 'PTEN', 'BRCA1'], 'Gli altri sono oncosoppressori.'],
      ['La proteina E7 del papillomavirus agisce:', ['legando Rb', 'degradando p53', 'attivando la trascrittasi inversa', 'inibendo la caspasi 8', 'attivando BCL2'], 'E6 colpisce invece p53. Trucco: 6 → 53, 7 → Rb.'],
      ['Le cellule della massa interna della blastocisti sono:', ['pluripotenti', 'totipotenti', 'multipotenti', 'unipotenti', 'differenziate'], 'Non generano la placenta, quindi non sono totipotenti.'],
      ['Quali fattori usò Yamanaka per ottenere cellule iPS?', ['Oct4, Sox2, Klf4, c-Myc', 'p53, p21, Rb, E2F', 'BAX, BAK, BID, BIM', 'Rac, Rho, Cdc42, Ras', 'TFIIA, TFIIB, TFIID, TFIIH'], 'Riprogrammano cellule differenziate in pluripotenti.'],
      ['Quale caratteristica distingue la necrosi dall\'apoptosi?', ['La rottura della membrana con infiammazione', 'La frammentazione ordinata del DNA', 'La formazione di corpi apoptotici', 'Il consumo di ATP', 'L\'attivazione della caspasi 3'], 'Nell\'apoptosi i resti sono fagocitati senza infiammazione.'],
      ['L\'apoptosoma attiva la caspasi:', ['9', '8', '3', '7', '1'], 'La 8 è attivata dal DISC; la 3 e la 7 sono esecutrici, a valle.'],
      ['Quali proteine formano i pori nella membrana mitocondriale esterna?', ['BAX e BAK', 'BCL2 e BCL-XL', 'PUMA e NOXA', 'Apaf-1 e citocromo c', 'FADD e caspasi 8'], 'BCL2 e BCL-XL le tengono inattive.'],
      ['I recettori di morte come Fas:', ['hanno un dominio di morte che recluta FADD', 'sono tirosin-chinasi', 'sono accoppiati a proteine G che attivano caspasi', 'sono canali del Ca²⁺', 'sono recettori nucleari'], 'Non hanno attività enzimatica propria: alcune slide li classificano per errore tra le tirosin-chinasi.'],
      ['Nel linfoma follicolare la traslocazione t(14;18) causa:', ['iperproduzione di BCL2', 'fusione BCR-ABL', 'perdita di Rb', 'attivazione di Ras', 'amplificazione di HER2'], 'Le cellule non muoiono. BCR-ABL deriva da t(9;22).'],
      ['Quale proteina collega la via estrinseca a quella intrinseca?', ['BID', 'BCL-XL', 'FADD', 'MDM2', 'Apaf-1'], 'Tagliata dalla caspasi 8 diventa tBID e agisce sul mitocondrio.'],
      ['Il retinoblastoma ereditario, rispetto allo sporadico, è in genere:', ['più precoce e spesso bilaterale', 'più tardivo e unilaterale', 'causato da un oncogene', 'dovuto a una sola mutazione in tutto', 'legato al cromosoma X'], 'Il primo colpo è già presente in ogni cellula.'],
    ]),
    completa: completa([
      ['La proteina detta «guardiano del genoma» è ____.', ['p53', 'TP53', 'P 53']],
      ['L\'ubiquitina ligasi che mantiene bassi i livelli di p53 è ____.', ['MDM2', 'MDM 2']],
      ['Un gene che stimola la divisione e che, mutato, resta sempre acceso è diventato un ____.', 'oncogene'],
      ['Le proteasi che eseguono l\'apoptosi si chiamano ____.', ['caspasi', 'caspasi esecutrici']],
      ['Il trasportatore della catena respiratoria che, uscito nel citosol, innesca l\'apoptosi è il ____.', ['citocromo c', 'citocromo']],
      ['Il complesso a ruota formato da Apaf-1 e citocromo c si chiama ____.', 'apoptosoma'],
      ['Le staminali che generano l\'intero organismo e gli annessi embrionali sono ____.', ['totipotenti', 'totipotente']],
      ['La morte accidentale, con rigonfiamento e infiammazione, si chiama ____.', 'necrosi'],
      ['La permeabilizzazione della membrana mitocondriale esterna ha sigla ____.', 'MOMP'],
    ]),
    aperte: aperte([
      ['Perché un tumore con p53 mutata risponde spesso peggio alla chemioterapia?', ['Molti farmaci danneggiano il DNA', 'p53 sente il danno', 'Niente p21 né PUMA', 'La cellula sopravvive e muta'], 'Molti chemioterapici e la radioterapia uccidono danneggiando il DNA e contano su p53 per avviare l\'apoptosi. Senza p53 funzionante il ciclo non si ferma e PUMA, NOXA e BAX non vengono indotti: la cellula sopravvive e accumula altre mutazioni.'],
      ['Confronta via intrinseca ed estrinseca.', ['Origine del segnale', 'BAX/BAK e citocromo c', 'Recettori di morte e DISC', 'Caspasi 9 e 8', 'Esecutrici comuni e BID'], 'L\'intrinseca risponde a stress interni: le proteine solo-BH3 attivano BAX e BAK, esce il citocromo c, si forma l\'apoptosoma e si attiva la caspasi 9. L\'estrinseca parte da ligandi come Fas ligando: il recettore recluta FADD e procaspasi 8 nel DISC. Entrambe attivano le caspasi 3 e 7, e BID tagliata dalla caspasi 8 le collega.'],
    ]),
    carte: carte([
      ['ATM e ATR', 'Rotture a doppio filamento · DNA a singolo filamento e stress replicativo'],
      ['Sindrome di Li-Fraumeni', 'Mutazione ereditaria di p53, tumori multipli'],
      ['Ipotesi dei due colpi', 'Knudson: servono due alleli inattivati per un oncosoppressore'],
      ['E6 ed E7 di HPV', 'Degradano p53 · legano Rb'],
      ['src', 'Primo oncogene scoperto, nel virus del sarcoma di Rous'],
      ['Virus e tumori', 'HPV cervice, HBV e HCV fegato, EBV linfomi, HTLV-1 leucemia T'],
      ['Nicchia staminale', 'Microambiente che mantiene la staminalità'],
      ['iPS', 'Pluripotenti indotte: Oct4, Sox2, Klf4, c-Myc'],
      ['Segnale «mangiami»', 'Fosfatidilserina sul foglietto esterno'],
      ['DNA a scala', 'Tagli tra i nucleosomi, tipici dell\'apoptosi'],
      ['Necroptosi', 'Morte regolata ma con rottura della membrana e infiammazione'],
      ['Caspasi iniziatrici ed esecutrici', '8 e 9 · 3, 6 e 7'],
      ['DISC', 'Recettore di morte + FADD + procaspasi 8'],
      ['Smac/DIABLO', 'Esce dal mitocondrio e neutralizza le IAP'],
      ['Proteine solo-BH3', 'BID, BIM, PUMA, NOXA: sensori dello stress'],
      ['Venetoclax', 'Farmaco che inibisce BCL2'],
    ]),
  };
})();
