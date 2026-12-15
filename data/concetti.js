// ARGOMENTO: Concetti fondamentali
// Fonti: dispensa Maroni-Lobosco, Lezione 2 (18/9/2025) ed Esercitazione 1.1 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;

  FT.contenuti.concetti = {
    teoria: [
      {
        id: 'grandezze', titolo: 'Lavoro, energia e potenza',
        html: r`
<p><b>Energia</b>: capacità di un sistema di far accadere qualcosa, cioè di compiere lavoro o produrre cambiamenti. Si trasferisce come <b>lavoro</b>, <b>calore</b> o <b>radiazione</b> elettromagnetica.</p>
<p><b>Lavoro</b> = forza × spostamento. Se non c'è spostamento (spingo un muro) non c'è lavoro.</p>
<p><b>Potenza</b> = lavoro (o energia) nell'unità di tempo. A parità di lavoro, meno tempo ⇒ più potenza.</p>
\[P = \frac{E}{t}\quad\Longleftrightarrow\quad E = P\cdot t\]
<table class="tab"><tr><th>Grandezza</th><th>Definizione</th><th>Unità SI</th></tr>
<tr><td>Forza</td><td>\(F = m\,a\)</td><td>N = kg·m/s²</td></tr>
<tr><td>Pressione</td><td>\(p = F/A\)</td><td>Pa = N/m²</td></tr>
<tr><td>Lavoro, energia</td><td>\(L = F\cdot s\)</td><td>J = N·m</td></tr>
<tr><td>Potenza</td><td>\(P = L/t\)</td><td>W = J/s</td></tr></table>
<p><b>Analogia idraulica</b>: la potenza è la "portata" di energia (come i litri al minuto di un rubinetto), l'energia è la quantità totale d'acqua. Esempio dalla lezione: una batteria da 75 kWh caricata in 24 h chiede 3,1 kW; una da 0,19 kWh caricata in 2 minuti chiede 5,7 kW. <b>Il tempo è il fattore determinante.</b></p>
<p>Ordini di grandezza: mW (orologio) · W (lampadina, laptop) · kW (forno; il contatore di casa è limitato a 3–4,5 kW) · MW (industria, treno) · GW (regione, nazione).</p>`,
      },
      {
        id: 'unita', titolo: 'Unità di misura e conversioni',
        html: r`
<ul>
<li>\(1\ \text{Wh} = 1\ \text{W} \times 3600\ \text{s} = 3600\ \text{J}\) &nbsp;⇒&nbsp; \(1\ \text{kWh} = 3{,}6\cdot10^6\ \text{J} = 3{,}6\ \text{MJ}\)</li>
<li>\(1\ \text{cal} = 4{,}186\ \text{J}\) &nbsp;⇒&nbsp; \(1\ \text{kcal} = 4186\ \text{J} = 1{,}163\ \text{Wh}\)</li>
<li>\(T\,[\text{K}] = t\,[°\text{C}] + 273{,}15\) &nbsp; e &nbsp; \(\Delta T\,[\text{K}] = \Delta t\,[°\text{C}]\)</li>
<li>\(t_{°F} = \tfrac{9}{5}\,t_{°C} + 32\) &nbsp;⇔&nbsp; \(t_{°C} = \tfrac{5}{9}\,(t_{°F} - 32)\)</li>
<li>\(1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3\)</li>
</ul>
<p><b>Metodo sicuro</b>: moltiplica per frazioni che valgono 1, ad esempio \(\left(\frac{3600\ \text{s}}{1\ \text{h}}\right)\), e semplifica le unità come lettere. Se alla fine l'unità non torna, il conto è sbagliato.</p>`,
      },
      {
        id: 'primaria', titolo: 'Energia primaria e fattori di conversione',
        html: r`
<p><b>Energia primaria</b>: il potenziale energetico delle fonti naturali, non ancora trasformate. Si usa in modo <b>diretto</b> (il metano bruciato in casa) o <b>indiretto</b>, trasformata in un vettore secondario (l'elettricità prodotta in centrale e portata con i cavi).</p>
<p><b>Fonti primarie</b>: naturali, rinnovabili o no. <b>Fonti secondarie</b>: create dall'uomo a partire dalle primarie (l'energia elettrica).</p>
<p>Per confrontare energie di natura diversa (gas, elettricità…) le si porta tutte in energia primaria:</p>
\[E_P = E_{finale}\cdot f_P\]
<table class="tab"><tr><th>Vettore</th><th>\(f_{P}\)</th></tr>
<tr><td>Gas naturale</td><td>1,05 (non rinnovabile); circa 1 negli esercizi</td></tr>
<tr><td>Elettricità dalla rete</td><td>\(f_{P,nren} = 1{,}95\) · \(f_{P,ren} = 0{,}47\) · <b>\(f_{P,tot} = 2{,}42\)</b></td></tr>
<tr><td>Elettricità rinnovabile prodotta in sito</td><td>0 (non rinnovabile)</td></tr></table>
<p>Il fattore dell'elettricità è alto perché il rendimento medio nazionale di produzione è intorno al 50%, più le perdite di trasporto. Esempio: due case identiche consumano 1000 kWh elettrici. Quella con il fotovoltaico consuma 0 kWh primari non rinnovabili, quella che compra dalla rete \(1000 \times 1{,}95 = 1950\) kWh. Per questo hanno <b>classi energetiche diverse</b>: la classe (da A4 a G) dipende dall'energia primaria non rinnovabile.</p>
<p><b>Carbon intensity</b>: CO₂ emessa per unità di elettricità prodotta; dice quanto è "verde" il sistema elettrico di un Paese.</p>
<div class="nota">Negli esercizi dell'esercitazione si usa \(f_P = 2{,}42\) per l'elettricità (fattore <i>totale</i>) e 1 per il gas. Leggi sempre quale fattore dà il testo.</div>`,
      },
      {
        id: 'calore', titolo: 'Calore, temperatura e calore specifico',
        html: r`
<p><b>Calore \(Q\)</b>: energia trasferita a causa di una differenza di temperatura, spontaneamente dal corpo più caldo al più freddo, fino all'<b>equilibrio termico</b>. Non è una sostanza ("fluido calorico"), è energia in transito. La <b>caloria</b> è il calore che porta 1 g d'acqua da 14,5 a 15,5 °C.</p>
<p><b>Temperatura</b>: misura dell'agitazione delle molecole (la loro energia cinetica), non di tutta l'energia interna. Lo <b>zero assoluto</b> (−273,15 °C = 0 K) è la temperatura a cui le molecole non si muovono più.</p>
<h4>Calore sensibile</h4>
\[Q = m\,c\,(T_f - T_i)\qquad C = m\,c\]
<ul>
<li>\(c\) <b>calore specifico</b> [J/kgK]: calore per alzare di 1 K un kg di materiale. Acqua \(c = 4186\) J/kgK \(= 1\) kcal/kg°C.</li>
<li>\(C\) <b>capacità termica</b> [J/K]: dipende anche dalla massa.</li>
<li>Se \(Q &lt; 0\) il calore è <b>sottratto</b> al corpo (si raffredda).</li>
<li>Per l'acqua \(\rho = 1\) kg/dm³: 1 litro = 1 kg.</li>
</ul>
<h4>Calore latente e potere calorifico</h4>
<p><b>Calore latente</b>: energia che serve per un cambiamento di stato, senza aumento di temperatura (a 1 atm l'acqua che bolle resta a 100 °C finché non è tutta vapore).</p>
<p><b>Potere calorifico</b>: calore della combustione completa di 1 kg di combustibile. Il <b>PCS</b> (superiore) conta anche il calore latente del vapore d'acqua prodotto; il <b>PCI</b> (inferiore) no.</p>`,
      },
      {
        id: 'stati', titolo: 'Sostanze pure e passaggi di stato',
        html: r`
<p><b>Sostanza pura</b>: composizione chimica costante in tutta la massa.</p>
<ul>
<li><b>Solido</b>: molecole in un reticolo, vibrano sul posto.</li>
<li><b>Liquido</b>: distanze simili, ma i gruppi di molecole scorrono l'uno sull'altro.</li>
<li><b>Aeriforme</b>: molecole lontane e disordinate.</li>
</ul>
<p>Scaldando acqua a 1 atm: <b>liquido sottoraffreddato</b> (sotto 100 °C) → <b>liquido saturo</b> (a 100 °C, sta per evaporare) → <b>miscela satura</b> liquido-vapore → <b>vapore saturo</b> (sta per condensare) → <b>vapore surriscaldato</b>.</p>
<p><b>Temperatura di saturazione</b>: a pressione data, la temperatura a cui inizia l'ebollizione. <b>Pressione di saturazione</b>: a temperatura data, la pressione a cui inizia. Più pressione ⇒ si bolle a temperatura più alta (pentola a pressione); in montagna la pressione è minore e l'acqua bolle sotto 100 °C.</p>
<p><b>Punto triplo</b>: stato in cui le tre fasi coesistono in equilibrio.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Confondere <b>kW</b> (potenza) con <b>kWh</b> (energia). "Una caldaia da 25 kW" dice quanto è potente, non quanto consuma.</li>
<li>Dimenticare di portare i minuti in ore: 2 h 42 min = <b>2,7 h</b>, non 2,42 h.</li>
<li>Usare °C dove serve K in una temperatura assoluta. Nelle <i>differenze</i> invece è indifferente.</li>
<li>Confrontare consumi di vettori diversi (gas ed elettricità) senza portarli in energia primaria.</li>
<li>Sbagliare il segno di Q: se la temperatura scende, Q è negativo (calore sottratto).</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  E["Energia [J, kWh]"]:::base --> L["Lavoro<br/>L = F·s"]
  E --> Q["Calore Q<br/>energia in transito per Δt"]
  E --> P["Potenza P = E/t<br/>[W = J/s]"]:::chiave
  E --> EP["Energia primaria<br/>E_P = E · f_P"]:::chiave
  EP --> FP["f_P elettricità 2,42 (tot)<br/>1,95 non rinnovabile<br/>gas ≈ 1"]
  EP --> CL["Classe energetica<br/>A4 … G"]
  Q --> T["Temperatura<br/>K = °C + 273,15"]
  Q --> SENS["Calore sensibile<br/>Q = m·c·ΔT"]:::chiave
  Q --> LAT["Calore latente<br/>passaggi di stato"]
  LAT --> ST["Saturazione, punto triplo"]
  SENS --> C["c calore specifico [J/kgK]<br/>C = m·c capacità termica"]
  E --> U["Conversioni<br/>1 kWh = 3,6 MJ<br/>1 kcal = 1,163 Wh"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click P "#/arg/concetti/teoria/grandezze"
  click U "#/arg/concetti/teoria/unita"
  click EP "#/arg/concetti/teoria/primaria"
  click SENS "#/arg/concetti/teoria/calore"
  click LAT "#/arg/concetti/teoria/calore"
  click ST "#/arg/concetti/teoria/stati"`,

    formule: [
      { nome: 'Potenza ed energia', tex: r`P = \frac{E}{t}\qquad E = P\,t`, simboli: r`\(E\) energia [J o kWh], \(t\) tempo [s o h]`, unita: 'W', memoria: true },
      { nome: 'Wattora e joule', tex: r`1\ \text{kWh} = 3{,}6\cdot10^{6}\ \text{J}`, simboli: '1 Wh = 3600 J', unita: '—', memoria: true },
      { nome: 'Caloria', tex: r`1\ \text{kcal} = 4186\ \text{J} = 1{,}163\ \text{Wh}`, simboli: '1 cal = 4,186 J', unita: '—', memoria: true },
      { nome: 'Kelvin', tex: r`T\,[\text{K}] = t\,[°\text{C}] + 273{,}15`, simboli: r`\(\Delta T\) [K] = \(\Delta t\) [°C]`, unita: 'K', memoria: true },
      { nome: 'Fahrenheit', tex: r`t_{°C} = \tfrac{5}{9}\,(t_{°F} - 32)`, simboli: r`inversa: \(t_{°F} = \tfrac95 t_{°C} + 32\)`, unita: '°C', memoria: false },
      { nome: 'Energia primaria', tex: r`E_P = E\cdot f_P`, simboli: r`\(f_P\) fattore di conversione: elettricità 2,42 (tot) / 1,95 (nren), gas ≈ 1`, unita: 'kWh_EP', memoria: true },
      { nome: 'Calore sensibile', tex: r`Q = m\,c\,(T_f - T_i)`, simboli: r`\(m\) massa [kg], \(c\) calore specifico [J/kgK]; acqua \(c = 4186\)`, unita: 'J', memoria: true },
      { nome: 'Massa da volume', tex: r`m = \rho\,V`, simboli: r`\(\rho\) densità [kg/m³]; acqua 1000 kg/m³ = 1 kg/L`, unita: 'kg', memoria: true },
      { nome: 'Capacità termica', tex: r`C = m\,c`, simboli: 'J/K', unita: 'J/K', memoria: false },
    ],

    svolti: [
      {
        id: 'co-s01', titolo: 'Da kWh a joule', fonte: 'Esercitazione 1.1, n. 1', tipo: 'Unità di misura',
        testo: r`Determinare a quanti J corrisponde 1 kWh.`,
        passi: [
          { t: 'Definizione', h: r`1 W = 1 J/s, quindi 1 Wh è la energia di 1 W per un'ora: \(1\ \text{Wh} = 1\ \tfrac{\text{J}}{\text{s}} \times 3600\ \text{s} = 3600\ \text{J}\).` },
          { t: 'Calcolo', h: r`\[1\ \text{kWh} = 1000\ \text{Wh} \times \frac{3600\ \text{J}}{1\ \text{Wh}} = 3{,}6\cdot10^6\ \text{J}\]` },
        ],
        risultato: r`1 kWh = 3,6·10⁶ J = 3,6 MJ`,
        verifica: () => [['J', 1000 * 3600, 3.6e6]],
      },
      {
        id: 'co-s02', titolo: 'Da kcal a Wh', fonte: 'Esercitazione 1.1, n. 2', tipo: 'Unità di misura',
        testo: r`Determinare a quanti Wh corrisponde 1 kcal.`,
        passi: [
          { t: 'Da kcal a J', h: r`\(1\ \text{kcal} = 1000\ \text{cal} \times 4{,}186\ \text{J/cal} = 4186\ \text{J}\)` },
          { t: 'Da J a Wh', h: r`\[4186\ \text{J} \times \frac{1\ \text{Wh}}{3600\ \text{J}} = 1{,}163\ \text{Wh}\]` },
        ],
        risultato: r`1 kcal = 1,163 Wh`,
        verifica: () => [['Wh', 4186 / 3600, 1.163]],
      },
      {
        id: 'co-s03', titolo: 'Da Fahrenheit a Celsius e kelvin', fonte: 'Esercitazione 1.1, n. 3', tipo: 'Unità di misura',
        testo: r`Qual è la temperatura in kelvin e in Celsius corrispondente a 85 °F?`,
        passi: [
          { t: 'Formula', h: r`\(t_{°F} = \tfrac95 t_{°C} + 32\), quindi \(t_{°C} = \tfrac59(t_{°F} - 32)\).` },
          { t: 'Celsius', h: r`\[t = \tfrac59\,(85 - 32) = 29{,}44\ °\text{C}\]` },
          { t: 'Kelvin', h: r`\[T = 29{,}44 + 273{,}15 = 302{,}59\ \text{K}\]` },
        ],
        risultato: r`29,44 °C = 302,59 K`,
        verifica: () => { const c = 5 / 9 * (85 - 32); return [['C', c, 29.44], ['K', c + 273.15, 302.59]]; },
      },
      {
        id: 'co-s04', titolo: 'Litri in un recipiente', fonte: 'Esercitazione 1.1, n. 4', tipo: 'Unità di misura',
        testo: r`Un recipiente è largo 25 cm, lungo 50 cm e profondo 15 cm. Quanti litri d'acqua contiene?`,
        passi: [
          { t: 'Trucco', h: r`1 litro = 1 dm³. Conviene trasformare subito i centimetri in decimetri.` },
          { t: 'Calcolo', h: r`\[V = 2{,}5 \times 5 \times 1{,}5\ \text{dm}^3 = 18{,}75\ \text{dm}^3 = 18{,}75\ \text{L}\]` },
        ],
        risultato: r`V = 18,75 L`,
        verifica: () => [['V', 2.5 * 5 * 1.5, 18.75]],
      },
      {
        id: 'co-s05', titolo: 'Quale stufa è più potente?', fonte: 'Esercitazione 1.1, n. 5', tipo: 'Energia e potenza',
        testo: r`La stufa A eroga 50 000 Wh di calore in 12 ore, la stufa B 80 000 kcal in 7 giorni (24 h su 24). Quale delle due è più potente?`,
        passi: [
          { t: 'Idea', h: r`La potenza è energia diviso tempo: per confrontarle devo portarle nella stessa unità.` },
          { t: 'Stufa A', h: r`\[P_A = \frac{50\,000\ \text{Wh}}{12\ \text{h}} = 4167\ \text{W} = 4{,}167\ \text{kW}\]` },
          { t: 'Stufa B', h: r`Energia: \(80\,000\ \text{kcal} \times 4186\ \text{J/kcal} = 3{,}349\cdot10^8\ \text{J}\). Tempo: \(7 \times 24 \times 3600 = 604\,800\ \text{s}\).
\[P_B = \frac{3{,}349\cdot10^8}{604\,800} = 553\ \text{W} = 0{,}553\ \text{kW}\]` },
          { t: 'Conclusione', h: r`B eroga più energia in totale, ma in un tempo molto più lungo: <b>A è più potente</b>.` },
        ],
        risultato: r`\(P_A\) = 4,167 kW > \(P_B\) = 0,553 kW`,
        verifica: () => [['PA', 50000 / 12 / 1000, 4.167], ['PB', 80000 * 4186 / (7 * 24 * 3600) / 1000, 0.553]],
      },
      {
        id: 'co-s06', titolo: 'Due radiatori, stesso calore', fonte: 'Esercitazione 1.1, n. 6', tipo: 'Energia e potenza',
        testo: r`Due radiatori scambiano lo stesso calore Q = 5000 kJ con l'ambiente: A in un'ora, B in mezz'ora. Quale eroga una potenza maggiore?`,
        passi: [
          { t: 'Radiatore A', h: r`\[P_A = \frac{5000\ \text{kJ}}{3600\ \text{s}} = 1{,}39\ \text{kW}\]` },
          { t: 'Radiatore B', h: r`\[P_B = \frac{5000\ \text{kJ}}{1800\ \text{s}} = 2{,}78\ \text{kW}\]` },
          { t: 'Conclusione', h: r`Stessa energia in metà tempo ⇒ potenza doppia. B è più potente.` },
        ],
        risultato: r`\(P_A\) = 1,39 kW · \(P_B\) = 2,78 kW`,
        verifica: () => [['PA', 5000 / 3600, 1.39], ['PB', 5000 / 1800, 2.78]],
      },
      {
        id: 'co-s07', titolo: 'Tre lampadine accese', fonte: 'Esercitazione 1.1, n. 7', tipo: 'Energia e potenza',
        testo: r`Tre lampadine a incandescenza da 50 W ciascuna funzionano per 7 ore. Quanta energia consumano in MJ?`,
        passi: [
          { t: 'Energia in Wh', h: r`\(E = P\,t = 3 \times 50\ \text{W} \times 7\ \text{h} = 1050\ \text{Wh}\)` },
          { t: 'In MJ', h: r`\[1050\ \text{Wh} \times 3600\ \text{J/Wh} = 3\,780\,000\ \text{J} = 3{,}78\ \text{MJ}\]` },
        ],
        risultato: r`E = 3,78 MJ`,
        verifica: () => [['E', 3 * 50 * 7 * 3600 / 1e6, 3.78]],
      },
      {
        id: 'co-s08', titolo: 'Caricare uno smartphone', fonte: 'Esercitazione 1.1, n. 8', tipo: 'Energia e potenza',
        testo: r`Uno smartphone ha una batteria da 16 Wh.
<ol type="a"><li>Con un caricatore da 30 W, in quanto tempo si carica?</li><li>Un vecchio caricatore lo carica in 2 h 42 min: che potenza ha?</li><li>In quanto tempo si carica con un caricatore wireless da 7,5 W?</li></ol>`,
        passi: [
          { t: 'a) Tempo con 30 W', h: r`\[t = \frac{E}{P} = \frac{16\ \text{Wh}}{30\ \text{W}} = 0{,}533\ \text{h} = 32\ \text{min}\] (il PDF arrotonda prima a 0,53 h e scrive 31,8 min).` },
          { t: 'b) Ore e minuti', h: r`Attenzione: 42 min = \(42/60 = 0{,}7\) h, quindi \(t = 2{,}7\) h (non 2,42!).` },
          { t: 'b) Potenza', h: r`\[P = \frac{16\ \text{Wh}}{2{,}7\ \text{h}} = 5{,}93\ \text{W}\]` },
          { t: 'c) Wireless', h: r`\[t = \frac{16}{7{,}5} = 2{,}13\ \text{h} = 2\ \text{h}\ 8\ \text{min}\]` },
        ],
        risultato: r`a) circa 32 min · b) P ≈ 5,93 W · c) 2 h 8 min`,
        verifica: () => [['t1 min', 16 / 30 * 60, 32], ['P', 16 / 2.7, 5.93], ['t3 h', 16 / 7.5, 2.133]],
      },
      {
        id: 'co-s09', titolo: 'Ricaricare un\'auto elettrica', fonte: 'Esercitazione 1.1, n. 9', tipo: 'Energia e potenza',
        testo: r`Un'auto ha una batteria da 203,7 kWh. Che potenza servirebbe per caricarla in 10 minuti? Con i 6 kW disponibili nel box, quanto tempo serve per caricarla da 0 al 100%?`,
        passi: [
          { t: 'Potenza per 10 minuti', h: r`\(10\ \text{min} = 1/6\ \text{h}\) \[P = \frac{203{,}7\ \text{kWh}}{1/6\ \text{h}} = 1222\ \text{kW} \approx 1{,}2\ \text{MW}\] La potenza di un'industria: per questo le ricariche ultrarapide sono un problema per la rete.` },
          { t: 'Tempo con 6 kW', h: r`\[t = \frac{203{,}7}{6} = 33{,}95\ \text{h} \approx 34\ \text{h}\]` },
        ],
        risultato: r`P ≈ 1,2 MW · t ≈ 34 h`,
        verifica: () => [['P', 203.7 * 6, 1222], ['t', 203.7 / 6, 33.95]],
      },
      {
        id: 'co-s10', titolo: 'Energia consumata da una caldaia', fonte: 'Esercitazione 1.1, n. 10', tipo: 'Energia e potenza',
        testo: r`Una caldaia da 25 kW funziona in media 7 ore al giorno per 30 giorni. Quanta energia termica consuma, in kWh e in MJ?`,
        passi: [
          { t: 'Ore totali', h: r`\(7\ \text{h/g} \times 30\ \text{g} = 210\ \text{h}\)` },
          { t: 'Energia', h: r`\[Q = 25\ \text{kW} \times 210\ \text{h} = 5250\ \text{kWh}\]` },
          { t: 'In MJ', h: r`\(5250 \times 3{,}6 = 18\,900\ \text{MJ}\)` },
        ],
        risultato: r`Q = 5250 kWh = 18 900 MJ`,
        verifica: () => [['kWh', 25 * 7 * 30, 5250], ['MJ', 25 * 7 * 30 * 3.6, 18900]],
      },
      {
        id: 'co-s11', titolo: 'Energia primaria di un forno elettrico', fonte: 'Esercitazione 1.1, n. 11', tipo: 'Energia primaria',
        testo: r`Quanta energia primaria consuma un forno elettrico da 1 kW collegato alla rete, acceso per 5 ore? (\(f_P = 2{,}42\))`,
        passi: [
          { t: 'Energia elettrica', h: r`\(E_{el} = 1\ \text{kW} \times 5\ \text{h} = 5\ \text{kWh}_{el}\)` },
          { t: 'Energia primaria', h: r`\[E_P = E_{el}\cdot f_P = 5 \times 2{,}42 = 12{,}1\ \text{kWh}_{EP}\] Per ogni kWh che arriva alla presa, a monte se ne consumano 2,42.` },
        ],
        risultato: r`\(E_P\) = 12,1 kWh_EP`,
        verifica: () => [['EP', 5 * 2.42, 12.1]],
      },
      {
        id: 'co-s12', titolo: 'Bollitore a gas o elettrico?', fonte: 'Esercitazione 1.1, n. 12', tipo: 'Energia primaria',
        testo: r`Per l'acqua calda sanitaria si confrontano un bollitore a gas (\(f_P = 1\)) e uno elettrico (\(f_P = 2{,}42\)). Entrambi consumano 2,5 kWh. Quale consuma più energia primaria?`,
        passi: [
          { t: 'Gas', h: r`\(E_P = 2{,}5 \times 1 = 2{,}5\ \text{kWh}_{EP}\)` },
          { t: 'Elettrico', h: r`\(E_P = 2{,}5 \times 2{,}42 = 6{,}05\ \text{kWh}_{EP}\)` },
          { t: 'Conclusione', h: r`Stesso consumo finale, ma il bollitore elettrico consuma 2,4 volte più energia primaria. Il confronto si fa sempre in energia primaria.` },
        ],
        risultato: r`Gas 2,5 kWh_EP · elettrico 6,05 kWh_EP`,
        verifica: () => [['gas', 2.5, 2.5], ['el', 2.5 * 2.42, 6.05]],
      },
      {
        id: 'co-s13', titolo: 'Raffreddare un serbatoio d\'acqua', fonte: 'Esercitazione 1.1, n. 13', tipo: 'Calore e temperatura',
        testo: r`Un serbatoio isolato da 1000 litri contiene acqua a 50 °C. Quanto calore bisogna sottrarre per portarla a 30 °C?`,
        passi: [
          { t: 'Massa', h: r`\(m = \rho V = 1\ \text{kg/dm}^3 \times 1000\ \text{dm}^3 = 1000\ \text{kg}\)` },
          { t: 'Calore sensibile', h: r`\[Q = m\,c\,(T_f - T_i) = 1000 \times 4{,}186 \times (30 - 50) = -83\,720\ \text{kJ}\] La differenza in K è uguale a quella in °C, non serve aggiungere 273,15.` },
          { t: 'Segno', h: r`Q negativo ⇒ calore <b>sottratto</b>: bisogna togliere 83,72 MJ.` },
        ],
        risultato: r`Q = −83,72 MJ`,
        verifica: () => [['Q', 1000 * 4.186 * (30 - 50) / 1000, -83.72]],
      },
      {
        id: 'co-s14', titolo: 'Scaldare 1 m³ di materiali edili', fonte: 'Esercitazione 1.1, n. 14', tipo: 'Calore e temperatura',
        testo: r`Quanta energia serve per scaldare di 20 °C 1 m³ di: mattone pieno (\(\rho = 1700\), \(c = 0{,}84\)); mattone forato (800; 0,84); legno (500; 1,6); lana di roccia (150; 1,01); cartongesso (900; 1,09)? [\(\rho\) in kg/m³, \(c\) in kJ/kgK]`,
        passi: [
          { t: 'Formula', h: r`\(Q = \rho\,V\,c\,\Delta T\), con \(V = 1\ \text{m}^3\) e \(\Delta T = 20\ \text{K}\).` },
          { t: 'Calcoli', h: r`Mattone pieno \(1700 \times 0{,}84 \times 20 = 28\,560\ \text{kJ} = 28{,}6\ \text{MJ}\)<br>Mattone forato \(800 \times 0{,}84 \times 20 = 13{,}4\ \text{MJ}\)<br>Legno \(500 \times 1{,}6 \times 20 = 16\ \text{MJ}\)<br>Lana di roccia \(150 \times 1{,}01 \times 20 = 3{,}0\ \text{MJ}\)<br>Cartongesso \(900 \times 1{,}09 \times 20 = 19{,}6\ \text{MJ}\)` },
          { t: 'Cosa insegna', h: r`I materiali densi (mattone pieno) accumulano molto calore: è la <b>massa termica</b> che vedrai nell'involucro opaco. L'isolante, leggero, ne accumula pochissimo.` },
        ],
        risultato: r`28,6 · 13,4 · 16 · 3,0 · 19,6 MJ`,
        verifica: () => [['pieno', 1700 * 0.84 * 20 / 1000, 28.6], ['forato', 800 * 0.84 * 20 / 1000, 13.4], ['legno', 500 * 1.6 * 20 / 1000, 16], ['lana', 150 * 1.01 * 20 / 1000, 3.0, 0.01], ['cartongesso', 900 * 1.09 * 20 / 1000, 19.6]],
      },
    ],

    facsimili: [
      {
        id: 'co-f01', titolo: 'Bollitore elettrico e caldaia a gas', tipo: 'Energia primaria',
        testo: r`Un bollitore elettrico da 1,2 kW scalda 80 litri d'acqua da 15 °C a 55 °C. Si trascurino le perdite.
<ol type="a"><li>Quanta energia serve, in kWh?</li><li>Quanto tempo impiega?</li><li>Quanta energia primaria consuma (\(f_P = 2{,}42\))?</li><li>Quanta ne consumerebbe una caldaia a gas con \(f_P = 1\) e rendimento 0,9?</li></ol>`,
        suggerimento: r`Prima Q = m·c·ΔT in kJ, poi in kWh dividendo per 3600. Per la caldaia l'energia che entra è Q diviso il rendimento.`,
        passi: [
          { t: 'a) Energia', h: r`\(m = 80\) kg. \[Q = 80 \times 4{,}186 \times 40 = 13\,395\ \text{kJ} = 3{,}72\ \text{kWh}\]` },
          { t: 'b) Tempo', h: r`\[t = \frac{3{,}72\ \text{kWh}}{1{,}2\ \text{kW}} = 3{,}10\ \text{h} \approx 3\ \text{h}\ 6\ \text{min}\]` },
          { t: 'c) Primaria (elettrico)', h: r`\(E_P = 3{,}72 \times 2{,}42 = 9{,}01\ \text{kWh}_{EP}\)` },
          { t: 'd) Primaria (gas)', h: r`Gas consumato \(= 3{,}72 / 0{,}9 = 4{,}13\) kWh; \(E_P = 4{,}13 \times 1 = 4{,}13\ \text{kWh}_{EP}\). Meno della metà dell'elettrico.` },
        ],
        risultato: r`Q = 3,72 kWh · t ≈ 3,1 h · \(E_P\): 9,01 (elettrico) contro 4,13 kWh_EP (gas)`,
        verifica: () => { const Q = 80 * 4.186 * 40 / 3600; return [['Q', Q, 3.72], ['t', Q / 1.2, 3.10], ['EPel', Q * 2.42, 9.01], ['EPgas', Q / 0.9, 4.13]]; },
      },
      {
        id: 'co-f02', titolo: 'Massa termica di un massetto', tipo: 'Calore e temperatura',
        testo: r`Un massetto di calcestruzzo di 30 m², spesso 6 cm (\(\rho = 2200\) kg/m³, \(c = 0{,}88\) kJ/kgK), si scalda da 18 a 22 °C.
<ol type="a"><li>Quanto calore accumula?</li><li>Se il calore arriva da un impianto a pavimento da 1,5 kW, quanto tempo serve?</li></ol>`,
        suggerimento: r`Volume = area × spessore (in metri). Poi Q = ρ V c ΔT, e t = Q/P.`,
        passi: [
          { t: 'Volume e massa', h: r`\(V = 30 \times 0{,}06 = 1{,}8\ \text{m}^3\); \(m = 2200 \times 1{,}8 = 3960\ \text{kg}\)` },
          { t: 'a) Calore', h: r`\[Q = 3960 \times 0{,}88 \times 4 = 13\,939\ \text{kJ} = 3{,}87\ \text{kWh}\]` },
          { t: 'b) Tempo', h: r`\(t = 3{,}87 / 1{,}5 = 2{,}58\ \text{h}\): per questo gli impianti a pavimento sono "lenti" ad andare a regime.` },
        ],
        risultato: r`Q ≈ 13,9 MJ = 3,87 kWh · t ≈ 2,6 h`,
        verifica: () => { const Q = 2200 * 1.8 * 0.88 * 4; return [['Q kJ', Q, 13939], ['kWh', Q / 3600, 3.87], ['t', Q / 3600 / 1.5, 2.58]]; },
      },
    ],

    interattivi: [
      {
        id: 'co-i01', titolo: 'Conversioni di energia', tipo: 'Unità di misura',
        genera() { return { kwh: rnd(2, 60, 0.5), kcal: rnd(500, 20000, 100) }; },
        testo: v => r`Converti: (1) ${fmt(v.kwh)} kWh in MJ; (2) ${fmt(v.kcal)} kcal in kWh.`,
        risposte: v => [
          { nome: `${fmt(v.kwh)} kWh in MJ`, unita: 'MJ', calc: () => v.kwh * 3.6 },
          { nome: `${fmt(v.kcal)} kcal in kWh`, unita: 'kWh', calc: () => v.kcal * 4186 / 3.6e6 },
        ],
        soluzione: v => r`\(${fmt(v.kwh)} \times 3{,}6 = ${fmt(v.kwh * 3.6, 2)}\) MJ<br>\(${fmt(v.kcal)} \times 4186\ \text{J} = ${fmt(v.kcal * 4186 / 1e6, 3)}\cdot10^6\) J, diviso \(3{,}6\cdot10^6\) ⇒ \(${fmt(v.kcal * 4186 / 3.6e6, 3)}\) kWh (oppure \(${fmt(v.kcal)} \times 1{,}163\) Wh)`,
      },
      {
        id: 'co-i02', titolo: 'Temperature', tipo: 'Unità di misura',
        genera() { return { f: rnd(-10, 110, 1) }; },
        testo: v => r`Un termometro americano segna ${v.f} °F. Quanto vale la temperatura in °C e in K?`,
        risposte: v => [
          { nome: 'Temperatura in °C', unita: '°C', calc: () => 5 / 9 * (v.f - 32) },
          { nome: 'Temperatura in K', unita: 'K', calc: () => 5 / 9 * (v.f - 32) + 273.15 },
        ],
        soluzione: v => { const c = 5 / 9 * (v.f - 32); return r`\(t = \tfrac59(${v.f} - 32) = ${fmt(c, 2)}\) °C<br>\(T = ${fmt(c, 2)} + 273{,}15 = ${fmt(c + 273.15, 2)}\) K`; },
      },
      {
        id: 'co-i03', titolo: 'Tempo di ricarica', tipo: 'Energia e potenza',
        genera() { const d = scegli([['monopattino', 0.3, 0.5], ['bici elettrica', 0.5, 0.8], ['auto elettrica', 40, 90]]); return { dev: d[0], E: rnd(d[1], d[2], d[1] < 1 ? 0.05 : 5), P: d[1] < 1 ? scegli([0.1, 0.15, 0.2]) : scegli([3, 7.4, 11, 22]) }; },
        testo: v => r`La batteria di un/una ${v.dev} contiene ${fmt(v.E)} kWh. Il caricatore eroga ${fmt(v.P)} kW. Quante ore servono per una ricarica completa (senza perdite)?`,
        risposte: v => [{ nome: 'Tempo', unita: 'h', calc: () => v.E / v.P }],
        soluzione: v => r`\(t = E/P = ${fmt(v.E)}/${fmt(v.P)} = ${fmt(v.E / v.P, 2)}\) h`,
      },
      {
        id: 'co-i04', titolo: 'Energia consumata ed energia primaria', tipo: 'Energia primaria',
        genera() { return { P: rnd(0.5, 3, 0.1), h: rnd(1, 8, 0.5), g: rnd(10, 60, 5) }; },
        testo: v => r`Un apparecchio elettrico da ${fmt(v.P)} kW funziona ${fmt(v.h)} ore al giorno per ${v.g} giorni, collegato alla rete (\(f_P = 2{,}42\)).`,
        risposte: v => [
          { nome: 'Energia elettrica', unita: 'kWh', calc: () => v.P * v.h * v.g },
          { nome: 'Energia primaria', unita: 'kWh_EP', calc: () => v.P * v.h * v.g * 2.42 },
        ],
        soluzione: v => { const E = v.P * v.h * v.g; return r`\(E = ${fmt(v.P)} \times ${fmt(v.h)} \times ${v.g} = ${fmt(E, 1)}\) kWh<br>\(E_P = ${fmt(E, 1)} \times 2{,}42 = ${fmt(E * 2.42, 1)}\) kWh_EP`; },
      },
      {
        id: 'co-i05', titolo: 'Calore sensibile dell\'acqua', tipo: 'Calore e temperatura',
        genera() { return { L: rnd(50, 300, 10), ti: rnd(8, 18, 1), tf: rnd(40, 65, 5) }; },
        testo: v => r`Si scaldano ${v.L} litri d'acqua da ${v.ti} °C a ${v.tf} °C (\(c = 4{,}186\) kJ/kgK).`,
        risposte: v => [
          { nome: 'Calore in kJ', unita: 'kJ', calc: () => v.L * 4.186 * (v.tf - v.ti) },
          { nome: 'Calore in kWh', unita: 'kWh', calc: () => v.L * 4.186 * (v.tf - v.ti) / 3600 },
        ],
        soluzione: v => { const Q = v.L * 4.186 * (v.tf - v.ti); return r`\(m = ${v.L}\) kg, \(\Delta T = ${v.tf - v.ti}\) K<br>\(Q = ${v.L} \times 4{,}186 \times ${v.tf - v.ti} = ${fmt(Q, 0)}\) kJ \(= ${fmt(Q / 3600, 2)}\) kWh`; },
      },
    ],

    quiz: [
      { id: 'co-q01', d: 'Il kWh è un\'unità di misura di:', o: ['energia', 'potenza', 'temperatura', 'flusso specifico'], c: 0, s: 'kW × h = energia. Il kW da solo è una potenza.' },
      { id: 'co-q02', d: '1 kWh corrisponde a:', o: ['3,6 MJ', '3600 J', '1,163 kcal', '4186 J'], c: 0, s: '1 kWh = 1000 W × 3600 s = 3,6·10⁶ J.' },
      { id: 'co-q03', d: 'A parità di energia erogata, un radiatore che impiega metà del tempo ha potenza:', o: ['doppia', 'metà', 'uguale', 'quadrupla'], c: 0, s: 'P = E/t: dimezzando t, P raddoppia.' },
      { id: 'co-q04', d: 'Una differenza di temperatura di 15 °C equivale a:', o: ['15 K', '288,15 K', '258,15 K', '59 K'], c: 0, s: 'Le due scale hanno lo stesso passo: ΔT in K = Δt in °C.' },
      { id: 'co-q05', d: 'Il fattore di conversione in energia primaria totale dell\'elettricità da rete usato negli esercizi è:', o: ['2,42', '1', '0,47', '3,6'], c: 0, s: 'f_P,tot = 2,42 (di cui 1,95 non rinnovabile e 0,47 rinnovabile).' },
      { id: 'co-q06', d: 'L\'energia elettrica è una fonte:', o: ['secondaria', 'primaria rinnovabile', 'primaria non rinnovabile', 'geotermica'], c: 0, s: 'È prodotta dall\'uomo trasformando fonti primarie: è un vettore secondario.' },
      { id: 'co-q07', d: 'Il calore latente è il calore che:', o: ['provoca un cambiamento di stato a temperatura costante', 'fa aumentare la temperatura', 'si perde per irraggiamento', 'resta immagazzinato nell\'isolante'], c: 0, s: 'Serve a rompere i legami tra le molecole: durante l\'ebollizione la temperatura resta 100 °C.' },
      { id: 'co-q08', d: 'Il calore specifico si misura in:', o: ['J/kgK', 'J/K', 'W/mK', 'kWh'], c: 0, s: 'Calore per 1 kg e per 1 K. J/K è la capacità termica C = m·c.' },
      { id: 'co-q09', d: 'In montagna l\'acqua bolle:', o: ['sotto i 100 °C, perché la pressione è minore', 'sopra i 100 °C, perché fa più freddo', 'sempre a 100 °C', 'solo con la pentola a pressione'], c: 0, s: 'La temperatura di saturazione scende con la pressione.' },
      { id: 'co-q10', d: 'La classe energetica di un edificio dipende soprattutto da:', o: ['l\'energia primaria non rinnovabile consumata', 'la potenza della caldaia', 'il numero di piani', 'la superficie delle finestre'], c: 0, s: 'Due case con lo stesso consumo finale possono avere classi diverse se una usa energia rinnovabile prodotta in sito.' },
      { id: 'co-q11', d: 'Il Potere Calorifico Inferiore (PCI):', o: ['non conta il calore latente del vapore prodotto dalla combustione', 'conta il calore latente del vapore', 'è sempre uguale al superiore', 'si misura in W'], c: 0, s: 'Il PCS include il calore di condensazione del vapore d\'acqua, il PCI no.' },
      { id: 'co-q12', d: '2 ore e 45 minuti corrispondono a:', o: ['2,75 h', '2,45 h', '2,54 h', '165 h'], c: 0, s: '45/60 = 0,75.' },
    ],

    aperte: [
      {
        id: 'co-a01', d: 'Che differenza c\'è tra energia e potenza? Fai un esempio.',
        punti: ['Energia: capacità di compiere lavoro, J o kWh', 'Potenza: energia nell\'unità di tempo, W = J/s', 'P = E/t: a parità di energia, meno tempo ⇒ più potenza', 'Esempio (ricarica lenta/veloce, caldaia da 25 kW, analogia idraulica)'],
        modello: r`<p>L'<b>energia</b> è la capacità di compiere lavoro e si misura in joule (o in kWh, 1 kWh = 3,6 MJ). La <b>potenza</b> è la rapidità con cui l'energia viene trasferita: \(P = E/t\), in watt (1 W = 1 J/s). La stessa energia può essere fornita con potenze diverse: caricare una batteria da 75 kWh in 24 h richiede circa 3 kW, caricarla in pochi minuti richiede centinaia di kW. Con l'analogia idraulica, la potenza è la portata del rubinetto e l'energia l'acqua raccolta nel secchio.</p>`,
      },
      {
        id: 'co-a02', d: 'Che cos\'è l\'energia primaria e perché si usano i fattori di conversione?',
        punti: ['Energia contenuta nelle fonti naturali non ancora trasformate', 'Fonti primarie e secondarie (vettori come l\'elettricità)', 'Fattore di conversione: E_P = E · f_P', 'Valori: elettricità 1,95 non rinnovabile / 2,42 totale, gas ≈ 1, rinnovabile in sito 0', 'Serve a confrontare vettori diversi e determina la classe energetica'],
        modello: r`<p>L'<b>energia primaria</b> è quella contenuta nelle fonti naturali prima di ogni trasformazione. Quella che usiamo (energia finale) spesso arriva da trasformazioni con perdite: l'elettricità, ad esempio, è un vettore secondario prodotto in centrale con rendimento medio di circa il 50%. Per confrontare consumi di vettori diversi li si riporta in energia primaria con \(E_P = E\cdot f_P\). In Italia per l'elettricità da rete \(f_{P,nren} = 1{,}95\) e \(f_{P,tot} = 2{,}42\); per il gas circa 1; per l'energia rinnovabile prodotta in sito il fattore non rinnovabile è 0. La classe energetica di un edificio dipende dall'energia primaria non rinnovabile.</p>`,
      },
      {
        id: 'co-a03', d: 'Spiega la differenza tra calore sensibile e calore latente, e cosa sono calore specifico e capacità termica.',
        punti: ['Sensibile: fa variare la temperatura, Q = m·c·ΔT', 'Latente: cambia lo stato a temperatura costante', 'c calore specifico J/kgK, acqua 4186', 'C = m·c capacità termica J/K', 'Esempio: acqua che bolle a 100 °C'],
        modello: r`<p>Il <b>calore sensibile</b> è quello che, fornito a un corpo, ne fa aumentare la temperatura: \(Q = m\,c\,\Delta T\). Il <b>calore latente</b> serve invece per un cambiamento di stato e non cambia la temperatura: l'acqua a 1 atm resta a 100 °C finché non è tutta evaporata. Il <b>calore specifico</b> \(c\) [J/kgK] è il calore che alza di 1 K la temperatura di 1 kg di materiale (acqua 4186 J/kgK); la <b>capacità termica</b> \(C = m\,c\) [J/K] riguarda un corpo intero e dipende quindi dalla sua massa.</p>`,
      },
      {
        id: 'co-a04', d: 'Descrivi i passaggi di stato dell\'acqua che si scalda a pressione costante e il ruolo della pressione.',
        punti: ['Liquido sottoraffreddato → liquido saturo → miscela satura → vapore saturo → vapore surriscaldato', 'Temperatura e pressione di saturazione', 'Più pressione ⇒ ebollizione a temperatura più alta (pentola a pressione, montagna)', 'Punto triplo'],
        modello: r`<p>Sotto 100 °C (a 1 atm) l'acqua è <b>liquido sottoraffreddato</b>; a 100 °C diventa <b>liquido saturo</b>, pronta a evaporare. Durante l'ebollizione è una <b>miscela satura</b> di liquido e vapore e la temperatura non cambia; quando l'ultima goccia è evaporata è <b>vapore saturo</b> e, scaldando ancora, <b>vapore surriscaldato</b>. La temperatura a cui avviene l'ebollizione è la <b>temperatura di saturazione</b> e dipende dalla pressione: nella pentola a pressione supera i 100 °C, in montagna è più bassa. Il <b>punto triplo</b> è lo stato in cui solido, liquido e vapore coesistono.</p>`,
      },
    ],

    flashcard: [
      { id: 'co-c01', f: '1 kWh in joule', r: '3,6·10⁶ J = 3,6 MJ' },
      { id: 'co-c02', f: '1 kcal in J e in Wh', r: '4186 J = 1,163 Wh' },
      { id: 'co-c03', f: 'Da °F a °C', r: r`\(t_{°C} = \tfrac59(t_{°F} - 32)\)` },
      { id: 'co-c04', f: 'Potenza', r: r`\(P = E/t\) [W = J/s]` },
      { id: 'co-c05', f: 'Energia primaria', r: r`\(E_P = E\cdot f_P\); elettricità: 2,42 tot, 1,95 nren` },
      { id: 'co-c06', f: 'Calore sensibile', r: r`\(Q = m\,c\,\Delta T\)` },
      { id: 'co-c07', f: 'Calore specifico dell\'acqua', r: '4186 J/kgK = 1 kcal/kg°C' },
      { id: 'co-c08', f: 'Calore latente', r: 'Calore che produce un cambiamento di stato senza variare la temperatura' },
      { id: 'co-c09', f: 'PCS e PCI', r: 'Superiore: include il calore latente del vapore prodotto dalla combustione. Inferiore: no.' },
      { id: 'co-c10', f: 'Punto triplo', r: 'Stato in cui solido, liquido e vapore coesistono in equilibrio' },
    ],
  };
})();
