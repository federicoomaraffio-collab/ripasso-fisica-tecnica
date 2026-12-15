// Modalità interattive: quiz (domande chiuse), flashcard, esercizi con i numeri, domande aperte.
// Ogni funzione riceve il contenitore in cui disegnare e il contenuto dell'argomento.
(function () {
  const { fmt, mescola, leggiNumero, risposta_ok, escape } = FT.util;
  const math = el => FT.math(el);

  // ------------------------------------------------------------------ QUIZ
  FT.modalita = {};

  FT.modalita.quiz = function (box, c) {
    const tutte = c.quiz || [];
    const daRipassare = tutte.filter(q => (Progressi.dati.quiz[q.id] || {}).ultima !== true);

    function inizio() {
      box.innerHTML = `
        <div class="pannello centro">
          <h3>Quiz · domande chiuse</h3>
          <p class="tenue">${tutte.length} domande. Dopo ogni risposta vedi la spiegazione.</p>
          <div class="scelte">
            <button class="btn primario" data-m="tutte">Tutte, in ordine casuale</button>
            <button class="btn" data-m="ripasso" ${daRipassare.length ? '' : 'disabled'}>Solo sbagliate o mai fatte (${daRipassare.length})</button>
            <button class="btn" data-m="dieci">10 a caso</button>
          </div>
        </div>`;
      box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
        const m = b.dataset.m;
        const lista = m === 'ripasso' ? daRipassare : m === 'dieci' ? mescola(tutte).slice(0, 10) : tutte;
        avvia(mescola(lista));
      });
    }

    function avvia(lista) {
      let i = 0, giuste = 0;
      const sbagliate = [];
      function domanda() {
        if (i >= lista.length) return fine();
        const q = lista[i];
        const ordine = mescola(q.o.map((testo, k) => ({ testo, giusta: k === q.c })));
        box.innerHTML = `
          <div class="pannello">
            <div class="barra-quiz"><span>Domanda ${i + 1} di ${lista.length}</span><span>✔ ${giuste}</span></div>
            <div class="progresso sottile"><div style="width:${(i / lista.length) * 100}%"></div></div>
            <p class="domanda">${q.d}</p>
            <div class="opzioni">${ordine.map((o, k) => `<button class="opzione" data-k="${k}"><span class="lettera">${'ABCD'[k]}</span>${o.testo}</button>`).join('')}</div>
            <div class="spiegazione" hidden></div>
            <div class="azioni" hidden><button class="btn primario avanti">${i + 1 < lista.length ? 'Avanti →' : 'Vedi il risultato'}</button></div>
          </div>`;
        math(box);
        box.querySelectorAll('.opzione').forEach(b => b.onclick = () => {
          const k = +b.dataset.k, ok = ordine[k].giusta;
          Progressi.registraQuiz(q.id, ok);
          if (ok) giuste++; else sbagliate.push(q);
          box.querySelectorAll('.opzione').forEach((x, j) => {
            x.disabled = true;
            if (ordine[j].giusta) x.classList.add('giusta');
            else if (j === k) x.classList.add('sbagliata');
          });
          const sp = box.querySelector('.spiegazione');
          sp.hidden = false;
          sp.className = 'spiegazione ' + (ok ? 'ok' : 'ko');
          sp.innerHTML = `<b>${ok ? 'Giusto!' : 'Sbagliato.'}</b> ${q.s}`;
          math(sp);
          box.querySelector('.azioni').hidden = false;
          box.querySelector('.avanti').focus();
        });
        box.querySelector('.avanti').onclick = () => { i++; domanda(); };
      }
      function fine() {
        const voto = Math.round((giuste / lista.length) * 100);
        box.innerHTML = `
          <div class="pannello centro">
            <div class="punteggio ${voto >= 80 ? 'ok' : voto >= 50 ? 'medio' : 'ko'}">${giuste}/${lista.length}</div>
            <p>${voto >= 80 ? 'Ottimo, questo argomento è solido.' : voto >= 50 ? 'Buona base: ripassa le domande sbagliate.' : 'Conviene rileggere la teoria e riprovare.'}</p>
            <div class="scelte">
              ${sbagliate.length ? '<button class="btn primario" data-a="sbagliate">Ripeti le sbagliate</button>' : ''}
              <button class="btn" data-a="ancora">Ricomincia</button>
            </div>
          </div>`;
        const b1 = box.querySelector('[data-a="sbagliate"]');
        if (b1) b1.onclick = () => avvia(mescola(sbagliate));
        box.querySelector('[data-a="ancora"]').onclick = inizio;
      }
      domanda();
    }
    inizio();
  };

  // ------------------------------------------------------------------ FLASHCARD
  FT.modalita.flashcard = function (box, c) {
    const carte = c.flashcard || [];
    // Prima le carte nelle scatole basse (quelle che sai meno), mescolate tra loro
    const mazzo = mescola(carte).sort((a, b) => Progressi.scatola(a.id) - Progressi.scatola(b.id));
    let i = 0;

    function riepilogo() {
      const n = [0, 0, 0, 0, 0];
      carte.forEach(x => n[Progressi.scatola(x.id)]++);
      return `<div class="scatole">${n.map((k, s) => `<div class="scatola s${s}" title="Scatola ${s}"><b>${k}</b><span>${['nuove/sbagliate', 'viste 1 volta', '2 volte', '3 volte', 'sapute'][s]}</span></div>`).join('')}</div>`;
    }

    function carta() {
      if (i >= mazzo.length) {
        box.innerHTML = `<div class="pannello centro"><h3>Mazzo finito!</h3>${riepilogo()}<p class="tenue">Le carte che sbagli tornano in cima la prossima volta.</p><button class="btn primario">Ricomincia</button></div>`;
        box.querySelector('button').onclick = () => FT.modalita.flashcard(box, c);
        return;
      }
      const x = mazzo[i];
      box.innerHTML = `
        <div class="pannello">
          <div class="barra-quiz"><span>Carta ${i + 1} di ${mazzo.length}</span><span>scatola ${Progressi.scatola(x.id)}</span></div>
          <div class="carta" tabindex="0">
            <div class="fronte">${x.f}</div>
            <div class="retro" hidden>${x.r}</div>
            <div class="suggerimento-carta">Pensa alla risposta, poi tocca la carta per girarla</div>
          </div>
          <div class="azioni due" hidden>
            <button class="btn ko" data-ok="0">✗ Non la sapevo</button>
            <button class="btn ok" data-ok="1">✔ La sapevo</button>
          </div>
          ${riepilogo()}
        </div>`;
      math(box);
      const elCarta = box.querySelector('.carta');
      const gira = () => {
        elCarta.querySelector('.retro').hidden = false;
        elCarta.querySelector('.suggerimento-carta').hidden = true;
        elCarta.classList.add('girata');
        box.querySelector('.azioni').hidden = false;
      };
      elCarta.onclick = gira;
      elCarta.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); gira(); } };
      box.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => {
        Progressi.rispostaFlashcard(x.id, b.dataset.ok === '1');
        i++; carta();
      });
    }
    carta();
  };

  // ------------------------------------------------------------------ ESERCIZI INTERATTIVI
  FT.modalita.interattivi = function (box, c, argId, sotto) {
    const lista = c.interattivi || [];
    const it = lista.find(x => x.id === sotto);
    if (!it) {
      box.innerHTML = `
        <p class="tenue intro-modo">Esercizi con <b>numeri diversi a ogni tentativo</b>. Scrivi il risultato (va bene la virgola) e il sito lo controlla con un margine del 2%.</p>
        <div class="griglia-lista">${lista.map(x => {
          const s = Progressi.dati.interattivi[x.id];
          return `<a class="voce ${s && s.giusti ? 'fatto' : ''}" href="#/arg/${argId}/interattivi/${x.id}">
            <span class="tag">${x.tipo}</span><b>${x.titolo}</b>
            <span class="tenue">${s ? `${s.giusti} giusti su ${s.tentativi}` : 'mai provato'}</span></a>`;
        }).join('')}</div>`;
      return;
    }
    let v, risp, verificato;
    function nuovo() {
      v = it.genera();
      risp = typeof it.risposte === 'function' ? it.risposte(v) : it.risposte;
      verificato = false;
      box.innerHTML = `
        <a class="indietro" href="#/arg/${argId}/interattivi">← tutti gli esercizi interattivi</a>
        <div class="pannello">
          <span class="tag">${it.tipo}</span>
          <h3>${it.titolo}</h3>
          <div class="testo-es">${it.testo(v)}</div>
          <form class="risposte">
            ${risp.map((r, k) => `
              <label class="campo">
                <span>${r.nome}</span>
                <span class="input-unita"><input inputmode="decimal" autocomplete="off" data-k="${k}" placeholder="risultato"><em>${r.unita}</em></span>
                <span class="esito" data-e="${k}"></span>
              </label>`).join('')}
            <div class="azioni">
              <button class="btn primario" type="submit">Controlla</button>
              <button class="btn" type="button" data-a="sol">Mostra soluzione</button>
              <button class="btn" type="button" data-a="nuovo">🎲 Nuovi dati</button>
            </div>
          </form>
          <div class="soluzione" hidden></div>
        </div>`;
      math(box);
      const form = box.querySelector('form');
      form.onsubmit = e => {
        e.preventDefault();
        let tutte = true;
        risp.forEach((r, k) => {
          const atteso = r.calc(v);
          const dato = leggiNumero(form.querySelector(`[data-k="${k}"]`).value);
          const ok = risposta_ok(dato, atteso, r.tol ?? 0.02, r.tolAbs ?? 0);
          tutte = tutte && ok;
          const e2 = form.querySelector(`[data-e="${k}"]`);
          e2.className = 'esito ' + (ok ? 'ok' : 'ko');
          e2.textContent = isNaN(dato) ? 'scrivi un numero' : ok ? '✔ giusto' : '✗ riprova';
        });
        if (!verificato) { Progressi.registraInterattivo(it.id, tutte); verificato = true; }
        if (tutte) mostraSoluzione(true);
      };
      form.querySelector('[data-a="sol"]').onclick = () => {
        if (!verificato) { Progressi.registraInterattivo(it.id, false); verificato = true; }
        mostraSoluzione(false);
      };
      form.querySelector('[data-a="nuovo"]').onclick = nuovo;
      form.querySelector('input').focus();
    }
    function mostraSoluzione(bravo) {
      const s = box.querySelector('.soluzione');
      s.hidden = false;
      s.innerHTML = `${bravo ? '<p class="ok"><b>Tutto giusto! 🎉</b> Ecco il procedimento per confronto:</p>' : '<p><b>Soluzione</b></p>'}
        <div>${it.soluzione(v)}</div>
        <p class="tenue">Risultati: ${risp.map(r => `${r.nome} = <b>${fmt(r.calc(v), 3)} ${r.unita}</b>`).join(' · ')}</p>`;
      math(s);
    }
    nuovo();
  };

  // ------------------------------------------------------------------ DOMANDE APERTE
  FT.modalita.aperte = function (box, c) {
    const lista = c.aperte || [];
    let i = 0;
    const etichette = ['Non la sapevo', 'In parte', 'La sapevo'];
    function domanda() {
      const a = lista[i];
      const voto = Progressi.dati.aperte[a.id];
      box.innerHTML = `
        <p class="tenue intro-modo">Come all'orale o nella domanda aperta dello scritto: <b>rispondi prima per conto tuo</b> (scrivendo o a voce), poi confronta con la risposta modello e i punti chiave.</p>
        <div class="pannello">
          <div class="barra-quiz"><span>Domanda ${i + 1} di ${lista.length}</span><span>${voto != null ? 'ultima volta: ' + etichette[voto] : 'mai fatta'}</span></div>
          <p class="domanda">${a.d}</p>
          <textarea rows="5" placeholder="Scrivi qui la tua risposta (facoltativo, non viene salvata)"></textarea>
          <div class="azioni"><button class="btn primario" data-a="mostra">Mostra risposta modello</button></div>
          <div class="modello" hidden>
            <h4>Punti chiave: quanti ne hai toccati?</h4>
            <ul class="punti">${a.punti.map(p => `<li><label><input type="checkbox"> ${p}</label></li>`).join('')}</ul>
            <h4>Risposta modello</h4>
            ${a.modello}
            <h4>Come è andata?</h4>
            <div class="azioni tre">${etichette.map((t, k) => `<button class="btn v${k}" data-v="${k}">${t}</button>`).join('')}</div>
          </div>
          <div class="naviga">
            <button class="btn piccolo" data-n="-1" ${i ? '' : 'disabled'}>← precedente</button>
            <button class="btn piccolo" data-n="1" ${i < lista.length - 1 ? '' : 'disabled'}>successiva →</button>
          </div>
        </div>`;
      math(box);
      box.querySelector('[data-a="mostra"]').onclick = e => {
        box.querySelector('.modello').hidden = false;
        e.target.hidden = true;
      };
      box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
        Progressi.votaAperta(a.id, +b.dataset.v);
        if (i < lista.length - 1) { i++; domanda(); return; }
        box.innerHTML = `<div class="pannello centro"><h3>Hai fatto tutte le domande aperte 👏</h3><p class="tenue">Ripeti più avanti quelle segnate "non la sapevo" o "in parte".</p><button class="btn primario">Ricomincia</button></div>`;
        box.querySelector('button').onclick = () => { i = 0; domanda(); };
      });
      box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { i += +b.dataset.n; domanda(); });
    }
    if (!lista.length) { box.innerHTML = '<p class="tenue">Nessuna domanda aperta per ora.</p>'; return; }
    domanda();
  };
})();
