// UNITÀ 6: cellula e ambiente, segnalazione e trasduzione del segnale
(function () {
  const { quiz, completa, carte, aperte } = BIO.fabbrica('se');
  BIO.contenuti.segnali = {
    teoria: [
      { id: 'matrice', titolo: 'Matrice extracellulare e integrine', html: `
<ul><li><b>Collagene</b>: tripla elica (glicina, prolina, idrossiprolina), resiste alla <b>trazione</b>. Senza vitamina C: <b>scorbuto</b>.</li><li><b>Elastina</b>: elasticità.</li><li><b>Proteoglicani</b> e GAG: carichi negativamente, trattengono acqua, resistono alla <b>compressione</b>. L'acido ialuronico è un GAG senza proteina.</li><li><b>Fibronectina</b>: sequenza <b>RGD</b>, riconosciuta dalle integrine.</li><li><b>Lamina basale</b>: collagene IV, laminina, nidogeno, perlecano.</li></ul>
<p><b>MMP</b> (metalloproteasi, zinco) degradano la matrice, i <b>TIMP</b> le frenano. Le metastasi sfruttano le MMP.</p>
<p><b>Integrine</b>: eterodimeri αβ. Adesioni focali: integrine → talina e vinculina → <b>actina</b>. Segnalano nei <b>due sensi</b>: da fuori a dentro (FAK, Src) e da dentro a fuori (piastrine, leucociti). Perdita di adesione → apoptosi (<b>anoikis</b>).</p>
<p><b>Meccanotrasduzione</b>: forza e rigidità diventano segnali (talina, YAP/TAZ, LINC).</p>` },
      { id: 'giunzioni', titolo: 'Adesione tra cellule e giunzioni', html: `
<p><b>Caderine</b>: <b>Ca²⁺</b>, legame omofilico. Perdita di E-caderina → invasività. <b>CAM</b> immunoglobuliniche: senza Ca²⁺. <b>Selectine</b>: legano zuccheri, rotolamento dei leucociti.</p>
<table class="tab"><tr><th>Giunzione</th><th>Proteine</th><th>Citoscheletro</th><th>Funzione</th></tr>
<tr><td>Occludente</td><td>Claudine, occludine</td><td>Actina</td><td>Sigilla; separa apicale e basolaterale</td></tr>
<tr><td>Aderente</td><td>Caderine, catenine</td><td><b>Actina</b></td><td>Cintura di adesione</td></tr>
<tr><td>Desmosoma</td><td>Desmogleine, desmocolline (caderine)</td><td><b>Intermedi</b></td><td>Punti molto resistenti</td></tr>
<tr><td>Emidesmosoma</td><td><b>Integrine</b></td><td><b>Intermedi</b></td><td>Ancora alla lamina basale</td></tr>
<tr><td>Comunicante</td><td>6 <b>connessine</b> = connessone</td><td>—</td><td>Ioni e molecole fino a circa 1000 Da</td></tr></table>
<p><b>Pemfigo volgare</b>: anticorpi contro le desmogleine.</p>` },
      { id: 'tipi', titolo: 'Tipi di segnale e recettori', html: `
<p><b>Iuxtacrina</b> (contatto, Notch-Delta), <b>autocrina</b>, <b>paracrina</b>, <b>endocrina</b> (sangue), <b>sinaptica</b>. La risposta dipende dalla <b>cellula</b>, non dal segnale: l'acetilcolina rallenta il cuore e contrae il muscolo scheletrico.</p>
<p>Segnali <b>idrofili</b> → recettori di membrana. Segnali <b>idrofobici</b> (steroidi, ormoni tiroidei, vitamina D, acido retinoico) → recettori <b>intracellulari</b>, che sono fattori di trascrizione: risposta più lenta e duratura.</p>
<p><b>NO</b>: gas, da arginina (NO sintasi) → <b>guanilato ciclasi solubile</b> → <b>cGMP</b> → vasodilatazione. Sildenafil: blocca la fosfodiesterasi del cGMP.</p>
<p><b>Eicosanoidi</b>, dall'acido arachidonico: l'aspirina blocca la <b>ciclossigenasi</b>.</p>
<p><b>Canali ligando-dipendenti</b>: nicotinico (entra Na⁺, eccita), GABA-A (entra Cl⁻, inibisce).</p>` },
      { id: 'gpcr', titolo: 'Recettori accoppiati a proteine G', html: `
<p>Sette tratti transmembrana. Ligando → il recettore fa da <b>GEF</b> → α scambia GDP con GTP → α e βγ si separano e agiscono → α <b>idrolizza</b> il GTP e tutto si spegne (RGS = GAP).</p>
<table class="tab"><tr><th>Proteina G</th><th>Effetto</th><th>Esempio</th></tr>
<tr><td><b>Gₛ</b></td><td>Adenilato ciclasi su → <b>cAMP su</b></td><td>Adrenalina su β, glucagone</td></tr><tr><td><b>Gᵢ</b></td><td>cAMP giù</td><td>Acetilcolina sui muscarinici del cuore</td></tr><tr><td><b>Gq</b></td><td>Fosfolipasi C-β → <b>IP₃, DAG, Ca²⁺</b></td><td>Adrenalina su α1</td></tr></table>
<p><b>Colera</b>: Gₛ sempre attiva → cAMP alto → CFTR aperto → diarrea. <b>Pertosse</b>: blocca l'attivazione di Gᵢ.</p>
<p>Interruttori: <b>GEF accende, GAP spegne</b>. Vale anche per Ras, Rho, Rab, Ran, ARF.</p>` },
      { id: 'messaggeri', titolo: 'Secondi messaggeri e spegnimento', html: `
<ul><li><b>cAMP</b> → <b>PKA</b> (libera le subunità catalitiche) → glicogenolisi, CREB. Degradato dalle fosfodiesterasi (la caffeina le inibisce).</li><li><b>IP₃</b> → apre i canali del Ca²⁺ del <b>RE</b>. <b>DAG</b> + Ca²⁺ → <b>PKC</b>.</li><li><b>Ca²⁺</b> citosolico, a riposo circa 100 nM → <b>calmodulina</b>.</li></ul>
<p><b>Desensibilizzazione</b>: <b>GRK</b> fosforila il recettore attivo → <b>arrestina</b> → endocitosi.</p>
<p><b>Visione</b>: al <b>buio</b> cGMP alto, canali aperti, bastoncello <b>depolarizzato</b>. Luce → retinale da 11-cis a tutto-trans → rodopsina → <b>trasducina</b> → fosfodiesterasi → cGMP giù → <b>iperpolarizzazione</b>.</p>` },
      { id: 'rtk', titolo: 'Tirosin-chinasi, Ras, PI3K e insulina', html: `
<p><b>RTK</b>: ligando → dimerizzazione → <b>autofosforilazione</b> su tirosine → si agganciano proteine con domini <b>SH2</b> o PTB.</p>
<p><b>Ras-MAPK</b>: RTK → Grb2 → <b>Sos</b> (GEF) → <b>Ras-GTP</b> → <b>Raf → MEK → ERK</b> → nucleo, ciclina D: proliferazione.</p>
<p><b>PI3K-Akt</b>: PI3K trasforma PI(4,5)P₂ in <b>PI(3,4,5)P₃</b> → domini PH di PDK1 e <b>Akt</b> → sopravvivenza, mTOR. Lo spegne <b>PTEN</b>.</p>
<p><b>Insulina</b>: il recettore è <b>già un dimero</b>; usa <b>IRS</b>; Akt manda <b>GLUT4</b> in membrana.</p>
<p><b>Oncogeni</b>: Ras mutato (circa 30% dei tumori nelle stime classiche) non idrolizza il GTP; HER2 (trastuzumab); B-Raf (melanoma); BCR-ABL (imatinib).</p>` },
      { id: 'trappole', titolo: 'Trappole tipiche', html: `<ul>
<li>Giunzioni aderenti → actina; desmosomi → filamenti intermedi. Nomi simili, partner diversi.</li><li>L'IP₃ agisce sul RE, il DAG resta in membrana.</li><li>La luce <b>iper</b>polarizza il bastoncello.</li><li>La pertosse blocca l'inibitore (Gᵢ): anche lì il cAMP può salire.</li><li>Ras mutato è attivo perché <b>non si spegne</b>, non perché riceve più segnale.</li></ul>` },
    ],
    mappa: `flowchart TD
  A["Ambiente"]:::base --> MA["Matrice e integrine"]
  A --> GI["Giunzioni"]
  A --> S["Segnali chimici"]:::base
  S --> I["Recettori intracellulari<br/>steroidi"]
  S --> CA["Canali ionici"]
  S --> G["GPCR"]:::chiave
  S --> R["RTK"]:::chiave
  G --> C1["Gs, Gi: cAMP, PKA"]
  G --> C2["Gq: IP3, DAG, calcio"]
  R --> RA["Ras, Raf, MEK, ERK<br/>proliferazione"]
  R --> P["PI3K, Akt<br/>sopravvivenza, GLUT4"]
  PT["PTEN"] -->|spegne| P
  MA --> RA
  click MA "#/arg/segnali/teoria/matrice"
  click GI "#/arg/segnali/teoria/giunzioni"
  click S "#/arg/segnali/teoria/tipi"
  click G "#/arg/segnali/teoria/gpcr"
  click C2 "#/arg/segnali/teoria/messaggeri"
  click R "#/arg/segnali/teoria/rtk"` + BIO.STILE,
    svolti: [
      { id: 'se-s01', titolo: 'Dove inserire il blocco?', tipo: 'Ragionamento', testo: 'Un tumore ha Ras bloccato in forma GTP. Servirebbe un anticorpo che blocca il recettore dell\'EGF? E un inibitore di MEK?',
        passi: [{ t: 'Ordina la via', h: 'EGFR → Grb2/Sos → <b>Ras</b> → Raf → MEK → ERK.' }, { t: 'A monte', h: 'Il recettore sta prima di Ras: spegnerlo non cambia nulla, Ras è acceso da solo.' }, { t: 'A valle', h: 'MEK sta dopo: inibirlo interrompe il segnale di questa via.' }], risultato: 'L\'anticorpo no, l\'inibitore di MEK può funzionare' },
      { id: 'se-s02', titolo: 'GTP che non si idrolizza', tipo: 'Ragionamento', testo: 'In una cellula metti un analogo del GTP non idrolizzabile. Cosa succede a Gₛ e al cAMP, dopo un breve stimolo?',
        passi: [{ t: 'Accensione', h: 'Il recettore fa scambiare GDP con l\'analogo: α si attiva normalmente.' }, { t: 'Spegnimento', h: 'α non può idrolizzarlo e resta attiva anche a ligando finito.' }], risultato: 'cAMP alto a lungo, come nel colera' },
    ],
    quiz: quiz([
      ['Quale giunzione si collega ai filamenti intermedi e aderisce alla lamina basale?', ['Emidesmosoma', 'Desmosoma', 'Giunzione aderente', 'Giunzione occludente', 'Giunzione comunicante'], 'Usa integrine. Il desmosoma collega invece due cellule, con caderine.'],
      ['Lo scorbuto è dovuto a:', ['mancata idrossilazione della prolina nel collagene', 'assenza di elastina', 'eccesso di metalloproteasi', 'anticorpi contro le desmogleine dei cheratinociti', 'difetto delle integrine'], 'La vitamina C è il cofattore delle idrossilasi; senza idrossiprolina la tripla elica è instabile.'],
      ['Le caderine:', ['richiedono Ca²⁺ e legano caderine uguali', 'legano zuccheri e non richiedono Ca²⁺', 'sono recettori per la fibronectina', 'formano i connessoni', 'sono GAG della matrice'], 'Le selectine legano zuccheri; le integrine la fibronectina; le connessine formano i connessoni.'],
      ['Una citochina che agisce sulla stessa cellula che l\'ha prodotta è un segnale:', ['autocrino', 'paracrino', 'endocrino', 'iuxtacrino', 'sinaptico'], 'Esempio: IL-2 nei linfociti T.'],
      ['Quale segnale si lega a un recettore intracellulare?', ['Cortisolo', 'Insulina', 'Adrenalina', 'EGF', 'Glucagone'], 'È uno steroide lipofilo; gli altri sono idrofili e restano fuori.'],
      ['Il monossido di azoto causa vasodilatazione attivando:', ['la guanilato ciclasi solubile', 'l\'adenilato ciclasi', 'la fosfolipasi C', 'una tirosin-chinasi di membrana', 'la ciclossigenasi'], 'Il cGMP prodotto fa rilassare il muscolo liscio.'],
      ['Un GPCR attivato agisce sulla proteina G come:', ['GEF', 'GAP', 'chinasi', 'fosfatasi', 'proteasi'], 'Favorisce l\'uscita del GDP e l\'ingresso del GTP.'],
      ['L\'attivazione di Gq porta a:', ['aumento di IP₃ e DAG', 'aumento di cAMP', 'diminuzione di cAMP', 'aumento di cGMP', 'autofosforilazione su tirosina'], 'Attraverso la fosfolipasi C-β.'],
      ['La tossina del colera causa diarrea perché:', ['mantiene Gₛ attiva e il cAMP alto', 'blocca Gᵢ in forma inattiva', 'taglia le SNARE', 'distrugge le giunzioni occludenti', 'inibisce la pompa Na⁺/K⁺'], 'Il cAMP, tramite PKA, apre CFTR: escono Cl⁻ e acqua.'],
      ['Qual è il ruolo dell\'arrestina?', ['Impedire al recettore fosforilato di attivare la proteina G', 'Fosforilare il recettore attivo', 'Idrolizzare il cAMP', 'Attivare la PKC', 'Legare il Ca²⁺ citosolico e attivare le chinasi che ne dipendono'], 'Chi fosforila è la GRK; poi si lega l\'arrestina.'],
      ['Qual è l\'ordine corretto?', ['Ras → Raf → MEK → ERK', 'Raf → Ras → ERK → MEK', 'Ras → MEK → Raf → ERK', 'ERK → MEK → Raf → Ras', 'MEK → Ras → Raf → ERK'], 'Ras è una GTPasi; le altre tre sono chinasi in cascata.'],
      ['La perdita di PTEN favorisce i tumori perché:', ['PIP₃ si accumula e Akt resta attiva', 'Ras non può legare GTP', 'il cAMP aumenta', 'Rb viene degradata', 'il recettore non dimerizza e resta spento'], 'PTEN toglie il fosfato in posizione 3: è il freno della via PI3K.'],
      ['Quale effetto dell\'insulina dipende dalla traslocazione di GLUT4?', ['Ingresso di glucosio in muscolo e tessuto adiposo', 'Ingresso di glucosio nei neuroni', 'Assorbimento intestinale di glucosio', 'Rilascio di glucosio dal fegato durante il digiuno', 'Riassorbimento renale di glucosio'], 'Le vescicole con GLUT4 si fondono con la membrana grazie ad Akt.'],
      ['Quando la luce colpisce un bastoncello:', ['il cGMP cala e la cellula si iperpolarizza', 'il cGMP aumenta e la cellula si depolarizza', 'il cAMP aumenta', 'si aprono i canali cationici', 'aumenta il rilascio di neurotrasmettitore'], 'Al buio avviene il contrario: la cellula è depolarizzata e rilascia neurotrasmettitore.'],
    ]),
    completa: completa([
      ['La proteina più abbondante della matrice extracellulare è il ____.', 'collagene'],
      ['I recettori αβ che legano la cellula alla fibronectina sono le ____.', ['integrine', 'integrina']],
      ['Sei connessine formano un ____.', ['connessone', 'emicanale']],
      ['Le proteine principali delle giunzioni occludenti sono occludine e ____.', ['claudine', 'claudina']],
      ['L\'enzima che produce cAMP dall\'ATP è l\'____ ciclasi.', ['adenilato', 'adenilil', 'adenil']],
      ['La chinasi attivata dal cAMP ha sigla ____.', ['PKA', 'protein chinasi A', 'proteina chinasi A']],
      ['Nel citosol il Ca²⁺ si lega alla proteina ____, che attiva molti enzimi.', 'calmodulina'],
      ['Nelle proteine G, il segnale si spegne quando la subunità α idrolizza il ____.', 'GTP'],
      ['I recettori tirosin-chinasici, dopo la dimerizzazione, vanno incontro a ____.', ['autofosforilazione', 'transfosforilazione', 'trans-autofosforilazione', 'fosforilazione']],
      ['La morte per apoptosi dovuta alla perdita di adesione si chiama ____.', ['anoikis']],
    ]),
    aperte: aperte([
      ['Come può una sola molecola di adrenalina liberare migliaia di molecole di glucosio?', ['Recettore β e molte Gₛ', 'Adenilato ciclasi', 'PKA', 'Cascata di fosforilazioni', 'Amplificazione'], 'Un recettore attivato accende più proteine Gₛ; ogni adenilato ciclasi produce molte molecole di cAMP; la PKA fosforila molti enzimi, che a loro volta ne attivano altri fino alla glicogeno fosforilasi. Ogni passaggio catalitico moltiplica il segnale.'],
      ['In quanti modi si spegne il segnale di un GPCR?', ['Distacco del ligando', 'Idrolisi del GTP e RGS', 'Fosfodiesterasi', 'GRK e arrestina', 'Endocitosi e fosfatasi'], 'Il ligando si stacca; la subunità α idrolizza il GTP, aiutata dalle RGS; le fosfodiesterasi degradano il cAMP; le fosfatasi tolgono i fosfati messi dalla PKA. Se lo stimolo dura, GRK e arrestina bloccano il recettore, che viene internalizzato.'],
    ]),
    carte: carte([
      ['RGD', 'Arg-Gly-Asp: sequenza della fibronectina riconosciuta dalle integrine'],
      ['MMP e TIMP', 'Metalloproteasi della matrice · loro inibitori'],
      ['Lamina basale', 'Collagene IV, laminina, nidogeno, perlecano'],
      ['Selectine', 'Legano zuccheri; rotolamento dei leucociti'],
      ['Desmosoma', 'Desmogleine e desmocolline, filamenti intermedi'],
      ['Pemfigo volgare', 'Anticorpi contro le desmogleine'],
      ['Notch-Delta', 'Esempio di segnalazione da contatto'],
      ['GEF e GAP', 'Accende (GDP → GTP) · spegne (idrolisi del GTP)'],
      ['Gₛ, Gᵢ, Gq', 'cAMP su · cAMP giù · IP₃, DAG e Ca²⁺'],
      ['Colera e pertosse', 'Gₛ bloccata attiva · Gᵢ non si attiva'],
      ['IP₃ e DAG', 'Libera Ca²⁺ dal RE · resta in membrana e attiva PKC'],
      ['Grb2 e Sos', 'Adattatore · GEF di Ras'],
      ['Domini SH2 e PH', 'Legano fosfotirosine · fosfoinositidi'],
      ['IRS', 'Substrati del recettore dell\'insulina: piattaforma per PI3K'],
      ['PTEN', 'Fosfatasi che toglie il fosfato in 3 al PIP₃; oncosoppressore'],
      ['Imatinib e trastuzumab', 'Inibisce BCR-ABL · anticorpo contro HER2'],
      ['Aspirina', 'Inibisce la ciclossigenasi e quindi le prostaglandine'],
    ]),
  };
})();
