// Progressi di chi usa il sito, salvati nel browser (localStorage).
// Ogni persona ha i suoi, sul suo dispositivo. Per spostarli: codice di backup.
(function () {
  const CHIAVE = 'bio-progressi-v1';

  const vuoto = () => ({
    nome: '',
    svolti: {},        // id -> true quando hai visto tutti i passi
    interattivi: {},   // id -> { tentativi, giusti }
    quiz: {},          // id -> { tentativi, giusti, ultima: true/false }
    completa: {},      // id -> come quiz
    simulazioni: [],   // { quando, giuste, errate, vuote, voto }
    aperte: {},        // id -> 0 (non la sapevo) | 1 (in parte) | 2 (la sapevo)
    flashcard: {},     // id -> { scatola: 0..4, quando: timestamp }
    visite: {},        // argomento -> timestamp ultima visita
  });

  function carica() {
    try {
      const dati = JSON.parse(localStorage.getItem(CHIAVE));
      return Object.assign(vuoto(), dati || {});
    } catch (e) {
      return vuoto();
    }
  }

  let stato = carica();
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) { /* memoria piena o modalità privata */ } };

  const P = {
    get dati() { return stato; },
    get nome() { return stato.nome; },
    set nome(n) { stato.nome = String(n || '').slice(0, 40); salva(); },

    visita(arg) { stato.visite[arg] = Date.now(); salva(); },
    segnaSvolto(id) { stato.svolti[id] = true; salva(); },
    registraInterattivo(id, ok) {
      const s = stato.interattivi[id] || { tentativi: 0, giusti: 0 };
      s.tentativi++; if (ok) s.giusti++;
      stato.interattivi[id] = s; salva();
    },
    registraQuiz(id, ok) {
      const s = stato.quiz[id] || { tentativi: 0, giusti: 0 };
      s.tentativi++; if (ok) s.giusti++; s.ultima = ok;
      stato.quiz[id] = s; salva();
    },
    registraCompleta(id, ok) {
      const s = stato.completa[id] || { tentativi: 0, giusti: 0 };
      s.tentativi++; if (ok) s.giusti++; s.ultima = ok;
      stato.completa[id] = s; salva();
    },
    // "Era giusta": chi risponde con un sinonimo può correggere l'esito appena registrato
    correggiCompleta(id) { const s = stato.completa[id]; if (s && !s.ultima) { s.giusti++; s.ultima = true; salva(); } },
    registraSimulazione(r) { stato.simulazioni.push(r); stato.simulazioni = stato.simulazioni.slice(-50); salva(); },
    votaAperta(id, voto) { stato.aperte[id] = voto; salva(); },
    // Flashcard con il sistema "a scatole" (Leitner): giusta -> scatola successiva,
    // sbagliata -> si torna alla scatola 0, così le carte difficili tornano più spesso.
    rispostaFlashcard(id, ok) {
      const s = stato.flashcard[id] || { scatola: 0 };
      s.scatola = ok ? Math.min(4, s.scatola + 1) : 0;
      s.quando = Date.now();
      stato.flashcard[id] = s; salva();
    },
    scatola(id) { return (stato.flashcard[id] || { scatola: 0 }).scatola; },

    // Avanzamento di un argomento, per modalità e totale (0..1).
    // "Fatto" significa: svolto visto fino in fondo, interattivo risolto almeno una volta,
    // quiz con ultima risposta giusta, domanda aperta "la sapevo" o "in parte",
    // flashcard arrivata almeno alla scatola 3.
    avanzamento(c) {
      if (!c) return { totale: 0, modi: {} };
      const conta = (lista, fatto) => {
        const n = (lista || []).length;
        const f = (lista || []).filter(x => fatto(x.id)).length;
        return { n, f, p: n ? f / n : 0 };
      };
      const modi = {
        svolti: conta(c.svolti, id => stato.svolti[id]),
        interattivi: conta(c.interattivi, id => (stato.interattivi[id] || {}).giusti > 0),
        quiz: conta(c.quiz, id => (stato.quiz[id] || {}).ultima === true),
        completa: conta(c.completa, id => (stato.completa[id] || {}).ultima === true),
        aperte: conta(c.aperte, id => (stato.aperte[id] ?? -1) >= 1),
        flashcard: conta(c.carte, id => P.scatola(id) >= 3),
      };
      let n = 0, f = 0;
      for (const m of Object.values(modi)) { n += m.n; f += m.f; }
      return { totale: n ? f / n : 0, modi };
    },

    // Backup: i progressi diventano un testo da copiare e incollare altrove.
    esporta() {
      const json = JSON.stringify(stato);
      return 'BIO1-' + btoa(unescape(encodeURIComponent(json)));
    },
    importa(codice) {
      const c = String(codice || '').trim();
      if (!c.startsWith('BIO1-')) throw new Error('Il codice deve iniziare con BIO1-');
      const dati = JSON.parse(decodeURIComponent(escape(atob(c.slice(5)))));
      if (typeof dati !== 'object' || !dati) throw new Error('Codice non valido');
      stato = Object.assign(vuoto(), dati);
      salva();
    },
    azzera() { stato = vuoto(); salva(); },
  };

  window.Progressi = P;
})();
