// Corre toda a regressão, três testes de cada vez. Uso: node testes/regressao.js [nome...]
const { spawn } = require('child_process'), path = require('path');
const T = [['sintaxe'], ['populacao'], ['visitas'], ['rivais'], ['eleicao', 'a'], ['eleicao', 'b'], ['eleicao', 'c'], ['campanha-ao-acaso', 'alto'], ['campanha-ao-acaso', 'baixo'],
  ['sondagens'], ['mapa'], ['observadores'], ['mandato'], ['orcamento'], ['fecho'], ['dinheiro'], ['contas'], ['prazos'], ['auditoria'], ['discursos'], ['ecras'], ['apresentacao'], ['gravacoes'], ['hora'],
  ['largura', '360', '560'], ['largura', '393', '660', '1.3'], ['largura', '320', '460'],
  ['cores', '390', '844'], ['cores', '320', '568'], ['cores', '320', '480']];
const so = process.argv.slice(2), fila = T.filter(t => !so.length || so.includes(t[0]));
if (!fila.length) { console.error('Testes: ' + [...new Set(T.map(t => t[0]))].join(', ')); process.exit(2); }
const t0 = Date.now(), maus = [], total = fila.length;
const corre = async () => {
  for (let t; (t = fila.shift());) {
    const [cod, txt] = await new Promise(r => {
      let s = ''; const c = spawn(process.execPath, [path.join(__dirname, t[0] + '.js'), ...t.slice(1)]);
      const lim = setTimeout(() => { s += '  - passou dos 3 minutos\n'; c.kill(); }, 180000);
      c.stdout.on('data', d => s += d); c.stderr.on('data', d => s += d);
      c.on('close', x => { clearTimeout(lim); r([x, s]); });
    });
    if (cod !== 0) maus.push(t.join(' '));
    process.stdout.write(txt || 'FALHA ' + t.join(' ') + '\n');
  }
};
Promise.all([corre(), corre(), corre()]).then(() => {
  console.log(`\n${total - maus.length} de ${total} passam, ${Math.round((Date.now() - t0) / 1000)} s` + (maus.length ? '. Falham: ' + maus.join(', ') : ''));
  process.exit(maus.length ? 1 : 0);
});
