// Completamento e simulazione d'esame.
// Formato (Decreto Direttoriale MUR 249 del 13/7/2026): 31 domande, 21 a scelta multipla e
// 10 a completamento, 50 minuti. Giusta +1, sbagliata -0,1, non data 0. 31 punti = 30 e lode.
(function () {
  const { mescola, escape, completaOk, fmt } = BIO.util;
  const buco = d => d.replace('____', '<span class="buco"></span>');

  // ------------------------------------------------------------------ COMPLETAMENTO
  BIO.modalita.completa = function (box, c) {
    const tutte = c.completa || [];
    const daRipassare = () => tutte.filter(q => (Progressi.dati.completa[q.id] || {}).ultima !== true);

    function inizio() {
      const n = daRipassare().length;
      box.innerHTML = `
        <div class="pannello centro">
          <h3>Completamento</h3>
          <p class="tenue">${tutte.length} frasi. Scrivi il termine mancante: maiuscole, accenti e articoli non contano, l'ortografia sì.</p>
          <div class="scelte">
            <button class="btn primario" data-m="tutte">Tutte, in ordine casuale</button>
            <button class="btn" data-m="ripasso" ${n ? '' : 'disabled'}>Solo sbagliate o mai fatte (${n})</button>
          </div>
        </div>`;
      box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => avvia(mescola(b.dataset.m === 'ripasso' ? daRipassare() : tutte)));
    }

    function avvia(lista) {
      let i = 0, giuste = 0;
      function domanda() {
        if (i >= lista.length) {
          box.innerHTML = `<div class="pannello centro"><div class="punteggio ${giuste / lista.length >= .8 ? 'ok' : giuste / lista.length >= .5 ? 'medio' : 'ko'}">${giuste}/${lista.length}</div><div class="scelte"><button class="btn primario">Ricomincia</button></div></div>`;
          box.querySelector('button').onclick = inizio;
          return;
        }
        const q = lista[i];
        box.innerHTML = `
          <div class="pannello">
            <div class="barra-quiz"><span>Frase ${i + 1} di ${lista.length}</span><span>✔ ${giuste}</span></div>
            <div class="progresso sottile"><div style="width:${(i / lista.length) * 100}%"></div></div>
            <p class="domanda">${buco(q.d)}</p>
            <form class="riga-risposta"><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="La tua risposta" aria-label="La tua risposta"><button class="btn primario">Controlla</button></form>
            <div class="spiegazione" hidden></div>
            <div class="azioni" hidden><button class="btn primario avanti">Avanti →</button><button class="btn era-giusta" hidden>Ho scritto un sinonimo valido</button></div>
          </div>`;
        const inp = box.querySelector('input'); inp.focus();
        box.querySelector('form').onsubmit = e => {
          e.preventDefault();
          if (inp.disabled) return;
          const ok = completaOk(inp.value, q.r);
          Progressi.registraCompleta(q.id, ok);
          if (ok) giuste++;
          inp.disabled = true;
          box.querySelector('form button').hidden = true;
          const sp = box.querySelector('.spiegazione');
          sp.hidden = false;
          sp.className = 'spiegazione ' + (ok ? 'ok' : 'ko');
          sp.innerHTML = `<b>${ok ? 'Giusto!' : 'Risposta: ' + q.r[0] + '.'}</b> ${q.s || ''}`;
          box.querySelector('.azioni').hidden = false;
          const eg = box.querySelector('.era-giusta');
          eg.hidden = ok || !inp.value.trim();
          eg.onclick = () => { Progressi.correggiCompleta(q.id); giuste++; i++; domanda(); };
          box.querySelector('.avanti').onclick = () => { i++; domanda(); };
          box.querySelector('.avanti').focus();
        };
      }
      domanda();
    }
    inizio();
  };

  // ------------------------------------------------------------------ SIMULAZIONE
  // Pesca "quante" domande distribuendole tra le unità in proporzione ai CFU (metodo dei resti più alti)
  BIO.pesca = function (chiave, quante) {
    const unita = Object.keys(BIO.cfu), tot = unita.reduce((s, u) => s + BIO.cfu[u], 0);
    const quote = unita.map(u => ({ u, q: quante * BIO.cfu[u] / tot }));
    quote.forEach(x => { x.n = Math.floor(x.q); });
    let resto = quante - quote.reduce((s, x) => s + x.n, 0);
    mescola(quote).sort((a, b) => (b.q - b.n) - (a.q - a.n)).slice(0, resto).forEach(x => x.n++);
    return quote.flatMap(({ u, n }) => {
      const banca = BIO.argomenti.filter(a => a.unita === +u).flatMap(a => (BIO.contenuti[a.id][chiave] || []).map(q => ({ ...q, arg: a })));
      return mescola(banca).slice(0, n);
    });
  };
  const inTrentesimi = p => p >= 31 ? '30 e lode' : `${fmt(Math.max(0, p), 1)}/30`;

  BIO.storicoSimulazioni = function () {
    const s = Progressi.dati.simulazioni;
    if (!s.length) return '';
    return `<div class="pannello"><h3>⏱️ Le tue simulazioni</h3><table class="tab"><tr><th>Quando</th><th>Voto</th><th>Giuste</th><th>Sbagliate</th><th>Vuote</th></tr>
      ${s.slice(-10).reverse().map(r => `<tr><td>${new Date(r.quando).toLocaleString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td><b>${inTrentesimi(r.voto)}</b></td><td>${r.giuste}</td><td>${r.errate}</td><td>${r.vuote}</td></tr>`).join('')}</table></div>`;
  };

  let orologio = null;
  window.addEventListener('hashchange', () => clearInterval(orologio));

  BIO.simulazione = function (app) {
    clearInterval(orologio);
    app.innerHTML = `
      <a class="indietro" href="#/">← Home</a>
      <h1>⏱️ Simulazione d'esame</h1>
      <div class="pannello">
        <p>Stesso formato dell'appello 2026/27: <b>31 domande in 50 minuti</b>, 21 a scelta multipla (5 opzioni) e 10 a completamento.</p>
        <ul><li>risposta giusta <b>+1</b></li><li>risposta sbagliata <b>−0,1</b></li><li>non data <b>0</b></li><li>si passa con <b>18</b>; 31 su 31 vale 30 e lode</li></ul>
        <p class="nota">La penalità è piccola. Tirare a caso tra 5 opzioni rende in media 1/5 · 1 − 4/5 · 0,1 = <b>+0,12</b> punti: nella scelta multipla conviene sempre rispondere. Nel completamento, rispondi se hai più di 1 probabilità su 11 di azzeccarla.</p>
        <p class="tenue">Le domande sono scritte per questo sito, non sono quesiti ufficiali. Se esci dalla pagina la prova si perde.</p>
        <div class="azioni"><button class="btn primario">Inizia</button></div>
      </div>
      ${BIO.storicoSimulazioni()}`;
    app.querySelector('button').onclick = () => prova(app);
  };

  function prova(app) {
    const quiz = mescola(BIO.pesca('quiz', 21)).map(q => ({ ...q, ordine: mescola(q.o.map((testo, k) => ({ testo, giusta: k === 0 }))) }));
    const compl = mescola(BIO.pesca('completa', 10));
    const risp = {};
    const fineA = Date.now() + 50 * 60 * 1000;
    app.innerHTML = `
      <div class="sim-barra"><span>Risposte: <b class="date">0</b>/31</span><span>⏳ <b class="tempo">50:00</b></span><button class="btn piccolo primario consegna">Consegna</button></div>
      ${quiz.map((q, i) => `<div class="pannello" data-q="${q.id}"><div class="barra-quiz"><span>Domanda ${i + 1}</span></div><p class="domanda">${q.d}</p>
        <div class="opzioni">${q.ordine.map((o, k) => `<button class="opzione" data-k="${k}"><span class="lettera">${'ABCDE'[k]}</span><span>${o.testo}</span></button>`).join('')}</div></div>`).join('')}
      <h2 class="titolo-sezione">Completamento</h2>
      ${compl.map((q, i) => `<div class="pannello" data-q="${q.id}"><div class="barra-quiz"><span>Domanda ${22 + i}</span></div><p class="domanda">${buco(q.d)}</p>
        <div class="riga-risposta"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Risposta ${22 + i}"></div></div>`).join('')}
      <div class="azioni"><button class="btn primario consegna">Consegna</button></div>`;
    window.scrollTo(0, 0);
    const conta = () => { app.querySelector('.date').textContent = Object.keys(risp).length; };
    quiz.forEach(q => {
      const p = app.querySelector(`[data-q="${q.id}"]`);
      p.querySelectorAll('.opzione').forEach(b => b.onclick = () => {
        const gia = risp[q.id] === +b.dataset.k; // secondo clic = lascio in bianco
        p.querySelectorAll('.opzione').forEach(x => x.classList.remove('scelta'));
        if (gia) delete risp[q.id]; else { risp[q.id] = +b.dataset.k; b.classList.add('scelta'); }
        conta();
      });
    });
    compl.forEach(q => {
      app.querySelector(`[data-q="${q.id}"] input`).oninput = e => { if (e.target.value.trim()) risp[q.id] = e.target.value; else delete risp[q.id]; conta(); };
    });
    const tempo = () => {
      const s = Math.max(0, Math.round((fineA - Date.now()) / 1000));
      app.querySelector('.tempo').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      if (!s) consegna();
    };
    clearInterval(orologio); orologio = setInterval(tempo, 1000);
    app.querySelectorAll('.consegna').forEach(b => b.onclick = () => {
      const v = 31 - Object.keys(risp).length;
      if (!v || confirm(`Hai lasciato ${v} risposte in bianco. Consegni lo stesso?`)) consegna();
    });

    function consegna() {
      clearInterval(orologio);
      let giuste = 0, errate = 0, vuote = 0;
      const perUnita = {};
      const esito = (q, tipo) => {
        const data = q.id in risp;
        const ok = data && (tipo === 'quiz' ? q.ordine[risp[q.id]].giusta : completaOk(risp[q.id], q.r));
        if (!data) vuote++; else if (ok) giuste++; else errate++;
        if (data) Progressi[tipo === 'quiz' ? 'registraQuiz' : 'registraCompleta'](q.id, ok);
        const u = perUnita[q.arg.unita] = perUnita[q.arg.unita] || { n: 0, ok: 0 }; u.n++; if (ok) u.ok++;
        const tua = !data ? '<i>in bianco</i>' : tipo === 'quiz' ? q.ordine[risp[q.id]].testo : escape(risp[q.id]);
        return `<div class="pannello"><span class="tag">${q.arg.titolo}</span><p class="domanda">${ok ? '✅' : data ? '❌' : '⬜'} ${tipo === 'quiz' ? q.d : buco(q.d)}</p>
          ${ok ? '' : `<p>La tua risposta: ${tua}</p>`}<p>Risposta giusta: <b>${tipo === 'quiz' ? q.o[0] : q.r[0]}</b></p>
          <p class="tenue">${q.s || ''} <a href="#/arg/${q.arg.id}/teoria">Ripassa</a></p></div>`;
      };
      const corr = quiz.map(q => esito(q, 'quiz')).join('') + compl.map(q => esito(q, 'completa')).join('');
      const voto = Math.round((giuste - errate * 0.1) * 10) / 10;
      Progressi.registraSimulazione({ quando: Date.now(), giuste, errate, vuote, voto });
      app.innerHTML = `
        <a class="indietro" href="#/">← Home</a>
        <div class="pannello centro"><div class="punteggio ${voto >= 24 ? 'ok' : voto >= 18 ? 'medio' : 'ko'}">${inTrentesimi(voto)}</div>
          <p><b>${voto >= 18 ? 'Prova superata' : 'Prova non superata'}</b> · ${giuste} giuste, ${errate} sbagliate, ${vuote} in bianco</p>
          <p class="tenue">${Object.entries(perUnita).map(([u, x]) => `Unità ${u}: ${x.ok}/${x.n}`).join(' · ')}</p>
          <button class="btn primario">Nuova simulazione</button></div>
        <h2 class="titolo-sezione">Correzione</h2>${corr}`;
      app.querySelector('.punteggio + p + p + button').onclick = () => prova(app);
      window.scrollTo(0, 0);
    }
  }
})();
