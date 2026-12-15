// ARGOMENTO: Benessere termoigrometrico
// Fonte: dispensa Maroni-Lobosco, lezione del 10/11/2025 (pp. 105-117). Non c'è un'esercitazione:
// gli esercizi qui sotto sono costruiti da noi sulle poche formule della lezione.
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;
  const dubois = (m, h) => 0.202 * Math.pow(m, 0.425) * Math.pow(h, 0.725);

  FT.contenuti.benessere = {
    teoria: [
      {
        id: 'definizioni', titolo: 'Che cos\'è il comfort termico',
        html: r`
<p>Tre definizioni da ricordare:</p>
<ul>
<li><b>ASHRAE 1992</b>: il comfort termico è <i>quella condizione mentale che esprime soddisfazione per l'ambiente termico</i>.</li>
<li><b>ASHRAE 1997</b>: si ha comfort quando la temperatura corporea resta in un intervallo ristretto, l'umidità della pelle è bassa e lo sforzo fisiologico di regolazione è minimo.</li>
<li><b>UNI EN ISO 7730</b>: l'insoddisfazione può venire da un disagio caldo o freddo del corpo nel suo insieme, o dal raffreddamento (o riscaldamento) indesiderato di una sola parte del corpo.</li>
</ul>
<p>La prima e la terza parlano di <b>condizione mentale</b>: il comfort è in parte oggettivo e in parte soggettivo.</p>
<h4>Da che cosa dipende</h4>
<ul>
<li>Parametri fisici: temperatura dell'aria, temperatura media radiante, umidità relativa, velocità dell'aria, pressione.</li>
<li>Parametri legati alla persona: attività (metabolismo) e abbigliamento.</li>
<li>Fattori organici (età, sesso, corporatura), psicologici e culturali.</li>
</ul>
<p class="nota"><b>Le 6 grandezze del comfort</b>: 4 ambientali (dipendono dall'edificio): temperatura dell'aria, temperatura media radiante, velocità dell'aria, umidità relativa; 2 individuali: attività (metabolismo) e vestiario.</p>
<p>Il compito dell'architetto è progettare edifici confortevoli; negli ultimi 50-60 anni questa attenzione si è persa a favore dell'estetica, delegando tutto agli impianti.</p>`,
      },
      {
        id: 'bilancio', titolo: 'Il bilancio termico del corpo umano',
        html: r`
<p>Il corpo è un sistema termodinamico che deve smaltire il calore prodotto mantenendo la temperatura interna intorno a <b>37 °C</b> (tolleranza circa ±2 °C). Funziona come un edificio: il cibo è il combustibile, una parte del calore si accumula e una parte si disperde.</p>
<h4>Metabolismo</h4>
<p>\(M = M_b + M_a\): metabolismo basale (funzioni vitali, anche nel sonno) più quello dell'attività. L'energia diventa in piccola parte lavoro meccanico e per il resto calore: \(M = L + Q\), con rendimento \(\eta = L/M\) basso (sotto il 25%).</p>
<p>Si misura in W/m² di superficie corporea o in <b>met</b>: \(1\ \text{met} = 58{,}2\) W/m² (= 50 kcal/hm²), la potenza di una persona <b>seduta a riposo</b>.</p>
<h4>Equazione di bilancio</h4>
\[M = L + E_{dif} + E_{rsw} + E_{res} + C_{res} \pm C \pm R \pm C_k \pm S\]
<table class="tab"><tr><th>Termine</th><th>Significato</th><th>Tipo</th></tr>
<tr><td>\(E_{dif}\)</td><td>traspirazione (diffusione dalla pelle)</td><td>latente</td></tr>
<tr><td>\(E_{rsw}\)</td><td>sudorazione</td><td>latente</td></tr>
<tr><td>\(E_{res}\), \(C_{res}\)</td><td>respirazione</td><td>latente e sensibile</td></tr>
<tr><td>\(C\), \(R\)</td><td>convezione e irraggiamento dalla superficie vestita</td><td>sensibile</td></tr>
<tr><td>\(C_k\)</td><td>conduzione per contatto (pavimento, sedia)</td><td>sensibile</td></tr>
<tr><td>\(S\)</td><td>accumulo (variazione di energia interna)</td><td>—</td></tr></table>
<p>Tutti i termini sono in W/m². Gran parte dello scambio avviene, come per l'edificio, per <b>convezione e irraggiamento</b>. Se \(S \gt 0\) il corpo si scalda, se \(S \lt 0\) si raffredda.</p>
<h4>Superficie corporea (DuBois)</h4>
\[A_{DU} = 0{,}202\,m^{0{,}425}\,h^{0{,}725}\]
<p>con \(m\) in kg e \(h\) in m. Un uomo medio (1,73 m, 70 kg) ha circa 1,8 m².</p>
<p class="nota">Il prof ha detto: <b>le equazioni di scambio (convezione, irraggiamento, evaporazione) ve le cito ma non le dovete sapere</b>, servono per capire. Conta sapere quali termini ci sono, se sono sensibili o latenti, e da che cosa dipendono.</p>`,
      },
      {
        id: 'scambi', titolo: 'Scambi sensibili, latenti e vestiario',
        html: r`
<h4>Calore sensibile (convezione + irraggiamento)</h4>
<p>Passa dalla pelle all'ambiente attraverso i vestiti, che fanno da strato isolante:</p>
\[C + R = \frac{t_{sk} - t_o}{R_{cl} + 1/(f_{cl}\,h)}\]
<p>\(t_{sk}\) temperatura della pelle, \(t_o\) temperatura operante, \(R_{cl}\) resistenza del vestiario, \(f_{cl}\) fattore di area del vestiario, \(h = h_c + h_r\) coefficiente combinato. È la stessa logica di una parete: resistenza degli strati più resistenza liminare.</p>
<h4>Vestiario</h4>
<p>La resistenza termica degli abiti si misura in <b>clo</b>: \(1\ \text{clo} = 0{,}155\) m²K/W, quindi \(R_{cl} = 0{,}155\,I_{cl}\). Il fattore \(f_{cl} = A_{cl}/A_{DU}\) è il rapporto tra l'area del corpo vestito e di quello nudo.</p>
<h4>Calore latente</h4>
<p>Traspirazione e sudorazione: \(E_{sk} = E_{dif} + E_{rsw}\). Dipendono dalla differenza tra la pressione di vapore sulla pelle e quella dell'aria, dalla bagnatura della pelle \(w\) (di solito sotto 0,5), dalla resistenza evaporativa del vestiario. In un ambiente umido si smaltisce meno calore, in uno secco di più (vedi psicrometria: sauna e bagno turco).</p>
<h4>Respirazione</h4>
<p>Si perde calore sensibile (l'aria espirata è più calda) e latente (è più umida). Correndo si respira di più perché c'è più calore da smaltire.</p>`,
      },
      {
        id: 'temperature', titolo: 'Temperatura media radiante e operante',
        html: r`
<h4>Temperatura media radiante \(t_{mr}\)</h4>
<p>È la temperatura di un ipotetico involucro <b>nero</b> che scambierebbe con la persona lo stesso calore radiante delle superfici reali (pareti, vetri, pavimento, mobili, altre persone). Riassume in un solo numero l'effetto di tutte le superfici:</p>
\[t_{mr} = \sum_i F_{p,i}\,t_i\]
<p>\(F_{p,i}\) è il <b>fattore di vista</b> tra la persona e la superficie i: la frazione dell'emisfero visto occupata da quella superficie (la somma dei fattori vale 1). Seduti vicino a una parete calda si sente più caldo anche con la stessa aria; vicino a un vetro freddo, più freddo.</p>
<h4>Temperatura operante \(t_o\)</h4>
<p>È la temperatura uniforme di un ambiente immaginario (con \(t_{mr} = t_a\)) in cui la persona scambierebbe lo stesso calore sensibile, per convezione e irraggiamento, che scambia nell'ambiente reale. Con aria quasi ferma è la media:</p>
\[t_o \approx \frac{t_a + t_{mr}}{2}\]
<p>È la temperatura che "sentiamo davvero". Esempi: aria a 22 °C e pareti a 22 °C ⇒ 22 °C. In auto con aria a 20 °C e superfici a 10 °C ⇒ circa 15 °C. In un edificio poco isolato con pareti fredde bisogna scaldare di più l'aria per compensare: si spende di più.</p>
<p class="nota">Con un buon isolamento le superfici interne sono calde, \(t_{mr}\) si avvicina a \(t_a\) e si sta bene anche con l'aria a 20 °C.</p>`,
      },
      {
        id: 'fanger', titolo: 'Modello di Fanger: PMV e PPD',
        html: r`
<p><b>Fanger</b> (dagli anni '60) ha unito la teoria del bilancio termico a esperimenti in camera climatica con questionari agli studenti. Il suo modello è la base delle norme (UNI EN ISO 7730, EN 15251). Le variabili fisiologiche si riducono a due: sudorazione \(E_{rsw}\) e temperatura media della pelle \(t_{sk}\). Il benessere richiede bilancio nullo, \(f(M, L, I_{cl}, t_a, t_{mr}, UR, v, \dots) = 0\).</p>
<p>Fanger si accorse che non è possibile accontentare tutti e definì due indici:</p>
<ul>
<li><b>PMV</b> (Predicted Mean Vote, voto medio previsto): sensazione media di un gruppo sulla scala ASHRAE a 7 punti, da <b>−3 (freddo) a +3 (caldo)</b>, 0 = neutro. Si calcola con una formula empirica valida in un campo preciso: M 0,8-4 met, \(I_{cl}\) 0-2 clo, \(t_a\) 10-30 °C, \(t_{mr}\) 10-40 °C, v 0-1 m/s, \(p_a\) 0-2700 Pa.</li>
<li><b>PPD</b> (Predicted Percentage of Dissatisfied): percentuale prevista di insoddisfatti, tra 0 e 100%. Anche con PMV = 0 non è zero: qualcuno è sempre scontento.</li>
</ul>
<table class="tab"><tr><th>−3</th><th>−2</th><th>−1</th><th>0</th><th>+1</th><th>+2</th><th>+3</th></tr>
<tr><td>freddo</td><td>fresco</td><td>leggermente fresco</td><td>neutro</td><td>leggermente caldo</td><td>caldo</td><td>molto caldo</td></tr></table>
<p>Nella <b>comfort zone</b> si accetta un 20% di lamentele: almeno l'80% deve stare bene.</p>
<h4>Norma EN 15251</h4>
<p>Classifica gli ambienti climatizzati in <b>quattro categorie</b> di qualità con limiti di PMV e PPD, e dà le temperature operative di progetto consigliate per ciascuna. Con aria sotto 0,2 m/s e UR tra 30 e 70% c'è corrispondenza diretta tra PMV e temperatura operativa, che è più facile da capire e da usare.</p>
<p class="nota">I valori delle categorie sono nella slide 21, non nella dispensa. Quelli usati di solito dalla norma: I PPD &lt; 6% (PMV ±0,2) · II &lt; 10% (±0,5) · III &lt; 15% (±0,7) · IV oltre. Controllali sulle slide.</p>`,
      },
      {
        id: 'locale', titolo: 'Discomfort locale',
        html: r`
<p>Anche con PMV = 0 una parte del corpo può stare male. Quattro cause:</p>
<ul>
<li><b>Asimmetria radiante</b>: una superficie molto più fredda (o calda) delle altre. Bastano circa 10 °C di asimmetria verso una parete fredda per il 10% di insoddisfatti. Esempio: stanza a 21 °C con un vetro poco isolato a 11 °C.</li>
<li><b>Correnti d'aria</b>: a 20 °C basta uno sbuffo di 0,1 m/s per avere circa il 20% di insoddisfatti.</li>
<li><b>Gradiente verticale</b>: testa calda e piedi freddi dà fastidio (15 °C ai piedi e 20 °C alla testa: circa 10% di insoddisfatti); il contrario si tollera meglio.</li>
<li><b>Pavimento</b> troppo freddo o troppo caldo, anche con le scarpe. Il riscaldamento a pavimento non muove l'aria e non crea "piedi freddi, testa calda": si sta bene con aria più fresca.</li>
</ul>
<h4>Velocità dell'aria</h4>
<p>In <b>inverno</b> anche poca aria in movimento fa sentire freddo: se qualcuno ha freddo bisogna guardare temperatura dell'aria, media radiante e velocità. In <b>estate</b> il movimento dell'aria aiuta: con ventilatori si sta bene anche con temperature operative più alte di quelle della norma, e si può alzare il setpoint del condizionatore risparmiando energia.</p>`,
      },
      {
        id: 'adattivo', titolo: 'Comfort adattivo',
        html: r`
<p>Studi in <b>edifici reali</b> (ASHRAE, progetto SCATs) mostrano che le persone sono più tolleranti di quanto preveda Fanger, perché si <b>adattano</b>. La temperatura considerata confortevole dipende dal clima esterno: se fuori fa caldo si sta bene anche a 27-28 °C, se fa freddo bastano 19-20 °C. Il modello adattivo permette comfort con meno energia ed è adottato dalle norme europee per gli edifici <b>non climatizzati</b> (raffrescati naturalmente).</p>
<h4>Temperatura neutra (di comfort)</h4>
<p>Per chi vive in ambienti non climatizzati è funzione della temperatura media mensile esterna:</p>
\[t_n = 0{,}53\,t_e + 11{,}9\qquad\text{oppure}\qquad t_c = 0{,}33\,t_{rm} + 18{,}8\]
<p>(la seconda è la forma della EN 15251, con la media mobile della temperatura esterna). Con 30 °C di media esterna e un po' d'aria in movimento (0,3 m/s) il limite superiore accettabile sale da circa 25 a circa 28 °C. Un impianto dovrebbe <b>seguire</b> l'andamento esterno, non tenere un valore fisso: tenere 23 °C dentro con 40 °C fuori (come spesso negli USA) crea disagio e spreco.</p>
<h4>Catena del giudizio</h4>
<p>Ambiente → sensazione (fisiologia) → percezione (contesto, cultura) → giudizio.</p>
<h4>Tre meccanismi di adattamento</h4>
<ul>
<li><b>Comportamentale</b> (aggiustamento): cambiare abiti, attività, postura, bevande; aprire finestre, ombreggiare, usare ventilatori; abitudini culturali come la siesta.</li>
<li><b>Fisiologico</b> (acclimatazione): adattamento genetico e modifiche della termoregolazione dopo giorni o settimane in un clima.</li>
<li><b>Psicologico</b> (assuefazione): aspettative ed esperienze passate cambiano la percezione.</li>
</ul>
<p>Influiscono anche età, genere, salute, possibilità di cambiare abito e di agire sui comandi, tempo di esposizione.</p>`,
      },
      {
        id: 'localizzato', titolo: 'Comfort localizzato: Collemaggio',
        html: r`
<p>Negli ambienti molto alti (chiese, hall di aeroporti) scaldare l'aria è uno spreco: l'aria calda sale e si stratifica in alto, lontano dalle persone. Meglio un <b>comfort localizzato</b>: scaldare solo dove stanno le persone, preferibilmente per <b>irraggiamento</b>, che scalda persone e oggetti e non l'aria (come il sedile e il volante riscaldati in auto).</p>
<h4>Basilica di Collemaggio (L'Aquila)</h4>
<p>Restaurata dopo il terremoto. Obiettivi del riscaldamento:</p>
<ul><li>comfort accettabile per i fedeli;</li>
<li>non danneggiare strutture e opere d'arte: le oscillazioni di temperatura e umidità causate da un impianto ad aria le rovinano (caso di Rocca Pietore);</li>
<li>consumare ed emettere poco;</li>
<li>costi di gestione sostenibili, altrimenti l'impianto non viene acceso.</li></ul>
<p>Alternative valutate: impianto centralizzato ad aria (spreco per stratificazione), radiante, lampade a infrarossi (utili per zone ma costose da far funzionare, usano elettricità).</p>
<p><b>Soluzione</b>: <b>panca radiante idronica</b> alimentata da pompa di calore geotermica, con tre superfici: in alto scalda la persona seduta, in mezzo i piedi di chi sta dietro, in basso i piedi di chi è seduto. L'aria si scalda poco (meno di 2,7 °C di differenza attorno alle panche); la parte alta del corpo è neutra, quella bassa "fresca ma confortevole".</p>
<p>Risultato del confronto: a parità di comfort, circa <b>6,7 kWh/anno</b> per il sistema radiante contro <b>410 kWh/anno</b> per quello ad aria.</p>`,
      },
    ],

    mappa: r`flowchart TD
  C["Comfort termico<br/>condizione mentale"]:::base --> G6["6 grandezze"]
  G6 --> AMB["4 ambientali<br/>t aria, t media radiante, v, UR"]
  G6 --> IND["2 individuali<br/>metabolismo, vestiario"]
  IND --> MET["met: 58,2 W/m²"]
  IND --> CLO["clo: 0,155 m²K/W"]
  C --> BIL["Bilancio del corpo<br/>M = L + E + C + R + ... + S"]:::chiave
  AMB --> TMR["Temperatura media radiante<br/>Σ F·t"]
  TMR --> TOP["Temperatura operante<br/>(t_a + t_mr)/2"]
  BIL --> FAN["Fanger: PMV e PPD"]:::chiave
  FAN --> NOR["EN 15251: categorie"]
  C --> LOC["Discomfort locale<br/>asimmetria, correnti, gradiente, pavimento"]
  C --> ADA["Comfort adattivo<br/>t_n = 0,53 t_e + 11,9"]:::chiave
  LOC --> COL["Comfort localizzato<br/>panca radiante"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click C "#/arg/benessere/teoria/definizioni"
  click G6 "#/arg/benessere/teoria/definizioni"
  click BIL "#/arg/benessere/teoria/bilancio"
  click MET "#/arg/benessere/teoria/bilancio"
  click CLO "#/arg/benessere/teoria/scambi"
  click TMR "#/arg/benessere/teoria/temperature"
  click TOP "#/arg/benessere/teoria/temperature"
  click FAN "#/arg/benessere/teoria/fanger"
  click NOR "#/arg/benessere/teoria/fanger"
  click LOC "#/arg/benessere/teoria/locale"
  click ADA "#/arg/benessere/teoria/adattivo"
  click COL "#/arg/benessere/teoria/localizzato"`,

    formule: [
      { nome: 'Metabolismo', tex: r`M = M_b + M_a\qquad 1\ \text{met} = 58{,}2\ \text{W/m}^2`, simboli: '1 met = persona seduta a riposo', unita: 'W/m²', memoria: true },
      { nome: 'Rendimento meccanico', tex: r`\eta = \frac{L}{M} \lt 25\%`, simboli: '', unita: '—', memoria: false },
      { nome: 'Bilancio del corpo umano', tex: r`M = L + E_{dif} + E_{rsw} + E_{res} + C_{res} \pm C \pm R \pm C_k \pm S`, simboli: 'termini in W/m²; S accumulo', unita: 'W/m²', memoria: true },
      { nome: 'Superficie di DuBois', tex: r`A_{DU} = 0{,}202\,m^{0{,}425}\,h^{0{,}725}`, simboli: 'm in kg, h in m', unita: 'm²', memoria: false },
      { nome: 'Vestiario', tex: r`R_{cl} = 0{,}155\,I_{cl}\qquad f_{cl} = A_{cl}/A_{DU}`, simboli: r`\(I_{cl}\) in clo`, unita: 'm²K/W', memoria: true },
      { nome: 'Temperatura media radiante', tex: r`t_{mr} = \sum_i F_{p,i}\,t_i`, simboli: r`\(F_{p,i}\) fattori di vista, somma = 1`, unita: '°C', memoria: true },
      { nome: 'Temperatura operante', tex: r`t_o \approx \frac{t_a + t_{mr}}{2}`, simboli: 'con aria quasi ferma', unita: '°C', memoria: true },
      { nome: 'Scambio sensibile', tex: r`C + R = \frac{t_{sk} - t_o}{R_{cl} + 1/(f_{cl}\,h)}`, simboli: 'solo per capire, non da sapere', unita: 'W/m²', memoria: false },
      { nome: 'Temperatura neutra adattiva', tex: r`t_n = 0{,}53\,t_e + 11{,}9\qquad t_c = 0{,}33\,t_{rm} + 18{,}8`, simboli: r`\(t_e\) media mensile esterna; \(t_{rm}\) media mobile (EN 15251)`, unita: '°C', memoria: true },
    ],

    svolti: [],

    facsimili: [
      {
        id: 'be-f01', titolo: 'La stanza con la finestra fredda', tipo: 'Temperature',
        testo: r`In una camera l'aria è a 21 °C. Una finestra poco isolata ha la superficie interna a 11 °C e occupa il 20% dell'emisfero visto dalla persona seduta; tutte le altre superfici sono a 21 °C.
<ol type="a"><li>Calcola la temperatura media radiante e quella operante.</li><li>A che temperatura dovrebbe stare l'aria per avere 21 °C di temperatura operante?</li><li>Che tipo di discomfort locale può esserci? Come lo eviti?</li></ol>`,
        suggerimento: r`\(t_{mr} = \sum F\,t\) con fattori di vista 0,2 e 0,8. Poi \(t_o = (t_a + t_{mr})/2\).`,
        passi: [
          { t: 'a) Temperature', h: r`\(t_{mr} = 0{,}2\cdot11 + 0{,}8\cdot21 = 19\) °C; \(t_o = (21 + 19)/2 = 20\) °C` },
          { t: 'b) Compensare', h: r`\(21 = (t_a + 19)/2\) ⇒ \(t_a = 23\) °C: due gradi in più sull'aria, quindi più dispersioni e più consumi.` },
          { t: 'c) Discomfort', h: r`10 °C di <b>asimmetria radiante</b> verso il vetro: circa il 10% di insoddisfatti anche se il PMV è neutro. Rimedi: vetro più isolante (superficie interna più calda), terminale sotto la finestra, tenda.` },
        ],
        risultato: r`\(t_{mr} = 19\) °C · \(t_o = 20\) °C · servirebbe aria a 23 °C · asimmetria radiante`,
        verifica: () => [['tmr', 0.2 * 11 + 0.8 * 21, 19], ['top', (21 + 19) / 2, 20], ['ta', 2 * 21 - 19, 23]],
      },
      {
        id: 'be-f02', titolo: 'Potenza metabolica di una persona', tipo: 'Metabolismo',
        testo: r`Una persona di 70 kg alta 1,73 m lavora in ufficio (1,2 met).
<ol type="a"><li>Calcola la superficie corporea con DuBois.</li><li>Calcola la potenza metabolica in W.</li><li>Se il rendimento meccanico è nullo, quanto calore cede all'ambiente in regime stazionario?</li></ol>`,
        suggerimento: r`1 met = 58,2 W/m². Seduti si fa lavoro meccanico trascurabile.`,
        passi: [
          { t: 'a) Superficie', h: r`\(A_{DU} = 0{,}202\cdot70^{0{,}425}\cdot1{,}73^{0{,}725} = 1{,}83\) m²` },
          { t: 'b) Potenza', h: r`\(M = 1{,}2\cdot58{,}2\cdot1{,}83 = 128\) W` },
          { t: 'c) Calore ceduto', h: r`Con \(L = 0\) e \(S = 0\) tutto il metabolismo diventa calore: circa 128 W, in parte sensibile (convezione, irraggiamento) e in parte latente (traspirazione, respirazione). Per questo le persone sono "apporti interni" nel bilancio dell'edificio.` },
        ],
        risultato: r`\(A_{DU} = 1{,}83\) m² · \(M \approx 128\) W ceduti all'ambiente`,
        verifica: () => [['ADU', dubois(70, 1.73), 1.83], ['M', 1.2 * 58.2 * dubois(70, 1.73), 127.7]],
      },
    ],

    interattivi: [
      {
        id: 'be-i01', titolo: 'Potenza metabolica', tipo: 'Metabolismo',
        genera() { return { m: rnd(50, 95, 5), h: rnd(1.55, 1.95, 0.05), met: scegli([0.8, 1, 1.2, 1.6, 2, 3]) }; },
        testo: v => r`Persona di ${v.m} kg alta ${fmt(v.h)} m, attività ${fmt(v.met)} met. Calcola la superficie corporea (DuBois) e la potenza metabolica.`,
        risposte: v => { const A = dubois(v.m, v.h); return [
          { nome: 'Superficie A_DU', unita: 'm²', calc: () => A },
          { nome: 'Potenza metabolica', unita: 'W', calc: () => v.met * 58.2 * A },
        ]; },
        soluzione: v => { const A = dubois(v.m, v.h); return r`\(A_{DU} = 0{,}202\cdot${v.m}^{0{,}425}\cdot${fmt(v.h)}^{0{,}725} = ${fmt(A, 3)}\) m²<br>\(M = ${fmt(v.met)}\cdot58{,}2\cdot${fmt(A, 3)} = ${fmt(v.met * 58.2 * A, 1)}\) W`; },
      },
      {
        id: 'be-i02', titolo: 'Media radiante e operante', tipo: 'Temperature',
        genera() { const F1 = rnd(0.1, 0.4, 0.05); return { ta: rnd(18, 24, 1), t1: rnd(8, 16, 1), F1, t2: rnd(18, 24, 1) }; },
        testo: v => r`Aria a ${v.ta} °C. Una superficie a ${v.t1} °C ha fattore di vista ${fmt(v.F1)}; le altre superfici sono a ${v.t2} °C. Calcola la temperatura media radiante e quella operante.`,
        risposte: v => { const tmr = v.F1 * v.t1 + (1 - v.F1) * v.t2; return [
          { nome: 'Temperatura media radiante', unita: '°C', calc: () => tmr, tolAbs: 0.2 },
          { nome: 'Temperatura operante', unita: '°C', calc: () => (v.ta + tmr) / 2, tolAbs: 0.2 },
        ]; },
        soluzione: v => { const tmr = v.F1 * v.t1 + (1 - v.F1) * v.t2; return r`\(t_{mr} = ${fmt(v.F1)}\cdot${v.t1} + ${fmt(1 - v.F1)}\cdot${v.t2} = ${fmt(tmr, 2)}\) °C<br>\(t_o = (${v.ta} + ${fmt(tmr, 2)})/2 = ${fmt((v.ta + tmr) / 2, 2)}\) °C`; },
      },
      {
        id: 'be-i03', titolo: 'Temperatura neutra adattiva', tipo: 'Comfort adattivo',
        genera() { return { te: rnd(5, 32, 1) }; },
        testo: v => r`La temperatura media mensile esterna è ${v.te} °C. Calcola la temperatura neutra con le due relazioni del modello adattivo (\(0{,}53\,t_e + 11{,}9\) e \(0{,}33\,t_e + 18{,}8\)).`,
        risposte: v => [
          { nome: 'Temperatura neutra (0,53)', unita: '°C', calc: () => 0.53 * v.te + 11.9, tolAbs: 0.2 },
          { nome: 'Temperatura di comfort (0,33)', unita: '°C', calc: () => 0.33 * v.te + 18.8, tolAbs: 0.2 },
        ],
        soluzione: v => r`\(t_n = 0{,}53\cdot${v.te} + 11{,}9 = ${fmt(0.53 * v.te + 11.9, 2)}\) °C<br>\(t_c = 0{,}33\cdot${v.te} + 18{,}8 = ${fmt(0.33 * v.te + 18.8, 2)}\) °C<br>Più fa caldo fuori, più alta è la temperatura interna che si accetta.`,
      },
      {
        id: 'be-i04', titolo: 'Resistenza del vestiario', tipo: 'Vestiario',
        genera() { return { clo: scegli([0.3, 0.5, 0.7, 1, 1.5, 2]) }; },
        testo: v => r`Un abbigliamento ha ${fmt(v.clo)} clo. Quanto vale la sua resistenza termica in m²K/W? E quanti centimetri di un isolante con \(\lambda = 0{,}04\) W/mK darebbero la stessa resistenza?`,
        risposte: v => [
          { nome: 'R_cl', unita: 'm²K/W', calc: () => 0.155 * v.clo },
          { nome: 'Spessore equivalente', unita: 'cm', calc: () => 0.155 * v.clo * 0.04 * 100 },
        ],
        soluzione: v => r`\(R_{cl} = 0{,}155\cdot${fmt(v.clo)} = ${fmt(0.155 * v.clo, 4)}\) m²K/W<br>\(s = R\,\lambda = ${fmt(0.155 * v.clo, 4)}\cdot0{,}04 = ${fmt(0.155 * v.clo * 0.04 * 100, 2)}\) cm`,
      },
    ],

    quiz: [
      { id: 'be-q01', d: 'Secondo l\'ASHRAE il comfort termico è:', o: ['una condizione mentale di soddisfazione per l\'ambiente termico', 'una temperatura dell\'aria di 20 °C', 'l\'assenza di sudorazione', 'un PMV uguale a zero'], c: 0, s: 'Per questo è in parte soggettivo.' },
      { id: 'be-q02', d: 'Le grandezze che influenzano il comfort sono:', o: ['4 ambientali e 2 individuali', '2 ambientali e 4 individuali', '3 e 3', 'solo temperatura e umidità'], c: 0, s: 'Ambientali: t aria, t media radiante, v, UR. Individuali: metabolismo, vestiario.' },
      { id: 'be-q03', d: '1 met corrisponde a:', o: ['58,2 W/m², persona seduta a riposo', '100 W per persona', '0,155 m²K/W', '1 kcal/h'], c: 0, s: '= 50 kcal/(h·m²).' },
      { id: 'be-q04', d: '1 clo vale:', o: ['0,155 m²K/W', '58,2 W/m²', '1 m²K/W', '0,5 m²K/W'], c: 0, s: 'È l\'unità della resistenza termica degli abiti.' },
      { id: 'be-q05', d: 'Quali scambi del corpo umano sono latenti?', o: ['traspirazione, sudorazione e parte della respirazione', 'convezione e irraggiamento', 'conduzione con la sedia', 'nessuno'], c: 0, s: 'Comportano evaporazione d\'acqua.' },
      { id: 'be-q06', d: 'La temperatura operante è, con aria quasi ferma:', o: ['la media tra temperatura dell\'aria e media radiante', 'la temperatura dell\'aria', 'la temperatura della pelle', 'la temperatura di rugiada'], c: 0, s: 'Riassume convezione e irraggiamento.' },
      { id: 'be-q07', d: 'Il PMV si esprime su una scala:', o: ['da −3 a +3', 'da 0 a 100%', 'da 0 a 10', 'da −1 a +1'], c: 0, s: '0 = neutro. Il PPD invece è in percentuale.' },
      { id: 'be-q08', d: 'Con PMV = 0 la percentuale di insoddisfatti è:', o: ['bassa ma non nulla', 'zero', '50%', '100%'], c: 0, s: 'È un indice statistico: qualcuno è sempre scontento.' },
      { id: 'be-q09', d: 'Il modello adattivo deriva da:', o: ['studi in edifici reali', 'esperimenti in camera climatica', 'la sola teoria del bilancio', 'le norme sugli impianti'], c: 0, s: 'Fanger invece usa la camera climatica.' },
      { id: 'be-q10', d: 'Secondo il modello adattivo, se fuori fa più caldo la temperatura interna di comfort:', o: ['sale', 'scende', 'resta 20 °C', 'non dipende dall\'esterno'], c: 0, s: 't_n = 0,53 t_e + 11,9.' },
      { id: 'be-q11', d: 'In inverno un leggero movimento d\'aria:', o: ['fa sentire freddo', 'migliora sempre il comfort', 'non ha effetto', 'aumenta la temperatura operante'], c: 0, s: 'In estate invece aiuta.' },
      { id: 'be-q12', d: 'Il gradiente verticale meno tollerato è:', o: ['testa calda e piedi freddi', 'testa fredda e piedi caldi', 'pavimento a 22 °C', 'nessun gradiente'], c: 0, s: 'L\'opposto si tollera meglio.' },
      { id: 'be-q13', d: 'In una chiesa molto alta conviene:', o: ['scaldare per irraggiamento solo dove stanno le persone', 'scaldare tutta l\'aria con un impianto ad aria', 'non riscaldare mai', 'usare solo ventilatori'], c: 0, s: 'L\'aria calda sale e si stratifica in alto.' },
      { id: 'be-q14', d: 'L\'acclimatazione è un adattamento:', o: ['fisiologico', 'comportamentale', 'psicologico', 'impiantistico'], c: 0, s: 'Comportamentale = aggiustamento, psicologico = assuefazione.' },
      { id: 'be-q15', d: 'La temperatura media radiante si calcola pesando le temperature delle superfici con:', o: ['i fattori di vista', 'le aree delle superfici', 'le emissività', 'le trasmittanze'], c: 0, s: 'Il fattore di vista è la frazione di emisfero occupata dalla superficie.' },
      { id: 'be-q16', d: 'Il rendimento meccanico del corpo umano è:', o: ['basso, sotto il 25%', 'circa 50%', 'circa 90%', 'superiore a 1'], c: 0, s: 'Quasi tutta l\'energia metabolica diventa calore.' },
    ],

    aperte: [
      {
        id: 'be-a01', d: 'Che cos\'è il benessere termoigrometrico e da quali grandezze dipende?',
        punti: ['Definizioni ASHRAE e ISO 7730: condizione mentale, oggettivo e soggettivo', '4 grandezze ambientali e 2 individuali', 'Altri fattori: organici, psicologici, culturali', 'Bilancio del corpo a 37 °C', 'Ruolo dell\'architetto'],
        modello: r`<p>Secondo l'ASHRAE il comfort termico è la condizione mentale che esprime soddisfazione per l'ambiente termico; la UNI EN ISO 7730 aggiunge che l'insoddisfazione può riguardare il corpo intero o una sola parte. È quindi in parte oggettivo e in parte soggettivo. Dipende da sei grandezze: quattro <b>ambientali</b>, su cui agisce il progetto dell'edificio (temperatura dell'aria, temperatura media radiante, velocità dell'aria, umidità relativa), e due <b>individuali</b> (attività, cioè metabolismo, e vestiario). Contano anche età, sesso, corporatura, fattori psicologici e culturali. Fisicamente il benessere si ha quando il corpo smaltisce il calore prodotto dal metabolismo mantenendo circa 37 °C con il minimo sforzo di termoregolazione. Compito dell'architetto è garantirlo con l'edificio prima che con gli impianti.</p>`,
      },
      {
        id: 'be-a02', d: 'Scrivi e commenta l\'equazione di bilancio termico del corpo umano.',
        punti: ['M = L + E_dif + E_rsw + E_res + C_res ± C ± R ± C_k ± S', 'Termini latenti e sensibili', 'met = 58,2 W/m², DuBois', 'Rendimento meccanico basso', 'Vestiario come resistenza (clo)'],
        modello: r`<p>\(M = L + E_{dif} + E_{rsw} + E_{res} + C_{res} \pm C \pm R \pm C_k \pm S\), con tutti i termini in W/m² di superficie corporea (DuBois: circa 1,8 m² per un uomo medio). \(M\) è la potenza metabolica (1 met = 58,2 W/m², persona seduta); \(L\) il lavoro meccanico, piccolo perché il rendimento è sotto il 25%. Gli scambi <b>latenti</b> sono traspirazione \(E_{dif}\), sudorazione \(E_{rsw}\) e la parte latente della respirazione \(E_{res}\); quelli <b>sensibili</b> sono la respirazione \(C_{res}\), convezione \(C\), irraggiamento \(R\) e conduzione per contatto \(C_k\). \(S\) è l'accumulo: se è positivo il corpo si scalda. Convezione e irraggiamento passano attraverso i vestiti, che funzionano come uno strato isolante (resistenza in clo, 1 clo = 0,155 m²K/W). In un ambiente umido gli scambi evaporativi calano e si sente più caldo.</p>`,
      },
      {
        id: 'be-a03', d: 'Definisci temperatura media radiante e temperatura operante, con un esempio.',
        punti: ['t_mr: involucro nero equivalente', 'Fattori di vista', 't_o: ambiente uniforme equivalente, media di t_a e t_mr', 'Esempio auto o finestra fredda', 'Conseguenza: superfici fredde costringono a scaldare di più l\'aria'],
        modello: r`<p>La <b>temperatura media radiante</b> è la temperatura di un involucro nero ideale che scambierebbe per irraggiamento con la persona lo stesso calore delle superfici reali; si calcola pesando le temperature delle superfici con i fattori di vista, \(t_{mr} = \sum F_i t_i\). La <b>temperatura operante</b> è la temperatura di un ambiente uniforme immaginario in cui la persona scambierebbe per convezione e irraggiamento lo stesso calore sensibile che nell'ambiente reale; con aria quasi ferma è la media \((t_a + t_{mr})/2\). È la temperatura percepita. Esempio: in auto con aria a 20 °C e superfici a 10 °C la temperatura operante è circa 15 °C. In un edificio con pareti o vetri freddi bisogna quindi scaldare di più l'aria per stare bene, consumando di più: isolare alza \(t_{mr}\) e migliora il comfort.</p>`,
      },
      {
        id: 'be-a04', d: 'Confronta il modello di Fanger e il modello adattivo.',
        punti: ['Fanger: bilancio + camera climatica, anni \'60, ISO 7730', 'PMV −3/+3 e PPD', 'Adattivo: edifici reali, persone più tolleranti', 't_n = 0,53 t_e + 11,9: dipende dal clima esterno', 'Tre meccanismi: comportamentale, fisiologico, psicologico', 'Adattivo per edifici non climatizzati, risparmio energetico'],
        modello: r`<p>Il <b>modello di Fanger</b> nasce negli anni '60 dalla teoria del bilancio termico e da esperimenti in camera climatica con questionari. Prevede la sensazione media con il <b>PMV</b> (scala da −3 a +3, 0 neutro) e la percentuale di insoddisfatti con il <b>PPD</b>, che non è mai nulla. È la base della ISO 7730 e della EN 15251 per gli edifici climatizzati. Il <b>modello adattivo</b> nasce da indagini in edifici reali: le persone sono più tolleranti di quanto preveda Fanger perché si adattano con meccanismi comportamentali (abiti, finestre, ventilatori), fisiologici (acclimatazione) e psicologici (aspettative). La temperatura di comfort dipende dal clima esterno, ad esempio \(t_n = 0{,}53\,t_e + 11{,}9\): d'estate si accettano 27-28 °C. Si applica agli edifici non climatizzati e permette comfort con meno energia; mantenere 23 °C con 40 °C fuori, invece, crea disagio e spreco.</p>`,
      },
      {
        id: 'be-a05', d: 'Che cosa si intende per discomfort locale? Fai degli esempi.',
        punti: ['Insoddisfazione anche con PMV = 0', 'Asimmetria radiante (10 °C → 10%)', 'Correnti d\'aria (0,1 m/s a 20 °C → 20%)', 'Gradiente verticale (testa calda, piedi freddi)', 'Temperatura del pavimento', 'Rimedi'],
        modello: r`<p>È il disagio di una parte del corpo, che può esserci anche quando il corpo nel suo insieme è in equilibrio (PMV = 0). Le cause sono quattro. <b>Asimmetria radiante</b>: una superficie molto più fredda delle altre, ad esempio un vetro a 11 °C in una stanza a 21 °C; circa 10 °C di asimmetria danno il 10% di insoddisfatti. <b>Correnti d'aria</b>: a 20 °C bastano 0,1 m/s per il 20% di insoddisfatti. <b>Gradiente verticale</b>: testa calda e piedi freddi (15 °C ai piedi, 20 alla testa: 10%). <b>Pavimento</b> troppo freddo o caldo. Rimedi: serramenti più isolanti, terminali sotto le finestre, impianti che non muovono l'aria, riscaldamento a pavimento, che elimina anche il gradiente.</p>`,
      },
    ],

    flashcard: [
      { id: 'be-c01', f: 'Definizione ASHRAE di comfort', r: 'Condizione mentale che esprime soddisfazione per l\'ambiente termico' },
      { id: 'be-c02', f: 'Le 6 grandezze del comfort', r: 'Ambientali: t aria, t media radiante, velocità aria, UR · Individuali: metabolismo, vestiario' },
      { id: 'be-c03', f: '1 met', r: '58,2 W/m² = persona seduta a riposo' },
      { id: 'be-c04', f: '1 clo', r: '0,155 m²K/W' },
      { id: 'be-c05', f: 'Temperatura operante', r: r`\(t_o \approx (t_a + t_{mr})/2\)` },
      { id: 'be-c06', f: 'Temperatura media radiante', r: r`\(t_{mr} = \sum F_i t_i\), fattori di vista` },
      { id: 'be-c07', f: 'PMV e PPD', r: 'PMV: voto medio da −3 a +3 · PPD: % di insoddisfatti' },
      { id: 'be-c08', f: 'Temperatura neutra adattiva', r: r`\(t_n = 0{,}53\,t_e + 11{,}9\)` },
      { id: 'be-c09', f: 'Tre meccanismi di adattamento', r: 'Comportamentale (aggiustamento), fisiologico (acclimatazione), psicologico (assuefazione)' },
      { id: 'be-c10', f: 'Quattro discomfort locali', r: 'Asimmetria radiante, correnti d\'aria, gradiente verticale, pavimento' },
      { id: 'be-c11', f: 'Superficie corporea uomo medio', r: '≈ 1,8 m² (1,73 m, 70 kg), formula di DuBois' },
      { id: 'be-c12', f: 'Collemaggio', r: 'Panca radiante idronica + pompa di calore geotermica: 6,7 contro 410 kWh/anno' },
    ],
  };
})();
