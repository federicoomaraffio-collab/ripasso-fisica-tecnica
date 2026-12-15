// ARGOMENTO: Trasmissione del calore
// Fonti: appunti Lezione 2 (8/10/2026) e Esercitazione 3 (De Francesco).
// Le formule si scrivono in LaTeX tra \( ... \) (in riga) o \[ ... \] (a capo).
// String.raw (abbreviato r) evita di dover raddoppiare le barre "\".
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli, SIGMA } = FT.util;

  FT.contenuti.trasmissione = {
    // ------------------------------------------------------------------ TEORIA
    teoria: [
      {
        id: 'flusso', titolo: 'Calore, temperatura e flusso termico',
        html: r`
<p><b>Calore \(Q\)</b>: energia che si sposta quando c'è una differenza di temperatura. Si misura in J (oppure kWh, kcal: \(1\ \text{kcal} = 4186\ \text{J}\)).</p>
<p><b>Temperatura</b>: misura dello stato di agitazione delle molecole. \(T\,[\text{K}] = t\,[°\text{C}] + 273{,}15\).</p>
<p><b>Flusso termico \(\Phi\)</b>: calore trasferito nell'unità di tempo, quindi una <b>potenza</b>:</p>
\[\Phi = \frac{Q}{\tau}\quad [\text{W} = \text{J/s}]\]
<p>Esempio: 600 J in 60 s → \(\Phi = 10\ \text{W}\). Il calore dice <i>quanta</i> energia passa, il flusso <i>con quale rapidità</i>.</p>
<p><b>Flusso specifico</b> \(\varphi = \Phi / A\) [W/m²]: il flusso per ogni m² di superficie.</p>
<h4>Regime stazionario e regime dinamico</h4>
<ul>
<li><b>Stazionario</b>: le condizioni al contorno sono costanti, il flusso è costante e l'energia interna non varia. È una buona approssimazione dell'<b>inverno</b> (dentro 20 °C, fuori 0–6 °C: il flusso va sempre da dentro a fuori).</li>
<li><b>Dinamico</b>: le temperature variano nel tempo, il flusso cambia intensità e a volte verso. È il caso dell'<b>estate</b> (di giorno fuori 30 °C contro 26 °C dentro, di notte 23 °C: il flusso si inverte).</li>
</ul>`,
      },
      {
        id: 'meccanismi', titolo: 'I tre meccanismi',
        html: r`
<ul>
<li><b>Conduzione</b>: in solidi e fluidi in quiete, per contatto → postulato di <b>Fourier</b>.</li>
<li><b>Convezione</b>: in fluidi in moto, con trasporto di massa → legge di <b>Newton</b>.</li>
<li><b>Irraggiamento</b>: per onde elettromagnetiche, <b>anche nel vuoto</b> → legge di <b>Stefan-Boltzmann</b>.</li>
</ul>
<p>Conduzione e convezione hanno bisogno di un mezzo (sono forme di <i>diffusione</i>); l'irraggiamento no.</p>`,
      },
      {
        id: 'conduzione', titolo: 'Conduzione',
        html: r`
<p>Passaggio di energia tra due corpi a contatto a temperature diverse, <b>senza movimento di materia</b>. Esempio: il cucchiaio di acciaio scotta, quello di legno no.</p>
<p><b>Postulato di Fourier</b> (parete piana, regime stazionario):</p>
\[\Phi_{cond} = \frac{\lambda}{s}\,A\,(t_1 - t_2)\quad[\text{W}]\]
<ul>
<li>\(\lambda\) <b>conducibilità termica</b> [W/mK]: proprietà del <i>materiale</i>. Da 0,007 (gas pesanti) a 440 W/mK (argento). Calcestruzzo ≈ 2, isolanti ≈ 0,04.</li>
<li>\(s\) spessore [m] — il flusso è <b>inversamente proporzionale</b> allo spessore.</li>
<li>\(A\) superficie attraversata [m²], \(t_1 - t_2\) differenza di temperatura [°C o K].</li>
</ul>
<p><b>Conduttanza</b> \(C = \lambda/s\) [W/m²K]: capacità di condurre di uno <i>strato</i> di quello spessore.<br>
<b>Resistenza termica</b> \(R = s/\lambda\) [m²K/W]: capacità dello strato di opporsi al passaggio del calore. Analogia elettrica: flusso ↔ corrente, \(\Delta t\) ↔ differenza di potenziale.</p>
<h4>Parete multistrato</h4>
<p>Gli strati sono attraversati dallo stesso flusso, uno dopo l'altro: <b>le resistenze si sommano</b> (come resistenze elettriche in serie).</p>
\[\Phi = \frac{A\,(t_1-t_2)}{R_1+R_2+\dots+R_n} = \frac{A\,(t_1-t_2)}{\dfrac{s_1}{\lambda_1}+\dfrac{s_2}{\lambda_2}+\dots+\dfrac{s_n}{\lambda_n}}\]
<p>Uno strato dato con la sua <b>conduttanza</b> \(C\) (es. intercapedine d'aria) entra come \(R = 1/C\).</p>
<h4>Densità e conducibilità</h4>
<p>I materiali <b>più densi conducono di più</b> (acciaio, calcestruzzo, pietra). Quelli poco densi e porosi contengono <b>aria</b>, che è un isolante: per questo isolano. Il compito del progettista è <b>aumentare la resistenza</b> dell'involucro.</p>`,
      },
      {
        id: 'convezione', titolo: 'Convezione',
        html: r`
<p>Trasporto di energia <b>e di massa</b>: le molecole di un fluido si muovono. Avviene tra un solido e il fluido che lo lambisce (o tra fluidi). Il moto nasce dalle differenze di densità: caldo = meno denso, sale; freddo = più denso, scende.</p>
\[\Phi_{conv} = h_c\,A\,(t_p - t_a)\quad[\text{W}] \qquad R_{conv} = \frac{1}{h_c}\ [\text{m}^2\text{K/W}]\]
<p>\(h_c\) <b>coefficiente convettivo</b> [W/m²K]: contiene tutto ciò da cui dipende la convezione (Δt, velocità e direzione del fluido, densità, viscosità, forma e rugosità della superficie). \(t_p\) temperatura della superficie, \(t_a\) temperatura dell'aria.</p>
<ul>
<li><b>Naturale</b>: il moto è dovuto solo alle differenze di densità. Esempio: il <b>termosifone</b> (l'alone nero sopra non è condensa, è polvere trascinata dal moto convettivo).</li>
<li><b>Forzata</b>: il fluido è spinto da forze esterne (vento, ventilatori). Esempio: la <b>temperatura percepita</b> (wind chill), il rifugio esposto al vento che disperde di più.</li>
</ul>`,
      },
      {
        id: 'irraggiamento', titolo: 'Irraggiamento',
        html: r`
<p>Scambio per <b>onde elettromagnetiche</b>: non serve contatto né un mezzo (il Sole, il camino). Scalda solo le superfici che "si vedono".</p>
<h4>Assorbimento, trasmissione, riflessione</h4>
\[\alpha + \tau + \rho = 1\]
<p>Per un corpo <b>opaco</b> \(\tau = 0\), quindi \(\rho = 1 - \alpha\). Il vetro ha \(\tau\) alto; un muro ha \(\tau = 0\).</p>
<p><b>Colore</b>: intonaco bianco → riflette molto, assorbe poco (case greche). Nero opaco → assorbe moltissimo (guaine bituminose, asfalto: tetti fino a oltre 90 °C contro 40–45 °C di un tetto bianco).</p>
<h4>Corpo nero (Stefan-Boltzmann)</h4>
\[\Phi_n = \sigma\,A\,T^4 \qquad \sigma = 5{,}67\cdot10^{-8}\ \frac{\text{W}}{\text{m}^2\text{K}^4}\]
<p>Corpo ideale: assorbe tutto (\(\alpha = 1,\ \rho = 0,\ \tau = 0\)) e a parità di temperatura <b>emette il massimo</b>. <b>\(T\) va sempre in kelvin!</b></p>
<h4>Corpo grigio ed emissività</h4>
\[\Phi = \varepsilon\,\sigma\,A\,T^4 \qquad \varepsilon = \frac{\Phi}{\Phi_n}\]
<p>\(\varepsilon\) <b>emissività</b>: frazione di quanto emetterebbe un corpo nero alla stessa temperatura. <b>Kirchhoff</b>: per i materiali edilizi \(\varepsilon = \alpha\) (quello che assorbe lo riemette).</p>
<h4>Fattore di vista</h4>
<p>\(F_{12}\): frazione della radiazione che lascia la superficie 1 e arriva direttamente sulla 2 (\(0 \le F_{12} \le 1\)). Reciprocità: \(A_1F_{12} = A_2F_{21}\). Conta l'orientamento, non la distanza in sé.</p>
\[\Phi_{12} = A_1 F_{12}\,\sigma\,(T_1^4 - T_2^4)\quad\text{(corpi neri)}\]
<p>Tra corpi grigi la formula include le emissività: <b>non va ricordata a memoria</b>.</p>
<h4>Temperatura superficiale e comfort</h4>
<p>Vicino a una parete fredda si sente freddo anche con l'aria a 20 °C: il corpo scambia per irraggiamento con quella superficie. Arazzi nei castelli, finestrino dell'auto a 5 °C: conta la <b>temperatura delle superfici</b>.</p>`,
      },
      {
        id: 'adduzione', titolo: 'Adduzione',
        html: r`
<p>Per differenze di temperatura piccole (come negli edifici) l'irraggiamento si scrive come la convezione, con un coefficiente radiativo \(h_r\):</p>
\[\Phi_{irr} = h_r\,A\,(t_p - t_a)\]
<p><b>Adduzione = convezione + irraggiamento</b> su una faccia della parete, con coefficiente <b>adduttivo</b> \(h = h_c + h_r\):</p>
\[\Phi_a = h\,A\,(t_p - t_a) \qquad R = \frac{1}{h}\]
<p>Resistenze superficiali (UNI EN ISO 6946), in m²K/W:</p>
<table class="tab">
<tr><th></th><th>flusso ascendente</th><th>orizzontale</th><th>discendente</th></tr>
<tr><td>\(R_{si}\) interna</td><td>0,10</td><td>0,13</td><td>0,17</td></tr>
<tr><td>\(R_{se}\) esterna</td><td>0,04</td><td>0,04</td><td>0,04</td></tr>
</table>
<p class="nota">Negli appunti la tabella è segnata "da verificare sulle slide": in aula è stata solo accennata.</p>`,
      },
      {
        id: 'trasmittanza', titolo: 'Trasmittanza U (da sapere a memoria)',
        html: r`
<p>Tra due ambienti i tre meccanismi agiscono insieme (<b>trasmissione composta</b>). In regime stazionario lo <b>stesso flusso</b> attraversa:</p>
<ol>
<li>adduzione interna: \(\Phi = h_i A (t_i - t_{pi})\)</li>
<li>conduzione nella parete: \(\Phi = \frac{\lambda}{s} A (t_{pi} - t_{pe})\) ← il pezzo principale</li>
<li>adduzione esterna: \(\Phi = h_e A (t_{pe} - t_e)\)</li>
</ol>
<p>La <b>trasmittanza termica</b> \(U\) [W/m²K] riassume tutto in un numero:</p>
\[U = \frac{1}{R_{tot}} = \frac{1}{\dfrac{1}{h_i} + \sum\dfrac{s}{\lambda} + \sum\dfrac{1}{C} + \dfrac{1}{h_e}}\]
\[\boxed{\Phi = U\,A\,(t_i - t_e)}\]
<p>Il prof l'ha detto esplicitamente: <b>bisogna sapere cos'è la trasmittanza, come si calcola e come si usa per il flusso</b> (trasmittanza × superficie × differenza di temperatura). \(1/h_i\) e \(1/h_e\) si considerano fissi: i conti si giocano sugli \(s/\lambda\).</p>
<h4>Ordini di grandezza</h4>
<table class="tab">
<tr><th>Componente</th><th>U [W/m²K]</th></tr>
<tr><td>Muratura in sassi da 50 cm</td><td>1,8</td></tr>
<tr><td>Mattoni forati 30 cm + 10 cm di isolante</td><td>0,25</td></tr>
<tr><td>Vetro singolo</td><td>5</td></tr>
<tr><td>Doppio vetro basso-emissivo con argon</td><td>1</td></tr>
</table>
<p>U più alta = resistenza più bassa = più dispersione. La legge ("requisiti minimi") impone <b>U limite</b> per zona climatica: pareti verticali da 0,40 (zone A-B) a 0,26 W/m²K (zona F); coperture da 0,32 a 0,22.</p>
<h4>Temperature dentro la parete</h4>
<p>Noto il flusso specifico \(\varphi = \Phi/A\), la temperatura a un'interfaccia si trova sottraendo le resistenze che si incontrano partendo da un lato:</p>
\[t_x = t_i - \varphi \cdot \sum R_{\,(i \to x)}\]
<p>Il salto di temperatura in ogni strato è proporzionale alla sua resistenza: nell'isolante la temperatura "crolla".</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici all\'esame',
        html: r`
<ul class="errori">
<li><b>Stefan-Boltzmann con i °C</b>: la temperatura va elevata alla quarta <b>in kelvin</b>. Con i °C il risultato è sbagliato di ordini di grandezza.</li>
<li><b>Spessori in cm o mm</b>: in \(s/\lambda\) lo spessore va in <b>metri</b> (25 cm = 0,25 m; 250 mm = 0,25 m).</li>
<li><b>Differenze di temperatura</b>: \(\Delta t\) in °C e in K è lo stesso numero. Non serve convertire, ma attenzione ai dati in K (268,15 K = −5 °C).</li>
<li><b>φ contro Φ</b>: \(\varphi\) è per m² (W/m²), \(\Phi = \varphi \cdot A\) è il flusso totale (W).</li>
<li><b>Strato dato con C</b> (intercapedine): la sua resistenza è \(1/C\), non \(s/C\).</li>
<li><b>Ordine degli strati</b>: leggi bene se sono elencati "dall'esterno verso l'interno" o al contrario prima di calcolare le temperature.</li>
<li><b>Superficie di un solido</b>: un cubo di lato L ha \(A = 6L^2\), non \(L^2\).</li>
<li><b>Energia contro potenza</b>: \(Q = \Phi \cdot \tau\); con Φ in kW e τ in ore ottieni kWh.</li>
</ul>`,
      },
    ],

    // ------------------------------------------------------------------ MAPPA (Mermaid)
    mappa: r`flowchart TD
  Q["Calore Q [J]<br/>Flusso Φ = Q/τ [W]"]:::base
  Q --> COND["Conduzione<br/>Fourier: Φ = λ/s · A · Δt"]
  Q --> CONV["Convezione<br/>Newton: Φ = h_c · A · Δt"]
  Q --> IRR["Irraggiamento<br/>Stefan-Boltzmann: Φ = εσAT⁴"]
  COND --> RES["Resistenza R = s/λ<br/>Conduttanza C = λ/s"]
  RES --> MULTI["Multistrato:<br/>resistenze in serie si sommano"]
  CONV --> ADD["Adduzione<br/>h = h_c + h_r"]
  IRR --> NERO["Corpo nero<br/>α=1, ρ=0, τ=0"]
  IRR --> GRIGIO["Corpo grigio<br/>ε = Φ/Φn, Kirchhoff ε = α"]
  IRR --> ATR["α + τ + ρ = 1<br/>colore delle superfici"]
  GRIGIO --> ADD
  ADD --> U["Trasmittanza U = 1/R_tot<br/>Φ = U·A·Δt"]:::chiave
  MULTI --> U
  U --> TEMP["Temperature d'interfaccia<br/>t_x = t_i − φ·ΣR"]
  U --> LIM["U limite di legge<br/>per zona climatica"]
  U --> INV["→ Involucro opaco:<br/>ponti termici, massa, sfasamento"]:::poi
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  classDef poi fill:#f1f5f9,stroke:#94a3b8,stroke-dasharray:4,color:#1e2233
  click COND "#/arg/trasmissione/teoria/conduzione"
  click CONV "#/arg/trasmissione/teoria/convezione"
  click IRR "#/arg/trasmissione/teoria/irraggiamento"
  click ADD "#/arg/trasmissione/teoria/adduzione"
  click U "#/arg/trasmissione/teoria/trasmittanza"
  click TEMP "#/arg/trasmissione/teoria/trasmittanza"`,

    // ------------------------------------------------------------------ FORMULARIO
    formule: [
      { nome: 'Flusso termico', tex: r`\Phi = \frac{Q}{\tau}`, simboli: r`\(Q\) calore [J], \(\tau\) tempo [s]`, unita: 'W', memoria: true },
      { nome: 'Conduzione (Fourier)', tex: r`\Phi = \frac{\lambda}{s}\,A\,(t_1-t_2)`, simboli: r`\(\lambda\) conducibilità [W/mK], \(s\) spessore [m], \(A\) area [m²]`, unita: 'W', memoria: true },
      { nome: 'Resistenza e conduttanza di uno strato', tex: r`R = \frac{s}{\lambda} \qquad C = \frac{\lambda}{s} = \frac{1}{R}`, simboli: r`R [m²K/W], C [W/m²K]`, unita: 'm²K/W', memoria: true },
      { nome: 'Convezione (Newton)', tex: r`\Phi = h_c\,A\,(t_p - t_a)`, simboli: r`\(h_c\) coeff. convettivo [W/m²K], \(t_p\) superficie, \(t_a\) aria`, unita: 'W', memoria: true },
      { nome: 'Coefficienti radiativi', tex: r`\alpha + \tau + \rho = 1`, simboli: r`assorbimento, trasmissione, riflessione (opaco: \(\tau = 0\))`, unita: '—', memoria: true },
      { nome: 'Corpo nero (Stefan-Boltzmann)', tex: r`\Phi_n = \sigma A T^4`, simboli: r`\(\sigma = 5{,}67\cdot10^{-8}\) W/m²K⁴, \(T\) in <b>kelvin</b>`, unita: 'W', memoria: true },
      { nome: 'Corpo grigio ed emissività', tex: r`\Phi = \varepsilon\sigma A T^4 \qquad \varepsilon = \frac{\Phi}{\Phi_n} = \alpha`, simboli: r`\(\varepsilon\) emissività (Kirchhoff: \(\varepsilon = \alpha\))`, unita: 'W', memoria: true },
      { nome: 'Scambio tra corpi neri', tex: r`\Phi_{12} = A_1F_{12}\,\sigma\,(T_1^4-T_2^4)`, simboli: r`\(F_{12}\) fattore di vista; reciprocità \(A_1F_{12}=A_2F_{21}\)`, unita: 'W', memoria: false },
      { nome: 'Adduzione', tex: r`\Phi = h\,A\,(t_p-t_a) \qquad h = h_c + h_r`, simboli: r`\(R_{si}\) = 0,13 (orizz.), \(R_{se}\) = 0,04 m²K/W`, unita: 'W', memoria: true },
      { nome: 'Trasmittanza', tex: r`U = \frac{1}{\frac{1}{h_i} + \sum\frac{s}{\lambda} + \sum\frac{1}{C} + \frac{1}{h_e}}`, simboli: r`somma di tutte le resistenze in serie`, unita: 'W/m²K', memoria: true },
      { nome: 'Flusso attraverso un componente', tex: r`\Phi = U\,A\,(t_i - t_e)`, simboli: r`\(A\) superficie disperdente`, unita: 'W', memoria: true },
      { nome: 'Temperatura a un\'interfaccia', tex: r`t_x = t_i - \varphi \sum R_{(i\to x)} \qquad \varphi = \frac{\Phi}{A}`, simboli: r`somma delle resistenze dal lato interno fino al punto x`, unita: '°C', memoria: true },
      { nome: 'Energia in un intervallo di tempo', tex: r`Q = \Phi\cdot\tau`, simboli: r`Φ in kW e τ in h → Q in kWh`, unita: 'J o kWh', memoria: true },
    ],

    // ------------------------------------------------------------------ ESERCIZI SVOLTI (Esercitazione 3)
    svolti: [
      {
        id: 'tr-s01', titolo: 'Resistenza di una parete monostrato', fonte: 'Esercitazione 3, n. 1', tipo: 'Conduzione',
        testo: r`Calcolare la resistenza termica specifica di una parete in blocchi cavi con isolante, spessore 20 cm, conducibilità \(\lambda = 0{,}75\) W/mK.`,
        passi: [
          { t: 'Cosa chiede', h: r`La resistenza di uno strato omogeneo: \(R = s/\lambda\). Nessuna temperatura serve.` },
          { t: 'Unità', h: r`Lo spessore va in metri: \(s = 20\ \text{cm} = 0{,}20\ \text{m}\).` },
          { t: 'Calcolo', h: r`\[R = \frac{s}{\lambda} = \frac{0{,}20\ \text{m}}{0{,}75\ \text{W/mK}} = 0{,}267\ \frac{\text{m}^2\text{K}}{\text{W}}\]` },
        ],
        risultato: r`\(R = 0{,}267\) m²K/W (nel PDF 0,266, troncato)`,
        verifica: () => [['R', 0.20 / 0.75, 0.267]],
      },
      {
        id: 'tr-s02', titolo: 'Flusso specifico in una partizione in cartongesso', fonte: 'Esercitazione 3, n. 2', tipo: 'Conduzione',
        testo: r`Una partizione in cartongesso (spessore 2,5 cm, \(\lambda = 0{,}21\) W/mK) divide un ambiente a 20 °C da uno a 18 °C. Calcolare il flusso per conduzione per unità di superficie.`,
        passi: [
          { t: 'Cosa chiede', h: r`"Per unità di superficie" = flusso specifico \(\varphi\) [W/m²], cioè \(\Phi/A\). L'area non serve.` },
          { t: 'Formula', h: r`\[\varphi = \frac{t_1 - t_2}{s/\lambda}\]` },
          { t: 'Calcolo', h: r`\[R = \frac{0{,}025}{0{,}21} = 0{,}119\ \text{m}^2\text{K/W} \qquad \varphi = \frac{20 - 18}{0{,}119} = 16{,}8\ \text{W/m}^2\]
<p>Nota: \(\Delta t\) in K o in °C è lo stesso numero (2).</p>` },
        ],
        risultato: r`\(\varphi = 16{,}8\) W/m²`,
        verifica: () => [['phi', 2 / (0.025 / 0.21), 16.8]],
      },
      {
        id: 'tr-s03', titolo: 'Flusso attraverso una parete in cemento', fonte: 'Esercitazione 3, n. 3', tipo: 'Conduzione',
        testo: r`Parete in cemento di spessore 250 mm, \(\lambda = 0{,}9\) W/mK, dimensioni 5 × 3 m. Divide un ambiente interno a 20 °C dall'esterno a 268,15 K. Calcolare il flusso per conduzione.`,
        passi: [
          { t: 'Trappola sulle unità', h: r`Spessore: 250 mm = 0,25 m. Temperatura esterna: 268,15 K − 273,15 = <b>−5 °C</b>. Quindi \(\Delta t = 20 - (-5) = 25\) K.` },
          { t: 'Flusso specifico', h: r`\[\varphi = \frac{\Delta t}{s/\lambda} = \frac{25}{0{,}25/0{,}9} = \frac{25}{0{,}278} = 90\ \text{W/m}^2\]` },
          { t: 'Flusso totale', h: r`\(A = 5 \times 3 = 15\) m² \[\Phi = \varphi \cdot A = 90 \times 15 = 1350\ \text{W}\]
<p>Il PDF arrotonda R a 0,278 e ottiene 89,93 W/m² e 1348,9 W: la differenza è solo di arrotondamento.</p>` },
        ],
        risultato: r`\(\Phi \approx 1350\) W`,
        verifica: () => [['phi', 25 / (0.25 / 0.9), 90], ['Phi', 25 / (0.25 / 0.9) * 15, 1350]],
      },
      {
        id: 'tr-s04', titolo: 'Temperatura tra mattone e isolante', fonte: 'Esercitazione 3, n. 4', tipo: 'Temperature',
        testo: r`Muratura con blocco in laterizio <b>esterno</b> (25 cm, \(\lambda = 0{,}36\) W/mK) e strato di coibentazione (8 cm, \(\lambda = 0{,}04\) W/mK). Interno a 20 °C, esterno a 5 °C. Calcolare la temperatura dell'interfaccia tra mattone e isolante (solo conduzione).`,
        errata: r`Nel PDF il passaggio del flusso mostra \((-5 + 273{,}15)\) K, ma il testo dice <b>5 °C</b> e il risultato (5,57 W/m², 8,86 °C) è calcolato con 5 °C, cioè \(\Delta t = 15\) K. È un refuso nel passaggio, il risultato è giusto.`,
        passi: [
          { t: 'Disegna la parete', h: r`Il laterizio è all'esterno, quindi <b>l'isolante è verso l'interno</b>: esterno | laterizio | <i>interfaccia</i> | isolante | interno.` },
          { t: 'Resistenze', h: r`\[R_M = \frac{0{,}25}{0{,}36} = 0{,}694 \qquad R_{IS} = \frac{0{,}08}{0{,}04} = 2{,}000 \qquad \Sigma R = 2{,}694\ \frac{\text{m}^2\text{K}}{\text{W}}\]` },
          { t: 'Flusso specifico', h: r`\[\varphi = \frac{20 - 5}{2{,}694} = 5{,}57\ \text{W/m}^2\]` },
          { t: 'Temperatura all\'interfaccia', h: r`Parto dall'interno e "scendo" della caduta di temperatura nell'isolante: \[t_x = t_i - R_{IS}\,\varphi = 20 - 2{,}000 \times 5{,}57 = 8{,}87\ °\text{C}\]
<p>Controllo dall'altro lato: \(5 + 0{,}694 \times 5{,}57 = 8{,}87\) °C. ✔ L'isolante si "prende" 11 dei 15 gradi: è lui a fare il lavoro.</p>` },
        ],
        risultato: r`\(t_x \approx 8{,}87\) °C (PDF: 8,86 °C per arrotondamento)`,
        verifica: () => { const R = 0.25 / 0.36 + 0.08 / 0.04, f = 15 / R; return [['phi', f, 5.57], ['tx', 20 - 2 * f, 8.87, 0.005]]; },
      },
      {
        id: 'tr-s05', titolo: 'Profilo di temperatura in una parete a 5 strati', fonte: 'Esercitazione 3, n. 5', tipo: 'Temperature',
        testo: r`Parete (dall'esterno): a) intonaco esterno 2 cm, \(\lambda = 0{,}9\); b) blocchi cavi 0,25 m, \(\lambda = 1{,}10\); c) intercapedine d'aria 5 cm, \(C = 6{,}4\) W/m²K; d) coibentazione 3 cm, \(\lambda = 0{,}039\); e) intonaco interno 1,5 cm, \(\lambda = 0{,}9\) (λ in W/mK). Interno 20 °C, esterno 5 °C. Calcolare le temperature tra gli strati (solo conduzione) e disegnarne il profilo.`,
        passi: [
          { t: 'L\'intercapedine', h: r`È data con la <b>conduttanza</b> C, non con λ: \(R_3 = 1/C = 1/6{,}4 = 0{,}156\) m²K/W. Lo spessore non serve.` },
          { t: 'Resistenze', h: r`\(R_1 = 0{,}02/0{,}9 = 0{,}022\) · \(R_2 = 0{,}25/1{,}10 = 0{,}227\) · \(R_3 = 0{,}156\) · \(R_4 = 0{,}03/0{,}039 = 0{,}769\) · \(R_5 = 0{,}015/0{,}9 = 0{,}017\)
\[R_{tot} = 1{,}192\ \text{m}^2\text{K/W}\]` },
          { t: 'Flusso specifico', h: r`\[\varphi = \frac{20 - 5}{1{,}192} = 12{,}59\ \text{W/m}^2\]` },
          { t: 'Temperature', h: r`Dall'esterno, aggiungo ogni volta \(R_k\,\varphi\):
<table class="tab"><tr><th>Punto</th><th>t [°C]</th></tr>
<tr><td>superficie esterna</td><td>5,00</td></tr>
<tr><td>intonaco | blocchi</td><td>5,28</td></tr>
<tr><td>blocchi | intercapedine</td><td>8,14</td></tr>
<tr><td>intercapedine | isolante</td><td>10,11</td></tr>
<tr><td>isolante | intonaco int.</td><td>19,79</td></tr>
<tr><td>superficie interna</td><td>20,00</td></tr></table>
<p>Il salto più grande è nell'isolante (≈ 9,7 °C): resistenza più grande, caduta di temperatura più grande.</p>` },
        ],
        risultato: r`5,28 · 8,14 · 10,11 · 19,79 °C (PDF: 5,279 · 8,138 · 10,103 · 19,79)`,
        verifica: () => {
          const R = [0.02 / 0.9, 0.25 / 1.10, 1 / 6.4, 0.03 / 0.039, 0.015 / 0.9], f = 15 / R.reduce((a, b) => a + b);
          let t = 5; const ts = R.map(x => (t += x * f));
          return [['Rtot', R.reduce((a, b) => a + b), 1.192], ['phi', f, 12.59], ['t1', ts[0], 5.28, 0.003], ['t2', ts[1], 8.14, 0.003], ['t3', ts[2], 10.11, 0.003], ['t4', ts[3], 19.79, 0.003]];
        },
      },
      {
        id: 'tr-s06', titolo: 'Parete estiva e spessore d\'isolante per dimezzare il flusso', fonte: 'Esercitazione 3, n. 6', tipo: 'Conduzione',
        testo: r`Parete 5 × 4 m tra interno a 18 °C ed esterno a 303,15 K. Strati (dall'esterno): granito 2 cm, \(\lambda = 3{,}20\); calcestruzzo 100 mm, \(\lambda = 1{,}160\); isolante 7 cm, \(\lambda = 0{,}038\); calcestruzzo 200 mm, \(\lambda = 1{,}910\); intonaco 10 mm, \(\lambda = 0{,}700\) (W/mK). Calcolare il flusso, il profilo di temperatura e lo spessore d'isolante che <b>dimezza</b> il flusso.`,
        passi: [
          { t: 'Dati', h: r`Esterno: 303,15 K = <b>30 °C</b>: qui il flusso va da fuori a dentro (estate). \(\Delta t = 12\) K, \(A = 20\) m².` },
          { t: 'Resistenze', h: r`\(0{,}006 + 0{,}086 + 1{,}842 + 0{,}105 + 0{,}014\): \[R_{tot} = 2{,}054\ \text{m}^2\text{K/W}\]` },
          { t: 'Flusso', h: r`\[\varphi = \frac{12}{2{,}054} = 5{,}84\ \text{W/m}^2 \qquad \Phi = 5{,}84 \times 20 = 116{,}9\ \text{W}\]` },
          { t: 'Profilo', h: r`Dall'esterno tolgo \(R_k\varphi\): 30 → 29,96 → 29,46 → <b>18,70</b> → 18,08 → 18 °C. Quasi tutto il salto è nell'isolante.` },
          { t: 'Dimezzare il flusso', h: r`Flusso dimezzato con lo stesso \(\Delta t\) ⇒ <b>resistenza totale raddoppiata</b>: \(R'_{tot} = 2 \times 2{,}054 = 4{,}107\). Le altre resistenze valgono \(R_{altri} = 2{,}054 - 1{,}842 = 0{,}211\), quindi:
\[s'_3 = (R'_{tot} - R_{altri})\,\lambda_3 = (4{,}107 - 0{,}211)\times 0{,}038 = 0{,}148\ \text{m}\]
<p>Servono 14,8 cm, non 14 cm: <b>raddoppiare l'isolante non dimezza il flusso</b>, perché anche gli altri strati contano.</p>` },
        ],
        risultato: r`\(\Phi = 116{,}9\) W · isolante \(s' = 14{,}8\) cm`,
        verifica: () => {
          const R = [0.02 / 3.2, 0.1 / 1.16, 0.07 / 0.038, 0.2 / 1.91, 0.01 / 0.7], Rt = R.reduce((a, b) => a + b), f = 12 / Rt;
          return [['Rtot', Rt, 2.054], ['phi', f, 5.84], ['Phi', f * 20, 116.9], ['t3', 30 - (R[0] + R[1] + R[2]) * f, 18.70, 0.003], ['s3', (2 * Rt - (Rt - R[2])) * 0.038, 0.148]];
        },
      },
      {
        id: 'tr-s07', titolo: 'Flusso convettivo su una parete', fonte: 'Esercitazione 3, n. 7', tipo: 'Convezione',
        testo: r`Parete di 10 × 3 m a 25 °C, lambita da aria a 18 °C. Coefficiente convettivo 1,73 W/m²K. Calcolare il flusso per convezione.`,
        passi: [
          { t: 'Formula', h: r`Legge di Newton: \(\Phi = h_c\,A\,(t_p - t_a)\)` },
          { t: 'Calcolo', h: r`\[\Phi = 1{,}73 \times 30 \times (25 - 18) = 363{,}3\ \text{W}\]` },
        ],
        risultato: r`\(\Phi = 363{,}3\) W`,
        verifica: () => [['Phi', 1.73 * 30 * 7, 363.3]],
      },
      {
        id: 'tr-s08', titolo: 'Coefficiente convettivo interno', fonte: 'Esercitazione 3, n. 8', tipo: 'Convezione',
        testo: r`Muro di 5 × 3 m con lato interno a 17 °C, affacciato su un ambiente a 22 °C. Il flusso è 116 W. Calcolare il coefficiente convettivo interno.`,
        errata: r`Nel PDF la formula mostra le temperature 25 °C e 18 °C (copiate dall'esercizio precedente). I dati giusti sono <b>22 °C e 17 °C</b> (\(\Delta t = 5\) K), e il risultato del PDF (1,547) è infatti calcolato con 5 K.`,
        passi: [
          { t: 'Formula inversa', h: r`\[h_c = \frac{\Phi}{A\,(t_a - t_p)}\]` },
          { t: 'Calcolo', h: r`\[h_c = \frac{116}{15 \times (22 - 17)} = \frac{116}{75} = 1{,}55\ \text{W/m}^2\text{K}\]` },
        ],
        risultato: r`\(h_c = 1{,}55\) W/m²K`,
        verifica: () => [['h', 116 / 75, 1.55]],
      },
      {
        id: 'tr-s09', titolo: 'Resistenza convettiva interna', fonte: 'Esercitazione 3, n. 9', tipo: 'Convezione',
        testo: r`Parete di 15 m² (blocchi cavi con isolante, 20 cm) con temperatura superficiale 288,15 K, in un ambiente a 20 °C. Il flusso è 131 W. Calcolare la resistenza termica convettiva.`,
        passi: [
          { t: 'Dato inutile', h: r`Spessore e materiale non servono: si guarda solo lo strato d'aria tra superficie e ambiente. \(t_s = 288{,}15 - 273{,}15 = 15\) °C.` },
          { t: 'Formula', h: r`\[\Phi = \frac{t_a - t_s}{R_{conv}}\,A \;\Rightarrow\; R_{conv} = \frac{(t_a - t_s)\,A}{\Phi}\]` },
          { t: 'Calcolo', h: r`\[R_{conv} = \frac{5 \times 15}{131} = 0{,}573\ \text{m}^2\text{K/W}\]` },
        ],
        risultato: r`\(R_{conv} = 0{,}573\) m²K/W`,
        verifica: () => [['R', 75 / 131, 0.573]],
      },
      {
        id: 'tr-s10', titolo: 'Emissione di un corpo nero', fonte: 'Esercitazione 3, n. 10', tipo: 'Irraggiamento',
        testo: r`Calcolare il flusso emesso nel vuoto da un corpo nero di superficie 20 m² a 200 °C.`,
        passi: [
          { t: 'Kelvin!', h: r`\(T = 200 + 273{,}15 = 473{,}15\) K. Con 200 al posto di 473,15 sbaglieresti di un fattore ≈ 31.` },
          { t: 'Calcolo', h: r`\[\Phi = \sigma A T^4 = 5{,}67\cdot10^{-8} \times 20 \times 473{,}15^4 = 56\,834\ \text{W} \approx 56{,}83\ \text{kW}\]` },
        ],
        risultato: r`\(\Phi = 56{,}83\) kW`,
        verifica: () => [['Phi', SIGMA * 20 * 473.15 ** 4, 56834]],
      },
      {
        id: 'tr-s11', titolo: 'Emissività di un cubo intonacato', fonte: 'Esercitazione 3, n. 11', tipo: 'Irraggiamento',
        testo: r`Un corpo nero cubico di lato 3 m è a 340 °C. Lo stesso cubo, rivestito di intonaco di gesso, emette 389,48 kW. Calcolare il flusso del corpo nero e l'emissività del materiale.`,
        errata: r`Il testo dà 389,48 kW, ma nel calcolo il PDF divide <b>398,48</b> e ottiene ε = 0,92. Con il dato del testo il risultato è <b>ε = 0,90</b>. All'esame usa i numeri del testo.`,
        passi: [
          { t: 'Superficie', h: r`Un cubo ha 6 facce: \(A = 6L^2 = 6 \times 9 = 54\) m².` },
          { t: 'Corpo nero', h: r`\(T = 613{,}15\) K \[\Phi_n = 5{,}67\cdot10^{-8} \times 54 \times 613{,}15^4 = 432{,}76\ \text{kW}\]` },
          { t: 'Emissività', h: r`\[\varepsilon = \frac{\Phi}{\Phi_n} = \frac{389{,}48}{432{,}76} = 0{,}90\]` },
        ],
        risultato: r`\(\Phi_n = 432{,}76\) kW · \(\varepsilon = 0{,}90\)`,
        verifica: () => { const Pn = SIGMA * 54 * 613.15 ** 4; return [['Phin', Pn, 432760], ['eps', 389480 / Pn, 0.90]]; },
      },
      {
        id: 'tr-s12', titolo: 'Calore irraggiato da una strada', fonte: 'Esercitazione 3, n. 12', tipo: 'Irraggiamento',
        testo: r`Un tratto di strada largo 5 m e lungo 1 km raggiunge 50 °C dalle 12:00 alle 14:00. Il bitume ha coefficiente di assorbimento \(\alpha = 0{,}91\). Calcolare il calore emesso per irraggiamento.`,
        passi: [
          { t: 'Kirchhoff', h: r`Il dato è α, ma serve ε: per Kirchhoff \(\varepsilon = \alpha = 0{,}91\).` },
          { t: 'Flusso', h: r`\(A = 5 \times 1000 = 5000\) m², \(T = 323{,}15\) K \[\Phi = \varepsilon\sigma A T^4 = 0{,}91 \times 5{,}67\cdot10^{-8} \times 5000 \times 323{,}15^4 = 2813{,}3\ \text{kW}\]` },
          { t: 'Energia', h: r`Dalle 12 alle 14 sono 2 h: \[Q = \Phi\,\tau = 2813{,}3\ \text{kW} \times 2\ \text{h} = 5626{,}5\ \text{kWh}\]` },
        ],
        risultato: r`\(Q = 5626{,}5\) kWh`,
        verifica: () => { const P = 0.91 * SIGMA * 5000 * 323.15 ** 4; return [['Phi', P, 2813300], ['Q', P * 2 / 1000, 5626.5]]; },
      },
    ],

    // ------------------------------------------------------------------ FACSIMILI (esercizi nuovi, stile esame)
    facsimili: [
      {
        id: 'tr-f01', titolo: 'Parete isolata: U, flusso e temperatura superficiale', tipo: 'Trasmittanza',
        testo: r`Una parete di 18 m² separa un ambiente a 20 °C dall'esterno a −5 °C. Strati dall'interno: intonaco 1,5 cm (\(\lambda = 0{,}70\)); laterizio forato 25 cm (\(\lambda = 0{,}30\)); isolante EPS 10 cm (\(\lambda = 0{,}035\)); intonaco esterno 2 cm (\(\lambda = 0{,}90\)) [W/mK]. Usare \(R_{si} = 0{,}13\) e \(R_{se} = 0{,}04\) m²K/W.
<ol type="a"><li>Calcolare la trasmittanza U.</li><li>Calcolare il flusso disperso.</li><li>Calcolare la temperatura della superficie interna.</li><li>Calcolare l'energia dispersa in 24 ore con condizioni costanti.</li></ol>`,
        suggerimento: r`Somma TUTTE le resistenze, comprese \(R_{si}\) e \(R_{se}\). Per la superficie interna basta la caduta nella sola \(R_{si}\).`,
        passi: [
          { t: 'Resistenze', h: r`\(R_{si} = 0{,}130\) · intonaco \(0{,}021\) · laterizio \(0{,}833\) · EPS \(2{,}857\) · intonaco est. \(0{,}022\) · \(R_{se} = 0{,}040\) \[R_{tot} = 3{,}904\ \text{m}^2\text{K/W}\]` },
          { t: 'a) Trasmittanza', h: r`\[U = \frac{1}{3{,}904} = 0{,}256\ \text{W/m}^2\text{K}\] Sotto il limite di 0,26 della zona F.` },
          { t: 'b) Flusso', h: r`\[\Phi = U A \Delta t = 0{,}256 \times 18 \times 25 = 115{,}3\ \text{W}\]` },
          { t: 'c) Superficie interna', h: r`\(\varphi = 115{,}3/18 = 6{,}40\) W/m² \[t_{pi} = t_i - R_{si}\,\varphi = 20 - 0{,}13 \times 6{,}40 = 19{,}17\ °\text{C}\] Parete ben isolata ⇒ superficie quasi alla temperatura dell'aria ⇒ comfort.` },
          { t: 'd) Energia in 24 h', h: r`\[Q = \Phi\,\tau = 0{,}1153\ \text{kW} \times 24\ \text{h} = 2{,}77\ \text{kWh}\]` },
        ],
        risultato: r`U = 0,256 W/m²K · Φ = 115,3 W · \(t_{pi}\) = 19,17 °C · Q = 2,77 kWh`,
        verifica: () => {
          const Rt = 0.13 + 0.015 / 0.7 + 0.25 / 0.3 + 0.1 / 0.035 + 0.02 / 0.9 + 0.04, U = 1 / Rt, P = U * 18 * 25;
          return [['Rtot', Rt, 3.904], ['U', U, 0.256], ['Phi', P, 115.3], ['phi', P / 18, 6.40], ['tpi', 20 - 0.13 * P / 18, 19.17, 0.003], ['Q', P * 24 / 1000, 2.77]];
        },
      },
      {
        id: 'tr-f02', titolo: 'Lastra opaca: emissività, assorbimento e riflessione', tipo: 'Irraggiamento',
        testo: r`Una lastra opaca di 2 m² a 60 °C emette per irraggiamento 1,05 kW.
<ol type="a"><li>Quanto emetterebbe un corpo nero nelle stesse condizioni?</li><li>Qual è l'emissività della lastra?</li><li>Quanto valgono i coefficienti di assorbimento e di riflessione?</li></ol>`,
        suggerimento: r`Corpo nero: \(\sigma A T^4\) con T in kelvin. Poi Kirchhoff e \(\alpha + \tau + \rho = 1\) con \(\tau = 0\).`,
        passi: [
          { t: 'a) Corpo nero', h: r`\(T = 333{,}15\) K \[\Phi_n = 5{,}67\cdot10^{-8} \times 2 \times 333{,}15^4 = 1397\ \text{W}\]` },
          { t: 'b) Emissività', h: r`\[\varepsilon = \frac{1050}{1397} = 0{,}75\]` },
          { t: 'c) α e ρ', h: r`Kirchhoff: \(\alpha = \varepsilon = 0{,}75\). Opaca ⇒ \(\tau = 0\) ⇒ \(\rho = 1 - 0{,}75 = 0{,}25\).` },
        ],
        risultato: r`\(\Phi_n\) = 1397 W · ε = α = 0,75 · ρ = 0,25`,
        verifica: () => { const Pn = SIGMA * 2 * 333.15 ** 4; return [['Phin', Pn, 1397], ['eps', 1050 / Pn, 0.75, 0.01], ['rho', 1 - 1050 / Pn, 0.25, 0.02]]; },
      },
      {
        id: 'tr-f03', titolo: 'Quanto isolante per rispettare la legge?', tipo: 'Trasmittanza',
        testo: r`Un muro esistente è fatto di mattoni pieni da 38 cm (\(\lambda = 0{,}72\) W/mK) intonacati da entrambi i lati con 1,5 cm di intonaco (\(\lambda = 0{,}70\) W/mK). \(R_{si} = 0{,}13\), \(R_{se} = 0{,}04\) m²K/W.
<ol type="a"><li>Calcolare la trasmittanza attuale.</li><li>Che spessore di isolante (\(\lambda = 0{,}036\) W/mK) serve per arrivare a \(U \le 0{,}26\) W/m²K?</li><li>Con un pannello commerciale da 12 cm, di quanto si riduce in percentuale il flusso disperso?</li></ol>`,
        suggerimento: r`Trasforma il limite su U in una resistenza minima: \(R_{min} = 1/U_{lim}\). L'isolante deve aggiungere la differenza.`,
        passi: [
          { t: 'a) Stato attuale', h: r`\[R_0 = 0{,}13 + \frac{0{,}38}{0{,}72} + 2\cdot\frac{0{,}015}{0{,}70} + 0{,}04 = 0{,}741 \qquad U_0 = 1{,}35\ \text{W/m}^2\text{K}\] Più di 5 volte il limite.` },
          { t: 'b) Spessore minimo', h: r`\[R_{min} = \frac{1}{0{,}26} = 3{,}846 \qquad \Delta R = 3{,}846 - 0{,}741 = 3{,}106\]
\[s = \Delta R \cdot \lambda = 3{,}106 \times 0{,}036 = 0{,}112\ \text{m} = 11{,}2\ \text{cm}\]` },
          { t: 'c) Con 12 cm', h: r`\[R = 0{,}741 + \frac{0{,}12}{0{,}036} = 4{,}074 \qquad U = 0{,}245\ \text{W/m}^2\text{K}\]
A parità di Δt e di area il flusso è proporzionale a U: \[1 - \frac{0{,}245}{1{,}35} = 0{,}82 \Rightarrow -82\,\%\]` },
        ],
        risultato: r`\(U_0\) = 1,35 · s = 11,2 cm · con 12 cm U = 0,245 (−82 %)`,
        verifica: () => {
          const R0 = 0.13 + 0.38 / 0.72 + 0.03 / 0.7 + 0.04, R12 = R0 + 0.12 / 0.036;
          return [['R0', R0, 0.741], ['U0', 1 / R0, 1.35], ['s', (1 / 0.26 - R0) * 0.036, 0.112], ['U12', 1 / R12, 0.245], ['rid', 1 - R0 / R12, 0.82, 0.01]];
        },
      },
      {
        id: 'tr-f04', titolo: 'Il finestrino dell\'auto d\'inverno', tipo: 'Adduzione',
        testo: r`Un vetro singolo da 5 mm (\(\lambda = 1{,}0\) W/mK) separa l'abitacolo a 20 °C dall'esterno a 0 °C. Coefficienti adduttivi: \(h_i = 8\), \(h_e = 25\) W/m²K.
<ol type="a"><li>Calcolare la trasmittanza del vetro e il flusso specifico.</li><li>Calcolare la temperatura della superficie interna del vetro.</li><li>Con un doppio vetro con U = 1,1 W/m²K, quanto varrebbe la temperatura superficiale interna? Commentare in termini di comfort.</li></ol>`,
        suggerimento: r`Il vetro conduce molto: la resistenza più grande è quella adduttiva interna \(1/h_i\).`,
        passi: [
          { t: 'a) U e φ', h: r`\[R_{tot} = \frac{1}{8} + \frac{0{,}005}{1{,}0} + \frac{1}{25} = 0{,}125 + 0{,}005 + 0{,}040 = 0{,}170\]
\[U = 5{,}88\ \text{W/m}^2\text{K} \qquad \varphi = 5{,}88 \times 20 = 117{,}6\ \text{W/m}^2\]` },
          { t: 'b) Superficie interna', h: r`\[t_{pi} = 20 - \frac{117{,}6}{8} = 5{,}3\ °\text{C}\] È il "finestrino a 5 °C" degli appunti: chi ci sta vicino si raffredda per irraggiamento.` },
          { t: 'c) Doppio vetro', h: r`\(\varphi = 1{,}1 \times 20 = 22\) W/m² ⇒ \(t_{pi} = 20 - 22/8 = 17{,}25\) °C. La superficie è molto più calda: meno scambio radiativo con il corpo, più comfort, e niente condensa sul vetro.` },
        ],
        risultato: r`U = 5,88 W/m²K · φ = 117,6 W/m² · \(t_{pi}\) = 5,3 °C → 17,25 °C con doppio vetro`,
        verifica: () => { const R = 0.125 + 0.005 + 0.04, f = 20 / R; return [['U', 1 / R, 5.88], ['phi', f, 117.6], ['tpi', 20 - f / 8, 5.3, 0.01], ['tpi2', 20 - 22 / 8, 17.25]]; },
      },
    ],

    // ------------------------------------------------------------------ ESERCIZI INTERATTIVI (dati casuali)
    // genera(): crea i dati; testo(v): consegna; risposte(v): cosa chiedere; soluzione(v): spiegazione.
    interattivi: [
      {
        id: 'tr-i01', titolo: 'Conduzione in una parete monostrato', tipo: 'Conduzione',
        genera() {
          const m = scegli([['calcestruzzo', 1.9], ['cemento', 0.9], ['laterizio', 0.36], ['legno', 0.13], ['blocchi cavi', 0.75]]);
          return { mat: m[0], lam: m[1], s: rnd(10, 40, 5), a: rnd(3, 6, 1), b: rnd(2.5, 3.5, 0.5), ti: 20, te: rnd(-8, 8, 1) };
        },
        testo: v => r`Una parete in ${v.mat} (\(\lambda = ${fmt(v.lam)}\) W/mK) spessa ${v.s} cm misura ${fmt(v.a)} × ${fmt(v.b)} m. Separa un ambiente a ${v.ti} °C dall'esterno a ${fmt(v.te)} °C. Considera solo la conduzione.`,
        risposte: v => [
          { nome: 'Resistenza termica R', unita: 'm²K/W', calc: () => (v.s / 100) / v.lam },
          { nome: 'Flusso totale Φ', unita: 'W', calc: () => (v.ti - v.te) / ((v.s / 100) / v.lam) * v.a * v.b },
        ],
        soluzione: v => { const R = (v.s / 100) / v.lam, A = v.a * v.b, dt = v.ti - v.te; return r`\(R = s/\lambda = ${fmt(v.s / 100)}/${fmt(v.lam)} = ${fmt(R, 3)}\) m²K/W<br>\(A = ${fmt(A)}\) m², \(\Delta t = ${fmt(dt)}\) K<br>\(\Phi = \dfrac{\Delta t}{R}\,A = \dfrac{${fmt(dt)}}{${fmt(R, 3)}} \times ${fmt(A)} = ${fmt(dt / R * A, 1)}\) W`; },
      },
      {
        id: 'tr-i02', titolo: 'Temperatura tra laterizio e isolante', tipo: 'Temperature',
        genera() { return { s1: rnd(20, 38, 2), l1: scegli([0.25, 0.30, 0.36, 0.72]), s2: rnd(4, 14, 1), l2: scegli([0.032, 0.035, 0.04]), ti: 20, te: rnd(-10, 6, 1) }; },
        testo: v => r`Una muratura è fatta (dall'<b>esterno</b> verso l'interno) da laterizio ${v.s1} cm (\(\lambda = ${fmt(v.l1)}\) W/mK) e isolante ${v.s2} cm (\(\lambda = ${fmt(v.l2, 3)}\) W/mK). Interno ${v.ti} °C, esterno ${fmt(v.te)} °C. Solo conduzione.`,
        risposte: v => { const R1 = v.s1 / 100 / v.l1, R2 = v.s2 / 100 / v.l2, f = (v.ti - v.te) / (R1 + R2); return [
          { nome: 'Flusso specifico φ', unita: 'W/m²', calc: () => f },
          { nome: 'Temperatura all\'interfaccia', unita: '°C', calc: () => v.ti - R2 * f, tolAbs: 0.15 },
        ]; },
        soluzione: v => { const R1 = v.s1 / 100 / v.l1, R2 = v.s2 / 100 / v.l2, f = (v.ti - v.te) / (R1 + R2); return r`\(R_{lat} = ${fmt(R1, 3)}\), \(R_{is} = ${fmt(R2, 3)}\), \(\Sigma R = ${fmt(R1 + R2, 3)}\) m²K/W<br>\(\varphi = ${fmt(v.ti - v.te)}/${fmt(R1 + R2, 3)} = ${fmt(f, 2)}\) W/m²<br>L'isolante è verso l'interno: \(t_x = t_i - R_{is}\varphi = ${v.ti} - ${fmt(R2, 3)} \times ${fmt(f, 2)} = ${fmt(v.ti - R2 * f, 2)}\) °C`; },
      },
      {
        id: 'tr-i03', titolo: 'Trasmittanza di una parete con adduzione', tipo: 'Trasmittanza',
        genera() { return { sl: scegli([20, 25, 30]), ll: scegli([0.30, 0.36, 0.45]), si: rnd(4, 16, 2), li: scegli([0.032, 0.035, 0.04]), sp: rnd(1.5, 2, 0.5), lp: 0.7, A: rnd(8, 30, 1), ti: 20, te: rnd(-8, 5, 1) }; },
        testo: v => r`Parete di ${v.A} m²: intonaco ${fmt(v.sp)} cm (\(\lambda = 0{,}7\)), laterizio ${v.sl} cm (\(\lambda = ${fmt(v.ll)}\)), isolante ${v.si} cm (\(\lambda = ${fmt(v.li, 3)}\)) [W/mK]. \(R_{si} = 0{,}13\), \(R_{se} = 0{,}04\) m²K/W. Interno ${v.ti} °C, esterno ${fmt(v.te)} °C.`,
        risposte: v => { const R = 0.17 + v.sp / 100 / v.lp + v.sl / 100 / v.ll + v.si / 100 / v.li; return [
          { nome: 'Trasmittanza U', unita: 'W/m²K', calc: () => 1 / R },
          { nome: 'Flusso disperso Φ', unita: 'W', calc: () => (v.ti - v.te) * v.A / R },
        ]; },
        soluzione: v => { const Rp = v.sp / 100 / v.lp, Rl = v.sl / 100 / v.ll, Ri = v.si / 100 / v.li, R = 0.17 + Rp + Rl + Ri; return r`\(R_{tot} = 0{,}13 + ${fmt(Rp, 3)} + ${fmt(Rl, 3)} + ${fmt(Ri, 3)} + 0{,}04 = ${fmt(R, 3)}\) m²K/W<br>\(U = 1/R_{tot} = ${fmt(1 / R, 3)}\) W/m²K<br>\(\Phi = U A \Delta t = ${fmt(1 / R, 3)} \times ${v.A} \times ${fmt(v.ti - v.te)} = ${fmt((v.ti - v.te) * v.A / R, 1)}\) W`; },
      },
      {
        id: 'tr-i04', titolo: 'Convezione: flusso o coefficiente', tipo: 'Convezione',
        genera() { return { inv: Math.random() < 0.5, a: rnd(3, 10, 1), b: rnd(2.5, 3.5, 0.5), tp: rnd(14, 19, 1), ta: rnd(20, 26, 1), h: rnd(1.2, 8, 0.1), P: 0 }; },
        testo: v => v.inv
          ? r`Una parete di ${fmt(v.a)} × ${fmt(v.b)} m ha la superficie interna a ${v.tp} °C e affaccia su un ambiente a ${v.ta} °C. Il flusso scambiato per convezione è ${fmt(v.h * v.a * v.b * (v.ta - v.tp), 1)} W.`
          : r`Una parete di ${fmt(v.a)} × ${fmt(v.b)} m è a ${v.tp} °C ed è lambita da aria a ${v.ta} °C, con coefficiente convettivo \(h_c = ${fmt(v.h, 1)}\) W/m²K.`,
        risposte: v => v.inv
          ? [{ nome: 'Coefficiente convettivo h_c', unita: 'W/m²K', calc: () => v.h }]
          : [{ nome: 'Flusso convettivo Φ', unita: 'W', calc: () => v.h * v.a * v.b * (v.ta - v.tp) }],
        soluzione: v => { const A = v.a * v.b, dt = v.ta - v.tp, P = v.h * A * dt; return v.inv
          ? r`\(h_c = \dfrac{\Phi}{A\,\Delta t} = \dfrac{${fmt(P, 1)}}{${fmt(A)} \times ${dt}} = ${fmt(v.h, 2)}\) W/m²K`
          : r`\(\Phi = h_c A \Delta t = ${fmt(v.h, 1)} \times ${fmt(A)} \times ${dt} = ${fmt(P, 1)}\) W`; },
      },
      {
        id: 'tr-i05', titolo: 'Irraggiamento di un corpo grigio', tipo: 'Irraggiamento',
        genera() { return { inv: Math.random() < 0.4, A: rnd(2, 60, 1), t: rnd(30, 400, 10), e: rnd(0.5, 0.95, 0.01) }; },
        testo: v => v.inv
          ? r`Una superficie di ${v.A} m² a ${v.t} °C emette per irraggiamento ${fmt(v.e * SIGMA * v.A * (v.t + 273.15) ** 4 / 1000, 2)} kW.`
          : r`Una superficie di ${v.A} m² a ${v.t} °C ha emissività \(\varepsilon = ${fmt(v.e)}\).`,
        risposte: v => v.inv
          ? [{ nome: 'Emissività ε', unita: '—', calc: () => v.e, tolAbs: 0.01 }, { nome: 'Coefficiente di riflessione ρ (corpo opaco)', unita: '—', calc: () => 1 - v.e, tolAbs: 0.01 }]
          : [{ nome: 'Flusso emesso Φ', unita: 'kW', calc: () => v.e * SIGMA * v.A * (v.t + 273.15) ** 4 / 1000 }],
        soluzione: v => { const T = v.t + 273.15, Pn = SIGMA * v.A * T ** 4 / 1000; return v.inv
          ? r`\(T = ${fmt(T)}\) K → \(\Phi_n = \sigma A T^4 = ${fmt(Pn, 2)}\) kW<br>\(\varepsilon = \Phi/\Phi_n = ${fmt(v.e)}\); opaco e Kirchhoff: \(\rho = 1 - \alpha = 1 - \varepsilon = ${fmt(1 - v.e)}\)`
          : r`\(T = ${fmt(T)}\) K (sempre in kelvin!)<br>\(\Phi = \varepsilon\sigma A T^4 = ${fmt(v.e)} \times 5{,}67\cdot10^{-8} \times ${v.A} \times ${fmt(T)}^4 = ${fmt(v.e * Pn, 2)}\) kW`; },
      },
      {
        id: 'tr-i06', titolo: 'Spessore d\'isolante per una U limite', tipo: 'Trasmittanza',
        genera() { return { U0: rnd(0.9, 2.2, 0.05), Ul: scegli([0.26, 0.28, 0.30, 0.34, 0.40]), l: scegli([0.032, 0.035, 0.038, 0.04]) }; },
        testo: v => r`Una parete esistente ha trasmittanza \(U_0 = ${fmt(v.U0)}\) W/m²K. Si vuole aggiungere un isolante con \(\lambda = ${fmt(v.l, 3)}\) W/mK per rispettare il limite \(U \le ${fmt(v.Ul)}\) W/m²K.`,
        risposte: v => [{ nome: 'Spessore minimo di isolante', unita: 'cm', calc: () => (1 / v.Ul - 1 / v.U0) * v.l * 100 }],
        soluzione: v => { const dR = 1 / v.Ul - 1 / v.U0; return r`\(R_0 = 1/U_0 = ${fmt(1 / v.U0, 3)}\), \(R_{min} = 1/U_{lim} = ${fmt(1 / v.Ul, 3)}\) m²K/W<br>\(\Delta R = ${fmt(dR, 3)}\) m²K/W → \(s = \Delta R \cdot \lambda = ${fmt(dR * v.l * 100, 1)}\) cm`; },
      },
      {
        id: 'tr-i07', titolo: 'Energia dispersa in un periodo', tipo: 'Trasmittanza',
        genera() { return { U: rnd(0.1, 1.5, 0.05), A: rnd(5, 40, 1), ti: 20, te: rnd(-10, 5, 1), g: rnd(1, 30, 1) }; },
        testo: v => r`Una parete con \(U = ${fmt(v.U)}\) W/m²K e superficie ${v.A} m² separa un ambiente a ${v.ti} °C dall'esterno a ${fmt(v.te)} °C. Le condizioni restano costanti per ${v.g} giorni.`,
        risposte: v => [{ nome: 'Energia dispersa', unita: 'kWh', calc: () => v.U * v.A * (v.ti - v.te) * v.g * 24 / 1000 }],
        soluzione: v => { const P = v.U * v.A * (v.ti - v.te); return r`\(\Phi = U A \Delta t = ${fmt(v.U)} \times ${v.A} \times ${fmt(v.ti - v.te)} = ${fmt(P, 1)}\) W<br>\(\tau = ${v.g} \times 24 = ${v.g * 24}\) h<br>\(Q = \Phi\,\tau = ${fmt(P / 1000, 4)}\ \text{kW} \times ${v.g * 24}\ \text{h} = ${fmt(P * v.g * 24 / 1000, 2)}\) kWh`; },
      },
    ],

    // ------------------------------------------------------------------ QUIZ (domande chiuse)
    quiz: [
      { id: 'tr-q01', d: r`L'unità di misura della conducibilità termica \(\lambda\) è:`, o: ['W/mK', 'W/m²K', 'm²K/W', 'J/kgK'], c: 0, s: r`λ è una proprietà del materiale: watt per metro di spessore per kelvin. W/m²K è la conduttanza (o U), m²K/W la resistenza.` },
      { id: 'tr-q02', d: r`Raddoppiando lo spessore di uno strato omogeneo, a parità del resto, il flusso conduttivo:`, o: ['si dimezza', 'raddoppia', 'resta uguale', 'diventa un quarto'], c: 0, s: r`\(\Phi = \frac{\lambda}{s}A\Delta t\): il flusso è inversamente proporzionale a s.` },
      { id: 'tr-q03', d: 'Quale meccanismo può trasmettere calore anche nel vuoto?', o: ['Irraggiamento', 'Conduzione', 'Convezione naturale', 'Convezione forzata'], c: 0, s: 'Le onde elettromagnetiche non hanno bisogno di un mezzo: è così che ci arriva il calore del Sole.' },
      { id: 'tr-q04', d: r`Un materiale opaco ha emissività \(\varepsilon = 0{,}7\). Il suo coefficiente di riflessione vale:`, o: ['0,3', '0,7', '1,7', 'non si può dire'], c: 0, s: r`Kirchhoff: \(\alpha = \varepsilon = 0{,}7\). Opaco ⇒ \(\tau = 0\) ⇒ \(\rho = 1 - 0{,}7 = 0{,}3\).` },
      { id: 'tr-q05', d: 'Nella legge di Stefan-Boltzmann la temperatura va espressa in:', o: ['kelvin', 'gradi Celsius', 'indifferentemente K o °C', 'gradi Fahrenheit'], c: 0, s: r`Compare \(T^4\): serve la temperatura <b>assoluta</b>. Con le differenze di temperatura (Fourier, Newton) invece K e °C sono equivalenti.` },
      { id: 'tr-q06', d: 'Tra due pareti di uguale area e stesso Δt, disperde di più quella con:', o: ['U più alta', 'U più bassa', 'resistenza più alta', 'spessore maggiore a parità di materiale'], c: 0, s: r`\(\Phi = U A \Delta t\): più alta la trasmittanza, più alto il flusso. Resistenza alta = U bassa.` },
      { id: 'tr-q07', d: 'In una parete multistrato le resistenze termiche degli strati:', o: ['si sommano', 'si moltiplicano', 'si sommano i loro inversi', 'conta solo la più grande'], c: 0, s: 'Gli strati sono attraversati uno dopo l\'altro dallo stesso flusso: sono "in serie", come resistenze elettriche in serie.' },
      { id: 'tr-q08', d: 'Perché i materiali poco densi sono in genere buoni isolanti?', o: ['Contengono molta aria', 'Hanno calore specifico alto', 'Riflettono la radiazione', 'Hanno emissività bassa'], c: 0, s: 'Porosità = aria intrappolata, e l\'aria ferma conduce pochissimo. Più il materiale è compatto, più conduce.' },
      { id: 'tr-q09', d: 'L\'alone scuro sulla parete sopra un termosifone è dovuto a:', o: ['moto convettivo che deposita polvere', 'condensa', 'irraggiamento del termosifone', 'un ponte termico'], c: 0, s: 'Il termosifone scalda l\'aria vicino al pavimento, che sale trascinando polvere e la deposita sulla parete: è la prova della convezione naturale.' },
      { id: 'tr-q10', d: 'Una differenza di temperatura di 10 °C equivale a:', o: ['10 K', '283,15 K', '263,15 K', '50 K'], c: 0, s: 'Il grado Celsius e il kelvin hanno la stessa ampiezza: cambiano solo lo zero. Le differenze sono identiche.' },
      { id: 'tr-q11', d: r`Il coefficiente adduttivo \(h\) di una superficie tiene conto di:`, o: ['convezione e irraggiamento', 'solo convezione', 'conduzione e convezione', 'solo irraggiamento'], c: 0, s: r`Adduzione = convezione + irraggiamento: \(h = h_c + h_r\).` },
      { id: 'tr-q12', d: r`La resistenza superficiale esterna \(R_{se}\) di una parete vale circa:`, o: ['0,04 m²K/W', '0,13 m²K/W', '0,4 m²K/W', '4 m²K/W'], c: 0, s: r`\(R_{se} = 0{,}04\) in tutte le direzioni; \(R_{si}\) = 0,10 / 0,13 / 0,17 per flusso ascendente / orizzontale / discendente.` },
      { id: 'tr-q13', d: 'L\'ordine di grandezza della trasmittanza di un vetro singolo è:', o: ['5 W/m²K', '0,25 W/m²K', '1 W/m²K', '50 W/m²K'], c: 0, s: '0,25 è una parete ben isolata, 1 un doppio vetro basso-emissivo con argon. Il vetro singolo è attorno a 5.' },
      { id: 'tr-q14', d: 'Per studiare una parete d\'inverno a Milano si usa di solito il regime:', o: ['stazionario', 'dinamico', 'adiabatico', 'transitorio puro'], c: 0, s: 'D\'inverno il flusso va sempre da dentro a fuori con intensità circa costante. D\'estate, con l\'escursione giorno-notte, serve il regime dinamico.' },
      { id: 'tr-q15', d: 'Un corpo nero ha:', o: ['α = 1, ρ = 0, τ = 0', 'α = 0, ρ = 1, τ = 0', 'α = 0, ρ = 0, τ = 1', 'α = ρ = τ = 1/3'], c: 0, s: 'Assorbe tutta la radiazione a ogni lunghezza d\'onda e, a parità di temperatura, emette il massimo possibile.' },
      { id: 'tr-q16', d: 'La "temperatura percepita" più bassa con il vento è un effetto di:', o: ['convezione forzata', 'irraggiamento', 'conduzione', 'convezione naturale'], c: 0, s: 'Il vento è una forza esterna che muove l\'aria: più veloce, più calore asporta dalla pelle.' },
      { id: 'tr-q17', d: 'La conduttanza di uno strato si calcola come:', o: ['λ / s', 's / λ', 'λ · s', '1 / λ'], c: 0, s: r`\(C = \lambda/s\) [W/m²K]; il suo inverso è la resistenza \(R = s/\lambda\).` },
      { id: 'tr-q18', d: r`\(F_{12} = 0{,}3\) significa che:`, o: ['il 30% della radiazione emessa da 1 arriva direttamente su 2', 'la superficie 2 emette il 30% della 1', 'le due superfici sono a 0,3 m', 'la 1 assorbe il 30% della radiazione'], c: 0, s: 'Il fattore di vista è una grandezza geometrica: quale frazione di ciò che lascia la 1 "vede" la 2.' },
      { id: 'tr-q19', d: 'In una parete con isolante, la caduta di temperatura più grande avviene:', o: ['nello strato con resistenza maggiore', 'nello strato più spesso', 'nello strato più denso', 'sempre nello strato esterno'], c: 0, s: r`Ogni strato fa cadere la temperatura di \(\varphi\,R_k\): stesso φ per tutti, quindi il salto è proporzionale a R.` },
      { id: 'tr-q20', d: 'Un tetto rivestito con guaina bituminosa nera, d\'estate, rispetto a uno bianco:', o: ['raggiunge temperature molto più alte', 'raggiunge temperature più basse', 'ha la stessa temperatura', 'riflette più radiazione solare'], c: 0, s: 'α ≈ 0,9-0,95 contro 0,2: oltre 90 °C contro 40-45 °C sotto lo stesso sole.' },
    ],

    // ------------------------------------------------------------------ DOMANDE APERTE
    aperte: [
      {
        id: 'tr-a01', d: 'Descrivi i tre meccanismi di trasmissione del calore e la legge che governa ciascuno.',
        punti: ['Conduzione: contatto, senza moto di materia, Fourier Φ = λ/s·A·Δt', 'Convezione: fluido in moto con trasporto di massa, Newton Φ = h·A·Δt; naturale o forzata', 'Irraggiamento: onde elettromagnetiche, anche nel vuoto, Stefan-Boltzmann Φ = εσAT⁴', 'Esempi concreti (cucchiaio, termosifone, Sole o camino)'],
        modello: r`<p>Il calore si trasmette in tre modi. La <b>conduzione</b> avviene tra corpi a contatto, o dentro un solido, senza movimento apparente di materia; è descritta dal postulato di Fourier \(\Phi = \frac{\lambda}{s}A\Delta t\): il flusso cresce con la conducibilità, l'area e la differenza di temperatura, e diminuisce con lo spessore. La <b>convezione</b> avviene tra una superficie e un fluido in moto, con trasporto di energia e di massa; si descrive con la legge di Newton \(\Phi = h_cA(t_p - t_a)\). Può essere naturale, quando il moto nasce dalle differenze di densità (termosifone), o forzata, quando è dovuto al vento o a un ventilatore. L'<b>irraggiamento</b> avviene per onde elettromagnetiche e non richiede un mezzo: per un corpo nero \(\Phi = \sigma A T^4\), per un corpo grigio si moltiplica per l'emissività ε.</p>`,
      },
      {
        id: 'tr-a02', d: 'Che cos\'è la trasmittanza termica U? Come si calcola per una parete multistrato e come si usa?',
        punti: ['Definizione: potenza che attraversa 1 m² per 1 K di differenza, in W/m²K', 'Comprende conduzione, convezione e irraggiamento (adduzione)', 'U = 1/(1/hi + Σ s/λ + Σ 1/C + 1/he)', 'Φ = U·A·Δt', 'Ordini di grandezza e limiti di legge per zona climatica'],
        modello: r`<p>La trasmittanza U [W/m²K] è il flusso che attraversa 1 m² di componente per ogni kelvin di differenza tra l'aria interna e quella esterna. Riassume in un solo numero i tre meccanismi: l'adduzione (convezione + irraggiamento) sulle due facce e la conduzione negli strati. È l'inverso della resistenza totale, cioè della somma delle resistenze in serie:</p>
\[U = \frac{1}{\frac{1}{h_i} + \sum \frac{s}{\lambda} + \sum \frac{1}{C} + \frac{1}{h_e}}\]
<p>Si usa per calcolare il flusso disperso: \(\Phi = U A (t_i - t_e)\). Una parete ben isolata ha U ≈ 0,25, un vetro singolo circa 5. La normativa impone valori limite di U per ogni zona climatica (es. pareti da 0,40 a 0,26 W/m²K).</p>`,
      },
      {
        id: 'tr-a03', d: 'Qual è la differenza tra conducibilità, conduttanza e resistenza termica?',
        punti: ['λ [W/mK]: proprietà del materiale, indipendente dallo spessore', 'C = λ/s [W/m²K]: proprietà dello strato di dato spessore', 'R = s/λ = 1/C [m²K/W]: opposizione al flusso', 'Le R in serie si sommano'],
        modello: r`<p>La <b>conducibilità</b> λ [W/mK] è una proprietà del <i>materiale</i>: il calcestruzzo ha sempre la stessa λ. La <b>conduttanza</b> \(C = \lambda/s\) [W/m²K] descrive uno <i>strato</i> di quel materiale con un certo spessore: un muro di calcestruzzo da 10 cm conduce più di uno da 30 cm. La <b>resistenza</b> \(R = s/\lambda = 1/C\) [m²K/W] è la capacità dello strato di opporsi al passaggio del calore. In una parete multistrato le resistenze si sommano, come resistenze elettriche in serie.</p>`,
      },
      {
        id: 'tr-a04', d: 'Spiega corpo nero, corpo grigio, emissività e legge di Kirchhoff.',
        punti: ['Corpo nero: α = 1, ρ = τ = 0, emissione massima, modello ideale', 'Φn = σAT⁴, T in K, σ = 5,67·10⁻⁸', 'Corpo grigio: proprietà indipendenti dalla lunghezza d\'onda, Φ = εσAT⁴', 'ε = Φ/Φn', 'Kirchhoff: ε = α (ciò che si assorbe si riemette)'],
        modello: r`<p>Il <b>corpo nero</b> è un modello ideale che assorbe tutta la radiazione incidente, da ogni direzione e a ogni lunghezza d'onda (\(\alpha = 1\), \(\rho = \tau = 0\)), e a parità di temperatura emette il massimo possibile, secondo Stefan-Boltzmann: \(\Phi_n = \sigma A T^4\), con T assoluta. I corpi reali si approssimano come <b>corpi grigi</b>, con proprietà indipendenti dalla lunghezza d'onda, che emettono una frazione ε del corpo nero: \(\Phi = \varepsilon\sigma A T^4\). L'<b>emissività</b> è quindi \(\varepsilon = \Phi/\Phi_n\). Per la <b>legge di Kirchhoff</b>, per la maggior parte dei materiali edilizi \(\varepsilon = \alpha\): quello che una superficie assorbe lo riemette.</p>`,
      },
      {
        id: 'tr-a05', d: 'Perché il colore delle superfici esterne di un edificio è importante? Fai degli esempi.',
        punti: ['α + τ + ρ = 1; per un opaco ρ = 1 − α', 'Superfici chiare: riflettono, assorbono poco (α ≈ 0,2)', 'Superfici scure: assorbono molto (α ≈ 0,9) e si scaldano', 'Tetto bianco 40-45 °C contro guaina nera oltre 90 °C', 'Isola di calore urbana, case mediterranee bianche, termografie'],
        modello: r`<p>Una superficie opaca investita dalla radiazione solare ne assorbe una frazione α e riflette il resto (\(\rho = 1 - \alpha\)). Ciò che assorbe la scalda e viene riemesso come infrarosso, anche verso l'interno. Un intonaco <b>bianco</b> riflette molto e si scalda poco: è il motivo delle case bianche del Mediterraneo. Una superficie <b>scura</b> come una guaina bituminosa ha α ≈ 0,9-0,95. Sotto lo stesso sole una copertura piana arriva a 40-45 °C se bianca (α = 0,2) e a oltre 90 °C se nera. Le termografie di tetti affiancati mostrano 20-30 °C di differenza. Asfalto e guaine scure trattengono calore anche di notte e contribuiscono a scaldare le città. Per il comfort estivo passivo le superfici esterne vanno progettate chiare.</p>`,
      },
      {
        id: 'tr-a06', d: 'Regime stazionario e regime dinamico: cosa sono e quando si usano per l\'edificio?',
        punti: ['Stazionario: condizioni al contorno costanti, flusso costante, energia interna costante', 'Dinamico: temperature variabili, flusso variabile anche di verso', 'Inverno ≈ stazionario (flusso sempre da dentro a fuori)', 'Estate = dinamico (escursione giorno-notte, flusso che si inverte)', 'Collegamento con massa, sfasamento e attenuazione'],
        modello: r`<p>In <b>regime stazionario</b> le condizioni al contorno restano costanti, il flusso è costante e in ogni punto la potenza che entra è uguale a quella che esce. In <b>regime dinamico</b> le temperature cambiano nel tempo, e con loro l'intensità e a volte il verso del flusso. D'inverno un edificio si descrive bene come stazionario: dentro 20 °C, fuori 0-6 °C, il flusso va sempre verso l'esterno. D'estate, soprattutto con forte escursione tra giorno e notte, serve il regime dinamico: di giorno il calore entra (30 °C fuori contro 26 °C dentro), di notte può uscire. È in regime dinamico che contano la massa dell'involucro, lo sfasamento e l'attenuazione.</p>`,
      },
      {
        id: 'tr-a07', d: 'Perché vicino a una parete fredda si sente freddo anche se l\'aria della stanza è a 20 °C?',
        punti: ['Il corpo scambia anche per irraggiamento con le superfici che vede', 'Parete poco isolata ⇒ temperatura superficiale interna bassa', 't_pi = t_i − R_si·φ: più flusso, superficie più fredda', 'Esempi: arazzi nei castelli, finestrino dell\'auto', 'Isolare alza la temperatura superficiale ⇒ comfort'],
        modello: r`<p>Il comfort non dipende solo dalla temperatura dell'aria: il corpo scambia calore per <b>irraggiamento</b> con le superfici che lo circondano, e lo scambio è tanto maggiore quanto più fredde sono. Una parete poco isolata lascia passare molto flusso, quindi la sua superficie interna è molto più fredda dell'aria (\(t_{pi} = t_i - R_{si}\varphi\)). Chi ci sta vicino la "vede" bene e si raffredda. Nei castelli medievali gli arazzi servivano proprio a interporre una superficie più calda; in auto d'inverno il finestrino a vetro singolo sta a circa 5 °C e si sente freddo anche col riscaldamento acceso. Isolare l'involucro alza le temperature superficiali e migliora il comfort.</p>`,
      },
      {
        id: 'tr-a08', d: 'Che cos\'è l\'adduzione e quali valori si usano per le resistenze superficiali?',
        punti: ['Adduzione = convezione + irraggiamento su una faccia', 'Per piccoli Δt l\'irraggiamento si linearizza con h_r', 'h = h_c + h_r, R = 1/h', 'Rsi = 0,10 / 0,13 / 0,17 (ascendente / orizzontale / discendente)', 'Rse = 0,04 m²K/W'],
        modello: r`<p>Su ciascuna faccia di una parete il calore si scambia con l'ambiente sia per <b>convezione</b> sia per <b>irraggiamento</b>. Per le piccole differenze di temperatura tipiche degli edifici l'irraggiamento si scrive come la convezione, con un coefficiente radiativo \(h_r\). La somma dei due è l'<b>adduzione</b>, con coefficiente adduttivo \(h = h_c + h_r\) e resistenza \(R = 1/h\). Secondo la UNI EN ISO 6946 la resistenza superficiale interna vale 0,10 (flusso ascendente), 0,13 (orizzontale) o 0,17 m²K/W (discendente); quella esterna vale 0,04 m²K/W in tutti i casi. Nel calcolo di U questi valori si considerano fissi.</p>`,
      },
    ],

    // ------------------------------------------------------------------ FLASHCARD
    flashcard: [
      { id: 'tr-c01', f: 'Postulato di Fourier', r: r`\(\Phi = \frac{\lambda}{s}A(t_1 - t_2)\) [W]` },
      { id: 'tr-c02', f: 'Legge di Newton (convezione)', r: r`\(\Phi = h_c A (t_p - t_a)\) [W]` },
      { id: 'tr-c03', f: 'Legge di Stefan-Boltzmann', r: r`\(\Phi_n = \sigma A T^4\), \(\sigma = 5{,}67\cdot10^{-8}\) W/m²K⁴, T in kelvin` },
      { id: 'tr-c04', f: r`Unità di \(\lambda\), C, R, U`, r: 'λ: W/mK · C: W/m²K · R: m²K/W · U: W/m²K' },
      { id: 'tr-c05', f: 'Formula della trasmittanza', r: r`\(U = 1 / (1/h_i + \sum s/\lambda + \sum 1/C + 1/h_e)\)` },
      { id: 'tr-c06', f: 'Flusso attraverso un componente noto U', r: r`\(\Phi = U A (t_i - t_e)\)` },
      { id: 'tr-c07', f: r`Valori di \(R_{si}\) e \(R_{se}\)`, r: r`\(R_{si}\): 0,10 asc. · 0,13 orizz. · 0,17 disc. — \(R_{se}\) = 0,04 m²K/W` },
      { id: 'tr-c08', f: 'Legge di Kirchhoff (edilizia)', r: r`\(\varepsilon = \alpha\): quello che una superficie assorbe lo riemette` },
      { id: 'tr-c09', f: 'Relazione tra α, τ, ρ', r: r`\(\alpha + \tau + \rho = 1\); opaco: \(\tau = 0 \Rightarrow \rho = 1 - \alpha\)` },
      { id: 'tr-c10', f: 'Definizione di emissività', r: r`\(\varepsilon = \Phi / \Phi_n\): frazione dell'emissione di un corpo nero alla stessa T` },
      { id: 'tr-c11', f: 'Che cos\'è l\'adduzione?', r: r`Convezione + irraggiamento su una faccia: \(h = h_c + h_r\)` },
      { id: 'tr-c12', f: 'U tipica: parete isolata · vetro singolo · doppio vetro argon · sassi 50 cm', r: '≈ 0,25 · ≈ 5 · ≈ 1 · ≈ 1,8 W/m²K' },
      { id: 'tr-c13', f: 'Temperatura a un\'interfaccia', r: r`\(t_x = t_i - \varphi\,\sum R_{(i\to x)}\), con \(\varphi = \Phi/A\)` },
      { id: 'tr-c14', f: 'Strato dato con la conduttanza C (intercapedine): quanto vale R?', r: r`\(R = 1/C\) (lo spessore non serve)` },
      { id: 'tr-c15', f: 'Convezione naturale contro forzata', r: 'Naturale: moto per differenze di densità (termosifone). Forzata: moto imposto da vento o ventilatori (wind chill).' },
      { id: 'tr-c16', f: 'Superficie di un cubo di lato L', r: r`\(A = 6L^2\)` },
      { id: 'tr-c17', f: 'Reciprocità dei fattori di vista', r: r`\(A_1 F_{12} = A_2 F_{21}\)` },
      { id: 'tr-c18', f: 'Limiti di U per pareti verticali (esempio della lezione)', r: 'Da 0,40 W/m²K (zone A-B) a 0,26 W/m²K (zona F)' },
    ],
  };
})();
