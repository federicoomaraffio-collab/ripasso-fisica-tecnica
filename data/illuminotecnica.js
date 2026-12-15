// ARGOMENTO: Illuminotecnica
// Fonti: dispensa Maroni-Lobosco, lezione del 1/12/2025 (pp. 146-158 e 164-165); Esercitazione 9 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;
  const rad = g => g * Math.PI / 180;
  const K683 = 683;
  // Legge di Lambert: sorgente ad altezza h, punto spostato di x sul piano
  const lambert = (I, h, x) => { const d2 = h * h + x * x; return I * (h / Math.sqrt(d2)) / d2; };
  const indiceLocale = (a, b, h) => a * b / (h * (a + b));

  FT.contenuti.illuminotecnica = {
    teoria: [
      {
        id: 'luce', titolo: 'Luce, occhio e percezione',
        html: r`
<p>La <b>luce</b> è la radiazione elettromagnetica che l'occhio percepisce: lunghezze d'onda tra <b>380 e 780 nm</b>, circa metà dell'energia solare che arriva a terra. A ogni lunghezza d'onda associamo un colore. L'infrarosso è radiazione ma non è luce.</p>
<h4>L'occhio</h4>
<ul>
<li><b>Coni</b>: lavorano con tanta luce (giorno), visione <b>fotopica</b> a colori (tre tipi di fotopigmento). Concentrati nella <b>fovea</b>, la zona centrale di massima definizione. Attivi per luminanze sopra circa 3,4 cd/m².</li>
<li><b>Bastoncelli</b>: lavorano con poca luce (crepuscolo, notte), visione <b>scotopica</b> senza colori, bassa definizione; prevalgono in periferia, colgono forme e movimento.</li>
</ul>
<p>La sensibilità dell'occhio non è uguale per tutte le lunghezze d'onda: è massima a <b>555 nm</b> (verde) di giorno. La curva \(V(\lambda)\), tra 0 e 1, descrive questa sensibilità.</p>
<h4>Sensazione e percezione</h4>
<p>La <b>sensazione</b> è il legame diretto tra sensi e stimolo fisico; la <b>percezione</b> è l'elaborazione del cervello, che riconosce forme, distanze e coinvolge tutti i sensi. Lo stimolo è oggettivo, l'interpretazione è soggettiva: luce e colore hanno un forte effetto emotivo.</p>
<h4>Effetti biologici</h4>
<p>Una decina di anni fa sono stati scoperti nuovi fotorecettori, le <b>ipRGC</b>: la luce ha anche effetti <b>non visivi</b> (NIF) su fisiologia, umore, comportamento, metabolismo. La luce, soprattutto <b>blu</b> (460-480 nm, schermi), inibisce la <b>melatonina</b>, l'ormone del sonno: per questo gli schermi la sera ritardano l'addormentamento. L'alternanza luce/buio è indispensabile. La <b>luce circadiana</b> varia intensità e colore nella giornata: più fredda e intensa nelle ore centrali, più calda e soffusa la sera. Si usano anche filtri per la luce blu.</p>
<p>Altri effetti della luce: orientamento nello spazio e nel tempo, sicurezza, centri di attenzione e punti di riposo visivo, stimoli interessanti, percezione corretta di forma, colore e texture degli oggetti, definizione del territorio.</p>`,
      },
      {
        id: 'grandezze', titolo: 'Grandezze fotometriche',
        html: r`
<p>Le grandezze <b>radiometriche</b> misurano tutta la radiazione in W (emettenza radiante, emettenza spettrale, radianza in W/m²sr). Quelle <b>fotometriche</b> pesano la radiazione con la sensibilità dell'occhio \(V(\lambda)\): misurano ciò che vediamo.</p>
<table class="tab"><tr><th>Grandezza</th><th>Definizione</th><th>Unità</th></tr>
<tr><td><b>Flusso luminoso</b> \(\Phi\)</td><td>potenza radiante pesata con \(V(\lambda)\): \(\Phi = K\int V(\lambda)\,\Phi_{e,\lambda}\,d\lambda\)</td><td>lumen [lm]</td></tr>
<tr><td><b>Efficienza luminosa</b> \(\eta\)</td><td>\(\Phi/W\): luce ottenuta per watt elettrico</td><td>lm/W</td></tr>
<tr><td><b>Intensità luminosa</b> \(I\)</td><td>\(I = d\Phi/d\omega\): flusso per unità di angolo solido in una direzione</td><td>candela [cd] = lm/sr</td></tr>
<tr><td><b>Illuminamento</b> \(E\)</td><td>\(E = \Phi/A\): flusso che arriva su una superficie</td><td>lux [lx] = lm/m²</td></tr></table>
<p>\(K = 683\) lm/W è il fattore di visibilità assoluto: il massimo possibile, solo per luce monocromatica a 555 nm. Per luce monocromatica: \(\Phi = 683\cdot V(\lambda)\cdot\Phi_e\). Es.: 1 W a 490 nm con \(V = 0{,}2\) dà 137 lm.</p>
<h4>Efficienza delle sorgenti</h4>
<p>Ogni lampada emette anche infrarossi e ultravioletti. L'incandescenza trasforma in luce circa il 2% dell'energia (10-17 lm/W), il resto è calore; il <b>LED</b> concentra l'emissione nel visibile (100-170 lm/W). A parità di lumen il LED consuma molto meno.</p>
<h4>Angolo solido</h4>
<p>Una sfera intera vale \(4\pi\) sr, una semisfera \(2\pi\) sr. Una sorgente con intensità uniforme \(I\) su una semisfera emette \(\Phi = 2\pi I\).</p>
<h4>Illuminamento</h4>
<p>È la grandezza di progetto: rappresenta l'effetto utile sulla superficie, non dipende dall'osservatore, si misura facilmente con il <b>luxmetro</b> (una cella fotovoltaica con un filtro che riproduce la curva \(V(\lambda)\)). Può essere puntuale o medio. 1 lux = 1 lm distribuito su 1 m²: è il flusso che arriva, non quello emesso dalla sorgente.</p>
<p class="nota"><b>Illuminazione</b> è il processo; <b>illuminamento</b> è il risultato che si misura in lux.</p>`,
      },
      {
        id: 'lambert', titolo: 'Legge dell\'inverso del quadrato',
        html: r`
<p>L'illuminamento in un punto dipende dall'intensità della sorgente in quella direzione, dalla distanza e dall'angolo di incidenza (legge di Lambert):</p>
\[E = \frac{I\,\cos\theta}{d^2}\]
<p>\(d\) distanza sorgente-punto, \(\theta\) angolo tra il raggio e la normale alla superficie. Con la sorgente ad altezza \(h\) e il punto spostato di \(x\): \(d^2 = h^2 + x^2\), \(\cos\theta = h/d\).</p>
<ul>
<li>L'illuminamento cala con il <b>quadrato</b> della distanza: alzando di poco una lampada si perde molto (con la lampada da 1 a 1,4 m l'illuminamento si dimezza).</li>
<li>Per questo una lampada da tavolo, anche poco potente, illumina bene la scrivania; la stessa lampada a soffitto servirebbe a poco.</li>
<li>Per questo oggi i lampioni stradali sono più bassi e più fitti di un tempo.</li>
</ul>
<h4>Curve fotometriche (diagramma polare)</h4>
<p>Il produttore fornisce l'intensità dell'apparecchio in ogni direzione, di solito in <b>cd/klm</b> (candele per 1000 lumen della lampada). Per avere l'intensità vera: \(I = I_{klm}\cdot\Phi_{lampada}/1000\). Il diagramma mostra anche l'apertura del fascio. Se ci sono più apparecchi, gli illuminamenti in un punto si <b>sommano</b>.</p>`,
      },
      {
        id: 'colore', titolo: 'Temperatura di colore e resa cromatica',
        html: r`
<p>La <b>temperatura di colore</b> (CCT) è la temperatura a cui un corpo nero emette luce dello stesso colore della sorgente; si misura in kelvin. Vale in senso stretto per le sorgenti a filamento; per le altre si parla di temperatura di colore <b>correlata</b>.</p>
<table class="tab"><tr><th>Tonalità</th><th>CCT</th></tr>
<tr><td>Bianco caldo</td><td>&lt; 3300 K</td></tr>
<tr><td>Bianco neutro</td><td>3300-5300 K</td></tr>
<tr><td>Bianco freddo</td><td>&gt; 5300 K</td></tr></table>
<p>Più è bassa, più la luce è calda (rosso-arancio); sopra circa 4000 K si percepisce fredda. Le lampade calde per interni stanno intorno a 3000 K.</p>
<h4>Curva di Kruithof</h4>
<p>La gradevolezza dipende dalla <b>combinazione</b> di temperatura di colore e illuminamento: con <b>poca luce</b> serve luce <b>calda</b> (circa 3000 K o meno); oltre 500 lux va bene circa 4000 K; temperature alte sono gradevoli solo con illuminamenti alti, come all'aperto. Per questo il cielo sereno a 7000 K non disturba, mentre una lampada a 4500 K con pochi lux sì. Negli interni (100-1000 lux) conviene restare tra 3000 e 4000 K. Errore frequente: lampioni scelti solo per l'efficienza, freddi e sgradevoli di sera.</p>
<p class="nota">Regola da ricordare: <b>più abbasso l'illuminamento, più devo abbassare la temperatura di colore</b>.</p>
<h4>Indice di resa cromatica</h4>
<p>Il <b>CRI</b> (Ra) da 0 a 100 dice quanto fedelmente la sorgente restituisce i colori rispetto a una sorgente di riferimento. Ra ≥ 80 è una buona soglia; sotto, i colori non sono resi correttamente.</p>`,
      },
      {
        id: 'sorgenti', titolo: 'Lampade e apparecchi',
        html: r`
<p>L'illuminazione artificiale consuma circa il <b>14%</b> dell'elettricità dell'UE (80% terziario e commercio, 20% abitazioni) e produce circa 600 milioni di t di CO₂ l'anno nel mondo: scegliere bene conta.</p>
<h4>Parametri di una lampada</h4>
<ul><li><b>Flusso nominale</b> [lm], da 100 a 300 000 lm.</li>
<li><b>Efficienza luminosa</b> [lm/W]: il produttore deve dire se include gli ausiliari (alimentatori).</li>
<li><b>Vita media</b> [h]: ore dopo le quali il 50% di un lotto smette di funzionare (dato statistico).</li>
<li><b>CRI</b> e <b>temperatura di colore</b>.</li></ul>
<h4>Sorgenti</h4>
<table class="tab"><tr><th>Sorgente</th><th>Pro</th><th>Contro</th></tr>
<tr><td>Incandescenza</td><td>economica, piccola, ottima resa dei colori, dimmerabile</td><td>efficienza bassissima, molto calore, dura poco</td></tr>
<tr><td>Alogena</td><td>luce più bianca, più efficiente e durevole dell'incandescenza</td><td>scalda moltissimo (rischio incendio)</td></tr>
<tr><td>Fluorescente</td><td>efficiente, dura a lungo, poco calore, luce diffusa e poco abbagliante</td><td>contiene mercurio, luce spesso fredda, perde efficienza col tempo, costo iniziale</td></tr>
<tr><td>Vapori di mercurio alta pressione</td><td>efficiente, lunga durata</td><td>pessima resa dei colori (industria, strade)</td></tr>
<tr><td>Sodio bassa pressione</td><td>efficienza più alta in assoluto (fino a 200 lm/W)</td><td>luce gialla monocromatica, accensione lenta</td></tr>
<tr><td><b>LED</b></td><td>altissima efficienza, lunghissima durata, piccoli, affidabili</td><td>molto direzionali: servono diffusori</td></tr></table>
<h4>Apparecchi</h4>
<p>L'apparecchio contiene, protegge e alimenta le lampade e ne modifica il flusso. <b>Rendimento ottico</b>: \(\eta = \Phi_{app}/\Phi_{lamp}\); con un interno bianco riflettente può superare il 90%, con un interno nero opaco crolla. Ottiche: <b>parabolica</b> (fascio quasi parallelo, in realtà conico), <b>ellittica/iperbolica</b> (raggi che convergono in un secondo fuoco, molto controllo), <b>sferica</b> (fuochi coincidenti, raddoppia l'intensità).</p>`,
      },
      {
        id: 'progetto', titolo: 'Progetto: metodo del flusso totale',
        html: r`
<p>Obiettivo: scegliere tipo, numero, potenza e posizione degli apparecchi per avere l'illuminamento richiesto. La norma <b>UNI EN 12464-1</b> dà i valori per i luoghi di lavoro (es. depositi 20-50 lux, ingressi e servizi 100 lux; in aula 300 lux sui banchi). Con il luxmetro si verifica se l'impianto è a norma.</p>
<h4>Regola del pollice (prima stima)</h4>
<p>In un ambiente normale con colori chiari: <b>270 lm per m² ogni 100 lux</b>, cioè con LED circa <b>2 W/m² ogni 100 lux</b>. Va corretta con soffitti alti o condizioni sfavorevoli.</p>
<h4>Metodo del flusso totale</h4>
<p>Vale solo per superfici <b>orizzontali</b>, locali a <b>parallelepipedo</b> e apparecchi distribuiti <b>regolarmente</b>.</p>
\[\Phi_{tot} = \frac{E_m\cdot A}{U\cdot D}\]
<ul>
<li>\(E_m\) illuminamento medio voluto [lx], \(A\) area del piano di lavoro [m²].</li>
<li>\(U\) <b>fattore di utilizzazione</b> (0-1): frazione del flusso delle lampade che arriva sul piano. Si legge nelle tabelle del produttore in funzione dell'<b>indice del locale</b> \(K\) e dei fattori di riflessione di soffitto, pareti, pavimento.</li>
<li>\(D\) <b>fattore di manutenzione</b> o deprezzamento (0-1): flusso a metà del periodo di manutenzione rispetto all'impianto nuovo e pulito.</li>
</ul>
\[K = \frac{a\cdot b}{h_{inst}\,(a + b)}\]
<p>\(a, b\) lati del locale, \(h_{inst}\) altezza degli apparecchi <b>sopra il piano di lavoro</b> (es. scrivania a 80 cm: \(h = H - 0{,}8\), meno l'eventuale distanza dell'apparecchio dal soffitto).</p>
<p>Numero di lampade: \(n = \Phi_{tot}/\Phi_{lampada}\), con \(\Phi_{lampada} = \eta\cdot W\); si arrotonda per eccesso e, se serve, al numero che permette una disposizione regolare.</p>
<h4>Luce naturale e artificiale</h4>
<p>L'illuminazione artificiale deve integrare la luce naturale, che non è sempre disponibile: l'obiettivo è combinarle (daylighting) per avere comfort visivo e risparmio, evitando l'abbagliamento con una corretta disposizione delle sorgenti.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Confondere <b>flusso</b> (lm, emesso), <b>intensità</b> (cd, in una direzione) e <b>illuminamento</b> (lx, ricevuto).</li>
<li>Nella legge di Lambert la distanza va <b>al quadrato</b> e c'è il coseno dell'angolo di incidenza.</li>
<li>Le curve fotometriche sono in cd/<b>klm</b>: moltiplica per il flusso della lampada in klm.</li>
<li>Con più apparecchi gli illuminamenti si sommano; per simmetria spesso basta calcolarne uno e moltiplicare.</li>
<li>Nell'indice del locale l'altezza è quella <b>sopra il piano di lavoro</b>, non l'altezza del locale.</li>
<li>Il numero di lampade si arrotonda per eccesso.</li>
<li>La temperatura di colore non è una temperatura fisica della lampada (tranne per i filamenti) e si dà in K.</li>
<li>Semisfera = \(2\pi\) sr, sfera = \(4\pi\) sr.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  L["Luce: 380-780 nm"]:::base --> OC["Occhio<br/>coni (fotopica), bastoncelli (scotopica)"]
  OC --> V["Curva V(λ), massimo a 555 nm"]
  V --> PHI["Flusso luminoso Φ [lm]<br/>683 · V · Φe"]:::chiave
  PHI --> EFF["Efficienza luminosa [lm/W]"]
  PHI --> INT["Intensità I [cd]<br/>Φ / angolo solido"]
  PHI --> ILL["Illuminamento E [lx]<br/>Φ / A"]:::chiave
  INT --> LAM["Lambert: E = I cos θ / d²"]
  ILL --> NOR["UNI EN 12464-1, luxmetro"]
  ILL --> FT["Metodo del flusso totale<br/>Φ = E·A / (U·D)"]:::chiave
  FT --> K["Indice del locale K"]
  L --> COL["Temperatura di colore<br/>Kruithof"]
  L --> BIO["Effetti biologici<br/>melatonina, luce circadiana"]
  EFF --> SOR["Sorgenti: incandescenza … LED"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click L "#/arg/illuminotecnica/teoria/luce"
  click OC "#/arg/illuminotecnica/teoria/luce"
  click BIO "#/arg/illuminotecnica/teoria/luce"
  click V "#/arg/illuminotecnica/teoria/grandezze"
  click PHI "#/arg/illuminotecnica/teoria/grandezze"
  click EFF "#/arg/illuminotecnica/teoria/grandezze"
  click INT "#/arg/illuminotecnica/teoria/grandezze"
  click ILL "#/arg/illuminotecnica/teoria/grandezze"
  click LAM "#/arg/illuminotecnica/teoria/lambert"
  click COL "#/arg/illuminotecnica/teoria/colore"
  click SOR "#/arg/illuminotecnica/teoria/sorgenti"
  click NOR "#/arg/illuminotecnica/teoria/progetto"
  click FT "#/arg/illuminotecnica/teoria/progetto"
  click K "#/arg/illuminotecnica/teoria/progetto"`,

    formule: [
      { nome: 'Flusso luminoso', tex: r`\Phi = K\int_{380}^{780} V(\lambda)\,\Phi_{e,\lambda}\,d\lambda\qquad \Phi = 683\,V(\lambda)\,\Phi_e`, simboli: r`\(K = 683\) lm/W; la seconda per luce monocromatica`, unita: 'lm', memoria: true },
      { nome: 'Efficienza luminosa', tex: r`\eta = \frac{\Phi}{W}`, simboli: r`\(W\) potenza elettrica assorbita`, unita: 'lm/W', memoria: true },
      { nome: 'Intensità luminosa', tex: r`I = \frac{d\Phi}{d\omega}\qquad \Phi_{semisfera} = 2\pi I`, simboli: 'sfera 4π sr, semisfera 2π sr', unita: 'cd', memoria: true },
      { nome: 'Illuminamento', tex: r`E = \frac{\Phi}{A}`, simboli: '', unita: 'lx', memoria: true },
      { nome: 'Legge di Lambert', tex: r`E = \frac{I\cos\theta}{d^2}`, simboli: r`\(d^2 = h^2 + x^2\), \(\cos\theta = h/d\)`, unita: 'lx', memoria: true },
      { nome: 'Intensità da curva fotometrica', tex: r`I = I_{cd/klm}\cdot\frac{\Phi_{lampada}}{1000}`, simboli: '', unita: 'cd', memoria: true },
      { nome: 'Rendimento ottico dell\'apparecchio', tex: r`\eta = \frac{\Phi_{app}}{\Phi_{lamp}}`, simboli: '', unita: '—', memoria: false },
      { nome: 'Metodo del flusso totale', tex: r`\Phi_{tot} = \frac{E_m\,A}{U\,D}`, simboli: r`\(U\) fattore di utilizzazione, \(D\) fattore di manutenzione`, unita: 'lm', memoria: true },
      { nome: 'Indice del locale', tex: r`K = \frac{a\,b}{h_{inst}\,(a + b)}`, simboli: r`\(h_{inst}\) altezza degli apparecchi sopra il piano di lavoro`, unita: '—', memoria: true },
      { nome: 'Numero di lampade', tex: r`n = \frac{\Phi_{tot}}{\eta\,W}`, simboli: 'per eccesso', unita: '—', memoria: true },
      { nome: 'Regola del pollice', tex: r`270\ \text{lm/m}^2\ \text{ogni 100 lx}\ \approx 2\ \text{W/m}^2\ \text{(LED)}`, simboli: 'stima veloce, ambiente medio chiaro', unita: '', memoria: false },
    ],

    svolti: [
      {
        id: 'il-s01', titolo: 'Flusso luminoso di una radiazione monocromatica', fonte: 'Esercitazione 9, n.1', tipo: 'Flusso luminoso',
        testo: r`Calcola il flusso luminoso di un flusso radiante monocromatico di 100 W con fattore di visibilità \(V(\lambda) = 0{,}5\).`,
        passi: [{ t: 'Calcolo', h: r`\(\Phi = 683\cdot V\cdot\Phi_e = 683\cdot0{,}5\cdot100 = 34\,150\) lm` }],
        risultato: r`\(\Phi = 34\,150\) lm`,
        errata: r`Nello sviluppo il PDF scrive 31 150 lm; il risultato corretto (indicato anche nella soluzione in alto) è <b>34 150 lm</b>.`,
        verifica: () => [['Phi', K683 * 0.5 * 100, 34150]],
      },
      {
        id: 'il-s02', titolo: 'Flusso luminoso di un fascio con tre lunghezze d\'onda', fonte: 'Esercitazione 9, n.2', tipo: 'Flusso luminoso',
        testo: r`Fascio di 2500 W: 30% a 555 nm (\(V = 1\)), 42% a 485 nm (\(V = 0{,}2\)), il resto a 650 nm (\(V = 0{,}1\)). Calcola il flusso luminoso totale in klm.`,
        passi: [
          { t: 'Potenze', h: r`555 nm: 750 W · 485 nm: 1050 W · 650 nm: \(0{,}28\cdot2500 = 700\) W` },
          { t: 'Flussi', h: r`\(683\cdot1\cdot750 = 512\,250\) lm · \(683\cdot0{,}2\cdot1050 = 143\,430\) lm · \(683\cdot0{,}1\cdot700 = 47\,810\) lm` },
          { t: 'Totale', h: r`\(\Phi = 703\,490\) lm = 703,49 klm. Il 30% della potenza a 555 nm dà quasi i tre quarti della luce.` },
        ],
        risultato: r`\(\Phi = 703{,}49\) klm`,
        verifica: () => [['Phi', K683 * (750 + 0.2 * 1050 + 0.1 * 700) / 1000, 703.49]],
      },
      {
        id: 'il-s03', titolo: 'Efficienza luminosa di una sorgente', fonte: 'Esercitazione 9, n.3', tipo: 'Efficienza',
        testo: r`Flusso radiante emesso \(\Phi_e = 84\) W, efficienza ottica \(\eta_0 = 35\%\), potenza assorbita \(W = 112\) W, coefficiente di visibilità \(K = 325\) lm/W. Calcola il flusso luminoso e l'efficienza luminosa.`,
        passi: [
          { t: 'Flusso visibile', h: r`\(\Phi_v = \Phi_e\cdot\eta_0 = 84\cdot0{,}35 = 29{,}4\) W` },
          { t: 'Flusso luminoso', h: r`\(\Phi = 29{,}4\cdot325 = 9555\) lm` },
          { t: 'Efficienza', h: r`\(\eta = 9555/112 = 85{,}3\) lm/W` },
        ],
        risultato: r`\(\Phi = 9555\) lm · \(\eta = 85{,}3\) lm/W`,
        verifica: () => [['Phi', 84 * 0.35 * 325, 9555], ['eta', 84 * 0.35 * 325 / 112, 85.31]],
      },
      {
        id: 'il-s04', titolo: 'Flusso di una lampada semisferica', fonte: 'Esercitazione 9, n.4', tipo: 'Intensità',
        testo: r`Una lampada emette su una semisfera con intensità uniforme di 30 cd. Calcola il flusso luminoso.`,
        passi: [{ t: 'Angolo solido', h: r`Semisfera: \(\omega = 2\pi\) sr. \(\Phi = I\,\omega = 30\cdot2\pi = 188{,}5\) lm` }],
        risultato: r`\(\Phi = 188{,}5\) lm`,
        verifica: () => [['Phi', 30 * 2 * Math.PI, 188.5]],
      },
      {
        id: 'il-s05', titolo: 'Area da flusso e illuminamento', fonte: 'Esercitazione 9, n.5', tipo: 'Illuminamento',
        testo: r`Su una superficie incidono 1500 lm e l'illuminamento è 300 lux. Quanto è grande la superficie?`,
        passi: [{ t: 'Definizione', h: r`\(A = \Phi/E = 1500/300 = 5\) m²` }],
        risultato: r`\(A = 5\) m²`,
        verifica: () => [['A', 1500 / 300, 5]],
      },
      {
        id: 'il-s06', titolo: 'Intensità da illuminamento misurato', fonte: 'Esercitazione 9, n.6', tipo: 'Lambert',
        testo: r`La sorgente è 2 m sopra il piano e il punto P è spostato di 2 m in orizzontale (raggio a 45°). In P si misurano 300 lux. Calcola l'intensità lungo quella direzione.`,
        passi: [
          { t: 'Geometria', h: r`\(d^2 = 2^2 + 2^2 = 8\) m², \(\theta = 45°\)` },
          { t: 'Lambert al contrario', h: r`\(I = \dfrac{E\,d^2}{\cos\theta} = \dfrac{300\cdot8}{\cos45°} = 3394\) cd` },
        ],
        risultato: r`\(I \approx 3394\) cd`,
        verifica: () => [['I', 300 * 8 / Math.cos(rad(45)), 3394]],
      },
      {
        id: 'il-s07', titolo: 'Illuminamento da curva fotometrica', fonte: 'Esercitazione 9, n.7', tipo: 'Lambert',
        testo: r`Stessa geometria (2 m sopra, 2 m di lato, 45°). Dalla curva fotometrica, a 45° l'apparecchio ha 500 cd/klm; la lampada è da 2000 lm. Calcola l'illuminamento in P.`,
        passi: [
          { t: 'Intensità vera', h: r`\(I = 500\cdot2000/1000 = 1000\) cd` },
          { t: 'Illuminamento', h: r`\(E = \dfrac{1000\cdot\cos45°}{8} = 88{,}4\) lux` },
        ],
        risultato: r`\(E \approx 88{,}3\) lux`,
        verifica: () => [['I', 500 * 2, 1000], ['E', lambert(1000, 2, 2), 88.3]],
      },
      {
        id: 'il-s08', titolo: 'Due apparecchi simmetrici', fonte: 'Esercitazione 9, n.8', tipo: 'Lambert',
        testo: r`Due apparecchi uguali, 2 m sopra il piano, ciascuno spostato di 1,15 m in orizzontale dal punto P (simmetrici). Dalla curva fotometrica: 600 cd/klm a 30°; lampade da 1400 lm. Calcola l'illuminamento in P.`,
        passi: [
          { t: 'Angolo', h: r`\(\theta = \tan^{-1}(1{,}15/2) \approx 30°\)` },
          { t: 'Intensità', h: r`\(I = 600\cdot1{,}4 = 840\) cd` },
          { t: 'Un apparecchio', h: r`\(E_1 = \dfrac{840\cos30°}{2^2 + 1{,}15^2} = \dfrac{727{,}5}{5{,}32} = 136{,}7\) lux` },
          { t: 'Somma', h: r`Per simmetria \(E = 2E_1 = 273{,}4\) lux` },
        ],
        risultato: r`\(E \approx 273{,}4\) lux`,
        verifica: () => { const E1 = 840 * Math.cos(rad(30)) / (4 + 1.15 ** 2); return [['theta', Math.atan(1.15 / 2) * 180 / Math.PI, 30, 0.01], ['E1', E1, 136.68], ['E', 2 * E1, 273.35]]; },
      },
      {
        id: 'il-s09', titolo: 'Flusso totale per un grande locale', fonte: 'Esercitazione 9, n.9', tipo: 'Flusso totale',
        testo: r`Locale 15 × 20 m, altezza netta 3,8 m, pareti e soffitto bianchi; piano di lavoro a 1 m da terra; \(E_m = 500\) lux. Riflessioni: soffitto 0,5, pareti 0,3, pavimento 0,1. Fattore di decadimento 0,75. Apparecchi incassati nel soffitto; dalla tabella del produttore \(U = 0{,}59\) per \(K = 3\). Calcola il flusso totale.`,
        passi: [
          { t: 'Area', h: r`\(A = 15\cdot20 = 300\) m²` },
          { t: 'Indice del locale', h: r`\(h = 3{,}8 - 1 - 0 = 2{,}8\) m (incassati: distanza dal soffitto nulla)<br>\(K = \dfrac{300}{2{,}8\cdot35} = 3{,}06 \approx 3\)` },
          { t: 'Fattore di utilizzazione', h: r`Tabella con \(K = 3\) e riflessioni 0,5 / 0,3 / 0,1: \(U = 0{,}59\)` },
          { t: 'Flusso', h: r`\(\Phi = \dfrac{500\cdot300}{0{,}59\cdot0{,}75} = 338\,983\) lm ≈ 339 klm` },
        ],
        risultato: r`\(\Phi_{tot} \approx 338{,}98\) klm`,
        errata: r`Nel PDF la formula è scritta con \(h = 3{,}8 - 0{,}8\), ma il piano di lavoro è a <b>1 m</b>: \(h = 2{,}8\) m. Il valore \(K = 3{,}06\) del PDF è infatti calcolato con 2,8 (con 3 m verrebbe 2,86). Il risultato non cambia.`,
        verifica: () => [['K', indiceLocale(15, 20, 2.8), 3.06], ['Phi', 500 * 300 / (0.59 * 0.75), 338983]],
      },
      {
        id: 'il-s10', titolo: 'Numero di lampade in un ufficio', fonte: 'Esercitazione 9, n.10', tipo: 'Flusso totale',
        testo: r`Locale 6 × 10 m, altezza netta 3,8 m, pareti e soffitto bianchi; piano di lavoro a 80 cm; \(E_m = 300\) lux. Lampade da 15 W con 100 lm/W; deprezzamento 0,8. Riflessioni 0,5 / 0,3 / 0,3; dalla tabella \(U = 0{,}50\). Quante lampade servono?`,
        passi: [
          { t: 'Indice del locale', h: r`\(h = 3{,}8 - 0{,}8 = 3\) m; \(K = \dfrac{60}{3\cdot16} = 1{,}25\) ⇒ \(U = 0{,}50\)` },
          { t: 'Flusso totale', h: r`\(\Phi = \dfrac{300\cdot60}{0{,}5\cdot0{,}8} = 45\,000\) lm` },
          { t: 'Lampade', h: r`Una lampada: \(15\cdot100 = 1500\) lm ⇒ \(n = 45\,000/1500 = 30\)` },
        ],
        risultato: r`\(n = 30\) lampade`,
        verifica: () => [['K', indiceLocale(6, 10, 3), 1.25], ['Phi', 300 * 60 / 0.4, 45000], ['n', 45000 / 1500, 30]],
      },
    ],

    facsimili: [
      {
        id: 'il-f01', titolo: 'Illuminare un\'aula', tipo: 'Flusso totale',
        testo: r`Aula 8 × 12 m, altezza 3,5 m, banchi a 0,8 m; servono 300 lux. Plafoniere LED a soffitto da 3600 lm e 30 W ciascuna; \(U = 0{,}55\), \(D = 0{,}8\).
<ol type="a"><li>Calcola l'indice del locale e il flusso totale.</li><li>Quante plafoniere servono? Come le disponi?</li><li>Calcola la potenza installata per m² e confrontala con la regola del pollice.</li></ol>`,
        suggerimento: r`\(h\) è l'altezza delle plafoniere sopra i banchi. Il numero di apparecchi si arrotonda per eccesso e conviene una griglia regolare.`,
        passi: [
          { t: 'a) Indice e flusso', h: r`\(h = 3{,}5 - 0{,}8 = 2{,}7\) m; \(K = 96/(2{,}7\cdot20) = 1{,}78\)<br>\(\Phi = 300\cdot96/(0{,}55\cdot0{,}8) = 65\,455\) lm` },
          { t: 'b) Plafoniere', h: r`\(65\,455/3600 = 18{,}2\) ⇒ almeno 19; per una griglia regolare 4 × 5 = <b>20 plafoniere</b>.` },
          { t: 'c) Potenza', h: r`\(20\cdot30/96 = 6{,}25\) W/m². Regola del pollice: 2 W/m² ogni 100 lux ⇒ 6 W/m² per 300 lux. I conti tornano.` },
        ],
        risultato: r`\(K = 1{,}78\) · \(\Phi \approx 65{,}5\) klm · 20 plafoniere · 6,25 W/m²`,
        verifica: () => { const P = 300 * 96 / (0.55 * 0.8); return [['K', indiceLocale(8, 12, 2.7), 1.78], ['Phi', P, 65455], ['n', P / 3600, 18.2], ['W/m2', 600 / 96, 6.25]]; },
      },
      {
        id: 'il-f02', titolo: 'La lampada da scrivania', tipo: 'Lambert',
        testo: r`Una lampada ha intensità di 800 cd verso il basso, uniforme nel cono che ci interessa.
<ol type="a"><li>Calcola l'illuminamento sul tavolo esattamente sotto la lampada se è a 1 m e se è a 2 m.</li><li>Con la lampada a 1 m, quanto vale l'illuminamento in un punto spostato di 75 cm?</li><li>Che cosa insegna questo sul progetto dell'illuminazione?</li></ol>`,
        suggerimento: r`\(E = I\cos\theta/d^2\). Sotto la lampada \(\cos\theta = 1\).`,
        passi: [
          { t: 'a) Distanza', h: r`A 1 m: \(E = 800\) lux. A 2 m: \(800/4 = 200\) lux: raddoppiare la distanza divide per 4.` },
          { t: 'b) Punto spostato', h: r`\(d^2 = 1 + 0{,}5625 = 1{,}5625\), \(d = 1{,}25\) m, \(\cos\theta = 0{,}8\) ⇒ \(E = 800\cdot0{,}8/1{,}5625 = 409{,}6\) lux` },
          { t: 'c) Lezione', h: r`Avvicinare la sorgente al compito visivo dà molto più illuminamento con meno potenza: illuminazione d'accento sul compito più un'illuminazione generale moderata.` },
        ],
        risultato: r`800 lux a 1 m · 200 lux a 2 m · 410 lux a 75 cm di lato`,
        verifica: () => [['E1', lambert(800, 1, 0), 800], ['E2', lambert(800, 2, 0), 200], ['Ex', lambert(800, 1, 0.75), 409.6]],
      },
    ],

    interattivi: [
      {
        id: 'il-i01', titolo: 'Flusso luminoso da potenza radiante', tipo: 'Flusso luminoso',
        genera() { const s = scegli([[555, 1], [510, 0.5], [490, 0.2], [600, 0.63], [650, 0.1], [470, 0.09]]); return { l: s[0], V: s[1], P: rnd(10, 200, 10) }; },
        testo: v => r`Una sorgente monocromatica a ${v.l} nm (\(V = ${fmt(v.V)}\)) irradia ${v.P} W. Calcola il flusso luminoso e l'efficienza luminosa della radiazione (lm per W irradiato).`,
        risposte: v => [
          { nome: 'Flusso luminoso', unita: 'lm', calc: () => K683 * v.V * v.P },
          { nome: 'lm per W irradiato', unita: 'lm/W', calc: () => K683 * v.V },
        ],
        soluzione: v => r`\(\Phi = 683\cdot${fmt(v.V)}\cdot${v.P} = ${fmt(K683 * v.V * v.P, 0)}\) lm<br>Per watt: \(683\cdot${fmt(v.V)} = ${fmt(K683 * v.V, 1)}\) lm/W (il massimo, 683, solo a 555 nm).`,
      },
      {
        id: 'il-i02', titolo: 'Legge di Lambert', tipo: 'Lambert',
        genera() { return { I: rnd(200, 3000, 50), h: rnd(1, 4, 0.5), x: rnd(0, 3, 0.25) }; },
        testo: v => r`Una sorgente con intensità ${v.I} cd (in quella direzione) è ${fmt(v.h)} m sopra il piano; il punto P è spostato di ${fmt(v.x)} m in orizzontale. Calcola la distanza, l'angolo di incidenza e l'illuminamento in P.`,
        risposte: v => { const d = Math.hypot(v.h, v.x); return [
          { nome: 'Distanza d', unita: 'm', calc: () => d },
          { nome: 'Angolo θ', unita: '°', calc: () => Math.atan2(v.x, v.h) * 180 / Math.PI, tolAbs: 0.5, puoNegativo: true },
          { nome: 'Illuminamento', unita: 'lx', calc: () => lambert(v.I, v.h, v.x) },
        ]; },
        soluzione: v => { const d = Math.hypot(v.h, v.x), th = Math.atan2(v.x, v.h); return r`\(d = \sqrt{${fmt(v.h)}^2 + ${fmt(v.x)}^2} = ${fmt(d, 3)}\) m; \(\theta = \tan^{-1}(${fmt(v.x)}/${fmt(v.h)}) = ${fmt(th * 180 / Math.PI, 1)}°\)<br>\(E = \dfrac{${v.I}\cdot${fmt(Math.cos(th), 3)}}{${fmt(d * d, 3)}} = ${fmt(lambert(v.I, v.h, v.x), 1)}\) lux`; },
      },
      {
        id: 'il-i03', titolo: 'Intensità dalla curva fotometrica', tipo: 'Lambert',
        genera() { return { Ik: rnd(100, 800, 25), F: scegli([1000, 1400, 2000, 3000, 3600, 5000]), h: rnd(2, 4, 0.5) }; },
        testo: v => r`Un apparecchio a ${fmt(v.h)} m sopra il piano ha, verso il basso, ${v.Ik} cd/klm; la lampada emette ${v.F} lm. Calcola l'intensità e l'illuminamento nel punto sotto l'apparecchio.`,
        risposte: v => [
          { nome: 'Intensità', unita: 'cd', calc: () => v.Ik * v.F / 1000 },
          { nome: 'Illuminamento', unita: 'lx', calc: () => v.Ik * v.F / 1000 / (v.h * v.h) },
        ],
        soluzione: v => r`\(I = ${v.Ik}\cdot${fmt(v.F / 1000)} = ${fmt(v.Ik * v.F / 1000, 1)}\) cd<br>\(E = ${fmt(v.Ik * v.F / 1000, 1)}/${fmt(v.h)}^2 = ${fmt(v.Ik * v.F / 1000 / (v.h * v.h), 1)}\) lux`,
      },
      {
        id: 'il-i04', titolo: 'Metodo del flusso totale', tipo: 'Flusso totale',
        genera() { return { a: rnd(4, 20, 1), b: rnd(4, 25, 1), H: rnd(2.7, 4.5, 0.1), E: scegli([200, 300, 500, 750]), U: rnd(0.4, 0.7, 0.01), D: scegli([0.7, 0.75, 0.8]), W: scegli([15, 20, 30, 40]), eta: scegli([90, 100, 120, 130]) }; },
        testo: v => r`Locale ${v.a} × ${v.b} m, alto ${fmt(v.H)} m, piano di lavoro a 0,8 m, apparecchi a soffitto. Servono ${v.E} lux. \(U = ${fmt(v.U)}\), \(D = ${fmt(v.D)}\). Lampade da ${v.W} W con ${v.eta} lm/W. Calcola indice del locale, flusso totale e numero di lampade.`,
        risposte: v => { const A = v.a * v.b, F = v.E * A / (v.U * v.D); return [
          { nome: 'Indice del locale K', unita: '', calc: () => indiceLocale(v.a, v.b, v.H - 0.8) },
          { nome: 'Flusso totale', unita: 'lm', calc: () => F },
          { nome: 'Numero di lampade', unita: '', calc: () => Math.ceil(F / (v.W * v.eta)), tol: 0 },
        ]; },
        soluzione: v => { const A = v.a * v.b, h = v.H - 0.8, F = v.E * A / (v.U * v.D), fl = v.W * v.eta; return r`\(h = ${fmt(v.H)} - 0{,}8 = ${fmt(h, 1)}\) m; \(K = \dfrac{${A}}{${fmt(h, 1)}\cdot${v.a + v.b}} = ${fmt(indiceLocale(v.a, v.b, h), 2)}\)<br>\(\Phi = \dfrac{${v.E}\cdot${A}}{${fmt(v.U)}\cdot${fmt(v.D)}} = ${fmt(F, 0)}\) lm<br>Una lampada: \(${v.W}\cdot${v.eta} = ${fl}\) lm ⇒ \(n = ${fmt(F / fl, 2)}\) ⇒ ${Math.ceil(F / fl)} lampade`; },
      },
      {
        id: 'il-i05', titolo: 'LED contro incandescenza', tipo: 'Efficienza',
        genera() { return { F: scegli([800, 1000, 1500, 2000, 3000]), eL: rnd(100, 150, 10), eI: rnd(10, 16, 1), h: scegli([1000, 2000, 3000]) }; },
        testo: v => r`Servono ${v.F} lm. Un LED ha ${v.eL} lm/W, una lampada a incandescenza ${v.eI} lm/W. Calcola la potenza di ciascuna e l'energia risparmiata con il LED in ${v.h} ore di uso.`,
        risposte: v => [
          { nome: 'Potenza LED', unita: 'W', calc: () => v.F / v.eL },
          { nome: 'Potenza incandescenza', unita: 'W', calc: () => v.F / v.eI },
          { nome: 'Energia risparmiata', unita: 'kWh', calc: () => (v.F / v.eI - v.F / v.eL) * v.h / 1000 },
        ],
        soluzione: v => r`LED: \(${v.F}/${v.eL} = ${fmt(v.F / v.eL, 2)}\) W · incandescenza: \(${v.F}/${v.eI} = ${fmt(v.F / v.eI, 1)}\) W<br>Risparmio: \((${fmt(v.F / v.eI, 1)} - ${fmt(v.F / v.eL, 2)})\cdot${v.h}/1000 = ${fmt((v.F / v.eI - v.F / v.eL) * v.h / 1000, 1)}\) kWh`,
      },
      {
        id: 'il-i06', titolo: 'Regola del pollice', tipo: 'Stima',
        genera() { return { A: rnd(10, 120, 5), E: scegli([100, 200, 300, 500]) }; },
        testo: v => r`Stima con la regola del pollice il flusso e la potenza LED necessari per avere ${v.E} lux in un locale di ${v.A} m².`,
        risposte: v => [
          { nome: 'Flusso', unita: 'lm', calc: () => 270 * v.E / 100 * v.A },
          { nome: 'Potenza LED', unita: 'W', calc: () => 2 * v.E / 100 * v.A },
        ],
        soluzione: v => r`Flusso: \(270\cdot${v.E / 100}\cdot${v.A} = ${fmt(270 * v.E / 100 * v.A, 0)}\) lm<br>Potenza: \(2\cdot${v.E / 100}\cdot${v.A} = ${fmt(2 * v.E / 100 * v.A, 0)}\) W (${fmt(2 * v.E / 100)} W/m²)`,
      },
    ],

    quiz: [
      { id: 'il-q01', d: 'L\'intervallo del visibile è circa:', o: ['380-780 nm', '100-380 nm', '780-3000 nm', '0,1-10 nm'], c: 0, s: 'Sotto c\'è l\'ultravioletto, sopra l\'infrarosso.' },
      { id: 'il-q02', d: 'L\'occhio è più sensibile (visione diurna) alla lunghezza d\'onda di:', o: ['555 nm, verde', '450 nm, blu', '650 nm, rosso', '780 nm'], c: 0, s: 'Lì V(λ) = 1 e si hanno 683 lm/W.' },
      { id: 'il-q03', d: 'La visione notturna, senza colori, è affidata a:', o: ['bastoncelli (visione scotopica)', 'coni (visione fotopica)', 'fovea', 'ipRGC'], c: 0, s: 'I coni lavorano con molta luce e vedono i colori.' },
      { id: 'il-q04', d: 'L\'unità del flusso luminoso è:', o: ['lumen', 'lux', 'candela', 'watt'], c: 0, s: 'lux = illuminamento, candela = intensità.' },
      { id: 'il-q05', d: '1 lux equivale a:', o: ['1 lm/m²', '1 cd/m²', '1 lm/sr', '1 W/m²'], c: 0, s: 'L\'illuminamento è flusso su superficie.' },
      { id: 'il-q06', d: 'La candela è l\'unità di:', o: ['intensità luminosa (lm/sr)', 'illuminamento', 'flusso', 'efficienza'], c: 0, s: 'Flusso per unità di angolo solido in una direzione.' },
      { id: 'il-q07', d: 'Se una lampada sopra un tavolo viene alzata dal doppio della distanza, l\'illuminamento sotto di essa:', o: ['diventa un quarto', 'si dimezza', 'resta uguale', 'raddoppia'], c: 0, s: 'E = I/d²: legge dell\'inverso del quadrato.' },
      { id: 'il-q08', d: 'Una luce a 2700 K è:', o: ['calda', 'neutra', 'fredda', 'ultravioletta'], c: 0, s: 'Bianco caldo sotto 3300 K.' },
      { id: 'il-q09', d: 'Secondo la curva di Kruithof, con illuminamenti bassi conviene una temperatura di colore:', o: ['bassa (luce calda)', 'alta (luce fredda)', 'indifferente', 'sopra 6000 K'], c: 0, s: 'Luce fredda e poco intensa risulta sgradevole.' },
      { id: 'il-q10', d: 'Un indice di resa cromatica considerato buono è:', o: ['Ra ≥ 80', 'Ra ≥ 20', 'Ra = 0', 'Ra ≥ 150'], c: 0, s: 'Scala da 0 a 100.' },
      { id: 'il-q11', d: 'La sorgente con l\'efficienza luminosa più alta ma luce gialla monocromatica è:', o: ['il sodio a bassa pressione', 'l\'alogena', 'il LED', 'l\'incandescenza'], c: 0, s: 'Fino a 200 lm/W, pessima resa cromatica.' },
      { id: 'il-q12', d: 'Il LED è più efficiente dell\'incandescenza perché:', o: ['emette quasi solo nel visibile', 'scalda di più', 'ha un filamento più sottile', 'emette più infrarossi'], c: 0, s: 'L\'incandescenza spreca quasi tutto in infrarosso.' },
      { id: 'il-q13', d: 'Il metodo del flusso totale vale per:', o: ['superfici orizzontali, locali a parallelepipedo, apparecchi regolari', 'qualsiasi locale', 'superfici verticali', 'illuminazione stradale'], c: 0, s: 'È un modello molto semplificato.' },
      { id: 'il-q14', d: 'Nell\'indice del locale K, l\'altezza da usare è:', o: ['quella degli apparecchi sopra il piano di lavoro', 'l\'altezza del locale', 'l\'altezza del piano di lavoro', 'la distanza dal pavimento'], c: 0, s: 'Es. 3,8 − 0,8 = 3 m con scrivanie a 80 cm.' },
      { id: 'il-q15', d: 'Il fattore di manutenzione D tiene conto di:', o: ['calo di flusso e sporcizia nel tempo', 'forma del locale', 'colore delle pareti', 'temperatura di colore'], c: 0, s: 'Flusso a metà periodo di manutenzione / flusso a nuovo.' },
      { id: 'il-q16', d: 'La luce che inibisce di più la melatonina è quella:', o: ['blu (460-480 nm)', 'rossa', 'infrarossa', 'gialla del sodio'], c: 0, s: 'Per questo gli schermi la sera disturbano il sonno.' },
      { id: 'il-q17', d: 'Una sorgente con intensità uniforme I su una semisfera emette un flusso di:', o: ['2π I', '4π I', 'π I', 'I'], c: 0, s: 'La semisfera vale 2π steradianti.' },
      { id: 'il-q18', d: 'La norma sui livelli di illuminamento nei luoghi di lavoro è la:', o: ['UNI EN 12464-1', 'UNI EN ISO 7730', 'UNI 8477', 'EN 15251'], c: 0, s: '7730 e 15251 sono sul comfort termico, 8477 sul solare.' },
    ],

    aperte: [
      {
        id: 'il-a01', d: 'Definisci flusso luminoso, intensità luminosa e illuminamento e spiega come sono collegati.',
        punti: ['Fotometria contro radiometria, curva V(λ)', 'Flusso [lm] = 683 ∫ V Φe', 'Intensità [cd] = flusso per angolo solido', 'Illuminamento [lx] = flusso su area', 'Lambert E = I cos θ / d²', 'Illuminamento come grandezza di progetto, luxmetro'],
        modello: r`<p>Le grandezze fotometriche pesano la radiazione con la sensibilità dell'occhio \(V(\lambda)\), massima a 555 nm. Il <b>flusso luminoso</b> [lm] è la potenza radiante "vista" dall'occhio: \(\Phi = 683\int V(\lambda)\Phi_{e,\lambda}d\lambda\); 683 lm/W è il massimo, solo a 555 nm. L'<b>intensità luminosa</b> [cd] è il flusso emesso per unità di angolo solido in una direzione: descrive come la sorgente distribuisce la luce (curve fotometriche). L'<b>illuminamento</b> [lx = lm/m²] è il flusso che arriva su una superficie diviso l'area. Il legame tra intensità e illuminamento è la legge di Lambert: \(E = I\cos\theta/d^2\), quindi l'illuminamento cala con il quadrato della distanza. L'illuminamento è la grandezza di progetto: le norme (UNI EN 12464-1) prescrivono i lux sul piano di lavoro, non dipende dall'osservatore e si misura con il luxmetro.</p>`,
      },
      {
        id: 'il-a02', d: 'Che cos\'è la temperatura di colore e che cosa dice la curva di Kruithof?',
        punti: ['Definizione con il corpo nero, CCT correlata', 'In kelvin; caldo < 3300, neutro, freddo > 5300', 'Kruithof: gradevolezza = f(CCT, illuminamento)', 'Poca luce → luce calda; oltre 500 lux → 4000 K', 'Esempio cielo a 7000 K, lampioni freddi', 'Interni 3000-4000 K'],
        modello: r`<p>La <b>temperatura di colore</b> è la temperatura a cui un corpo nero emette luce dello stesso colore della sorgente; per le sorgenti non a filamento si parla di temperatura di colore correlata. Si misura in kelvin: sotto 3300 K bianco caldo, tra 3300 e 5300 K neutro, sopra 5300 K freddo; oltre circa 4000 K la luce si percepisce fredda. La <b>curva di Kruithof</b> lega la gradevolezza alla combinazione di temperatura di colore e illuminamento: con pochi lux è piacevole una luce calda (circa 3000 K), sopra i 500 lux va bene circa 4000 K, e le temperature alte sono gradevoli solo con illuminamenti alti, come all'aperto. Per questo il cielo sereno a 7000 K non disturba, mentre una lampada a 4500 K con poca luce sì, e i lampioni scelti solo per l'efficienza risultano freddi e sgradevoli la sera. Negli interni conviene restare tra 3000 e 4000 K. La temperatura di colore influenza anche il ritmo circadiano.</p>`,
      },
      {
        id: 'il-a03', d: 'Descrivi il metodo del flusso totale per dimensionare un impianto di illuminazione.',
        punti: ['Ipotesi: superfici orizzontali, parallelepipedo, apparecchi regolari', 'Φ = E·A/(U·D)', 'U dalle tabelle con indice K e riflessioni', 'K = ab/(h(a+b)), h sopra il piano di lavoro', 'D fattore di manutenzione', 'n = Φ/Φ_lampada per eccesso, disposizione regolare', 'Valori di norma'],
        modello: r`<p>Il metodo del flusso totale calcola il flusso necessario per avere un illuminamento medio voluto su una superficie. È semplificato, quindi vale per superfici orizzontali, locali a parallelepipedo e apparecchi distribuiti regolarmente. Si parte dall'illuminamento richiesto dalla norma (UNI EN 12464-1) e si calcola \(\Phi = E_m A/(U D)\). Il <b>fattore di utilizzazione</b> \(U\) è la frazione del flusso delle lampade che arriva sul piano di lavoro: si legge nelle tabelle del produttore in funzione dell'<b>indice del locale</b> \(K = ab/(h(a+b))\), dove \(h\) è l'altezza degli apparecchi sopra il piano di lavoro, e dei fattori di riflessione di soffitto, pareti e pavimento. Il <b>fattore di manutenzione</b> \(D\) tiene conto del calo di flusso e della sporcizia nel tempo. Infine il numero di lampade è il flusso totale diviso il flusso di una lampada (efficienza per potenza), arrotondato per eccesso e adattato a una disposizione regolare. Una prima verifica si fa con la regola del pollice: circa 2 W/m² di LED ogni 100 lux.</p>`,
      },
      {
        id: 'il-a04', d: 'Quali effetti ha la luce sull\'uomo oltre alla visione?',
        punti: ['ipRGC ed effetti non visivi (NIF)', 'Melatonina, luce blu, schermi', 'Ritmo circadiano, alternanza luce/buio', 'Luce circadiana: fredda e intensa di giorno, calda la sera', 'Orientamento, sicurezza, attenzione, percezione degli oggetti'],
        modello: r`<p>Oltre ai coni e ai bastoncelli, la retina contiene fotorecettori scoperti di recente, le <b>ipRGC</b>, che non servono a formare immagini ma regolano fisiologia, umore, comportamento e metabolismo (effetti non visivi o NIF). La luce, soprattutto quella blu tra 460 e 480 nm, inibisce la produzione di <b>melatonina</b>, l'ormone del sonno: per questo usare schermi la sera ritarda l'addormentamento. L'alternanza naturale di luce e buio regola il <b>ritmo circadiano</b>; i sistemi di luce circadiana la imitano con luce più fredda e intensa nelle ore centrali e più calda e soffusa la sera, e si possono usare filtri per la luce blu. La luce serve anche a orientarsi nello spazio e nel tempo, alla sicurezza, a creare centri di attenzione e punti di riposo visivo e a percepire correttamente forma, colore e materiale degli oggetti.</p>`,
      },
    ],

    flashcard: [
      { id: 'il-c01', f: 'Visibile', r: '380-780 nm; massima sensibilità a 555 nm' },
      { id: 'il-c02', f: 'Flusso luminoso monocromatico', r: r`\(\Phi = 683\cdot V(\lambda)\cdot\Phi_e\) [lm]` },
      { id: 'il-c03', f: 'Unità fotometriche', r: 'Flusso lm · intensità cd = lm/sr · illuminamento lx = lm/m² · efficienza lm/W' },
      { id: 'il-c04', f: 'Legge di Lambert', r: r`\(E = I\cos\theta/d^2\)` },
      { id: 'il-c05', f: 'Flusso da intensità uniforme', r: 'Sfera 4π I · semisfera 2π I' },
      { id: 'il-c06', f: 'Curve fotometriche', r: r`In cd/klm: \(I = I_{klm}\cdot\Phi_{lampada}/1000\)` },
      { id: 'il-c07', f: 'Metodo del flusso totale', r: r`\(\Phi = E A/(U D)\); \(K = ab/(h(a+b))\)` },
      { id: 'il-c08', f: 'Regola del pollice', r: '270 lm/m² ogni 100 lux ≈ 2 W/m² di LED' },
      { id: 'il-c09', f: 'Temperatura di colore', r: 'Caldo < 3300 K · neutro 3300-5300 · freddo > 5300 K' },
      { id: 'il-c10', f: 'Kruithof', r: 'Meno lux → luce più calda; interni 3000-4000 K' },
      { id: 'il-c11', f: 'Efficienze tipiche', r: 'Incandescenza 10-17 lm/W · LED 100-170 · sodio BP fino a 200' },
      { id: 'il-c12', f: 'CRI', r: 'Da 0 a 100; buono se ≥ 80' },
      { id: 'il-c13', f: 'Coni e bastoncelli', r: 'Coni: giorno, colori, fotopica · bastoncelli: notte, niente colori, scotopica' },
      { id: 'il-c14', f: 'Melatonina', r: 'Inibita dalla luce blu 460-480 nm' },
    ],
  };
})();
