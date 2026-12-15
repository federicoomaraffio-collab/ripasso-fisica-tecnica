// Navigazione e pagine del sito.
// Gli indirizzi usano il "#": #/ (home), #/arg/<argomento>/<modalità>/<esercizio>, #/progressi
(function () {
  const { escape } = FT.util;
  const app = document.getElementById('app');

  // ------------------------------------------------------------------ FORMULE (KaTeX)
  // Virgola decimale: KaTeX tratta "1,3" come un elenco e scrive "1, 3".
  // Dentro le formule trasformo "cifra,cifra" in "cifra{,}cifra", che KaTeX scrive senza spazio.
  const FORMULA = /\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g;
  function virgoleDecimali(el) {
    const giro = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = giro.nextNode(); n; n = giro.nextNode()) {
      if (n.nodeValue.includes('\\')) n.nodeValue = n.nodeValue.replace(FORMULA, f => f.replace(/(\d),(?=\d)/g, '$1{,}'));
    }
  }
  FT.math = function (el) {
    if (!window.renderMathInElement) return;
    virgoleDecimali(el);
    renderMathInElement(el, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
      ],
      throwOnError: false,
    });
  };

  // ------------------------------------------------------------------ MODALITÀ DI RIPASSO
  const MODI = [
    { id: 'teoria',      gruppo: 'Studia',            icona: '📖', nome: 'Teoria in breve',     desc: 'La sintesi degli appunti, con gli errori tipici' },
    { id: 'mappa',       gruppo: 'Studia',            icona: '🗺️', nome: 'Mappa concettuale',   desc: 'Come si collegano i concetti' },
    { id: 'formule',     gruppo: 'Studia',            icona: '🧮', nome: 'Formulario',          desc: 'Formule, simboli e unità di misura' },
    { id: 'svolti',      gruppo: 'Esercitati',        icona: '✍️', nome: 'Esercizi svolti',     desc: 'Quelli delle esercitazioni, passo passo' },
    { id: 'facsimili',   gruppo: 'Esercitati',        icona: '📝', nome: 'Facsimili d\'esame',  desc: 'Esercizi nuovi nello stile dell\'esame' },
    { id: 'interattivi', gruppo: 'Esercitati',        icona: '🎲', nome: 'Esercizi interattivi', desc: 'Numeri nuovi a ogni tentativo, correzione immediata' },
    { id: 'quiz',        gruppo: 'Mettiti alla prova', icona: '✅', nome: 'Quiz',                desc: 'Domande chiuse con spiegazione' },
    { id: 'aperte',      gruppo: 'Mettiti alla prova', icona: '💬', nome: 'Domande aperte',      desc: 'Rispondi e confronta con la risposta modello' },
    { id: 'flashcard',   gruppo: 'Mettiti alla prova', icona: '🃏', nome: 'Flashcard',           desc: 'Formule e definizioni da sapere a memoria' },
  ];

  const pct = x => Math.round(x * 100) + '%';
  const barra = (p, cls = '') => `<div class="progresso ${cls}"><div style="width:${pct(p)}"></div></div>`;

  // ------------------------------------------------------------------ ROUTER
  function vai() {
    const parti = (location.hash.slice(1) || '/').split('/').filter(Boolean).map(decodeURIComponent);
    window.scrollTo(0, 0);
    if (parti[0] === 'arg') return paginaArgomento(parti[1], parti[2] || 'panoramica', parti[3]);
    if (parti[0] === 'progressi') return paginaProgressi();
    return home();
  }
  window.addEventListener('hashchange', vai);

  // ------------------------------------------------------------------ HOME
  function suggerimento() {
    const pronti = FT.argomenti.filter(a => FT.contenuti[a.id]);
    if (!pronti.length) return null;
    const conAv = pronti.map(a => ({ a, av: Progressi.avanzamento(FT.contenuti[a.id]) }));
    conAv.sort((x, y) => x.av.totale - y.av.totale);
    const { a, av } = conAv[0];
    if (av.totale === 0) return { a, modo: MODI[0], testo: `Inizia da <b>${a.titolo}</b>: leggi la teoria in breve, poi passa agli esercizi.` };
    const modi = MODI.filter(m => av.modi[m.id] && av.modi[m.id].n > 0).sort((x, y) => av.modi[x.id].p - av.modi[y.id].p);
    const m = modi[0];
    return { a, modo: m, testo: `<b>${a.titolo}</b> è l'argomento più indietro (${pct(av.totale)}). Ti propongo: <b>${m.nome.toLowerCase()}</b>.` };
  }

  function home() {
    const nome = Progressi.nome;
    const s = suggerimento();
    app.innerHTML = `
      <section class="intro">
        <h1>${nome ? `Ciao ${escape(nome)}!` : 'Ciao!'} Cosa ripassiamo oggi?</h1>
        <p class="tenue">Fisica Tecnica e Impianti · Scegli un argomento e poi come ripassarlo. I tuoi progressi restano salvati su questo dispositivo.</p>
        ${nome ? '' : `<form class="nome-form"><input name="n" placeholder="Come ti chiami? (facoltativo)" maxlength="40"><button class="btn piccolo">Salva</button></form>`}
      </section>
      ${s ? `
      <a class="ripassa-ora" href="#/arg/${s.a.id}/${s.modo.id}">
        <span class="grande">${s.modo.icona}</span>
        <span><span class="etichetta">Ripassa ora</span><br>${s.testo}</span>
        <span class="freccia">→</span>
      </a>` : ''}
      <h2 class="titolo-sezione">Argomenti</h2>
      <div class="griglia-argomenti">
        ${FT.argomenti.map(a => {
          const c = FT.contenuti[a.id];
          if (!c) return `
            <div class="argomento bloccato">
              <span class="icona">${a.icona}</span>
              <b>${a.titolo}</b>
              <span class="tenue">${a.descrizione}</span>
              <span class="badge">in preparazione</span>
            </div>`;
          const av = Progressi.avanzamento(c);
          return `
            <a class="argomento" href="#/arg/${a.id}">
              <span class="icona">${a.icona}</span>
              <b>${a.titolo}</b>
              <span class="tenue">${a.descrizione}</span>
              <span class="fonte">${a.fonte}</span>
              ${barra(av.totale)}
              <span class="perc">${pct(av.totale)} completato</span>
            </a>`;
        }).join('')}
      </div>`;
    const f = app.querySelector('.nome-form');
    if (f) f.onsubmit = e => { e.preventDefault(); Progressi.nome = f.n.value.trim(); home(); };
  }

  // ------------------------------------------------------------------ PAGINA ARGOMENTO
  function paginaArgomento(id, modo, sotto) {
    const a = FT.argomenti.find(x => x.id === id);
    const c = FT.contenuti[id];
    if (!a || !c) { location.hash = '#/'; return; }
    Progressi.visita(id);
    const disponibili = MODI.filter(m => m.id === 'mappa' ? c.mappa : (c[m.id] || []).length);
    const corrente = MODI.find(m => m.id === modo);

    app.innerHTML = `
      <a class="indietro" href="#/">← Tutti gli argomenti</a>
      <header class="testata-arg">
        <span class="icona">${a.icona}</span>
        <div><h1>${a.titolo}</h1><span class="fonte">${a.fonte}</span></div>
      </header>
      <nav class="schede">
        <a href="#/arg/${id}" class="${modo === 'panoramica' ? 'attiva' : ''}">🏁 Panoramica</a>
        ${disponibili.map(m => `<a href="#/arg/${id}/${m.id}" class="${m.id === modo ? 'attiva' : ''}">${m.icona} ${m.nome}</a>`).join('')}
      </nav>
      <section id="contenuto-modo"></section>`;
    const box = app.querySelector('#contenuto-modo');
    const attiva = app.querySelector('.schede .attiva');
    if (attiva) attiva.scrollIntoView({ block: 'nearest', inline: 'center' });

    switch (modo) {
      case 'panoramica': return panoramica(box, a, c, disponibili);
      case 'teoria': return teoria(box, c, id, sotto);
      case 'mappa': return mappa(box, c);
      case 'formule': return formulario(box, c);
      case 'svolti': return esercizi(box, c, id, 'svolti', sotto);
      case 'facsimili': return esercizi(box, c, id, 'facsimili', sotto);
      default:
        if (FT.modalita[modo] && corrente) return FT.modalita[modo](box, c, id, sotto);
        location.hash = '#/arg/' + id;
    }
  }

  function panoramica(box, a, c, disponibili) {
    const av = Progressi.avanzamento(c);
    const gruppi = [...new Set(disponibili.map(m => m.gruppo))];
    box.innerHTML = `
      <div class="riassunto">
        <div><b>${pct(av.totale)}</b> completato ${barra(av.totale)}</div>
        <p class="tenue">${a.descrizione}</p>
      </div>
      ${gruppi.map(g => `
        <h2 class="titolo-sezione">${g}</h2>
        <div class="griglia-modi">
          ${disponibili.filter(m => m.gruppo === g).map(m => {
            const st = av.modi[m.id];
            const n = m.id === 'mappa' ? '' : `${(c[m.id] || []).length} ${m.id === 'teoria' ? 'sezioni' : m.id === 'formule' ? 'formule' : 'elementi'}`;
            return `
              <a class="modo" href="#/arg/${a.id}/${m.id}">
                <span class="icona">${m.icona}</span>
                <b>${m.nome}</b>
                <span class="tenue">${m.desc}</span>
                <span class="conta">${n}</span>
                ${st && st.n ? `${barra(st.p, 'sottile')}<span class="perc">${st.f}/${st.n} fatti</span>` : ''}
              </a>`;
          }).join('')}
        </div>`).join('')}`;
  }

  function teoria(box, c, argId, sezione) {
    box.innerHTML = `
      <nav class="indice">${c.teoria.map(s => `<a href="#/arg/${argId}/teoria/${s.id}">${s.titolo}</a>`).join('')}</nav>
      ${c.teoria.map(s => `<article class="pannello teoria" id="sez-${s.id}"><h2>${s.titolo}</h2>${s.html}</article>`).join('')}`;
    FT.math(box);
    if (sezione) {
      const el = document.getElementById('sez-' + sezione);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  }

  function formulario(box, c) {
    box.innerHTML = `
      <p class="tenue intro-modo">⭐ = da sapere a memoria (secondo quanto detto a lezione).</p>
      <div class="griglia-formule">
        ${c.formule.map(f => `
          <div class="formula ${f.memoria ? 'memoria' : ''}">
            <div class="nome">${f.memoria ? '⭐ ' : ''}${f.nome}</div>
            <div class="tex">\\[${f.tex}\\]</div>
            <div class="simboli">${f.simboli}</div>
            <div class="unita">unità: ${f.unita}</div>
          </div>`).join('')}
      </div>`;
    FT.math(box);
  }

  // Mermaid si carica solo quando apri la mappa (è una libreria pesante)
  let mermaidPronto = null;
  function caricaMermaid() {
    if (!mermaidPronto) mermaidPronto = new Promise((ok, ko) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js';
      s.onload = ok; s.onerror = ko;
      document.head.appendChild(s);
    });
    return mermaidPronto;
  }
  async function mappa(box, c) {
    box.innerHTML = `
      <p class="tenue intro-modo">Tocca un riquadro per aprire la teoria corrispondente.</p>
      <div class="pannello mappa"><pre class="mermaid">${escape(c.mappa)}</pre></div>`;
    try {
      await caricaMermaid();
      const scuro = document.documentElement.dataset.tema === 'scuro';
      mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: scuro ? 'dark' : 'default', flowchart: { htmlLabels: true } });
      await mermaid.run({ nodes: box.querySelectorAll('.mermaid') });
    } catch (e) {
      box.querySelector('.mappa').innerHTML = '<p>La mappa ha bisogno di internet per essere disegnata. Riprova quando sei connesso.</p>';
    }
  }

  // Esercizi svolti e facsimili: elenco, poi un esercizio alla volta con i passi da scoprire
  function esercizi(box, c, argId, tipo, sotto) {
    const lista = c[tipo];
    const fatto = id => (tipo === 'svolti' ? Progressi.dati.svolti : Progressi.dati.facsimili)[id];
    const k = lista.findIndex(e => e.id === sotto);
    if (k < 0) {
      box.innerHTML = `
        <p class="tenue intro-modo">${tipo === 'svolti'
          ? 'Gli esercizi delle esercitazioni. <b>Prova a impostarli da solo</b>, poi scopri la soluzione un passo alla volta.'
          : 'Esercizi nuovi, nello stile dell\'esame, scritti per questo sito. C\'è anche un suggerimento, se ti blocchi.'}</p>
        <div class="griglia-lista">${lista.map((e, i) => `
          <a class="voce ${fatto(e.id) ? 'fatto' : ''}" href="#/arg/${argId}/${tipo}/${e.id}">
            <span class="tag">${e.tipo}</span>
            <b>${i + 1}. ${e.titolo}</b>
            <span class="tenue">${e.fonte || 'facsimile'}${e.errata ? ' · ⚠️ refuso nel PDF' : ''}</span>
          </a>`).join('')}</div>`;
      return;
    }
    const e = lista[k];
    let mostrati = 0;
    box.innerHTML = `
      <a class="indietro" href="#/arg/${argId}/${tipo}">← tutti gli ${tipo === 'svolti' ? 'esercizi svolti' : 'esercizi facsimile'}</a>
      <div class="pannello">
        <span class="tag">${e.tipo}</span> ${e.fonte ? `<span class="fonte">${e.fonte}</span>` : ''}
        <h3>${e.titolo}</h3>
        ${e.errata ? `<div class="errata"><b>⚠️ Attenzione, refuso nel PDF del corso.</b> ${e.errata}</div>` : ''}
        <div class="testo-es">${e.testo}</div>
        ${e.nota ? `<div class="nota">ℹ️ ${e.nota}</div>` : ''}
        ${e.suggerimento ? `<details class="suggerimento"><summary>💡 Suggerimento</summary>${e.suggerimento}</details>` : ''}
        <ol class="passi"></ol>
        <div class="risultato" hidden><b>Risultato:</b> ${e.risultato}</div>
        <div class="azioni">
          <button class="btn primario" data-a="passo">Mostra il primo passo</button>
          <button class="btn" data-a="tutto">Mostra tutto</button>
        </div>
        <div class="naviga">
          ${k > 0 ? `<a class="btn piccolo" href="#/arg/${argId}/${tipo}/${lista[k - 1].id}">← precedente</a>` : '<span></span>'}
          ${k < lista.length - 1 ? `<a class="btn piccolo" href="#/arg/${argId}/${tipo}/${lista[k + 1].id}">successivo →</a>` : ''}
        </div>
      </div>`;
    FT.math(box);
    const ol = box.querySelector('.passi');
    const bPasso = box.querySelector('[data-a="passo"]');
    const bTutto = box.querySelector('[data-a="tutto"]');
    function mostra(n) {
      while (mostrati < n && mostrati < e.passi.length) {
        const p = e.passi[mostrati++];
        const li = document.createElement('li');
        li.innerHTML = `<b>${p.t}</b><div>${p.h}</div>`;
        ol.appendChild(li);
        FT.math(li);
      }
      if (mostrati >= e.passi.length) {
        box.querySelector('.risultato').hidden = false;
        FT.math(box.querySelector('.risultato'));
        bPasso.hidden = bTutto.hidden = true;
        if (tipo === 'svolti') Progressi.segnaSvolto(e.id); else Progressi.segnaFacsimile(e.id);
      } else {
        bPasso.textContent = `Mostra il passo ${mostrati + 1} di ${e.passi.length}`;
      }
    }
    bPasso.onclick = () => mostra(mostrati + 1);
    bTutto.onclick = () => mostra(e.passi.length);
  }

  // ------------------------------------------------------------------ PROGRESSI E BACKUP
  function paginaProgressi() {
    const righe = FT.argomenti.filter(a => FT.contenuti[a.id]).map(a => {
      const av = Progressi.avanzamento(FT.contenuti[a.id]);
      return `<tr><td><a href="#/arg/${a.id}">${a.icona} ${a.titolo}</a></td><td>${barra(av.totale)} ${pct(av.totale)}</td>
        <td class="dettaglio">${MODI.filter(m => av.modi[m.id] && av.modi[m.id].n).map(m => `${m.icona} ${av.modi[m.id].f}/${av.modi[m.id].n}`).join(' · ')}</td></tr>`;
    }).join('');
    app.innerHTML = `
      <a class="indietro" href="#/">← Home</a>
      <h1>I miei progressi</h1>
      <div class="pannello">
        <form class="nome-form"><label>Il tuo nome <input name="n" value="${escape(Progressi.nome)}" maxlength="40"></label><button class="btn piccolo">Salva</button></form>
        <table class="tab larga"><tr><th>Argomento</th><th>Completato</th><th>Dettaglio</th></tr>${righe}</table>
      </div>
      <div class="pannello">
        <h3>💾 Backup su un altro dispositivo</h3>
        <p class="tenue">I progressi sono salvati solo in questo browser. Per spostarli (per esempio dal PC al telefono): copia il codice qui sotto e incollalo nell'altro dispositivo, nella casella "Importa".</p>
        <textarea readonly rows="3" class="codice">${Progressi.esporta()}</textarea>
        <div class="azioni"><button class="btn primario" data-a="copia">Copia il codice</button></div>
        <h4>Importa</h4>
        <textarea rows="3" class="importa" placeholder="Incolla qui un codice che inizia con FT1-"></textarea>
        <div class="azioni"><button class="btn" data-a="importa">Importa (sostituisce i progressi attuali)</button></div>
        <p class="messaggio" hidden></p>
      </div>
      <div class="pannello pericolo">
        <h3>Azzera tutto</h3>
        <p class="tenue">Cancella tutti i progressi su questo dispositivo. Non si può annullare (a meno di avere un codice di backup).</p>
        <button class="btn ko" data-a="azzera">Azzera i progressi</button>
      </div>`;
    const msg = (t, ok) => { const m = app.querySelector('.messaggio'); m.hidden = false; m.className = 'messaggio ' + (ok ? 'ok' : 'ko'); m.textContent = t; };
    app.querySelector('.nome-form').onsubmit = e => { e.preventDefault(); Progressi.nome = e.target.n.value.trim(); msg('Nome salvato.', true); };
    app.querySelector('[data-a="copia"]').onclick = async () => {
      const t = app.querySelector('.codice');
      try { await navigator.clipboard.writeText(t.value); msg('Codice copiato negli appunti.', true); }
      catch (e) { t.select(); msg('Seleziona il testo e copialo con Ctrl+C.', true); }
    };
    app.querySelector('[data-a="importa"]').onclick = () => {
      try { Progressi.importa(app.querySelector('.importa').value); paginaProgressi(); msg('Progressi importati!', true); }
      catch (e) { msg('Codice non valido: ' + e.message, false); }
    };
    app.querySelector('[data-a="azzera"]').onclick = () => {
      if (confirm('Vuoi davvero cancellare tutti i progressi?')) { Progressi.azzera(); paginaProgressi(); }
    };
  }

  // ------------------------------------------------------------------ TEMA CHIARO/SCURO
  const radice = document.documentElement;
  const temaSalvato = localStorage.getItem('ft-tema');
  radice.dataset.tema = temaSalvato || (matchMedia('(prefers-color-scheme: dark)').matches ? 'scuro' : 'chiaro');
  document.getElementById('tema').onclick = () => {
    radice.dataset.tema = radice.dataset.tema === 'scuro' ? 'chiaro' : 'scuro';
    localStorage.setItem('ft-tema', radice.dataset.tema);
    if (location.hash.includes('/mappa')) vai();
  };

  vai();
})();
