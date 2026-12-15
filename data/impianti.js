// ARGOMENTO: Impianti tecnici
// Fonti: dispensa Maroni-Lobosco, lezione del 20/11/2025 (pp. 135-145); Esercitazione 8 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;
  const FEL = 2.42; // fattore di energia primaria dell'elettricità usato nelle esercitazioni
  const acs = (litriGiorno, dt) => litriGiorno * 365 * 4.186 * dt / 3600; // kWh/anno

  FT.contenuti.impianti = {
    teoria: [
      {
        id: 'sistema', titolo: 'L\'impianto come sistema di sottosistemi',
        html: r`
<p>Gli impianti meccanici comprendono: <b>condizionamento</b> (riscaldamento e raffrescamento), <b>aeraulici</b> (ventilazione), <b>idrico-sanitari</b> (acqua fredda e calda sanitaria, scarichi bianchi, grigi, neri), <b>antincendio</b> (idranti, sprinkler). Gli impianti di climatizzazione si chiamano <b>HVAC</b> (Heating, Ventilation, Air Conditioning).</p>
<p>L'impianto termico deve mantenere il comfort compensando le perdite dell'edificio al netto degli apporti gratuiti. Per fornire l'energia utile \(Q_h\) deve assorbire di più dalla sua fonte:</p>
\[Q_{h,gen,in} = \frac{Q_h}{\eta_{imp}}\]
<h4>Quattro sottosistemi in serie</h4>
<table class="tab"><tr><th>Sottosistema</th><th>Cosa fa</th><th>Perdite</th></tr>
<tr><td><b>Generazione</b> \(\eta_g\)</td><td>produce il calore (caldaia, pompa di calore)</td><td>fumi al camino, involucro della caldaia</td></tr>
<tr><td><b>Distribuzione</b> \(\eta_d\)</td><td>porta il calore ai locali</td><td>tubi che scaldano muri e solai</td></tr>
<tr><td><b>Emissione</b> \(\eta_e\)</td><td>cede il calore all'ambiente (radiatori, pannelli, bocchette, fan-coil)</td><td>radiatore sotto la finestra: scalda il muro sottile e il vetro</td></tr>
<tr><td><b>Regolazione</b> \(\eta_r\)</td><td>mantiene il setpoint (termostati, valvole, sensori)</td><td>accensioni inutili, non prevede gli apporti</td></tr></table>
\[\eta_{imp} = \eta_g\cdot\eta_d\cdot\eta_e\cdot\eta_r\]
<p class="nota">I rendimenti si <b>moltiplicano</b>, non si sommano: sono in serie, e un elemento inefficiente penalizza tutto. Es.: 0,90 × 0,98 = 0,88.</p>
<p>L'impianto più semplice: caldaia a metano, tubazioni, pompa di circolazione, radiatori, regolati da valvole termostatiche o da un termostato ambiente. Un controllo più evoluto può usare ad esempio la CO₂ per prevedere l'arrivo delle persone e non accendere inutilmente.</p>`,
      },
      {
        id: 'energia', titolo: 'Dall\'energia utile all\'energia primaria',
        html: r`
<p>Il fabbisogno globale del sistema edificio-impianto è la somma di due voci:</p>
<ul><li>l'energia in ingresso al generatore, ricavata dal fabbisogno dell'edificio diviso per i rendimenti;</li>
<li>l'energia per gli <b>ausiliari</b> (pompe, ventilatori, controlli).</li></ul>
<p>Ciascuna va convertita in <b>energia primaria</b> con il suo fattore \(f_P\): nelle esercitazioni 2,42 per l'elettricità e 1 per il gas.</p>
\[Q_{EP} = \frac{Q_h}{\eta_e\,\eta_r\,\eta_d\,\eta_g}\cdot f_{P,comb} + E_{aux}\cdot f_{P,el}\]
<h4>Con la pompa di calore</h4>
<p>Il generatore ha "rendimento" pari al COP: l'energia elettrica assorbita è \(E_{el} = Q_{gen}/COP\), poi si moltiplica per \(f_{P,el}\). Il rendimento globale in energia primaria è</p>
\[\eta_{EP} = \frac{COP\cdot\eta_d\,\eta_r\,\eta_e}{f_{P,el}}\]
<p>Può superare 1, perché il calore preso dall'ambiente è gratuito e rinnovabile.</p>
<h4>Potenza del generatore</h4>
<p>In condizioni di progetto: \(P_{gen} = \dfrac{(H_T + H_V)(t_i - t_{e,prog})}{\eta_{imp}}\).</p>
<h4>Acqua calda sanitaria</h4>
<p>\(Q_{ACS} = \rho V c\,\Delta T\), con \(c = 4{,}186\) kJ/kgK = 1 kcal/kgK, e 1 kWh = 3600 kJ = 860 kcal. Poi si divide per il rendimento (o il COP) del generatore e si converte in energia primaria.</p>`,
      },
      {
        id: 'generazione', titolo: 'Generazione: caldaie, pompe di calore, teleriscaldamento',
        html: r`
<p>Il calore si può produrre con caldaia, pompa di calore, cogenerazione (motore che dà elettricità e calore) e collettori solari (ottimi come integrazione, ma a Milano il sole d'inverno non basta). Le caldaie fossili sono sempre più limitate dalle norme (direttiva Case Green: stop alle caldaie a gas entro il 2040); la biomassa in città peggiora l'aria. La soluzione più intelligente è la <b>pompa di calore</b>, che è anche <b>reversibile</b>: un solo impianto per caldo e freddo.</p>
<h4>Caldaie</h4>
<table class="tab"><tr><th>Tipo</th><th>\(\eta_g\)</th><th>Note</th></tr>
<tr><td>Bassa temperatura (tradizionale)</td><td>85-90%</td><td>il vapore dei fumi esce disperso</td></tr>
<tr><td><b>A condensazione</b></td><td>102-109%</td><td>recupera il calore latente del vapore dei fumi; meno emissioni</td></tr>
<tr><td>A biomassa</td><td>&gt; 85%</td><td>serve biomassa locale ed emissioni controllate</td></tr></table>
<p class="nota">Il rendimento della caldaia a condensazione supera il 100% perché è riferito al potere calorifico <b>inferiore</b>, che non conta il calore latente del vapore; recuperandolo si "supera" il 100%.</p>
<p>In Italia ci sono ancora impianti a gasolio, molto inquinanti; la rete del metano ha permesso di abbandonarli, ma il gas è importato, costoso e comunque emette CO₂.</p>
<h4>Pompe di calore</h4>
<p>Quattro componenti: <b>evaporatore</b> (il refrigerante evapora prendendo calore dalla sorgente fredda), <b>compressore</b> (alza pressione e temperatura), <b>condensatore</b> (cede calore all'impianto e torna liquido), <b>valvola di espansione</b> (riporta alla pressione iniziale).</p>
\[COP = \frac{Q_{caldo}}{L}\qquad Q_{caldo} = L + Q_{freddo}\]
<p>COP tipico 3-5. Cala quando cresce la differenza di temperatura tra sorgente e utenza: per un COP alto conviene acqua di mandata a <b>bassa temperatura</b> (pannelli radianti) e una sorgente <b>stabile</b> (terreno, falda).</p>
<ul>
<li>Sorgenti a temperatura costante: falda, sottosuolo profondo. Variabile: aria, acque superficiali, suolo superficiale.</li>
<li><b>Aria-acqua</b>: semplice, ma soffre quando l'esterno è molto freddo. <b>Aria-aria</b>: facile, ottimale dove l'inverno medio non scende sotto 8 °C. <b>Acqua-acqua</b>: a Milano basta un pozzo di 10-15 m. <b>Terra-acqua</b>: sonde nel terreno quando non c'è falda; costa di più installarla, meno gestirla.</li>
</ul>
<h4>Caldaia contro pompa di calore (domanda tipica d'esame)</h4>
<p>Per 1 kWh di calore la caldaia brucia circa 1,1 kWh di combustibile, con emissioni locali. La pompa di calore usa circa 0,25 kWh elettrici: il restante 0,75 viene gratis dall'ambiente; zero emissioni locali, manutenzione semplice. Anche contando il fattore di energia primaria dell'elettricità (2,42), la pompa di calore consuma meno energia primaria.</p>
<h4>Teleriscaldamento</h4>
<p>Una rete sotto le strade porta acqua calda prodotta da una centrale (es. un termovalorizzatore). Pro: niente centrale termica nell'edificio. Contro: un solo fornitore e solo caldo, niente raffrescamento: ha senso in Alto Adige, meno a Milano.</p>`,
      },
      {
        id: 'distribuzione', titolo: 'Accumulo, distribuzione e tipi di impianto',
        html: r`
<p>Gli <b>accumuli</b> (ACS, acqua calda e fredda per l'impianto) gestiscono i picchi e migliorano l'efficienza.</p>
<h4>Acqua o aria?</h4>
<ul><li><b>Residenziale</b>: acqua, perché i tubi sono compatti e i canali d'aria ingombranti.</li>
<li><b>Edifici pubblici</b>: aria, perché serve comunque la ventilazione meccanica e conviene far passare l'aria di rinnovo nello stesso sistema.</li></ul>
<p>Tipi di impianto in base al fluido: tutta aria, tutta acqua, misti aria-acqua, a gas refrigerante (split residenziali).</p>
<p>Schema di un impianto per uffici e scuole: <b>centrale termica</b> e <b>centrale frigorifera</b> producono acqua calda e fredda; l'<b>UTA</b> (unità di trattamento aria) prende aria esterna e/o di ricircolo, la scalda o raffredda, la umidifica o deumidifica e la manda ai locali; da bocchette e diffusori l'aria entra, dalle riprese esce, in parte ricircolata e in parte espulsa.</p>
<h4>Centralizzato o autonomo</h4>
<p>Nei vecchi impianti <b>centralizzati</b> non si poteva regolare il singolo alloggio (i piani bassi più caldi, tutti pagavano uguale). Gli impianti <b>autonomi</b> hanno portato intossicazioni, caldaie e tubi del gas in facciata, manutenzione casa per casa. Oggi il centralizzato con contabilizzazione è la soluzione più funzionale.</p>
<h4>Distribuzione</h4>
<ul>
<li><b>Colonne montanti</b> (condomini vecchi): un anello orizzontale e tante colonne verticali lungo i muri esterni, a pioggia o a sorgente. Economico, ma forti dispersioni, squilibri (primo radiatore bollente, ultimo tiepido) e regolazione quasi impossibile.</li>
<li><b>Unica colonna con collettore di piano</b> (edifici moderni): una colonna nel vano tecnico vicino alle scale, un collettore per piano da cui partono i tubi ai terminali. Si regola ogni piano, meno dispersioni, migliore bilanciamento; serve spazio tecnico.</li>
</ul>`,
      },
      {
        id: 'regolazione', titolo: 'Regolazione ed emissione',
        html: r`
<h4>Regolazione</h4>
<ul>
<li><b>Valvole termostatiche</b>: obbligatorie sui radiatori in Italia; regolano stanza per stanza e, con i contabilizzatori, fanno pagare il consumo reale. Tipicamente 21 °C in zona giorno, 18 °C in zona notte.</li>
<li><b>Termostati ambiente</b>, anche intelligenti che imparano le abitudini.</li>
<li><b>Regolazione climatica</b>: si misura la temperatura esterna e si adatta quella dell'acqua di mandata.</li>
</ul>
<h4>Terminali di emissione</h4>
<table class="tab"><tr><th>Terminale</th><th>Come scambia</th><th>Note</th><th>\(\eta_e\)</th></tr>
<tr><td>Radiatori</td><td>soprattutto convezione</td><td>servono temperature alte: si accoppiano male con le pompe di calore; scaldano in un punto</td><td>95-96%</td></tr>
<tr><td>Battiscopa radianti</td><td>convezione e irraggiamento</td><td>comfort buono, limitano l'arredo; poco usati in Italia</td><td>—</td></tr>
<tr><td><b>Pannelli radianti</b> a pavimento</td><td>soprattutto irraggiamento</td><td>bassa temperatura (superficie max circa 25 °C), comfort uniforme, invisibili; ideali con la pompa di calore; anche raffrescamento (meno efficace); il legno e i tappeti ne riducono la resa</td><td>96-98%</td></tr>
<tr><td>Ventilconvettori (fan-coil)</td><td>convezione forzata</td><td>caldo e freddo (vaschetta per la condensa), veloci, ma l'aria in movimento dà meno comfort</td><td>≈ 95%</td></tr></table>
<p>Stratigrafia del pavimento radiante: soletta, massetto impianti, pannello isolante con tubi collegati al collettore, massetto, finitura. Si perde un po' di altezza utile. Era già noto ai Romani (ipocausto).</p>`,
      },
      {
        id: 'ventilazione', titolo: 'Ventilazione, impianti idrico-sanitari e progetto',
        html: r`
<p>Aprire le finestre non basta: d'inverno si raffredda tutto, senza vento il ricambio è lento, in città entra aria inquinata, e molti non aprono mai. Troppa CO₂ peggiora il sonno (mal di testa al risveglio). La <b>ventilazione meccanica controllata</b> decide quanta aria cambiare, la filtra e non spreca calore.</p>
<ul>
<li>Ricambio indicativo: 30-45% del volume all'ora con locali occupati, circa 5%/h vuoti.</li>
<li><b>Doppio flusso</b>: estrae l'aria viziata e immette aria nuova con canali separati; uno <b>scambiatore</b> passa il calore dall'aria in uscita a quella in entrata (aria esterna a 5 °C immessa a circa 15 °C): grande risparmio.</li>
<li>Si estrae da cucina e bagni (odori, umidità), si immette in camere e soggiorno. La cappa è solo aspirazione: deve poter entrare aria.</li>
<li>I canali sono ingombranti e passano nel controsoffitto; le UTA occupano molto spazio (es. la Nave del Politecnico, impianto sul tetto aggiunto dopo). L'architetto deve prevedere fin dall'inizio vani tecnici accessibili.</li>
</ul>
<h4>Idrico-sanitario</h4>
<p>L'ACS si può fare con una piccola <b>pompa di calore con accumulo</b>, molto più efficiente del boiler elettrico. Collettori sanitari con valvola per ogni apparecchio. Gli scarichi sono la prima cosa da posare dopo la soletta: colonne delle acque nere almeno circa 100 mm, grigie circa 50 mm. Conviene <b>allineare i bagni</b> tra i piani per allineare le colonne.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Sommare i rendimenti invece di moltiplicarli.</li>
<li>Dimenticare di <b>dividere</b> per il rendimento (l'energia in ingresso è sempre maggiore di quella utile).</li>
<li>Con la pompa di calore: prima si divide per i rendimenti dei sottosistemi, poi per il COP, poi si moltiplica per \(f_{P,el}\).</li>
<li>Dimenticare l'energia degli ausiliari, che è elettrica (× 2,42).</li>
<li>Il gas ha \(f_P = 1\) nelle esercitazioni, l'elettricità 2,42: non invertirli.</li>
<li>ACS: litri al giorno × 365 × 4,186 × ΔT dà kJ; /3600 per i kWh.</li>
<li>Bilancio della pompa di calore: calore all'edificio = lavoro elettrico + calore preso dall'ambiente.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  FAB["Fabbisogno dell'edificio Q_h"]:::base --> SUB["Sottosistemi in serie<br/>emissione, regolazione, distribuzione"]
  SUB --> GEN["Generazione"]:::chiave
  GEN --> CAL["Caldaia<br/>bassa T 85-90%, condensazione 102-109%"]
  GEN --> PDC["Pompa di calore<br/>COP = Q / L"]
  GEN --> TLR["Teleriscaldamento"]
  CAL --> EP["Energia primaria<br/>Q_EP = Q_in · f_P + E_aux · 2,42"]:::chiave
  PDC --> EP
  SUB --> REN["η_imp = η_g η_d η_e η_r"]
  SUB --> DIS["Distribuzione<br/>colonne montanti o collettori di piano"]
  SUB --> EMI["Emissione<br/>radiatori, pannelli radianti, fan-coil"]
  SUB --> REG["Regolazione<br/>valvole termostatiche, climatica"]
  FAB --> POT["Potenza del generatore<br/>H·Δt / η"]
  FAB --> VMC["Ventilazione meccanica<br/>doppio flusso con recupero"]
  FAB --> ACS["Acqua calda sanitaria"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click FAB "#/arg/impianti/teoria/sistema"
  click SUB "#/arg/impianti/teoria/sistema"
  click REN "#/arg/impianti/teoria/sistema"
  click GEN "#/arg/impianti/teoria/generazione"
  click CAL "#/arg/impianti/teoria/generazione"
  click PDC "#/arg/impianti/teoria/generazione"
  click TLR "#/arg/impianti/teoria/generazione"
  click EP "#/arg/impianti/teoria/energia"
  click POT "#/arg/impianti/teoria/energia"
  click ACS "#/arg/impianti/teoria/energia"
  click DIS "#/arg/impianti/teoria/distribuzione"
  click EMI "#/arg/impianti/teoria/regolazione"
  click REG "#/arg/impianti/teoria/regolazione"
  click VMC "#/arg/impianti/teoria/ventilazione"`,

    formule: [
      { nome: 'Rendimento globale dell\'impianto', tex: r`\eta_{imp} = \eta_g\,\eta_d\,\eta_e\,\eta_r`, simboli: 'generazione, distribuzione, emissione, regolazione', unita: '—', memoria: true },
      { nome: 'Energia in ingresso', tex: r`Q_{in} = \frac{Q_h}{\eta_{imp}}`, simboli: r`\(Q_h\) fabbisogno dell'edificio`, unita: 'kWh', memoria: true },
      { nome: 'Energia primaria', tex: r`Q_{EP} = Q_{in}\,f_{P,comb} + E_{aux}\,f_{P,el}`, simboli: r`\(f_{P,el} = 2{,}42\), \(f_{P,gas} = 1\) (esercitazioni)`, unita: 'kWh', memoria: true },
      { nome: 'COP della pompa di calore', tex: r`COP = \frac{Q_{caldo}}{L}\qquad Q_{caldo} = L + Q_{freddo}`, simboli: r`\(L\) energia elettrica, \(Q_{freddo}\) calore preso dall'ambiente`, unita: '—', memoria: true },
      { nome: 'Pompa di calore in energia primaria', tex: r`Q_{EP} = \frac{Q_h}{\eta_e\eta_r\eta_d}\cdot\frac{1}{COP}\cdot f_{P,el}\qquad \eta_{EP} = \frac{COP\,\eta_d\eta_r\eta_e}{f_{P,el}}`, simboli: '', unita: 'kWh · —', memoria: true },
      { nome: 'Potenza del generatore', tex: r`P_{gen} = \frac{(H_T + H_V)(t_i - t_{e,prog})}{\eta_{imp}}`, simboli: '', unita: 'kW', memoria: true },
      { nome: 'Energia per l\'acqua calda', tex: r`Q_{ACS} = \rho\,V\,c\,\Delta T`, simboli: r`\(c = 4{,}186\) kJ/kgK = 1 kcal/kgK; 1 kWh = 3600 kJ`, unita: 'kJ', memoria: true },
    ],

    svolti: [
      {
        id: 'im-s01', titolo: 'Scaldare un serbatoio di accumulo', fonte: 'Esercitazione 8, n.1', tipo: 'Calore',
        testo: r`Serbatoio perfettamente isolato con 250 L di acqua a 40 °C. Quanto calore (in MJ) serve per portarla a 60 °C?`,
        passi: [{ t: 'Calcolo', h: r`\(Q = \rho V c\,\Delta T = 250\cdot4{,}186\cdot20 = 20\,930\) kJ. La differenza di temperatura è la stessa in °C e in K.` }],
        risultato: r`\(Q = 20{,}93\) MJ`,
        verifica: () => [['Q', 250 * 4.186 * 20 / 1000, 20.93]],
      },
      {
        id: 'im-s02', titolo: 'Rendimento globale da quattro sottosistemi', fonte: 'Esercitazione 8, n.2', tipo: 'Rendimenti',
        testo: r`Emissione 0,96; regolazione 0,99; distribuzione 0,98; generazione 0,96. Calcola il rendimento complessivo.`,
        passi: [{ t: 'Prodotto', h: r`\(\eta_{imp} = 0{,}96\cdot0{,}99\cdot0{,}98\cdot0{,}96 = 0{,}894\)` }],
        risultato: r`\(\eta_{imp} = 0{,}894\)`,
        verifica: () => [['eta', 0.96 * 0.99 * 0.98 * 0.96, 0.894]],
      },
      {
        id: 'im-s03', titolo: 'Pompa di calore: rendimento in energia primaria', fonte: 'Esercitazione 8, n.3', tipo: 'Pompa di calore',
        testo: r`Pompa di calore elettrica con COP 4; emissione 0,93, regolazione 0,98, distribuzione 0,95; \(f_{EP} = 2{,}42\). Calcola il rendimento complessivo in energia primaria.`,
        passi: [
          { t: 'Rendimento sull\'energia elettrica', h: r`\(\eta = COP\cdot\eta_d\eta_r\eta_e = 4\cdot0{,}95\cdot0{,}98\cdot0{,}93 = 3{,}463\)` },
          { t: 'In energia primaria', h: r`\(\eta_{EP} = 3{,}463/2{,}42 = 1{,}431\). Maggiore di 1: per ogni kWh primario l'edificio riceve 1,43 kWh di calore.` },
        ],
        risultato: r`\(\eta_{EP} = 1{,}431\)`,
        verifica: () => { const e = 4 * 0.95 * 0.98 * 0.93; return [['eta', e, 3.463], ['etaEP', e / FEL, 1.431]]; },
      },
      {
        id: 'im-s04', titolo: 'Energia primaria con pompa di calore ad aria', fonte: 'Esercitazione 8, n.4', tipo: 'Pompa di calore',
        testo: r`Fabbisogno 20 000 kWh/anno, pompa di calore ad aria con COP 3, distribuzione 0,95, regolazione 0,98, emissione 0,99, \(f_{EP} = 2{,}42\). Calcola l'energia primaria.`,
        passi: [
          { t: 'Uscita dal generatore', h: r`\(Q_{gen} = 20\,000/(0{,}99\cdot0{,}98\cdot0{,}95) = 21\,699{,}3\) kWh` },
          { t: 'Energia elettrica', h: r`\(E_{el} = 21\,699{,}3/3 = 7233\) kWh` },
          { t: 'Energia primaria', h: r`\(Q_{EP} = 7233\cdot2{,}42 = 17\,504\) kWh/anno` },
        ],
        risultato: r`\(Q_{EP} \approx 17\,504\) kWh/anno`,
        verifica: () => { const g = 20000 / (0.99 * 0.98 * 0.95); return [['Qgen', g, 21699.3], ['Eel', g / 3, 7233], ['QEP', g / 3 * FEL, 17504]]; },
      },
      {
        id: 'im-s05', titolo: 'Caldaia a condensazione con ausiliari', fonte: 'Esercitazione 8, n.5', tipo: 'Energia primaria',
        testo: r`Fabbisogno 10 000 kWh/anno; caldaia a condensazione con rendimento 107%; distribuzione 97%, regolazione 99%, emissione 95%. Gli ausiliari consumano 500 kWh elettrici l'anno; \(f_{EP,el} = 2{,}42\). Calcola l'energia primaria totale.`,
        passi: [
          { t: 'Energia del combustibile', h: r`\(Q_{in} = 10\,000/(0{,}97\cdot0{,}99\cdot0{,}95\cdot1{,}07) = 10\,244{,}4\) kWh; gas con \(f_P = 1\) ⇒ 10 244,4 kWh primari` },
          { t: 'Ausiliari', h: r`\(500\cdot2{,}42 = 1210\) kWh` },
          { t: 'Totale', h: r`\(Q_{EP} = 10\,244{,}4 + 1210 = 11\,454{,}4\) kWh/anno` },
        ],
        risultato: r`\(Q_{EP} \approx 11\,454\) kWh/anno`,
        verifica: () => { const q = 10000 / (0.97 * 0.99 * 0.95 * 1.07); return [['Qin', q, 10244.4], ['aux', 500 * FEL, 1210], ['QEP', q + 500 * FEL, 11454.4]]; },
      },
      {
        id: 'im-s06', titolo: 'COP da energia assorbita e fornita', fonte: 'Esercitazione 8, n.6', tipo: 'Pompa di calore',
        testo: r`Una pompa di calore assorbe 45 MJ elettrici e fornisce 100 MJ di calore. Calcola il COP.`,
        passi: [{ t: 'Definizione', h: r`\(COP = 100/45 = 2{,}22\). I restanti 55 MJ sono presi dall'ambiente.` }],
        risultato: r`\(COP = 2{,}22\)`,
        verifica: () => [['COP', 100 / 45, 2.22]],
      },
      {
        id: 'im-s07', titolo: 'Scaldare 100 m³ d\'acqua con la pompa di calore', fonte: 'Esercitazione 8, n.7', tipo: 'Pompa di calore',
        testo: r`100 m³ d'acqua (c = 4186 J/kgK) da 10 a 35 °C con una pompa di calore con COP 3. Calcola il calore da fornire e il lavoro assorbito.`,
        passi: [
          { t: 'Calore', h: r`\(m = 100\,000\) kg; \(Q = 100\,000\cdot4186\cdot25 = 10\,465\) MJ` },
          { t: 'Lavoro', h: r`\(L = Q/COP = 10\,465/3 = 3488{,}3\) MJ` },
        ],
        risultato: r`\(Q = 10\,465\) MJ · \(L = 3488{,}3\) MJ`,
        verifica: () => [['Q', 1e5 * 4186 * 25 / 1e6, 10465], ['L', 1e5 * 4186 * 25 / 1e6 / 3, 3488.33]],
      },
      {
        id: 'im-s08', titolo: 'Potenza nominale del generatore', fonte: 'Esercitazione 8, n.8', tipo: 'Potenza',
        testo: r`Il flusso massimo disperso (trasmissione + ventilazione) è 40 kW; rendimento complessivo dell'impianto 93%. Dimensiona la potenza del generatore.`,
        passi: [{ t: 'Calcolo', h: r`\(P = 40/0{,}93 = 43\) kW` }],
        risultato: r`\(P \approx 43\) kW`,
        verifica: () => [['P', 40 / 0.93, 43]],
      },
      {
        id: 'im-s09', titolo: 'Potenza del generatore da H_T e H_V', fonte: 'Esercitazione 8, n.9', tipo: 'Potenza',
        testo: r`\(H_T = 1200\) W/K, \(H_V = 450\) W/K; esterno di progetto −5 °C, interno 20 °C; rendimento 93%. Calcola la potenza in ingresso al generatore.`,
        passi: [
          { t: 'Dispersioni di progetto', h: r`\(\Phi = (1200 + 450)\cdot25 = 41\,250\) W` },
          { t: 'Generatore', h: r`\(P = 41{,}25/0{,}93 = 44{,}35\) kW` },
        ],
        risultato: r`\(P \approx 44{,}35\) kW`,
        verifica: () => [['Phi', 1650 * 25, 41250], ['P', 41.25 / 0.93, 44.35]],
      },
      {
        id: 'im-s10', titolo: 'Acqua calda per 6 persone', fonte: 'Esercitazione 8, n.10', tipo: 'ACS',
        testo: r`Utenza di 6 persone, 80 L/persona al giorno, acqua da 10 a 45 °C, c = 1 kcal/kgK. Calcola il fabbisogno annuo di energia per ACS.`,
        passi: [
          { t: 'Al giorno', h: r`\(Q = 480\cdot1\cdot35 = 16\,800\) kcal/giorno` },
          { t: 'All\'anno', h: r`\(16\,800\cdot365 = 6\,132\,000\) kcal = \(6\,132\,000\cdot4{,}186/3600 = 7130{,}2\) kWh` },
        ],
        risultato: r`\(Q_{ACS} \approx 7130\) kWh/anno`,
        verifica: () => [['kcal', 480 * 35, 16800], ['Q', acs(480, 35), 7130.15]],
      },
      {
        id: 'im-s11', titolo: 'Quale generatore per l\'ACS?', fonte: 'Esercitazione 8, n.11', tipo: 'ACS',
        testo: r`2 persone che consumano 40 L/giorno ciascuna. Scegli temperature ragionevoli e confronta in energia primaria: boiler elettrico (\(\eta = 0{,}85\)), boiler a gas (0,9), pompa di calore (COP 3,5).`,
        passi: [
          { t: 'Fabbisogno', h: r`Acqua da 15 a 45 °C: \(V = 80\cdot365 = 29\,200\) L; \(Q = 29\,200\cdot4{,}186\cdot30/3600 = 1019\) kWh/anno` },
          { t: 'Boiler elettrico', h: r`\(1019/0{,}85 = 1198{,}8\) kWh elettrici ⇒ \(\times2{,}42 = 2901\) kWh primari` },
          { t: 'Boiler a gas', h: r`\(1019/0{,}9 = 1132{,}2\) kWh ⇒ \(\times1 = 1132\) kWh primari` },
          { t: 'Pompa di calore', h: r`\(1019/3{,}5 = 291{,}1\) kWh elettrici ⇒ \(\times2{,}42 = 705\) kWh primari: <b>la soluzione migliore</b>. Il boiler elettrico è la peggiore: 4 volte la pompa di calore.` },
        ],
        risultato: r`\(Q_{ACS} = 1019\) kWh · elettrico 2901 · gas 1132 · pompa di calore 705 kWh primari`,
        verifica: () => { const Q = acs(80, 30); return [['Q', Q, 1019], ['el', Q / 0.85 * FEL, 2901], ['gas', Q / 0.9, 1132.22], ['pdc', Q / 3.5 * FEL, 704.6]]; },
      },
      {
        id: 'im-s12', titolo: 'Bilancio della pompa di calore', fonte: 'Esercitazione 8, n.12', tipo: 'Pompa di calore',
        testo: r`Una casa a 20 °C disperde 20 kW quando fuori ci sono −2 °C. La pompa di calore in queste condizioni ha COP 2,5. Calcola la potenza elettrica assorbita e quella presa dall'aria esterna.`,
        passi: [
          { t: 'Elettrica', h: r`\(P_e = 20/2{,}5 = 8\) kW` },
          { t: 'Dall\'aria', h: r`Bilancio: \(Q_{caldo} = P_e + P_{amb}\) ⇒ \(P_{amb} = 20 - 8 = 12\) kW` },
        ],
        risultato: r`\(P_e = 8\) kW · \(P_{amb} = 12\) kW`,
        verifica: () => [['Pe', 20 / 2.5, 8], ['Pamb', 20 - 20 / 2.5, 12]],
      },
    ],

    facsimili: [
      {
        id: 'im-f01', titolo: 'Caldaia a condensazione o pompa di calore?', tipo: 'Confronto',
        testo: r`Un alloggio ha un fabbisogno di 12 000 kWh/anno. Due alternative:
<ul><li><b>A</b>: caldaia a condensazione (\(\eta_g = 1{,}05\)) con radiatori: emissione 0,95, distribuzione 0,97, regolazione 0,98; ausiliari 300 kWh elettrici/anno.</li>
<li><b>B</b>: pompa di calore (COP medio 3,5) con pannelli radianti: emissione 0,98, distribuzione 0,97, regolazione 0,98; ausiliari 150 kWh/anno.</li></ul>
\(f_{P,gas} = 1\), \(f_{P,el} = 2{,}42\).
<ol type="a"><li>Calcola l'energia primaria delle due soluzioni.</li><li>Di quanto risparmia la migliore? Perché i pannelli radianti aiutano la pompa di calore?</li></ol>`,
        suggerimento: r`Per A: fabbisogno diviso tutti i rendimenti, poi aggiungi gli ausiliari × 2,42. Per B: fabbisogno diviso i rendimenti dei sottosistemi, poi diviso il COP, poi × 2,42.`,
        passi: [
          { t: 'A) Caldaia', h: r`\(\eta = 0{,}95\cdot0{,}97\cdot0{,}98 = 0{,}903\); \(Q_{in} = 12\,000/(0{,}903\cdot1{,}05) = 12\,655\) kWh<br>\(Q_{EP} = 12\,655 + 300\cdot2{,}42 = 13\,381\) kWh` },
          { t: 'B) Pompa di calore', h: r`\(\eta = 0{,}98\cdot0{,}97\cdot0{,}98 = 0{,}932\); \(Q_{gen} = 12\,881\) kWh; \(E_{el} = 12\,881/3{,}5 = 3680\) kWh<br>\(Q_{EP} = (3680 + 150)\cdot2{,}42 = 9269\) kWh` },
          { t: 'b) Confronto', h: r`B consuma il <b>31% in meno</b> di energia primaria, senza emissioni locali. I pannelli lavorano con acqua a bassa temperatura: la differenza tra sorgente e mandata è piccola e il COP resta alto.` },
        ],
        risultato: r`A ≈ 13 381 kWh · B ≈ 9269 kWh di energia primaria · risparmio ≈ 31%`,
        verifica: () => { const eA = 0.95 * 0.97 * 0.98, A = 12000 / (eA * 1.05) + 300 * FEL, eB = 0.98 * 0.97 * 0.98, B = (12000 / eB / 3.5 + 150) * FEL; return [['A', A, 13381], ['B', B, 9269], ['risp', 1 - B / A, 0.307]]; },
      },
      {
        id: 'im-f02', titolo: 'Dimensionare la pompa di calore', tipo: 'Potenza',
        testo: r`Edificio con \(H_T = 800\) W/K e \(H_V = 300\) W/K; interno 20 °C, esterno di progetto −5 °C; rendimento dei sottosistemi a valle del generatore 0,9.
<ol type="a"><li>Calcola la potenza termica che il generatore deve fornire.</li><li>Se la pompa di calore in quelle condizioni ha COP 2,8, quanta potenza elettrica assorbe e quanta ne prende dall'aria esterna?</li></ol>`,
        suggerimento: r`\(P = (H_T + H_V)\Delta t/\eta\). Poi \(P_e = P/COP\) e il resto viene dall'ambiente.`,
        passi: [
          { t: 'a) Potenza', h: r`\(\Phi = 1100\cdot25 = 27{,}5\) kW; \(P = 27{,}5/0{,}9 = 30{,}6\) kW` },
          { t: 'b) Bilancio', h: r`\(P_e = 30{,}6/2{,}8 = 10{,}9\) kW; dall'aria \(30{,}6 - 10{,}9 = 19{,}6\) kW` },
        ],
        risultato: r`\(P = 30{,}6\) kW · \(P_e = 10{,}9\) kW · dall'aria 19,6 kW`,
        verifica: () => { const P = 1100 * 25 / 0.9 / 1000; return [['P', P, 30.6], ['Pe', P / 2.8, 10.9], ['Pamb', P - P / 2.8, 19.6]]; },
      },
    ],

    interattivi: [
      {
        id: 'im-i01', titolo: 'Rendimento globale e energia in ingresso', tipo: 'Rendimenti',
        genera() { return { Q: rnd(5000, 25000, 500), g: scegli([0.88, 0.9, 0.92, 1.02, 1.05, 1.07]), d: rnd(0.9, 0.99, 0.01), e: rnd(0.9, 0.98, 0.01), r: rnd(0.93, 0.99, 0.01) }; },
        testo: v => r`Fabbisogno ${v.Q} kWh/anno. Rendimenti: generazione ${fmt(v.g)}, distribuzione ${fmt(v.d)}, emissione ${fmt(v.e)}, regolazione ${fmt(v.r)}. Calcola il rendimento globale e l'energia del combustibile.`,
        risposte: v => { const eta = v.g * v.d * v.e * v.r; return [
          { nome: 'Rendimento globale', unita: '', calc: () => eta },
          { nome: 'Energia in ingresso', unita: 'kWh', calc: () => v.Q / eta },
        ]; },
        soluzione: v => { const eta = v.g * v.d * v.e * v.r; return r`\(\eta = ${fmt(v.g)}\cdot${fmt(v.d)}\cdot${fmt(v.e)}\cdot${fmt(v.r)} = ${fmt(eta, 4)}\)<br>\(Q_{in} = ${v.Q}/${fmt(eta, 4)} = ${fmt(v.Q / eta, 0)}\) kWh`; },
      },
      {
        id: 'im-i02', titolo: 'Pompa di calore in energia primaria', tipo: 'Pompa di calore',
        genera() { return { Q: rnd(5000, 25000, 500), cop: scegli([2.5, 3, 3.5, 4, 4.5]), d: rnd(0.92, 0.98, 0.01), e: rnd(0.93, 0.99, 0.01), r: rnd(0.95, 0.99, 0.01) }; },
        testo: v => r`Fabbisogno ${v.Q} kWh/anno; pompa di calore con COP ${fmt(v.cop)}; distribuzione ${fmt(v.d)}, emissione ${fmt(v.e)}, regolazione ${fmt(v.r)}; \(f_{P,el} = 2{,}42\). Calcola energia elettrica, energia primaria e rendimento globale in energia primaria.`,
        risposte: v => { const g = v.Q / (v.d * v.e * v.r), el = g / v.cop; return [
          { nome: 'Energia elettrica', unita: 'kWh', calc: () => el },
          { nome: 'Energia primaria', unita: 'kWh', calc: () => el * FEL },
          { nome: 'Rendimento in EP', unita: '', calc: () => v.Q / (el * FEL) },
        ]; },
        soluzione: v => { const g = v.Q / (v.d * v.e * v.r), el = g / v.cop; return r`\(Q_{gen} = ${v.Q}/(${fmt(v.d)}\cdot${fmt(v.e)}\cdot${fmt(v.r)}) = ${fmt(g, 0)}\) kWh<br>\(E_{el} = ${fmt(g, 0)}/${fmt(v.cop)} = ${fmt(el, 0)}\) kWh<br>\(Q_{EP} = ${fmt(el, 0)}\cdot2{,}42 = ${fmt(el * FEL, 0)}\) kWh<br>\(\eta_{EP} = ${v.Q}/${fmt(el * FEL, 0)} = ${fmt(v.Q / (el * FEL), 3)}\)`; },
      },
      {
        id: 'im-i03', titolo: 'Caldaia con ausiliari', tipo: 'Energia primaria',
        genera() { return { Q: rnd(5000, 20000, 500), g: scegli([0.9, 1.02, 1.05, 1.07, 1.09]), s: rnd(0.85, 0.95, 0.01), aux: rnd(100, 600, 50) }; },
        testo: v => r`Fabbisogno ${v.Q} kWh/anno; caldaia a gas con \(\eta_g = ${fmt(v.g)}\); prodotto degli altri rendimenti ${fmt(v.s)}; ausiliari ${v.aux} kWh elettrici/anno. \(f_{P,gas} = 1\), \(f_{P,el} = 2{,}42\). Calcola l'energia primaria totale.`,
        risposte: v => [
          { nome: 'Energia del gas', unita: 'kWh', calc: () => v.Q / (v.g * v.s) },
          { nome: 'Energia primaria totale', unita: 'kWh', calc: () => v.Q / (v.g * v.s) + v.aux * FEL },
        ],
        soluzione: v => r`\(Q_{gas} = ${v.Q}/(${fmt(v.g)}\cdot${fmt(v.s)}) = ${fmt(v.Q / (v.g * v.s), 0)}\) kWh<br>Ausiliari: \(${v.aux}\cdot2{,}42 = ${fmt(v.aux * FEL, 0)}\) kWh<br>\(Q_{EP} = ${fmt(v.Q / (v.g * v.s) + v.aux * FEL, 0)}\) kWh`,
      },
      {
        id: 'im-i04', titolo: 'Potenza del generatore', tipo: 'Potenza',
        genera() { return { HT: rnd(300, 1500, 50), HV: rnd(100, 600, 25), te: scegli([-8, -5, -3, 0]), eta: scegli([0.85, 0.88, 0.9, 0.93]) }; },
        testo: v => r`\(H_T = ${v.HT}\) W/K, \(H_V = ${v.HV}\) W/K; interno 20 °C, esterno di progetto ${v.te} °C; rendimento dell'impianto ${fmt(v.eta)}. Calcola le dispersioni di progetto e la potenza del generatore (kW).`,
        risposte: v => { const F = (v.HT + v.HV) * (20 - v.te) / 1000; return [
          { nome: 'Dispersioni', unita: 'kW', calc: () => F },
          { nome: 'Potenza del generatore', unita: 'kW', calc: () => F / v.eta },
        ]; },
        soluzione: v => { const F = (v.HT + v.HV) * (20 - v.te) / 1000; return r`\(\Phi = (${v.HT} + ${v.HV})\cdot${20 - v.te} = ${fmt(F * 1000, 0)}\) W<br>\(P = ${fmt(F, 3)}/${fmt(v.eta)} = ${fmt(F / v.eta, 2)}\) kW`; },
      },
      {
        id: 'im-i05', titolo: 'ACS: boiler elettrico contro pompa di calore', tipo: 'ACS',
        genera() { return { p: rnd(1, 5, 1), l: scegli([40, 50, 60, 80]), dt: scegli([30, 35, 40]), el: scegli([0.85, 0.9, 0.95]), cop: scegli([2.5, 3, 3.5]) }; },
        testo: v => r`${v.p} persone, ${v.l} L/persona al giorno, \(\Delta T = ${v.dt}\) °C. Confronta l'energia primaria di un boiler elettrico (\(\eta = ${fmt(v.el)}\)) e di una pompa di calore (COP ${fmt(v.cop)}), con \(f_{P,el} = 2{,}42\).`,
        risposte: v => { const Q = acs(v.p * v.l, v.dt); return [
          { nome: 'Fabbisogno ACS', unita: 'kWh/anno', calc: () => Q },
          { nome: 'EP boiler elettrico', unita: 'kWh', calc: () => Q / v.el * FEL },
          { nome: 'EP pompa di calore', unita: 'kWh', calc: () => Q / v.cop * FEL },
        ]; },
        soluzione: v => { const Q = acs(v.p * v.l, v.dt); return r`\(Q = ${v.p * v.l}\cdot365\cdot4{,}186\cdot${v.dt}/3600 = ${fmt(Q, 1)}\) kWh<br>Boiler: \(${fmt(Q, 1)}/${fmt(v.el)}\cdot2{,}42 = ${fmt(Q / v.el * FEL, 0)}\) kWh<br>Pompa di calore: \(${fmt(Q, 1)}/${fmt(v.cop)}\cdot2{,}42 = ${fmt(Q / v.cop * FEL, 0)}\) kWh: circa ${fmt(v.cop / v.el, 1)} volte meno.`; },
      },
      {
        id: 'im-i06', titolo: 'Bilancio energetico della pompa di calore', tipo: 'Pompa di calore',
        genera() { return { P: rnd(5, 40, 1), cop: scegli([2, 2.5, 3, 3.5, 4, 5]) }; },
        testo: v => r`Una pompa di calore deve fornire ${v.P} kW di calore con COP ${fmt(v.cop)}. Calcola la potenza elettrica e quella prelevata dalla sorgente fredda.`,
        risposte: v => [
          { nome: 'Potenza elettrica', unita: 'kW', calc: () => v.P / v.cop },
          { nome: 'Potenza dalla sorgente', unita: 'kW', calc: () => v.P - v.P / v.cop },
        ],
        soluzione: v => r`\(P_e = ${v.P}/${fmt(v.cop)} = ${fmt(v.P / v.cop, 2)}\) kW<br>\(P_{sorgente} = ${v.P} - ${fmt(v.P / v.cop, 2)} = ${fmt(v.P - v.P / v.cop, 2)}\) kW`,
      },
    ],

    quiz: [
      { id: 'im-q01', d: 'Il rendimento globale di un impianto termico si ottiene:', o: ['moltiplicando i rendimenti dei sottosistemi', 'sommando i rendimenti', 'facendo la media dei rendimenti', 'prendendo il rendimento minore'], c: 0, s: 'I sottosistemi sono in serie.' },
      { id: 'im-q02', d: 'I quattro sottosistemi di un impianto di riscaldamento sono:', o: ['generazione, distribuzione, emissione, regolazione', 'caldaia, radiatori, tubi, camino', 'produzione, accumulo, ventilazione, scarico', 'riscaldamento, raffrescamento, ventilazione, ACS'], c: 0, s: 'Ognuno ha il suo rendimento.' },
      { id: 'im-q03', d: 'Una caldaia a condensazione ha un rendimento di generazione tipico di:', o: ['102-109%', '85-90%', '60-70%', '300%'], c: 0, s: 'Recupera il calore latente del vapore dei fumi.' },
      { id: 'im-q04', d: 'Il COP di una pompa di calore è:', o: ['calore fornito / lavoro elettrico assorbito', 'lavoro / calore', 'calore preso dall\'ambiente / calore fornito', 'sempre minore di 1'], c: 0, s: 'Tipicamente 3-5.' },
      { id: 'im-q05', d: 'Il COP di una pompa di calore aumenta se:', o: ['la differenza di temperatura tra sorgente e mandata diminuisce', 'l\'acqua di mandata è più calda', 'la sorgente è aria molto fredda', 'si usano radiatori ad alta temperatura'], c: 0, s: 'Per questo si abbina ai pannelli radianti e a sorgenti stabili.' },
      { id: 'im-q06', d: 'Quali sono i quattro componenti di una pompa di calore?', o: ['evaporatore, compressore, condensatore, valvola di espansione', 'caldaia, pompa, radiatore, termostato', 'collettore, serbatoio, inverter, circolatore', 'turbina, alternatore, condensatore, pompa'], c: 0, s: 'È un ciclo frigorifero usato per scaldare.' },
      { id: 'im-q07', d: 'I radiatori si accoppiano male con le pompe di calore perché:', o: ['richiedono acqua ad alta temperatura', 'scambiano per irraggiamento', 'sono troppo efficienti', 'funzionano solo ad aria'], c: 0, s: 'Alta temperatura di mandata = COP basso.' },
      { id: 'im-q08', d: 'La temperatura superficiale di un pavimento radiante non deve superare circa:', o: ['25 °C', '40 °C', '60 °C', '18 °C'], c: 0, s: 'Altrimenti dà disagio ai piedi.' },
      { id: 'im-q09', d: 'Nel residenziale il calore si distribuisce di solito con acqua perché:', o: ['i tubi sono molto meno ingombranti dei canali d\'aria', 'l\'aria non trasporta calore', 'è obbligatorio per legge', 'l\'acqua non ha perdite'], c: 0, s: 'Negli edifici pubblici si usa l\'aria perché serve comunque la ventilazione.' },
      { id: 'im-q10', d: 'La distribuzione a colonne montanti ha come difetto principale:', o: ['squilibri e regolazione quasi impossibile', 'costo di realizzazione elevato', 'bisogno di un vano tecnico', 'non funziona con le caldaie'], c: 0, s: 'Il primo radiatore è bollente, l\'ultimo tiepido.' },
      { id: 'im-q11', d: 'In Italia sui radiatori è obbligatorio installare:', o: ['valvole termostatiche', 'ventilconvettori', 'caldaie a condensazione', 'pompe di calore'], c: 0, s: 'Regolano stanza per stanza e permettono di contabilizzare.' },
      { id: 'im-q12', d: 'Un sistema di ventilazione a doppio flusso risparmia energia grazie a:', o: ['uno scambiatore che recupera il calore dell\'aria espulsa', 'una caldaia dedicata', 'l\'apertura automatica delle finestre', 'l\'umidificazione'], c: 0, s: 'L\'aria esterna a 5 °C entra a circa 15 °C.' },
      { id: 'im-q13', d: 'Il principale limite del teleriscaldamento è:', o: ['fornisce solo caldo e lega a un unico fornitore', 'richiede una caldaia in ogni alloggio', 'non può usare calore di scarto', 'è vietato in città'], c: 0, s: 'A Milano serve anche il raffrescamento.' },
      { id: 'im-q14', d: 'Nelle esercitazioni il fattore di energia primaria dell\'elettricità vale:', o: ['2,42', '1', '0,42', '3,6'], c: 0, s: 'Il gas vale 1.' },
      { id: 'im-q15', d: 'Per produrre 1 kWh di calore una pompa di calore assorbe circa:', o: ['0,25 kWh elettrici', '1,1 kWh', '2,42 kWh', '4 kWh'], c: 0, s: 'Il resto (circa 0,75) viene dall\'ambiente.' },
      { id: 'im-q16', d: 'Le colonne di scarico delle acque nere hanno diametro minimo di circa:', o: ['100 mm', '50 mm', '20 mm', '300 mm'], c: 0, s: 'Le grigie circa 50 mm: conviene allineare i bagni tra i piani.' },
      { id: 'im-q17', d: 'L\'UTA serve a:', o: ['trattare l\'aria (scaldare, raffreddare, umidificare, filtrare) e mandarla ai locali', 'produrre acqua calda sanitaria', 'scaricare le acque nere', 'regolare i radiatori'], c: 0, s: 'Unità di trattamento aria, tipica del terziario.' },
    ],

    aperte: [
      {
        id: 'im-a01', d: 'Confronta caldaia e pompa di calore (domanda tipica d\'esame).',
        punti: ['Caldaia: combustione, 1 kWh di calore con circa 1,1 kWh di combustibile, emissioni locali', 'Condensazione: recupero del latente, 102-109%', 'Pompa di calore: ciclo frigorifero, COP 3-5, 0,25 kWh elettrici per 1 kWh di calore', 'Confronto in energia primaria con f_P = 2,42', 'COP dipende dal salto di temperatura: bassa temperatura, sorgenti stabili', 'Reversibile, normativa, Case Green'],
        modello: r`<p>La <b>caldaia</b> produce calore bruciando un combustibile (oggi quasi sempre metano). Per 1 kWh di calore servono circa 1,1 kWh di combustibile e ci sono emissioni locali; le caldaie a condensazione recuperano il calore latente dei fumi e arrivano a rendimenti del 102-109% sul potere calorifico inferiore. La <b>pompa di calore</b> è un ciclo frigorifero inverso (evaporatore, compressore, condensatore, valvola): sposta calore da una sorgente fredda (aria, terreno, acqua) all'edificio spendendo lavoro elettrico. Con un COP di 3-5, per 1 kWh di calore bastano circa 0,25 kWh elettrici; il resto è energia rinnovabile gratuita, senza emissioni locali. Anche convertendo l'elettricità in energia primaria (\(f_P = 2{,}42\)) il rendimento globale supera 1, quindi consuma meno di una caldaia. Il COP cala quando cresce il salto tra sorgente e mandata: conviene usarla con pannelli radianti a bassa temperatura e sorgenti stabili come terreno o falda. È reversibile, quindi fa anche il freddo con un solo impianto, e va nella direzione delle norme che limitano le caldaie fossili (stop al gas entro il 2040).</p>`,
      },
      {
        id: 'im-a02', d: 'Descrivi i sottosistemi di un impianto di riscaldamento e come si calcola l\'energia primaria.',
        punti: ['Generazione, distribuzione, emissione, regolazione', 'Perdite tipiche di ciascuno', 'η_imp = prodotto', 'Q_in = Q_h / η', 'Ausiliari elettrici', 'Conversione con f_P'],
        modello: r`<p>Un impianto è composto da quattro sottosistemi in serie. La <b>generazione</b> produce il calore (caldaia, pompa di calore) e perde energia con i fumi e dall'involucro del generatore. La <b>distribuzione</b> porta il calore ai locali e perde calore dalle tubazioni verso muri e solai. L'<b>emissione</b> cede il calore all'ambiente (radiatori, pannelli radianti, ventilconvettori) e perde ad esempio verso il muro sottile sotto la finestra. La <b>regolazione</b> mantiene il setpoint; se è poco evoluta spreca con accensioni inutili. Il rendimento globale è il prodotto \(\eta_{imp} = \eta_g\eta_d\eta_e\eta_r\). L'energia richiesta alla fonte è \(Q_{in} = Q_h/\eta_{imp}\). L'energia primaria si ottiene moltiplicando ogni vettore per il suo fattore (\(f_P\) = 1 per il gas e 2,42 per l'elettricità nelle esercitazioni) e aggiungendo l'energia elettrica degli ausiliari (pompe, ventilatori, controlli). Con una pompa di calore il "rendimento" di generazione è il COP: l'energia elettrica è \(Q_{gen}/COP\).</p>`,
      },
      {
        id: 'im-a03', d: 'Quali terminali di emissione conosci? Pregi, difetti e abbinamento con il generatore.',
        punti: ['Radiatori: convezione, alta temperatura, 95-96%', 'Battiscopa radianti', 'Pannelli radianti: irraggiamento, bassa temperatura, max 25 °C, 96-98%, anche freddo', 'Fan-coil: caldo e freddo, rapidi, aria in movimento, 95%', 'Abbinamento con pompa di calore'],
        modello: r`<p>I <b>radiatori</b> scambiano soprattutto per convezione, sono ingombranti e scaldano in un punto; per dare potenza lavorano ad alta temperatura, quindi si abbinano male alle pompe di calore (rendimento di emissione 95-96%). I <b>battiscopa radianti</b> scaldano aria e parete lungo il perimetro, con buon comfort ma vincoli sull'arredo. I <b>pannelli radianti</b> a pavimento scambiano soprattutto per irraggiamento, distribuiscono il calore in modo uniforme, sono invisibili e lavorano a bassa temperatura (superficie al massimo circa 25 °C): sono ideali con la pompa di calore e possono anche raffrescare. Il rendimento è 96-98%, ma richiedono una stratigrafia dedicata e la resa cala con legno e tappeti. I <b>ventilconvettori</b> soffiano aria su uno scambiatore ad acqua: fanno caldo e freddo (con la vaschetta per la condensa) e sono rapidi, ma l'aria in movimento riduce il comfort (circa 95%).</p>`,
      },
      {
        id: 'im-a04', d: 'Perché serve la ventilazione meccanica controllata e come funziona un sistema a doppio flusso?',
        punti: ['Limiti delle finestre: freddo, vento, inquinamento, comportamento', 'Qualità dell\'aria, CO₂ e sonno', 'Ricambi 30-45%/h occupato', 'Doppio flusso con scambiatore: 5 → 15 °C', 'Estrazione da bagni e cucina, immissione in camere e soggiorno', 'Canali ingombranti: progetto architettonico'],
        modello: r`<p>Affidare il ricambio d'aria alle finestre non funziona: d'inverno si raffredda l'ambiente, senza vento il ricambio è scarso, in città entra aria inquinata e molti non aprono mai. Una cattiva qualità dell'aria, con troppa CO₂, peggiora il sonno e la salute. La <b>ventilazione meccanica controllata</b> ricambia l'aria in modo continuo e corretto (indicativamente 30-45% del volume all'ora con i locali occupati) e la filtra. Nel <b>doppio flusso</b> due ventilatori estraggono l'aria viziata da cucina e bagni e immettono aria nuova in camere e soggiorno; uno <b>scambiatore</b> trasferisce il calore dall'aria in uscita a quella in entrata, così l'aria esterna a 5 °C entra a circa 15 °C, con grande risparmio. I canali sono voluminosi e passano nei controsoffitti: l'architetto deve prevedere fin dall'inizio gli spazi tecnici.</p>`,
      },
    ],

    flashcard: [
      { id: 'im-c01', f: 'Rendimento globale', r: r`\(\eta_{imp} = \eta_g\eta_d\eta_e\eta_r\) (si moltiplicano)` },
      { id: 'im-c02', f: 'Energia in ingresso', r: r`\(Q_{in} = Q_h/\eta_{imp}\)` },
      { id: 'im-c03', f: 'Fattori di energia primaria (esercitazioni)', r: 'Elettricità 2,42 · gas 1' },
      { id: 'im-c04', f: 'COP', r: r`\(Q_{caldo}/L\), tipico 3-5; \(Q_{caldo} = L + Q_{freddo}\)` },
      { id: 'im-c05', f: 'Rendimenti caldaie', r: 'Tradizionale 85-90% · condensazione 102-109% · biomassa > 85%' },
      { id: 'im-c06', f: 'Rendimenti di emissione', r: 'Radiatori 95-96% · pannelli radianti 96-98% · fan-coil ≈ 95%' },
      { id: 'im-c07', f: 'Pompa di calore: come alzare il COP', r: 'Mandata a bassa temperatura e sorgente stabile (terreno, falda)' },
      { id: 'im-c08', f: 'Componenti della pompa di calore', r: 'Evaporatore, compressore, condensatore, valvola di espansione' },
      { id: 'im-c09', f: 'Potenza del generatore', r: r`\((H_T + H_V)(t_i - t_{e,prog})/\eta\)` },
      { id: 'im-c10', f: 'Doppio flusso', r: 'Estrazione + immissione con scambiatore: aria esterna 5 °C → 15 °C' },
      { id: 'im-c11', f: 'Valvole termostatiche', r: 'Obbligatorie; 21 °C giorno, 18 °C notte' },
      { id: 'im-c12', f: 'Scarichi', r: 'Nere ≥ 100 mm, grigie 50 mm; allineare i bagni' },
    ],
  };
})();
