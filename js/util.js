// Funzioni di supporto usate da tutto il sito e dai file dei contenuti.
// Tutto vive dentro l'oggetto globale FT ("Fisica Tecnica"), così i file
// funzionano anche aprendo index.html con un doppio clic (senza server).
window.FT = window.FT || { argomenti: [], contenuti: {} };

FT.util = {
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
  // Legge un numero scritto dall'utente: accetta "1,5", "1.5", "1 350", "1.350,5"
  leggiNumero(testo) {
    if (testo == null) return NaN;
    let s = String(testo).trim().replace(/\s/g, '');
    if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '');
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
  SIGMA: 5.67e-8,
};
