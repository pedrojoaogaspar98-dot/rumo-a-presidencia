// O JavaScript do jogo compila. Não abre o navegador.
const fs = require('fs'), vm = require('vm'), { jogo, ok, fim } = require('./lib');
let n = 0;
for (const m of fs.readFileSync(jogo, 'utf8').matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)) {
  try { new vm.Script(m[1]); n++; } catch (e) { ok(0, e.message); }
}
ok(n, 'nenhum script encontrado');
fim('sintaxe', n + ' script');
