// Funzioni di supporto usate da tutto il sito e dai file dei contenuti.
// Tutto vive dentro l'oggetto globale BIO ("Biologia"), così i file
// funzionano anche aprendo index.html con un doppio clic (senza server).
window.BIO = window.BIO || { argomenti: [], contenuti: {} };

BIO.util = {
  // Numero in formato italiano: 1234.5 -> "1.234,5"
  fmt(x, dec = 2) {
    if (!isFinite(x)) return '—';
    return Number(x).toLocaleString('it-IT', { maximumFractionDigits: dec, minimumFractionDigits: 0 });
  },
  // Numero casuale tra min e max, a passi di "passo" (es. 0.5)
  rnd(min, max, passo = 1) {
    const n = Math.round((max - min) / passo);
    const v = min + Math.floor(Math.random() * (n + 1)) * passo;
    return Math.round(v * 1e6) / 1e6;
  },
  scegli(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
  },
  mescola(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  // Legge un numero scritto dall'utente: accetta "1,5", "1.5", "1 350", "1.350", "1.350,5"
  leggiNumero(testo) {
    if (testo == null) return NaN;
    let s = String(testo).trim().replace(/\s/g, '');
    if ((s.includes(',') && s.includes('.')) || /^[-+]?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); // punto delle migliaia
    s = s.replace(',', '.');
    if (!/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  },
  // Controlla una risposta numerica: tolleranza relativa (default 2%) o assoluta
  risposta_ok(dato, atteso, tolRel = 0.02, tolAbs = 0) {
    if (!isFinite(dato)) return false;
    const err = Math.abs(dato - atteso);
    return err <= Math.max(Math.abs(atteso) * tolRel, tolAbs);
  },
  escape(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  // Confronto delle risposte a completamento: ignora maiuscole, accenti, trattini, apostrofi e articoli
  normalizza(s) {
    return String(s).toLowerCase()
      .replace(/α/g, 'alfa').replace(/β/g, 'beta').replace(/γ/g, 'gamma')
      .replace(/[⁺₊]/g, '+').replace(/[⁻₋]/g, '-').replace(/[₀-₉]/g, c => c.charCodeAt(0) - 0x2080).replace(/²/g, '2').replace(/³/g, '3')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/['’‘`]/g, ' ').replace(/[^a-z0-9+%,. ]/g, ' ').replace(/\./g, ',').replace(/,(?!\d)/g, ' ')
      .replace(/\b(il|lo|la|i|gli|le|l|un|uno|una|del|dello|della|dell|di|circa)\b(?= \S)/g, ' ')
      .replace(/\s+/g, '').trim();
  },
  completaOk(dato, accettate) {
    const n = BIO.util.normalizza(dato);
    return n !== '' && accettate.some(a => BIO.util.normalizza(a) === n);
  },
  // Albero genealogico disegnato in SVG.
  // persone: [id, x, y, 'm'|'f', 0 sano | 1 affetto | 2 portatore, etichetta]
  // coppie:  [idMadre/padre, idAltro, [idFigli]]
  albero(persone, coppie) {
    const L = 34, sx = 62, sy = 78, P = {};
    persone.forEach(([id, x, y, sesso, stato, nome]) => { P[id] = { X: 30 + x * sx, Y: 26 + y * sy, sesso, stato, nome: nome || id }; });
    const W = Math.max(...Object.values(P).map(p => p.X)) + 34, H = Math.max(...Object.values(P).map(p => p.Y)) + 40;
    const linea = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
    let s = '';
    for (const [a, b, figli] of coppie) {
      const A = P[a], B = P[b], mx = (A.X + B.X) / 2, my = A.Y + sy / 2;
      s += linea(A.X, A.Y, B.X, B.Y) + linea(mx, A.Y, mx, my);
      const xs = figli.map(f => P[f].X).concat(mx);
      s += linea(Math.min(...xs), my, Math.max(...xs), my) + figli.map(f => linea(P[f].X, my, P[f].X, P[f].Y)).join('');
    }
    for (const p of Object.values(P)) {
      const r = L / 2 - 2, cls = p.stato === 1 ? 'aff' : 'san';
      s += p.sesso === 'm' ? `<rect class="${cls}" x="${p.X - r}" y="${p.Y - r}" width="${2 * r}" height="${2 * r}"/>` : `<circle class="${cls}" cx="${p.X}" cy="${p.Y}" r="${r}"/>`;
      if (p.stato === 2) s += `<circle class="punto" cx="${p.X}" cy="${p.Y}" r="4"/>`;
      s += `<text x="${p.X}" y="${p.Y + r + 14}">${p.nome}</text>`;
    }
    return `<div class="albero"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Albero genealogico">${s}</svg><p class="tenue">□ maschio · ○ femmina · pieno = affetto</p></div>`;
  },
};
