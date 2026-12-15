// ARGOMENTO: Psicrometria e condensa
// Fonti: dispensa Maroni-Lobosco (lezione del 30/10/2025, pp. 87-104) ed Esercitazione 6 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;

  // Pressione di vapore saturo con la formula empirica del corso (T in °C)
  const pvs = T => (T >= 0 ? Math.exp(17.438 * T / (239.78 + T) + 6.4147) : Math.exp(22.376 * T / (271.68 + T) + 6.4146));
  // Temperatura di rugiada: la stessa formula invertita
  const rugiada = pv => {
    let L = Math.log(pv) - 6.4147, T = 239.78 * L / (17.438 - L);
    if (T >= 0) return T;
    L = Math.log(pv) - 6.4146; return 271.68 * L / (22.376 - L);
  };
  const entalpia = (t, xg) => 1.005 * t + xg / 1000 * (1.87 * t + 2500);
  // Controllo analitico delle letture dal diagramma (x = 0,622 pv/(p - pv), p = 101325 Pa)
  const xDaPv = pv => 622 * pv / (101325 - pv);
  const pvDaX = xg => xg / 1000 * 101325 / (0.622 + xg / 1000);

  // Esercitazione 6 n.11 (Glaser), ricalcolata
  const G11 = (() => {
    const rs = [1 / 8, 0.015 / 1.4, 1 / 0.909, 0.08 / 0.035, 0.015 / 1.4, 1 / 23];
    const R = rs.reduce((a, b) => a + b), q = 19 / R;
    const T = []; let t = 20; rs.forEach(x => { t -= x * q; T.push(t); });
    const rv = [0.015 / 6.43e-12, 0.25 / 12.87e-12, 0.08 / 148.5e-12, 0.015 / 6.43e-12];
    const Rv = rv.reduce((a, b) => a + b), pi = 0.5 * pvs(20), pe = 0.9 * pvs(1), gv = (pi - pe) / Rv;
    const p = []; let pp = pi; rv.forEach(x => { pp -= gv * x; p.push(pp); });
    return { R, q, T, Rv, pi, pe, gv, p };
  })();

  // Facsimile Glaser con isolante interno
  const F2 = (() => {
    const lay = [[0.0125, 0.21, 20e-12], [0.06, 0.035, 150e-12], [0.25, 0.7, 25e-12], [0.02, 1.0, 8e-12]];
    const R = 1 / 8 + lay.reduce((a, l) => a + l[0] / l[1], 0) + 1 / 23, q = 20 / R;
    const T = [20 - q / 8]; lay.forEach(l => T.push(T[T.length - 1] - q * l[0] / l[1]));
    const Rv = lay.reduce((a, l) => a + l[0] / l[2], 0), pi = 0.6 * pvs(20), pe = 0.8 * pvs(0), gv = (pi - pe) / Rv;
    const p = [pi]; lay.forEach(l => p.push(p[p.length - 1] - gv * l[0] / l[2]));
    return { R, q, T, Rv, pi, pe, gv, p };
  })();

  FT.contenuti.psicrometria = {
    teoria: [
      {
        id: 'aria', titolo: 'Aria umida, pressioni e umidità',
        html: r`
<p>L'aria atmosferica è una miscela di <b>aria secca</b> (azoto 78%, ossigeno 21%, argon 0,9%, CO₂ 0,03%) e <b>vapore acqueo</b> in quantità variabile, fino a circa il 3% dell'aria secca. La <b>psicrometria</b> studia le trasformazioni dell'aria umida, trattata come miscela ideale di aria secca e vapore. Umidità troppo alta o troppo bassa crea disagio e danni ai materiali; umidificare e deumidificare costa molta energia.</p>
<h4>Legge di Dalton</h4>
<p>Ogni gas della miscela esercita la sua <b>pressione parziale</b>, come se occupasse da solo il volume. La pressione totale è la somma: \(p_T = p_{as} + p_v\). Riferimenti: 1 atm = 101 325 Pa = 760 mmHg; 1 bar = 100 000 Pa.</p>
<h4>Pressione di vapore saturo</h4>
<p>In un recipiente chiuso con acqua, a temperatura costante, l'evaporazione continua finché le molecole che evaporano eguagliano quelle che condensano: la pressione del vapore a quel punto è la <b>pressione (o tensione) di vapore saturo</b> \(p_{vs}\), la massima possibile a quella temperatura. Cresce con la temperatura: l'aria calda può contenere più vapore. Se \(p_v\) supera \(p_{vs}\), il vapore in eccesso <b>condensa</b>. L'acqua <b>bolle</b> quando \(p_{vs}\) eguaglia la pressione esterna: a 1 atm succede a 100 °C. Ma l'acqua evapora a qualsiasi temperatura.</p>
<p>Formula empirica del corso, con \(t\) in <b>°C</b>:</p>
\[p_{vs} = e^{\left(\frac{A\,t}{B + t} + C\right)}\ \ [\text{Pa}]\]
<table class="tab"><tr><th>Campo</th><th>A</th><th>B</th><th>C</th></tr>
<tr><td>−40 °C &lt; t &lt; 0 °C</td><td>22,376</td><td>271,68</td><td>6,4146</td></tr>
<tr><td>0 °C &lt; t &lt; 40 °C</td><td>17,438</td><td>239,78</td><td>6,4147</td></tr></table>
<p>Valori utili: \(p_{vs}\) vale circa 656 Pa a 1 °C, 2338 Pa a 20 °C, 3169 Pa a 25 °C.</p>
<h4>Umidità relativa e umidità specifica</h4>
<ul>
<li><b>Umidità relativa</b>: \(UR = \dfrac{m_v}{m_{v,sat}} = \dfrac{p_v}{p_{vs}}\) ⇒ \(p_v = UR \cdot p_{vs}\). A parità di vapore, <b>cresce se la temperatura scende</b>.</li>
<li><b>Umidità specifica (o assoluta)</b>: \(x = \dfrac{m_v}{m_{as}}\), in g di vapore per kg di aria secca. Non cambia se scaldo o raffreddo senza aggiungere o togliere vapore.</li>
</ul>
<p>Esempi: la <b>sauna finlandese</b> (60-80 °C, UR 10-20%) si sopporta perché il sudore evapora; il <b>bagno turco</b> (30-50 °C, UR 90-100%) deve stare più freddo perché il sudore non evapora. L'<b>indice di calore</b> (temperatura percepita) cresce con l'umidità: 40 °C a Dubai si percepiscono come 45 °C, in un clima secco come 35 °C.</p>`,
      },
      {
        id: 'temperature', titolo: 'Bulbo secco, bulbo umido, rugiada',
        html: r`
<ul>
<li><b>Temperatura a bulbo secco</b> \(t_{bs}\): quella del termometro normale.</li>
<li><b>Temperatura a bulbo umido</b> \(t_{bu}\): termometro avvolto in una garza bagnata investita da aria. L'acqua evapora e sottrae calore, quindi \(t_{bu} \lt t_{bs}\). La differenza è tanto maggiore quanto più l'aria è secca; con aria satura (UR = 100%) i due termometri segnano lo stesso valore. È la temperatura "sentita" dalla pelle bagnata.</li>
<li><b>Temperatura di rugiada</b> \(t_r\): se raffreddo l'aria senza cambiare il vapore contenuto, UR sale; quando arriva al 100% inizia la condensazione. In questo raffreddamento \(x\) e \(p_v\) restano costanti, quindi \(t_r\) è la temperatura a cui \(p_{vs}(t_r) = p_v\).</li>
<li><b>Temperatura di saturazione adiabatica</b>: aria che attraversa un condotto isolato dove si spruzza acqua; l'acqua evapora, satura l'aria e la raffredda. In uscita la temperatura è più bassa di quella d'ingresso ma <b>più alta della rugiada</b>, perché l'evaporazione aumenta \(p_v\).</li>
</ul>
<p>Esempi di saturazione: la nebbia, le goccioline sulla bottiglia appena uscita dal frigo, i vetri dell'auto appannati d'inverno (aria interna calda e umida a contatto con il vetro freddo). Per togliere la condensa dai vetri: aria calda (si torna sopra la rugiada) o, meglio, il climatizzatore, che deumidifica.</p>
<p><b>Raffrescamento evaporativo</b>: l'acqua che evapora raffredda l'aria gratis (le corti con acqua dell'Alhambra, i nebulizzatori). Funziona in ambienti aperti; in un ambiente chiuso fa solo salire l'umidità.</p>
<p class="nota">Ordine da ricordare: \(t_r \le t_{bu} \le t_{bs}\); i tre valori coincidono solo con aria satura.</p>`,
      },
      {
        id: 'entalpia', titolo: 'Entalpia, calore sensibile e latente',
        html: r`
<p>L'<b>entalpia</b> \(H = U + pV\) misura l'energia di un fluido (energia interna più il lavoro per spingerlo contro la pressione). Per l'aria umida si somma il contributo dell'aria secca e del vapore e si riferisce tutto a <b>1 kg di aria secca</b>:</p>
\[h = c_{p,as}\,t + x\,(c_{p,v}\,t + \lambda)\]
<p>con \(c_{p,as} = 1{,}005\) kJ/kgK, \(c_{p,v} = 1{,}87\) kJ/kgK, \(\lambda = 2500\) kJ/kg (calore latente di vaporizzazione), \(t\) in °C e \(x\) in <b>kg</b> di vapore per kg di aria secca. Il risultato è in kJ/kg<sub>as</sub>.</p>
<ul>
<li><b>Calore sensibile</b>: cambia la temperatura (riscaldamento o raffreddamento a \(x\) costante).</li>
<li><b>Calore latente</b>: accompagna un cambio di stato, senza cambiare la temperatura (evaporazione o condensazione del vapore, cioè variazione di \(x\)).</li>
</ul>
<p>La capacità di un climatizzatore si dà come <b>totale</b> (sensibile + latente) e <b>sensibile</b>. In un impianto: \(Q_{sens} = \dot m\,c_p\,\Delta t\) e \(Q_{lat} = \dot m\,\lambda\,\Delta x\). Nel raffrescamento la parte latente (deumidificare) richiede più energia della sensibile.</p>
<p class="nota">Il primo impianto di aria condizionata è di Willis Carrier (1902, una tipografia di Brooklyn): serviva a controllare l'umidità per la carta, non il caldo.</p>`,
      },
      {
        id: 'diagramma', titolo: 'Il diagramma psicrometrico',
        html: r`
<p>Il <b>diagramma di Carrier</b> rappresenta tutte le proprietà dell'aria umida: bastano <b>due grandezze</b> per individuare il punto e leggere le altre. Asse orizzontale: temperatura a bulbo secco; asse verticale: umidità specifica \(x\) [g/kg]. La curva in alto è la <b>saturazione</b> (UR = 100%), sotto ci sono le curve a UR 80, 60, 40, 20%. Le rette inclinate sono a entalpia (e a bulbo umido) costante.</p>
<h4>Come leggere</h4>
<ul>
<li><b>\(x\) massima a una temperatura</b>: dalla \(t\) sali in verticale fino alla curva di saturazione, poi leggi \(x\) a destra.</li>
<li><b>Rugiada</b>: dal punto vai in <b>orizzontale verso sinistra</b> (\(x\) costante) fino alla saturazione e leggi la temperatura.</li>
<li><b>Bulbo umido</b>: dal punto segui la retta inclinata (entalpia costante) fino alla saturazione.</li>
</ul>
<h4>Trasformazioni</h4>
<table class="tab"><tr><th>Processo</th><th>Movimento</th><th>Calore</th></tr>
<tr><td>Riscaldamento sensibile</td><td>orizzontale a destra</td><td>sensibile</td></tr>
<tr><td>Raffreddamento sensibile</td><td>orizzontale a sinistra</td><td>sensibile</td></tr>
<tr><td>Umidificazione isoterma</td><td>verticale in alto</td><td>latente</td></tr>
<tr><td>Deumidificazione</td><td>verticale in basso</td><td>latente</td></tr>
<tr><td>Riscaldamento + umidificazione</td><td>obliquo in alto a destra</td><td>entrambi</td></tr>
<tr><td>Raffreddamento + deumidificazione</td><td>obliquo in basso a sinistra</td><td>entrambi</td></tr></table>
<p>Il calore scambiato per kg di aria secca è la differenza di entalpia tra i due punti: \(Q = \dot m_{as}\,(h_2 - h_1)\).</p>
<h4>Raffreddamento con deumidificazione (come avviene davvero)</h4>
<ol><li>L'aria calda e umida si raffredda a \(x\) costante fino alla curva di saturazione (rugiada).</li>
<li>Si continua a raffreddare <b>lungo la saturazione</b>: il vapore in eccesso condensa e viene scaricato (mediamente qualche g per kg di aria).</li>
<li>Si fa un <b>post-riscaldamento</b> fino alla temperatura voluta.</li></ol>
<p>Per questo un condizionatore produce acqua di condensa: per deumidificare deve portare l'aria sotto la rugiada.</p>`,
      },
      {
        id: 'vapore', titolo: 'Il vapore attraversa le pareti',
        html: r`
<p>D'inverno dentro c'è aria calda e umida (\(p_v\) alta), fuori aria fredda e secca (\(p_v\) bassa): il vapore migra attraverso le pareti dall'interno verso l'esterno. È un fenomeno analogo alla conduzione del calore, con la pressione di vapore al posto della temperatura.</p>
<table class="tab"><tr><th>Calore</th><th>Vapore</th></tr>
<tr><td>\(\lambda\) conduttività [W/mK]</td><td>\(\pi\) (o \(\delta\)) permeabilità [kg/(m·s·Pa)]</td></tr>
<tr><td>\(R = s/\lambda\)</td><td>\(R_v = s/\pi\) [m²·s·Pa/kg]</td></tr>
<tr><td>\(U = 1/R_{tot}\)</td><td>permeanza \(\Pi = 1/R_{v,tot}\) [kg/(m²·s·Pa)]</td></tr>
<tr><td>\(q = U\,\Delta t\)</td><td>\(g_v = \Pi\,\Delta p_v\) [kg/(m²·s)]</td></tr></table>
\[R_v = \frac{1}{\beta_i} + \sum \frac{s_j}{\pi_j} + \frac{1}{\beta_e}\qquad g_v = \frac{p_{v,i} - p_{v,e}}{R_v}\]
<p>I coefficienti superficiali \(\beta_i,\ \beta_e\) sono di solito <b>trascurabili</b> (negli esercizi si ignorano). \(R_v\) grande = parete impermeabile al vapore; \(R_v\) piccola = parete "traspirante".</p>
<h4>Due tipi di condensa</h4>
<ul>
<li><b>Superficiale</b>: sulla faccia interna fredda (pareti, vetri, ponti termici). Si vede, quindi si individua facilmente. Porta muffe.</li>
<li><b>Interstiziale</b>: dentro il pacchetto murario, dove il vapore incontra uno strato sotto la rugiada. È nascosta e più pericolosa: bagna l'isolante (che isola meno), degrada i materiali, fa crescere muffe interne.</li>
</ul>
<p>Rimedi: ventilare o deumidificare gli ambienti; mettere la <b>barriera al vapore sul lato caldo</b> (interno) dell'isolante; preferire l'isolamento a cappotto (esterno), che tiene calda la muratura.</p>`,
      },
      {
        id: 'superficiale', titolo: 'Verifica della condensa superficiale',
        html: r`
<p>La temperatura della superficie interna deve stare sopra la rugiada dell'aria interna. Con la parete in regime stazionario:</p>
\[q = \frac{t_i - t_e}{R_{tot}}\qquad t_{si} = t_i - \frac{q}{h_i}\]
<p>Poi si trova la rugiada dell'aria interna (dal diagramma, oppure calcolando \(p_v = UR\cdot p_{vs}(t_i)\) e cercando la temperatura con \(p_{vs} = p_v\)). Se \(t_{si} \lt t_r\) c'è condensa.</p>
<h4>Temperatura superficiale di sicurezza e trasmittanza massima</h4>
<p>Per stare tranquilli si chiede almeno 1 °C di margine: \(t_{spf} = t_r + 1\). Da \(t_{si} \ge t_{spf}\) segue la trasmittanza massima ammessa:</p>
\[U_{max} = h_i\,\frac{t_i - t_{spf}}{t_i - t_e}\]
<p>con \(h_i = 8\) W/m²K per pareti verticali, 9 W/m²K per superfici orizzontali con flusso verso l'alto. Più la parete è isolata (U bassa), più la superficie interna è calda.</p>
<p class="nota">I punti critici sono i <b>ponti termici</b> e i vetri: lì \(t_{si}\) è più bassa che nel resto della parete. È lì che compare la muffa.</p>`,
      },
      {
        id: 'glaser', titolo: 'Condensa interstiziale: metodo di Glaser',
        html: r`
<p>Il <b>metodo di Glaser</b> verifica che in ogni punto della parete la pressione di vapore resti sotto quella di saturazione: \(p_v \lt p_{vs}\).</p>
<ol>
<li><b>Fenomeno termico</b>: \(R_{tot}\), \(q = \Delta t/R_{tot}\), poi le temperature alle interfacce, togliendo strato per strato: \(t_{si} = t_i - q/h_i\), \(t_1 = t_{si} - q\,s_1/\lambda_1\), …</li>
<li><b>Pressioni di vapore</b> nei due ambienti: \(p_{v,i} = UR_i\cdot p_{vs}(t_i)\), \(p_{v,e} = UR_e\cdot p_{vs}(t_e)\).</li>
<li><b>Fenomeno igrometrico</b>: \(R_v = \sum s/\pi\), \(g_v = (p_{v,i} - p_{v,e})/R_v\), poi le pressioni alle interfacce: \(p_1 = p_{v,i} - g_v\,s_1/\pi_1\), …</li>
<li><b>Saturazione</b>: per ogni interfaccia \(p_{vs}(t_k)\) con la formula esponenziale.</li>
<li><b>Confronto</b>: se \(p_{vs}(t_k) \ge p_k\) OK; se \(p_{vs}(t_k) \lt p_k\) condensa interstiziale in quel punto.</li>
</ol>
<p>Nel grafico (ascissa = resistenza al vapore) la \(p_v\) è una spezzata che scende da dentro a fuori; la \(p_{vs}\) segue le temperature. Se le due linee si toccano, c'è condensa.</p>
<p class="nota">Regola pratica: gli strati devono essere <b>sempre più permeabili andando verso l'esterno</b> (freddo). Uno strato poco permeabile sul lato freddo (intonaco cementizio, guaina) blocca il vapore proprio dove la parete è fredda.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Nella formula di \(p_{vs}\) la temperatura va in <b>°C</b>, non in kelvin. E i coefficienti A, B, C cambiano sopra e sotto 0 °C.</li>
<li>UR va messa in forma decimale (60% → 0,6).</li>
<li>Nell'entalpia \(x\) va in <b>kg/kg</b>: 12 g/kg = 0,012.</li>
<li>La rugiada si legge in <b>orizzontale</b> sul diagramma (\(x\) costante), il bulbo umido lungo la retta di entalpia costante.</li>
<li>Per \(t_{si}\) si usa la resistenza <b>liminare interna</b> \(1/h_i\), non quella esterna.</li>
<li>Glaser: si confrontano \(p_v\) e \(p_{vs}\) <b>della stessa interfaccia</b>; non basta controllare le superfici.</li>
<li>Permeabilità dell'ordine di \(10^{-12}\): attenzione agli esponenti, \(R_v\) viene dell'ordine di \(10^{9}\)-\(10^{10}\).</li>
<li>Raffreddare non toglie vapore finché non si arriva alla rugiada: UR sale, \(x\) resta uguale.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  A["Aria umida<br/>aria secca + vapore"]:::base --> D["Dalton: p = p_as + p_v"]
  A --> PVS["Pressione di vapore saturo<br/>p_vs(t), cresce con t"]:::chiave
  PVS --> UR["Umidità relativa<br/>UR = p_v / p_vs"]
  A --> X["Umidità specifica x<br/>g vapore / kg aria secca"]
  X --> H["Entalpia<br/>h = 1,005 t + x(1,87 t + 2500)"]
  UR --> TR["Temperatura di rugiada<br/>p_vs(t_r) = p_v"]:::chiave
  A --> TBU["Bulbo umido e bulbo secco"]
  H --> DIA["Diagramma psicrometrico<br/>trasformazioni"]
  TR --> DIA
  TR --> CS["Condensa superficiale<br/>t_si contro t_r"]
  CS --> UM["U massima<br/>t_spf = t_r + 1"]
  A --> MIG["Migrazione del vapore<br/>R_v = Σ s/π"]
  MIG --> GL["Metodo di Glaser<br/>p_v contro p_vs alle interfacce"]:::chiave
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click A "#/arg/psicrometria/teoria/aria"
  click D "#/arg/psicrometria/teoria/aria"
  click PVS "#/arg/psicrometria/teoria/aria"
  click UR "#/arg/psicrometria/teoria/aria"
  click X "#/arg/psicrometria/teoria/aria"
  click H "#/arg/psicrometria/teoria/entalpia"
  click TR "#/arg/psicrometria/teoria/temperature"
  click TBU "#/arg/psicrometria/teoria/temperature"
  click DIA "#/arg/psicrometria/teoria/diagramma"
  click CS "#/arg/psicrometria/teoria/superficiale"
  click UM "#/arg/psicrometria/teoria/superficiale"
  click MIG "#/arg/psicrometria/teoria/vapore"
  click GL "#/arg/psicrometria/teoria/glaser"`,

    formule: [
      { nome: 'Legge di Dalton', tex: r`p_T = p_{as} + p_v`, simboli: 'pressioni parziali di aria secca e vapore', unita: 'Pa', memoria: true },
      { nome: 'Pressione di vapore saturo', tex: r`p_{vs} = e^{\left(\frac{A\,t}{B+t} + C\right)}`, simboli: r`\(t\) in °C; per \(t \gt 0\): A = 17,438, B = 239,78, C = 6,4147; per \(t \lt 0\): 22,376, 271,68, 6,4146`, unita: 'Pa', memoria: true },
      { nome: 'Umidità relativa', tex: r`UR = \frac{p_v}{p_{vs}}\quad\Rightarrow\quad p_v = UR\cdot p_{vs}`, simboli: 'UR in forma decimale', unita: '—', memoria: true },
      { nome: 'Umidità specifica', tex: r`x = \frac{m_v}{m_{as}}`, simboli: 'massa di vapore su massa di aria secca', unita: 'g/kg_as', memoria: true },
      { nome: 'Entalpia dell\'aria umida', tex: r`h = 1{,}005\,t + x\,(1{,}87\,t + 2500)`, simboli: r`\(t\) in °C, \(x\) in kg/kg`, unita: 'kJ/kg_as', memoria: true },
      { nome: 'Calore sensibile e latente', tex: r`Q_{sens} = \dot m\,c_p\,\Delta t\qquad Q_{lat} = \dot m\,\lambda\,\Delta x`, simboli: r`\(\lambda = 2500\) kJ/kg`, unita: 'kW', memoria: false },
      { nome: 'Resistenza al vapore', tex: r`R_v = \frac{1}{\beta_i} + \sum\frac{s_j}{\pi_j} + \frac{1}{\beta_e} \approx \sum\frac{s_j}{\pi_j}`, simboli: r`\(\pi\) permeabilità [kg/(m·s·Pa)]`, unita: 'm²·s·Pa/kg', memoria: true },
      { nome: 'Permeanza', tex: r`\Pi = \frac{1}{R_v}`, simboli: '', unita: 'kg/(m²·s·Pa)', memoria: true },
      { nome: 'Flusso di vapore', tex: r`g_v = \frac{p_{v,i} - p_{v,e}}{R_v}`, simboli: '', unita: 'kg/(m²·s)', memoria: true },
      { nome: 'Temperatura superficiale interna', tex: r`t_{si} = t_i - \frac{1}{h_i}\cdot\frac{t_i - t_e}{R_{tot}}`, simboli: r`\(h_i = 8\) W/m²K`, unita: '°C', memoria: true },
      { nome: 'Trasmittanza massima (condensa)', tex: r`U_{max} = h_i\,\frac{t_i - t_{spf}}{t_i - t_e}\qquad t_{spf} = t_r + 1`, simboli: r`\(t_{spf}\) temperatura superficiale di sicurezza`, unita: 'W/m²K', memoria: true },
      { nome: 'Glaser: interfaccia k', tex: r`t_k = t_i - q\Big(\tfrac{1}{h_i} + \sum_{j\le k}\tfrac{s_j}{\lambda_j}\Big)\qquad p_k = p_{v,i} - g_v\sum_{j\le k}\tfrac{s_j}{\pi_j}`, simboli: r`condensa se \(p_k \gt p_{vs}(t_k)\)`, unita: '°C · Pa', memoria: false },
    ],

    svolti: [
      {
        id: 'ps-s01', titolo: 'Lettura del diagramma psicrometrico', fonte: 'Esercitazione 6, n.1', tipo: 'Diagramma',
        testo: r`Date due proprietà dell'aria umida, leggi le altre sul diagramma psicrometrico:
<ol><li>\(h = 50\) kJ/kg, \(t_{bs} = 27\) °C → \(x\), UR</li>
<li>UR = 70%, \(t_{bs} = 20\) °C → \(x\), \(h\)</li>
<li>\(x = 12\) g/kg, \(t_{bs} = 25\) °C → UR, \(h\)</li>
<li>\(t_{bu} = 26\) °C, UR = 30% → \(x\), \(h\), \(t_{bs}\)</li>
<li>\(t_{bs} = 2\) °C, UR = 30% → \(x\), \(h\), \(t_{bu}\)</li></ol>`,
        passi: [
          { t: 'Metodo', h: r`Trova il punto all'incrocio delle due linee note (verticale per \(t_{bs}\), curva per UR, orizzontale per \(x\), retta inclinata per \(h\) e \(t_{bu}\)). Poi leggi: \(x\) andando in orizzontale a destra, \(h\) seguendo la retta inclinata fino alla scala delle entalpie.` },
          { t: '1 e 2', h: r`1) \(x \approx 9\) g/kg, UR ≈ 40%. 2) \(x \approx 10{,}25\) g/kg, \(h \approx 46\) kJ/kg.` },
          { t: '3', h: r`UR ≈ 60%, \(h \approx 56\) kJ/kg. Controllo con la formula: \(h = 1{,}005\cdot25 + 0{,}012\,(1{,}87\cdot25 + 2500) = 55{,}7\) kJ/kg ✓` },
          { t: '4 e 5', h: r`4) \(x \approx 15\) g/kg, \(h \approx 80\) kJ/kg, \(t_{bs} \approx 41{,}2\) °C (aria calda e secca: bulbo umido molto più basso del secco). 5) \(x \approx 1{,}3\) g/kg, \(h \approx 5\) kJ/kg, \(t_{bu} \approx -2{,}7\) °C.` },
        ],
        risultato: r`1) 9 g/kg, 40% · 2) 10,25 g/kg, 46 kJ/kg · 3) 60%, 56 kJ/kg · 4) 15 g/kg, 80 kJ/kg, 41,2 °C · 5) 1,3 g/kg, 5 kJ/kg, −2,7 °C`,
        nota: r`Le letture dal diagramma hanno un'incertezza di qualche percento. Per allenarti c'è il diagramma interattivo indicato nell'esercitazione: luigiserio.com/it/DiagrammaPsicrometrico.`,
        verifica: () => [
          ['x1', (50 - 1.005 * 27) / (1.87 * 27 + 2500) * 1000, 9, 0.01], ['UR1', pvDaX(8.96) / pvs(27), 0.40, 0.02],
          ['x2', xDaPv(0.7 * pvs(20)), 10.25, 0.01], ['h2', entalpia(20, 10.25), 46, 0.01],
          ['UR3', pvDaX(12) / pvs(25), 0.60, 0.02], ['h3', entalpia(25, 12), 56, 0.01],
          ['x5', xDaPv(0.3 * pvs(2)), 1.3, 0.02], ['h5', entalpia(2, 1.3), 5, 0.06],
        ],
      },
      {
        id: 'ps-s02', titolo: 'Pressione di vapore a 20 °C e 60%', fonte: 'Esercitazione 6, n.2', tipo: 'Pressione di vapore',
        testo: r`Determina la pressione parziale di vapore in un ambiente a 20 °C e UR 60%. Coefficienti: A = 17,438; B = 239,78; C = 6,4147.`,
        passi: [
          { t: 'Pressione di saturazione', h: r`\(p_{vs}(20) = e^{\left(\frac{17{,}438\cdot20}{239{,}78+20} + 6{,}4147\right)} = 2338{,}4\) Pa` },
          { t: 'Pressione di vapore', h: r`\(p_v = UR\cdot p_{vs} = 0{,}6\times2338{,}4 = 1403\) Pa` },
        ],
        risultato: r`\(p_v \approx 1403\) Pa`,
        verifica: () => [['pvs', pvs(20), 2338.4], ['pv', 0.6 * pvs(20), 1403.04]],
      },
      {
        id: 'ps-s03', titolo: 'Pressione di vapore a 5 °C e 20%', fonte: 'Esercitazione 6, n.3', tipo: 'Pressione di vapore',
        testo: r`Determina la pressione parziale di vapore in un ambiente a 5 °C e UR 20%. Coefficienti dati: A = 22,376; B = 271,68; C = 6,4146.`,
        passi: [
          { t: 'Pressione di saturazione', h: r`\(p_{vs} = e^{\left(\frac{22{,}376\cdot5}{271{,}68+5} + 6{,}4146\right)} = 915{,}04\) Pa` },
          { t: 'Pressione di vapore', h: r`\(p_v = 0{,}2\times915{,}04 = 183{,}0\) Pa` },
        ],
        risultato: r`\(p_v \approx 183\) Pa`,
        errata: r`Nel PDF la formula è scritta con \(C = 6{,}1446\), ma il risultato (915,04 Pa) è calcolato con <b>6,4146</b>, il valore del testo.<br>Attenzione anche ai coefficienti: il testo dà quelli per t &lt; 0 °C anche se t = 5 °C. Con quelli per t &gt; 0 (17,438; 239,78; 6,4147) si ottiene \(p_{vs} = 872\) Pa e \(p_v = 174\) Pa, che è il valore fisicamente corretto. All'esame usa i coefficienti che ti danno.`,
        verifica: () => [['pvs', Math.exp(22.376 * 5 / (271.68 + 5) + 6.4146), 915.04], ['pv', 0.2 * Math.exp(22.376 * 5 / (271.68 + 5) + 6.4146), 183.01], ['pvs corretto', pvs(5), 872]],
      },
      {
        id: 'ps-s04', titolo: 'Resistenza al vapore di una parete', fonte: 'Esercitazione 6, n.4', tipo: 'Vapore',
        testo: r`Parete (dall'esterno): intonaco 2 cm (\(\pi = 12\cdot10^{-12}\) kg/msPa), laterizio 20 cm (\(28\cdot10^{-12}\)), intonaco 2 cm (\(12\cdot10^{-12}\)). Calcola \(R_v\) trascurando \(\beta_i\) e \(\beta_e\).`,
        passi: [
          { t: 'Strato per strato', h: r`\(\dfrac{0{,}02}{12\cdot10^{-12}} = 1{,}667\cdot10^{9}\); \(\dfrac{0{,}20}{28\cdot10^{-12}} = 7{,}143\cdot10^{9}\); \(\dfrac{0{,}02}{12\cdot10^{-12}} = 1{,}667\cdot10^{9}\)` },
          { t: 'Somma', h: r`\(R_v = 1{,}047\cdot10^{10}\) m²·s·Pa/kg` },
        ],
        risultato: r`\(R_v \approx 10{,}5\cdot10^{9}\) m²·s·Pa/kg`,
        verifica: () => [['Rv', 0.02 / 12e-12 + 0.2 / 28e-12 + 0.02 / 12e-12, 1.047e10]],
      },
      {
        id: 'ps-s05', titolo: 'Permeanza di una parete a cinque strati', fonte: 'Esercitazione 6, n.5', tipo: 'Vapore',
        testo: r`Parete (dall'esterno): intonaco 1,5 cm (\(\pi = 12\cdot10^{-12}\)), laterizio 30 cm (\(28\cdot10^{-12}\)), lana di roccia 8 cm (\(150\cdot10^{-12}\)), tramezza in laterizio 8 cm (\(32\cdot10^{-12}\)), intonaco 1,5 cm (\(12\cdot10^{-12}\)). Calcola la permeanza \(\Pi\).`,
        passi: [
          { t: 'Resistenze', h: r`\(1{,}25\cdot10^{9} + 10{,}71\cdot10^{9} + 0{,}53\cdot10^{9} + 2{,}5\cdot10^{9} + 1{,}25\cdot10^{9} = 1{,}625\cdot10^{10}\) m²·s·Pa/kg` },
          { t: 'Permeanza', h: r`\(\Pi = 1/R_v = 6{,}155\cdot10^{-11} \approx 61{,}5\cdot10^{-12}\) kg/(m²·s·Pa). La lana di roccia, molto permeabile, pesa pochissimo; il laterizio da 30 cm fa quasi tutta la resistenza.` },
        ],
        risultato: r`\(\Pi \approx 61{,}5\cdot10^{-12}\) kg/(m²·s·Pa)`,
        verifica: () => { const R = 0.015 / 12e-12 + 0.3 / 28e-12 + 0.08 / 150e-12 + 0.08 / 32e-12 + 0.015 / 12e-12; return [['Rv', R, 1.625e10], ['Pi', 1 / R, 6.155e-11]]; },
      },
      {
        id: 'ps-s06', titolo: 'Dall\'umidità specifica alle temperature', fonte: 'Esercitazione 6, n.6', tipo: 'Diagramma',
        testo: r`Aria umida con UR = 40% e \(x = 17\) g/kg. Determina pressione di vapore, temperatura di bulbo secco, di bulbo umido e di rugiada (A = 17,438; B = 239,78; C = 6,4147).`,
        passi: [
          { t: 'Dal diagramma', h: r`Incrocio della curva UR 40% con l'orizzontale \(x = 17\): \(t_{bs} \approx 36\) °C. Lungo l'entalpia costante fino alla saturazione: \(t_{bu} \approx 24{,}8\) °C. In orizzontale a sinistra: \(t_r \approx 20{,}5\) °C.` },
          { t: 'Pressione di vapore', h: r`\(p_{vs}(36) = 5949\) Pa ⇒ \(p_v = 0{,}4\times5949 = 2380\) Pa` },
        ],
        risultato: r`\(p_v \approx 2380\) Pa · \(t_{bs} \approx 36\) °C · \(t_{bu} \approx 24{,}8\) °C · \(t_r \approx 20{,}5\) °C`,
        nota: r`Controllo fatto da noi con la formula \(x = 0{,}622\,p_v/(p - p_v)\), che non è nella dispensa: a 36 °C e 40% si ottiene \(x \approx 15\) g/kg, non 17. Con \(x = 17\) g/kg verrebbe \(t_{bs} \approx 38\) °C. La lettura a occhio sul diagramma può sbagliare di un paio di gradi: all'esame dichiara sempre come hai letto il punto.`,
        verifica: () => [['pvs36', pvs(36), 5949.34], ['pv', 0.4 * pvs(36), 2379.74], ['tr', rugiada(0.4 * pvs(36)), 20.5, 0.02]],
      },
      {
        id: 'ps-s07', titolo: 'Bulbo umido e rugiada da h e x', fonte: 'Esercitazione 6, n.7', tipo: 'Diagramma',
        testo: r`Aria con entalpia 20 kJ/kg e umidità specifica 3 g/kg. Determina la temperatura di bulbo umido e quella di rugiada.`,
        passi: [
          { t: 'Trova il punto', h: r`Incrocio della retta \(h = 20\) con l'orizzontale \(x = 3\). Controllo con la formula: \(t = \dfrac{20 - 0{,}003\cdot2500}{1{,}005 + 0{,}003\cdot1{,}87} = 12{,}4\) °C.` },
          { t: 'Bulbo umido', h: r`Lungo la retta di entalpia costante fino alla saturazione: \(t_{bu} \approx 5{,}7\) °C.` },
          { t: 'Rugiada', h: r`In orizzontale (x costante) fino alla saturazione: \(t_r \approx -2{,}8\) °C. Aria fredda e secca.` },
        ],
        risultato: r`\(t_{bu} \approx 5{,}7\) °C · \(t_r \approx -2{,}8\) °C`,
        verifica: () => [['tbs', (20 - 3 * 2.5) / (1.005 + 0.003 * 1.87), 12.37], ['tr', rugiada(pvDaX(3)), -2.8, 0.03]],
      },
      {
        id: 'ps-s08', titolo: 'Umidità specifica, entalpia e pressione di vapore', fonte: 'Esercitazione 6, n.8', tipo: 'Calcolo analitico',
        testo: r`Aria umida con 14,6 g di vapore per m³ di aria secca, \(t = 25\) °C, UR = 60%. Determina analiticamente \(x\), \(h\) e \(p_v\) (A = 17,438; B = 239,78; C = 6,4147).`,
        passi: [
          { t: 'Massa di aria secca', h: r`\(\rho_{as} = 1{,}225\) kg/m³ ⇒ in 1 m³ ci sono 1,225 kg di aria secca.` },
          { t: 'Umidità specifica', h: r`\(x = 14{,}6/1{,}225 = 11{,}9\) g/kg` },
          { t: 'Entalpia', h: r`\(h = 1{,}005\cdot25 + 0{,}0119\,(1{,}87\cdot25 + 2500) = 25{,}1 + 30{,}3 = 55{,}4\) kJ/kg` },
          { t: 'Pressione di vapore', h: r`\(p_{vs}(25) = 3169\) Pa ⇒ \(p_v = 0{,}6\times3169 = 1901\) Pa` },
        ],
        risultato: r`\(x = 11{,}9\) g/kg · \(h = 55{,}4\) kJ/kg · \(p_v = 1901\) Pa`,
        verifica: () => [['x', 14.6 / 1.225, 11.9], ['h', entalpia(25, 14.6 / 1.225), 55.4], ['pv', 0.6 * pvs(25), 1901.4]],
      },
      {
        id: 'ps-s09', titolo: 'Condensa superficiale: parete con poco isolante', fonte: 'Esercitazione 6, n.9', tipo: 'Condensa superficiale',
        testo: r`Interno 20 °C e UR 90%, esterno −10 °C. Parete (dall'esterno): intonaco 1,5 cm (\(\lambda = 0{,}90\)), mattoni 18 cm (0,72), isolante 3 cm (0,046), mattoni 6 cm (0,90), intonaco 1,5 cm (0,90). \(h_i = 8\), \(h_e = 23\) W/m²K. Calcola la temperatura superficiale interna, la temperatura di rugiada e verifica la condensa.`,
        passi: [
          { t: 'Resistenza totale', h: r`\(R = \tfrac18 + 0{,}017 + 0{,}25 + 0{,}652 + 0{,}067 + 0{,}017 + \tfrac1{23} = 1{,}171\) m²K/W` },
          { t: 'Flusso', h: r`\(q = 30/1{,}171 = 25{,}63\) W/m²` },
          { t: 'Superficie interna', h: r`\(t_{si} = 20 - 25{,}63/8 = 16{,}8\) °C` },
          { t: 'Rugiada e verifica', h: r`Dal diagramma (20 °C, 90%): \(t_r \approx 18\) °C. \(t_r \gt t_{si}\) ⇒ <b>condensa superficiale</b>. (Con la formula: \(p_v = 0{,}9\times2338 = 2105\) Pa ⇒ \(t_r = 18{,}3\) °C.)` },
        ],
        risultato: r`\(t_{si} = 16{,}8\) °C · \(t_r \approx 18\) °C · condensa: sì`,
        verifica: () => { const R = 1 / 8 + 0.015 / 0.9 + 0.18 / 0.72 + 0.03 / 0.046 + 0.06 / 0.9 + 0.015 / 0.9 + 1 / 23; return [['R', R, 1.171], ['q', 30 / R, 25.63], ['tsi', 20 - 30 / R / 8, 16.8], ['tr', rugiada(0.9 * pvs(20)), 18, 0.02]]; },
      },
      {
        id: 'ps-s10', titolo: 'Condensa superficiale: parete in poroton', fonte: 'Esercitazione 6, n.10', tipo: 'Condensa superficiale',
        testo: r`Interno 25 °C e UR 80%, esterno −2 °C. Parete (dall'esterno): intonaco 2 cm (\(\lambda = 0{,}70\)), isolante 3 cm (0,04), poroton 30 cm (0,18), intonaco 1 cm (0,35). \(h_i = 8\), \(h_e = 23\) W/m²K. Verifica la condensa superficiale.`,
        passi: [
          { t: 'Resistenza e flusso', h: r`\(R = 0{,}125 + 0{,}029 + 0{,}75 + 1{,}667 + 0{,}029 + 0{,}043 = 2{,}642\) m²K/W; \(q = 27/2{,}642 = 10{,}22\) W/m²` },
          { t: 'Superficie interna', h: r`\(t_{si} = 25 - 10{,}22/8 = 23{,}7\) °C` },
          { t: 'Verifica', h: r`Dal diagramma (25 °C, 80%): \(t_r \approx 22\) °C (con la formula 21,3 °C). \(t_{si} \gt t_r\) ⇒ <b>nessuna condensa</b>, anche se con margine piccolo: l'umidità interna è molto alta.` },
        ],
        risultato: r`\(t_{si} = 23{,}7\) °C · \(t_r \approx 22\) °C · condensa: no`,
        verifica: () => { const R = 1 / 8 + 0.02 / 0.7 + 0.03 / 0.04 + 0.3 / 0.18 + 0.01 / 0.35 + 1 / 23; return [['R', R, 2.642], ['q', 27 / R, 10.22], ['tsi', 25 - 27 / R / 8, 23.7], ['tr', rugiada(0.8 * pvs(25)), 21.3, 0.01]]; },
      },
      {
        id: 'ps-s11', titolo: 'Verifica di Glaser di una parete perimetrale', fonte: 'Esercitazione 6, n.11', tipo: 'Glaser',
        testo: r`Parete (dall'interno): intonaco 1,5 cm (\(\lambda = 1{,}40\), \(\pi = 6{,}43\cdot10^{-12}\)), poroton 25 cm (\(C = 0{,}909\) W/m²K, \(\pi = 12{,}87\cdot10^{-12}\)), lana di roccia 8 cm (0,035; \(148{,}5\cdot10^{-12}\)), intonaco esterno 1,5 cm (1,4; \(6{,}43\cdot10^{-12}\)). Interno 20 °C e UR 50%, esterno 1 °C e UR 90%. \(h_i = 8\), \(h_e = 23\) W/m²K. Esegui la verifica di Glaser.`,
        passi: [
          { t: '1. Fenomeno termico', h: r`\(R = \tfrac18 + \tfrac{0{,}015}{1{,}4} + \tfrac{1}{0{,}909} + \tfrac{0{,}08}{0{,}035} + \tfrac{0{,}015}{1{,}4} + \tfrac1{23} = 3{,}576\) m²K/W. Il poroton è dato con la conduttanza C, quindi entra come \(1/C\).<br>\(q = 19/3{,}576 = 5{,}31\) W/m²` },
          { t: '2. Temperature alle interfacce', h: r`\(t_{si} = 20 - 5{,}31/8 = 19{,}34\) °C<br>\(t_1 = 19{,}28\) °C (intonaco/poroton) · \(t_2 = 13{,}43\) °C (poroton/lana) · \(t_3 = 1{,}29\) °C (lana/intonaco) · \(t_{se} = 1{,}23\) °C` },
          { t: '3. Pressioni di vapore ai lati', h: r`\(p_{v,i} = 0{,}5\times2338{,}4 = 1169{,}2\) Pa; \(p_{v,e} = 0{,}9\times656{,}6 = 591{,}0\) Pa` },
          { t: '4. Flusso di vapore', h: r`\(R_v = 2{,}33\cdot10^{9} + 19{,}43\cdot10^{9} + 0{,}54\cdot10^{9} + 2{,}33\cdot10^{9} = 2{,}463\cdot10^{10}\)<br>\(g_v = (1169{,}2 - 591{,}0)/2{,}463\cdot10^{10} = 2{,}348\cdot10^{-8}\) kg/(m²·s)` },
          { t: '5. Pressioni alle interfacce', h: r`\(p_1 = 1169{,}2 - g_v\cdot2{,}33\cdot10^{9} = 1114{,}4\) Pa · \(p_2 = 658\) Pa · \(p_3 = 645\) Pa` },
          { t: '6. Confronto', h: r`<table class="tab"><tr><th>Interfaccia</th><th>t [°C]</th><th>p_vs [Pa]</th><th>p_v [Pa]</th><th>Esito</th></tr>
<tr><td>1</td><td>19,28</td><td>2236</td><td>1114</td><td>OK</td></tr>
<tr><td>2</td><td>13,43</td><td>1541</td><td>658</td><td>OK</td></tr>
<tr><td>3</td><td>1,29</td><td>671</td><td>645</td><td>OK (di poco)</td></tr></table>
Nessuna condensa interstiziale. Verifica superficiale: \(t_r\) interna 9,3 °C contro \(t_{si}\) 19,3 °C; \(t_r\) esterna −0,4 °C contro \(t_{se}\) 1,2 °C: nessuna condensa.` },
        ],
        risultato: r`\(p_v\): 1114 · 658 · 645 Pa; \(p_{vs}\): 2236 · 1541 · 671 Pa ⇒ nessuna condensa interstiziale`,
        nota: r`L'interfaccia 3 passa per soli 26 Pa: l'intonaco esterno poco permeabile sul lato freddo è il punto debole. Nel PDF la seconda pressione è 657,9 Pa perché nel flusso è usato 590,2 Pa al posto di 590,97: differenza trascurabile.`,
        verifica: () => [['R', G11.R, 3.576], ['q', G11.q, 5.31], ['tsi', G11.T[0], 19.336], ['t1', G11.T[1], 19.28], ['t2', G11.T[2], 13.44], ['t3', G11.T[3], 1.30, 0.02],
          ['Rv', G11.Rv, 2.463e10], ['gv', G11.gv, 2.348e-8], ['p1', G11.p[0], 1114.38], ['p2', G11.p[1], 657.89], ['p3', G11.p[2], 645.23],
          ['pvs1', pvs(G11.T[1]), 2236.1], ['pvs2', pvs(G11.T[2]), 1541.1], ['pvs3', pvs(G11.T[3]), 670.97]],
      },
    ],

    facsimili: [
      {
        id: 'ps-f01', titolo: 'Condensa superficiale e trasmittanza massima', tipo: 'Condensa superficiale',
        testo: r`Una camera da letto è a 20 °C e UR 65%; esterno −5 °C. La parete ha \(U = 1{,}1\) W/m²K, \(h_i = 8\) W/m²K.
<ol type="a"><li>Calcola la temperatura di rugiada dell'aria interna.</li><li>Calcola \(t_{si}\) e verifica la condensa superficiale.</li><li>Quale trasmittanza massima garantisce 1 °C di margine?</li></ol>`,
        suggerimento: r`\(p_v = UR\cdot p_{vs}(20)\); la rugiada è la temperatura con \(p_{vs} = p_v\) (diagramma o formula invertita). \(q = U\,\Delta t\).`,
        passi: [
          { t: 'a) Rugiada', h: r`\(p_v = 0{,}65\times2338{,}4 = 1520\) Pa ⇒ \(t_r \approx 13{,}2\) °C` },
          { t: 'b) Superficie', h: r`\(q = 1{,}1\times25 = 27{,}5\) W/m²; \(t_{si} = 20 - 27{,}5/8 = 16{,}6\) °C &gt; 13,2 °C ⇒ niente condensa sulla parete corrente.` },
          { t: 'c) U massima', h: r`\(t_{spf} = 14{,}2\) °C; \(U_{max} = 8\,\dfrac{20 - 14{,}2}{25} = 1{,}85\) W/m²K. La parete va bene; un ponte termico con U locale molto più alta no.` },
        ],
        risultato: r`\(t_r \approx 13{,}2\) °C · \(t_{si} = 16{,}6\) °C, nessuna condensa · \(U_{max} \approx 1{,}85\) W/m²K`,
        verifica: () => { const tr = rugiada(0.65 * pvs(20)); return [['pv', 0.65 * pvs(20), 1520], ['tr', tr, 13.2], ['tsi', 20 - 27.5 / 8, 16.56], ['Umax', 8 * (20 - tr - 1) / 25, 1.85]]; },
      },
      {
        id: 'ps-f02', titolo: 'Glaser con isolante sul lato interno', tipo: 'Glaser',
        testo: r`Parete (dall'interno): cartongesso 1,25 cm (\(\lambda = 0{,}21\), \(\pi = 20\cdot10^{-12}\)), lana di roccia 6 cm (0,035; \(150\cdot10^{-12}\)), mattone pieno 25 cm (0,70; \(25\cdot10^{-12}\)), intonaco cementizio 2 cm (1,0; \(8\cdot10^{-12}\)). Interno 20 °C e UR 60%, esterno 0 °C e UR 80%. \(h_i = 8\), \(h_e = 23\) W/m²K.
<ol type="a"><li>Calcola le temperature alle interfacce.</li><li>Calcola le pressioni di vapore alle interfacce.</li><li>C'è condensa interstiziale? Dove? Come la eviteresti?</li></ol>`,
        suggerimento: r`Stessa procedura dell'Esercitazione 6 n.11. Guarda l'interfaccia tra lana e mattone: è fredda, e il vapore ci arriva quasi senza ostacoli.`,
        passi: [
          { t: 'a) Temperature', h: r`\(R = 0{,}125 + 0{,}060 + 1{,}714 + 0{,}357 + 0{,}020 + 0{,}043 = 2{,}319\); \(q = 20/2{,}319 = 8{,}62\) W/m²<br>\(t_{si} = 18{,}9\) · \(t_1 = 18{,}4\) · \(t_2 = 3{,}6\) · \(t_3 = 0{,}55\) °C` },
          { t: 'b) Pressioni', h: r`\(p_{v,i} = 0{,}6\times2338 = 1403\) Pa; \(p_{v,e} = 0{,}8\times610{,}8 = 488{,}6\) Pa<br>\(R_v = (0{,}625 + 0{,}4 + 10 + 2{,}5)\cdot10^{9} = 1{,}35\cdot10^{10}\); \(g_v = 6{,}76\cdot10^{-8}\) kg/(m²s)<br>\(p_1 = 1361\) · \(p_2 = 1334\) · \(p_3 = 658\) Pa` },
          { t: 'c) Confronto', h: r`Interfaccia 1: \(p_{vs} = 2118 \gt 1361\) OK. Interfaccia 2 (lana/mattone): \(p_{vs}(3{,}6) = 792 \lt 1334\) ⇒ <b>condensa</b>. Interfaccia 3: \(636 \lt 658\) ⇒ condensa (di poco).` },
          { t: 'c) Rimedi', h: r`Barriera al vapore sul lato caldo dell'isolante (tra cartongesso e lana), oppure spostare l'isolante all'esterno (cappotto) così la muratura resta calda; evitare l'intonaco cementizio poco permeabile sul lato freddo.` },
        ],
        risultato: r`Condensa all'interfaccia lana/mattone (1334 Pa contro 792 Pa) e, di poco, sotto l'intonaco esterno`,
        verifica: () => [['R', F2.R, 2.319], ['t2', F2.T[2], 3.63], ['p2', F2.p[2], 1333.7], ['pvs2', pvs(F2.T[2]), 792], ['p3', F2.p[3], 657.6], ['pvs3', pvs(F2.T[3]), 635.5]],
      },
      {
        id: 'ps-f03', titolo: 'Raffreddare l\'aria d\'estate', tipo: 'Diagramma',
        testo: r`Aria esterna a 32 °C con \(x = 18\) g/kg viene portata a 26 °C con \(x = 11\) g/kg.
<ol type="a"><li>Calcola le entalpie iniziale e finale.</li><li>Quanta acqua condensa per kg di aria secca?</li><li>Che calore bisogna togliere per 1000 kg/h di aria secca, in kW? Quanto ne è latente?</li></ol>`,
        suggerimento: r`\(h = 1{,}005t + x(1{,}87t + 2500)\) con \(x\) in kg/kg. La parte latente è \(\dot m\,\lambda\,\Delta x\).`,
        passi: [
          { t: 'a) Entalpie', h: r`\(h_1 = 32{,}16 + 0{,}018\,(59{,}84 + 2500) = 78{,}24\) kJ/kg; \(h_2 = 26{,}13 + 0{,}011\,(48{,}62 + 2500) = 54{,}17\) kJ/kg` },
          { t: 'b) Condensa', h: r`\(\Delta x = 7\) g per kg di aria secca` },
          { t: 'c) Potenze', h: r`\(\dot m = 1000/3600 = 0{,}278\) kg/s. Totale \(0{,}278\times(78{,}24 - 54{,}17) = 6{,}69\) kW. Latente \(0{,}278\times2500\times0{,}007 = 4{,}86\) kW: <b>più del 70%</b>. Deumidificare costa più che raffreddare.` },
        ],
        risultato: r`\(h_1 = 78{,}2\), \(h_2 = 54{,}2\) kJ/kg · 7 g/kg · 6,7 kW totali, di cui 4,9 kW latenti`,
        verifica: () => { const h1 = entalpia(32, 18), h2 = entalpia(26, 11), m = 1000 / 3600; return [['h1', h1, 78.24], ['h2', h2, 54.17], ['Q', m * (h1 - h2), 6.69], ['Qlat', m * 2500 * 0.007, 4.86]]; },
      },
    ],

    interattivi: [
      {
        id: 'ps-i01', titolo: 'Pressione di vapore e rugiada', tipo: 'Pressione di vapore',
        genera() { return { t: rnd(10, 35, 1), ur: scegli([30, 40, 50, 60, 70, 80, 90]) }; },
        testo: v => r`Aria a ${v.t} °C con UR = ${v.ur}%. Calcola la pressione di vapore saturo, la pressione di vapore e la temperatura di rugiada (A = 17,438; B = 239,78; C = 6,4147).`,
        risposte: v => { const s = pvs(v.t), p = s * v.ur / 100; return [
          { nome: 'p_vs', unita: 'Pa', calc: () => s },
          { nome: 'p_v', unita: 'Pa', calc: () => p },
          { nome: 'Temperatura di rugiada', unita: '°C', calc: () => rugiada(p), tolAbs: 0.5 },
        ]; },
        soluzione: v => { const s = pvs(v.t), p = s * v.ur / 100; return r`\(p_{vs} = e^{\left(\frac{17{,}438\cdot${v.t}}{239{,}78 + ${v.t}} + 6{,}4147\right)} = ${fmt(s, 1)}\) Pa<br>\(p_v = ${fmt(v.ur / 100)} \times ${fmt(s, 1)} = ${fmt(p, 1)}\) Pa<br>Rugiada: la temperatura con \(p_{vs} = ${fmt(p, 1)}\) Pa ⇒ \(t_r = ${fmt(rugiada(p), 1)}\) °C (dal diagramma, o invertendo la formula: \(t = \frac{B\,L}{A - L}\) con \(L = \ln p_v - C\)).`; },
      },
      {
        id: 'ps-i02', titolo: 'Entalpia dell\'aria umida', tipo: 'Entalpia',
        genera() { return { t: rnd(0, 35, 1), x: rnd(3, 18, 0.5) }; },
        testo: v => r`Aria a ${v.t} °C con umidità specifica ${fmt(v.x)} g/kg. Calcola l'entalpia specifica.`,
        risposte: v => [{ nome: 'Entalpia h', unita: 'kJ/kg', calc: () => entalpia(v.t, v.x) }],
        soluzione: v => r`\(h = 1{,}005\cdot${v.t} + ${fmt(v.x / 1000, 4)}\,(1{,}87\cdot${v.t} + 2500) = ${fmt(1.005 * v.t, 2)} + ${fmt(v.x / 1000 * (1.87 * v.t + 2500), 2)} = ${fmt(entalpia(v.t, v.x), 2)}\) kJ/kg. Ricorda: \(x\) in kg/kg.`,
      },
      {
        id: 'ps-i03', titolo: 'Resistenza al vapore e permeanza', tipo: 'Vapore',
        genera() { return { s1: rnd(1, 2, 0.5), p1: scegli([8, 12, 18]), s2: rnd(20, 35, 5), p2: scegli([12, 20, 28]), s3: rnd(4, 12, 2), p3: scegli([4, 50, 150]) }; },
        testo: v => r`Parete con tre strati: intonaco ${fmt(v.s1)} cm (\(\pi = ${v.p1}\cdot10^{-12}\)), muratura ${v.s2} cm (\(${v.p2}\cdot10^{-12}\)), isolante ${v.s3} cm (\(${v.p3}\cdot10^{-12}\)) kg/(m·s·Pa). Calcola \(R_v\) (in \(10^{9}\) m²·s·Pa/kg) e la permeanza (in \(10^{-12}\) kg/(m²·s·Pa)), trascurando \(\beta\).`,
        risposte: v => { const R = (v.s1 / 100) / v.p1 + (v.s2 / 100) / v.p2 + (v.s3 / 100) / v.p3; return [
          { nome: 'R_v', unita: '·10⁹ m²sPa/kg', calc: () => R * 1000 },
          { nome: 'Permeanza Π', unita: '·10⁻¹² kg/(m²sPa)', calc: () => 1 / R },
        ]; },
        soluzione: v => { const a = (v.s1 / 100) / v.p1 * 1000, b = (v.s2 / 100) / v.p2 * 1000, c = (v.s3 / 100) / v.p3 * 1000, R = a + b + c; return r`\(R_v = ${fmt(a, 3)} + ${fmt(b, 3)} + ${fmt(c, 3)} = ${fmt(R, 3)}\cdot10^{9}\) m²·s·Pa/kg<br>\(\Pi = 1/R_v = ${fmt(1000 / R, 2)}\cdot10^{-12}\) kg/(m²·s·Pa)`; },
      },
      {
        id: 'ps-i04', titolo: 'Verifica di condensa superficiale', tipo: 'Condensa superficiale',
        genera() { return { ti: scegli([20, 22, 24]), ur: scegli([50, 60, 70, 80]), te: rnd(-8, 4, 1), R: rnd(0.4, 3, 0.1) }; },
        testo: v => r`Interno ${v.ti} °C e UR ${v.ur}%, esterno ${v.te} °C. La parete ha \(R_{tot} = ${fmt(v.R)}\) m²K/W, \(h_i = 8\) W/m²K. Calcola \(t_{si}\) e la temperatura di rugiada: c'è condensa?`,
        risposte: v => [
          { nome: 'Temperatura superficiale t_si', unita: '°C', calc: () => v.ti - (v.ti - v.te) / v.R / 8, tolAbs: 0.2 },
          { nome: 'Temperatura di rugiada', unita: '°C', calc: () => rugiada(v.ur / 100 * pvs(v.ti)), tolAbs: 0.5 },
        ],
        soluzione: v => { const q = (v.ti - v.te) / v.R, tsi = v.ti - q / 8, tr = rugiada(v.ur / 100 * pvs(v.ti)); return r`\(q = ${v.ti - v.te}/${fmt(v.R)} = ${fmt(q, 2)}\) W/m²; \(t_{si} = ${v.ti} - ${fmt(q, 2)}/8 = ${fmt(tsi, 1)}\) °C<br>\(p_v = ${fmt(v.ur / 100)}\times${fmt(pvs(v.ti), 0)} = ${fmt(v.ur / 100 * pvs(v.ti), 0)}\) Pa ⇒ \(t_r = ${fmt(tr, 1)}\) °C<br>${tsi < tr ? '<b>Condensa</b>: la superficie è più fredda della rugiada.' : (tsi < tr + 1 ? 'Niente condensa, ma con meno di 1 °C di margine: non rispetta la temperatura di sicurezza.' : 'Nessuna condensa superficiale.')}`; },
      },
      {
        id: 'ps-i05', titolo: 'Trasmittanza massima contro la condensa', tipo: 'Condensa superficiale',
        genera() { return { ti: 20, ur: scegli([50, 55, 60, 65, 70]), te: rnd(-10, 0, 1) }; },
        testo: v => r`Ambiente a ${v.ti} °C e UR ${v.ur}%, esterno di progetto ${v.te} °C, \(h_i = 8\) W/m²K. Calcola la rugiada, la temperatura superficiale di sicurezza e la trasmittanza massima della parete.`,
        risposte: v => { const tr = rugiada(v.ur / 100 * pvs(v.ti)); return [
          { nome: 'Temperatura di rugiada', unita: '°C', calc: () => tr, tolAbs: 0.5 },
          { nome: 'Temperatura t_spf', unita: '°C', calc: () => tr + 1, tolAbs: 0.5 },
          { nome: 'U massima', unita: 'W/m²K', calc: () => 8 * (v.ti - tr - 1) / (v.ti - v.te), tol: 0.05 },
        ]; },
        soluzione: v => { const tr = rugiada(v.ur / 100 * pvs(v.ti)); return r`\(p_v = ${fmt(v.ur / 100)}\times2338{,}4 = ${fmt(v.ur / 100 * pvs(v.ti), 0)}\) Pa ⇒ \(t_r = ${fmt(tr, 1)}\) °C<br>\(t_{spf} = t_r + 1 = ${fmt(tr + 1, 1)}\) °C<br>\(U_{max} = 8\cdot\dfrac{${v.ti} - ${fmt(tr + 1, 1)}}{${v.ti} - (${v.te})} = ${fmt(8 * (v.ti - tr - 1) / (v.ti - v.te), 2)}\) W/m²K`; },
      },
      {
        id: 'ps-i06', titolo: 'Flusso di vapore e pressione all\'interfaccia', tipo: 'Glaser',
        genera() { return { ur: scegli([50, 60, 70]), te: scegli([0, 2, 5]), ure: scegli([70, 80, 90]), s1: rnd(10, 30, 5), p1: scegli([15, 20, 28]), s2: rnd(4, 12, 2), p2: scegli([5, 50, 150]) }; },
        testo: v => r`Parete a due strati (dall'interno): muratura ${v.s1} cm (\(\pi = ${v.p1}\cdot10^{-12}\)) e isolante ${v.s2} cm (\(${v.p2}\cdot10^{-12}\)) kg/(m·s·Pa). Interno 20 °C e UR ${v.ur}%, esterno ${v.te} °C e UR ${v.ure}%. Calcola \(p_{v,i}\), \(p_{v,e}\), il flusso di vapore (in \(10^{-8}\) kg/(m²s)) e la pressione all'interfaccia.`,
        risposte: v => { const pi = v.ur / 100 * pvs(20), pe = v.ure / 100 * pvs(v.te), r1 = v.s1 / 100 / (v.p1 * 1e-12), r2 = v.s2 / 100 / (v.p2 * 1e-12), g = (pi - pe) / (r1 + r2); return [
          { nome: 'p_v interna', unita: 'Pa', calc: () => pi },
          { nome: 'p_v esterna', unita: 'Pa', calc: () => pe },
          { nome: 'Flusso g_v', unita: '·10⁻⁸ kg/(m²s)', calc: () => g * 1e8 },
          { nome: 'p_v interfaccia', unita: 'Pa', calc: () => pi - g * r1 },
        ]; },
        soluzione: v => { const pi = v.ur / 100 * pvs(20), pe = v.ure / 100 * pvs(v.te), r1 = v.s1 / 100 / (v.p1 * 1e-12), r2 = v.s2 / 100 / (v.p2 * 1e-12), g = (pi - pe) / (r1 + r2); return r`\(p_{v,i} = ${fmt(v.ur / 100)}\times2338{,}4 = ${fmt(pi, 1)}\) Pa; \(p_{v,e} = ${fmt(v.ure / 100)}\times${fmt(pvs(v.te), 1)} = ${fmt(pe, 1)}\) Pa<br>\(R_1 = ${fmt(r1 / 1e9, 3)}\cdot10^9\), \(R_2 = ${fmt(r2 / 1e9, 3)}\cdot10^9\) m²sPa/kg<br>\(g_v = ${fmt(pi - pe, 1)}/${fmt((r1 + r2) / 1e9, 3)}\cdot10^9 = ${fmt(g * 1e8, 3)}\cdot10^{-8}\) kg/(m²s)<br>\(p_1 = ${fmt(pi, 1)} - g_v R_1 = ${fmt(pi - g * r1, 1)}\) Pa`; },
      },
    ],

    quiz: [
      { id: 'ps-q01', d: 'Se raffreddo aria umida senza togliere vapore, l\'umidità relativa:', o: ['aumenta', 'diminuisce', 'resta uguale', 'diventa zero'], c: 0, s: 'p_v resta uguale ma p_vs scende con la temperatura.' },
      { id: 'ps-q02', d: 'Se riscaldo aria umida senza aggiungere vapore, l\'umidità specifica x:', o: ['resta uguale', 'aumenta', 'diminuisce', 'raddoppia'], c: 0, s: 'x è il rapporto fra masse: cambia solo se aggiungo o tolgo vapore.' },
      { id: 'ps-q03', d: 'La temperatura di rugiada è quella a cui:', o: ['inizia la condensazione raffreddando a x costante', 'l\'acqua bolle', 'il bulbo umido eguaglia il secco', 'l\'umidità relativa è 50%'], c: 0, s: 'A x costante p_v non cambia: si condensa quando p_vs(t) = p_v.' },
      { id: 'ps-q04', d: 'Quale relazione è sempre vera?', o: ['t_r ≤ t_bu ≤ t_bs', 't_bu ≤ t_r ≤ t_bs', 't_bs ≤ t_bu ≤ t_r', 't_r ≥ t_bs'], c: 0, s: 'Coincidono solo con aria satura.' },
      { id: 'ps-q05', d: 'Nella formula della pressione di vapore saturo la temperatura va espressa in:', o: ['°C', 'K', '°F', 'indifferentemente °C o K'], c: 0, s: 'È una formula empirica tarata in gradi Celsius.' },
      { id: 'ps-q06', d: 'Sul diagramma psicrometrico un riscaldamento sensibile è:', o: ['un tratto orizzontale verso destra', 'un tratto verticale verso l\'alto', 'un tratto lungo la curva di saturazione', 'un tratto obliquo verso il basso'], c: 0, s: 'Cambia solo t, x resta uguale.' },
      { id: 'ps-q07', d: 'Un condizionatore deumidifica perché:', o: ['porta l\'aria sotto la temperatura di rugiada', 'scalda l\'aria', 'aggiunge aria secca', 'aumenta la pressione'], c: 0, s: 'Il vapore in eccesso condensa sulla batteria fredda e viene scaricato.' },
      { id: 'ps-q08', d: 'La resistenza al vapore di uno strato è:', o: ['s/π', 'π/s', 's·π', 's/λ'], c: 0, s: 'Come R = s/λ per il calore, con la permeabilità π.' },
      { id: 'ps-q09', d: 'D\'inverno il vapore attraversa le pareti:', o: ['dall\'interno verso l\'esterno', 'dall\'esterno verso l\'interno', 'non le attraversa mai', 'solo se c\'è vento'], c: 0, s: 'Dentro p_v è più alta (aria calda e umida).' },
      { id: 'ps-q10', d: 'Per evitare la condensa interstiziale la barriera al vapore va messa:', o: ['sul lato caldo dell\'isolante', 'sul lato freddo dell\'isolante', 'all\'esterno dell\'intonaco', 'non serve mai'], c: 0, s: 'Deve fermare il vapore prima che arrivi alla zona fredda.' },
      { id: 'ps-q11', d: 'La temperatura superficiale di sicurezza vale:', o: ['t_r + 1 °C', 't_r − 1 °C', 't_i − 1 °C', 't_bu'], c: 0, s: 'Almeno 1 °C sopra la rugiada.' },
      { id: 'ps-q12', d: 'Nel metodo di Glaser c\'è condensa in un\'interfaccia se:', o: ['p_v > p_vs', 'p_v < p_vs', 't > t_r', 'il flusso di vapore è nullo'], c: 0, s: 'Il vapore presente supera il massimo possibile a quella temperatura.' },
      { id: 'ps-q13', d: 'Il bagno turco si tiene più freddo della sauna finlandese perché:', o: ['l\'umidità quasi satura impedisce di sudare via il calore', 'l\'acqua bolle a temperatura più bassa', 'la pressione è più alta', 'il vapore isola il corpo'], c: 0, s: 'Con UR 90-100% il sudore non evapora.' },
      { id: 'ps-q14', d: 'Nel raffrescamento estivo, rispetto al raffreddamento sensibile, deumidificare richiede:', o: ['in genere più energia', 'meno energia', 'la stessa energia', 'energia nulla'], c: 0, s: 'λ = 2500 kJ/kg: togliere pochi grammi di vapore pesa molto.' },
      { id: 'ps-q15', d: 'Dove compare più facilmente la muffa su una parete?', o: ['in corrispondenza dei ponti termici', 'al centro della parete isolata', 'sul lato esterno del cappotto', 'sul soffitto di un ambiente secco'], c: 0, s: 'Lì t_si è più bassa e scende sotto la rugiada.' },
    ],

    aperte: [
      {
        id: 'ps-a01', d: 'Definisci umidità relativa, umidità specifica e temperatura di rugiada e spiega come cambiano raffreddando l\'aria.',
        punti: ['UR = p_v/p_vs, x = m_v/m_as', 'p_vs cresce con t (formula esponenziale)', 'Raffreddando a x costante UR sale', 'Rugiada: UR = 100%, p_vs(t_r) = p_v', 'Sotto la rugiada il vapore condensa e x diminuisce'],
        modello: r`<p>L'<b>umidità relativa</b> è il rapporto tra il vapore presente e il massimo contenibile alla stessa temperatura: \(UR = p_v/p_{vs}\). L'<b>umidità specifica</b> è la massa di vapore per kg di aria secca, \(x = m_v/m_{as}\). La pressione di vapore saturo cresce con la temperatura, quindi se raffreddo l'aria senza togliere vapore \(x\) e \(p_v\) restano costanti mentre \(p_{vs}\) scende: UR aumenta. Quando UR arriva al 100%, cioè \(p_{vs}(t) = p_v\), si è alla <b>temperatura di rugiada</b>: raffreddando ancora il vapore in eccesso condensa e \(x\) diminuisce. Sul diagramma psicrometrico la rugiada si legge spostandosi in orizzontale verso sinistra fino alla curva di saturazione.</p>`,
      },
      {
        id: 'ps-a02', d: 'Descrivi il processo di raffreddamento con deumidificazione sul diagramma psicrometrico.',
        punti: ['Raffreddamento sensibile orizzontale fino alla saturazione', 'Raffreddamento lungo la curva di saturazione con condensa', 'Post-riscaldamento fino alla temperatura voluta', 'Calore = differenza di entalpia, sensibile + latente', 'La parte latente pesa di più'],
        modello: r`<p>L'aria esterna calda e umida viene prima raffreddata a \(x\) costante (tratto orizzontale verso sinistra) fino alla curva di saturazione, cioè fino alla rugiada. Continuando a raffreddare, il punto scende lungo la curva di saturazione: il vapore in eccesso condensa sulla batteria fredda e viene scaricato, quindi \(x\) diminuisce. Raggiunta l'umidità specifica voluta, l'aria è troppo fredda e satura, per cui si fa un <b>post-riscaldamento</b> sensibile (orizzontale a destra) fino alla temperatura di immissione. Il calore da togliere è \(\dot m\,\Delta h\), somma di una parte sensibile (\(\dot m c_p \Delta t\)) e di una latente (\(\dot m \lambda \Delta x\)); la parte latente è in genere la maggiore, per questo deumidificare è energivoro.</p>`,
      },
      {
        id: 'ps-a03', d: 'Che differenza c\'è tra condensa superficiale e interstiziale? Come si verificano?',
        punti: ['Superficiale: sulla faccia interna, visibile', 't_si = t_i − q/h_i contro t_r; t_spf = t_r + 1; U_max', 'Interstiziale: dentro la parete, nascosta, più pericolosa', 'Glaser: temperature e pressioni alle interfacce, p_v < p_vs', 'Rimedi: isolamento, barriera al vapore lato caldo, ventilazione'],
        modello: r`<p>La <b>condensa superficiale</b> si forma sulla faccia interna di pareti e vetri quando la loro temperatura scende sotto la rugiada dell'aria interna. Si verifica calcolando \(t_{si} = t_i - q/h_i\) e confrontandola con \(t_r\); si chiede un margine di 1 °C (\(t_{spf} = t_r + 1\)), da cui la trasmittanza massima \(U_{max} = h_i (t_i - t_{spf})/(t_i - t_e)\). La <b>condensa interstiziale</b> si forma dentro il pacchetto murario, dove il vapore che migra verso l'esterno trova strati freddi: è nascosta e più dannosa (bagna l'isolante, degrada i materiali). Si verifica con il <b>metodo di Glaser</b>: si calcolano temperature e pressioni di vapore alle interfacce in regime stazionario e si controlla che ovunque \(p_v \lt p_{vs}(t)\). Rimedi: isolare meglio (meglio a cappotto), mettere la barriera al vapore sul lato caldo, ventilare o deumidificare gli ambienti.</p>`,
      },
      {
        id: 'ps-a04', d: 'Spiega le fasi del metodo di Glaser.',
        punti: ['Regime stazionario, q = Δt/R_tot', 'Temperature alle interfacce', 'p_v interna ed esterna con UR · p_vs', 'g_v = Δp_v/R_v, pressioni alle interfacce', 'p_vs alle interfacce, confronto'],
        modello: r`<p>Il metodo di Glaser lavora in regime stazionario con le condizioni di progetto invernali. <b>1)</b> Si calcola la resistenza termica totale e il flusso \(q = (t_i - t_e)/R_{tot}\), poi la temperatura a ogni interfaccia togliendo, strato per strato, \(q \cdot R_j\). <b>2)</b> Si calcolano le pressioni di vapore nei due ambienti, \(p_v = UR \cdot p_{vs}(t)\). <b>3)</b> Con \(R_v = \sum s/\pi\) si trova il flusso di vapore \(g_v = (p_{v,i} - p_{v,e})/R_v\) e le pressioni alle interfacce, \(p_k = p_{v,i} - g_v \sum s/\pi\). <b>4)</b> Si calcola la pressione di saturazione a ogni interfaccia con la formula esponenziale. <b>5)</b> Si confronta: se \(p_k \le p_{vs}(t_k)\) non c'è condensa, altrimenti si forma condensa interstiziale in quel punto.</p>`,
      },
    ],

    flashcard: [
      { id: 'ps-c01', f: 'Pressione di vapore saturo', r: r`\(p_{vs} = e^{(At/(B+t) + C)}\), t in °C; per t &gt; 0: 17,438 · 239,78 · 6,4147` },
      { id: 'ps-c02', f: 'p_vs a 20 °C', r: '≈ 2338 Pa (a 25 °C ≈ 3169 Pa, a 0 °C ≈ 611 Pa)' },
      { id: 'ps-c03', f: 'Umidità relativa', r: r`\(UR = p_v/p_{vs}\)` },
      { id: 'ps-c04', f: 'Entalpia dell\'aria umida', r: r`\(h = 1{,}005t + x(1{,}87t + 2500)\) kJ/kg, x in kg/kg` },
      { id: 'ps-c05', f: 'Ordine delle temperature', r: r`\(t_r \le t_{bu} \le t_{bs}\)` },
      { id: 'ps-c06', f: 'Rugiada sul diagramma', r: 'In orizzontale verso sinistra fino alla saturazione (x costante)' },
      { id: 'ps-c07', f: 'Resistenza al vapore', r: r`\(R_v = \sum s/\pi\); permeanza \(\Pi = 1/R_v\)` },
      { id: 'ps-c08', f: 'Temperatura superficiale interna', r: r`\(t_{si} = t_i - q/h_i\), \(h_i = 8\) W/m²K` },
      { id: 'ps-c09', f: 'Trasmittanza massima', r: r`\(U_{max} = h_i(t_i - t_{spf})/(t_i - t_e)\), \(t_{spf} = t_r + 1\)` },
      { id: 'ps-c10', f: 'Condizione di Glaser', r: r`Nessuna condensa se \(p_v \le p_{vs}\) a ogni interfaccia` },
      { id: 'ps-c11', f: 'Barriera al vapore', r: 'Sul lato caldo (interno) dell\'isolante' },
      { id: 'ps-c12', f: 'Calore latente di vaporizzazione', r: 'λ ≈ 2500 kJ/kg' },
    ],
  };
})();
