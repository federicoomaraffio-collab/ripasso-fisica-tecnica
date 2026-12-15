// ARGOMENTO: Fonti energetiche rinnovabili (con geometria e radiazione solare)
// Fonti: dispensa Maroni-Lobosco, lezioni del 13/10/2025 (pp. 60-66, radiazione solare)
// e del 17/11/2025 (pp. 118-134, FER); Esercitazione 7 (De Francesco).
(function () {
  const r = String.raw;
  const { fmt, rnd, scegli } = FT.util;
  const rad = g => g * Math.PI / 180, deg = x => x * 180 / Math.PI;
  // Irradianza su superficie inclinata (modello del corso)
  const Itot = (Ib, Id, Rb, rho, beta) => Ib * Rb + Id * (1 + Math.cos(rad(beta))) / 2 + rho * (Ib + Id) * (1 - Math.cos(rad(beta))) / 2;
  // Energia per ACS in kWh/anno da litri al giorno
  const Qacs = (litriGiorno, dt) => litriGiorno * 365 * 4.186 * dt / 3600;
  // Es.7 n.9, ricalcolato con i moduli da 450 W del testo
  const N9 = (() => {
    const Pmin = 0.05 * 58, n = Math.ceil(Pmin / 0.45), P = n * 0.45, A = P / 0.21;
    const It = Itot(300, 80, 0.75, 0.1, 30), H = It * 12 * 92 / 1000, E = P * 0.88 * 0.96 * H;
    return { Pmin, n, P, A, It, H, E, euro: 0.52 * E };
  })();

  FT.contenuti.fer = {
    teoria: [
      {
        id: 'sole', titolo: 'Geometria solare',
        html: r`
<p>La Terra ruota su sé stessa in 24 h e gira intorno al Sole in un anno, con l'asse inclinato di circa <b>23,5°</b> rispetto all'orbita (piano dell'eclittica). L'inclinazione è la causa delle stagioni. Momenti chiave: solstizio d'inverno (giorno più corto), solstizio d'estate (più lungo), equinozi (giorno = notte).</p>
<h4>Angoli caratteristici</h4>
<ul>
<li><b>Declinazione</b> \(\delta\): angolo tra la retta Sole-Terra e il piano dell'equatore (positivo verso Nord). Varia con il giorno dell'anno: +23,5° al solstizio d'estate, −23,5° a quello d'inverno, 0 agli equinozi.</li>
<li><b>Angolo orario</b> \(\omega\): di quanto la Terra ha ruotato rispetto al mezzogiorno solare; <b>15° all'ora</b>.</li>
<li><b>Altezza solare</b> \(\beta\): angolo tra la retta Sole-Terra e l'orizzonte. Determina la <b>lunghezza</b> delle ombre e serve a dimensionare aggetti e frangisole.</li>
<li><b>Angolo zenitale</b> \(z = 90° - \beta\).</li>
<li><b>Azimut</b> \(\gamma\): angolo tra la proiezione del raggio sull'orizzonte e il <b>Sud</b> (positivo verso Est, quindi negativo nel pomeriggio). Determina la <b>direzione</b> delle ombre.</li>
</ul>
<h4>Formule</h4>
\[\omega_s = \arccos(-\tan\varphi\,\tan\delta)\qquad D = \frac{2\,\omega_s}{15}\qquad O_s = 12 - \frac{D}{2}\]
<p>\(\omega_s\) angolo orario al sorgere, \(D\) durata del giorno in ore, \(O_s\) ora (solare) del sorgere, \(\varphi\) latitudine. A mezzogiorno dei solstizi:</p>
\[\beta_{max} = (90° - \varphi) + 23{,}5°\qquad \beta_{min} = (90° - \varphi) - 23{,}5°\]
<p>A Milano (\(\varphi \approx 45{,}5°\)): 68° d'estate e 21° d'inverno. L'altezza del sole a mezzogiorno del solstizio d'inverno (circa 20°) si usa anche per distanziare le file di pannelli ed evitare che si facciano ombra.</p>
<h4>Diagramma solare polare</h4>
<p>Rappresenta in pianta il percorso del Sole nei vari mesi: dall'incrocio tra la curva del giorno e la linea dell'ora si leggono altezza (cerchi concentrici) e azimut (raggi). Ci si disegnano anche gli ostacoli (edifici, montagne) per vedere quando fanno ombra. Nell'emisfero Nord si protegge soprattutto la facciata Sud; all'equatore sia Nord che Sud.</p>`,
      },
      {
        id: 'radiazione', titolo: 'Radiazione solare: irradianza e irradiazione',
        html: r`
<p>Il Sole emette radiazione dall'ultravioletto all'infrarosso, passando per il visibile. Fuori dall'atmosfera arrivano circa <b>1370 W/m²</b> (costante solare); al suolo al massimo circa 1100 W/m², come riferimento <b>1000 W/m²</b>.</p>
<p>Attraversando l'atmosfera la radiazione viene riflessa (nubi), assorbita (ozono, vapore, CO₂) e diffusa. La <b>massa d'aria</b> AM1 è lo spessore d'atmosfera con il Sole allo zenit; alle nostre latitudini si usano AM1,5 o AM2. Al suolo la radiazione si divide in tre parti:</p>
<ul><li><b>diretta</b>: arriva dal Sole senza deviazioni (prevale nelle giornate limpide);</li>
<li><b>diffusa</b>: ridistribuita dall'atmosfera in tutte le direzioni (prevale con cielo coperto);</li>
<li><b>riflessa</b>: rimandata dal terreno e dalle superfici vicine; dipende dall'<b>albedo</b> \(\rho\).</li></ul>
<table class="tab"><tr><th>Grandezza</th><th>Cosa misura</th><th>Unità</th></tr>
<tr><td><b>Irradianza</b> \(I\)</td><td>potenza istantanea per unità di superficie</td><td>W/m²</td></tr>
<tr><td><b>Irradiazione</b> \(H\)</td><td>energia raccolta in un periodo</td><td>Wh/m², kWh/m², MJ/m²</td></tr></table>
<h4>Irradianza su una superficie inclinata</h4>
\[I_t = I_b\,R_b + I_d\,\frac{1 + \cos\beta}{2} + \rho\,(I_b + I_d)\,\frac{1 - \cos\beta}{2}\]
<p>\(I_b\) e \(I_d\) diretta e diffusa <b>sull'orizzontale</b>, \(R_b\) rapporto tra diretta sul piano inclinato e sull'orizzontale, \(\beta\) inclinazione della superficie (0° orizzontale, 90° verticale). I tre termini sono diretta, diffusa (la parte di cielo vista) e riflessa (la parte di terreno vista). Una parete verticale vede metà cielo e metà terreno: riceve più riflessa di un tetto.</p>
<p><b>Irradiazione</b> = somma delle irradianze per il tempo: \(H = \sum I_t\,\Delta t\). Se l'irradianza è costante, \(H = I_t \cdot t\).</p>
<p class="nota">A Milano il massimo annuo si ha con superfici rivolte a <b>Sud e inclinate di circa 30°</b> (circa 1440 kWh/m² all'anno). Un tetto a Sud-Est inclinato di 10° perde circa il 15%.</p>`,
      },
      {
        id: 'quadro', titolo: 'Rinnovabili: definizioni, grid parity, LCOE',
        html: r`
<p>Secondo il <b>D.Lgs. 387/2003</b> sono fonti rinnovabili le fonti non fossili: eolica, solare, geotermica, del moto ondoso, maremotrice, idraulica, biomasse, gas di discarica, gas residuati dalla depurazione e biogas. La <b>biomassa</b> è la parte biodegradabile di prodotti, rifiuti e residui dell'agricoltura (vegetali e animali), della silvicoltura e delle industrie connesse, più la parte biodegradabile dei rifiuti industriali e urbani.</p>
<p>Le fossili inquinano, creano conflitti e si esauriscono. Le rinnovabili dipendono dal Sole; Sole e vento però <b>non sono programmabili</b>, le bioenergie sì.</p>
<ul>
<li><b>Grid parity</b> (Hoffmann, 1998): il kWh fotovoltaico costa quanto quello convenzionale, lato produttore (GPp) o lato consumatore che paga la bolletta (GPa). Oggi la maggior parte delle rinnovabili l'ha superata.</li>
<li><b>LCOE</b> (Levelized Cost of Energy): costo reale di 1 kWh lungo tutta la vita dell'impianto (costruzione, gestione, manutenzione, smantellamento), costi attualizzati diviso energia prodotta, senza incentivi. Fotovoltaico ed eolico hanno oggi il LCOE più basso.</li>
<li>Le rinnovabili sono <b>scalabili</b>: si fanno anche impianti piccoli, integrati nel contesto.</li>
</ul>
<p>Obbligo nei nuovi edifici (<b>D.Lgs. 199/2021</b>): potenza fotovoltaica minima \(P = K \cdot S\), con \(S\) superficie in pianta dell'edificio al suolo (pertinenze escluse) e \(K = 0{,}05\) kW/m² per i nuovi edifici (5 kW ogni 100 m²), 0,025 per gli esistenti sottoposti a ristrutturazione rilevante.</p>`,
      },
      {
        id: 'fotovoltaico', titolo: 'Fotovoltaico',
        html: r`
<p>L'<b>effetto fotovoltaico</b> converte direttamente la luce in elettricità: i fotoni mettono in moto gli elettroni di un semiconduttore (silicio cristallino o amorfo). La <b>cella</b> è un sottile strato di semiconduttore con trattamento antiriflesso e contatti sulle due facce; è scura perché deve assorbire il più possibile. Più celle formano un <b>modulo</b> (vetro e alluminio); più moduli in serie (stringhe) e in parallelo formano il <b>generatore</b>. L'<b>inverter</b> trasforma la corrente continua in alternata compatibile con la rete.</p>
\[\eta_{cella} = \frac{P_{el}}{I \cdot A}\qquad \eta_{inv} = \frac{P_{AC}}{P_{DC}}\]
<p>Le prestazioni si danno in condizioni standard <b>STC</b>: 1000 W/m² con incidenza normale, cella a 25 °C, spettro AM1,5. La potenza in queste condizioni è la potenza di picco, in <b>Wp</b> o kWp. Con 1000 W/m² e rendimento 20% un modulo dà circa 200 W/m².</p>
<p>La <b>temperatura</b> abbassa il rendimento (coefficiente in %/°C): il modulo deve poter dissipare calore, non va appoggiato direttamente sull'isolante.</p>
<p>Impianti <b>connessi alla rete</b> (l'eccesso va in rete) o <b>isolati</b> (con batterie, per baite, barche, paesi senza rete).</p>
<h4>Producibilità</h4>
\[E_{PV} = P_{PV}\cdot PR\cdot\frac{H}{G_{STC}}\qquad G_{STC} = 1\ \text{kW/m}^2\]
<p>\(P_{PV}\) potenza di picco [kWp], \(H\) irradiazione sul piano dei moduli [kWh/m²], <b>PR</b> (performance ratio) prodotto dei fattori di perdita (riflessioni, spettro, basso irraggiamento, temperatura, cavi, inverter): tipicamente <b>0,75-0,8</b>. In pratica 1 kWp produce circa 1000-1300 kWh all'anno in Italia. La potenza di picco si ricava anche dall'area: \(P_{PV} = \eta\cdot A\cdot G_{STC}\).</p>
<h4>Ordini di grandezza</h4>
<ul>
<li>Un'abitazione consuma circa 3000 kWh/anno; a Milano (Sud, 30°, 1440 kWh/m²) bastano circa 2,8 kWp, cioè 15-25 m² di moduli.</li>
<li>Superficie fotovoltaica pari al 15-20% della superficie utile: negli edifici alti il tetto non basta, servono facciate, pensiline, aree vicine.</li>
<li>Impianto domestico da 3 kWp: circa 6000 €, LCOE circa 0,12 €/kWh su 25 anni, contro 0,30-0,40 €/kWh dalla rete. Durata 30-35 anni.</li>
<li><b>Energy payback time</b> circa 1 anno; a fine vita vetro e alluminio si riciclano.</li>
<li>Incentivi: Conti Energia 2009-2013 (il V è chiuso dal 6/7/2013); oggi niente premio sul kWh prodotto.</li>
</ul>
<h4>Integrazione e paesaggio</h4>
<p>Il progetto parte dai vincoli (tecnologici, economici, spaziali, energetici) e dalla stima del potenziale solare con le ombre. Strutture leggere: carichi permanenti, neve e vento (anche in depressione). Posa in facciata, su cavalletti, con zavorre, integrata, su pensiline, in campo agricolo. Il fotovoltaico modifica il paesaggio: intrusione visiva, sostituzione di materiali, alterazione della percezione del luogo, critiche vicino a centri storici e punti panoramici. Esistono moduli colorati, in facciata, vetro-vetro semitrasparenti (progetti di ricerca PVACCEPT, SONLNUC). In facciata il fotovoltaico costa più dell'intonaco ma poco più del gres, e in più si ripaga.</p>`,
      },
      {
        id: 'termico', titolo: 'Solare termico',
        html: r`
<p>Il collettore solare trasforma la radiazione in <b>calore</b> (acqua calda), non in elettricità. Un assorbitore scuro cede il calore a un fluido termovettore (acqua o antigelo) che scorre nei tubi; sotto c'è isolante.</p>
<ul>
<li><b>Collettori piani vetrati</b> (glazed): il vetro crea effetto serra e trattiene il calore.</li>
<li><b>Non vetrati</b> (unglazed): semplici superfici nere, economiche (piscine).</li>
<li><b>Sottovuoto</b>: tubo nero dentro un tubo di vetro con il vuoto in mezzo; niente convezione, poche perdite.</li>
</ul>
<p>Il limite è che il calore va <b>accumulato</b>: servono serbatoi con scambiatore, tubazioni coibentate, circolatori, centralina che confronta le temperature di collettore e serbatoio. Si produce acqua calda sanitaria (ACS), anche con integrazione al riscaldamento.</p>
<h4>Fabbisogno di ACS e frazione solare</h4>
\[Q = m\,c\,\Delta T = \rho\,V\,c\,\Delta T\qquad f = \frac{Q_{sol}}{Q_{fab}}\]
<p>con \(c = 4{,}186\) kJ/kgK e 1 L di acqua = 1 kg; 1 kWh = 3600 kJ. Il <b>metodo f-chart</b> (UNI 8477) calcola la frazione solare \(f\).</p>
<h4>Dimensionamento di massima</h4>
<ul><li>Coprire circa il <b>60-70%</b> del fabbisogno annuo: di più vorrebbe dire troppa acqua calda d'estate (a Milano produce molto d'estate e poco d'inverno).</li>
<li>Nord Italia: circa <b>1 m² di collettore per persona</b> (4 m² per una famiglia di 4).</li>
<li>Accumulo circa <b>50 L per m²</b> di collettore.</li>
<li>Costo 700-1000 €/m². Costo del calore per ACS: solare 0,065-0,09 €/kWh, pompa di calore + fotovoltaico 0,065-0,08, caldaia a gas 0,11-0,12, boiler elettrico 0,24-0,27 €/kWh.</li></ul>
<p><b>Solar cooling</b>: l'acqua calda dei collettori alimenta una macchina frigorifera ad <b>assorbimento</b>; funziona bene perché il bisogno di freddo coincide con il massimo sole. Esistono anche collettori ibridi fotovoltaici-termici.</p>`,
      },
      {
        id: 'altre', titolo: 'Geotermia, pompe di calore, biomasse, eolico',
        html: r`
<h4>Geotermia</h4>
<p>Calore della Terra. Il <b>gradiente geotermico</b> medio è 2,5-3 °C ogni 100 m (a 2000 m circa 60-75 °C), con zone da 1 °C/100 m a valori molto più alti.</p>
<ul><li><b>Alta entalpia</b>: alte temperature, produzione elettrica (Islanda).</li>
<li><b>Bassa entalpia</b>: primi 200 m di terreno, che grazie all'inerzia ha temperatura quasi costante (oltre 20 m praticamente costante). Si usa con le pompe di calore per riscaldare e raffrescare. Scambio con <b>sonde verticali</b> o <b>orizzontali</b> (circuito chiuso) o con <b>pozzi</b> di prelievo e reimmissione dell'acqua di falda (circuito aperto).</li></ul>
<h4>Pompe di calore</h4>
<p>Funzionano come un frigorifero al contrario: prendono calore da una sorgente fredda (aria, terreno, acqua, calore di scarto) e lo portano a temperatura utile, spendendo lavoro (compressione). Il calore preso dall'ambiente è energia rinnovabile. Uno scaldabagno elettrico dà 1 kWh di calore per 1 kWh elettrico; una pompa di calore fino a circa 4. L'efficienza cala quando cresce la differenza di temperatura tra sorgente e utenza. Tipi: aria-aria, aria-acqua, acqua-aria, acqua-acqua. A Milano (freddo) conviene il terreno o la falda; a Palermo (mite) basta l'aria.</p>
<h4>Biomasse</h4>
<p>Definizione della direttiva 2009/28/CE (frazione biodegradabile di prodotti, rifiuti e residui di agricoltura, silvicoltura, pesca e acquacoltura, rifiuti industriali e urbani). Si usano in <b>caldaie</b> (legna in ciocchi, cippato, pellet; serve un deposito e una filiera corta) o in <b>cogenerazione</b>: la gassificazione produce syngas che alimenta un motore e dà elettricità e calore, spesso distribuito con il teleriscaldamento (es. Alto Adige). Il rapporto tra CO₂ sequestrata e rilasciata varia da 1-1,7 (biocarburanti) a oltre 20 (erbacee perenni). Servono filtri per le polveri e una combustione efficiente.</p>
<h4>Eolico (mini e micro)</h4>
<p>Adatto a contesti agricoli, industriali e urbani ventosi. Un generatore da 20 kW ha torre di 12-18 m e rotore di circa 8 m; rumore circa 45 dB. Turbine ad <b>asse orizzontale</b> (serve una velocità minima) o <b>verticale</b> (partono anche con poco vento, adatte alla città). A Milano ha poco senso, il vento è debole. Stima preliminare:</p>
\[P = k\,D^2\,v^3\qquad k = 0{,}12\text{-}0{,}17\]
<p>con \(P\) in W, \(D\) diametro del rotore [m], \(v\) velocità del vento [m/s]. La potenza cresce con il <b>cubo</b> della velocità: il doppio del vento dà 8 volte la potenza.</p>`,
      },
      {
        id: 'errori', titolo: 'Errori tipici',
        html: r`
<ul>
<li>Confondere <b>irradianza</b> (W/m², istante) e <b>irradiazione</b> (kWh/m², periodo).</li>
<li>Nella formula di \(I_t\), \(I_b\) e \(I_d\) sono sull'<b>orizzontale</b>; la riflessa usa la somma \(I_b + I_d\).</li>
<li>Per una parete verticale \(\cos 90° = 0\): diffusa e riflessa valgono metà.</li>
<li>In \(E = P\cdot PR\cdot H/G_{STC}\) l'irradiazione deve essere annua se vuoi l'energia annua: se è mensile moltiplica per 12, se giornaliera per 365.</li>
<li>Il numero di moduli si arrotonda sempre <b>per eccesso</b>.</li>
<li>Wp è la potenza di picco in STC, non quella reale istantanea.</li>
<li>ACS: L × 4,186 × ΔT dà kJ; per i kWh dividi per 3600. E ricorda i 365 giorni.</li>
<li>Azimut: si misura dal <b>Sud</b>, positivo verso Est; di pomeriggio è negativo.</li>
</ul>`,
      },
    ],

    mappa: r`flowchart TD
  SOL["Sole"]:::base --> GEO["Geometria solare<br/>altezza, azimut, declinazione"]
  SOL --> RAD["Radiazione<br/>diretta, diffusa, riflessa"]
  RAD --> IT["Irradianza su piano inclinato I_t"]:::chiave
  IT --> H["Irradiazione H = I_t · t"]
  FER["Fonti rinnovabili<br/>D.Lgs 387/2003"]:::base --> GP["Grid parity e LCOE"]
  FER --> PV["Fotovoltaico"]
  FER --> ST["Solare termico"]
  FER --> GT["Geotermia e pompe di calore"]
  FER --> BIO["Biomasse"]
  FER --> EOL["Eolico: P = k D² v³"]
  H --> PV
  H --> ST
  PV --> EPV["E = P · PR · H / 1 kW/m²"]:::chiave
  PV --> OBB["Obbligo D.Lgs 199/2021<br/>P = K · S"]
  ST --> F["Frazione solare f = Q_sol / Q_fab"]:::chiave
  F --> ACS["ACS: Q = V · c · ΔT"]
  classDef base fill:#eef2ff,stroke:#4f46e5,color:#1e2233
  classDef chiave fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e2233
  click GEO "#/arg/fer/teoria/sole"
  click RAD "#/arg/fer/teoria/radiazione"
  click IT "#/arg/fer/teoria/radiazione"
  click H "#/arg/fer/teoria/radiazione"
  click FER "#/arg/fer/teoria/quadro"
  click GP "#/arg/fer/teoria/quadro"
  click OBB "#/arg/fer/teoria/quadro"
  click PV "#/arg/fer/teoria/fotovoltaico"
  click EPV "#/arg/fer/teoria/fotovoltaico"
  click ST "#/arg/fer/teoria/termico"
  click F "#/arg/fer/teoria/termico"
  click ACS "#/arg/fer/teoria/termico"
  click GT "#/arg/fer/teoria/altre"
  click BIO "#/arg/fer/teoria/altre"
  click EOL "#/arg/fer/teoria/altre"`,

    formule: [
      { nome: 'Angolo orario al sorgere e durata del giorno', tex: r`\omega_s = \arccos(-\tan\varphi\tan\delta)\qquad D = \frac{2\omega_s}{15}`, simboli: r`\(\varphi\) latitudine, \(\delta\) declinazione; 15° all'ora`, unita: '° · h', memoria: true },
      { nome: 'Altezza solare a mezzogiorno ai solstizi', tex: r`\beta_{max,min} = (90° - \varphi) \pm 23{,}5°`, simboli: '', unita: '°', memoria: true },
      { nome: 'Irradianza su superficie inclinata', tex: r`I_t = I_b R_b + I_d\frac{1+\cos\beta}{2} + \rho(I_b + I_d)\frac{1-\cos\beta}{2}`, simboli: r`\(I_b, I_d\) sull'orizzontale, \(\beta\) inclinazione, \(\rho\) albedo`, unita: 'W/m²', memoria: true },
      { nome: 'Irradiazione', tex: r`H = \sum I_t\,\Delta t`, simboli: 'energia per unità di superficie', unita: 'kWh/m²', memoria: true },
      { nome: 'Producibilità fotovoltaica', tex: r`E_{PV} = P_{PV}\cdot PR\cdot\frac{H}{G_{STC}}`, simboli: r`\(G_{STC} = 1\) kW/m², PR prodotto dei fattori di perdita`, unita: 'kWh', memoria: true },
      { nome: 'Potenza di picco e area', tex: r`P_{PV} = \eta\cdot A\cdot G_{STC}\qquad n = \lceil P_{PV}/P_{modulo}\rceil`, simboli: r`\(\eta\) rendimento del modulo`, unita: 'kWp', memoria: true },
      { nome: 'Rendimento cella e inverter', tex: r`\eta = \frac{P_{el}}{I\,A}\qquad \eta_{inv} = \frac{P_{AC}}{P_{DC}}`, simboli: 'in condizioni STC', unita: '—', memoria: false },
      { nome: 'Obbligo fotovoltaico (D.Lgs 199/2021)', tex: r`P_{min} = K\cdot S`, simboli: r`\(K = 0{,}05\) kW/m² nuovi, 0,025 esistenti; \(S\) impronta a terra`, unita: 'kW', memoria: true },
      { nome: 'Energia per l\'acqua calda', tex: r`Q = \rho\,V\,c\,\Delta T`, simboli: r`\(c = 4{,}186\) kJ/kgK; 1 kWh = 3600 kJ`, unita: 'kJ', memoria: true },
      { nome: 'Frazione solare', tex: r`f = \frac{Q_{sol}}{Q_{fab}}`, simboli: 'di solito 60-70%', unita: '—', memoria: true },
      { nome: 'Mini eolico', tex: r`P = k\,D^2\,v^3`, simboli: r`\(k = 0{,}12\)-\(0{,}17\), \(D\) [m], \(v\) [m/s]`, unita: 'W', memoria: false },
    ],

    svolti: [
      {
        id: 'fe-s01', titolo: 'Lettura del diagramma solare', fonte: 'Esercitazione 7, Geometria solare n.1', tipo: 'Geometria solare',
        testo: r`Indica dal diagramma solare (Milano) altezza solare e azimut del giorno medio di ottobre alle 15:00.`,
        passi: [
          { t: 'Trova il punto', h: r`Sul diagramma polare cerca la curva del mese di ottobre e l'incrocio con la linea delle ore 15.` },
          { t: 'Leggi gli angoli', h: r`Sui cerchi concentrici: altezza \(\beta \approx 20°\). Sui raggi: azimut \(\gamma \approx -48°\), cioè 48° verso <b>Ovest</b> (negativo perché è pomeriggio).` },
        ],
        risultato: r`\(\beta \approx 20°\) · \(\gamma \approx -48°\)`,
        nota: r`Controllo con le formule astronomiche (non nella dispensa) a 45,5° di latitudine: \(\beta \approx 21{,}7°\), \(\gamma \approx -48{,}6°\). La lettura dal diagramma è giusta entro l'errore di lettura.`,
        verifica: () => {
          const phi = rad(45.5), dl = rad(23.45 * Math.sin(rad(360 * (284 + 288) / 365))), w = rad(-45);
          const b = Math.asin(Math.sin(phi) * Math.sin(dl) + Math.cos(phi) * Math.cos(dl) * Math.cos(w));
          const g = Math.asin(Math.cos(dl) * Math.sin(w) / Math.cos(b));
          return [['beta', deg(b), 20, 0.1], ['azimut', deg(g), -48, 0.03]];
        },
      },
      {
        id: 'fe-s02', titolo: 'Irradianza e irradiazione su una parete a Sud', fonte: 'Esercitazione 7, Geometria solare n.2', tipo: 'Radiazione',
        testo: r`Parete verticale di 15 m² esposta a Sud. \(I_b = 300\) W/m², \(I_d = 140\) W/m² (sull'orizzontale), albedo 0,13, \(R_b = 0{,}8\). Calcola l'irradianza totale e l'energia captata in 7 ore costanti (in MJ).`,
        passi: [
          { t: 'Irradianza', h: r`Parete verticale: \(\beta = 90°\), \(\cos\beta = 0\).<br>\(I_t = 300\cdot0{,}8 + 140\cdot\tfrac12 + 0{,}13\,(300 + 140)\cdot\tfrac12 = 240 + 70 + 28{,}6 = 338{,}6\) W/m²` },
          { t: 'Potenza sulla parete', h: r`\(338{,}6\times15 = 5079\) W` },
          { t: 'Energia', h: r`\(5079\times7 = 35\,553\) Wh \(\times 3600 = 128\) MJ. Per m²: \(H = 338{,}6\times7 = 2370\) Wh/m².` },
        ],
        risultato: r`\(I_t = 338{,}6\) W/m² · \(E \approx 128\) MJ`,
        verifica: () => { const It = Itot(300, 140, 0.8, 0.13, 90); return [['It', It, 338.6], ['P', It * 15, 5079], ['E MJ', It * 15 * 7 * 3600 / 1e6, 127.95], ['H', It * 7, 2370.2]]; },
      },
      {
        id: 'fe-s03', titolo: 'Performance ratio da sei fattori', fonte: 'Esercitazione 7, Fotovoltaico n.1', tipo: 'Fotovoltaico',
        testo: r`Impianto con 20 moduli da 260 Wp, irradiazione sul piano dei moduli 1200 kWh/m² anno. Fattori: riflessioni 0,97; spettro 0,98; basso irraggiamento 0,97; temperatura 0,95; cavi 0,97; inverter 0,9. Calcola l'energia prodotta in un anno.`,
        passi: [
          { t: 'PR', h: r`\(PR = 0{,}97\cdot0{,}98\cdot0{,}97\cdot0{,}95\cdot0{,}97\cdot0{,}9 = 0{,}765\)` },
          { t: 'Potenza', h: r`\(P = 20\times260 = 5200\) Wp = 5,2 kWp` },
          { t: 'Energia', h: r`\(E = 5{,}2\cdot0{,}765\cdot\dfrac{1200}{1} = 4773\) kWh/anno` },
        ],
        risultato: r`\(E_{PV} \approx 4773\) kWh/anno`,
        verifica: () => { const PR = 0.97 * 0.98 * 0.97 * 0.95 * 0.97 * 0.9; return [['PR', PR, 0.765], ['E', 5.2 * PR * 1200, 4773]]; },
      },
      {
        id: 'fe-s04', titolo: 'Producibilità da irradiazione giornaliera', fonte: 'Esercitazione 7, Fotovoltaico n.2', tipo: 'Fotovoltaico',
        testo: r`8 moduli da 220 Wp, efficienza inverter 0,9, fattore \(K_{PV} = 0{,}8\). Irradiazione media 4 kWh/m² al giorno. Calcola l'energia annua.`,
        passi: [
          { t: 'PR e potenza', h: r`\(PR = 0{,}8\cdot0{,}9 = 0{,}72\); \(P = 8\times220 = 1{,}76\) kWp` },
          { t: 'Energia', h: r`Al giorno: \(1{,}76\cdot0{,}72\cdot4 = 5{,}07\) kWh; all'anno \(\times365 = 1850\) kWh` },
        ],
        risultato: r`\(E_{PV} \approx 1850\) kWh/anno`,
        verifica: () => [['Eg', 1.76 * 0.72 * 4, 5.07], ['E', 1.76 * 0.72 * 4 * 365, 1850]],
      },
      {
        id: 'fe-s05', titolo: 'Energia in 20 anni', fonte: 'Esercitazione 7, Fotovoltaico n.3', tipo: 'Fotovoltaico',
        testo: r`Impianto da 3 kWp, irradiazione 1200 kWh/m² anno, PR = 0,75. Calcola l'energia prodotta in 20 anni.`,
        passi: [
          { t: 'Un anno', h: r`\(3\cdot0{,}75\cdot1200 = 2700\) kWh` },
          { t: 'Venti anni', h: r`\(2700\times20 = 54\,000\) kWh (senza considerare il degrado dei moduli)` },
        ],
        risultato: r`54 000 kWh`,
        verifica: () => [['E1', 3 * 0.75 * 1200, 2700], ['E20', 3 * 0.75 * 1200 * 20, 54000]],
      },
      {
        id: 'fe-s06', titolo: 'Potenza per coprire il fabbisogno (irradiazione mensile)', fonte: 'Esercitazione 7, Fotovoltaico n.4', tipo: 'Fotovoltaico',
        testo: r`Fabbisogno 3000 kWh/anno, irradiazione media mensile 112,5 kWh/m², \(K_{PV} = 0{,}9\), \(\eta_{inv} = 0{,}85\). Che potenza serve?`,
        passi: [
          { t: 'Impostazione', h: r`Si impone \(E_{PV} = E_{fab}\) e si ricava \(P = \dfrac{E\cdot G_{STC}}{PR\cdot H}\)` },
          { t: 'Calcolo', h: r`\(PR = 0{,}9\cdot0{,}85 = 0{,}765\); \(H = 112{,}5\times12 = 1350\) kWh/m² anno<br>\(P = 3000/(0{,}765\cdot1350) = 2{,}90\) kWp` },
        ],
        risultato: r`\(P_{PV} \approx 2{,}9\) kWp`,
        verifica: () => [['P', 3000 / (0.765 * 112.5 * 12), 2.90]],
      },
      {
        id: 'fe-s07', titolo: 'Superficie del campo fotovoltaico', fonte: 'Esercitazione 7, Fotovoltaico n.5', tipo: 'Fotovoltaico',
        testo: r`Fabbisogno 2500 kWh/anno, irradiazione 1400 kWh/m² anno, rendimento dei moduli 12%, PR = 0,8. Calcola la superficie necessaria.`,
        passi: [
          { t: 'Potenza', h: r`\(P = 2500/(0{,}8\cdot1400) = 2{,}23\) kWp` },
          { t: 'Superficie', h: r`\(A = \dfrac{P}{\eta\cdot G_{STC}} = \dfrac{2{,}23}{0{,}12\cdot1} = 18{,}6\) m²` },
        ],
        risultato: r`\(A \approx 18{,}6\) m²`,
        verifica: () => { const P = 2500 / (0.8 * 1400); return [['P', P, 2.23], ['A', P / 0.12, 18.6]]; },
      },
      {
        id: 'fe-s08', titolo: 'Potenza e numero di moduli', fonte: 'Esercitazione 7, Fotovoltaico n.6', tipo: 'Fotovoltaico',
        testo: r`Fabbisogno 3500 kWh/anno, irradiazione 120 kWh/m² al mese costante, PR = 0,75, moduli da 300 Wp. Calcola potenza e numero di moduli.`,
        passi: [
          { t: 'Potenza', h: r`\(H = 120\times12 = 1440\) kWh/m²; \(P = 3500/(0{,}75\cdot1440) = 3{,}24\) kWp` },
          { t: 'Moduli', h: r`\(n = 3{,}24/0{,}3 = 10{,}8\) ⇒ <b>11 moduli</b> (sempre per eccesso)` },
        ],
        risultato: r`\(P \approx 3{,}24\) kWp · 11 moduli`,
        verifica: () => { const P = 3500 / (0.75 * 1440); return [['P', P, 3.24], ['n', P / 0.3, 10.8], ['n arrotondato', Math.ceil(P / 0.3), 11]]; },
      },
      {
        id: 'fe-s09', titolo: 'Energia da prelevare dalla rete', fonte: 'Esercitazione 7, Fotovoltaico n.7', tipo: 'Fotovoltaico',
        testo: r`20 moduli da 1 m² con rendimento 12%, irradiazione 1300 kWh/m² anno, PR = 0,72. Consumo 3 MWh/anno. Quanta energia va presa dalla rete?`,
        passi: [
          { t: 'Potenza', h: r`\(P = 0{,}12\cdot20\cdot1 = 2{,}4\) kWp` },
          { t: 'Produzione', h: r`\(E = 2{,}4\cdot0{,}72\cdot1300 = 2246{,}4\) kWh` },
          { t: 'Rete', h: r`\(3000 - 2246{,}4 = 753{,}6\) kWh` },
        ],
        risultato: r`\(E_{rete} \approx 753{,}6\) kWh/anno`,
        verifica: () => [['P', 0.12 * 20, 2.4], ['E', 2.4 * 0.72 * 1300, 2246.4], ['Erete', 3000 - 2.4 * 0.72 * 1300, 753.6]],
      },
      {
        id: 'fe-s10', titolo: 'Dimensionare sugli elettrodomestici', fonte: 'Esercitazione 7, Fotovoltaico n.8', tipo: 'Fotovoltaico',
        testo: r`Apparecchi elettrici per 1,8 kW che funzionano in media 8 ore al giorno. Irradiazione annua 1320 kWh/m², PR = 0,77. Che potenza di picco serve?`,
        passi: [
          { t: 'Fabbisogno', h: r`\(E = 1{,}8\cdot8\cdot365 = 5256\) kWh/anno` },
          { t: 'Potenza', h: r`\(P = 5256/(1320\cdot0{,}77) = 5{,}17\) kWp` },
        ],
        risultato: r`\(P_{PV} \approx 5{,}17\) kWp`,
        verifica: () => [['E', 1.8 * 8 * 365, 5256], ['P', 5256 / (1320 * 0.77), 5.17]],
      },
      {
        id: 'fe-s11', titolo: 'Obbligo di legge, irradiazione estiva e risparmio', fonte: 'Esercitazione 7, Fotovoltaico n.9', tipo: 'Fotovoltaico',
        testo: r`Nuovo edificio con impronta a terra di 58 m². Moduli da 450 W, efficienza 21%.
<ol type="a"><li>Potenza minima per il D.Lgs 199/2021, numero di moduli, potenza installata, superficie captante.</li>
<li>Moduli a Sud inclinati di 30°; \(I_b = 300\), \(I_d = 80\) W/m², albedo 0,1, \(R_b = 0{,}75\). Irradiazione giugno-agosto con 12 ore di luce al giorno.</li>
<li>Energia prodotta (\(\eta_{inv} = 0{,}96\), \(k_{PV} = 0{,}88\)) e risparmio in bolletta a 0,52 €/kWh.</li></ol>`,
        passi: [
          { t: 'a) Obbligo', h: r`\(P_{min} = 0{,}05\cdot58 = 2{,}9\) kW. Moduli: \(2{,}9/0{,}45 = 6{,}4\) ⇒ <b>7 moduli</b>, \(P = 7\times0{,}45 = 3{,}15\) kWp. Superficie \(A = 3{,}15/(1\cdot0{,}21) = 15{,}0\) m²` },
          { t: 'b) Irradianza', h: r`\(I_t = 0{,}75\cdot300 + 80\cdot\tfrac{1+\cos30°}{2} + 0{,}1\cdot380\cdot\tfrac{1-\cos30°}{2} = 225 + 74{,}6 + 2{,}5 = 302{,}2\) W/m²` },
          { t: 'b) Irradiazione', h: r`Giugno-agosto: 30 + 31 + 31 = 92 giorni. \(H = 302{,}2\cdot12\cdot92 = 333{,}6\) kWh/m²` },
          { t: 'c) Energia e risparmio', h: r`\(E = 3{,}15\cdot(0{,}88\cdot0{,}96)\cdot333{,}6 = 888\) kWh; risparmio \(888\times0{,}52 = 462\) €` },
        ],
        risultato: r`7 moduli · 3,15 kWp · 15 m² · \(H = 333{,}6\) kWh/m² · \(E \approx 888\) kWh · ≈ 462 €`,
        errata: r`Il PDF usa moduli da <b>410 W</b> (2,9/0,41 = 7,07 ⇒ 8 moduli, 3,28 kWp, 15,62 m², 924 kWh, 480,70 €), ma il testo dice <b>450 W</b>. Con 450 W servono 7 moduli e la soluzione passo passo qui sotto è ricalcolata con 450 W. L'irradianza e l'irradiazione del PDF sono corrette.`,
        verifica: () => [['Pmin', N9.Pmin, 2.9], ['n', N9.n, 7], ['P', N9.P, 3.15], ['A', N9.A, 15.0], ['It', N9.It, 302.19], ['H', N9.H, 333.62], ['E', N9.E, 888], ['euro', N9.euro, 462],
          ['E PDF', 3.28 * 0.88 * 0.96 * N9.H, 924.44]],
      },
      {
        id: 'fe-s12', titolo: 'Scaldare un serbatoio', fonte: 'Esercitazione 7, Solare termico n.10', tipo: 'Solare termico',
        testo: r`Serbatoio perfettamente isolato da 250 L di acqua a 40 °C. Quanto calore serve per portarla a 60 °C (in MJ)?`,
        passi: [{ t: 'Calcolo', h: r`\(Q = \rho V c\,\Delta T = 250\cdot4{,}186\cdot20 = 20\,930\) kJ = 20,93 MJ` }],
        risultato: r`\(Q = 20{,}93\) MJ (≈ 5,8 kWh)`,
        verifica: () => [['Q', 250 * 4.186 * 20 / 1000, 20.93]],
      },
      {
        id: 'fe-s13', titolo: 'Frazione solare per 6 persone', fonte: 'Esercitazione 7, Solare termico n.11', tipo: 'Solare termico',
        testo: r`Un impianto solare termico produce 2450 kWh/anno. Utenza di 6 persone con 40 L/persona al giorno, \(\Delta T = 35\) °C. Calcola la frazione solare.`,
        passi: [
          { t: 'Volume', h: r`\(V = 6\cdot40\cdot365 = 87\,600\) L/anno` },
          { t: 'Fabbisogno', h: r`\(Q = 87\,600\cdot4{,}186\cdot35 = 12\,834\,276\) kJ = 3565 kWh` },
          { t: 'Frazione', h: r`\(f = 2450/3565 = 68{,}7\%\)` },
        ],
        risultato: r`\(f = 68{,}7\%\)`,
        verifica: () => [['Q', Qacs(240, 35), 3565], ['f', 2450 / Qacs(240, 35), 0.687]],
      },
      {
        id: 'fe-s14', titolo: 'Frazione solare da superficie dei collettori', fonte: 'Esercitazione 7, Solare termico n.12', tipo: 'Solare termico',
        testo: r`Collettori da 3 m² che rendono 650 kWh/m² all'anno. Utenza di 4 persone, 50 L/persona al giorno, \(\Delta T = 40\) °C. Calcola la frazione solare.`,
        passi: [
          { t: 'Fabbisogno', h: r`\(V = 4\cdot50\cdot365 = 73\,000\) L; \(Q = 73\,000\cdot4{,}186\cdot40/3600 = 3395{,}3\) kWh` },
          { t: 'Solare', h: r`\(Q_{sol} = 650\cdot3 = 1950\) kWh` },
          { t: 'Frazione', h: r`\(f = 1950/3395{,}3 = 57{,}4\%\)` },
        ],
        risultato: r`\(f = 57{,}4\%\)`,
        verifica: () => [['Q', Qacs(200, 40), 3395.3], ['f', 1950 / Qacs(200, 40), 0.574]],
      },
      {
        id: 'fe-s15', titolo: 'Energia solare utile da f (220 L/giorno)', fonte: 'Esercitazione 7, Solare termico n.13', tipo: 'Solare termico',
        testo: r`Servono 220 L/giorno di ACS a 50 °C, l'acquedotto la fornisce a 12 °C. Con \(f = 52\%\), quanta energia solare utile produce l'impianto?`,
        passi: [
          { t: 'Fabbisogno', h: r`\(80\,300\) L/anno; \(Q = 80\,300\cdot4{,}186\cdot38/3600 = 3548{,}1\) kWh` },
          { t: 'Solare', h: r`\(Q_{sol} = 0{,}52\cdot3548{,}1 = 1845\) kWh/anno` },
        ],
        risultato: r`\(Q_{sol} \approx 1845\) kWh/anno`,
        verifica: () => [['Q', Qacs(220, 38), 3548.1], ['Qsol', 0.52 * Qacs(220, 38), 1845]],
      },
      {
        id: 'fe-s16', titolo: 'Energia solare utile da f (180 L/giorno)', fonte: 'Esercitazione 7, Solare termico n.14', tipo: 'Solare termico',
        testo: r`Servono 180 L/giorno di ACS a 52 °C, fornita a 10 °C. Con \(f = 45\%\), quanta energia solare utile produce l'impianto?`,
        passi: [
          { t: 'Fabbisogno', h: r`\(65\,700\) L/anno; \(Q = 65\,700\cdot4{,}186\cdot42/3600 = 3208{,}6\) kWh` },
          { t: 'Solare', h: r`\(Q_{sol} = 0{,}45\cdot3208{,}6 = 1443{,}8\) kWh/anno` },
        ],
        risultato: r`\(Q_{sol} \approx 1443{,}8\) kWh/anno`,
        verifica: () => [['Q', Qacs(180, 42), 3208.6], ['Qsol', 0.45 * Qacs(180, 42), 1443.8]],
      },
      {
        id: 'fe-s17', titolo: 'Dalla frazione solare ai litri al giorno', fonte: 'Esercitazione 7, Solare termico n.15', tipo: 'Solare termico',
        testo: r`L'impianto solare produce 6450 kWh/anno di energia utile per ACS, con \(f = 0{,}75\). L'acqua è usata a 55 °C e arriva a 10 °C. Calcola la domanda giornaliera di ACS.`,
        passi: [
          { t: 'Fabbisogno', h: r`\(Q_{fab} = 6450/0{,}75 = 8600\) kWh/anno ⇒ \(8600/365 = 23{,}56\) kWh/giorno = 84 822 kJ/giorno` },
          { t: 'Volume', h: r`\(V = \dfrac{Q}{c\,\Delta T} = \dfrac{84\,822}{4{,}186\cdot45} = 450{,}3\) L/giorno` },
        ],
        risultato: r`\(V_{ACS} \approx 450\) L/giorno`,
        nota: r`Nel PDF il passaggio intermedio è scritto 84 892 kJ, ma \(23{,}56\times3600 = 84\,822\); il risultato finale (450,3 L) è corretto.`,
        verifica: () => { const kJ = 6450 / 0.75 / 365 * 3600; return [['kJ', kJ, 84822], ['V', kJ / (4.186 * 45), 450.3]]; },
      },
    ],

    facsimili: [
      {
        id: 'fe-f01', titolo: 'Fotovoltaico per una villetta nuova', tipo: 'Fotovoltaico',
        testo: r`Villetta nuova con impronta a terra di 120 m² e consumo elettrico di 4200 kWh/anno. Moduli da 400 Wp, 1,9 m² ciascuno. Irradiazione sul piano dei moduli 1400 kWh/m² anno, PR = 0,78.
<ol type="a"><li>Potenza minima di legge e moduli necessari.</li><li>Con quell'impianto, quanta energia si produce? Copre il consumo?</li><li>Quanti moduli servirebbero per coprire tutto il consumo? Quanta superficie di tetto occupano?</li></ol>`,
        suggerimento: r`\(P_{min} = 0{,}05\cdot S\). Poi \(E = P\cdot PR\cdot H\) e, al contrario, \(P = E/(PR\cdot H)\). Moduli sempre per eccesso.`,
        passi: [
          { t: 'a) Obbligo', h: r`\(P_{min} = 0{,}05\cdot120 = 6\) kW ⇒ \(6/0{,}4 = 15\) moduli, 6 kWp` },
          { t: 'b) Produzione', h: r`\(E = 6\cdot0{,}78\cdot1400 = 6552\) kWh: copre il consumo e ne avanza (l'eccesso va in rete o in batteria).` },
          { t: 'c) Solo il consumo', h: r`\(P = 4200/(0{,}78\cdot1400) = 3{,}85\) kWp ⇒ 10 moduli (4 kWp), \(10\times1{,}9 = 19\) m². Ma la legge impone comunque 6 kW: 28,5 m².` },
        ],
        risultato: r`6 kW, 15 moduli · 6552 kWh/anno · per il solo consumo 10 moduli (19 m²)`,
        verifica: () => [['Pmin', 0.05 * 120, 6], ['n', 6 / 0.4, 15], ['E', 6 * 0.78 * 1400, 6552], ['P', 4200 / (0.78 * 1400), 3.85], ['n2', Math.ceil(4200 / (0.78 * 1400) / 0.4), 10]],
      },
      {
        id: 'fe-f02', titolo: 'Solare termico per una famiglia', tipo: 'Solare termico',
        testo: r`Famiglia di 4 persone a Milano, 50 L/persona al giorno, acqua da 12 a 45 °C.
<ol type="a"><li>Calcola il fabbisogno annuo di energia per ACS.</li><li>Con la regola di massima, quanti m² di collettori e che accumulo servono?</li><li>Se i collettori rendono 450 kWh/m² all'anno, che frazione solare si ottiene? È un buon dimensionamento?</li></ol>`,
        suggerimento: r`1 m² per persona, 50 L di accumulo per m². Una buona frazione solare è 60-70%.`,
        passi: [
          { t: 'a) Fabbisogno', h: r`\(V = 4\cdot50\cdot365 = 73\,000\) L; \(Q = 73\,000\cdot4{,}186\cdot33/3600 = 2801\) kWh/anno` },
          { t: 'b) Dimensionamento', h: r`4 m² di collettori, accumulo \(4\times50 = 200\) L` },
          { t: 'c) Frazione', h: r`\(Q_{sol} = 4\cdot450 = 1800\) kWh; \(f = 1800/2801 = 64\%\): nel campo consigliato. Più collettori darebbero eccessi d'estate.` },
        ],
        risultato: r`2801 kWh/anno · 4 m², 200 L · \(f \approx 64\%\)`,
        verifica: () => [['Q', Qacs(200, 33), 2801], ['f', 1800 / Qacs(200, 33), 0.643]],
      },
      {
        id: 'fe-f03', titolo: 'Sole in una giornata invernale', tipo: 'Radiazione',
        testo: r`Milano (latitudine 45,5°), solstizio d'inverno (\(\delta = -23{,}5°\)).
<ol type="a"><li>Calcola l'altezza del sole a mezzogiorno.</li><li>Calcola la durata del giorno e l'ora del sorgere.</li><li>Una finestra a Sud ha un aggetto: perché d'inverno non deve fare ombra, e che angolo devi controllare?</li></ol>`,
        suggerimento: r`\(\beta_{min} = 90° - \varphi - 23{,}5°\). \(\omega_s = \arccos(-\tan\varphi\tan\delta)\), \(D = 2\omega_s/15\).`,
        passi: [
          { t: 'a) Altezza', h: r`\(\beta = 90 - 45{,}5 - 23{,}5 = 21°\)` },
          { t: 'b) Durata', h: r`\(\omega_s = \arccos(-\tan45{,}5°\cdot\tan(-23{,}5°)) = \arccos(-0{,}443) = 63{,}8°\); \(D = 2\cdot63{,}8/15 = 8{,}5\) h; sorge alle \(12 - 4{,}25 = 7{,}75\), cioè verso le 7:45 (ora solare).` },
          { t: 'c) Aggetto', h: r`D'inverno il sole basso (21°) porta apporti gratuiti utili: l'aggetto deve lasciarlo entrare. D'estate il sole a mezzogiorno è a 68°: un aggetto ben dimensionato ombreggia d'estate e non d'inverno.` },
        ],
        risultato: r`\(\beta = 21°\) · giorno di circa 8,5 h · sorge verso le 7:45`,
        verifica: () => { const ws = deg(Math.acos(-Math.tan(rad(45.5)) * Math.tan(rad(-23.5)))); return [['beta', 90 - 45.5 - 23.5, 21], ['ws', ws, 63.8], ['D', 2 * ws / 15, 8.5], ['alba', 12 - ws / 15, 7.75]]; },
      },
    ],

    interattivi: [
      {
        id: 'fe-i01', titolo: 'Irradianza su una superficie inclinata', tipo: 'Radiazione',
        genera() { return { Ib: rnd(150, 600, 10), Id: rnd(50, 200, 10), Rb: rnd(0.5, 1.4, 0.05), rho: scegli([0.1, 0.13, 0.2, 0.25]), beta: scegli([0, 15, 30, 45, 60, 90]), ore: rnd(4, 10, 1) }; },
        testo: v => r`Irradianze sull'orizzontale: diretta ${v.Ib} W/m², diffusa ${v.Id} W/m². Superficie inclinata di ${v.beta}°, \(R_b = ${fmt(v.Rb)}\), albedo ${fmt(v.rho)}. Calcola l'irradianza totale e l'irradiazione in ${v.ore} ore costanti.`,
        risposte: v => { const It = Itot(v.Ib, v.Id, v.Rb, v.rho, v.beta); return [
          { nome: 'Irradianza I_t', unita: 'W/m²', calc: () => It },
          { nome: 'Irradiazione H', unita: 'kWh/m²', calc: () => It * v.ore / 1000 },
        ]; },
        soluzione: v => { const c = Math.cos(rad(v.beta)), It = Itot(v.Ib, v.Id, v.Rb, v.rho, v.beta); return r`\(\cos${v.beta}° = ${fmt(c, 3)}\)<br>\(I_t = ${v.Ib}\cdot${fmt(v.Rb)} + ${v.Id}\cdot${fmt((1 + c) / 2, 3)} + ${fmt(v.rho)}\cdot${v.Ib + v.Id}\cdot${fmt((1 - c) / 2, 3)} = ${fmt(It, 1)}\) W/m²<br>\(H = ${fmt(It, 1)}\times${v.ore} = ${fmt(It * v.ore, 0)}\) Wh/m² = ${fmt(It * v.ore / 1000, 3)} kWh/m²`; },
      },
      {
        id: 'fe-i02', titolo: 'Producibilità di un impianto fotovoltaico', tipo: 'Fotovoltaico',
        genera() { return { n: rnd(6, 24, 1), Wp: scegli([250, 300, 350, 400, 450]), H: rnd(1100, 1600, 50), PR: scegli([0.72, 0.75, 0.78, 0.8]) }; },
        testo: v => r`Impianto con ${v.n} moduli da ${v.Wp} Wp; irradiazione sul piano dei moduli ${v.H} kWh/m² anno; PR = ${fmt(v.PR)}. Calcola potenza di picco ed energia annua.`,
        risposte: v => { const P = v.n * v.Wp / 1000; return [
          { nome: 'Potenza P_PV', unita: 'kWp', calc: () => P },
          { nome: 'Energia annua', unita: 'kWh', calc: () => P * v.PR * v.H },
        ]; },
        soluzione: v => { const P = v.n * v.Wp / 1000; return r`\(P = ${v.n}\times${v.Wp} = ${fmt(P, 2)}\) kWp<br>\(E = ${fmt(P, 2)}\cdot${fmt(v.PR)}\cdot${v.H}/1 = ${fmt(P * v.PR * v.H, 0)}\) kWh/anno`; },
      },
      {
        id: 'fe-i03', titolo: 'Dimensionare il campo fotovoltaico', tipo: 'Fotovoltaico',
        genera() { return { E: rnd(2000, 6000, 100), Hm: rnd(90, 140, 5), PR: scegli([0.72, 0.75, 0.8]), Wp: scegli([300, 350, 400, 450]), eta: scegli([0.18, 0.2, 0.21, 0.22]) }; },
        testo: v => r`Fabbisogno ${v.E} kWh/anno; irradiazione media mensile ${v.Hm} kWh/m², costante; PR = ${fmt(v.PR)}. Moduli da ${v.Wp} Wp con rendimento ${fmt(v.eta * 100)}%. Calcola potenza necessaria, numero di moduli e superficie captante (dei moduli installati).`,
        risposte: v => { const P = v.E / (v.PR * v.Hm * 12), n = Math.ceil(P * 1000 / v.Wp); return [
          { nome: 'Potenza', unita: 'kWp', calc: () => P },
          { nome: 'Numero di moduli', unita: '', calc: () => n, tol: 0 },
          { nome: 'Superficie', unita: 'm²', calc: () => n * v.Wp / 1000 / v.eta },
        ]; },
        soluzione: v => { const P = v.E / (v.PR * v.Hm * 12), n = Math.ceil(P * 1000 / v.Wp); return r`\(H = ${v.Hm}\times12 = ${v.Hm * 12}\) kWh/m² anno<br>\(P = ${v.E}/(${fmt(v.PR)}\cdot${v.Hm * 12}) = ${fmt(P, 3)}\) kWp<br>\(n = ${fmt(P * 1000, 0)}/${v.Wp} = ${fmt(P * 1000 / v.Wp, 2)}\) ⇒ ${n} moduli (${fmt(n * v.Wp / 1000, 2)} kWp)<br>\(A = ${fmt(n * v.Wp / 1000, 2)}/(${fmt(v.eta)}\cdot1) = ${fmt(n * v.Wp / 1000 / v.eta, 1)}\) m²`; },
      },
      {
        id: 'fe-i04', titolo: 'Acqua calda sanitaria e frazione solare', tipo: 'Solare termico',
        genera() { return { p: rnd(2, 6, 1), l: scegli([40, 50, 60]), ti: scegli([10, 12, 15]), tu: scegli([45, 50, 55]), A: rnd(2, 6, 1), q: rnd(400, 700, 50) }; },
        testo: v => r`${v.p} persone, ${v.l} L/persona al giorno; acqua da ${v.ti} a ${v.tu} °C. Collettori da ${v.A} m² che rendono ${v.q} kWh/m² all'anno. Calcola il fabbisogno annuo e la frazione solare (in %).`,
        risposte: v => { const Q = Qacs(v.p * v.l, v.tu - v.ti); return [
          { nome: 'Fabbisogno', unita: 'kWh/anno', calc: () => Q },
          { nome: 'Frazione solare', unita: '%', calc: () => v.A * v.q / Q * 100 },
        ]; },
        soluzione: v => { const V = v.p * v.l * 365, Q = Qacs(v.p * v.l, v.tu - v.ti); return r`\(V = ${v.p}\cdot${v.l}\cdot365 = ${fmt(V, 0)}\) L/anno<br>\(Q = ${fmt(V, 0)}\cdot4{,}186\cdot${v.tu - v.ti}/3600 = ${fmt(Q, 1)}\) kWh/anno<br>\(Q_{sol} = ${v.A}\cdot${v.q} = ${v.A * v.q}\) kWh ⇒ \(f = ${fmt(v.A * v.q / Q * 100, 1)}\%\)`; },
      },
      {
        id: 'fe-i05', titolo: 'Altezza del sole e durata del giorno', tipo: 'Geometria solare',
        genera() { return { phi: rnd(36, 47, 0.5), sol: scegli(['estate', 'inverno']) }; },
        testo: v => r`Località a latitudine ${fmt(v.phi)}° Nord, solstizio d'${v.sol} (\(\delta = ${v.sol === 'estate' ? '+' : '−'}23{,}5°\)). Calcola l'altezza solare a mezzogiorno e la durata del giorno.`,
        risposte: v => { const d = v.sol === 'estate' ? 23.5 : -23.5, ws = deg(Math.acos(-Math.tan(rad(v.phi)) * Math.tan(rad(d)))); return [
          { nome: 'Altezza solare', unita: '°', calc: () => 90 - v.phi + d },
          { nome: 'Durata del giorno', unita: 'h', calc: () => 2 * ws / 15 },
        ]; },
        soluzione: v => { const d = v.sol === 'estate' ? 23.5 : -23.5, ws = deg(Math.acos(-Math.tan(rad(v.phi)) * Math.tan(rad(d)))); return r`\(\beta = 90 - ${fmt(v.phi)} ${d > 0 ? '+' : '-'} 23{,}5 = ${fmt(90 - v.phi + d, 1)}°\)<br>\(\omega_s = \arccos(-\tan${fmt(v.phi)}°\cdot\tan(${fmt(d)}°)) = ${fmt(ws, 1)}°\)<br>\(D = 2\cdot${fmt(ws, 1)}/15 = ${fmt(2 * ws / 15, 2)}\) h`; },
      },
      {
        id: 'fe-i06', titolo: 'Potenza di un mini eolico', tipo: 'Eolico',
        genera() { return { k: scegli([0.12, 0.15, 0.17]), D: rnd(2, 10, 1), v: rnd(3, 12, 1) }; },
        testo: v => r`Turbina ad asse orizzontale con rotore di ${v.D} m, \(k = ${fmt(v.k)}\), vento a ${v.v} m/s. Calcola la potenza elettrica e quella con il vento a velocità doppia.`,
        risposte: v => [
          { nome: 'Potenza', unita: 'W', calc: () => v.k * v.D * v.D * v.v ** 3 },
          { nome: 'Potenza con vento doppio', unita: 'W', calc: () => v.k * v.D * v.D * (2 * v.v) ** 3 },
        ],
        soluzione: v => r`\(P = ${fmt(v.k)}\cdot${v.D}^2\cdot${v.v}^3 = ${fmt(v.k * v.D * v.D * v.v ** 3, 0)}\) W<br>Con il doppio della velocità la potenza è \(2^3 = 8\) volte: ${fmt(8 * v.k * v.D * v.D * v.v ** 3, 0)} W.`,
      },
    ],

    quiz: [
      { id: 'fe-q01', d: 'L\'irradianza si misura in:', o: ['W/m²', 'kWh/m²', 'MJ', 'lux'], c: 0, s: 'È una potenza per unità di superficie; l\'irradiazione è un\'energia.' },
      { id: 'fe-q02', d: 'L\'azimut solare si misura a partire da:', o: ['Sud, positivo verso Est', 'Nord, positivo verso Est', 'Est, positivo verso Sud', 'lo zenit'], c: 0, s: 'Nel pomeriggio è quindi negativo.' },
      { id: 'fe-q03', d: 'A Milano l\'orientamento che massimizza l\'energia annua captata è:', o: ['Sud, inclinazione di circa 30°', 'Sud, verticale', 'Est, orizzontale', 'Nord, 30°'], c: 0, s: 'Circa 1440 kWh/m² anno.' },
      { id: 'fe-q04', d: 'Le condizioni STC sono:', o: ['1000 W/m², 25 °C, AM1,5', '1370 W/m², 0 °C, AM0', '800 W/m², 20 °C, AM1', '1000 W/m², 45 °C, AM2'], c: 0, s: 'Servono a confrontare moduli diversi.' },
      { id: 'fe-q05', d: 'Il performance ratio di un impianto fotovoltaico vale tipicamente:', o: ['0,75-0,8', '0,15-0,2', '0,95-1', '1,2-1,5'], c: 0, s: 'Perdite di sistema circa del 20%.' },
      { id: 'fe-q06', d: 'Se la temperatura del modulo fotovoltaico aumenta, il rendimento:', o: ['diminuisce', 'aumenta', 'non cambia', 'raddoppia'], c: 0, s: 'Per questo il modulo deve poter smaltire calore.' },
      { id: 'fe-q07', d: 'Per il D.Lgs 199/2021 un edificio nuovo deve avere un fotovoltaico di almeno:', o: ['0,05 kW per m² di impronta a terra', '1 kW per alloggio', '0,05 kW per m² di superficie utile', '3 kW sempre'], c: 0, s: '5 kW ogni 100 m² di pianta al suolo; 0,025 per gli esistenti.' },
      { id: 'fe-q08', d: 'La grid parity è raggiunta quando:', o: ['il kWh rinnovabile costa quanto quello convenzionale', 'gli incentivi finiscono', 'l\'impianto si ripaga in un anno', 'la rete accetta tutta l\'energia'], c: 0, s: 'Lato produttore o lato consumatore (bolletta).' },
      { id: 'fe-q09', d: 'L\'energy payback time di un modulo fotovoltaico attuale è circa:', o: ['1 anno', '10 anni', '25 anni', 'non si ripaga mai'], c: 0, s: 'Tempo per restituire l\'energia spesa a produrlo.' },
      { id: 'fe-q10', d: 'Un impianto solare termico si dimensiona di solito per coprire:', o: ['il 60-70% del fabbisogno di ACS', 'il 100%', 'il 20%', 'il 150%'], c: 0, s: 'Coprire tutto darebbe grandi eccessi d\'estate.' },
      { id: 'fe-q11', d: 'Nel Nord Italia, regola di massima per i collettori solari termici:', o: ['1 m² per persona, 50 L di accumulo per m²', '5 m² per persona', '1 m² per famiglia', '200 L per m²'], c: 0, s: '4 m² e 200 L per 4 persone.' },
      { id: 'fe-q12', d: 'Il solar cooling produce freddo con:', o: ['una macchina ad assorbimento alimentata da acqua calda solare', 'moduli fotovoltaici e un condizionatore', 'il vento', 'il terreno'], c: 0, s: 'Il fabbisogno di freddo coincide con il massimo sole.' },
      { id: 'fe-q13', d: 'La geotermia a bassa entalpia sfrutta:', o: ['i primi 200 m di terreno con pompe di calore', 'vapore ad alta temperatura per fare elettricità', 'i vulcani', 'la falda a 2000 m'], c: 0, s: 'Il terreno ha temperatura quasi costante.' },
      { id: 'fe-q14', d: 'Il gradiente geotermico medio è circa:', o: ['2,5-3 °C ogni 100 m', '1 °C ogni km', '10 °C ogni 10 m', '25 °C ogni 100 m'], c: 0, s: 'A 2000 m circa 60-75 °C.' },
      { id: 'fe-q15', d: 'Se la velocità del vento raddoppia, la potenza di un generatore eolico:', o: ['diventa circa 8 volte', 'raddoppia', 'quadruplica', 'resta uguale'], c: 0, s: 'P = k D² v³.' },
      { id: 'fe-q16', d: 'Quale di queste rinnovabili è programmabile?', o: ['le biomasse', 'il fotovoltaico', 'l\'eolico', 'il solare termico'], c: 0, s: 'Il combustibile si può stoccare e usare quando serve.' },
      { id: 'fe-q17', d: 'Una superficie verticale, rispetto a una orizzontale, riceve:', o: ['più radiazione riflessa dal terreno', 'più radiazione diffusa dal cielo', 'nessuna radiazione riflessa', 'la stessa diretta'], c: 0, s: 'Vede metà terreno: (1 − cos 90°)/2 = 0,5.' },
      { id: 'fe-q18', d: 'L\'inverter serve a:', o: ['trasformare la corrente continua in alternata', 'accumulare energia', 'raffreddare i moduli', 'orientare i pannelli'], c: 0, s: 'Rende l\'energia compatibile con la rete.' },
    ],

    aperte: [
      {
        id: 'fe-a01', d: 'Descrivi un impianto fotovoltaico: componenti, funzionamento e calcolo della producibilità.',
        punti: ['Effetto fotovoltaico nei semiconduttori', 'Cella, modulo, stringhe, generatore, inverter', 'Condizioni STC e Wp', 'Effetto della temperatura', 'E = P · PR · H / G_STC, PR 0,75-0,8', 'Esposizione ottimale Sud 30°, ombre', 'Connesso alla rete o isolato'],
        modello: r`<p>Il fotovoltaico converte direttamente la radiazione solare in elettricità grazie all'<b>effetto fotovoltaico</b>: i fotoni mettono in moto gli elettroni di un semiconduttore, di solito silicio. La <b>cella</b> è un sottile strato di semiconduttore con trattamento antiriflesso e contatti; più celle formano il <b>modulo</b> (vetro e alluminio), più moduli collegati in stringhe formano il <b>generatore</b>; l'<b>inverter</b> converte la corrente continua in alternata. La potenza nominale (di picco, Wp) è quella in condizioni <b>STC</b>: 1000 W/m², 25 °C, AM1,5. Il rendimento cala con la temperatura, quindi i moduli vanno ventilati. L'energia annua si stima con \(E = P_{PV}\cdot PR\cdot H/G_{STC}\), dove \(H\) è l'irradiazione annua sul piano dei moduli e il performance ratio (0,75-0,8) riassume le perdite (riflessioni, temperatura, cavi, inverter). In Italia 1 kWp produce circa 1000-1300 kWh/anno; il massimo si ha a Sud con circa 30° di inclinazione e senza ombre. L'impianto può essere connesso alla rete o isolato con batterie.</p>`,
      },
      {
        id: 'fe-a02', d: 'Come si calcola l\'irradianza totale su una superficie inclinata? Commenta i termini.',
        punti: ['Diretta I_b R_b', 'Diffusa I_d (1 + cos β)/2: fattore di vista del cielo', 'Riflessa ρ (I_b + I_d)(1 − cos β)/2: fattore di vista del terreno, albedo', 'Casi β = 0 e β = 90°', 'Irradiazione = irradianza per tempo'],
        modello: r`<p>L'irradianza su una superficie inclinata di \(\beta\) è la somma di tre termini: \(I_t = I_b R_b + I_d \frac{1+\cos\beta}{2} + \rho (I_b + I_d)\frac{1-\cos\beta}{2}\). Il primo è la <b>diretta</b>: quella misurata sull'orizzontale moltiplicata per \(R_b\), rapporto tra la diretta sul piano inclinato e quella sull'orizzontale, che dipende dalla posizione del sole. Il secondo è la <b>diffusa</b>, pesata con la frazione di cielo che la superficie vede. Il terzo è la <b>riflessa</b> dal terreno, proporzionale alla radiazione globale e all'albedo \(\rho\), pesata con la frazione di terreno vista. Per una superficie orizzontale la riflessa è nulla e la diffusa è intera; per una verticale diffusa e riflessa contano per metà. Moltiplicando l'irradianza per il tempo (o sommando ora per ora) si ottiene l'<b>irradiazione</b>, in kWh/m², che serve per i calcoli energetici.</p>`,
      },
      {
        id: 'fe-a03', d: 'Solare termico: tipi di collettore, componenti dell\'impianto e criteri di dimensionamento.',
        punti: ['Piani vetrati, non vetrati, sottovuoto', 'Accumulo con scambiatore, circolatori, centralina, tubi coibentati', 'Q = ρVcΔT, f = Q_sol/Q_fab, f-chart', 'Copertura 60-70%, 1 m²/persona, 50 L/m²', 'Costi e confronto con altre soluzioni', 'Solar cooling'],
        modello: r`<p>Il collettore solare converte la radiazione in calore ceduto a un fluido termovettore. Esistono collettori <b>piani vetrati</b>, che sfruttano l'effetto serra, <b>non vetrati</b>, semplici ed economici (ad esempio per le piscine), e <b>sottovuoto</b>, dove il vuoto tra due tubi di vetro elimina la convezione e riduce le perdite. Poiché il sole non coincide con l'uso, l'impianto richiede un <b>serbatoio di accumulo</b> con scambiatore, tubazioni coibentate, circolatori e una centralina che fa circolare il fluido quando il collettore è più caldo del serbatoio. Il fabbisogno di ACS è \(Q = \rho V c \Delta T\); la frazione solare \(f = Q_{sol}/Q_{fab}\) si calcola con il metodo f-chart. Di solito si copre il 60-70% del fabbisogno, per non avere eccessi d'estate: al Nord circa 1 m² di collettore per persona e 50 L di accumulo per m². Il costo del calore solare (0,065-0,09 €/kWh) è inferiore a quello di caldaia a gas e boiler elettrico. Con una macchina ad assorbimento si può produrre anche freddo (solar cooling).</p>`,
      },
      {
        id: 'fe-a04', d: 'Definisci grid parity e LCOE e spiega perché oggi conviene il fotovoltaico.',
        punti: ['Grid parity (Hoffmann): costo kWh PV = costo convenzionale, lato produttore o consumatore', 'LCOE: costi attualizzati sull\'intera vita / energia prodotta, senza incentivi', 'PV ed eolico hanno il LCOE più basso', 'Esempio 3 kWp: 6000 €, 0,12 €/kWh contro 0,30-0,40', 'Scalabilità, durata 30 anni, EPBT 1 anno'],
        modello: r`<p>La <b>grid parity</b> è la condizione in cui il kWh prodotto da fotovoltaico costa quanto quello delle fonti convenzionali, dal lato del produttore, oppure quanto il prezzo pagato in bolletta, dal lato di chi autoproduce. Per verificarla si usa il <b>LCOE</b>: il costo di un kWh calcolato su tutta la vita dell'impianto (costruzione, gestione, manutenzione, smantellamento), cioè i costi attualizzati divisi per l'energia prodotta, indipendente dagli incentivi. Oggi fotovoltaico ed eolico hanno il LCOE più basso. Un impianto domestico da 3 kWp costa circa 6000 € e su 25 anni produce a circa 0,12 €/kWh, contro 0,30-0,40 €/kWh prelevati dalla rete. In più i moduli durano 30 anni e oltre, restituiscono l'energia spesa per produrli in circa un anno, sono riciclabili e l'impianto è scalabile: si può fare anche piccolo e integrato nell'edificio.</p>`,
      },
      {
        id: 'fe-a05', d: 'Che cosa sono la geotermia a bassa entalpia e le pompe di calore? Quali sorgenti si usano?',
        punti: ['Gradiente geotermico, alta e bassa entalpia', 'Terreno a temperatura stabile', 'Sonde verticali, orizzontali, pozzi (circuito aperto)', 'Pompa di calore: ciclo frigorifero inverso, fino a 4 kWh termici per 1 elettrico', 'Efficienza cala con la differenza di temperatura', 'Sorgenti aria, terreno, acqua; Milano contro Palermo'],
        modello: r`<p>La temperatura del sottosuolo cresce in media di 2,5-3 °C ogni 100 m. L'<b>alta entalpia</b> (temperature elevate, es. Islanda) serve a produrre elettricità; la <b>bassa entalpia</b> sfrutta i primi 200 m di terreno, che per inerzia ha una temperatura quasi costante tutto l'anno, per riscaldare d'inverno e raffrescare d'estate. Lo scambio avviene con sonde verticali o orizzontali in circuito chiuso, oppure con pozzi di prelievo e reimmissione dell'acqua di falda (circuito aperto). Il calore del terreno è a temperatura troppo bassa per essere usato direttamente: serve una <b>pompa di calore</b>, che come un frigorifero al contrario sposta calore da una sorgente fredda a una calda spendendo lavoro. Può dare fino a circa 4 kWh di calore per 1 kWh elettrico, contro 1 kWh di uno scaldabagno elettrico; l'efficienza cala quando aumenta la differenza di temperatura tra sorgente e utenza. Le sorgenti possono essere aria, terreno, acqua o calore di scarto: a Milano conviene il terreno o la falda, a Palermo basta l'aria.</p>`,
      },
    ],

    flashcard: [
      { id: 'fe-c01', f: 'Irradianza e irradiazione', r: 'I [W/m²] potenza istantanea · H [kWh/m²] energia in un periodo' },
      { id: 'fe-c02', f: 'Irradianza su piano inclinato', r: r`\(I_bR_b + I_d\frac{1+\cos\beta}{2} + \rho(I_b + I_d)\frac{1-\cos\beta}{2}\)` },
      { id: 'fe-c03', f: 'Altezza solare a mezzogiorno', r: r`\((90° - \varphi) \pm 23{,}5°\); Milano 68° e 21°` },
      { id: 'fe-c04', f: 'Durata del giorno', r: r`\(D = 2\omega_s/15\), \(\omega_s = \arccos(-\tan\varphi\tan\delta)\)` },
      { id: 'fe-c05', f: 'Condizioni STC', r: '1000 W/m², 25 °C, AM1,5' },
      { id: 'fe-c06', f: 'Producibilità fotovoltaica', r: r`\(E = P\cdot PR\cdot H/(1\ \text{kW/m}^2)\), PR ≈ 0,75-0,8` },
      { id: 'fe-c07', f: 'Obbligo FV nuovi edifici', r: 'P = 0,05 · S (impronta a terra); 0,025 esistenti' },
      { id: 'fe-c08', f: 'Ordine di grandezza FV', r: '1 kWp ≈ 1000-1300 kWh/anno; casa 3000 kWh → circa 3 kWp, 15-25 m²' },
      { id: 'fe-c09', f: 'Frazione solare', r: r`\(f = Q_{sol}/Q_{fab}\), ideale 60-70%` },
      { id: 'fe-c10', f: 'Regola del solare termico', r: '1 m² per persona · 50 L di accumulo per m²' },
      { id: 'fe-c11', f: 'Energia per ACS', r: r`\(Q = V\cdot4{,}186\cdot\Delta T\) kJ, diviso 3600 per i kWh` },
      { id: 'fe-c12', f: 'Mini eolico', r: r`\(P = k D^2 v^3\), k = 0,12-0,17` },
      { id: 'fe-c13', f: 'Gradiente geotermico', r: '2,5-3 °C ogni 100 m' },
      { id: 'fe-c14', f: 'LCOE', r: 'Costi attualizzati su tutta la vita / energia prodotta' },
    ],
  };
})();
