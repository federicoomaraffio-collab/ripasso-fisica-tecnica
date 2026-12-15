// UNITÀ 2: Trasmissione e controllo dell'informazione genetica ed epigenetica
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('ge');
  BIO.contenuti.genoma = {
    teoria: [
      { id: 'cromosomi', titolo: 'Cromosomi lineari, centromeri e telomeri', html: `
<p>46 cromosomi: 22 coppie di autosomi + 1 coppia di sessuali. Genoma aploide ≈ <b>3,2 miliardi di bp</b>; il DNA di <b>tutta</b> una cellula diploide, disteso, è lungo circa 2 m.</p>
<p>Un cromosoma lineare ha bisogno di tre elementi: <b>origini di replicazione</b> (molte), <b>centromero</b>, <b>telomeri</b>.</p>
<ul><li><b>Centromero</b>: DNA satellite alfa (unità di circa 171 bp). Lo identifica la cromatina: la variante <b>CENP-A</b> sostituisce l'istone H3. Sopra si assembla il <b>cinetocore</b>, il complesso <i>proteico</i> che aggancia il fuso.</li>
<li><b>Telomeri</b>: ripetizioni <b>TTAGGG</b> con sporgenza 3' a singolo filamento, protette dalla <b>shelterina</b>. Si accorciano a ogni replicazione e portano alla <b>senescenza replicativa</b>: la cellula non si divide più ma resta metabolicamente attiva.</li></ul>
<p>Braccio corto = <b>p</b>, braccio lungo = <b>q</b>.</p>` },
      { id: 'nucleosoma', titolo: 'Dal nucleosoma al cromosoma mitotico', html: `
<p>Nucleosoma = <b>ottamero</b> (2 copie di H2A, H2B, H3, H4) + <b>147 bp</b> di DNA, poco meno di due giri. Gli istoni sono <b>basici</b> (lisina e arginina, carica +) e si legano ai fosfati in modo <b>non covalente</b>.</p>
<p>Collana di perle (10 nm) → con <b>H1</b> sul DNA linker, fibra da 30 nm (modelli a solenoide e zig-zag) → anse → cromosoma mitotico (circa 10 000 volte più corto del DNA disteso).</p>
<p>Complessi ad anello <b>SMC</b>, che usano ATP: <b>condensine</b> (compattano; la II agisce già in profase, la I dalla prometafase) e <b>coesine</b> (tengono uniti i cromatidi fratelli).</p>` },
      { id: 'eucromatina', titolo: 'Eucromatina, eterocromatina e corpo di Barr', html: `
<table class="tab"><tr><th></th><th>Eucromatina</th><th>Eterocromatina</th></tr>
<tr><td>Aspetto</td><td>Chiara</td><td>Scura</td></tr><tr><td>Stato</td><td>Lassa, trascrivibile</td><td>Compatta, in genere silente</td></tr>
<tr><td>Tipi</td><td>—</td><td><b>Costitutiva</b> (centromeri, telomeri) e <b>facoltativa</b> (X inattivo)</td></tr></table>
<p><b>Inattivazione dell'X</b> (lyonizzazione): a caso, presto nello sviluppo, e poi ereditata dalle cellule figlie → <b>mosaico</b>. Corpi di Barr = <b>numero di X − 1</b> (XXY: 1; X0: 0).</p>` },
      { id: 'epigenetica', titolo: 'Epigenetica: DNA e istoni', html: `
<p>Modifiche <b>ereditabili</b> dell'espressione che <b>non cambiano la sequenza</b>.</p>
<p><b>Metilazione del DNA</b>: –CH₃ sul carbonio 5 della <b>citosina</b> nei dinucleotidi <b>CpG</b>. Nelle isole CpG dei promotori → gene spento. <b>DNMT1</b> mantiene, <b>DNMT3A/3B</b> metilano ex novo. Nei tumori: promotori di oncosoppressori ipermetilati.</p>
<table class="tab"><tr><th>Istoni</th><th>Effetto</th></tr>
<tr><td>Acetilazione (HAT)</td><td>Toglie la carica + della lisina → cromatina <b>aperta</b></td></tr>
<tr><td>Deacetilazione (HDAC)</td><td>Cromatina chiusa</td></tr>
<tr><td>H3K4me3</td><td>Promotori <b>attivi</b></td></tr>
<tr><td>H3K9me3, H3K27me3</td><td>Cromatina <b>repressa</b></td></tr></table>
<p>Lettori: <b>bromodomini</b> → lisine acetilate, <b>cromodomini</b> → lisine metilate.</p>
<p><b>Rimodellamento</b>: SWI/SNF, ISWI, CHD, INO80 usano <b>ATP</b> per far scorrere, espellere o sostituire i nucleosomi.</p>` },
      { id: 'sequenze', titolo: 'Com\'è fatto il genoma umano', html: `
<p>Solo circa l'<b>1,5%</b> codifica proteine, con circa <b>20 000 geni</b>. <b>Paradosso del valore C</b>: la grandezza del genoma non è proporzionale alla complessità dell'organismo. I <b>TAD</b> sono domini dentro cui le sequenze interagiscono di preferenza.</p>
<table class="tab"><tr><th>Ripetute in tandem</th><th>Unità</th><th>Nota</th></tr>
<tr><td>Satelliti</td><td>&gt; 100 bp</td><td>Centromeri</td></tr><tr><td>Minisatelliti</td><td>10-100 bp</td><td>Molto variabili</td></tr><tr><td>Microsatelliti</td><td>1-6 bp</td><td>Genetica forense; espansioni di triplette</td></tr></table>
<p><b>Famiglie geniche</b>: geni nati per duplicazione (globine: α sul cromosoma 16, β sull'11); le copie non funzionanti sono <b>pseudogeni</b>.</p>` },
      { id: 'trasposoni', titolo: 'Elementi mobili', html: `
<p>Scoperti da <b>Barbara McClintock</b>. Con i loro resti occupano quasi metà del genoma.</p>
<ul><li><b>Trasposoni a DNA</b> (classe II): «taglia e incolla», con la <b>trasposasi</b>.</li>
<li><b>Retrotrasposoni</b> (classe I): «copia e incolla», intermedio a <b>RNA</b> + trascrittasi inversa.
<br><b>LINE</b> (L1, circa 6000 bp, 17% del genoma): <b>autonomi</b>. <b>SINE</b> (Alu, circa 300 bp, 10%): <b>non autonomi</b>, usano gli enzimi dei LINE.</li>
<li><b>Retrovirus endogeni</b> (HERV): resti di antiche infezioni.</li></ul>
<p>Se si inseriscono in un gene possono causare malattie, ma sono anche materiale per l'evoluzione.</p>` },
      { id: 'trappole', titolo: 'Trappole e correzioni alle slide', html: `
<div class="errata"><b>Slide unità 2, p. 13</b>: dice che un cromosoma è una molecola di DNA lunga due metri. Due metri è il totale dei 46 cromosomi; uno solo è lungo qualche centimetro.</div>
<div class="errata"><b>Slide unità 2, p. 28</b>: dice che la cromatina si srotola per la trascrizione «solo durante la profase mitotica». È il contrario: si trascrive in <b>interfase</b>, mentre in profase la cromatina si condensa.</div>
<div class="errata"><b>Slide unità 3, pp. 15 e 19</b>: «metilazione degli istoni → chiude la cromatina» e «una lisina attiva, più gruppi silenziano» sono semplificazioni sbagliate. Conta <b>quale</b> lisina: H3K4me3 attiva, H3K9me3 e H3K27me3 reprimono. La slide 17 della stessa unità lo dice correttamente.</div>
<div class="errata"><b>Slide unità 2, p. 62</b>: mette TTAGGG (6 basi) tra i minisatelliti, definiti con unità di 10-100 bp. Molti testi li raggruppano così per convenzione, ma per lunghezza dell'unità non ci rientrano.</div>
<ul><li>Cinetocore (proteine) ≠ centromero (regione del cromosoma) ≠ centrosoma (organizza i microtubuli).</li><li>Metilazione del <b>DNA</b> nei promotori: spegne. Metilazione degli <b>istoni</b>: dipende.</li></ul>` },
    ],
    mappa: `flowchart TD
  D["DNA, circa 2 m per cellula"]:::base --> N["Nucleosoma<br/>ottamero + 147 bp"]:::chiave
  N --> F["Fibra 30 nm, con H1"] --> M["Cromosoma mitotico<br/>condensine"]
  N --> EU["Eucromatina, attiva"]
  N --> ET["Eterocromatina, silente<br/>corpo di Barr"]
  EP["Epigenetica"]:::chiave --> ME["Metilazione CpG<br/>spegne"]
  EP --> AC["Acetilazione istoni<br/>apre"]
  ME --> ET
  AC --> EU
  D --> G["Genoma"]:::base
  G --> S["Ripetute in tandem"]
  G --> T["Elementi mobili<br/>LINE e SINE"]
  M --> C["Centromero e telomeri"]
  click C "#/arg/genoma/teoria/cromosomi"
  click N "#/arg/genoma/teoria/nucleosoma"
  click ET "#/arg/genoma/teoria/eucromatina"
  click EP "#/arg/genoma/teoria/epigenetica"
  click S "#/arg/genoma/teoria/sequenze"
  click T "#/arg/genoma/teoria/trasposoni"` + BIO.STILE,
    quiz: quiz([
      ['Quale istone NON fa parte dell\'ottamero del nucleosoma?', ['H1', 'H2A', 'H2B', 'H3', 'H4'], 'H1 si lega al DNA linker e favorisce la fibra da 30 nm.'],
      ['Perché gli istoni si legano bene al DNA?', ['Sono ricchi di lisina e arginina, con carica positiva', 'Sono ricchi di acido glutammico, con carica negativa', 'Formano legami covalenti con le basi', 'Hanno code idrofobiche che si inseriscono tra le basi', 'Riconoscono una sequenza precisa di basi'], 'L\'interazione è elettrostatica, con i fosfati negativi, e in gran parte indipendente dalla sequenza.'],
      ['Che cosa identifica epigeneticamente il centromero?', ['La variante istonica CENP-A', 'La sequenza TTAGGG', 'L\'acetilazione di H4', 'La proteina TBP del fattore TFIID', 'L\'istone H1'], 'CENP-A sostituisce H3 nei nucleosomi centromerici e richiama il cinetocore.'],
      ['Quanti corpi di Barr si osservano nelle cellule di una persona 48,XXXY?', ['2', '0', '1', '3', '4'], 'Corpi di Barr = numero di X − 1 = 3 − 1 = 2.'],
      ['L\'acetilazione delle lisine istoniche favorisce la trascrizione perché:', ['neutralizza la carica positiva delle lisine', 'aggiunge cariche negative ai fosfati del DNA', 'taglia il DNA linker', 'metila le isole CpG', 'recluta l\'istone H1'], 'Meno carica positiva significa legame più debole con il DNA e cromatina più aperta.'],
      ['Quale modificazione è tipica dei promotori attivi?', ['H3K4me3', 'H3K9me3', 'H3K27me3', 'Metilazione delle isole CpG', 'Deacetilazione di H3'], 'Per gli istoni conta la posizione: K4 attiva, K9 e K27 reprimono.'],
      ['Qual è il compito di DNMT1?', ['Copiare il profilo di metilazione sul filamento nuovo', 'Rimuovere i gruppi acetile dagli istoni', 'Far scorrere i nucleosomi con ATP', 'Allungare i telomeri con uno stampo di RNA proprio della cellula', 'Riconoscere le lisine acetilate'], 'Dopo la replicazione il DNA è emimetilato; la metiltransferasi di mantenimento completa il filamento nuovo.'],
      ['Gli elementi Alu si spostano:', ['usando gli enzimi prodotti dai LINE', 'con una propria trasposasi', 'con un meccanismo taglia e incolla', 'senza intermedio a RNA', 'solo nei procarioti'], 'Alu è un SINE: retrotrasposone non autonomo, lungo circa 300 bp.'],
      ['Quali sequenze si usano per l\'identificazione genetica in medicina legale?', ['Microsatelliti', 'Geni delle globine', 'Elementi LINE', 'Origini di replicazione', 'Esoni'], 'Il numero di ripetizioni varia molto da persona a persona.'],
      ['Quale complesso tiene uniti i cromatidi fratelli?', ['Coesina', 'Condensina', 'Shelterina', 'SWI/SNF', 'Cinetocore'], 'Coesine e condensine sono entrambe SMC, ma le condensine compattano il cromosoma.'],
      ['Le copie di un gene nate per duplicazione e diventate non funzionanti si chiamano:', ['pseudogeni', 'introni', 'plasmidi', 'telomeri', 'operoni'], 'Nascono per duplicazione e accumulano mutazioni che le spengono.'],
      ['Quale affermazione sull\'epigenetica è corretta?', ['Cambia l\'espressione senza cambiare la sequenza del DNA', 'Cambia una sola base del DNA, come una mutazione puntiforme', 'Non si trasmette mai alle cellule figlie', 'È presente solo nelle cellule tumorali', 'È sempre irreversibile'], 'I marchi si ereditano attraverso le divisioni ma possono essere cancellati.'],
    ]),
    completa: completa([
      ['Il segmento di DNA avvolto attorno all\'ottamero istonico è lungo circa ____ paia di basi.', ['147', '146']],
      ['La struttura proteica che aggancia il centromero alle fibre del fuso è il ____.', ['cinetocore', 'cinetocoro']],
      ['La sequenza ripetuta dei telomeri umani, sul filamento ricco di G, è ____.', ['TTAGGG', '5\'-TTAGGG-3\'']],
      ['Il cromosoma X inattivato, visibile come macchia scura, è il corpo di ____.', 'Barr'],
      ['Nel DNA umano il gruppo metile viene aggiunto soprattutto alla base ____.', ['citosina', 'C'], 'Nei dinucleotidi CpG, formando 5-metilcitosina.'],
      ['L\'eterocromatina sempre condensata in tutte le cellule è detta ____.', 'costitutiva'],
      ['Gli enzimi che rimuovono i gruppi acetile dagli istoni si indicano con la sigla ____.', ['HDAC', 'HDACs', 'deacetilasi', 'istone deacetilasi']],
      ['Gli elementi mobili che usano un intermedio a RNA si chiamano ____.', ['retrotrasposoni', 'retrotrasposone', 'retroelementi']],
      ['Il complesso proteico che protegge i telomeri si chiama ____.', ['shelterina', 'shelterin']],
    ]),
    aperte: aperte([
      ['Come fa un neurone a essere diverso da un epatocita se il DNA è lo stesso?', ['Stessa sequenza, espressione diversa', 'Metilazione del DNA', 'Modificazioni istoniche', 'Rimodellamento', 'Ereditabilità nelle divisioni'], 'Cambia quali geni sono accessibili. Metilazione delle CpG, modificazioni degli istoni e rimodellamento dei nucleosomi tengono aperti alcuni geni e chiusi altri. Questi marchi si trasmettono alle cellule figlie (per esempio grazie a DNMT1), quindi l\'identità cellulare si conserva senza cambiare la sequenza.'],
      ['Perché una donna portatrice di una malattia recessiva legata all\'X può avere sintomi lievi?', ['Inattivazione casuale', 'Mosaico', 'Proporzione sbilanciata', 'Eredità clonale'], 'In ogni cellula uno dei due X viene spento a caso e resta spento nelle cellule figlie, quindi la donna è un mosaico. Se per caso in un tessuto è inattivo soprattutto l\'X sano, prevalgono le cellule che esprimono l\'allele mutato e compaiono sintomi attenuati.'],
    ]),
    carte: carte([
      ['Nucleosoma', 'Ottamero istonico (2 copie di H2A, H2B, H3, H4) + 147 bp di DNA'],
      ['Istone H1', 'Si lega al DNA linker e favorisce la fibra da 30 nm; non è nell\'ottamero'],
      ['CENP-A', 'Variante di H3 che marca il centromero'],
      ['Shelterina', 'Complesso proteico che protegge i telomeri'],
      ['Condensine e coesine', 'Famiglia SMC: le prime compattano, le seconde tengono uniti i cromatidi fratelli'],
      ['Corpi di Barr', 'Numero di X − 1'],
      ['Isole CpG', 'Zone ricche di CG nei promotori; se metilate il gene è spento'],
      ['DNMT1 e DNMT3', 'Mantenimento · metilazione ex novo'],
      ['HAT e HDAC', 'Aggiungono e tolgono gruppi acetile: aprono e chiudono la cromatina'],
      ['Bromodominio e cromodominio', 'Leggono lisine acetilate · lisine metilate'],
      ['SWI/SNF', 'Complesso di rimodellamento: sposta i nucleosomi con ATP'],
      ['Genoma codificante', 'Circa 1,5%, circa 20 000 geni'],
      ['Microsatelliti', 'Ripetizioni in tandem di 1-6 bp'],
      ['LINE e SINE', 'L1, circa 6000 bp, autonomo · Alu, circa 300 bp, non autonomo'],
      ['TAD', 'Domini del genoma entro cui le sequenze interagiscono di più tra loro'],
      ['Paradosso del valore C', 'La grandezza del genoma non riflette la complessità dell\'organismo'],
    ]),
  };
})();
