// ARGOMENTO: Termodinamica
// Fonti: dispensa Maroni-Lobosco, Lezione 4 (29/9/2025) ed Esercitazione 2 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;
  const K = t => t + 273.15;

  FT.contenuti.termodinamica = {
    teoria: [
      {
        id: 'sistemi', titolo: 'Sistemi, energia interna e primo principio',
        html: r`
<p>La termodinamica studia le trasformazioni di calore in lavoro e viceversa. Il <b>sistema</b> è la porzione di materia che osservi (una stanza, un motore, un bicchiere d'acqua):</p>
<ul><li><b>aperto</b>: scambia energia e materia;</li><li><b>chiuso</b>: scambia solo energia;</li><li><b>isolato</b>: non scambia nulla.</li></ul>
<p>L'<b>energia interna</b> \(U\) è la somma dell'energia cinetica delle particelle (cresce con la temperatura) e della loro energia potenziale (legami, attrazioni).</p>
<h4>Primo principio (conservazione dell'energia)</h4>
\[\Delta U = Q - L\]
<p>Convenzione dei segni: \(Q &gt; 0\) calore <b>assorbito</b> dal sistema, \(L &gt; 0\) lavoro <b>compiuto dal</b> sistema. In un sistema isolato \(\Delta U = 0\): l'energia non si crea né si distrugge, si trasforma.</p>
<p>Esempio: un edificio riceve 200 kWh dal sole e ne disperde 50 ⇒ \(\Delta U = 150\) kWh, che si vedono come aumento di temperatura. Se un'elica mescola l'aria con 70 kWh di lavoro (fatto <i>sul</i> sistema, \(L = -70\)), \(\Delta U = 220\) kWh.</p>
<h4>Miscele: il bilancio che serve negli esercizi</h4>
<p>Due corpi messi a contatto in un recipiente isolato, senza lavoro: \(\Delta U_{tot} = 0\), quindi il calore ceduto dal caldo è uguale a quello assorbito dal freddo.</p>
\[m_1 c_1 (t_{eq} - t_1) + m_2 c_2 (t_{eq} - t_2) = 0 \;\Rightarrow\; t_{eq} = \frac{m_1 c_1 t_1 + m_2 c_2 t_2}{m_1 c_1 + m_2 c_2}\]
<p>È una <b>media pesata</b> sulle capacità termiche \(m\,c\): la temperatura finale è più vicina a quella del corpo con capacità maggiore (di solito l'acqua).</p>`,
      },
      {
        id: 'calore', titolo: 'Calore sensibile, latente e potenza di un fluido',
        html: r`
<p>Calore <b>sensibile</b> (cambia la temperatura) e <b>latente</b> (cambia lo stato, a temperatura costante):</p>
\[Q_S = m\,c_p\,(T_f - T_i)\qquad Q_L = m\,r\]
<p>Valori degli esercizi: acqua \(c_p = 4{,}186\) kJ/kgK; ghiaccio \(c_p = 2{,}2\) kJ/kgK; vapore \(c_p = 1{,}94\) kJ/kgK; evaporazione \(r = 2260\) kJ/kg; fusione \(r = 333\) kJ/kg.</p>
<p>Per portare acqua da 25 °C a vapore a 125 °C si sommano <b>tre tratti</b>: sensibile del liquido fino a 100 °C, latente di evaporazione, sensibile del vapore da 100 a 125 °C. Il tratto latente è di gran lunga il più grande.</p>
<h4>Fluido che scorre (caldaia, teleriscaldamento)</h4>
<p>Se un fluido attraversa un componente con portata in massa \(\dot m\) [kg/s], la potenza scambiata è:</p>
\[P = \dot m\,c_p\,(T_{u} - T_{e})\]
<p>Per l'acqua \(\dot m\) in kg/s è uguale alla portata in L/s. Se il fluido si raffredda (\(T_u &lt; T_e\)) la potenza è negativa: il fluido <b>cede</b> calore all'utenza.</p>`,
      },
      {
        id: 'secondo', titolo: 'Entalpia, secondo principio ed entropia',
        html: r`
<p><b>Entalpia</b> \(H = U + pV\): energia interna più l'energia legata a pressione e volume. È una funzione di stato. \(\Delta H &gt; 0\) <b>endotermica</b> (il sistema assorbe calore: il ghiaccio che fonde), \(\Delta H &lt; 0\) <b>esotermica</b> (il sistema cede calore: la legna che brucia).</p>
<div class="nota">Negli appunti gli esempi di endotermica ed esotermica sono scambiati: la combustione è esotermica, la fusione del ghiaccio è endotermica.</div>
<h4>Secondo principio</h4>
<ul>
<li><b>Clausius</b>: è impossibile che l'<i>unico</i> risultato di una trasformazione sia far passare calore da un corpo più freddo a uno più caldo. Serve lavoro (è quello che fa il frigorifero).</li>
<li><b>Kelvin-Planck</b>: in un ciclo non si può trasformare <i>tutto</i> il calore in lavoro: una parte va ceduta a una sorgente fredda.</li>
</ul>
<p>Calore e lavoro sono entrambi energia, ma non hanno la stessa <b>qualità</b>: il lavoro si trasforma tutto in calore (i freni dell'auto), il calore non tutto in lavoro. I processi naturali sono <b>irreversibili</b>.</p>
<h4>Entropia</h4>
<p>\(S\) misura il "disordine" del sistema: un gas ha più entropia di un solido. I processi spontanei fanno aumentare (o al più lasciano invariata) l'entropia totale. Bilancio: \(\Delta S = S_{entrante} - S_{uscente} + S_{generata}\), con \(S_{generata} \ge 0\) dovuta a irreversibilità (attriti, miscelamenti).</p>
<p>\(\Delta S = Q/T\): lo stesso calore crea molto più disordine a bassa temperatura. Per questo il calore ad alta temperatura vale di più (vedi exergia).</p>`,
      },
      {
        id: 'gas', titolo: 'Gas ideali e trasformazioni',
        html: r`
<p>Gas ideale: particelle puntiformi, che non si attraggono e urtano in modo elastico. Buona approssimazione dei gas reali a pressioni non troppo alte e lontano dalla liquefazione.</p>
\[pV = nRT\qquad R = 8{,}314\ \text{J/molK} = 0{,}082\ \text{L·atm/molK}\]
<p>Leggi: <b>Boyle</b> \(pV = \text{cost}\) a T costante; <b>Gay-Lussac</b> \(V \propto T\) a p costante e \(p \propto T\) a V costante. Estrapolando il volume a zero si trova lo <b>zero assoluto</b> (−273,15 °C).</p>
<table class="tab"><tr><th>Trasformazione</th><th>Costante</th><th>Primo principio</th><th>Esempio</th></tr>
<tr><td>Isocora</td><td>V</td><td>\(L = 0,\ \Delta U = Q\)</td><td>bombola rigida scaldata</td></tr>
<tr><td>Isobara</td><td>p</td><td>\(L = p\,\Delta V,\ Q = \Delta U + L\)</td><td>pistone libero</td></tr>
<tr><td>Isoterma</td><td>T</td><td>\(\Delta U = 0,\ Q = L\)</td><td>pistone in acqua calda</td></tr>
<tr><td>Adiabatica</td><td>nessuno scambio di calore</td><td>\(Q = 0,\ \Delta U = -L\)</td><td>gas che esce di colpo da una bombola e si raffredda</td></tr></table>
<p>Sul piano p-V l'adiabatica \(pV^n = \text{cost}\) scende più ripida dell'isoterma.</p>`,
      },
      {
        id: 'macchine', titolo: 'Macchine termiche e ciclo di Carnot',
        html: r`
<p>Le macchine termiche lavorano tra una sorgente calda \(T_H\) e una fredda \(T_C\), ripetendo un <b>ciclo</b> (\(\Delta U = 0\) a ogni giro).</p>
<h4>Ciclo diretto (motore): calore → lavoro</h4>
\[\eta = \frac{L}{Q_H} = 1 - \frac{Q_C}{Q_H} &lt; 1\qquad L = Q_H - Q_C\]
<h4>Ciclo di Carnot</h4>
<p>Ciclo ideale e reversibile fatto di <b>2 isoterme</b> (scambi di calore con le sorgenti) e <b>2 adiabatiche</b>: espansione isoterma (assorbe \(Q_H\)), espansione adiabatica (si raffredda), compressione isoterma (cede \(Q_C\)), compressione adiabatica (torna all'inizio). Dà il <b>massimo rendimento possibile</b> tra due temperature:</p>
\[\eta_{Carnot} = 1 - \frac{T_C}{T_H}\qquad (T\ \text{in kelvin!})\]
<p>Più è grande la differenza tra le temperature, più è alto il rendimento. Le macchine reali stanno sotto: il diesel arriva al 30–40%. La <b>cogenerazione</b> recupera il calore di scarto per scaldare gli edifici e aumenta l'efficienza complessiva.</p>`,
      },
      {
        id: 'inversi', titolo: 'Cicli inversi: frigorifero e pompa di calore',
        html: r`
<p>Un ciclo inverso usa lavoro per portare calore dal freddo al caldo. Bilancio: \(Q_H = Q_C + L\).</p>
<table class="tab"><tr><th></th><th>Frigorifero / condizionatore</th><th>Pompa di calore</th></tr>
<tr><td>Effetto utile</td><td>\(Q_C\) tolto all'ambiente freddo</td><td>\(Q_H\) dato all'ambiente caldo</td></tr>
<tr><td>Efficienza</td><td>\(EER = \dfrac{Q_C}{L}\)</td><td>\(COP = \dfrac{Q_H}{L}\)</td></tr>
<tr><td>Carnot (ideale)</td><td>\(\dfrac{T_C}{T_H - T_C}\)</td><td>\(\dfrac{T_H}{T_H - T_C}\)</td></tr></table>
<p>Relazione utile (stesso ciclo): \[COP = EER + 1\]</p>
<p>COP ed EER possono essere <b>maggiori di 1</b>: il lavoro elettrico non "produce" calore, lo <i>sposta</i>. Sono tanto più alti quanto <b>più piccola</b> è la differenza di temperatura tra le sorgenti: per questo una pompa di calore geotermica (terreno a 10 °C) rende più di una ad aria (aria a −5 °C), e i terminali a bassa temperatura (pavimento radiante) sono ideali.</p>
<p>Confronto dei costi: la pompa di calore consuma \(L = Q_H/COP\) di elettricità; la caldaia consuma \(Q_H/\eta\) di combustibile, cioè un volume \(V = Q_H/(\eta\cdot PCI)\).</p>`,
      },
      {
        id: 'exergia', titolo: 'Qualità dell\'energia ed exergia',
        html: r`
<p>A parità di quantità, l'energia a temperatura più alta ha più <b>qualità</b>: si può trasformare in lavoro più facilmente. L'<b>exergia</b> è il massimo lavoro ottenibile da un sistema portandolo in equilibrio con l'ambiente; ogni aumento di entropia distrugge exergia.</p>
<p>Il rendimento di <b>primo ordine</b> \(\eta\) guarda solo le quantità; quello di <b>secondo ordine</b> confronta l'exergia minima necessaria con quella effettivamente spesa:</p>
\[\varepsilon = \frac{Ex_{min}}{Ex}\]
<p>Esempio: scaldare una casa a 20 °C bruciando gas a oltre 1000 °C ha un buon rendimento di primo ordine (caldaia 0,9), ma pessimo di secondo: si usa energia "pregiata" per un compito che chiede poca qualità. Una pompa di calore che alza la temperatura di pochi gradi è exergeticamente molto migliore.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Usare °C nelle formule di Carnot: le temperature vanno <b>sempre in kelvin</b> (\(1 - 100/300\) è sbagliato, \(1 - 373{,}15/573{,}15\) è giusto).</li>
<li>Dimenticare il calore latente quando l'acqua cambia stato, o dimenticare il tratto del vapore oltre i 100 °C.</li>
<li>Confondere COP (utile \(Q_H\), riscaldamento) ed EER (utile \(Q_C\), raffrescamento).</li>
<li>Nelle miscele usare masse in grammi con \(c\) in J/kgK: porta tutto in kg.</li>
<li>Sbagliare il segno: "potenza ceduta all'utenza" viene negativa se calcoli \(T_{ritorno} - T_{mandata}\). Dichiaralo.</li>
<li>Nel confronto PdC–caldaia dividere per il rendimento invece di moltiplicare (o il contrario): il combustibile è <b>più</b> del calore utile, l'elettricità della PdC è <b>meno</b>.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  S["Sistema<br/>aperto · chiuso · isolato"]:::base --> P1["1° principio<br/>ΔU = Q − L"]:::chiave
  P1 --> MIX["Miscele<br/>Σ m·c·(t_eq − t_i) = 0"]
  P1 --> CAL["Calore sensibile m·c·ΔT<br/>+ latente m·r"]
  CAL --> FL["Fluido: P = ṁ·cp·ΔT"]
  P1 --> TR["Trasformazioni<br/>isocora · isobara · isoterma · adiabatica"]
  TR --> GAS["Gas ideali pV = nRT"]
  S --> P2["2° principio<br/>Clausius · Kelvin-Planck"]:::chiave
  P2 --> ENT["Entropia S<br/>disordine, ΔS = Q/T"]
  ENT --> EX["Exergia<br/>qualità dell'energia"]
  P2 --> CAR["Carnot<br/>η = 1 − T_C/T_H"]:::chiave
  CAR --> DIR["Ciclo diretto<br/>motore, η sempre minore di 1"]
  CAR --> INV["Ciclo inverso<br/>Q_H = Q_C + L"]
  INV --> FRI["Frigo: EER = Q_C/L"]
  INV --> PDC["Pompa di calore: COP = Q_H/L<br/>COP = EER + 1"]:::chiave
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click P1 "#/arg/termodinamica/teoria/sistemi"
  click MIX "#/arg/termodinamica/teoria/sistemi"
  click CAL "#/arg/termodinamica/teoria/calore"
  click FL "#/arg/termodinamica/teoria/calore"
  click TR "#/arg/termodinamica/teoria/gas"
  click P2 "#/arg/termodinamica/teoria/secondo"
  click EX "#/arg/termodinamica/teoria/exergia"
  click CAR "#/arg/termodinamica/teoria/macchine"
  click INV "#/arg/termodinamica/teoria/inversi"
  click PDC "#/arg/termodinamica/teoria/inversi"`,

    formule: [
      { nome: 'Primo principio', tex: r`\Delta U = Q - L`, simboli: r`\(Q &gt; 0\) assorbito, \(L &gt; 0\) compiuto dal sistema`, unita: 'J', memoria: true },
      { nome: 'Calore sensibile e latente', tex: r`Q_S = m\,c_p\,\Delta T \qquad Q_L = m\,r`, simboli: r`\(r\): evaporazione 2260 kJ/kg, fusione 333 kJ/kg`, unita: 'J', memoria: true },
      { nome: 'Temperatura di equilibrio di una miscela', tex: r`t_{eq} = \frac{m_1 c_1 t_1 + m_2 c_2 t_2}{m_1 c_1 + m_2 c_2}`, simboli: 'recipiente isolato, nessun cambio di stato', unita: '°C', memoria: true },
      { nome: 'Potenza scambiata da un fluido', tex: r`P = \dot m\,c_p\,(T_u - T_e)`, simboli: r`\(\dot m\) portata in massa [kg/s]`, unita: 'W', memoria: true },
      { nome: 'Rendimento di un motore', tex: r`\eta = \frac{L}{Q_H} = 1 - \frac{Q_C}{Q_H}`, simboli: r`\(L = Q_H - Q_C\)`, unita: '—', memoria: true },
      { nome: 'Rendimento di Carnot', tex: r`\eta_C = 1 - \frac{T_C}{T_H}`, simboli: 'T in kelvin', unita: '—', memoria: true },
      { nome: 'COP ed EER', tex: r`COP = \frac{Q_H}{L}\qquad EER = \frac{Q_C}{L}\qquad COP = EER + 1`, simboli: r`\(Q_H = Q_C + L\)`, unita: '—', memoria: true },
      { nome: 'COP ed EER di Carnot', tex: r`COP_C = \frac{T_H}{T_H - T_C}\qquad EER_C = \frac{T_C}{T_H - T_C}`, simboli: 'T in kelvin', unita: '—', memoria: true },
      { nome: 'Entalpia', tex: r`H = U + pV`, simboli: r`\(\Delta H &gt; 0\) endotermica`, unita: 'J', memoria: false },
      { nome: 'Gas ideali', tex: r`pV = nRT`, simboli: r`\(R = 8{,}314\) J/molK`, unita: '—', memoria: false },
      { nome: 'Combustibile consumato da una caldaia', tex: r`V = \frac{Q_H}{\eta\cdot PCI}`, simboli: r`PCI per litro o per m³`, unita: 'L o m³', memoria: false },
    ],

    svolti: [
      {
        id: 'te-s01', titolo: 'Portare a ebollizione e far evaporare 2 litri', fonte: 'Esercitazione 2, n. 1', tipo: 'Calore sensibile e latente',
        testo: r`Quanto calore serve per scaldare 2 litri d'acqua da 25 °C fino all'ebollizione? Quanto per farla evaporare tutta (\(r = 2260\) kJ/kg)?`,
        passi: [
          { t: 'Massa', h: r`2 L d'acqua = 2 kg.` },
          { t: 'Sensibile', h: r`\[Q_S = 2 \times 4{,}186 \times (100 - 25) = 627{,}9\ \text{kJ}\]` },
          { t: 'Latente', h: r`\[Q_L = 2 \times 2260 = 4520\ \text{kJ}\]` },
          { t: 'Totale', h: r`\(Q = 5147{,}9\) kJ. Il calore latente è <b>più di 7 volte</b> il sensibile: far evaporare costa molto più che scaldare.` },
        ],
        risultato: r`\(Q_S\) = 627,9 kJ · \(Q_L\) = 4520 kJ · totale 5147,9 kJ`,
        verifica: () => [['QS', 2 * 4.186 * 75, 627.9], ['QL', 2 * 2260, 4520], ['Qt', 2 * 4.186 * 75 + 4520, 5147.9]],
      },
      {
        id: 'te-s02', titolo: 'Sciogliere un cubetto di ghiaccio', fonte: 'Esercitazione 2, n. 2', tipo: 'Calore sensibile e latente',
        testo: r`100 g di ghiaccio a −10 °C vengono scaldati fino a scioglierli completamente (\(c_{ghiaccio} = 2200\) J/kgK, \(r_{fus} = 333\) kJ/kg). Calore totale?`,
        passi: [
          { t: 'Riscaldamento del ghiaccio fino a 0 °C', h: r`\[Q_S = 0{,}1 \times 2{,}2 \times [0 - (-10)] = 2{,}2\ \text{kJ}\]` },
          { t: 'Fusione', h: r`\[Q_L = 0{,}1 \times 333 = 33{,}3\ \text{kJ}\]` },
          { t: 'Totale', h: r`\(Q = 35{,}5\) kJ` },
        ],
        risultato: r`Q = 35,5 kJ`,
        verifica: () => [['Q', 0.1 * 2.2 * 10 + 0.1 * 333, 35.5]],
      },
      {
        id: 'te-s03', titolo: 'Da acqua a 25 °C a vapore a 125 °C', fonte: 'Esercitazione 2, n. 3', tipo: 'Calore sensibile e latente',
        testo: r`Quanto calore, in kWh, serve per portare 12 litri d'acqua da 25 °C a 125 °C? (\(r = 2260\) kJ/kg, \(c_{p,vap} = 1{,}94\) kJ/kgK)`,
        passi: [
          { t: 'Tre tratti', h: r`liquido 25→100 °C, evaporazione a 100 °C, vapore 100→125 °C.` },
          { t: 'Liquido', h: r`\(Q_{S1} = 12 \times 4{,}186 \times 75 = 3767{,}4\) kJ` },
          { t: 'Evaporazione', h: r`\(Q_L = 12 \times 2260 = 27\,120\) kJ` },
          { t: 'Vapore', h: r`\(Q_{S2} = 12 \times 1{,}94 \times 25 = 582\) kJ (la massa di vapore è la stessa del liquido)` },
          { t: 'Totale', h: r`\[Q = 31\,469{,}4\ \text{kJ} \div 3600 = 8{,}74\ \text{kWh}\]` },
        ],
        risultato: r`Q = 31 469 kJ = 8,74 kWh`,
        verifica: () => { const Q = 12 * 4.186 * 75 + 12 * 2260 + 12 * 1.94 * 25; return [['QS1', 12 * 4.186 * 75, 3767.4], ['QS2', 12 * 1.94 * 25, 582], ['Q', Q, 31469.4], ['kWh', Q / 3600, 8.74]]; },
      },
      {
        id: 'te-s04', titolo: 'Potenza di una caldaia', fonte: 'Esercitazione 2, n. 4', tipo: 'Potenza di un fluido',
        testo: r`Il fluido che attraversa una caldaia si scalda di 20 K con portata 0,2 kg/s (\(c_p = 4200\) J/kgK). Che potenza fornisce la caldaia?`,
        passi: [
          { t: 'Da energia a potenza', h: r`\(P = Q/t = m\,c_p\,\Delta T / t = \dot m\,c_p\,\Delta T\)` },
          { t: 'Calcolo', h: r`\[P = 0{,}2 \times 4200 \times 20 = 16\,800\ \text{W} = 16{,}8\ \text{kW}\]` },
        ],
        risultato: r`P = 16,8 kW`,
        verifica: () => [['P', 0.2 * 4200 * 20 / 1000, 16.8]],
      },
      {
        id: 'te-s05', titolo: 'Ghisa calda in acqua fredda', fonte: 'Esercitazione 2, n. 5', tipo: 'Miscele',
        testo: r`Un pezzo di ghisa da 300 g (\(c = 544\) J/kgK) a 90 °C viene immerso in 600 g d'acqua a 26 °C. Trascurando il recipiente, qual è la temperatura finale?`,
        passi: [
          { t: 'Bilancio', h: r`Sistema ghisa + acqua isolato, senza lavoro: \(\Delta U = Q_{ghisa} + Q_{acqua} = 0\).` },
          { t: 'Capacità termiche', h: r`Ghisa \(0{,}3 \times 0{,}544 = 0{,}163\) kJ/K; acqua \(0{,}6 \times 4{,}186 = 2{,}512\) kJ/K. L'acqua "pesa" 15 volte di più.` },
          { t: 'Media pesata', h: r`\[t_{eq} = \frac{0{,}163 \times 90 + 2{,}512 \times 26}{0{,}163 + 2{,}512} = 29{,}9\ °\text{C}\] In °C o in K il risultato è lo stesso (il PDF passa per 303,05 K).` },
        ],
        risultato: r`\(t_{eq}\) = 29,9 °C`,
        verifica: () => { const a = 0.3 * 0.544, b = 0.6 * 4.186; return [['teq', (a * 90 + b * 26) / (a + b), 29.9]]; },
      },
      {
        id: 'te-s06', titolo: 'Massa di un blocco di calcestruzzo', fonte: 'Esercitazione 2, n. 6', tipo: 'Calore sensibile e latente',
        testo: r`Fornendo 23,50 MJ a un blocco di calcestruzzo la sua temperatura sale di 40 K (\(c = 0{,}233\) Wh/kgK). Quanto pesa il blocco?`,
        passi: [
          { t: 'Unità', h: r`\(c = 0{,}233\ \text{Wh/kgK} \times 3600 = 838{,}8\ \text{J/kgK}\)` },
          { t: 'Formula inversa', h: r`\[m = \frac{Q}{c\,\Delta T} = \frac{23{,}5\cdot10^6}{838{,}8 \times 40} = 700{,}4\ \text{kg}\]` },
        ],
        risultato: r`m = 700,4 kg`,
        verifica: () => [['m', 23.5e6 / (0.233 * 3600 * 40), 700.4]],
      },
      {
        id: 'te-s07', titolo: 'Calore specifico dell\'alluminio', fonte: 'Esercitazione 2, n. 7', tipo: 'Miscele',
        testo: r`100 g di alluminio a 100 °C vengono messi in 500 g d'acqua a 18,3 °C; l'equilibrio si raggiunge a 21,7 °C. Calore specifico dell'alluminio in cal/gK?`,
        passi: [
          { t: 'Bilancio', h: r`\(m_{Al} c_{Al} (t_{eq} - t_{Al}) + m_w c_w (t_{eq} - t_w) = 0\)` },
          { t: 'Incognita', h: r`\[c_{Al} = -\frac{0{,}5 \times 4{,}186 \times (21{,}7 - 18{,}3)}{0{,}1 \times (21{,}7 - 100)} = \frac{7{,}116}{7{,}83} = 0{,}909\ \text{kJ/kgK}\]` },
          { t: 'In cal/gK', h: r`\(0{,}909\ \text{kJ/kgK} = 0{,}909\ \text{J/gK}\), diviso 4,186 J/cal ⇒ \(0{,}217\ \text{cal/gK}\).` },
        ],
        risultato: r`\(c_{Al}\) = 0,909 kJ/kgK = 0,217 cal/gK`,
        verifica: () => { const c = -0.5 * 4.186 * 3.4 / (0.1 * (21.7 - 100)); return [['kJ', c, 0.909], ['cal', c / 4.186, 0.217]]; },
      },
      {
        id: 'te-s08', titolo: 'Teleriscaldamento', fonte: 'Esercitazione 2, n. 8', tipo: 'Potenza di un fluido',
        testo: r`In una rete di teleriscaldamento l'acqua arriva all'utenza a 65 °C e torna a 15 °C, con portata di 300 litri ogni 3 secondi. Quanta potenza cede all'utenza?`,
        passi: [
          { t: 'Portata', h: r`\(\dot m = 300\ \text{kg} / 3\ \text{s} = 100\ \text{kg/s}\)` },
          { t: 'Potenza', h: r`\[P = 100 \times 4{,}186 \times (15 - 65) = -20\,930\ \text{kW} = -20{,}93\ \text{MW}\]` },
          { t: 'Segno', h: r`Negativa perché è il calore che <b>l'acqua perde</b>: all'utenza arrivano 20,93 MW.` },
        ],
        risultato: r`P = −20,93 MW (ceduti all'utenza)`,
        verifica: () => [['P', 100 * 4.186 * (15 - 65) / 1000, -20.93]],
      },
      {
        id: 'te-s09', titolo: 'Teleraffrescamento', fonte: 'Esercitazione 2, n. 9', tipo: 'Potenza di un fluido',
        testo: r`Nel teleraffrescamento l'acqua va all'utenza a 7 °C e torna a 12 °C con 50 L/s. Quanta potenza devono sottrarre le macchine frigorifere?`,
        passi: [
          { t: 'Portata', h: r`\(\dot m = 50\ \text{kg/s}\)` },
          { t: 'Potenza', h: r`\[P = 50 \times 4{,}186 \times (12 - 7) = 1046{,}5\ \text{kW}\] È il calore che l'acqua ha raccolto negli edifici e che i frigoriferi devono toglierle.` },
        ],
        risultato: r`P = 1046,5 kW`,
        verifica: () => [['P', 50 * 4.186 * 5, 1046.5]],
      },
      {
        id: 'te-s10', titolo: 'Ciclo di Carnot tra 100 e 300 °C', fonte: 'Esercitazione 2, n. 10', tipo: 'Carnot',
        testo: r`Un ciclo di Carnot lavora tra 100 °C e 300 °C e cede 500 kJ alla sorgente fredda. Rendimento, lavoro prodotto, calore preso dalla sorgente calda?`,
        passi: [
          { t: 'Rendimento (in kelvin)', h: r`\[\eta = 1 - \frac{373{,}15}{573{,}15} = 0{,}349\]` },
          { t: 'Calore dalla sorgente calda', h: r`\(\eta = 1 - Q_C/Q_H\) ⇒ \[Q_H = \frac{Q_C}{1 - \eta} = \frac{500}{0{,}651} = 768\ \text{kJ}\]` },
          { t: 'Lavoro', h: r`\(L = Q_H - Q_C = 268\) kJ (oppure \(\eta\,Q_H\)).` },
        ],
        risultato: r`η = 0,349 · L = 268 kJ · \(Q_H\) = 768 kJ`,
        verifica: () => { const e = 1 - K(100) / K(300), QH = 500 / (1 - e); return [['eta', e, 0.349], ['QH', QH, 768], ['L', QH - 500, 268]]; },
      },
      {
        id: 'te-s11', titolo: 'Da EER a COP', fonte: 'Esercitazione 2, n. 11', tipo: 'Cicli inversi',
        testo: r`Un frigorifero ideale (Carnot inverso) ha EER = 4. Quanto vale il COP della pompa di calore ideale sullo stesso ciclo? Se la temperatura inferiore è 0 °C, quanto vale la superiore?`,
        passi: [
          { t: 'COP', h: r`\(Q_H = Q_C + L\) ⇒ \(COP = \frac{Q_C + L}{L} = EER + 1 = 5\)` },
          { t: 'Temperatura superiore', h: r`\(COP = \frac{T_H}{T_H - T_C}\) ⇒ \[T_H = \frac{COP\cdot T_C}{COP - 1} = \frac{5 \times 273{,}15}{4} = 341{,}44\ \text{K} = 68{,}3\ °\text{C}\]` },
        ],
        risultato: r`COP = 5 · \(T_H\) = 68,3 °C`,
        verifica: () => { const TH = 5 * 273.15 / 4; return [['TH', TH - 273.15, 68.29]]; },
      },
      {
        id: 'te-s12', titolo: 'Pompa di calore con COP 6', fonte: 'Esercitazione 2, n. 12', tipo: 'Cicli inversi',
        testo: r`Una pompa di calore ideale ha COP = 6. a) EER del frigorifero ideale sullo stesso ciclo; b) lavoro per cedere 5 kJ alla sorgente calda; c) temperatura inferiore se la superiore è 200 °C.`,
        passi: [
          { t: 'a) EER', h: r`\(EER = COP - 1 = 5\)` },
          { t: 'b) Lavoro', h: r`\(L = Q_H/COP = 5/6 = 0{,}833\) kJ; \(Q_C = 5 - 0{,}833 = 4{,}167\) kJ` },
          { t: 'c) Temperatura inferiore', h: r`\[T_C = T_H\,\frac{COP - 1}{COP} = 473{,}15 \times \frac56 = 394{,}29\ \text{K} = 121{,}14\ °\text{C}\]` },
        ],
        risultato: r`EER = 5 · L = 0,83 kJ · \(T_C\) = 121,14 °C`,
        verifica: () => [['L', 5 / 6, 0.833], ['TC', 473.15 * 5 / 6 - 273.15, 121.14]],
      },
      {
        id: 'te-s13', titolo: 'Pompa di calore o caldaia a gasolio: quanto costa al giorno?', fonte: 'Esercitazione 2, n. 13', tipo: 'Cicli inversi',
        testo: r`Una villa è scaldata con 10 kW per 12 ore al giorno. Confronta il costo giornaliero di: pompa di calore in classe C (COP 2,5) e in classe A (COP 4), con elettricità a 0,15 €/kWh; caldaia a gasolio con rendimento 0,8, PCI 41 MJ/L, gasolio a 1,5 €/L.`,
        passi: [
          { t: 'Calore utile', h: r`\(Q_H = 10 \times 12 = 120\) kWh` },
          { t: 'PdC classe A', h: r`\(L = 120/4 = 30\) kWh ⇒ \(30 \times 0{,}15 = 4{,}50\) €` },
          { t: 'PdC classe C', h: r`\(L = 120/2{,}5 = 48\) kWh ⇒ \(48 \times 0{,}15 = 7{,}20\) €` },
          { t: 'Caldaia', h: r`Combustibile \(Q_p = 120/0{,}8 = 150\) kWh. PCI \(= 41\,000/3600 = 11{,}39\) kWh/L ⇒ \(V = 150/11{,}39 = 13{,}17\) L ⇒ \(13{,}17 \times 1{,}5 = 19{,}75\) €` },
          { t: 'Conclusione', h: r`La pompa di calore costa da 3 a 4 volte meno. Il COP conta: tra classe A e C ballano quasi 3 € al giorno.` },
        ],
        risultato: r`Classe A 4,50 € · classe C 7,20 € · gasolio 19,75 €`,
        errata: r`Il riepilogo del PDF scrive \(C_C = 7{,}10\) €, ma il calcolo del PDF stesso dà \(48 \times 0{,}15 = \) <b>7,20 €</b>.`,
        verifica: () => [['CA', 30 * 0.15, 4.5], ['CC', 48 * 0.15, 7.2], ['V', 150 / (41000 / 3600), 13.17], ['Cgas', 150 / (41000 / 3600) * 1.5, 19.75]],
      },
      {
        id: 'te-s14', titolo: 'Pompa di calore su pozzo o caldaia a gas', fonte: 'Esercitazione 2, n. 14', tipo: 'Cicli inversi',
        testo: r`Una pompa di calore (COP = 4) con sorgente un pozzo a 10 °C fornisce 50 kW per 8 ore. a) Quanta energia elettrica consuma? b) Quanto gas (PCI 8,6 kWh/m³) brucerebbe una caldaia con rendimento 0,75 per dare lo stesso calore?`,
        passi: [
          { t: 'Calore utile', h: r`\(Q_H = 50 \times 8 = 400\) kWh` },
          { t: 'a) Pompa di calore', h: r`\(L = 400/4 = 100\) kWh elettrici` },
          { t: 'b) Caldaia', h: r`\(Q_p = 400/0{,}75 = 533{,}3\) kWh ⇒ \(V = 533{,}3/8{,}6 = 62\ \text{m}^3\)` },
        ],
        risultato: r`L = 100 kWh · \(V_{gas}\) = 62 m³`,
        verifica: () => [['L', 400 / 4, 100], ['V', 400 / 0.75 / 8.6, 62]],
      },
    ],

    facsimili: [
      {
        id: 'te-f01', titolo: 'Accumulo d\'acqua e pompa di calore', tipo: 'Cicli inversi',
        testo: r`Un accumulo da 300 L di acqua calda sanitaria va portato da 12 °C a 52 °C.
<ol type="a"><li>Calore necessario in kWh.</li><li>Energia elettrica assorbita da una pompa di calore con COP 3,2.</li><li>COP massimo teorico se la PdC prende calore dall'aria a 7 °C e lo cede a 55 °C.</li><li>Costo con elettricità a 0,25 €/kWh.</li></ol>`,
        suggerimento: r`Per il COP di Carnot porta entrambe le temperature in kelvin: \(T_H/(T_H - T_C)\).`,
        passi: [
          { t: 'a) Calore', h: r`\(Q = 300 \times 4{,}186 \times 40 = 50\,232\) kJ = <b>13,95 kWh</b>` },
          { t: 'b) Elettricità', h: r`\(L = 13{,}95/3{,}2 = 4{,}36\) kWh` },
          { t: 'c) Carnot', h: r`\[COP_C = \frac{328{,}15}{328{,}15 - 280{,}15} = \frac{328{,}15}{48} = 6{,}84\] Il COP reale è circa metà di quello ideale.` },
          { t: 'd) Costo', h: r`\(4{,}36 \times 0{,}25 = 1{,}09\) €` },
        ],
        risultato: r`Q = 13,95 kWh · L = 4,36 kWh · COP_C = 6,84 · 1,09 €`,
        verifica: () => { const Q = 300 * 4.186 * 40 / 3600; return [['Q', Q, 13.95], ['L', Q / 3.2, 4.36], ['COPc', K(55) / 48, 6.84], ['costo', Q / 3.2 * 0.25, 1.09]]; },
      },
      {
        id: 'te-f02', titolo: 'Motore ideale e motore reale', tipo: 'Carnot',
        testo: r`Un motore lavora tra 600 °C e 30 °C e assorbe 2000 kJ dalla sorgente calda.
<ol type="a"><li>Rendimento massimo teorico.</li><li>Lavoro massimo ottenibile.</li><li>Se il motore reale produce 700 kJ, qual è il suo rendimento e quanto calore cede?</li></ol>`,
        suggerimento: r`Il rendimento reale è sempre minore di quello di Carnot. Il calore ceduto è \(Q_H - L\).`,
        passi: [
          { t: 'a) Carnot', h: r`\(\eta_C = 1 - 303{,}15/873{,}15 = 0{,}653\)` },
          { t: 'b) Lavoro massimo', h: r`\(L_{max} = 0{,}653 \times 2000 = 1306\) kJ` },
          { t: 'c) Motore reale', h: r`\(\eta = 700/2000 = 0{,}35\) (circa metà di Carnot, tipico di un diesel); \(Q_C = 2000 - 700 = 1300\) kJ` },
        ],
        risultato: r`η_C = 0,653 · L_max = 1306 kJ · η = 0,35 · Q_C = 1300 kJ`,
        verifica: () => { const e = 1 - K(30) / K(600); return [['eta', e, 0.653], ['Lmax', e * 2000, 1306]]; },
      },
    ],

    interattivi: [
      {
        id: 'te-i01', titolo: 'Temperatura di equilibrio', tipo: 'Miscele',
        genera() { const m = scegli([['ferro', 450], ['rame', 385], ['alluminio', 900], ['ghisa', 544]]); return { mat: m[0], c: m[1], mm: rnd(100, 800, 50), tm: rnd(60, 200, 10), mw: rnd(300, 2000, 100), tw: rnd(10, 25, 1) }; },
        testo: v => r`Un pezzo di ${v.mat} da ${v.mm} g (\(c = ${v.c}\) J/kgK) a ${v.tm} °C viene immerso in ${v.mw} g d'acqua a ${v.tw} °C. Trascurando il recipiente, qual è la temperatura finale?`,
        risposte: v => [{ nome: 'Temperatura di equilibrio', unita: '°C', calc: () => { const a = v.mm / 1000 * v.c, b = v.mw / 1000 * 4186; return (a * v.tm + b * v.tw) / (a + b); } }],
        soluzione: v => { const a = v.mm / 1000 * v.c, b = v.mw / 1000 * 4186; return r`Capacità: metallo \(${fmt(a, 1)}\) J/K, acqua \(${fmt(b, 1)}\) J/K<br>\(t_{eq} = \dfrac{${fmt(a, 1)} \times ${v.tm} + ${fmt(b, 1)} \times ${v.tw}}{${fmt(a, 1)} + ${fmt(b, 1)}} = ${fmt((a * v.tm + b * v.tw) / (a + b), 2)}\) °C`; },
      },
      {
        id: 'te-i02', titolo: 'Ciclo di Carnot', tipo: 'Carnot',
        genera() { return { tc: rnd(10, 120, 10), th: rnd(250, 800, 50), Qc: rnd(100, 1000, 50) }; },
        testo: v => r`Un ciclo di Carnot lavora tra ${v.th} °C e ${v.tc} °C e cede ${v.Qc} kJ alla sorgente fredda.`,
        risposte: v => { const e = 1 - K(v.tc) / K(v.th); return [
          { nome: 'Rendimento η', unita: '—', calc: () => e },
          { nome: 'Calore assorbito Q_H', unita: 'kJ', calc: () => v.Qc / (1 - e) },
          { nome: 'Lavoro L', unita: 'kJ', calc: () => v.Qc / (1 - e) - v.Qc },
        ]; },
        soluzione: v => { const e = 1 - K(v.tc) / K(v.th), QH = v.Qc / (1 - e); return r`\(\eta = 1 - \dfrac{${fmt(K(v.tc))}}{${fmt(K(v.th))}} = ${fmt(e, 3)}\)<br>\(Q_H = Q_C/(1-\eta) = ${fmt(QH, 1)}\) kJ<br>\(L = Q_H - Q_C = ${fmt(QH - v.Qc, 1)}\) kJ`; },
      },
      {
        id: 'te-i03', titolo: 'COP e EER di Carnot', tipo: 'Cicli inversi',
        genera() { return { tc: rnd(-10, 15, 1), th: rnd(30, 60, 5) }; },
        testo: v => r`Una macchina ideale lavora tra ${v.tc} °C (sorgente fredda) e ${v.th} °C (sorgente calda). Calcola il COP come pompa di calore e l'EER come frigorifero.`,
        risposte: v => [
          { nome: 'COP', unita: '—', calc: () => K(v.th) / (v.th - v.tc) },
          { nome: 'EER', unita: '—', calc: () => K(v.tc) / (v.th - v.tc) },
        ],
        soluzione: v => r`\(T_H - T_C = ${v.th - v.tc}\) K<br>\(COP = ${fmt(K(v.th))}/${v.th - v.tc} = ${fmt(K(v.th) / (v.th - v.tc), 2)}\)<br>\(EER = ${fmt(K(v.tc))}/${v.th - v.tc} = ${fmt(K(v.tc) / (v.th - v.tc), 2)}\) (e infatti COP = EER + 1)`,
      },
      {
        id: 'te-i04', titolo: 'Pompa di calore contro caldaia a gas', tipo: 'Cicli inversi',
        genera() { return { P: rnd(6, 30, 1), h: rnd(6, 14, 1), cop: rnd(2.5, 4.5, 0.1), eta: rnd(0.8, 0.95, 0.05), pce: rnd(0.15, 0.30, 0.01), pcg: rnd(0.8, 1.3, 0.05) }; },
        testo: v => r`Servono ${v.P} kW per ${v.h} ore al giorno. Pompa di calore con COP ${fmt(v.cop)} ed elettricità a ${fmt(v.pce)} €/kWh, oppure caldaia a metano con rendimento ${fmt(v.eta)}, PCI 9,6 kWh/m³ e metano a ${fmt(v.pcg)} €/m³. Costo giornaliero dei due sistemi?`,
        risposte: v => { const Q = v.P * v.h; return [
          { nome: 'Costo pompa di calore', unita: '€', calc: () => Q / v.cop * v.pce },
          { nome: 'Costo caldaia', unita: '€', calc: () => Q / v.eta / 9.6 * v.pcg },
        ]; },
        soluzione: v => { const Q = v.P * v.h, L = Q / v.cop, V = Q / v.eta / 9.6; return r`\(Q_H = ${v.P} \times ${v.h} = ${Q}\) kWh<br>PdC: \(L = ${Q}/${fmt(v.cop)} = ${fmt(L, 2)}\) kWh ⇒ \(${fmt(L * v.pce, 2)}\) €<br>Caldaia: \(${Q}/${fmt(v.eta)} = ${fmt(Q / v.eta, 1)}\) kWh di gas ⇒ \(V = ${fmt(V, 2)}\) m³ ⇒ \(${fmt(V * v.pcg, 2)}\) €`; },
      },
      {
        id: 'te-i05', titolo: 'Potenza scambiata da un fluido', tipo: 'Potenza di un fluido',
        genera() { return { q: rnd(0.1, 5, 0.1), te: rnd(30, 45, 1), tu: rnd(55, 80, 1) }; },
        testo: v => r`Una caldaia scalda acqua da ${v.te} °C a ${v.tu} °C con portata di ${fmt(v.q)} L/s. Che potenza fornisce?`,
        risposte: v => [{ nome: 'Potenza', unita: 'kW', calc: () => v.q * 4.186 * (v.tu - v.te) }],
        soluzione: v => r`\(\dot m = ${fmt(v.q)}\) kg/s<br>\(P = ${fmt(v.q)} \times 4{,}186 \times ${v.tu - v.te} = ${fmt(v.q * 4.186 * (v.tu - v.te), 2)}\) kW`,
      },
      {
        id: 'te-i06', titolo: 'Ghiaccio, acqua e vapore', tipo: 'Calore sensibile e latente',
        genera() { return { m: rnd(0.2, 5, 0.1), ti: rnd(10, 30, 1) }; },
        testo: v => r`Quanta energia serve per portare ${fmt(v.m)} kg d'acqua da ${v.ti} °C a 100 °C e poi farla evaporare tutta? (\(r = 2260\) kJ/kg)`,
        risposte: v => [
          { nome: 'Calore sensibile', unita: 'kJ', calc: () => v.m * 4.186 * (100 - v.ti) },
          { nome: 'Calore totale', unita: 'kJ', calc: () => v.m * 4.186 * (100 - v.ti) + v.m * 2260 },
        ],
        soluzione: v => { const s = v.m * 4.186 * (100 - v.ti), l = v.m * 2260; return r`\(Q_S = ${fmt(v.m)} \times 4{,}186 \times ${100 - v.ti} = ${fmt(s, 1)}\) kJ<br>\(Q_L = ${fmt(v.m)} \times 2260 = ${fmt(l, 1)}\) kJ<br>Totale \(${fmt(s + l, 1)}\) kJ`; },
      },
    ],

    quiz: [
      { id: 'te-q01', d: 'Nel primo principio ΔU = Q − L, il lavoro L è positivo quando:', o: ['è compiuto dal sistema sull\'ambiente', 'è compiuto dall\'ambiente sul sistema', 'il sistema cede calore', 'il sistema è isolato'], c: 0, s: 'Convenzione del corso: L > 0 compiuto dal sistema, Q > 0 assorbito.' },
      { id: 'te-q02', d: 'In una trasformazione isoterma di un gas ideale:', o: ['ΔU = 0 e Q = L', 'L = 0 e ΔU = Q', 'Q = 0 e ΔU = −L', 'p è costante'], c: 0, s: 'L\'energia interna di un gas ideale dipende solo da T.' },
      { id: 'te-q03', d: 'In una trasformazione adiabatica:', o: ['non c\'è scambio di calore', 'la temperatura resta costante', 'il volume resta costante', 'il lavoro è nullo'], c: 0, s: 'Q = 0 ⇒ ΔU = −L: un gas che si espande rapidamente si raffredda.' },
      { id: 'te-q04', d: 'Il ciclo di Carnot è formato da:', o: ['2 isoterme e 2 adiabatiche', '2 isobare e 2 isocore', '4 isoterme', '2 isocore e 2 adiabatiche'], c: 0, s: 'Gli scambi di calore avvengono nelle isoterme.' },
      { id: 'te-q05', d: 'Un ciclo di Carnot tra 27 °C e 327 °C ha rendimento:', o: ['0,5', '0,92', '0,08', '1,2'], c: 0, s: '1 − 300/600 = 0,5. Con i gradi Celsius si otterrebbe 0,92: sbagliato.' },
      { id: 'te-q06', d: 'Se una pompa di calore ideale ha COP = 5, lo stesso ciclo come frigorifero ha EER:', o: ['4', '5', '6', '0,2'], c: 0, s: 'COP = EER + 1, perché Q_H = Q_C + L.' },
      { id: 'te-q07', d: 'Il COP di una pompa di calore aumenta quando:', o: ['diminuisce la differenza di temperatura tra le sorgenti', 'aumenta la differenza di temperatura tra le sorgenti', 'aumenta la temperatura di mandata', 'diminuisce la temperatura della sorgente fredda'], c: 0, s: 'COP_C = T_H/(T_H − T_C): più vicine le temperature, più alto il COP.' },
      { id: 'te-q08', d: 'L\'enunciato di Kelvin-Planck dice che:', o: ['in un ciclo non si può trasformare tutto il calore in lavoro', 'il calore passa spontaneamente dal freddo al caldo', 'l\'energia si conserva', 'l\'entropia diminuisce'], c: 0, s: 'Una parte del calore va sempre ceduta a una sorgente fredda.' },
      { id: 'te-q09', d: 'Mescolando acqua e un metallo caldo, la temperatura finale è più vicina a quella:', o: ['del corpo con capacità termica m·c maggiore', 'del corpo più caldo', 'del corpo con massa minore', 'esattamente a metà'], c: 0, s: 'È una media pesata sulle capacità termiche.' },
      { id: 'te-q10', d: 'Per far evaporare 1 kg d\'acqua a 100 °C servono circa:', o: ['2260 kJ', '418,6 kJ', '333 kJ', '4,186 kJ'], c: 0, s: 'Calore latente di evaporazione. 333 kJ/kg è la fusione.' },
      { id: 'te-q11', d: 'COP ed EER possono essere maggiori di 1 perché:', o: ['il lavoro serve solo a spostare calore, non a produrlo', 'violano il secondo principio', 'il compressore produce calore dal nulla', 'si misurano in kWh'], c: 0, s: 'Con 1 kWh elettrico si spostano 3-5 kWh termici dall\'ambiente esterno.' },
      { id: 'te-q12', d: 'L\'entropia di una sostanza è:', o: ['maggiore allo stato gassoso che allo stato solido', 'maggiore allo stato solido', 'uguale in tutti gli stati', 'sempre nulla'], c: 0, s: 'Più disordine nella disposizione delle molecole = più entropia.' },
      { id: 'te-q13', d: 'Una trasformazione con ΔH < 0 è:', o: ['esotermica, il sistema cede calore', 'endotermica, il sistema assorbe calore', 'adiabatica', 'isoterma'], c: 0, s: 'Esempio: la combustione.' },
      { id: 'te-q14', d: 'Il rendimento di secondo ordine (exergetico) di una caldaia che scalda una casa a 20 °C è:', o: ['basso, perché usa energia di alta qualità per un compito a bassa temperatura', 'alto, perché il rendimento di primo ordine è 0,9', 'sempre uguale a 1', 'maggiore di quello di una pompa di calore'], c: 0, s: 'Bruciare a 1000 °C per ottenere 20 °C distrugge molta exergia.' },
    ],

    aperte: [
      {
        id: 'te-a01', d: 'Enuncia il primo e il secondo principio della termodinamica e spiega le loro conseguenze pratiche.',
        punti: ['1°: ΔU = Q − L, conservazione dell\'energia, convenzione dei segni', 'Sistema isolato ΔU = 0', '2° Clausius: niente passaggio spontaneo freddo → caldo senza lavoro', '2° Kelvin-Planck: in un ciclo non tutto il calore diventa lavoro', 'Conseguenze: η < 1, servono macchine frigorifere con lavoro, irreversibilità, entropia'],
        modello: r`<p>Il <b>primo principio</b> esprime la conservazione dell'energia: \(\Delta U = Q - L\), dove \(Q\) è il calore assorbito dal sistema e \(L\) il lavoro da esso compiuto; in un sistema isolato l'energia interna resta costante. Il <b>secondo principio</b> dice in che direzione avvengono i processi. Secondo Clausius il calore non passa spontaneamente da un corpo freddo a uno caldo: per farlo serve lavoro, ed è il principio di frigoriferi e pompe di calore. Secondo Kelvin-Planck nessuna macchina ciclica trasforma tutto il calore in lavoro: una parte va ceduta a una sorgente fredda, quindi il rendimento è sempre minore di 1 e il massimo è quello di Carnot \(1 - T_C/T_H\). Ne seguono l'irreversibilità dei processi reali, la crescita dell'entropia e il concetto di qualità dell'energia (exergia).</p>`,
      },
      {
        id: 'te-a02', d: 'Descrivi il ciclo di Carnot e il suo significato.',
        punti: ['Ciclo ideale reversibile tra due sorgenti', '4 fasi: espansione isoterma, espansione adiabatica, compressione isoterma, compressione adiabatica', 'η = 1 − T_C/T_H con T in kelvin', 'È il limite massimo per qualunque macchina tra quelle temperature', 'Ciclo inverso: COP e EER di Carnot'],
        modello: r`<p>Il ciclo di Carnot è un ciclo ideale, senza attriti e reversibile, che lavora tra una sorgente calda \(T_H\) e una fredda \(T_C\). È composto da quattro trasformazioni: un'espansione <b>isoterma</b> in cui il gas assorbe \(Q_H\) dalla sorgente calda, un'espansione <b>adiabatica</b> in cui si raffredda fino a \(T_C\), una compressione <b>isoterma</b> in cui cede \(Q_C\) alla sorgente fredda e una compressione <b>adiabatica</b> che lo riporta allo stato iniziale. Il suo rendimento \(\eta = 1 - T_C/T_H\) (temperature in kelvin) è il massimo possibile tra quelle due temperature: serve come riferimento per valutare le macchine reali, che hanno rendimenti minori. Percorso al contrario descrive il frigorifero e la pompa di calore ideali, con \(EER = T_C/(T_H - T_C)\) e \(COP = T_H/(T_H - T_C)\).</p>`,
      },
      {
        id: 'te-a03', d: 'Come funziona una pompa di calore? Cosa sono COP ed EER e da cosa dipendono?',
        punti: ['Ciclo inverso: prende calore da una sorgente fredda e lo cede a una calda usando lavoro', 'Q_H = Q_C + L', 'COP = Q_H/L (riscaldamento), EER = Q_C/L (raffrescamento), COP = EER + 1', 'Possono superare 1: il lavoro sposta calore', 'Migliori con piccola differenza di temperatura: geotermia, pannelli radianti', 'Reversibile estate/inverno; nessuna combustione'],
        modello: r`<p>La pompa di calore è una macchina a ciclo inverso: con un lavoro \(L\) (di solito elettrico, al compressore) preleva calore \(Q_C\) da una sorgente fredda (aria esterna, terreno, acqua di falda) e cede all'ambiente da scaldare \(Q_H = Q_C + L\). La sua efficienza in riscaldamento è il <b>COP</b> \(= Q_H/L\); quella in raffrescamento, quando il ciclo è invertito, è l'<b>EER</b> \(= Q_C/L\); sullo stesso ciclo \(COP = EER + 1\). Entrambi possono superare 1 perché il lavoro serve a spostare calore, non a produrlo. Sono tanto più alti quanto più è piccola la differenza di temperatura tra le sorgenti: per questo convengono le sorgenti a temperatura stabile (geotermia) e i terminali a bassa temperatura (pavimenti radianti). Non ha combustione in loco e, con elettricità rinnovabile, ha emissioni molto basse.</p>`,
      },
      {
        id: 'te-a04', d: 'Descrivi le quattro trasformazioni termodinamiche fondamentali di un gas ideale.',
        punti: ['Isocora: V costante, L = 0, ΔU = Q', 'Isobara: p costante, L = pΔV, Q = ΔU + L', 'Isoterma: T costante, ΔU = 0, Q = L (Boyle)', 'Adiabatica: Q = 0, ΔU = −L, pV^n = cost', 'Esempi'],
        modello: r`<p>Nell'<b>isocora</b> il volume è costante: il gas non compie lavoro e tutto il calore va in energia interna (\(\Delta U = Q\)), come in una bombola rigida scaldata. Nell'<b>isobara</b> la pressione è costante: il gas si espande compiendo \(L = p\Delta V\) e \(Q = \Delta U + L\) (pistone libero). Nell'<b>isoterma</b> la temperatura è costante: per un gas ideale \(\Delta U = 0\), quindi \(Q = L\), e vale Boyle \(pV = \text{cost}\). Nell'<b>adiabatica</b> non c'è scambio di calore: \(\Delta U = -L\), quindi un gas che si espande si raffredda (il gas che esce da una bombola); vale \(pV^n = \text{cost}\) e la curva sul piano p-V è più ripida dell'isoterma.</p>`,
      },
      {
        id: 'te-a05', d: 'Che cosa sono entropia ed exergia? Perché si parla di "qualità" dell\'energia?',
        punti: ['Entropia: misura del disordine, cresce nei processi reali', 'ΔS = Q/T: lo stesso calore a bassa T genera più entropia', 'Exergia: massimo lavoro ottenibile portando il sistema in equilibrio con l\'ambiente', 'L\'aumento di entropia distrugge exergia', 'Rendimento di secondo ordine ε = Ex_min/Ex', 'Esempio: caldaia contro pompa di calore'],
        modello: r`<p>L'<b>entropia</b> misura il disordine di un sistema; nei processi reali, irreversibili, l'entropia totale aumenta. Poiché \(\Delta S = Q/T\), lo stesso calore genera più entropia se scambiato a bassa temperatura. L'<b>exergia</b> è la parte "nobile" dell'energia: il massimo lavoro ottenibile portando il sistema in equilibrio con l'ambiente. L'energia si conserva sempre, ma ogni aumento di entropia distrugge exergia: per questo il calore a 1000 °C vale più dello stesso calore a 30 °C. Il rendimento di <b>secondo ordine</b> \(\varepsilon = Ex_{min}/Ex\) misura quanto bene si usa questa qualità: una caldaia che brucia gas a 1000 °C per scaldare una stanza a 20 °C ha un buon rendimento di primo ordine ma uno scarso di secondo ordine; una pompa di calore che alza la temperatura di pochi gradi è molto migliore.</p>`,
      },
    ],

    flashcard: [
      { id: 'te-c01', f: 'Primo principio', r: r`\(\Delta U = Q - L\) (Q assorbito > 0, L compiuto dal sistema > 0)` },
      { id: 'te-c02', f: 'Calore latente di evaporazione dell\'acqua', r: '2260 kJ/kg' },
      { id: 'te-c03', f: 'Calore latente di fusione del ghiaccio', r: '333 kJ/kg' },
      { id: 'te-c04', f: 'Temperatura di equilibrio di una miscela', r: r`\(t_{eq} = \frac{\sum m_i c_i t_i}{\sum m_i c_i}\)` },
      { id: 'te-c05', f: 'Potenza scambiata da un fluido', r: r`\(P = \dot m\,c_p\,\Delta T\)` },
      { id: 'te-c06', f: 'Rendimento di Carnot', r: r`\(\eta = 1 - T_C/T_H\), T in kelvin` },
      { id: 'te-c07', f: 'COP e EER', r: r`\(COP = Q_H/L\), \(EER = Q_C/L\), \(COP = EER + 1\)` },
      { id: 'te-c08', f: 'COP di Carnot', r: r`\(T_H/(T_H - T_C)\)` },
      { id: 'te-c09', f: 'Isoterma, isocora, isobara, adiabatica', r: 'T cost (ΔU=0) · V cost (L=0) · p cost (L=pΔV) · Q=0 (ΔU=−L)' },
      { id: 'te-c10', f: 'Clausius', r: 'Il calore non passa da solo dal freddo al caldo: serve lavoro' },
      { id: 'te-c11', f: 'Kelvin-Planck', r: 'In un ciclo non si può convertire tutto il calore in lavoro' },
      { id: 'te-c12', f: 'Exergia', r: 'Massimo lavoro ottenibile portando il sistema in equilibrio con l\'ambiente; è la "qualità" dell\'energia' },
    ],
  };
})();
