// Elenco degli argomenti del corso, nell'ordine delle lezioni.
// "pronto: false" = argomento non ancora scritto: compare nella home come "in preparazione".
// Il contenuto vero di ogni argomento sta in data/<id>.js
// "fonte": pagine della dispensa Maroni-Lobosco ed esercitazioni di De Francesco.
FT.argomenti = [
  { id: 'concetti',     icona: '⚡', titolo: 'Concetti fondamentali',        descrizione: 'Unità di misura, energia e potenza, energia primaria, calore e temperatura.', fonte: 'Dispensa pp. 2-10 · Esercitazione 1.1' },
  { id: 'normativa',    icona: '📜', titolo: 'Quadro normativo',             descrizione: 'Requisiti minimi, tipi di intervento, verifiche, APE, obbligo di fotovoltaico.', fonte: 'Dispensa pp. 11-26 · Esercitazione 1.2' },
  { id: 'termodinamica',icona: '🔥', titolo: 'Termodinamica',                descrizione: 'Calore sensibile e latente, miscele, ciclo di Carnot, COP ed EER.', fonte: 'Dispensa pp. 27-42 · Esercitazione 2' },
  { id: 'trasmissione', icona: '🧱', titolo: 'Trasmissione del calore',      descrizione: 'Conduzione, convezione, irraggiamento, adduzione e trasmittanza U.', fonte: 'Dispensa pp. 43-55 · Esercitazione 3' },
  { id: 'involucro',    icona: '🪟', titolo: 'Involucro opaco e trasparente', descrizione: 'Ponti termici, massa e sfasamento, vetri, fattore solare, serramenti, schermature.', fonte: 'Dispensa pp. 56-59 e 66-72 · Esercitazione 4' },
  { id: 'bilancio',     icona: '🏠', titolo: 'Bilancio termico dell\'edificio', descrizione: 'Clima e gradi giorno, dispersioni, apporti solari e interni, fabbisogno di energia.', fonte: 'Dispensa pp. 73-86 · Esercitazioni 5 e 5.1' },
  { id: 'psicrometria', icona: '💧', titolo: 'Psicrometria e condensa',      descrizione: 'Aria umida, diagramma psicrometrico, condensa superficiale, metodo di Glaser.', fonte: 'Dispensa pp. 87-104 · Esercitazione 6' },
  { id: 'benessere',    icona: '🌡️', titolo: 'Benessere termoigrometrico',   descrizione: 'Bilancio del corpo umano, temperatura operante, PMV e PPD, comfort adattivo.', fonte: 'Dispensa pp. 105-117 · solo teoria' },
  { id: 'fer',          icona: '☀️', titolo: 'Fonti rinnovabili',            descrizione: 'Geometria e radiazione solare, fotovoltaico, solare termico, geotermia, eolico.', fonte: 'Dispensa pp. 60-66 e 118-134 · Esercitazione 7' },
  { id: 'impianti',     icona: '⚙️', titolo: 'Impianti tecnici',             descrizione: 'Rendimenti, energia primaria, caldaie e pompe di calore, terminali, ventilazione.', fonte: 'Dispensa pp. 135-145 · Esercitazione 8' },
  { id: 'illuminotecnica', icona: '💡', titolo: 'Illuminotecnica',           descrizione: 'Grandezze fotometriche, legge di Lambert, temperatura di colore, metodo del flusso totale.', fonte: 'Dispensa pp. 146-158 · Esercitazione 9' },
];
