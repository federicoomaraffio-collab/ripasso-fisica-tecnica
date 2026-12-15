// ARGOMENTO: Involucro opaco e trasparente
// Fonti: dispensa Maroni-Lobosco, Lezioni 5-6 (6 e 13/10/2025) ed Esercitazione 4 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;

  // Bilancio istantaneo di un vetro: g = τ + Ni·α, con Ni = U/he
  const gVetro = (tau, alfa, U, he) => tau + U / he * alfa;

  FT.contenuti.involucro = {
    teoria: [
      {
        id: 'multistrato', titolo: 'Parete multistrato: U e temperature interne',
        html: r`
<p>Riepilogo da "Trasmissione del calore": per una parete con strati in serie</p>
\[R_{tot} = \frac{1}{h_i} + \sum \frac{s_j}{\lambda_j} + \sum \frac{1}{C_k} + \frac{1}{h_e}\qquad U = \frac{1}{R_{tot}}\qquad \Phi = U\,A\,(t_i - t_e)\]
<p>Gli strati dati con la <b>conduttanza</b> \(C\) (intercapedini, blocchi forati) entrano come \(1/C\). Se il testo dà la conduttanza "di tutta la parete" senza adduzione, \(C = 1/\sum R_{strati}\), mentre \(U\) include anche \(1/h_i\) e \(1/h_e\).</p>
<h4>Temperatura in un punto della parete</h4>
<p>Il flusso specifico \(\varphi = U\,\Delta t\) è lo stesso in ogni strato. Per trovare la temperatura di un'interfaccia sommi le resistenze <b>dal lato che conosci</b> fino a quel punto:</p>
\[t_x = t_e + \varphi\,\sum_{e \to x} R\qquad\text{oppure}\qquad t_x = t_i - \varphi\,\sum_{i \to x} R\]
<p>Il salto di temperatura in ogni strato è proporzionale alla sua resistenza: quasi tutta la caduta avviene nell'isolante.</p>
<h4>Energia in un periodo</h4>
<p>\(Q = \Phi\,\tau\): con \(\Phi\) in W e \(\tau\) in ore ottieni Wh. Esempio: 18 W per 3 giorni = 18 × 72 = 1296 Wh.</p>`,
      },
      {
        id: 'forma', titolo: 'Fattore di forma S/V e ponti termici',
        html: r`
<p><b>Fattore di forma</b> \(S/V\): superficie disperdente diviso volume riscaldato [m⁻¹]. Più è basso, più l'edificio è <b>compatto</b> e disperde meno. Due villette separate disperdono più di una bifamiliare, che condivide un muro. È una scelta del progettista.</p>
<h4>Ponti termici</h4>
<p>Zone localizzate dell'involucro in cui la resistenza termica cambia e il calore passa più facilmente (UNI EN ISO 10211). Cause:</p>
<ul>
<li><b>geometriche</b>: superficie interna ed esterna diverse (spigoli, giunti parete-solaio e parete-serramento);</li>
<li><b>materiche</b>: materiali con conducibilità diversa che si compenetrano (pilastri, travi, cordoli in calcestruzzo, balconi).</li>
</ul>
<p>Possono essere <b>lineari</b> (Ψ, W/mK: cordoli, davanzali) o <b>puntuali</b> (χ, W/K: tasselli del cappotto). Effetti: condensa superficiale e <b>muffa</b>, minor comfort, condensa interstiziale, e dispersioni fino al <b>20-30%</b> del totale.</p>
\[\Phi_{pt} = \Psi\,L\,(t_i - t_e)\]`,
      },
      {
        id: 'massa', titolo: 'Massa, inerzia, sfasamento e attenuazione',
        html: r`
<p>In regime <b>variabile</b> (estate) non conta solo la resistenza: conta quanto calore la parete accumula. Una tenda al sole si scalda subito; una baita o il Duomo restano freschi a lungo.</p>
<ul>
<li><b>Massa frontale</b> \(m_f = \sum \rho_j\,s_j\) [kg/m²]: più è alta, più la parete accumula calore.</li>
<li><b>Capacità termica</b> \(C = c\,m\) [J/K]; <b>capacità termica specifica</b> \(C^* = c\,\rho\) [J/m³K]. Calore accumulato \(Q = c\,\rho\,V\,\Delta t\).</li>
<li><b>Diffusività</b>: quanto in fretta un materiale reagisce a una variazione di temperatura.</li>
</ul>
<h4>Onda termica</h4>
<ul>
<li><b>Sfasamento</b> φ [h]: ritardo con cui il picco di temperatura esterna arriva all'interno. Ottimale circa <b>12-14 ore</b>: il picco delle 14 arriva di notte, quando si può ventilare.</li>
<li><b>Fattore di attenuazione</b> \(f\): di quanto si riduce l'ampiezza dell'oscillazione.</li>
<li><b>Trasmittanza termica periodica</b> (UNI EN ISO 13786): \(Y_{IE} = U\cdot f\) [W/m²K]. Tiene conto di isolamento e massa insieme; è uno dei requisiti estivi.</li>
</ul>
<h4>Posizione dell'isolante</h4>
<p>La resistenza totale non cambia, cambia il comportamento dinamico. <b>Isolante all'esterno</b> (cappotto): la massa resta "dentro" e stabilizza la temperatura, soluzione migliore. Isolante all'interno: la massa è separata dall'ambiente e serve poco. Al Nord Italia lo spessore tipico è 10-16 cm; oltre 12-14 cm ogni centimetro in più rende poco rispetto al costo (U decresce come \(1/s\), non in modo lineare).</p>`,
      },
      {
        id: 'vetro', titolo: 'Il vetro e la radiazione solare',
        html: r`
<p>Il vetro fa entrare la luce, ma isola poco (vetro singolo \(U \approx 6\) W/m²K), è fragile, costoso e può causare abbagliamento e surriscaldamento.</p>
<p>La radiazione solare che colpisce il vetro si divide in trasmessa, riflessa e assorbita: \(\tau_e + \rho_e + \alpha_e = 1\).</p>
<h4>Bilancio istantaneo di una vetrata</h4>
<p>Entrano la parte <b>trasmessa</b> \(\tau I\) e la quota <b>assorbita e riemessa verso l'interno</b> \(N_i\,\alpha\,I\), con \(N_i = U_{gl}/h_e\). Il <b>fattore solare</b> le riunisce:</p>
\[g_{gl} = \tau + N_i\,\alpha = \tau + \frac{U_{gl}}{h_e}\,\alpha\]
\[\Phi_{gl} = \big[\,g_{gl}\,I - U_{gl}\,(t_i - t_e)\,\big]\,A_{gl}\]
<p>In <b>inverno</b> il sole è un guadagno e la conduzione una perdita (segno meno). In <b>estate</b>, con \(t_e &gt; t_i\), entrano entrambi: \(\varphi = g\,I + U\,(t_e - t_i)\).</p>
<p>Se diretta e diffusa hanno coefficienti diversi, calcoli un \(g\) per ciascuna e sommi: \(\varphi_{rad} = g_b I_b + g_{d+r} I_{d+r}\). Il \(g\) complessivo è la media pesata \(\varphi_{rad}/(I_b + I_{d+r})\).</p>`,
      },
      {
        id: 'serramenti', titolo: 'Serramenti, vetri isolanti e scelta del vetro',
        html: r`
<h4>Trasmittanza del serramento</h4>
\[U_w = \frac{A_{gl}\,U_{gl} + A_f\,U_f + \Psi_g\,l_g}{A_{gl} + A_f}\]
<p>\(A_f\) telaio, \(l_g\) perimetro visibile di <b>tutti</b> i vetri, \(\Psi_g\) [W/mK] ponte termico del distanziatore. Il guadagno solare passa solo dal vetro (\(A_{gl}\)), la dispersione da tutta la finestra (\(A_w\)).</p>
<h4>Migliorare l'isolamento</h4>
<ul>
<li><b>Vetrocamera</b> doppia o tripla, con gas nobili nell'intercapedine;</li>
<li><b>Coating basso-emissivi</b> (\(\varepsilon = 0{,}01\)-0,06) che riflettono l'infrarosso verso l'interno. I migliori vetri arrivano a circa 0,5 W/m²K.</li>
</ul>
<h4>Tre numeri per scegliere un vetro</h4>
<ul>
<li>\(\tau_v\) <b>quanta luce</b> passa (visibile, 380-780 nm);</li>
<li>\(g\) <b>quanta energia solare</b> passa;</li>
<li>\(U_{gl}\) <b>quanto calore</b> passa per differenza di temperatura.</li>
</ul>
<p><b>Selettività</b> \(\tau_v/g\): un vetro è selettivo se \(\tau_v/g &gt; 1{,}25\) (molta luce, poco calore). A sud serve un \(g\) basso o una schermatura; a nord conta di più \(\tau_v\). Più vetro non conviene: oltre circa il 25% della superficie la luce artificiale non diminuisce più, mentre dispersioni e costi crescono.</p>`,
      },
      {
        id: 'schermature', titolo: 'Schermature solari',
        html: r`
<p>Una schermatura deve <b>bloccare il sole d'estate e lasciarlo entrare d'inverno</b>.</p>
<ul>
<li><b>Esterne</b>: bloccano la radiazione prima del vetro, molto più efficaci. <b>Interne</b>: il calore è già entrato (il vetro è opaco all'infrarosso riemesso, è l'effetto serra).</li>
<li><b>Aggetti orizzontali</b> (brise-soleil): ideali a <b>sud</b>, dove il sole estivo è alto.</li>
<li><b>Elementi verticali</b>: per <b>est e ovest</b>, dove il sole è basso.</li>
<li>Fisse o mobili (veneziane esterne, tende): le mobili si adattano a sole e luce.</li>
<li><b>Light shelves</b>: mensole riflettenti che ombreggiano e portano la luce in profondità.</li>
</ul>
<p>Le maschere di ombreggiamento sul diagramma solare mostrano quando un ostacolo (edificio, albero) fa ombra.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Dimenticare \(1/h_i\) e \(1/h_e\) nella trasmittanza, o metterli nella <b>conduttanza</b> della parete (che invece non li comprende).</li>
<li>Sommare \(C\) invece di \(1/C\) per le intercapedini.</li>
<li>Nella temperatura d'interfaccia, sommare le resistenze dal lato sbagliato.</li>
<li>Nel bilancio del vetro, sbagliare il segno della conduzione: in inverno si sottrae, in estate si somma.</li>
<li>Usare \(A_w\) per il guadagno solare: il sole passa solo dal vetro \(A_{gl}\).</li>
<li>Nel perimetro del distanziatore contare un solo vetro quando la finestra ha due ante.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  INV["Involucro edilizio"]:::base --> OP["Opaco"]
  INV --> TR["Trasparente"]
  OP --> U["U = 1/ΣR<br/>Φ = U·A·Δt"]:::chiave
  U --> TX["Temperature interne<br/>t_x = t_e + φ·ΣR"]
  OP --> SV["Fattore di forma S/V"]
  OP --> PT["Ponti termici<br/>Φ = Ψ·L·Δt"]
  PT --> MUF["Muffa, condensa,<br/>+20-30% dispersioni"]
  OP --> MASSA["Massa frontale Σρ·s"]
  MASSA --> SF["Sfasamento e attenuazione<br/>Y_IE = U·f"]
  SF --> ISO["Isolante all'esterno"]
  TR --> G["Fattore solare<br/>g = τ + (U/he)·α"]:::chiave
  G --> BIL["Φ = (g·I − U·Δt)·A"]:::chiave
  TR --> UW["Serramento<br/>Uw = (Ag·Ug + Af·Uf + Ψ·l)/Aw"]
  TR --> SCEL["τv · g · U<br/>selettività τv/g"]
  TR --> SCH["Schermature<br/>esterne, orizzontali a sud"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click U "#/arg/involucro/teoria/multistrato"
  click TX "#/arg/involucro/teoria/multistrato"
  click SV "#/arg/involucro/teoria/forma"
  click PT "#/arg/involucro/teoria/forma"
  click MASSA "#/arg/involucro/teoria/massa"
  click SF "#/arg/involucro/teoria/massa"
  click G "#/arg/involucro/teoria/vetro"
  click BIL "#/arg/involucro/teoria/vetro"
  click UW "#/arg/involucro/teoria/serramenti"
  click SCEL "#/arg/involucro/teoria/serramenti"
  click SCH "#/arg/involucro/teoria/schermature"`,

    formule: [
      { nome: 'Resistenza totale e trasmittanza', tex: r`U = \frac{1}{\frac{1}{h_i} + \sum\frac{s}{\lambda} + \sum\frac{1}{C} + \frac{1}{h_e}}`, simboli: 'strati in serie', unita: 'W/m²K', memoria: true },
      { nome: 'Temperatura di un\'interfaccia', tex: r`t_x = t_e + \varphi\sum_{e\to x}R`, simboli: r`\(\varphi = U\,\Delta t\) flusso specifico`, unita: '°C', memoria: true },
      { nome: 'Ponte termico lineare', tex: r`\Phi = \Psi\,L\,(t_i - t_e)`, simboli: r`\(\Psi\) [W/mK], \(L\) lunghezza [m]`, unita: 'W', memoria: true },
      { nome: 'Massa frontale', tex: r`m_f = \sum \rho_j\,s_j`, simboli: 'kg/m²', unita: 'kg/m²', memoria: true },
      { nome: 'Trasmittanza periodica', tex: r`Y_{IE} = U\cdot f`, simboli: r`\(f\) fattore di attenuazione`, unita: 'W/m²K', memoria: true },
      { nome: 'Coefficienti solari del vetro', tex: r`\tau + \rho + \alpha = 1`, simboli: 'trasmissione, riflessione, assorbimento', unita: '—', memoria: true },
      { nome: 'Fattore solare', tex: r`g_{gl} = \tau + N_i\,\alpha\qquad N_i = \frac{U_{gl}}{h_e}`, simboli: r`\(N_i\) quota dell'assorbito ceduta all'interno`, unita: '—', memoria: true },
      { nome: 'Bilancio di una vetrata (inverno)', tex: r`\Phi = \big[g\,I - U\,(t_i - t_e)\big]\,A_{gl}`, simboli: r`in estate: \(g\,I + U\,(t_e - t_i)\)`, unita: 'W', memoria: true },
      { nome: 'Trasmittanza del serramento', tex: r`U_w = \frac{A_{gl}U_{gl} + A_fU_f + \Psi_g\,l_g}{A_{gl} + A_f}`, simboli: r`\(l_g\) perimetro dei vetri`, unita: 'W/m²K', memoria: true },
      { nome: 'Selettività', tex: r`\frac{\tau_v}{g} > 1{,}25`, simboli: 'vetro selettivo', unita: '—', memoria: false },
    ],

    svolti: [
      {
        id: 'in-s01', titolo: 'Flusso attraverso un tetto piano', fonte: 'Esercitazione 4, parte I, n. 1', tipo: 'Involucro opaco',
        testo: r`Tetto piano spesso 25 cm (\(\lambda = 1{,}91\) W/mK), 15 m². Fuori 15 °C con \(h_e = 25\) W/m²K, dentro 20 °C con \(h_i = 10\) W/m²K. Calcolare il flusso.`,
        passi: [
          { t: 'Resistenze', h: r`\(1/h_i = 0{,}100\); \(s/\lambda = 0{,}25/1{,}91 = 0{,}131\); \(1/h_e = 0{,}040\) \[\Sigma R = 0{,}271\ \text{m}^2\text{K/W}\]` },
          { t: 'Flusso', h: r`\[\Phi = \frac{\Delta t}{\Sigma R}\,A = \frac{5}{0{,}271} \times 15 = 276{,}9\ \text{W}\]` },
        ],
        risultato: r`Φ ≈ 276,9 W (nel PDF 276,75 con R arrotondata)`,
        verifica: () => { const R = 0.1 + 0.25 / 1.91 + 0.04; return [['R', R, 0.271], ['Phi', 5 / R * 15, 276.9]]; },
      },
      {
        id: 'in-s02', titolo: 'Parete con intercapedine e forati', fonte: 'Esercitazione 4, parte I, n. 2', tipo: 'Involucro opaco',
        testo: r`Parete di 12 m², interno 20 °C, esterno 10 °C. Dall'esterno: mattoni pieni 8 cm (\(\lambda = 0{,}7\)); intercapedine \(C = 7\) W/m²K; isolante 5 cm (\(\lambda = 0{,}04\)); forati \(C = 3{,}5\) W/m²K; intonaco 3 cm (\(\lambda = 0{,}35\)). \(h_i = 8\), \(h_e = 23\) W/m²K. Trasmittanza e flusso?`,
        passi: [
          { t: 'Resistenze', h: r`\(1/23 = 0{,}043\) · \(0{,}08/0{,}7 = 0{,}114\) · \(1/7 = 0{,}143\) · \(0{,}05/0{,}04 = 1{,}250\) · \(1/3{,}5 = 0{,}286\) · \(0{,}03/0{,}35 = 0{,}086\) · \(1/8 = 0{,}125\) \[\Sigma R = 2{,}047\ \text{m}^2\text{K/W}\]` },
          { t: 'Trasmittanza', h: r`\(U = 1/2{,}047 = 0{,}489\) W/m²K. L'isolante da solo vale più della metà della resistenza.` },
          { t: 'Flusso', h: r`\(\Phi = 0{,}489 \times 12 \times 10 = 58{,}7\) W` },
        ],
        risultato: r`U = 0,489 W/m²K · Φ = 58,7 W`,
        verifica: () => { const R = 1 / 23 + 0.08 / 0.7 + 1 / 7 + 0.05 / 0.04 + 1 / 3.5 + 0.03 / 0.35 + 1 / 8; return [['R', R, 2.047], ['U', 1 / R, 0.489], ['Phi', 120 / R, 58.6]]; },
      },
      {
        id: 'in-s03', titolo: 'Temperatura sulla faccia interna dell\'isolante', fonte: 'Esercitazione 4, parte I, n. 3', tipo: 'Involucro opaco',
        testo: r`Dall'esterno: mattoni 15 cm (\(\lambda = 0{,}25\)); intercapedine \(C = 7{,}5\); isolante 5 cm (\(\lambda = 0{,}04\)); mattone 8 cm (\(\lambda = 0{,}43\)); intonaco 1,5 cm (\(\lambda = 0{,}35\)). Interno 20 °C, esterno 275,15 K, \(h_i = 8\), \(h_e = 23\). Temperatura della faccia interna dell'isolante?`,
        passi: [
          { t: 'Temperatura esterna', h: r`\(275{,}15\ \text{K} = 2\ °\text{C}\)` },
          { t: 'Resistenza totale', h: r`\(0{,}043 + 0{,}600 + 0{,}133 + 1{,}250 + 0{,}186 + 0{,}043 + 0{,}125 = 2{,}381\) m²K/W ⇒ \(U = 0{,}42\)` },
          { t: 'Flusso specifico', h: r`\(\varphi = 18/2{,}381 = 7{,}56\) W/m²` },
          { t: 'Dall\'esterno fino all\'isolante', h: r`La faccia interna dell'isolante sta dopo adduzione esterna, mattoni, intercapedine e isolante: \(\Sigma R = 0{,}043 + 0{,}600 + 0{,}133 + 1{,}250 = 2{,}027\) \[t_4 = 2 + 2{,}027 \times 7{,}56 = 17{,}3\ °\text{C}\]` },
        ],
        risultato: r`\(t_4\) ≈ 17,3 °C (PDF 17,35 con valori arrotondati)`,
        verifica: () => { const R = 1 / 23 + 0.6 + 1 / 7.5 + 1.25 + 0.08 / 0.43 + 0.015 / 0.35 + 1 / 8, phi = 18 / R, Rx = 1 / 23 + 0.6 + 1 / 7.5 + 1.25; return [['R', R, 2.381], ['phi', phi, 7.56], ['t4', 2 + Rx * phi, 17.32]]; },
      },
      {
        id: 'in-s04', titolo: 'Energia dispersa in 3 giorni', fonte: 'Esercitazione 4, parte I, n. 4', tipo: 'Involucro opaco',
        testo: r`Parete di 6 m² con \(U = 0{,}1\) W/m²K, interno 20 °C, esterno −10 °C. Energia dispersa in 3 giorni continui?`,
        passi: [
          { t: 'Flusso', h: r`\(\Phi = 0{,}1 \times 6 \times 30 = 18\) W` },
          { t: 'Energia', h: r`\(Q = 18\ \text{W} \times 72\ \text{h} = 1296\ \text{Wh} = 1{,}296\ \text{kWh}\)` },
        ],
        risultato: r`Q = 1,296 kWh`,
        verifica: () => [['Q', 0.1 * 6 * 30 * 72 / 1000, 1.296]],
      },
      {
        id: 'in-s05', titolo: 'Conduttanza dalla potenza dispersa', fonte: 'Esercitazione 4, parte I, n. 5', tipo: 'Involucro opaco',
        testo: r`Parete di 10 m² tra 22 °C e −8 °C; disperde 150 W. Con \(h_i = 8\) e \(h_e = 20\) W/m²K, quanto vale la conduttanza della parete?`,
        passi: [
          { t: 'Trasmittanza', h: r`\(U = \Phi/(A\,\Delta t) = 150/(10 \times 30) = 0{,}5\) W/m²K ⇒ \(\Sigma R = 2\) m²K/W` },
          { t: 'Togli le adduzioni', h: r`La conduttanza riguarda solo la parete: \(R_{parete} = 2 - 1/8 - 1/20 = 1{,}825\) m²K/W` },
          { t: 'Conduttanza', h: r`\(C = 1/1{,}825 = 0{,}548\) W/m²K` },
        ],
        risultato: r`C = 0,548 W/m²K (nel riepilogo del PDF 0,546)`,
        verifica: () => [['C', 1 / (2 - 1 / 8 - 1 / 20), 0.548]],
      },
      {
        id: 'in-s06', titolo: 'Bilancio istantaneo di un vetro speciale', fonte: 'Esercitazione 4, parte II, n. 1', tipo: 'Involucro trasparente',
        testo: r`Vetro di 5 m², \(U = 1{,}5\) W/m²K, interno 20 °C, esterno −3 °C, radiazione 370 W/m², \(\tau = 0{,}6\), \(\alpha = 0{,}05\), \(h_e = 23\) W/m²K. Bilancio energetico istantaneo?`,
        passi: [
          { t: 'Quota assorbita che entra', h: r`\(N_i = U/h_e = 1{,}5/23 = 0{,}065\)` },
          { t: 'Fattore solare', h: r`\(g = 0{,}6 + 0{,}065 \times 0{,}05 = 0{,}603\)` },
          { t: 'Bilancio', h: r`\[\Phi = (0{,}603 \times 370 - 1{,}5 \times 23) \times 5 = (223{,}2 - 34{,}5) \times 5 = 943{,}5\ \text{W}\] Positivo: il sole entra più di quanto si disperde.` },
        ],
        risultato: r`Φ = 943,5 W (entrante)`,
        verifica: () => { const g = gVetro(0.6, 0.05, 1.5, 23); return [['g', g, 0.603], ['Phi', (g * 370 - 1.5 * 23) * 5, 943.5]]; },
      },
      {
        id: 'in-s07', titolo: 'Vetro a controllo solare in estate', fonte: 'Esercitazione 4, parte II, n. 2', tipo: 'Involucro trasparente',
        testo: r`Un grattacielo usa un vetrocamera a basso fattore solare (\(g = 0{,}32\), \(U = 1\) W/m²K). Radiazione 400 W/m², dentro 26 °C, fuori 30 °C. Flusso estivo per m²?`,
        passi: [
          { t: 'In estate entrano entrambi', h: r`Il sole entra e anche la conduzione va verso l'interno, perché fuori fa più caldo.` },
          { t: 'Calcolo', h: r`\[\varphi = 0{,}32 \times 400 + 1 \times (30 - 26) = 128 + 4 = 132\ \text{W/m}^2\] La parte solare domina: per questo d'estate conta il \(g\), non l'U.` },
        ],
        risultato: r`φ = 132 W/m²`,
        verifica: () => [['phi', 0.32 * 400 + 4, 132]],
      },
      {
        id: 'in-s08', titolo: 'Bilancio ed energia in 6 ore', fonte: 'Esercitazione 4, parte II, n. 3', tipo: 'Involucro trasparente',
        testo: r`Vetro di 4 m², \(U = 2\) W/m²K, interno 20 °C, esterno −5 °C, radiazione 300 W/m², \(\tau = 0{,}8\), \(\alpha = 0{,}1\), \(h_e = 23\). Bilancio istantaneo ed energia in 6 ore [MJ]?`,
        passi: [
          { t: 'Fattore solare', h: r`\(g = 0{,}8 + \frac{2}{23} \times 0{,}1 = 0{,}809\)` },
          { t: 'Bilancio', h: r`\(\Phi = (0{,}809 \times 300 - 2 \times 25) \times 4 = (242{,}6 - 50) \times 4 = 770{,}4\) W` },
          { t: 'Energia', h: r`\(Q = 770{,}4 \times 6 = 4622\) Wh \(\times 3600 = 16{,}6\) MJ` },
        ],
        risultato: r`Φ ≈ 770,8 W · Q ≈ 16,65 MJ`,
        verifica: () => { const g = gVetro(0.8, 0.1, 2, 23), P = (g * 300 - 50) * 4; return [['g', g, 0.809], ['Phi', P, 770.8], ['Q', P * 6 * 3600 / 1e6, 16.65]]; },
      },
      {
        id: 'in-s09', titolo: 'Diretta e diffusa con coefficienti diversi', fonte: 'Esercitazione 4, parte II, n. 4', tipo: 'Involucro trasparente',
        testo: r`Vetro di 10 m² tra 20 °C e 5 °C. \(I_b = 400\), \(I_{d+r} = 200\) W/m²; \(\tau_b = 0{,}4\), \(\tau_{d+r} = 0{,}82\); \(\alpha_b = 0{,}05\), \(\alpha_{d+r} = 0{,}06\); \(U = 2\) W/m²K, \(h_e = 23\). Fattore solare e flusso?`,
        passi: [
          { t: 'N_i', h: r`\(N_i = 2/23 = 0{,}087\)` },
          { t: 'Un g per componente', h: r`\(g_b = 0{,}4 + 0{,}087 \times 0{,}05 = 0{,}404\); \(g_{d+r} = 0{,}82 + 0{,}087 \times 0{,}06 = 0{,}825\)` },
          { t: 'Radiazione che entra', h: r`\(\varphi_{rad} = 0{,}404 \times 400 + 0{,}825 \times 200 = 326{,}8\) W/m²` },
          { t: 'Conduzione e totale', h: r`\(\varphi_c = 2 \times 15 = 30\) W/m²; \(\Phi = (326{,}8 - 30) \times 10 = 2968\) W ≈ 2,97 kW` },
          { t: 'g complessivo', h: r`\(g = 326{,}8/600 = 0{,}545\): media pesata dei due.` },
        ],
        risultato: r`g = 0,545 · Φ = 2,97 kW`,
        verifica: () => { const gb = gVetro(0.4, 0.05, 2, 23), gd = gVetro(0.82, 0.06, 2, 23), rad = gb * 400 + gd * 200; return [['rad', rad, 326.8], ['Phi', (rad - 30) * 10 / 1000, 2.97], ['g', rad / 600, 0.545]]; },
      },
      {
        id: 'in-s10', titolo: 'Vetrocamera d\'estate', fonte: 'Esercitazione 4, parte II, n. 5', tipo: 'Involucro trasparente',
        testo: r`Vetrocamera di 6 m², dentro 20 °C, fuori 25 °C. \(I_b = 500\), \(I_{d+r} = 300\) W/m²; \(\tau_b = 0{,}4\), \(\tau_{d+r} = 0{,}82\); \(\alpha_b = 0{,}06\), \(\alpha_{d+r} = 0{,}05\); \(U = 2{,}3\), \(h_e = 23\). Flusso?`,
        passi: [
          { t: 'Radiazione', h: r`\(\varphi_{rad} = 0{,}4 \times 500 + 0{,}82 \times 300 + \tfrac{2{,}3}{23}(0{,}06 \times 500 + 0{,}05 \times 300) = 200 + 246 + 4{,}5 = 450{,}5\) W/m²` },
          { t: 'Conduzione (entrante)', h: r`\(\varphi_c = 2{,}3 \times 5 = 11{,}5\) W/m²` },
          { t: 'Totale', h: r`\(\Phi = (450{,}5 + 11{,}5) \times 6 = 2772\) W ≈ 2,77 kW` },
        ],
        risultato: r`Φ ≈ 2,77 kW (entrante)`,
        verifica: () => [['rad', 200 + 246 + 0.1 * 45, 450.5], ['Phi', (450.5 + 11.5) * 6 / 1000, 2.77]],
      },
      {
        id: 'in-s11', titolo: 'Vetro più sottile: quanto cambia il flusso?', fonte: 'Esercitazione 4, parte II, n. 6', tipo: 'Involucro trasparente',
        testo: r`Vetro di 15 m² tra 20 °C e −5 °C. \(I_b = 300\), \(I_{d+r} = 150\); \(\tau_b = 0{,}4\), \(\tau_{d+r} = 0{,}8\); \(\alpha_b = 0{,}05\), \(\alpha_{d+r} = 0{,}06\); \(h_e = 23\). Caso 1: \(U = 2{,}6\); caso 2: \(U = 4\) W/m²K. Fattore solare, flusso e variazione percentuale.`,
        passi: [
          { t: 'Caso 1', h: r`\(\varphi_{rad} = 120 + 120 + \tfrac{2{,}6}{23}(15 + 9) = 242{,}7\) W/m²; \(\varphi_c = 2{,}6 \times 25 = 65\) \[\Phi_1 = (242{,}7 - 65) \times 15 = 2666\ \text{W};\quad g_1 = 242{,}7/450 = 0{,}539\]` },
          { t: 'Caso 2', h: r`\(\varphi_{rad} = 240 + \tfrac{4}{23} \times 24 = 244{,}2\); \(\varphi_c = 100\) \[\Phi_2 = 144{,}2 \times 15 = 2163\ \text{W};\quad g_2 = 244{,}2/450 = 0{,}543\]` },
          { t: 'Confronto', h: r`\(\Delta\Phi\% = (2666 - 2163)/2666 = 19\%\). Il \(g\) aumenta pochissimo (entra un po' più di assorbito), ma le dispersioni crescono molto: il bilancio peggiora del 19%.` },
        ],
        risultato: r`Caso 1: g = 0,539, Φ = 2,66 kW · Caso 2: g = 0,543, Φ = 2,16 kW · −19%`,
        errata: r`Per il caso 2 il PDF scrive g = 0,545 nel riepilogo e g = 0,539 nel calcolo (copiato dal caso 1). Il valore giusto è \(244{,}17/450 =\) <b>0,543</b>. Flusso e percentuale sono corretti.`,
        verifica: () => { const r1 = 240 + 2.6 / 23 * 24, r2 = 240 + 4 / 23 * 24, P1 = (r1 - 65) * 15, P2 = (r2 - 100) * 15; return [['g1', r1 / 450, 0.539], ['P1', P1 / 1000, 2.666], ['g2', r2 / 450, 0.543], ['P2', P2 / 1000, 2.163], ['d', (P1 - P2) / P1 * 100, 18.9]]; },
      },
      {
        id: 'in-s12', titolo: 'Trasmittanza di una finestra e guadagno solare mensile', fonte: 'Esercitazione 4, parte II, n. 7', tipo: 'Serramenti',
        testo: r`Finestra a due ante 1,5 × 2 m; ogni vetro misura 0,65 × 1,9 m. \(U_{gl} = 2{,}3\), \(U_f = 1{,}8\) W/m²K, \(\Psi = 0{,}06\) W/mK. a) \(U_w\). b) Guadagno in 31 giorni con \(g = 0{,}75\), \(I = 500\) W/m² per 7 h/giorno, interno 20 °C ed esterno 10 °C, nessun ombreggiamento.`,
        passi: [
          { t: 'Aree', h: r`\(A_w = 3\) m²; \(A_{gl} = 2 \times 0{,}65 \times 1{,}9 = 2{,}47\) m²; \(A_f = 0{,}53\) m²` },
          { t: 'Perimetro dei vetri', h: r`\(l_g = 2 \times [2 \times (0{,}65 + 1{,}9)] = 10{,}2\) m (due vetri!)` },
          { t: 'a) U_w', h: r`\[U_w = \frac{0{,}53 \times 1{,}8 + 2{,}47 \times 2{,}3 + 0{,}06 \times 10{,}2}{3} = \frac{7{,}247}{3} = 2{,}416\ \text{W/m}^2\text{K}\]` },
          { t: 'b) Flusso', h: r`Sole sul vetro: \(0{,}75 \times 500 \times 2{,}47 = 926{,}3\) W. Dispersione da tutta la finestra: \(2{,}416 \times 10 \times 3 = 72{,}5\) W. \(\Phi = 853{,}8\) W` },
          { t: 'b) Energia', h: r`\(Q = 853{,}8 \times 7 \times 31 = 185\,270\) Wh = 185,3 kWh` },
        ],
        risultato: r`\(U_w\) = 2,416 W/m²K · Q = 185,3 kWh`,
        verifica: () => { const Uw = (0.53 * 1.8 + 2.47 * 2.3 + 0.06 * 10.2) / 3, P = 375 * 2.47 - Uw * 10 * 3; return [['Uw', Uw, 2.416], ['P', P, 853.8], ['Q', P * 7 * 31 / 1000, 185.27]]; },
      },
    ],

    facsimili: [
      {
        id: 'in-f01', titolo: 'Cappotto: prima e dopo', tipo: 'Involucro opaco',
        testo: r`Una parete di 40 m² in mattoni pieni da 30 cm (\(\lambda = 0{,}72\)) con intonaco interno 1,5 cm (\(\lambda = 0{,}7\)). \(R_{si} = 0{,}13\), \(R_{se} = 0{,}04\) m²K/W, interno 20 °C, esterno −5 °C.
<ol type="a"><li>U e flusso della parete esistente.</li><li>Che spessore di EPS (\(\lambda = 0{,}035\)) serve per avere U ≤ 0,26 W/m²K?</li><li>Con quello spessore (arrotondato al cm), di quanto si riduce il flusso?</li></ol>`,
        suggerimento: r`Per b) calcola la resistenza totale che serve (1/0,26), togli quella che c'è già: la differenza la deve dare l'isolante, \(s = \lambda\,R\).`,
        passi: [
          { t: 'a) Esistente', h: r`\(R = 0{,}13 + 0{,}021 + 0{,}417 + 0{,}04 = 0{,}608\) ⇒ \(U = 1{,}645\) W/m²K; \(\Phi = 1{,}645 \times 40 \times 25 = 1645\) W` },
          { t: 'b) Isolante necessario', h: r`\(R_{min} = 1/0{,}26 = 3{,}846\); manca \(3{,}846 - 0{,}608 = 3{,}238\) m²K/W ⇒ \(s = 0{,}035 \times 3{,}238 = 0{,}113\) m ⇒ <b>12 cm</b>` },
          { t: 'c) Dopo il cappotto', h: r`\(R = 0{,}608 + 0{,}12/0{,}035 = 4{,}037\) ⇒ \(U = 0{,}248\); \(\Phi = 0{,}248 \times 1000 = 248\) W. Riduzione dell'<b>85%</b>.` },
        ],
        risultato: r`U: da 1,645 a 0,248 W/m²K · EPS 12 cm · flusso da 1645 a 248 W (−85%)`,
        verifica: () => { const R0 = 0.13 + 0.015 / 0.7 + 0.3 / 0.72 + 0.04, R1 = R0 + 0.12 / 0.035; return [['R0', R0, 0.608], ['U0', 1 / R0, 1.645], ['s', 0.035 * (1 / 0.26 - R0), 0.113], ['U1', 1 / R1, 0.248], ['P1', 1000 / R1, 248], ['rid', (1 - R0 / R1) * 100, 85]]; },
      },
      {
        id: 'in-f02', titolo: 'Finestra a sud in inverno', tipo: 'Involucro trasparente',
        testo: r`Una finestra 1,2 × 1,5 m ha vetro di 1,35 m², \(U_{gl} = 1{,}1\), telaio \(U_f = 1{,}4\) W/m²K, perimetro dei vetri 4,8 m con \(\Psi = 0{,}04\) W/mK. Vetro con \(\tau = 0{,}50\), \(\alpha = 0{,}15\), \(h_e = 25\) W/m²K. Interno 20 °C, esterno 0 °C, radiazione 350 W/m².
<ol type="a"><li>\(U_w\).</li><li>Fattore solare del vetro.</li><li>Bilancio istantaneo della finestra.</li></ol>`,
        suggerimento: r`Il sole entra dal solo vetro, la dispersione avviene su tutta la finestra con \(U_w\).`,
        passi: [
          { t: 'a) U_w', h: r`\(A_w = 1{,}8\), \(A_f = 0{,}45\) m² \[U_w = \frac{1{,}35 \times 1{,}1 + 0{,}45 \times 1{,}4 + 0{,}04 \times 4{,}8}{1{,}8} = \frac{2{,}307}{1{,}8} = 1{,}282\ \text{W/m}^2\text{K}\]` },
          { t: 'b) g', h: r`\(g = 0{,}50 + \frac{1{,}1}{25} \times 0{,}15 = 0{,}507\)` },
          { t: 'c) Bilancio', h: r`Sole \(0{,}507 \times 350 \times 1{,}35 = 239{,}5\) W; dispersione \(1{,}282 \times 1{,}8 \times 20 = 46{,}1\) W; \(\Phi = 193{,}4\) W entranti.` },
        ],
        risultato: r`\(U_w\) = 1,282 W/m²K · g = 0,507 · Φ ≈ 193 W entranti`,
        verifica: () => { const Uw = (1.35 * 1.1 + 0.45 * 1.4 + 0.04 * 4.8) / 1.8, g = gVetro(0.5, 0.15, 1.1, 25); return [['Uw', Uw, 1.282], ['g', g, 0.507], ['sole', g * 350 * 1.35, 239.5], ['Phi', g * 350 * 1.35 - Uw * 36, 193.4]]; },
      },
      {
        id: 'in-f03', titolo: 'Ponte termico di un balcone', tipo: 'Ponti termici',
        testo: r`Una parete di 25 m² ha \(U = 0{,}30\) W/m²K. Lungo la parete corre un balcone in calcestruzzo non isolato lungo 5 m, con \(\Psi = 0{,}50\) W/mK. Interno 20 °C, esterno −5 °C. Calcola il flusso della parete, quello del ponte termico e la percentuale dovuta al ponte.`,
        suggerimento: r`Il ponte termico lineare si somma: \(\Phi_{pt} = \Psi\,L\,\Delta t\).`,
        passi: [
          { t: 'Parete', h: r`\(0{,}30 \times 25 \times 25 = 187{,}5\) W` },
          { t: 'Ponte termico', h: r`\(0{,}50 \times 5 \times 25 = 62{,}5\) W` },
          { t: 'Percentuale', h: r`\(62{,}5/250 = 25\%\) del totale, per 5 metri di balcone: per questo i ponti termici vanno corretti (taglio termico).` },
        ],
        risultato: r`187,5 W + 62,5 W · ponte = 25% del totale`,
        verifica: () => [['par', 0.3 * 25 * 25, 187.5], ['pt', 0.5 * 5 * 25, 62.5], ['perc', 62.5 / 250 * 100, 25]],
      },
    ],

    interattivi: [
      {
        id: 'in-i01', titolo: 'Trasmittanza di una parete con intercapedine', tipo: 'Involucro opaco',
        genera() { return { s1: rnd(8, 25, 1), l1: scegli([0.25, 0.43, 0.7, 0.8]), C: scegli([5, 6, 7, 7.5]), s3: rnd(4, 14, 1), l3: scegli([0.032, 0.035, 0.04]), s4: rnd(1, 3, 0.5), l4: scegli([0.35, 0.7]), A: rnd(8, 30, 1), ti: 20, te: rnd(-8, 8, 1) }; },
        testo: v => r`Parete di ${v.A} m², dall'esterno: muratura ${v.s1} cm (\(\lambda = ${fmt(v.l1)}\)); intercapedine \(C = ${fmt(v.C)}\) W/m²K; isolante ${v.s3} cm (\(\lambda = ${fmt(v.l3)}\)); intonaco ${fmt(v.s4)} cm (\(\lambda = ${fmt(v.l4)}\)). \(h_i = 8\), \(h_e = 23\) W/m²K. Interno ${v.ti} °C, esterno ${v.te} °C.`,
        risposte: v => { const R = 1 / 23 + v.s1 / 100 / v.l1 + 1 / v.C + v.s3 / 100 / v.l3 + v.s4 / 100 / v.l4 + 1 / 8; return [
          { nome: 'Trasmittanza U', unita: 'W/m²K', calc: () => 1 / R },
          { nome: 'Flusso Φ', unita: 'W', calc: () => v.A * (v.ti - v.te) / R },
        ]; },
        soluzione: v => { const p = [1 / 23, v.s1 / 100 / v.l1, 1 / v.C, v.s3 / 100 / v.l3, v.s4 / 100 / v.l4, 1 / 8], R = p.reduce((a, b) => a + b); return r`\(\Sigma R = ${p.map(x => fmt(x, 3)).join(' + ')} = ${fmt(R, 3)}\) m²K/W<br>\(U = ${fmt(1 / R, 3)}\) W/m²K<br>\(\Phi = ${fmt(1 / R, 3)} \times ${v.A} \times ${v.ti - v.te} = ${fmt(v.A * (v.ti - v.te) / R, 1)}\) W`; },
      },
      {
        id: 'in-i02', titolo: 'Temperatura dentro la parete', tipo: 'Involucro opaco',
        genera() { return { s1: rnd(12, 30, 1), l1: scegli([0.36, 0.5, 0.72]), s2: rnd(6, 16, 1), l2: scegli([0.035, 0.04]), te: rnd(-8, 5, 1) }; },
        testo: v => r`Parete: muratura ${v.s1} cm (\(\lambda = ${fmt(v.l1)}\)) all'interno, cappotto ${v.s2} cm (\(\lambda = ${fmt(v.l2)}\)) all'esterno. \(R_{si} = 0{,}13\), \(R_{se} = 0{,}04\). Interno 20 °C, esterno ${v.te} °C. Calcola il flusso specifico e la temperatura tra muratura e isolante.`,
        risposte: v => { const R1 = v.s1 / 100 / v.l1, R2 = v.s2 / 100 / v.l2, R = 0.13 + R1 + R2 + 0.04, phi = (20 - v.te) / R; return [
          { nome: 'Flusso specifico φ', unita: 'W/m²', calc: () => phi },
          { nome: 'Temperatura muratura/isolante', unita: '°C', calc: () => 20 - phi * (0.13 + R1) },
        ]; },
        soluzione: v => { const R1 = v.s1 / 100 / v.l1, R2 = v.s2 / 100 / v.l2, R = 0.13 + R1 + R2 + 0.04, phi = (20 - v.te) / R; return r`\(R_{tot} = 0{,}13 + ${fmt(R1, 3)} + ${fmt(R2, 3)} + 0{,}04 = ${fmt(R, 3)}\)<br>\(\varphi = ${20 - v.te}/${fmt(R, 3)} = ${fmt(phi, 2)}\) W/m²<br>Dall'interno: \(t_x = 20 - ${fmt(phi, 2)} \times (0{,}13 + ${fmt(R1, 3)}) = ${fmt(20 - phi * (0.13 + R1), 2)}\) °C. Con il cappotto la muratura resta calda.`; },
      },
      {
        id: 'in-i03', titolo: 'Bilancio istantaneo di un vetro', tipo: 'Involucro trasparente',
        genera() { return { A: rnd(2, 12, 1), U: scegli([1.1, 1.4, 1.8, 2.3, 2.8]), tau: rnd(0.4, 0.8, 0.05), alfa: rnd(0.05, 0.2, 0.05), I: rnd(150, 500, 50), te: rnd(-8, 10, 1) }; },
        testo: v => r`Vetro di ${v.A} m², \(U = ${fmt(v.U)}\) W/m²K, \(\tau = ${fmt(v.tau)}\), \(\alpha = ${fmt(v.alfa)}\), \(h_e = 23\) W/m²K. Radiazione ${v.I} W/m², interno 20 °C, esterno ${v.te} °C. Calcola il fattore solare e il bilancio istantaneo (positivo se entrante).`,
        risposte: v => { const g = gVetro(v.tau, v.alfa, v.U, 23); return [
          { nome: 'Fattore solare g', unita: '—', calc: () => g },
          { nome: 'Bilancio Φ', unita: 'W', puoNegativo: true, calc: () => (g * v.I - v.U * (20 - v.te)) * v.A },
        ]; },
        soluzione: v => { const g = gVetro(v.tau, v.alfa, v.U, 23), P = (g * v.I - v.U * (20 - v.te)) * v.A; return r`\(N_i = ${fmt(v.U)}/23 = ${fmt(v.U / 23, 4)}\); \(g = ${fmt(v.tau)} + ${fmt(v.U / 23, 4)} \times ${fmt(v.alfa)} = ${fmt(g, 4)}\)<br>\(\Phi = (${fmt(g, 4)} \times ${v.I} - ${fmt(v.U)} \times ${20 - v.te}) \times ${v.A} = ${fmt(P, 1)}\) W ${P >= 0 ? '(entrante)' : '(uscente: perde più di quanto guadagna)'}`; },
      },
      {
        id: 'in-i04', titolo: 'Trasmittanza di un serramento', tipo: 'Serramenti',
        genera() { return { b: rnd(0.8, 1.6, 0.1), h: rnd(1.2, 2.4, 0.1), t: scegli([0.08, 0.1, 0.12]), Ug: scegli([0.6, 1.0, 1.1, 1.4, 2.3]), Uf: scegli([1.0, 1.3, 1.8, 2.2]), psi: scegli([0.04, 0.06, 0.08]) }; },
        testo: v => r`Finestra a un'anta ${fmt(v.b)} × ${fmt(v.h)} m, con telaio di larghezza ${fmt(v.t * 100)} cm su tutti i lati. \(U_{gl} = ${fmt(v.Ug)}\), \(U_f = ${fmt(v.Uf)}\) W/m²K, \(\Psi_g = ${fmt(v.psi)}\) W/mK.`,
        risposte: v => { const bg = v.b - 2 * v.t, hg = v.h - 2 * v.t, Ag = bg * hg, Aw = v.b * v.h, l = 2 * (bg + hg); return [
          { nome: 'Area del vetro', unita: 'm²', calc: () => Ag },
          { nome: 'U_w', unita: 'W/m²K', calc: () => (Ag * v.Ug + (Aw - Ag) * v.Uf + v.psi * l) / Aw },
        ]; },
        soluzione: v => { const bg = v.b - 2 * v.t, hg = v.h - 2 * v.t, Ag = bg * hg, Aw = v.b * v.h, Af = Aw - Ag, l = 2 * (bg + hg); return r`Vetro \(${fmt(bg, 2)} \times ${fmt(hg, 2)} = ${fmt(Ag, 3)}\) m²; \(A_w = ${fmt(Aw, 3)}\), \(A_f = ${fmt(Af, 3)}\) m²; \(l_g = ${fmt(l, 2)}\) m<br>\(U_w = \dfrac{${fmt(Ag, 3)} \times ${fmt(v.Ug)} + ${fmt(Af, 3)} \times ${fmt(v.Uf)} + ${fmt(v.psi)} \times ${fmt(l, 2)}}{${fmt(Aw, 3)}} = ${fmt((Ag * v.Ug + Af * v.Uf + v.psi * l) / Aw, 3)}\) W/m²K`; },
      },
      {
        id: 'in-i05', titolo: 'Massa frontale', tipo: 'Massa e inerzia',
        genera() { return { s1: rnd(10, 30, 1), r1: scegli([800, 1200, 1800, 2400]), s2: rnd(4, 16, 1), r2: scegli([15, 30, 100, 150]), s3: rnd(1, 3, 0.5) }; },
        testo: v => r`Parete con muratura ${v.s1} cm (\(\rho = ${v.r1}\) kg/m³), isolante ${v.s2} cm (\(\rho = ${v.r2}\) kg/m³) e intonaco ${fmt(v.s3)} cm (\(\rho = 1400\) kg/m³). Massa frontale?`,
        risposte: v => [{ nome: 'Massa frontale', unita: 'kg/m²', calc: () => v.s1 / 100 * v.r1 + v.s2 / 100 * v.r2 + v.s3 / 100 * 1400 }],
        soluzione: v => r`\(m_f = ${fmt(v.s1 / 100)} \times ${v.r1} + ${fmt(v.s2 / 100)} \times ${v.r2} + ${fmt(v.s3 / 100)} \times 1400 = ${fmt(v.s1 / 100 * v.r1 + v.s2 / 100 * v.r2 + v.s3 / 100 * 1400, 1)}\) kg/m². L'isolante pesa quasi nulla: la massa la dà la muratura.`,
      },
    ],

    quiz: [
      { id: 'in-q01', d: 'Un fattore di forma S/V basso indica un edificio:', o: ['compatto, con minori dispersioni', 'molto articolato e dispersivo', 'con molte finestre', 'molto alto'], c: 0, s: 'Meno superficie disperdente per lo stesso volume riscaldato.' },
      { id: 'in-q02', d: 'Per sfruttare la massa termica della muratura, l\'isolante va messo:', o: ['all\'esterno (cappotto)', 'all\'interno', 'indifferentemente', 'in mezzo, sempre'], c: 0, s: 'La resistenza totale è la stessa, ma con il cappotto la massa resta a contatto con l\'ambiente interno.' },
      { id: 'in-q03', d: 'Lo sfasamento di una parete è:', o: ['il ritardo con cui il picco di temperatura esterna arriva all\'interno', 'la riduzione dell\'ampiezza dell\'onda termica', 'la differenza tra U invernale ed estiva', 'il rapporto S/V'], c: 0, s: 'Si misura in ore; ottimale intorno a 12-14 h.' },
      { id: 'in-q04', d: 'La trasmittanza termica periodica Y_IE vale:', o: ['U × f (fattore di attenuazione)', 'U / f', 'U + f', '1 / U'], c: 0, s: 'Combina isolamento e inerzia; è un requisito per l\'estate.' },
      { id: 'in-q05', d: 'Un ponte termico lineare si caratterizza con:', o: ['Ψ in W/mK', 'U in W/m²K', 'λ in W/mK', 'χ in W/K'], c: 0, s: 'Φ = Ψ·L·Δt. χ è per i ponti puntuali.' },
      { id: 'in-q06', d: 'Il fattore solare g di un vetro comprende:', o: ['la radiazione trasmessa più la quota assorbita e ceduta all\'interno', 'solo la radiazione trasmessa', 'solo la luce visibile', 'la trasmittanza U'], c: 0, s: 'g = τ + Ni·α, con Ni = U/he.' },
      { id: 'in-q07', d: 'In estate, con fuori 30 °C e dentro 26 °C, il flusso attraverso un vetro soleggiato è:', o: ['g·I + U·(te − ti)', 'g·I − U·(ti − te)', 'solo g·I', 'solo U·Δt'], c: 0, s: 'Sia il sole sia la conduzione portano calore verso l\'interno.' },
      { id: 'in-q08', d: 'Un vetro è selettivo se:', o: ['τv/g > 1,25', 'g > 0,8', 'U < 1 W/m²K', 'τv < 0,5'], c: 0, s: 'Fa passare molta luce e poca energia solare.' },
      { id: 'in-q09', d: 'Le schermature più efficaci contro il surriscaldamento sono:', o: ['esterne', 'interne', 'nell\'intercapedine, sempre', 'le tende interne scure'], c: 0, s: 'Fermano il sole prima che superi il vetro.' },
      { id: 'in-q10', d: 'Su una facciata sud conviene di solito:', o: ['un aggetto orizzontale', 'lamelle verticali', 'nessuna schermatura', 'vetri a specchio'], c: 0, s: 'D\'estate il sole a mezzogiorno è alto: l\'aggetto lo ferma, d\'inverno (sole basso) lo lascia entrare.' },
      { id: 'in-q11', d: 'Il coating basso-emissivo di un vetrocamera serve a:', o: ['ridurre lo scambio per irraggiamento infrarosso nell\'intercapedine', 'aumentare il fattore solare', 'rendere il vetro più resistente', 'filtrare la luce visibile'], c: 0, s: 'ε = 0,01-0,06: riflette l\'infrarosso e abbassa U.' },
      { id: 'in-q12', d: 'Nel calcolo di Uw, la lunghezza l_g è:', o: ['il perimetro visibile di tutti i vetri', 'il perimetro esterno del telaio', 'l\'altezza della finestra', 'la diagonale del vetro'], c: 0, s: 'È lungo il bordo del vetro che c\'è il distanziatore (ponte termico Ψg).' },
      { id: 'in-q13', d: 'Raddoppiando lo spessore dell\'isolante da 10 a 20 cm, U:', o: ['si riduce, ma meno della metà del guadagno ottenuto dai primi 10 cm', 'si dimezza esattamente', 'non cambia', 'raddoppia'], c: 0, s: 'U = 1/R: l\'effetto dei centimetri in più è decrescente.' },
      { id: 'in-q14', d: 'Gli effetti dei ponti termici NON includono:', o: ['l\'aumento della massa frontale', 'il rischio di muffa', 'maggiori dispersioni', 'temperature superficiali più basse'], c: 0, s: 'I ponti termici aumentano dispersioni, condensa e discomfort.' },
    ],

    aperte: [
      {
        id: 'in-a01', d: 'Cosa sono i ponti termici, perché si formano e quali problemi causano?',
        punti: ['Zone in cui la resistenza cambia e il flusso aumenta (UNI EN ISO 10211)', 'Cause geometriche (spigoli, giunti) e materiche (pilastri, travi, balconi)', 'Lineari Ψ [W/mK] e puntuali χ', 'Φ = Ψ·L·Δt', 'Effetti: muffa e condensa, comfort, durabilità, +20-30% dispersioni', 'Soluzioni: continuità dell\'isolante, cappotto, taglio termico'],
        modello: r`<p>Un <b>ponte termico</b> è una zona localizzata dell'involucro dove la resistenza termica cambia e il calore passa più facilmente. Si forma per motivi <b>geometrici</b>, quando superficie interna ed esterna sono diverse (spigoli, giunti parete-solaio o parete-finestra), o <b>materici</b>, quando un materiale più conduttivo attraversa lo strato isolante (pilastri, travi, cordoli, solette dei balconi). Può essere lineare, caratterizzato dalla trasmittanza lineica Ψ [W/mK] con \(\Phi = \Psi L \Delta t\), o puntuale (χ). Le conseguenze sono maggiori dispersioni (fino al 20-30%), superfici interne più fredde con rischio di <b>condensa e muffa</b>, minor comfort e degrado dei materiali. Si correggono garantendo la continuità dell'isolamento, ad esempio con il cappotto esterno o con elementi a taglio termico.</p>`,
      },
      {
        id: 'in-a02', d: 'Spiega inerzia termica, sfasamento e attenuazione, e il ruolo della posizione dell\'isolante.',
        punti: ['Regime variabile, soprattutto in estate', 'Massa frontale Σρs e capacità termica', 'Sfasamento: ritardo in ore (ottimale 12-14 h)', 'Attenuazione f, trasmittanza periodica Y_IE = U·f', 'Isolante esterno: la massa resta in contatto con l\'interno', 'Resistenza uguale, comportamento dinamico diverso'],
        modello: r`<p>L'<b>inerzia termica</b> è la capacità di un elemento di accumulare calore e rilasciarlo lentamente, smorzando le variazioni di temperatura esterna. Dipende dalla <b>massa frontale</b> \(\sum\rho s\) e dalla capacità termica dei materiali. L'onda termica esterna attraversa la parete con un ritardo, lo <b>sfasamento</b> (ottimale 12-14 ore, così il picco pomeridiano arriva di notte), e con un'ampiezza ridotta secondo il <b>fattore di attenuazione</b> \(f\). La norma usa la trasmittanza periodica \(Y_{IE} = U\cdot f\). La posizione dell'isolante non cambia la resistenza totale ma cambia il comportamento dinamico: con il cappotto esterno la massa della muratura resta a contatto con l'ambiente interno e ne stabilizza la temperatura; con l'isolante interno la massa è "scollegata" e serve poco.</p>`,
      },
      {
        id: 'in-a03', d: 'Descrivi il bilancio energetico di una superficie vetrata e il significato del fattore solare.',
        punti: ['τ + ρ + α = 1', 'Tre contributi: trasmesso, assorbito e riemesso all\'interno (Ni = U/he), conduzione', 'g = τ + Ni·α', 'Φ = (g·I − U·Δt)·A in inverno; in estate si sommano', 'Se diretta e diffusa hanno coefficienti diversi: un g per ciascuna'],
        modello: r`<p>La radiazione solare che colpisce un vetro viene in parte riflessa, in parte assorbita e in parte trasmessa (\(\tau + \rho + \alpha = 1\)). Verso l'interno arrivano la quota <b>trasmessa</b> \(\tau I\) e una parte della quota <b>assorbita</b>, che il vetro, scaldandosi, cede in parte all'interno: \(N_i\,\alpha\,I\) con \(N_i = U_{gl}/h_e\). Il <b>fattore solare</b> \(g = \tau + N_i\alpha\) riassume quanta energia solare entra. A questo si aggiunge lo scambio per differenza di temperatura \(U\,\Delta t\). In inverno \(\Phi = (g I - U(t_i - t_e))A\): il sole è un guadagno, la conduzione una perdita. In estate, con fuori più caldo, entrambi i termini portano calore dentro, e conta soprattutto un \(g\) basso o una schermatura.</p>`,
      },
      {
        id: 'in-a04', d: 'Come si sceglie un vetro e come si progettano le schermature?',
        punti: ['τv luce, g energia solare, U calore', 'Selettività τv/g > 1,25', 'Vetrocamera, gas, basso-emissivi', 'Sud: g basso o schermature; nord: τv alto', 'Schermature esterne più efficaci', 'Aggetti orizzontali a sud, verticali a est/ovest; fisse o mobili', 'Più vetro non conviene oltre il 25% circa'],
        modello: r`<p>Un vetro si descrive con tre numeri: \(\tau_v\) (quanta luce passa), \(g\) (quanta energia solare) e \(U\) (quanto calore per differenza di temperatura). Per isolare si usano vetrocamera doppi o tripli con gas nobili e coating basso-emissivi. Un vetro è <b>selettivo</b> se \(\tau_v/g &gt; 1{,}25\): molta luce, poco calore. La scelta dipende dall'orientamento: a sud servono un \(g\) basso o schermature, a nord conta una \(\tau_v\) alta. Le <b>schermature esterne</b> sono le più efficaci perché fermano il sole prima del vetro; gli <b>aggetti orizzontali</b> funzionano a sud (sole estivo alto, invernale basso), le <b>lamelle verticali</b> a est e ovest (sole basso). I sistemi mobili si adattano alle condizioni. Aumentare il vetro oltre circa il 25% non riduce più la luce artificiale ma aumenta dispersioni e surriscaldamento.</p>`,
      },
    ],

    flashcard: [
      { id: 'in-c01', f: 'Fattore di forma', r: 'S/V: superficie disperdente / volume riscaldato. Basso = compatto = meno dispersioni' },
      { id: 'in-c02', f: 'Temperatura di un\'interfaccia', r: r`\(t_x = t_e + \varphi\sum_{e\to x}R\), con \(\varphi = U\Delta t\)` },
      { id: 'in-c03', f: 'Ponte termico lineare', r: r`\(\Phi = \Psi L \Delta t\), Ψ in W/mK` },
      { id: 'in-c04', f: 'Massa frontale', r: r`\(m_f = \sum\rho_j s_j\) [kg/m²]` },
      { id: 'in-c05', f: 'Trasmittanza periodica', r: r`\(Y_{IE} = U\cdot f\)` },
      { id: 'in-c06', f: 'Sfasamento ottimale', r: '12-14 ore' },
      { id: 'in-c07', f: 'Fattore solare del vetro', r: r`\(g = \tau + \frac{U}{h_e}\alpha\)` },
      { id: 'in-c08', f: 'Bilancio di un vetro in inverno', r: r`\(\Phi = (gI - U\Delta t)A\)` },
      { id: 'in-c09', f: 'Trasmittanza del serramento', r: r`\(U_w = \frac{A_gU_g + A_fU_f + \Psi_g l_g}{A_w}\)` },
      { id: 'in-c10', f: 'τv, g, U', r: 'Quanta luce · quanta energia solare · quanto calore passa' },
      { id: 'in-c11', f: 'Vetro selettivo', r: 'τv/g > 1,25' },
      { id: 'in-c12', f: 'Schermature a sud e a est/ovest', r: 'Sud: aggetti orizzontali. Est/ovest: elementi verticali. Meglio esterne.' },
    ],
  };
})();
