// Funções comuns: abre o jogo no Chromium, cria um partido, joga até ao mandato e junta falhas.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');

// O jogo a testar: variável JOGO ou, sem ela, a versão mais alta na raiz do repositório.
const jogo = process.env.JOGO ? path.resolve(process.env.JOGO) : (() => {
  const v = fs.readdirSync(raiz).filter(f => /^rumo-a-presidencia.*\.html$/.test(f))
    .sort((a, b) => a.localeCompare(b, 'pt', { numeric: true }));
  if (!v.length) throw Error('Não encontrei rumo-a-presidencia*.html em ' + raiz);
  return path.join(raiz, v[v.length - 1]);
})();
const url = require('url').pathToFileURL(jogo).href;

// Capturas só com CAPTURAS=1. Ficam em testes/capturas/, que o git ignora.
const COM = !!process.env.CAPTURAS;
const captura = async (alvo, nome, op) => {
  if (!COM) return;
  const d = path.join(__dirname, 'capturas');
  fs.mkdirSync(d, { recursive: true });
  await alvo.screenshot({ path: path.join(d, nome + '.png'), ...op });
};

const navegador = () => {
  let pw;
  try { pw = require('playwright'); } catch (e) {
    console.error('Falta o Playwright: npm install --no-save playwright && npx playwright install chromium');
    process.exit(2);
  }
  return pw.chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
};

// Página nova com o jogo carregado. antes(p) corre antes de carregar.
const pagina = async (b, ctx = {}, antes) => {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: COM ? 2 : 1, ...ctx });
  const p = await c.newPage(), errs = [];
  p.on('pageerror', e => errs.push((e.stack || e.message).slice(0, 300)));
  p.on('console', m => { if (m.type() == 'error' && !/ERR_|Failed to load/.test(m.text())) errs.push(m.text()); });
  if (antes) await antes(p);
  await p.goto(url);
  await p.waitForTimeout(3000);
  return { p, errs };
};
const abrir = async () => { const b = await navegador(); return { b, ...await pagina(b) }; };

const partido = async p => { await p.click('#h1'); await p.waitForSelector('#go'); await p.fill('#pn2', 'Teste'); };

// Joga até à posse, sempre pelo primeiro botão. FOR.me=60 garante a vitória.
const ateMandato = async p => {
  await p.evaluate(() => { FOR.me = 60; });
  for (let n = 0; n < 150; n++) {
    if (await p.evaluate(() => mode + '/' + gs) == 'gov/tabs') return true;
    await p.evaluate(() => {
      if ($('obk')) { $('obk').click(); return; }
      const b = [...document.querySelectorAll('#box button')].filter(x => !x.dataset.vsd && !x.dataset.avl && x.id != 'va' && !x.disabled);
      if (!b.length) throw Error('sem botão: ' + box.innerText.slice(0, 200));
      b[0].click();
    });
    await p.waitForTimeout(15);
  }
  return false;
};

// Falhas: ok(condição, texto). fim() escreve o resultado e sai com 0 (passa) ou 1 (falha).
const falhas = [];
const ok = (c, t) => { if (!c) falhas.push(t); };
const fim = (nome, resumo = '') => {
  if (falhas.length) { console.log('FALHA ' + nome); [...new Set(falhas)].slice(0, 20).forEach(x => console.log('  - ' + x)); process.exitCode = 1; }
  else console.log('PASSA ' + nome + (resumo ? ': ' + resumo : ''));
};
process.on('unhandledRejection', e => { console.log('FALHA ' + path.basename(process.argv[1]) + '\n  - ' + (e.stack || e)); process.exit(1); });

module.exports = { jogo, url, captura, navegador, pagina, abrir, partido, ateMandato, ok, fim };
