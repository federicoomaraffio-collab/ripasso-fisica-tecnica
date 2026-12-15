// ARGOMENTO: Bilancio termico dell'edificio
// Fonti: dispensa Maroni-Lobosco, Lezioni 7-8 (20/10/2025) ed Esercitazioni 5 e 5.1 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;

  // Esercitazione 5: dati e risultati intermedi, ricalcolati
  const E5 = (() => {
    const Rop = 1 / 23 + 0.02 / 0.9 + 0.24 / 0.22 + 0.1 / 0.039 + 0.08 / 0.6 + 0.02 / 0.35 + 1 / 8;
    const Rbox = 1 / 8 + 0.02 / 0.9 + 0.24 / 0.22 + 0.1 / 0.16 + 0.08 / 0.6 + 0.02 / 0.35 + 1 / 8;
    const Rter = 1 / 8 + 0.015 / 1 + 0.05 / 0.2 + 0.1 / 0.032 + 0.24 / 0.8 + 0.02 / 0.35 + 1 / 2;
    const Rst = 1 / 8 + 0.05 / 0.2 + 0.06 / 0.038 + 0.24 / 0.8 + 0.02 / 0.35 + 1 / 8;
    const U = { op: 1 / Rop, box: 1 / Rbox, ter: 1 / Rter, st: 1 / Rst };
    const dt = 20 - 2.3;
    const Hbox = (0.459 * 18 * 0.8 * 54) / (0.459 * 18 + 0.8 * 54);
    const P = {
      op: 0.248 * 75 * dt, w: 1.7 * 3 * dt, ter: 0.229 * 60 * 10, box: Hbox * dt, st: 11.2 * dt,
      tt: dt * (0.1 * 12 + 0.23 * 32 + 0.4 * 32 + 0.1 * 8), v: 1.2 * 180 * 0.5 / 3600 * 1000 * dt,
    };
    const Ptot = Object.values(P).reduce((a, b) => a + b);
    const ore = 24 * 31, Qp = Ptot * ore / 1000, Qsol = 672 * ore / 1000, Qint = 244.8 * ore / 1000;
    const Qf = Qp - 0.9 * (Qsol + Qint);
    return { U, Hbox, P, Ptot, Qp, Qsol, Qint, Qf };
  })();

  FT.contenuti.bilancio = {
    teoria: [
      {
        id: 'clima', titolo: 'Clima, gradi giorno e zone climatiche',
        html: r`
<p>Il <b>clima</b> è la media dei fenomeni atmosferici in un luogo su lunghi periodi; il <b>tempo meteorologico</b> sono le variazioni di breve periodo. Scale: macroclima, mesoclima, clima locale, microclima. Dagli anni '50 la "declimatizzazione" ha portato edifici uguali in climi diversi, resi possibili solo da impianti potenti: non è un buon modo di progettare.</p>
<p><b>Parametri climatici</b>: temperatura dell'aria, umidità relativa, vento, radiazione solare, precipitazioni, nuvolosità.</p>
<ul>
<li>Temperatura: minimo poco prima dell'alba, massimo nel primo pomeriggio; cala con la quota (circa 1 °C ogni 100 m d'inverno, 0,5 °C d'estate). L'<b>isola di calore urbana</b> rende la città più calda di qualche grado: si contrasta con verde e superfici permeabili.</li>
<li>Vento: per il comfort interno 0,25-1 m/s. Umidità relativa ideale 40-60%. Nuvolosità in ottavi (0-2 sereno, 6-8 coperto). Pioggia in mm (1 mm = 1 L/m²).</li>
<li><b>Anno tipo</b>: anno fittizio costruito con i mesi più vicini alla media di 15-20 anni, su base oraria, per le simulazioni.</li>
</ul>
<h4>Gradi giorno</h4>
<p>\(GG = \sum (20 - t_{e,giorno})\) sui giorni in cui la media esterna è sotto 20 °C. Misurano quanto è freddo un luogo e dividono l'Italia in 6 <b>zone climatiche</b>:</p>
<table class="tab"><tr><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><td>≤ 600</td><td>601-900</td><td>901-1400</td><td>1401-2100</td><td>2101-3000</td><td>&gt; 3000</td></tr></table>
<p>Milano ≈ 2400 GG, zona E.</p>`,
      },
      {
        id: 'bilancio', titolo: 'Le voci del bilancio e le due condizioni di calcolo',
        html: r`
<p>Inverno: <b>perdite</b> per trasmissione \(Q_T\) (con i ponti termici) e ventilazione \(Q_V\); <b>apporti gratuiti</b> solari \(Q_{sol}\) e interni \(Q_{int}\). L'impianto copre la differenza. D'estate i ruoli si invertono.</p>
<table class="tab"><tr><th></th><th>Condizioni di progetto</th><th>Condizioni medie</th></tr>
<tr><td>Cosa calcoli</td><td><b>potenza</b> [W]</td><td><b>energia</b> [kWh]</td></tr>
<tr><td>Serve a</td><td>dimensionare l'impianto</td><td>stimare i consumi (mese, stagione)</td></tr>
<tr><td>Temperatura esterna</td><td>di progetto (es. −5 °C / +32 °C)</td><td>media del periodo</td></tr>
<tr><td>Apporti gratuiti</td><td>trascurati in inverno (notte, aula vuota)</td><td>considerati con il fattore di utilizzazione</td></tr></table>
<h4>Riscaldamento</h4>
\[P_{risc} = (H_T + H_{tg} + H_V)\,(t_i - t_{e,prog})\]
\[Q_{f} = Q_T + Q_{tg} + Q_V - \eta_G\,(Q_{sol} + Q_{int})\]
<h4>Raffrescamento</h4>
\[P_{raff} = P_{int} + P_{sol}\qquad Q_{raff} = Q_{int} + Q_{sol} - \eta_G\,(Q_T + Q_{tg} + Q_V)\]
<p>Il <b>fattore di utilizzazione</b> \(\eta_G\) (es. 0,8-0,9) dice quanta parte degli apporti è davvero utile: un edificio con più massa ne usa di più, perché accumula il calore del sole invece di surriscaldarsi.</p>
<p><b>Fabbisogno specifico</b>: \(q_f = Q_f/A_{utile}\) [kWh/m²]. Setpoint tipici 20 °C (inverno) e 26 °C (estate). Una <b>casa passiva</b> bilancia le perdite quasi solo con gli apporti gratuiti.</p>`,
      },
      {
        id: 'trasmissione', titolo: 'Dispersioni per trasmissione',
        html: r`
<p>Coefficiente di scambio: \(H = U\,A\) [W/K] per ogni superficie, \(\Psi\,L\) per ogni ponte termico. Poi:</p>
\[\Phi = H\,(t_i - t_e)\qquad Q = H\,(t_i - t_e)\,\tau\]
<ul>
<li><b>Verso l'esterno</b>: \(\Delta t = t_i - t_e\).</li>
<li><b>Verso il terreno</b>: la differenza è con la temperatura del terreno (es. 10 °C). Si può usare la trasmittanza equivalente \(U_g = 1/(1/U + 1/C)\), con \(C\) conduttanza del terreno (1 secco, 2 umido). Stima rapida: \(H_g \approx 0{,}45\,H_T\).</li>
<li><b>Verso un locale non riscaldato</b> (box, sottotetto): il calore attraversa due elementi <b>in serie</b>, parete verso il box e pareti del box verso fuori: \[H_{zn} = \frac{H_{zr\to zn}\cdot H_{zn\to e}}{H_{zr\to zn} + H_{zn\to e}}\] e poi \(\Phi = H_{zn}(t_i - t_e)\). Per le pareti verso un locale interno si usa \(h_i\) su entrambi i lati.</li>
<li><b>Ponti termici</b>: \(\Phi = (t_i - t_e)\sum \Psi_j L_j\). Misura bene le lunghezze: pilastri d'angolo (altezza × numero), perimetri dei solai, perimetro dei serramenti.</li>
</ul>
<h4>Capacità termica effettiva</h4>
<p>\(C = \sum A \sum c\,\rho\,s\), contando dall'interno <b>i primi 10 cm</b> di ogni struttura e fermandosi all'isolante. Serve a valutare l'inerzia e quindi il fattore di utilizzazione.</p>`,
      },
      {
        id: 'ventilazione', titolo: 'Dispersioni per ventilazione',
        html: r`
<p>L'aria calda che esce è sostituita da aria fredda: aperture delle finestre, infiltrazioni, ventilazione meccanica (VMC).</p>
\[H_V = \frac{\rho\,c\,n\,V}{3600} = 0{,}34\,n\,V\ \ [\text{W/K}]\qquad \Phi_V = H_V\,(t_i - t_e)\]
<p>\(\rho = 1{,}2\) kg/m³, \(c = 1000\) J/kgK, \(n\) ricambi orari [vol/h], \(V\) volume <b>netto</b> [m³]. Il 3600 porta le ore in secondi.</p>
<ul>
<li>Residenziale esistente \(n = 0{,}5\) vol/h; nuovo \(n = 0{,}3\) vol/h.</li>
<li>Altri usi: portata minima \(\dot V \ge v_{min}\cdot i_s\cdot A\) (m³/h per persona × persone/m² × m²) e \(n = \dot V/V\).</li>
</ul>
<p>Attenzione al tempo: se la ventilazione è attiva solo 12 h al giorno, \(\tau\) conta solo quelle ore.</p>`,
      },
      {
        id: 'apporti', titolo: 'Apporti solari e interni',
        html: r`
<h4>Apporti interni</h4>
<p>Persone, luci, apparecchi. Con apporti specifici in W/m²: \(\Phi_{int} = (\varphi_{luci} + \varphi_{persone} + \varphi_{app})\,A\) e \(Q_{int} = \Phi_{int}\,\tau\). Per il residenziale esiste anche una formula in funzione della superficie, ad esempio \(\Phi_{int} = 7{,}98A - 0{,}0353A^2\) [W].</p>
<h4>Apporti solari</h4>
<p>Nell'esercitazione: \(A_{gl} = A_w\cdot\) (rapporto vetro/serramento) e \(g = SC\cdot F\) (shading coefficient per il fattore del vetro di riferimento):</p>
\[\Phi_{sol} = g\,I\,A_{gl}\qquad Q_{sol} = \Phi_{sol}\,\tau\]
<p>Formula di progetto della lezione: \(P_{sol} = G\,A\,0{,}8\,F_S\,F_{SH}\,g\), con \(G\) circa 500 W/m² a sud e 750 W/m² a est/ovest, \(F_S\) ombre fisse, \(F_{SH}\) schermature mobili (0,1-0,8).</p>
<h4>Acqua calda sanitaria</h4>
<p>Potenza istantanea \(P = 4{,}186\,\dot V\,(45 - 12)\) [kW] con \(\dot V\) circa 0,11 L/s (circa 15 kW senza accumulo). Energia \(Q = 1{,}162\,V\,\Delta T\,N\) [Wh], con circa 60 L/persona al giorno: circa 850 kWh per persona all'anno.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Usare la temperatura esterna per il pavimento a terra: si usa quella del <b>terreno</b>.</li>
<li>Sommare \(H\) di elementi in <b>serie</b> (verso il box): si combinano come resistenze in parallelo, \(H_1 H_2/(H_1 + H_2)\).</li>
<li>Dimenticare di togliere finestre e parete verso il box dall'area delle pareti esterne.</li>
<li>Usare il volume lordo nella ventilazione, o dimenticare il /3600.</li>
<li>Sottrarre gli apporti <b>senza</b> fattore di utilizzazione.</li>
<li>Confondere potenza (progetto, W) ed energia (medie, kWh): un mese di gennaio ha 31 × 24 = 744 ore.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  CL["Clima<br/>gradi giorno, zone A…F"]:::base --> B["Bilancio dell'edificio"]:::chiave
  B --> PRO["Condizioni di progetto<br/>potenza [W]"]
  B --> MED["Condizioni medie<br/>energia [kWh]"]
  B --> PER["Perdite"]
  B --> APP["Apporti gratuiti"]
  PER --> HT["Trasmissione<br/>H = Σ U·A"]
  HT --> TER["Terreno: Δt con t_terreno"]
  HT --> ZN["Locale non riscaldato<br/>H in serie"]
  PER --> PT["Ponti termici Σ Ψ·L"]
  PER --> HV["Ventilazione<br/>H_V = 0,34·n·V"]
  APP --> SOL["Solari: g·I·A_gl"]
  APP --> INT["Interni: φ·A"]
  MED --> QF["Q_f = Q_T + Q_V − η·(Q_sol + Q_int)"]:::chiave
  QF --> QS["q_f = Q_f / A_utile"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click CL "#/arg/bilancio/teoria/clima"
  click B "#/arg/bilancio/teoria/bilancio"
  click PRO "#/arg/bilancio/teoria/bilancio"
  click MED "#/arg/bilancio/teoria/bilancio"
  click HT "#/arg/bilancio/teoria/trasmissione"
  click ZN "#/arg/bilancio/teoria/trasmissione"
  click HV "#/arg/bilancio/teoria/ventilazione"
  click SOL "#/arg/bilancio/teoria/apporti"
  click INT "#/arg/bilancio/teoria/apporti"
  click QF "#/arg/bilancio/teoria/bilancio"`,

    formule: [
      { nome: 'Gradi giorno', tex: r`GG = \sum_{giorni}(20 - t_{e})`, simboli: 'solo giorni con media sotto 20 °C', unita: 'K·giorno', memoria: true },
      { nome: 'Coefficiente di trasmissione', tex: r`H_T = \sum U_j A_j + \sum \Psi_k L_k`, simboli: 'W/K', unita: 'W/K', memoria: true },
      { nome: 'Potenza ed energia dispersa', tex: r`\Phi = H\,(t_i - t_e)\qquad Q = H\,(t_i - t_e)\,\tau`, simboli: r`progetto: \(t_{e,prog}\); medie: \(t_e\) media del periodo`, unita: 'W · Wh', memoria: true },
      { nome: 'Locale non riscaldato (in serie)', tex: r`H = \frac{H_{1}\,H_{2}}{H_{1} + H_{2}}`, simboli: r`\(H_1\) verso il locale, \(H_2\) dal locale all'esterno`, unita: 'W/K', memoria: true },
      { nome: 'Pavimento su terreno', tex: r`U_g = \frac{1}{1/U + 1/C}`, simboli: r`\(C\) conduttanza del terreno: 1 secco, 2 umido`, unita: 'W/m²K', memoria: false },
      { nome: 'Ventilazione', tex: r`H_V = \frac{\rho\,c\,n\,V}{3600} \approx 0{,}34\,n\,V`, simboli: r`\(n\) vol/h, \(V\) volume netto [m³]`, unita: 'W/K', memoria: true },
      { nome: 'Apporti solari', tex: r`\Phi_{sol} = g\,I\,A_{gl}\qquad g = SC\cdot F`, simboli: r`\(A_{gl}\) = area vetrata effettiva`, unita: 'W', memoria: true },
      { nome: 'Apporti interni', tex: r`\Phi_{int} = \varphi_{int}\,A`, simboli: r`\(\varphi\) in W/m²`, unita: 'W', memoria: true },
      { nome: 'Fabbisogno di energia utile', tex: r`Q_f = Q_T + Q_V - \eta_G\,(Q_{sol} + Q_{int})`, simboli: r`\(\eta_G\) fattore di utilizzazione`, unita: 'kWh', memoria: true },
      { nome: 'Fabbisogno specifico', tex: r`q_f = \frac{Q_f}{A_{utile}}`, simboli: '', unita: 'kWh/m²', memoria: true },
      { nome: 'Capacità termica effettiva', tex: r`C = \sum_j A_j\sum c\,\rho\,s`, simboli: 'primi 10 cm dall\'interno, isolante escluso', unita: 'J/K', memoria: false },
      { nome: 'Energia per l\'acqua calda', tex: r`Q = 1{,}162\,V\,\Delta T\ \ [\text{Wh}]`, simboli: r`\(V\) litri, 1,162 Wh/(L·K)`, unita: 'Wh', memoria: false },
    ],

    svolti: [
      {
        id: 'bi-s01', titolo: 'Appartamento a Milano, parte 1: trasmittanze, aree, capacità', fonte: 'Esercitazione 5, parte 1', tipo: 'Bilancio completo',
        testo: r`Appartamento a Milano 10 × 6 m, alto 3 m. Un lato corto (6 × 3 m) confina con un box non riscaldato; una finestra da 3 × 1 m. Stratigrafie (dall'esterno): <b>parete esterna</b> intonaco calce 2 cm (\(\lambda = 0{,}9\)), alveolater 24 cm (0,22), fibra di legno 10 cm (0,039), forato 8 cm (0,6), intonaco gesso 2 cm (0,35); <b>parete verso box</b> uguale, ma al posto della fibra 10 cm di aria (\(\lambda = 0{,}16\)); <b>solaio a terra</b> piastrelle 1,5 cm (1), massetto 5 cm (0,2), isolante 10 cm (0,032), laterocemento 24 cm (0,8), intonaco 2 cm (0,35), terreno \(C = 2\) W/m²K; <b>solaio sottotetto</b> massetto 5 cm (0,2), isolante 6 cm (0,038), laterocemento 24 cm (0,8), intonaco 2 cm (0,35). \(h_i = 8\), \(h_e = 23\) W/m²K. Calcolare trasmittanze, aree e capacità termica effettiva (primi 10 cm dall'interno, isolante escluso).`,
        passi: [
          { t: 'Parete esterna', h: r`\(R = \tfrac1{23} + 0{,}022 + 1{,}091 + 2{,}564 + 0{,}133 + 0{,}057 + \tfrac18 = 4{,}04\) ⇒ \(U_{op} = 0{,}248\) W/m²K` },
          { t: 'Parete verso il box', h: r`Locale interno: \(h_i\) su entrambi i lati. \(R = 0{,}125 + 0{,}022 + 1{,}091 + 0{,}625 + 0{,}133 + 0{,}057 + 0{,}125 = 2{,}18\) ⇒ \(U = 0{,}459\)` },
          { t: 'Solaio a terra', h: r`\(R = 0{,}125 + 0{,}015 + 0{,}25 + 3{,}125 + 0{,}3 + 0{,}057 + 1/2 = 4{,}37\) ⇒ \(U = 0{,}229\) (il terreno entra come \(1/C\))` },
          { t: 'Solaio sottotetto', h: r`\(R = 0{,}125 + 0{,}25 + 1{,}579 + 0{,}3 + 0{,}057 + 0{,}125 = 2{,}44\) ⇒ \(U = 0{,}410\)` },
          { t: 'Aree', h: r`Finestra 3 m²; parete verso box \(6 \times 3 = 18\) m²; solai \(6 \times 10 = 60\) m²; pareti esterne \(2(6 \times 3) + 2(10 \times 3) - 3 - 18 = 75\) m²` },
          { t: 'Capacità termica', h: r`Pareti (dall'interno: gesso 2 cm + forato 8 cm): \(0{,}02 \cdot 1200 \cdot 1090 + 0{,}08 \cdot 1600 \cdot 840 = 133\,680\) J/m²K<br>
\(C_{op} = 75 \times 133{,}68 = 10\,026\) kJ/K; \(C_{box} = 18 \times 133{,}68 = 2406{,}2\) kJ/K<br>
Pavimento (piastrelle + massetto, poi c'è l'isolante): \(60 \times (0{,}015 \cdot 2300 \cdot 800 + 0{,}05 \cdot 700 \cdot 880) = 3504\) kJ/K<br>
Soffitto (gesso + 8 cm di laterocemento): \(60 \times (26\,160 + 0{,}08 \cdot 2200 \cdot 880) = 10\,862{,}4\) kJ/K<br>
\(C_{tot} = 26\,798{,}6\) kJ/K` },
        ],
        risultato: r`U: 0,248 · 0,459 · 0,229 · 0,410 W/m²K · A: 75, 18, 60, 60, 3 m² · C = 26 799 kJ/K`,
        errata: r`Nella formula di \(R_{op}\) il PDF scrive \(\lambda = 0{,}09\) per l'intonaco esterno, ma in tabella è <b>0,90</b> e il risultato (4,04) è calcolato con 0,90.`,
        verifica: () => [['Uop', E5.U.op, 0.248], ['Ubox', E5.U.box, 0.459], ['Uter', E5.U.ter, 0.229], ['Ust', E5.U.st, 0.410], ['C', (75 + 18) * 133.68 + 3504 + 10862.4, 26798.64]],
      },
      {
        id: 'bi-s02', titolo: 'Appartamento a Milano, parte 2: dispersioni di gennaio', fonte: 'Esercitazione 5, parte 2', tipo: 'Bilancio completo',
        testo: r`Stesso appartamento. Gennaio: esterno 2,3 °C, terreno 10 °C, interno 20 °C, 0,5 vol/h. \(U_w = 1{,}7\); pareti del box verso l'esterno \(U = 0{,}8\) W/m²K, area 54 m²; \(H_{st} = 11{,}2\) W/K verso il sottotetto. Ponti termici: pilastri d'angolo \(\Psi_1 = 0{,}1\); parete-solaio a terra \(\Psi_2 = 0{,}23\); parete-sottotetto \(\Psi_3 = 0{,}4\); serramento \(\Psi_4 = 0{,}1\) W/mK. Potenza ed energia dispersa a gennaio.`,
        passi: [
          { t: 'Pareti e finestra', h: r`\(\Delta t = 17{,}7\) K. \(\Phi_{op} = 0{,}248 \times 75 \times 17{,}7 = 329{,}2\) W; \(\Phi_w = 1{,}7 \times 3 \times 17{,}7 = 90{,}3\) W` },
          { t: 'Terreno', h: r`Δt con il terreno: \(\Phi = 0{,}229 \times 60 \times 10 = 137{,}4\) W` },
          { t: 'Box (in serie)', h: r`\(H_{box} = \dfrac{(0{,}459 \cdot 18)(0{,}8 \cdot 54)}{0{,}459 \cdot 18 + 0{,}8 \cdot 54} = 6{,}94\) W/K ⇒ \(\Phi = 122{,}8\) W` },
          { t: 'Sottotetto', h: r`\(\Phi = 11{,}2 \times 17{,}7 = 198{,}2\) W` },
          { t: 'Ponti termici', h: r`Lunghezze: 4 pilastri × 3 m = 12 m; perimetro solaio a terra 32 m; perimetro sottotetto 32 m; perimetro finestra 8 m. \[\Phi_{tt} = 17{,}7\,(0{,}1 \cdot 12 + 0{,}23 \cdot 32 + 0{,}4 \cdot 32 + 0{,}1 \cdot 8) = 392{,}2\ \text{W}\] Più di pareti e finestra insieme!` },
          { t: 'Ventilazione', h: r`\(H_V = 1{,}2 \cdot 1000 \cdot 0{,}5 \cdot 180/3600 = 30\) W/K ⇒ \(\Phi_V = 531\) W` },
          { t: 'Totale', h: r`\(\Phi_{tot} = 1801{,}1\) W; \(Q = 1801{,}1 \times 744\ \text{h} = 1340\) kWh` },
        ],
        risultato: r`Φ = 1801 W · \(Q_{disp}\) = 1340 kWh`,
        verifica: () => [['Hbox', E5.Hbox, 6.94], ['tt', E5.P.tt, 392.23], ['v', E5.P.v, 531], ['Ptot', E5.Ptot, 1801.12], ['Q', E5.Qp, 1340]],
      },
      {
        id: 'bi-s03', titolo: 'Appartamento a Milano, parti 3-4: apporti e fabbisogno', fonte: 'Esercitazione 5, parti 3 e 4', tipo: 'Bilancio completo',
        testo: r`Finestra senza ombre, radiazione media 0,5 kW/m², \(SC = 0{,}7\), \(F = 0{,}8\), vetro = 80% del serramento. Apporti interni: luci 0,5, persone 2,8, apparecchi 0,78 W/m². Fattore di utilizzazione 0,9. Calcolare apporti, fabbisogno di gennaio e fabbisogno specifico.`,
        passi: [
          { t: 'Solari', h: r`\(A_{gl} = 0{,}8 \times 3 = 2{,}4\) m²; \(g = 0{,}7 \times 0{,}8 = 0{,}56\) \[\Phi_{sol} = 0{,}56 \times 500 \times 2{,}4 = 672\ \text{W};\quad Q_{sol} = 672 \times 744 = 500\ \text{kWh}\]` },
          { t: 'Interni', h: r`\(\Phi_{int} = (0{,}5 + 2{,}8 + 0{,}78) \times 60 = 244{,}8\) W; \(Q_{int} = 182{,}1\) kWh` },
          { t: 'Fabbisogno', h: r`\[Q_f = 1340 - 0{,}9 \times (500 + 182{,}1) = 726{,}1\ \text{kWh}\]` },
          { t: 'Specifico', h: r`\(q_f = 726{,}1/60 = 12{,}10\) kWh/m²` },
        ],
        risultato: r`\(Q_{sol}\) = 500 kWh · \(Q_{int}\) = 182 kWh · \(Q_f\) = 726 kWh · \(q_f\) = 12,10 kWh/m²`,
        errata: r`Il PDF dà \(q_f = 12{,}05\) kWh/m², ma \(726{,}11/60 =\) <b>12,10</b> kWh/m².`,
        verifica: () => [['Qsol', E5.Qsol, 499.97], ['Qint', E5.Qint, 182.13], ['Qf', E5.Qf, 726.11], ['qf', E5.Qf / 60, 12.10]],
      },
      {
        id: 'bi-s04', titolo: 'Fabbisogno di un\'abitazione', fonte: 'Esercitazione 5.1, n. 1', tipo: 'Fabbisogno',
        testo: r`Abitazione di 80 m²: dispersioni totali 1250 kWh, apporti solari e interni 350 kWh, fattore di utilizzazione 0,8. Fabbisogno di energia utile?`,
        passi: [
          { t: 'Formula', h: r`\(Q_f = Q_{disp} - \eta\,Q_{app}\)` },
          { t: 'Calcolo', h: r`\(Q_f = 1250 - 0{,}8 \times 350 = 970\) kWh (cioè 12,1 kWh/m²)` },
        ],
        risultato: r`\(Q_f\) = 970 kWh`,
        verifica: () => [['Qf', 1250 - 0.8 * 350, 970]],
      },
      {
        id: 'bi-s05', titolo: 'Ventilazione 12 ore su 24 per una settimana', fonte: 'Esercitazione 5.1, n. 2', tipo: 'Ventilazione',
        testo: r`Ambiente 6 × 10 m, alto 2,7 m (misure interne), a 20 °C; esterno 6 °C; 0,5 vol/h; ventilazione attiva 12 ore su 24. Calore disperso in una settimana?`,
        passi: [
          { t: 'Volume e H_V', h: r`\(V = 162\) m³; \(H_V = 1{,}2 \cdot 1000 \cdot 0{,}5 \cdot 162/3600 = 27\) W/K` },
          { t: 'Potenza', h: r`\(\Phi_V = 27 \times 14 = 378\) W` },
          { t: 'Tempo', h: r`Solo le ore attive: \(12 \times 7 = 84\) h` },
          { t: 'Energia', h: r`\(Q = 378 \times 84 = 31\,752\) Wh \(\times 3600 = 114{,}3\) MJ` },
        ],
        risultato: r`Q = 114,3 MJ`,
        verifica: () => [['Q', 27 * 14 * 84 * 3600 / 1e6, 114.3]],
      },
      {
        id: 'bi-s06', titolo: 'Ventilazione estiva di un ambiente cilindrico', fonte: 'Esercitazione 5.1, n. 3', tipo: 'Ventilazione',
        testo: r`Ambiente cilindrico, diametro 10 m e altezza 4 m, a 10 °C; esterno di giorno 27 °C; 0,5 vol/h per 14 ore al giorno in giugno. Calore entrante per ventilazione? Se il setpoint sale a 15 °C, fino a quanto si può aumentare la ventilazione senza aumentare il fabbisogno di raffrescamento?`,
        passi: [
          { t: 'Volume', h: r`\(V = \pi \cdot 5^2 \cdot 4 = 314{,}2\) m³; \(H_V = 0{,}34 \cdot 0{,}5 \cdot 314{,}2 = 52{,}4\) W/K` },
          { t: 'Energia', h: r`\(\Phi = 52{,}4 \times 17 = 890\) W; ore: \(30 \times 14 = 420\) h ⇒ \(Q = 373{,}8\) kWh = 1345,7 MJ` },
          { t: 'Nuovo setpoint', h: r`A parità di energia, \(n \cdot \Delta t\) deve restare uguale: \(n' = 0{,}5 \times 17/12 = 0{,}71\) vol/h` },
        ],
        risultato: r`Q = 1345,7 MJ · n ≈ 0,7 vol/h`,
        verifica: () => { const H = 1.2 * 1000 * 0.5 * Math.PI * 100 / 3600; return [['Q', H * 17 * 420 * 3600 / 1e6, 1345.7], ['n', 0.5 * 17 / 12, 0.708]]; },
      },
      {
        id: 'bi-s07', titolo: 'Capacità termica di un box', fonte: 'Esercitazione 5.1, n. 4', tipo: 'Capacità termica',
        testo: r`Box 3 × 5 m, alto 3,5 m; pavimento trascurato; primi 10 cm dall'interno, isolante escluso. <b>Tetto</b> (dall'esterno): coppi, isolante 10 cm, laterocemento 20 cm (\(\rho = 2100\), \(c = 900\)), intonaco 15 mm (1200; 1090). <b>Pareti</b> (dall'esterno): intonaco 10 mm, forato 8 cm, isolante 15 cm (400; 2000), cartongesso 25 mm (820; 1000).`,
        passi: [
          { t: 'Tetto', h: r`Dall'interno: intonaco 1,5 cm + 8,5 cm di laterocemento = 10 cm. \(15 \times (0{,}015 \cdot 1200 \cdot 1090 + 0{,}085 \cdot 2100 \cdot 900) = 15 \times 180\,270 = 2704\) kJ/K` },
          { t: 'Pareti', h: r`Dall'interno: cartongesso 2,5 cm, poi c'è l'isolante e ci si ferma. Area \(2(3 + 5) \times 3{,}5 = 56\) m². \(56 \times 0{,}025 \cdot 820 \cdot 1000 = 1148\) kJ/K` },
          { t: 'Totale', h: r`\(C = 2704 + 1148 = 3852\) kJ/K. Le pareti, isolate dall'interno, contano pochissimo.` },
        ],
        risultato: r`C = 3852 kJ/K`,
        verifica: () => [['C', (15 * (0.015 * 1200 * 1090 + 0.085 * 2100 * 900) + 56 * 0.025 * 820 * 1000) / 1000, 3852]],
      },
      {
        id: 'bi-s08', titolo: 'Baita di montagna da gennaio a marzo', fonte: 'Esercitazione 5.1, n. 5', tipo: 'Fabbisogno',
        testo: r`Baita 10 × 6 × 3 m. Pareti \(U = 0{,}3\), 4 finestre 2 × 1 m con \(U = 1{,}2\) W/m²K; pavimento e soffitto trascurati; interno 20 °C. Esterno: gennaio −5, febbraio −1, marzo +6 °C. Una finestra a sud (vetro 90%, telaio 10%) riceve 400 W/m² per 7 h/giorno, \(\tau = 0{,}7\), \(\alpha = 0{,}1\), \(h_e = 23\). Apporti interni \(\Phi = 7{,}98A - 0{,}0353A^2\) [W]. Utilizzazione 0,8. Fabbisogno?`,
        passi: [
          { t: 'Coefficiente H', h: r`Pareti \(2(10 + 6) \times 3 = 96\) m², meno 8 m² di finestre = 88 m². \(H = 0{,}3 \cdot 88 + 1{,}2 \cdot 8 = 36\) W/K` },
          { t: 'Dispersioni', h: r`\(\sum \Delta t \cdot \text{giorni} = 25 \cdot 31 + 21 \cdot 28 + 14 \cdot 31 = 1797\) K·g ⇒ \(Q_T = 36 \times 1797 \times 24 = 1552{,}6\) kWh` },
          { t: 'Solari', h: r`\(g = 0{,}7 + \frac{1{,}2}{23} \cdot 0{,}1 = 0{,}705\); \(A_{gl} = 1{,}8\) m² ⇒ \(\Phi = 0{,}705 \cdot 400 \cdot 1{,}8 = 507{,}7\) W per \(7 \times 90 = 630\) h ⇒ 319,9 kWh` },
          { t: 'Interni', h: r`\(A = 60\) m² ⇒ \(\Phi = 478{,}8 - 127{,}1 = 351{,}7\) W per 2160 h ⇒ 759,7 kWh` },
          { t: 'Fabbisogno', h: r`\(Q_f = 1552{,}6 - 0{,}8 \times (319{,}9 + 759{,}7) = 689\) kWh` },
        ],
        risultato: r`\(Q_f\) ≈ 689 kWh`,
        nota: 'Il PDF dà solo il risultato; la soluzione è ricostruita, con il vetro al 90% della finestra.',
        verifica: () => { const Qt = 36 * 1797 * 24 / 1000, g = 0.7 + 1.2 / 23 * 0.1, Qs = g * 400 * 1.8 * 630 / 1000, Qi = (7.98 * 60 - 0.0353 * 3600) * 2160 / 1000; return [['Qt', Qt, 1552.6], ['Qs', Qs, 319.9], ['Qi', Qi, 759.7], ['Qf', Qt - 0.8 * (Qs + Qi), 689]]; },
      },
    ],

    facsimili: [
      {
        id: 'bi-f01', titolo: 'Potenza di progetto di un monolocale', tipo: 'Condizioni di progetto',
        testo: r`Monolocale 8 × 5 m, alto 2,8 m, all'ultimo piano. Pareti esterne su tre lati (il quarto lato lungo confina con un alloggio riscaldato): \(U = 0{,}30\) W/m²K. Due finestre da 1,5 m² con \(U_w = 1{,}4\). Copertura \(U = 0{,}22\). Ponti termici: 20 m con \(\Psi = 0{,}15\) W/mK. 0,5 vol/h. Interno 20 °C, esterno di progetto −5 °C.
<ol type="a"><li>Calcola \(H_T\) e \(H_V\).</li><li>Calcola la potenza di progetto dell'impianto.</li></ol>`,
        suggerimento: r`La parete verso l'alloggio riscaldato non disperde (stessa temperatura). Togli le finestre dall'area delle pareti. In condizioni di progetto si trascurano gli apporti.`,
        passi: [
          { t: 'Aree', h: r`Pareti esterne: \(8 \times 2{,}8 + 2 \times 5 \times 2{,}8 = 50{,}4\) m², meno 3 m² di finestre = 47,4 m². Copertura 40 m².` },
          { t: 'a) H_T', h: r`\(0{,}30 \cdot 47{,}4 + 1{,}4 \cdot 3 + 0{,}22 \cdot 40 + 0{,}15 \cdot 20 = 14{,}22 + 4{,}2 + 8{,}8 + 3 = 30{,}22\) W/K` },
          { t: 'a) H_V', h: r`\(V = 112\) m³; \(H_V = 1{,}2 \cdot 1000 \cdot 0{,}5 \cdot 112/3600 = 18{,}67\) W/K` },
          { t: 'b) Potenza', h: r`\(P = (30{,}22 + 18{,}67) \times 25 = 1222\) W. La ventilazione pesa quasi il 40%.` },
        ],
        risultato: r`\(H_T\) = 30,2 W/K · \(H_V\) = 18,7 W/K · P ≈ 1,22 kW`,
        verifica: () => { const HT = 0.3 * 47.4 + 4.2 + 8.8 + 3, HV = 1.2 * 1000 * 0.5 * 112 / 3600; return [['HT', HT, 30.22], ['HV', HV, 18.67], ['P', (HT + HV) * 25, 1222]]; },
      },
      {
        id: 'bi-f02', titolo: 'Fabbisogno di dicembre', tipo: 'Condizioni medie',
        testo: r`Lo stesso monolocale a dicembre: esterno medio 4 °C. Apporti solari 70 kWh nel mese, apporti interni 4 W/m². Fattore di utilizzazione 0,85. Calcola dispersioni, apporti interni, fabbisogno e fabbisogno specifico.`,
        suggerimento: r`Dicembre ha 31 × 24 = 744 ore. Usa \(H_T + H_V\) del facsimile precedente con la temperatura media.`,
        passi: [
          { t: 'Dispersioni', h: r`\((30{,}22 + 18{,}67) \times 16 \times 744 = 582\) kWh` },
          { t: 'Interni', h: r`\(4 \times 40 = 160\) W ⇒ \(160 \times 744 = 119\) kWh` },
          { t: 'Fabbisogno', h: r`\(Q_f = 582 - 0{,}85 \times (70 + 119) = 421{,}3\) kWh` },
          { t: 'Specifico', h: r`\(421{,}3/40 = 10{,}5\) kWh/m²` },
        ],
        risultato: r`\(Q_{disp}\) ≈ 582 kWh · \(Q_f\) ≈ 421 kWh · 10,5 kWh/m²`,
        verifica: () => { const H = 30.22 + 1.2 * 1000 * 0.5 * 112 / 3600, Qd = H * 16 * 744 / 1000, Qi = 160 * 744 / 1000, Qf = Qd - 0.85 * (70 + Qi); return [['Qd', Qd, 582], ['Qi', Qi, 119], ['Qf', Qf, 421.3], ['qf', Qf / 40, 10.53]]; },
      },
    ],

    interattivi: [
      {
        id: 'bi-i01', titolo: 'Dispersioni per ventilazione', tipo: 'Ventilazione',
        genera() { return { a: rnd(4, 15, 1), b: rnd(3, 10, 1), h: rnd(2.6, 3.4, 0.1), n: scegli([0.3, 0.5, 0.7, 1]), te: rnd(-5, 10, 1) }; },
        testo: v => r`Locale ${v.a} × ${v.b} m, alto ${fmt(v.h)} m (misure interne), a 20 °C; esterno ${v.te} °C; ${fmt(v.n)} vol/h. Calcola \(H_V\) e la potenza dispersa per ventilazione.`,
        risposte: v => { const H = 1.2 * 1000 * v.n * v.a * v.b * v.h / 3600; return [
          { nome: 'H_V', unita: 'W/K', calc: () => H },
          { nome: 'Potenza Φ_V', unita: 'W', calc: () => H * (20 - v.te) },
        ]; },
        soluzione: v => { const V = v.a * v.b * v.h, H = 1.2 * 1000 * v.n * V / 3600; return r`\(V = ${fmt(V, 1)}\) m³<br>\(H_V = 1{,}2 \cdot 1000 \cdot ${fmt(v.n)} \cdot ${fmt(V, 1)}/3600 = ${fmt(H, 2)}\) W/K<br>\(\Phi_V = ${fmt(H, 2)} \times ${20 - v.te} = ${fmt(H * (20 - v.te), 1)}\) W`; },
      },
      {
        id: 'bi-i02', titolo: 'Parete verso un locale non riscaldato', tipo: 'Trasmissione',
        genera() { return { U1: rnd(0.3, 1.2, 0.05), A1: rnd(8, 30, 1), U2: rnd(0.5, 2, 0.1), A2: rnd(20, 80, 5), te: rnd(-5, 8, 1) }; },
        testo: v => r`Una parete (${v.A1} m², \(U = ${fmt(v.U1)}\)) separa l'alloggio a 20 °C da un garage non riscaldato. Le pareti del garage verso l'esterno hanno ${v.A2} m² e \(U = ${fmt(v.U2)}\) W/m²K. Esterno ${v.te} °C. Calcola \(H\) equivalente e la potenza dispersa.`,
        risposte: v => { const h1 = v.U1 * v.A1, h2 = v.U2 * v.A2, H = h1 * h2 / (h1 + h2); return [
          { nome: 'H equivalente', unita: 'W/K', calc: () => H },
          { nome: 'Potenza', unita: 'W', calc: () => H * (20 - v.te) },
        ]; },
        soluzione: v => { const h1 = v.U1 * v.A1, h2 = v.U2 * v.A2, H = h1 * h2 / (h1 + h2); return r`\(H_1 = ${fmt(h1, 2)}\), \(H_2 = ${fmt(h2, 2)}\) W/K<br>\(H = \dfrac{${fmt(h1, 2)} \times ${fmt(h2, 2)}}{${fmt(h1, 2)} + ${fmt(h2, 2)}} = ${fmt(H, 2)}\) W/K<br>\(\Phi = ${fmt(H, 2)} \times ${20 - v.te} = ${fmt(H * (20 - v.te), 1)}\) W. Il garage fa da "cuscinetto": si disperde meno che verso l'esterno diretto.`; },
      },
      {
        id: 'bi-i03', titolo: 'Fabbisogno mensile', tipo: 'Condizioni medie',
        genera() { const m = scegli([['novembre', 30, 8], ['dicembre', 31, 3.5], ['gennaio', 31, 2.3], ['febbraio', 28, 4.5], ['marzo', 31, 9]]); const A = rnd(50, 150, 5); return { mese: m[0], g: m[1], te: m[2], A, H: Math.round(A * rnd(1.4, 2.6, 0.1)), sol: rnd(100, 400, 50), eta: scegli([0.8, 0.85, 0.9]) }; },
        testo: v => r`Un alloggio di ${v.A} m² ha \(H_T + H_V = ${v.H}\) W/K. A ${v.mese} (${v.g} giorni) l'esterno medio è ${fmt(v.te)} °C, l'interno 20 °C. Apporti solari medi ${v.sol} W, apporti interni 4 W/m². Fattore di utilizzazione ${fmt(v.eta)}. Calcola dispersioni e fabbisogno del mese in kWh.`,
        risposte: v => { const h = v.g * 24, Qd = v.H * (20 - v.te) * h / 1000, Qa = (v.sol + 4 * v.A) * h / 1000; return [
          { nome: 'Dispersioni', unita: 'kWh', calc: () => Qd },
          { nome: 'Fabbisogno Q_f', unita: 'kWh', calc: () => Qd - v.eta * Qa },
        ]; },
        soluzione: v => { const h = v.g * 24, Qd = v.H * (20 - v.te) * h / 1000, Qs = v.sol * h / 1000, Qi = 4 * v.A * h / 1000; return r`Ore: \(${v.g} \times 24 = ${h}\)<br>\(Q_{disp} = ${v.H} \times ${fmt(20 - v.te)} \times ${h} = ${fmt(Qd, 1)}\) kWh<br>\(Q_{sol} = ${fmt(Qs, 1)}\), \(Q_{int} = ${fmt(Qi, 1)}\) kWh<br>\(Q_f = ${fmt(Qd, 1)} - ${fmt(v.eta)} \times ${fmt(Qs + Qi, 1)} = ${fmt(Qd - v.eta * (Qs + Qi), 1)}\) kWh`; },
      },
      {
        id: 'bi-i04', titolo: 'Ponti termici di una stanza', tipo: 'Trasmissione',
        genera() { return { a: rnd(4, 12, 1), b: rnd(3, 8, 1), h: rnd(2.7, 3.2, 0.1), p1: scegli([0.05, 0.1, 0.15]), p2: scegli([0.2, 0.3, 0.4]), te: rnd(-5, 5, 1) }; },
        testo: v => r`Una stanza isolata ${v.a} × ${v.b} m, alta ${fmt(v.h)} m, con 4 spigoli verticali esterni (\(\Psi_1 = ${fmt(v.p1)}\) W/mK) e il giunto parete-solaio lungo tutto il perimetro (\(\Psi_2 = ${fmt(v.p2)}\) W/mK). Interno 20 °C, esterno ${v.te} °C. Potenza dispersa dai ponti termici?`,
        risposte: v => [{ nome: 'Potenza ponti termici', unita: 'W', calc: () => (20 - v.te) * (v.p1 * 4 * v.h + v.p2 * 2 * (v.a + v.b)) }],
        soluzione: v => { const L1 = 4 * v.h, L2 = 2 * (v.a + v.b); return r`\(L_1 = 4 \times ${fmt(v.h)} = ${fmt(L1, 1)}\) m; \(L_2 = 2(${v.a} + ${v.b}) = ${L2}\) m<br>\(\Phi = ${20 - v.te} \times (${fmt(v.p1)} \cdot ${fmt(L1, 1)} + ${fmt(v.p2)} \cdot ${L2}) = ${fmt((20 - v.te) * (v.p1 * L1 + v.p2 * L2), 1)}\) W`; },
      },
      {
        id: 'bi-i05', titolo: 'Gradi giorno e zona climatica', tipo: 'Clima',
        genera() { return { t: [rnd(-2, 8, 0.5), rnd(0, 9, 0.5), rnd(3, 12, 0.5)] }; },
        testo: v => r`In una località le temperature medie esterne di dicembre, gennaio e febbraio sono ${fmt(v.t[0])}, ${fmt(v.t[1])} e ${fmt(v.t[2])} °C (31, 31 e 28 giorni). Quanti gradi giorno accumulano questi tre mesi (base 20 °C)?`,
        risposte: v => [{ nome: 'Gradi giorno', unita: 'K·g', calc: () => (20 - v.t[0]) * 31 + (20 - v.t[1]) * 31 + (20 - v.t[2]) * 28 }],
        soluzione: v => r`\(${fmt(20 - v.t[0])} \times 31 + ${fmt(20 - v.t[1])} \times 31 + ${fmt(20 - v.t[2])} \times 28 = ${fmt((20 - v.t[0]) * 31 + (20 - v.t[1]) * 31 + (20 - v.t[2]) * 28, 1)}\) GG. Solo tre mesi: l'intera stagione ne somma molti di più (Milano circa 2400, zona E).`,
      },
    ],

    quiz: [
      { id: 'bi-q01', d: 'Milano, con circa 2400 gradi giorno, è in zona climatica:', o: ['E', 'D', 'F', 'C'], c: 0, s: 'E va da 2101 a 3000 GG.' },
      { id: 'bi-q02', d: 'Per dimensionare l\'impianto di riscaldamento si usano:', o: ['condizioni di progetto e potenze', 'condizioni medie ed energie', 'gli apporti solari massimi', 'i gradi giorno'], c: 0, s: 'Serve la potenza nel caso peggiore: notte, temperatura minima, niente apporti.' },
      { id: 'bi-q03', d: 'Il coefficiente di dispersione per ventilazione H_V vale circa:', o: ['0,34 · n · V', '1,2 · n · V', 'n · V / 1000', '3600 · n · V'], c: 0, s: 'ρc/3600 = 1,2·1000/3600 ≈ 0,34 W·h/(m³K).' },
      { id: 'bi-q04', d: 'Per un pavimento su terreno la differenza di temperatura da usare è:', o: ['tra interno e terreno', 'tra interno ed esterno', 'tra terreno ed esterno', 'sempre 20 K'], c: 0, s: 'Il terreno è più caldo dell\'aria in inverno (es. 10 °C).' },
      { id: 'bi-q05', d: 'Verso un box non riscaldato i coefficienti H della parete interna e delle pareti esterne del box si combinano:', o: ['come resistenze in serie: H1·H2/(H1+H2)', 'sommandoli', 'prendendo il maggiore', 'moltiplicandoli'], c: 0, s: 'Il calore attraversa entrambi uno dopo l\'altro.' },
      { id: 'bi-q06', d: 'Il fattore di utilizzazione degli apporti gratuiti è più alto in un edificio:', o: ['con molta massa termica', 'molto leggero', 'senza finestre', 'con ventilazione elevata'], c: 0, s: 'La massa accumula gli apporti invece di farli diventare surriscaldamento.' },
      { id: 'bi-q07', d: 'I ricambi d\'aria tipici per un edificio residenziale nuovo sono:', o: ['0,3 vol/h', '0,5 vol/h', '3 vol/h', '10 vol/h'], c: 0, s: '0,5 per gli esistenti, meno ermetici.' },
      { id: 'bi-q08', d: 'In condizioni di progetto invernali gli apporti gratuiti:', o: ['si trascurano', 'si sommano alle dispersioni', 'si moltiplicano per 0,9', 'si contano solo quelli solari'], c: 0, s: 'Il caso peggiore è di notte, con locali vuoti.' },
      { id: 'bi-q09', d: 'Gennaio ha:', o: ['744 ore', '720 ore', '672 ore', '8760 ore'], c: 0, s: '31 × 24 = 744.' },
      { id: 'bi-q10', d: 'La capacità termica effettiva si calcola considerando:', o: ['i primi 10 cm dall\'interno, fermandosi all\'isolante', 'tutto lo spessore della parete', 'solo l\'isolante', 'i primi 10 cm dall\'esterno'], c: 0, s: 'È la massa che scambia calore con l\'ambiente nel ciclo giornaliero.' },
      { id: 'bi-q11', d: 'D\'estate il fabbisogno di raffrescamento è dato da:', o: ['apporti interni e solari meno le dispersioni utilizzabili', 'dispersioni meno apporti', 'solo apporti solari', 'solo ventilazione'], c: 0, s: 'Q_raff = Q_int + Q_sol − η·(Q_T + Q_V).' },
      { id: 'bi-q12', d: 'Il fenomeno per cui la città è più calda della campagna si chiama:', o: ['isola di calore urbana', 'effetto serra', 'inversione termica', 'declimatizzazione'], c: 0, s: 'Si contrasta con verde e superfici permeabili.' },
    ],

    aperte: [
      {
        id: 'bi-a01', d: 'Descrivi le voci del bilancio energetico invernale di un edificio e come si calcola il fabbisogno.',
        punti: ['Perdite: trasmissione (incl. ponti termici, terreno, locali non riscaldati) e ventilazione', 'Apporti gratuiti: solari e interni', 'H = ΣUA + ΣΨL, H_V = 0,34 nV', 'Q = H·Δt·τ', 'Q_f = Q_T + Q_V − η(Q_sol + Q_int)', 'Fabbisogno specifico Q_f/A'],
        modello: r`<p>In inverno l'edificio perde calore per <b>trasmissione</b> attraverso l'involucro (pareti, finestre, coperture, pavimento verso il terreno, pareti verso locali non riscaldati, ponti termici) e per <b>ventilazione</b>, cioè per il ricambio d'aria. Le perdite si calcolano con un coefficiente di scambio: \(H_T = \sum U A + \sum \Psi L\) e \(H_V = \rho c n V/3600\); l'energia è \(Q = H\,\Delta t\,\tau\). A queste si oppongono gli <b>apporti gratuiti</b>: solari (attraverso i vetri, \(g I A_{gl}\)) e interni (persone, luci, apparecchi). Non tutti sono utili, per questo si moltiplicano per un fattore di utilizzazione \(\eta\) che cresce con la massa dell'edificio. Il fabbisogno di energia utile è \(Q_f = Q_T + Q_V - \eta(Q_{sol} + Q_{int})\); diviso per la superficie utile dà il fabbisogno specifico in kWh/m².</p>`,
      },
      {
        id: 'bi-a02', d: 'Che differenza c\'è tra calcolo in condizioni di progetto e in condizioni medie?',
        punti: ['Progetto: potenza [W], caso peggiore, dimensionamento dell\'impianto', 'Inverno: t esterna di progetto (es. −5 °C), notte, niente apporti', 'Estate: massimi apporti, t esterna alta', 'Medie: energia [kWh] su mese/stagione con t medie e apporti con fattore di utilizzazione', 'Gradi giorno'],
        modello: r`<p>In <b>condizioni di progetto</b> si calcola la <b>potenza</b> massima che l'impianto deve fornire nel caso più sfavorevole: in inverno con la temperatura esterna di progetto (es. −5 °C), di notte e a locali vuoti, quindi senza apporti gratuiti: \(P = (H_T + H_V)(t_i - t_{e,prog})\). In estate il caso peggiore è con i massimi apporti solari e interni. Serve a dimensionare generatori e terminali. In <b>condizioni medie</b> si calcola invece l'<b>energia</b> consumata in un periodo (mese, stagione), con le temperature medie e gli apporti gratuiti moltiplicati per il fattore di utilizzazione: serve a stimare consumi, costi e classe energetica. I gradi giorno sono il modo sintetico di descrivere quanto è freddo un luogo nell'anno.</p>`,
      },
      {
        id: 'bi-a03', d: 'Che cosa sono i gradi giorno e come si usano?',
        punti: ['Somma delle differenze tra 20 °C e la media giornaliera esterna, nei giorni sotto 20 °C', 'Misura quanto è freddo un luogo', '6 zone climatiche da A a F, soglie', 'Milano circa 2400 GG, zona E', 'Determinano periodo di riscaldamento e limiti di legge; Q ≈ H · GG · 24'],
        modello: r`<p>I <b>gradi giorno</b> sono la somma, su tutti i giorni dell'anno in cui la temperatura media esterna è inferiore a 20 °C, della differenza tra 20 °C e quella temperatura media. Misurano quanto è freddo un luogo dal punto di vista del riscaldamento: le dispersioni stagionali sono circa \(Q = H \cdot GG \cdot 24\) [Wh]. In base ai gradi giorno l'Italia è divisa in sei zone climatiche, da A (fino a 600 GG) a F (oltre 3000); Milano, con circa 2400 GG, è in zona E. La zona determina il periodo di accensione degli impianti e i limiti di trasmittanza richiesti dalla legge.</p>`,
      },
    ],

    flashcard: [
      { id: 'bi-c01', f: 'Zone climatiche', r: 'A ≤600 · B ≤900 · C ≤1400 · D ≤2100 · E ≤3000 · F >3000 GG' },
      { id: 'bi-c02', f: 'Ventilazione', r: r`\(H_V = \rho c n V/3600 \approx 0{,}34\,nV\) [W/K]` },
      { id: 'bi-c03', f: 'Ricambi d\'aria residenziali', r: 'Esistente 0,5 vol/h · nuovo 0,3 vol/h' },
      { id: 'bi-c04', f: 'Locale non riscaldato', r: r`\(H = H_1H_2/(H_1 + H_2)\)` },
      { id: 'bi-c05', f: 'Fabbisogno di energia utile', r: r`\(Q_f = Q_T + Q_V - \eta(Q_{sol} + Q_{int})\)` },
      { id: 'bi-c06', f: 'Potenza di progetto', r: r`\(P = (H_T + H_V)(t_i - t_{e,prog})\), senza apporti` },
      { id: 'bi-c07', f: 'Apporti solari (esercitazione)', r: r`\(\Phi = SC\cdot F\cdot I\cdot A_{gl}\)` },
      { id: 'bi-c08', f: 'Capacità termica effettiva', r: 'Σ A·Σ c ρ s sui primi 10 cm dall\'interno, isolante escluso' },
      { id: 'bi-c09', f: 'Setpoint tipici', r: '20 °C in inverno, 26 °C in estate' },
      { id: 'bi-c10', f: 'Pavimento su terreno', r: r`Δt con la temperatura del terreno; \(U_g = 1/(1/U + 1/C)\)` },
    ],
  };
})();
