// UNITÀ 3 (prima parte): replicazione, trascrizione, maturazione e controllo dell'RNA
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('tr');
  const { rnd, scegli } = BIO.util;
  const compl = { A: 'T', T: 'A', G: 'C', C: 'G' };
  BIO.contenuti.trascrizione = {
    teoria: [
      { id: 'replicazione', titolo: 'Replicazione: regole e forcella', html: `
<p><b>Semiconservativa</b> (Meselson e Stahl, 1958, con ¹⁵N e ¹⁴N): ogni molecola figlia ha un filamento vecchio e uno nuovo. <b>Bidirezionale</b>: due forcelle per ogni origine. Una sola origine nei batteri, migliaia negli eucarioti.</p>
<table class="tab"><tr><th>Proteina</th><th>Funzione</th></tr>
<tr><td>Elicasi</td><td>Rompe i legami a idrogeno e apre l'elica (ATP). Negli eucarioti è Mcm2-7</td></tr>
<tr><td>SSB</td><td>Impediscono ai filamenti singoli di riappaiarsi</td></tr>
<tr><td>Topoisomerasi</td><td>Scarica il <b>superavvolgimento</b> davanti alla forcella. Tipo I: taglia un filamento; tipo II (girasi nei batteri): li taglia entrambi, con ATP</td></tr>
<tr><td>Primasi</td><td>Sintetizza il <b>primer di RNA</b></td></tr>
<tr><td>DNA polimerasi</td><td>Allunga un 3'-OH, solo in direzione <b>5' → 3'</b>; corregge con l'esonucleasi <b>3' → 5'</b> (proofreading)</td></tr>
<tr><td>PCNA</td><td>Pinza che tiene la polimerasi sul DNA (la carica RFC)</td></tr>
<tr><td>Ligasi</td><td>Salda i frammenti con un legame fosfodiesterico</td></tr></table>
<p><b>Filamento guida</b>: continuo, un primer. <b>Filamento lento</b>: a pezzi, i <b>frammenti di Okazaki</b> (100-200 nt negli eucarioti, 1000-2000 nei batteri).</p>
<table class="tab"><tr><th></th><th>Batteri</th><th>Eucarioti</th></tr>
<tr><td>Sintesi</td><td>Pol III</td><td>Pol ε (guida), Pol δ (lento); Pol α-primasi avvia</td></tr>
<tr><td>Rimozione dei primer</td><td>Pol I (esonucleasi 5' → 3')</td><td>RNasi H e FEN1</td></tr></table>` },
      { id: 'telomerasi', titolo: 'Problema delle estremità e telomerasi', html: `
<p>Tolto l'ultimo primer del filamento lento, manca un 3'-OH a monte da cui riempire il buco: il filamento <b>nuovo</b> resta più corto all'estremità <b>5'</b> e lo stampo sporge al 3'. A ogni ciclo il cromosoma si accorcia.</p>
<p><b>Telomerasi</b> = <b>TERT</b> (trascrittasi inversa) + <b>TERC</b> (RNA stampo). Allunga il 3' sporgente con TTAGGG. È attiva in cellule germinali, staminali e nella grande maggioranza dei tumori (80-90%); quasi spenta nelle somatiche → <b>limite di Hayflick</b> e senescenza.</p>` },
      { id: 'geni', titolo: 'Anatomia dei geni e operoni', html: `
<p>Elementi in <b>cis</b>: sequenze di DNA sulla stessa molecola (promotore, operatore, enhancer). Fattori in <b>trans</b>: proteine che le legano.</p>
<table class="tab"><tr><th>Procarioti</th><th>Eucarioti</th></tr>
<tr><td>Operoni, mRNA <b>policistronico</b></td><td>mRNA <b>monocistronico</b></td></tr>
<tr><td>Di regola senza introni</td><td>Esoni e introni</td></tr>
<tr><td>Trascrizione e traduzione contemporanee</td><td>Separate: nucleo e citoplasma</td></tr>
<tr><td>Una RNA polimerasi + fattore <b>σ</b> (−35 e −10, TATAAT)</td><td>Tre RNA polimerasi nucleari</td></tr></table>
<p><b>Operone lac</b> (Jacob e Monod), <b>inducibile</b>: lacZ (β-galattosidasi), lacY (permeasi), lacA (transacetilasi). L'<b>allolattosio</b> stacca il repressore dall'operatore. Se manca il glucosio, <b>cAMP-CAP</b> (o CRP) potenzia la trascrizione.</p>
<table class="tab"><tr><th>Glucosio</th><th>Lattosio</th><th>Trascrizione</th></tr>
<tr><td>Sì</td><td>No</td><td>Spenta</td></tr><tr><td>Sì</td><td>Sì</td><td>Bassa</td></tr><tr><td>No</td><td>No</td><td>Spenta</td></tr><tr><td><b>No</b></td><td><b>Sì</b></td><td><b>Alta</b></td></tr></table>
<p><b>Operone trp</b>, <b>reprimibile</b>: il triptofano si lega al repressore e lo <i>attiva</i> → operone spento quando il prodotto abbonda.</p>` },
      { id: 'trascrizione', titolo: 'Trascrizione eucariotica', html: `
<table class="tab"><tr><th>RNA polimerasi</th><th>Trascrive</th></tr>
<tr><td>I (nucleolo)</td><td>rRNA 28S, 18S, 5,8S</td></tr><tr><td>II</td><td>mRNA, gran parte degli snRNA, precursori dei miRNA</td></tr><tr><td>III</td><td>tRNA, rRNA 5S, snRNA U6</td></tr></table>
<p>Pol II ha bisogno dei <b>fattori generali</b>: <b>TFIID</b> (contiene <b>TBP</b>) riconosce la <b>TATA box</b>, 25-30 bp a monte; <b>TFIIH</b> apre il DNA e <b>fosforila la coda CTD</b>, così la polimerasi parte.</p>
<p>L'RNA cresce in direzione 5' → 3' leggendo lo stampo 3' → 5', <b>senza primer</b>. Il trascritto è uguale al filamento <b>codificante</b>, con U al posto di T.</p>
<p><b>Enhancer</b>: lavorano a distanza e in qualunque orientamento, perché il DNA forma un'ansa. <b>Silencer</b>: reprimono. <b>Insulator</b>: isolano.</p>
<p><b>Recettori steroidei</b> = fattori di trascrizione attivati dal ligando: il recettore dei glucocorticoidi si stacca dai chaperon, entra nel nucleo e lega gli elementi HRE.</p>` },
      { id: 'maturazione', titolo: 'Maturazione dell\'mRNA', html: `
<ol><li><b>Cappuccio</b> 5': 7-metilguanosina con legame <b>5'-5'</b>. Protegge, serve all'esportazione e all'inizio della traduzione.</li>
<li><b>Coda poli-A</b> al 3': taglio a valle di <b>AAUAAA</b> e circa 200 A, aggiunte <b>senza stampo</b>.</li>
<li><b>Splicing</b>: lo <b>spliceosoma</b> (snRNA U1, U2, U4, U5, U6 + proteine) toglie gli introni.</li></ol>
<p>L'introne comincia con <b>GU</b>, finisce con <b>AG</b> e contiene la <b>A</b> di ramificazione. U1 riconosce il sito 5', U2 il punto di ramificazione. Due transesterificazioni: (1) il 2'-OH della A attacca il sito 5' e forma il <b>cappio (lariat)</b>; (2) il 3'-OH dell'esone a monte attacca il sito 3' e gli esoni si uniscono. U2 e U6 formano il centro catalitico: è un <b>ribozima</b>.</p>
<p><b>Splicing alternativo</b>: un gene, più isoforme (oltre il 90% dei geni umani).</p>` },
      { id: 'editing', titolo: 'Editing, stabilità, microRNA', html: `
<p><b>Editing</b>: cambia singole basi dell'RNA, non il DNA. <b>C → U</b> nell'mRNA dell'apolipoproteina B: fegato ApoB-100, intestino <b>ApoB-48</b> (nasce uno stop). <b>A → I</b> (enzimi ADAR) nel sistema nervoso.</p>
<p><b>Stabilità</b>: prima si accorcia la poli-A, poi si toglie il cappuccio. Elementi ricchi di AU nella 3' UTR → mRNA instabile.</p>
<table class="tab"><tr><th></th><th>miRNA</th><th>siRNA</th></tr>
<tr><td>Origine</td><td>Geni cellulari, precursore a forcina: <b>Drosha</b> (nucleo) → <b>Dicer</b> (citoplasma)</td><td>RNA a doppio filamento, per esempio virale: Dicer</td></tr>
<tr><td>Appaiamento</td><td>Parziale, di solito nella 3' UTR</td><td>Perfetto</td></tr>
<tr><td>Effetto</td><td>Blocca la traduzione, accelera la degradazione</td><td>Taglia l'mRNA</td></tr></table>
<p>Entrambi lavorano con <b>Argonauta</b> nel complesso <b>RISC</b>.</p>
<p><b>rRNA</b>: precursore 45S tagliato nel nucleolo, modificato con gli snoRNA. <b>tRNA</b>: taglio delle estremità (RNasi P), aggiunta di <b>CCA</b> al 3', basi modificate.</p>` },
      { id: 'trappole', titolo: 'Trappole e correzioni alle slide', html: `
<div class="errata"><b>Slide unità 3, p. 38</b>: dice che il filamento ritardato non si completa all'estremità 3'. Il filamento nuovo resta incompleto al <b>5'</b>, dove c'era il primer; è lo <b>stampo</b> a sporgere al 3'.</div>
<div class="errata"><b>Slide unità 3, pp. 44-45 (quiz 2)</b>: la risposta data è «nessuna delle precedenti», ma l'opzione «la polimerasi III si occupa del proofreading» è vera: Pol III ha l'esonucleasi 3' → 5' (subunità ε). Anche «Pol I sintetizza DNA in direzione 5' → 3'» è vera, quando riempie i buchi. La domanda è mal posta.</div>
<div class="errata"><b>Slide unità 3, p. 35</b>: presenta Pol α, δ ed ε come parti di una sola polimerasi. Sono tre enzimi distinti.</div>
<div class="errata"><b>Slide unità 3, p. 55</b>: «il repressore blocca il legame tra RNA polimerasi e operatore». La polimerasi si lega al <b>promotore</b>; all'operatore si lega il <b>repressore</b>.</div>
<div class="errata"><b>Slide unità 3, pp. 111-112 (quiz 3)</b>: segna come errata la frase «sia negli eucarioti sia nei procarioti la trascrizione è modulata da regioni regolatrici», che invece è vera (operatore nei batteri, enhancer negli eucarioti). Non impararla come falsa.</div>
<div class="errata"><b>Tasso di errore</b>: le slide danno 1 su 10⁷-10⁸ (polimerasi con proofreading), il syllabus sviluppato circa 1 su 10⁹. Il secondo numero vale dopo il <b>mismatch repair</b>.</div>
<ul><li>L'elicasi rompe i legami a idrogeno; la topoisomerasi taglia legami <b>fosfodiesterici</b>.</li><li>La RNA polimerasi non ha bisogno di primer, la DNA polimerasi sì.</li></ul>` },
    ],
    mappa: `flowchart TD
  D["DNA"]:::base -->|replicazione| D2["DNA copiato<br/>semiconservativa"]
  D2 --> TE["Telomeri e telomerasi"]
  D -->|trascrizione| PM["pre-mRNA"]:::base
  PR["Promotore, enhancer<br/>fattori di trascrizione"]:::chiave --> PM
  OP["Operoni<br/>procarioti"] --> PM
  PM -->|cappuccio, poli-A, splicing| M["mRNA maturo"]:::chiave
  PM --> SA["Splicing alternativo"]
  M --> ST["Stabilità, miRNA, siRNA"]
  M --> ED["Editing"]
  M -->|traduzione| P["Proteina"]:::base
  click D2 "#/arg/trascrizione/teoria/replicazione"
  click TE "#/arg/trascrizione/teoria/telomerasi"
  click OP "#/arg/trascrizione/teoria/geni"
  click PR "#/arg/trascrizione/teoria/trascrizione"
  click M "#/arg/trascrizione/teoria/maturazione"
  click ST "#/arg/trascrizione/teoria/editing"
  click ED "#/arg/trascrizione/teoria/editing"` + BIO.STILE,
    svolti: [
      { id: 'tr-s01', titolo: 'Meselson e Stahl alla terza generazione', tipo: 'Replicazione', testo: 'Batteri con tutto il DNA in ¹⁵N vengono passati in ¹⁴N. Dopo 3 divisioni, che frazione delle molecole ha densità intermedia?',
        passi: [{ t: 'Quante molecole', h: 'Da una molecola se ne ottengono 2³ = 8.' }, { t: 'Dove finiscono i filamenti vecchi', h: 'I 2 filamenti con ¹⁵N non si distruggono: stanno in 2 molecole diverse.' }, { t: 'Frazione', h: '2/8 = 25% intermedie; le altre 6 sono tutte leggere.' }], risultato: '25% intermedie, 75% leggere', verifica: () => [['intermedie', 2 / 2 ** 3, 0.25]] },
      { id: 'tr-s02', titolo: 'Dal filamento stampo all\'mRNA', tipo: 'Trascrizione', testo: 'Il filamento stampo è 3\'-TACGGCATT-5\'. Scrivi l\'mRNA e il filamento codificante.',
        passi: [{ t: 'Direzione', h: 'Lo stampo si legge 3\' → 5\', l\'mRNA cresce 5\' → 3\': posso scriverlo sotto, nello stesso ordine.' }, { t: 'Complementare con U', h: '5\'-AUGCCGUAA-3\'' }, { t: 'Codificante', h: 'Uguale all\'mRNA ma con T: 5\'-ATGCCGTAA-3\'.' }], risultato: 'mRNA 5\'-AUGCCGUAA-3\'' },
      { id: 'tr-s03', titolo: 'Un batterio senza repressore', tipo: 'Operone lac', testo: 'Un ceppo di <i>E. coli</i> ha il gene lacI inattivo. Com\'è l\'operone lac senza lattosio, con e senza glucosio?',
        passi: [{ t: 'Cosa manca', h: 'Senza repressore l\'operatore è sempre libero: il lattosio non serve più.' }, { t: 'Resta il controllo del glucosio', h: 'Con glucosio: poco cAMP, CAP non si lega, trascrizione bassa. Senza glucosio: cAMP-CAP attivo, trascrizione alta.' }], risultato: 'Espressione costitutiva: bassa con glucosio, alta senza' },
    ],
    interattivi: [
      { id: 'tr-i01', titolo: 'Generazioni in ¹⁴N', tipo: 'Replicazione',
        genera: () => ({ n: rnd(2, 8) }),
        testo: v => `Batteri con DNA tutto in ¹⁵N crescono in ¹⁴N per ${v.n} generazioni. Che percentuale delle molecole di DNA contiene ancora ¹⁵N?`,
        risposte: [{ nome: 'Molecole con ¹⁵N', unita: '%', calc: v => 200 / 2 ** v.n }],
        soluzione: v => `Le molecole sono 2<sup>${v.n}</sup> = ${2 ** v.n}, e sempre 2 contengono un filamento vecchio: 2/${2 ** v.n}.` },
      { id: 'tr-i02', titolo: 'Conta le basi nell\'mRNA', tipo: 'Trascrizione',
        genera: () => ({ s: Array.from({ length: 12 }, () => scegli(['A', 'T', 'G', 'C'])).join('') + 'AT' }),
        testo: v => `Il filamento <b>stampo</b> è 3'-${v.s}-5'. Quante adenine e quanti uracili ha l'mRNA?`,
        risposte: [{ nome: 'Adenine', unita: 'A', calc: v => v.s.split('T').length - 1, tol: 0 }, { nome: 'Uracili', unita: 'U', calc: v => v.s.split('A').length - 1, tol: 0 }],
        soluzione: v => `mRNA: 5'-${[...v.s].map(b => compl[b].replace('T', 'U')).join('')}-3'. Le A vengono dalle T dello stampo, le U dalle A.` },
    ],
    quiz: quiz([
      ['Perché il filamento lento è sintetizzato a frammenti?', ['La DNA polimerasi sintetizza solo in direzione 5\' → 3\'', 'L\'elicasi apre un solo filamento', 'La ligasi è più lenta della polimerasi', 'La primasi sintetizza gli inneschi solo sul filamento guida', 'I due filamenti sono paralleli'], 'I filamenti sono antiparalleli: su uno dei due la sintesi 5\' → 3\' va in senso opposto alla forcella.'],
      ['Quale enzima elimina il superavvolgimento davanti alla forcella?', ['Topoisomerasi', 'Elicasi', 'Ligasi', 'Primasi', 'Telomerasi'], 'L\'elicasi apre i filamenti e così crea tensione; la topoisomerasi la scarica.'],
      ['Il proofreading della DNA polimerasi dipende da un\'attività:', ['esonucleasica 3\' → 5\'', 'esonucleasica 5\' → 3\'', 'endonucleasica', 'ligasica', 'primasica'], 'La polimerasi torna indietro di una base e toglie quella appena inserita male. L\'esonucleasi 5\' → 3\' di Pol I serve invece a togliere i primer.'],
      ['La telomerasi è:', ['una trascrittasi inversa con un proprio RNA stampo', 'una RNA polimerasi senza stampo', 'una ligasi che unisce i frammenti di Okazaki ai telomeri', 'un\'esonucleasi dei telomeri', 'una proteina della shelterina'], 'TERT catalizza, TERC fornisce lo stampo.'],
      ['In quale condizione l\'operone lac è trascritto al massimo?', ['Lattosio presente, glucosio assente', 'Lattosio presente, glucosio presente', 'Lattosio assente, glucosio presente', 'Lattosio assente, glucosio assente', 'Solo con triptofano presente'], 'Servono due condizioni: repressore staccato (lattosio) e cAMP-CAP legato (niente glucosio).'],
      ['Nell\'operone trp, il triptofano:', ['attiva il repressore', 'stacca il repressore dall\'operatore', 'attiva la proteina CAP', 'è il substrato della β-galattosidasi', 'induce la trascrizione'], 'È un operone reprimibile: il prodotto finale spegne la propria via di sintesi.'],
      ['Quale RNA polimerasi trascrive i tRNA?', ['RNA polimerasi III', 'RNA polimerasi I', 'RNA polimerasi II', 'La polimerasi mitocondriale', 'La primasi'], 'Pol I: grandi rRNA. Pol II: mRNA. Pol III: tRNA e rRNA 5S.'],
      ['Quale fattore riconosce la TATA box?', ['TFIID, tramite TBP', 'TFIIH, tramite la chinasi', 'TFIIB, tramite σ', 'Il complesso Mediatore', 'CAP, tramite cAMP'], 'TFIIH agisce dopo: apre il DNA e fosforila la coda CTD.'],
      ['Un enhancer può agire a migliaia di basi di distanza perché:', ['il DNA forma un\'ansa che lo avvicina al promotore', 'viene trascritto insieme al gene', 'codifica un fattore di trascrizione per il promotore', 'si sposta lungo il cromosoma', 'contiene una seconda TATA box'], 'Per questo funziona a monte, a valle, dentro un introne e in entrambi gli orientamenti.'],
      ['Quale legame unisce il cappuccio al primo nucleotide dell\'mRNA?', ['5\'-5\' trifosfato', '3\'-5\' fosfodiesterico', '2\'-5\' fosfodiesterico', 'Peptidico', 'N-glicosidico'], 'Il legame insolito protegge il 5\' dalle esonucleasi. Il 2\'-5\' è invece quello del lariat.'],
      ['Durante lo splicing, la struttura a cappio si forma quando:', ['il 2\'-OH dell\'adenina di ramificazione attacca il sito 5\'', 'la ligasi unisce gli esoni', 'la poli-A si lega al cappuccio', 'U1 taglia il sito 3\'', 'il ribosoma incontra un introne durante la traduzione nel citosol'], 'È la prima transesterificazione. La seconda unisce gli esoni e libera il lariat.'],
      ['ApoB-48 nell\'intestino e ApoB-100 nel fegato derivano dallo stesso gene per:', ['editing dell\'RNA', 'splicing alternativo', 'due promotori diversi', 'una mutazione del DNA', 'taglio proteolitico'], 'Una deaminasi converte C in U e crea un codone di stop.'],
      ['Quale enzima taglia nel nucleo il precursore dei microRNA?', ['Drosha', 'Dicer', 'Argonauta', 'RNasi H', 'Spliceosoma'], 'Dicer completa il lavoro nel citoplasma; Argonauta è il cuore di RISC.'],
      ['Da un filamento codificante 5\'-ATGTTC-3\' si ottiene l\'mRNA:', ['5\'-AUGUUC-3\'', '5\'-UACAAG-3\'', '5\'-GAACAU-3\'', '5\'-CUUGUA-3\'', '5\'-ATGTTC-3\''], 'L\'mRNA ha la stessa sequenza del codificante, con U al posto di T.'],
    ]),
    completa: completa([
      ['I tratti discontinui del filamento lento si chiamano frammenti di ____.', 'Okazaki'],
      ['L\'innesco di RNA necessario alla DNA polimerasi è sintetizzato dalla ____.', 'primasi'],
      ['L\'enzima che salda due frammenti di DNA si chiama ____.', ['ligasi', 'DNA ligasi']],
      ['La replicazione è detta ____ perché ogni doppia elica figlia conserva un filamento originale.', 'semiconservativa'],
      ['Un mRNA batterico che codifica più proteine è detto ____.', ['policistronico', 'poligenico']],
      ['L\'induttore che stacca il repressore dell\'operone lac è l\'____.', ['allolattosio', 'allo-lattosio']],
      ['Il complesso di snRNA e proteine che rimuove gli introni è lo ____.', 'spliceosoma'],
      ['Le sequenze rimosse dal pre-mRNA si chiamano ____.', ['introni', 'introne']],
      ['Il segnale di poliadenilazione nell\'mRNA è la sequenza ____.', 'AAUAAA'],
      ['Nel citoplasma i precursori dei microRNA sono tagliati dall\'enzima ____.', 'Dicer'],
    ]),
    aperte: aperte([
      ['Perché i cromosomi lineari si accorciano e come lo evita la telomerasi?', ['Serve un primer di RNA', 'L\'ultimo primer non è sostituibile', 'Manca un 3\'-OH a monte', 'TERT e TERC', 'Cellule in cui è attiva'], 'La DNA polimerasi può solo allungare un 3\'-OH. Quando si toglie l\'ultimo primer del filamento lento non c\'è nulla a monte da allungare, quindi il filamento nuovo resta più corto al 5\'. La telomerasi allunga lo stampo al 3\' usando il proprio RNA (TERC) e l\'attività di trascrittasi inversa (TERT), così la polimerasi α-primasi può completare l\'altro filamento. È attiva in cellule germinali, staminali e tumorali.'],
      ['In quali punti un eucariote può regolare l\'espressione di un gene?', ['Cromatina e trascrizione', 'Splicing ed esportazione', 'Stabilità e miRNA', 'Traduzione', 'Dopo la traduzione'], 'A livello della cromatina e dei fattori di trascrizione (il controllo principale), nella maturazione con lo splicing alternativo, nell\'esportazione dal nucleo, nella stabilità dell\'mRNA e con i microRNA, nell\'efficienza della traduzione e infine sulla proteina, con modificazioni, localizzazione e degradazione.'],
    ]),
    carte: carte([
      ['Direzione di sintesi del DNA e dell\'RNA', 'Sempre 5\' → 3\''],
      ['Topoisomerasi I e II', 'Taglia un filamento · taglia entrambi e usa ATP'],
      ['PCNA', 'Pinza scorrevole che tiene la DNA polimerasi sullo stampo'],
      ['Pol ε, Pol δ, Pol α', 'Filamento guida · filamento lento · avvio insieme alla primasi'],
      ['TERT e TERC', 'Parte catalitica e RNA stampo della telomerasi'],
      ['Cis e trans', 'Sequenze di DNA sulla stessa molecola · proteine che le legano'],
      ['Fattore σ', 'Fa riconoscere il promotore alla RNA polimerasi batterica'],
      ['cAMP-CAP', 'Attivatore dell\'operone lac quando manca il glucosio'],
      ['TBP', 'Proteina di TFIID che lega la TATA box'],
      ['TFIIH', 'Apre il DNA e fosforila la coda CTD di Pol II'],
      ['Confini dell\'introne', 'GU all\'inizio, AG alla fine, A di ramificazione in mezzo'],
      ['U1 e U2', 'Riconoscono il sito di splicing 5\' · il punto di ramificazione'],
      ['RISC', 'Complesso con Argonauta, guidato da miRNA o siRNA'],
      ['miRNA e siRNA', 'Appaiamento parziale, blocca la traduzione · appaiamento perfetto, taglia'],
      ['RNasi P', 'Ribozima che taglia l\'estremità 5\' dei pre-tRNA'],
      ['Limite di Hayflick', 'Numero massimo di divisioni di una cellula somatica'],
    ]),
  };
})();
