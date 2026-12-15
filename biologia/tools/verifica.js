// Verifica automatica dei contenuti.
// Uso (dal terminale, nella cartella del progetto):   node tools/verifica.js
//
// Cosa controlla:
//  1. svolti e facsimili: ricalcola ogni numero mostrato nel testo (funzione "verifica")
//     e segnala quelli che non tornano;
//  2. esercizi interattivi: li genera 500 volte e controlla che i risultati siano numeri
//     validi e che la soluzione non contenga "NaN" o "undefined";
//  3. quiz: 5 opzioni diverse (la giusta è sempre la PRIMA nel file, il sito le mescola);
//     completamento: un solo buco e nessuna risposta già scritta nella frase;
//     link delle mappe verso sezioni esistenti; id unici in tutto il sito;
//  4. simulazione: 1000 estrazioni da 21 + 10 domande senza doppioni.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const radice = path.join(__dirname, '..');
const ctx = { window: {}, console, Math, Number, String, Array, Object, isFinite, JSON };
ctx.window = ctx;
vm.createContext(ctx);
const carica = f => vm.runInContext(fs.readFileSync(path.join(radice, f), 'utf8'), ctx, { filename: f });
carica('js/util.js');
carica('js/fabbrica.js');
carica('data/argomenti.js');
for (const f of fs.readdirSync(path.join(radice, 'data'))) if (f !== 'argomenti.js' && f.endsWith('.js')) carica('data/' + f);

const BIO = ctx.BIO;
let errori = 0, controlli = 0;
const errore = msg => { errori++; console.log('  ✗ ' + msg); };
const ids = new Set();
const idUnico = id => { if (ids.has(id)) errore('id duplicato: ' + id); ids.add(id); };

for (const [arg, c] of Object.entries(BIO.contenuti)) {
  console.log(`\n== ${arg}`);
  if (!BIO.argomenti.find(a => a.id === arg)) errore(`"${arg}" non è in data/argomenti.js`);

  for (const sez of ['svolti']) {
    for (const e of c[sez] || []) {
      idUnico(e.id);
      if (!e.passi?.length || !e.risultato) errore(`${e.id}: mancano passi o risultato`);
      if (!e.verifica) continue; // esercizi di solo ragionamento
      for (const [nome, calcolato, mostrato, tolRel = 0.006] of e.verifica()) {
        controlli++;
        const err = Math.abs(calcolato - mostrato) / Math.max(Math.abs(mostrato), 1e-9);
        if (!(err <= tolRel)) errore(`${e.id} · ${nome}: mostrato ${mostrato}, calcolato ${calcolato.toPrecision(6)} (scarto ${(err * 100).toFixed(2)}%)`);
      }
    }
  }

  for (const it of c.interattivi || []) {
    idUnico(it.id);
    for (let k = 0; k < 500; k++) {
      const v = it.genera();
      const testo = it.testo(v), sol = it.soluzione(v);
      const risp = typeof it.risposte === 'function' ? it.risposte(v) : it.risposte;
      controlli++;
      for (const r of risp) {
        const x = r.calc(v);
        if (!isFinite(x)) { errore(`${it.id}: risultato non valido (${r.nome}) con ${JSON.stringify(v)}`); break; }
        if (x <= 0 && !r.puoNegativo && !/°C|Temperatura/.test(r.nome + r.unita)) { errore(`${it.id}: risultato ≤ 0 (${r.nome} = ${x}) con ${JSON.stringify(v)}`); break; }
      }
      if (/NaN|undefined|Infinity/.test(testo + sol)) { errore(`${it.id}: testo/soluzione con NaN o undefined`); break; }
    }
  }

  for (const q of c.quiz || []) {
    idUnico(q.id); controlli++;
    if (q.o.length !== 5) errore(`${q.id}: ${q.o.length} opzioni invece di 5`);
    if (new Set(q.o).size !== q.o.length) errore(`${q.id}: opzioni ripetute`);
    if (!q.s) errore(`${q.id}: manca la spiegazione`);
  }
  for (const q of c.completa || []) {
    idUnico(q.id); controlli++;
    if (q.d.split('____').length !== 2) errore(`${q.id}: serve esattamente un buco ____`);
    for (const r of q.r) {
      const n = BIO.util.normalizza(r);
      if (!n) errore(`${q.id}: risposta vuota dopo la normalizzazione`);
      if (n.length > 3 && BIO.util.normalizza(q.d).includes(n)) errore(`${q.id}: la risposta "${r}" è già nella frase`);
    }
  }
  for (const a of c.aperte || []) { idUnico(a.id); controlli++; if (!a.punti?.length || !a.modello) errore(`${a.id}: mancano punti o modello`); }
  for (const f of c.carte || []) { idUnico(f.id); controlli++; if (!f.f || !f.r) errore(`${f.id}: carta incompleta`); }
  const sezioni = new Set(c.teoria.map(s => s.id));
  for (const m of c.mappa.matchAll(/"#\/arg\/([^/]+)\/teoria\/([^"]+)"/g)) { controlli++; if (m[1] !== arg || !sezioni.has(m[2])) errore(`mappa di ${arg}: link a sezione inesistente ${m[0]}`); }

  console.log(`  teoria ${c.teoria.length} · carte ${c.carte.length} · svolti ${c.svolti?.length || 0} · interattivi ${c.interattivi?.length || 0} · quiz ${c.quiz.length} · completamento ${c.completa.length} · aperte ${c.aperte?.length || 0}`);
}

for (const a of BIO.argomenti) if (!BIO.contenuti[a.id]) errore(`manca data/${a.id}.js`);

// Simulazione: carico il motore con un browser finto e controllo le estrazioni
ctx.addEventListener = () => {}; ctx.BIO.modalita = {};
carica('js/simulazione.js');
for (let k = 0; k < 1000; k++) {
  for (const [chiave, n] of [['quiz', 21], ['completa', 10]]) {
    const e = BIO.pesca(chiave, n); controlli++;
    if (e.length !== n || new Set(e.map(q => q.id)).size !== n) { errore(`simulazione: ${e.length} domande "${chiave}" invece di ${n}`); k = 1000; }
  }
}

console.log(`\n${controlli} controlli, ${errori} errori`);
process.exit(errori ? 1 : 0);
