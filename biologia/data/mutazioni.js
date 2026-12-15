// UNITÀ 4 (prima parte): mutazioni, riparazione, genetica mendeliana e sue eccezioni
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('mu');
  const { rnd, scegli, fmt } = BIO.util;
  const punnett = (r, c, f) => `<table class="tab"><tr><th></th>${c.map(x => `<th>${x}</th>`).join('')}</tr>${r.map((x, i) => `<tr><th>${x}</th>${c.map((_, j) => `<td>${f[i][j]}</td>`).join('')}</tr>`).join('')}</table>`;
  // Probabilità di un figlio aa da due genotipi (frazione di gameti "a" di ciascuno)
  const qa = g => g.split('a').length - 1;
  BIO.contenuti.mutazioni = {
    teoria: [
      { id: 'puntiformi', titolo: 'Mutazioni geniche', html: `
<p>Somatica: resta nel tessuto. <b>Germinale</b>: può passare ai figli. Sostituzioni: <b>transizione</b> (purina ↔ purina o pirimidina ↔ pirimidina), <b>trasversione</b> (purina ↔ pirimidina).</p>
<table class="tab"><tr><th>Tipo</th><th>Effetto</th><th>Esempio</th></tr>
<tr><td>Silente</td><td>Stesso amminoacido</td><td>Spesso terza base</td></tr>
<tr><td>Missenso</td><td>Altro amminoacido</td><td>Anemia falciforme: Glu → Val nella β-globina</td></tr>
<tr><td>Nonsenso</td><td>Codone di stop, proteina tronca</td><td>Alcune forme di Duchenne</td></tr>
<tr><td>Frameshift</td><td>Indel <b>non multipla di 3</b>: cambia la cornice a valle</td><td></td></tr></table>
<p>Fibrosi cistica, <b>ΔF508</b>: mancano <b>3</b> nucleotidi, quindi un amminoacido in meno ma <b>niente</b> frameshift.</p>
<p><b>Perdita di funzione</b>: di solito recessiva; eccezioni: aploinsufficienza e dominanza negativa (collagene). <b>Guadagno di funzione</b>: di solito dominante (oncogeni).</p>` },
      { id: 'triplette', titolo: 'Espansione di triplette', html: `
<table class="tab"><tr><th>Malattia</th><th>Tripletta</th><th>Effetto</th></tr>
<tr><td>Huntington (gene HTT, cromosoma 4)</td><td>CAG, regione codificante (patologica da 36 in su)</td><td>Proteina tossica con troppe glutammine</td></tr>
<tr><td>X fragile (FMR1)</td><td>CGG, 5' UTR</td><td>Metilazione e silenziamento</td></tr>
<tr><td>Atassia di Friedreich</td><td>GAA</td><td>Introne, minore espressione</td></tr>
<tr><td>Distrofia miotonica</td><td>CTG</td><td>3' UTR, RNA tossico</td></tr></table>
<p><b>Anticipazione</b>: la ripetizione si allunga di generazione in generazione, quindi esordio più precoce e forma più grave.</p>` },
      { id: 'riparazione', titolo: 'Riparazione del DNA', html: `
<table class="tab"><tr><th>Sistema</th><th>Danno</th><th>Se difettoso</th></tr>
<tr><td><b>BER</b></td><td>Singola base alterata (deaminata, ossidata): DNA <b>glicosilasi</b> → sito abasico</td><td></td></tr>
<tr><td><b>NER</b></td><td>Lesioni ingombranti, dimeri di timina da UV</td><td>Xeroderma pigmentoso</td></tr>
<tr><td><b>Mismatch repair</b></td><td>Errori sfuggiti al proofreading, sul filamento nuovo</td><td>Sindrome di Lynch</td></tr>
<tr><td><b>Ricombinazione omologa</b></td><td>Doppio filamento; stampo: cromatidio fratello. <b>Precisa</b>, in S e G2</td><td>BRCA1, BRCA2</td></tr>
<tr><td><b>NHEJ</b></td><td>Doppio filamento, senza stampo. <b>Imprecisa</b>, in tutte le fasi</td><td>Immunodeficienze</td></tr></table>` },
      { id: 'mendel', titolo: 'Le leggi di Mendel', html: `
<ol><li><b>Dominanza</b> (uniformità della F1): AA × aa → tutti Aa.</li><li><b>Segregazione</b>: Aa × Aa → genotipi 1 : 2 : 1, fenotipi <b>3 : 1</b>. Base fisica: separazione degli omologhi in anafase I.</li><li><b>Assortimento indipendente</b>: AaBb × AaBb → <b>9 : 3 : 3 : 1</b>. Vale per geni su cromosomi diversi o molto lontani.</li></ol>
${punnett(['A', 'a'], ['A', 'a'], [['AA', 'Aa'], ['Aa', 'aa']])}
<p><b>Testcross</b>: incrocio con un omozigote recessivo per scoprire un genotipo dominante. Regola del <b>prodotto</b>: eventi indipendenti insieme (e). Regola della <b>somma</b>: eventi che si escludono (o).</p>
<p>Se sai già che un figlio di Aa × Aa è <b>sano</b>, la probabilità che sia portatore è <b>2/3</b>, non 1/2: aa è escluso.</p>` },
      { id: 'eccezioni', titolo: 'Oltre Mendel', html: `
<ul><li><b>Dominanza incompleta</b>: eterozigote intermedio, F2 1 : 2 : 1 (bocca di leone rosa).</li><li><b>Codominanza</b>: si vedono entrambi (gruppo AB).</li><li><b>Alleli multipli</b>: Iᴬ, Iᴮ, i.</li><li><b>Pleiotropia</b>: un gene, più caratteri (Marfan, fenilchetonuria).</li><li><b>Epistasi</b>: un gene maschera un altro (labrador gialli ee, <b>9 : 3 : 4</b>; fenotipo Bombay).</li><li><b>Poligenici</b>: molti geni con effetti additivi, curva a campana (statura). <b>Multifattoriali</b>: anche l'ambiente.</li><li><b>Penetranza</b>: <i>quanti</i> portatori mostrano il fenotipo. <b>Espressività</b>: <i>quanto</i> forte si manifesta.</li></ul>
<table class="tab"><tr><th>Gruppo</th><th>Genotipi</th><th>Antigeni</th><th>Anticorpi</th></tr>
<tr><td>A</td><td>IᴬIᴬ, Iᴬi</td><td>A</td><td>Anti-B</td></tr><tr><td>B</td><td>IᴮIᴮ, Iᴮi</td><td>B</td><td>Anti-A</td></tr><tr><td>AB</td><td>IᴬIᴮ</td><td>A e B</td><td>Nessuno</td></tr><tr><td>0</td><td>ii</td><td>Nessuno</td><td>Anti-A e anti-B</td></tr></table>
<p>Rh: DD e Dd sono Rh+, dd è Rh−.</p>` },
      { id: 'linkage', titolo: 'Associazione e mappe', html: `
<p>Geni vicini sullo stesso cromosoma tendono a essere ereditati insieme (<b>linkage</b>). Il crossing over li separa, tanto più spesso quanto più sono lontani.</p>
<p><b>Frequenza di ricombinazione</b> = gameti ricombinanti / gameti totali. <b>1% = 1 cM</b>. Non supera il <b>50%</b>, il valore dei geni indipendenti.</p>
<p>Mappa <b>genetica</b>: distanze in cM, dalla ricombinazione. Mappa <b>fisica</b>: distanze in bp, dal sequenziamento. Stesso ordine, distanze non proporzionali.</p>` },
      { id: 'trappole', titolo: 'Trappole tipiche', html: `
<div class="errata"><b>Slide unità 4, pp. 14 e 16</b>: mettono basi modificate e dimeri di timina sotto «single-strand breaks». Sono danni a <b>un solo filamento</b>, ma non sono <i>rotture</i>.</div>
<ul><li>Recessivo non vuol dire raro, dominante non vuol dire frequente.</li><li>Penetranza incompleta: una malattia dominante può sembrare «saltare» una generazione.</li><li>Nel 3 : 1 ogni figlio è un evento indipendente: dopo tre figli sani il rischio del quarto resta 1/4.</li><li>Se un genotipo è letale prima della nascita, toglilo dal denominatore.</li></ul>` },
    ],
    mappa: `flowchart TD
  M["Mutazione"]:::base --> G["Genica"]:::chiave
  M --> C["Cromosomica o genomica"]
  G --> S["Silente, missenso,<br/>nonsenso, frameshift"]
  G --> T["Espansione di triplette<br/>anticipazione"]
  D["Danno al DNA"]:::base --> R["Riparazione<br/>BER, NER, MMR, HR, NHEJ"]:::chiave
  R -->|se fallisce| M
  G --> A["Nuovi alleli"]:::base
  A --> L["Leggi di Mendel<br/>3:1 e 9:3:3:1"]:::chiave
  L --> E["Eccezioni<br/>codominanza, epistasi, poligenici"]
  L --> K["Linkage<br/>1% = 1 cM"]
  click S "#/arg/mutazioni/teoria/puntiformi"
  click T "#/arg/mutazioni/teoria/triplette"
  click R "#/arg/mutazioni/teoria/riparazione"
  click L "#/arg/mutazioni/teoria/mendel"
  click E "#/arg/mutazioni/teoria/eccezioni"
  click K "#/arg/mutazioni/teoria/linkage"` + BIO.STILE,
    svolti: [
      { id: 'mu-s01', titolo: 'Un fratello sano è portatore?', tipo: 'Probabilità', testo: 'Due genitori sani hanno un figlio con fibrosi cistica (autosomica recessiva) e una figlia sana. Qual è la probabilità che la figlia sia portatrice?',
        passi: [{ t: 'Genitori', h: 'Un figlio aa da genitori sani: sono entrambi Aa.' }, { t: 'Punnett', h: punnett(['A', 'a'], ['A', 'a'], [['AA', 'Aa'], ['Aa', 'aa']]) }, { t: 'Usa l\'informazione', h: 'La figlia è sana: aa è escluso. Restano AA, Aa, Aa.' }], risultato: '2/3', verifica: () => [['p', (2 / 4) / (3 / 4), 2 / 3]] },
      { id: 'mu-s02', titolo: 'Genotipo letale', tipo: 'Probabilità', testo: 'Due eterozigoti per un allele recessivo letale in utero aspettano un figlio. Qual è la probabilità che, nato, sia maschio e omozigote sano?',
        passi: [{ t: 'Chi nasce', h: 'aa non nasce: restano 1 AA e 2 Aa.' }, { t: 'Omozigote sano', h: '1/3.' }, { t: 'E maschio', h: 'Eventi indipendenti: 1/3 · 1/2.' }], risultato: '1/6', verifica: () => [['p', 1 / 3 * 1 / 2, 1 / 6]] },
      { id: 'mu-s03', titolo: 'Un genitore A e uno B con un figlio 0', tipo: 'Gruppi sanguigni', testo: 'Lei è di gruppo A, lui di gruppo B; il primo figlio è 0. Probabilità che il secondo sia AB?',
        passi: [{ t: 'Il figlio ii svela i genitori', h: 'Ha ricevuto i da entrambi: Iᴬi e Iᴮi.' }, { t: 'Punnett', h: punnett(['Iᴬ', 'i'], ['Iᴮ', 'i'], [['IᴬIᴮ (AB)', 'Iᴬi (A)'], ['Iᴮi (B)', 'ii (0)']]) }], risultato: '1/4', verifica: () => [['p', 1 / 2 * 1 / 2, 1 / 4]] },
      { id: 'mu-s04', titolo: 'Distanza da un testcross', tipo: 'Linkage', testo: 'Un testcross AaBb × aabb dà 420 AaBb, 430 aabb, 72 Aabb, 78 aaBb. I geni sono associati? A che distanza?',
        passi: [{ t: 'Atteso se indipendenti', h: '250 per classe: non ci siamo, quindi sono associati.' }, { t: 'Chi sono i ricombinanti', h: 'Le classi meno numerose: 72 + 78 = 150.' }, { t: 'Frequenza', h: '150 / 1000 = 15%.' }], risultato: '15 cM', verifica: () => [['cM', (72 + 78) / (420 + 430 + 72 + 78) * 100, 15]] },
    ],
    interattivi: [
      { id: 'mu-i01', titolo: 'Probabilità di un figlio malato', tipo: 'Recessive',
        genera: () => { const [x, y] = scegli([['Aa', 'Aa'], ['Aa', 'aa'], ['aa', 'Aa'], ['aa', 'aa']]); return { x, y, n: rnd(2, 4) }; },
        testo: v => `Malattia autosomica recessiva, genitori ${v.x} e ${v.y}. Probabilità che un figlio sia malato? E che lo siano tutti i loro ${v.n} figli?`,
        risposte: [{ nome: 'Un figlio', unita: '%', calc: v => qa(v.x) * qa(v.y) / 4 * 100 }, { nome: 'Tutti', unita: '%', calc: v => 100 * (qa(v.x) * qa(v.y) / 4) ** v.n }],
        soluzione: v => `p(aa) = ${qa(v.x)}/2 · ${qa(v.y)}/2 = ${fmt(qa(v.x) * qa(v.y) / 4, 4)}. Figli indipendenti: si eleva alla ${v.n}.` },
      { id: 'mu-i02', titolo: 'Distanza genetica', tipo: 'Linkage',
        genera: () => { const tot = rnd(400, 2000, 100), r = rnd(2, 40); return { tot, ric: Math.round(tot * r / 100) }; },
        testo: v => `In un testcross si contano ${v.tot} figli, di cui ${v.ric} ricombinanti. Distanza tra i due geni?`,
        risposte: [{ nome: 'Distanza', unita: 'cM', calc: v => v.ric / v.tot * 100 }],
        soluzione: v => `${v.ric} / ${v.tot} = ${fmt(v.ric / v.tot * 100)}% di ricombinazione, cioè altrettanti cM.` },
      { id: 'mu-i03', titolo: 'Diibrido in F2', tipo: 'Terza legge',
        genera: () => ({ k: rnd(2, 20) }),
        testo: v => `Da un incrocio AaBb × AaBb (geni indipendenti, dominanza completa) nascono ${16 * v.k} piante. Quante ne aspetti con entrambi i caratteri dominanti? E con entrambi recessivi?`,
        risposte: [{ nome: 'Doppi dominanti', unita: 'piante', calc: v => 9 * v.k, tol: 0.0001 }, { nome: 'Doppi recessivi', unita: 'piante', calc: v => v.k, tol: 0.0001 }],
        soluzione: v => `9/16 e 1/16 di ${16 * v.k}: ${9 * v.k} e ${v.k}.` },
    ],
    quiz: quiz([
      ['La delezione di tre nucleotidi consecutivi in un esone causa in genere:', ['la perdita di un amminoacido senza slittamento della cornice', 'uno slittamento della cornice di lettura a valle della delezione', 'sempre un codone di stop', 'una transizione', 'nessuna modifica della proteina'], 'Come ΔF508 nella fibrosi cistica: 3 è multiplo di 3, la cornice a valle è conservata.'],
      ['Una sostituzione A → G è:', ['una transizione', 'una trasversione', 'una delezione', 'un frameshift', 'un\'inversione'], 'A e G sono entrambe purine.'],
      ['La mutazione dell\'anemia falciforme è di tipo:', ['missenso', 'nonsenso', 'silente', 'frameshift', 'espansione di triplette'], 'Acido glutammico → valina nella β-globina.'],
      ['Quale sistema ripara i dimeri di timina causati dai raggi UV?', ['Riparazione per escissione di nucleotidi', 'Riparazione per escissione di basi', 'Mismatch repair', 'Unione delle estremità non omologhe', 'Proofreading della polimerasi'], 'Sono lesioni ingombranti che deformano l\'elica. Il difetto causa xeroderma pigmentoso.'],
      ['Perché la ricombinazione omologa è attiva soprattutto in S e G2?', ['Usa come stampo il cromatidio fratello', 'Ha bisogno dell\'involucro nucleare frammentato', 'Richiede cromosomi allineati in metafase', 'Le cicline D la inibiscono in S', 'Il DNA in G1 non si rompe mai'], 'Il cromatidio fratello esiste solo dopo la replicazione.'],
      ['Il fenomeno dell\'anticipazione è dovuto a:', ['espansione instabile di triplette tra le generazioni', 'aumento dell\'età materna, che favorisce la non disgiunzione', 'perdita di un cromosoma X', 'accorciamento dei telomeri', 'crossing over disuguale in mitosi'], 'Più ripetizioni, esordio più precoce e malattia più grave.'],
      ['Per scoprire se un individuo con fenotipo dominante è AA o Aa lo si incrocia con:', ['aa', 'AA', 'Aa', 'un altro individuo dominante qualsiasi', 'un individuo AB'], 'È il testcross: se compare anche un solo figlio recessivo, l\'individuo è Aa.'],
      ['Da AaBb × AaBb, con geni indipendenti, la frazione di figli aabb è:', ['1/16', '1/4', '3/16', '9/16', '1/8'], '1/4 · 1/4 per la regola del prodotto.'],
      ['Nei labrador ee il pelo è giallo qualunque sia il genotipo del gene B. È un caso di:', ['epistasi', 'pleiotropia', 'codominanza', 'linkage', 'penetranza incompleta'], 'Il gene E maschera l\'effetto del gene B.'],
      ['Due genitori di gruppo AB e 0 possono avere figli di gruppo:', ['A o B', 'AB o 0', 'solo AB', 'A, B, AB o 0', 'solo 0'], 'IᴬIᴮ × ii → Iᴬi oppure Iᴮi.'],
      ['Il 70% dei portatori di una mutazione dominante si ammala. Questo valore misura:', ['la penetranza', 'l\'espressività', 'la dominanza', 'la frequenza di ricombinazione', 'l\'epistasi'], 'La penetranza conta quanti; l\'espressività descrive con quale gravità.'],
      ['La massima frequenza di ricombinazione osservabile tra due geni è:', ['50%', '100%', '25%', '1%', '75%'], 'È il valore dei geni che assortiscono in modo indipendente.'],
      ['Una mutazione con guadagno di funzione è di solito:', ['dominante', 'recessiva', 'silente', 'letale', 'legata all\'X'], 'Basta un allele iperattivo, perché quello sano non lo compensa.'],
    ]),
    completa: completa([
      ['Una mutazione che trasforma un codone in uno stop è detta ____.', ['nonsenso', 'non senso', 'nonsense', 'non-senso']],
      ['L\'inserzione di un nucleotide che sposta la cornice di lettura si chiama ____.', ['frameshift', 'frame-shift', 'frame shift', 'scivolamento della cornice', 'slittamento']],
      ['La malattia da difetto del NER, con estrema sensibilità al sole, è lo ____ pigmentoso.', 'xeroderma'],
      ['Nella malattia di Huntington si ripete la tripletta ____.', 'CAG', 'Codifica la glutammina.'],
      ['La posizione di un gene su un cromosoma si chiama ____.', ['locus', 'loco']],
      ['Un solo gene che influenza più caratteri è un esempio di ____.', ['pleiotropia', 'pleiotropismo']],
      ['In un incrocio tra due eterozigoti, il rapporto fenotipico atteso in F2 è ____ a 1.', ['3', 'tre']],
      ['Il gruppo sanguigno AB è un esempio di ____.', 'codominanza'],
      ['Una frequenza di ricombinazione dell\'1% corrisponde a 1 ____.', ['centimorgan', 'cM', 'centiMorgan', 'unità di mappa']],
    ]),
    aperte: aperte([
      ['Confronta ricombinazione omologa e NHEJ.', ['Rotture a doppio filamento', 'Stampo: cromatidio fratello', 'Precisa, S e G2', 'NHEJ senza stampo', 'Possibile perdita di basi'], 'Entrambe riparano rotture a doppio filamento. La ricombinazione omologa copia l\'informazione dal cromatidio fratello: è precisa ma possibile solo in S e G2. La NHEJ salda direttamente le estremità in qualsiasi fase: è rapida ma può perdere nucleotidi. Difetti di BRCA1 e BRCA2 colpiscono la prima e predispongono a tumori di seno e ovaio.'],
      ['Perché le mutazioni con perdita di funzione sono spesso recessive? Quando non lo sono?', ['Metà prodotto basta', 'Aploinsufficienza', 'Dominanza negativa', 'Esempio'], 'L\'allele sano produce in genere abbastanza proteina. Non basta quando serve la dose piena (aploinsufficienza) o quando la proteina mutata rovina i complessi di cui fa parte (dominanza negativa), come nel collagene.'],
    ]),
    carte: carte([
      ['Transizione e trasversione', 'Purina con purina (o pirimidina con pirimidina) · purina con pirimidina'],
      ['ΔF508', 'Delezione di 3 nt in CFTR, perdita di una fenilalanina: fibrosi cistica'],
      ['Aploinsufficienza', 'Un solo allele funzionante non basta'],
      ['Dominante negativa', 'La proteina mutata interferisce con quella normale'],
      ['Anticipazione', 'Esordio più precoce e grave di generazione in generazione'],
      ['BER e NER', 'Singola base alterata · lesioni ingombranti come i dimeri di timina'],
      ['Sindrome di Lynch', 'Difetto del mismatch repair, cancro del colon ereditario'],
      ['BRCA1 e BRCA2', 'Geni della ricombinazione omologa'],
      ['Rapporti in F2', 'Monoibrido 3 : 1 · diibrido 9 : 3 : 3 : 1'],
      ['Testcross', 'Incrocio con un omozigote recessivo'],
      ['Dominanza incompleta', 'Eterozigote con fenotipo intermedio; F2 1 : 2 : 1'],
      ['Epistasi recessiva', 'Un gene ne maschera un altro; nei diibridi 9 : 3 : 4'],
      ['Fenotipo Bombay', 'Manca l\'antigene H: gruppo 0 anche con alleli A o B'],
      ['Penetranza ed espressività', 'Quanti mostrano il fenotipo · quanto è marcato'],
      ['Mappa genetica e mappa fisica', 'Distanze in cM · distanze in paia di basi'],
      ['Figlio sano di due portatori', 'È portatore con probabilità 2/3'],
    ]),
  };
})();
