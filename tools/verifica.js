// Verifica automatica dei contenuti.
// Uso (dal terminale, nella cartella del progetto):   node tools/verifica.js
//
// Cosa controlla:
//  1. svolti e facsimili: ricalcola ogni numero mostrato nel testo (funzione "verifica")
//     e segnala quelli che non tornano;
//  2. esercizi interattivi: li genera 500 volte e controlla che i risultati siano numeri
//     validi e che la soluzione non contenga "NaN" o "undefined";
//  3. quiz: che la risposta giusta esista; id unici in tutto il sito.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const radice = path.join(__dirname, '..');
const ctx = { window: {}, console, Math, Number, String, Array, Object, isFinite, JSON };
ctx.window = ctx;
vm.createContext(ctx);
const carica = f => vm.runInContext(fs.readFileSync(path.join(radice, f), 'utf8'), ctx, { filename: f });
carica('js/util.js');
carica('data/argomenti.js');
for (const f of fs.readdirSync(path.join(radice, 'data'))) if (f !== 'argomenti.js' && f.endsWith('.js')) carica('data/' + f);

const FT = ctx.FT;
let errori = 0, controlli = 0;
const errore = msg => { errori++; console.log('  ✗ ' + msg); };
const ids = new Set();
const idUnico = id => { if (ids.has(id)) errore('id duplicato: ' + id); ids.add(id); };

for (const [arg, c] of Object.entries(FT.contenuti)) {
  console.log(`\n== ${arg}`);
  if (!FT.argomenti.find(a => a.id === arg)) errore(`"${arg}" non è in data/argomenti.js`);

  for (const sez of ['svolti', 'facsimili']) {
    for (const e of c[sez] || []) {
      idUnico(e.id);
      if (!e.verifica) { errore(`${e.id}: manca la funzione verifica`); continue; }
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
    if (!(q.c >= 0 && q.c < q.o.length)) errore(`${q.id}: risposta corretta fuori elenco`);
    if (new Set(q.o).size !== q.o.length) errore(`${q.id}: opzioni ripetute`);
  }
  for (const a of c.aperte || []) { idUnico(a.id); controlli++; if (!a.punti?.length) errore(`${a.id}: mancano i punti chiave`); }
  for (const f of c.flashcard || []) { idUnico(f.id); controlli++; }

  console.log(`  svolti ${c.svolti?.length || 0} · facsimili ${c.facsimili?.length || 0} · interattivi ${c.interattivi?.length || 0} · quiz ${c.quiz?.length || 0} · aperte ${c.aperte?.length || 0} · flashcard ${c.flashcard?.length || 0}`);
}

console.log(`\n${controlli} controlli, ${errori} errori`);
process.exit(errori ? 1 : 0);
