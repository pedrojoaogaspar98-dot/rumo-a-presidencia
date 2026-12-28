# Testes

Abrem o ficheiro do jogo num navegador sem ecrã e não o alteram. O jogo não usa nada desta pasta.

## Preparar

É preciso Node.js e o Playwright com o Chromium. Nas sessões na nuvem do Claude Code já vêm instalados. Noutro computador, na raiz do repositório:

```
npm install --no-save playwright
npx playwright install chromium
```

## Correr

| Para | Comando | Demora |
| --- | --- | --- |
| **Regressão completa** | `node testes/regressao.js` | cerca de 1 minuto |
| Só alguns testes | `node testes/regressao.js cores hora` | segundos |
| **Dificuldade**, medição rápida | `node testes/dificuldade.js` | cerca de 20 segundos |
| Dificuldade, medição de confiança | `node testes/dificuldade.js 1000` | cerca de 1 minuto |

A regressão escreve `PASSA` ou `FALHA` por teste e termina com código 0 só se tudo passar. Correr depois de qualquer mudança no jogo.

A dificuldade compara as vitórias com os alvos e marca com `*` o que ficar fora. Até ao teste humano, a boa campanha fica acima do alvo de propósito (ver `PASSAGEM.md`). Correr quando se mexer em visitas, respostas, rejeição ou votos. Com 250 eleições a margem é de ±7 pontos, por isso um `*` isolado confirma-se com 1000. Não faz parte da regressão, porque depende da sorte.

Opções da dificuldade: `node testes/dificuldade.js 1000 dificil '{"NV":0.05}'` mede só o Difícil e experimenta outro valor de `CT` sem mudar o jogo.

## O que faz cada script

| Script | O que confirma |
| --- | --- |
| `regressao.js` | Corre todos os testes abaixo, três de cada vez |
| `dificuldade.js` | Percentagem de vitórias, por modo e estilo: ao acaso, boa campanha a seguir os avisos, e atento |
| `rivais.js` | Proteção, prazos iniciais escalonados, tetos partilhados, relatórios sem números, voto útil e igualdade de partida dos estilos |
| `sintaxe.js` | O JavaScript do jogo compila |
| `populacao.js` | Pesos das províncias iguais ao Censo 2024, nas médias e nos eleitores |
| `visitas.js` | Prazo do evento "Província a deslizar": 10 dias pela cidade, 5 pelos municípios |
| `eleicao.js a`, `b`, `c` | Uma eleição completa: vitória à primeira volta, à segunda e resultado apertado |
| `campanha-ao-acaso.js alto`, `baixo` | 40 eleições com cliques ao acaso, sem erros nem becos sem saída |
| `sondagens.js` | 1500 sondagens dentro da margem de erro |
| `mapa.js` | Cor, líder, vantagem e janela de cada província batem com a sondagem, sem percentagens dos rivais |
| `observadores.js` | Legitimidade conforme os observadores convidados |
| `mandato.js` | 16 meses de mandato sem parar nem dar erros |
| `orcamento.js` | De outubro a abril com seis pedidos: obras aceites e recusadas, −5%, rejeição, jogo guardado sem proposta. Apoio do corte só em janeiro e nunca no 4.º ano. Causas no registo, chão do corte, relatório do Tribunal de Contas no voto, Reserva, receber deputados, bloqueio, gravações antigas |
| `fecho.js` | Sobra do mês (Tesouro, Fundo, dívida), atraso pago primeiro, Reserva só com o botão que o diz, duodécimo sem acusação falsa, apoio da Assembleia só em palavras fora do resultado do voto, causas da posse, escada do atraso degrau a degrau, primeiro mês só com murmúrio, reação do Banco Central (depois da escolha, sem números, sem mexer em nada), desperdício fora dos avisos, recuperação depois de pagar, atrasar e pagar repetido sem ganho, usar a Reserva sem ganho, Reserva a tirar só o que falta ao milhão (6 casos e 120 meses seguidos) e sem falar de Prestígio, limite do mês, Assembleia fechada, multa e gravações antigas |
| `dinheiro.js` | A conta das Finanças fecha em vários dias, a linha dos imprevistos baixa com cada gasto, zero em âmbar, receita esperada em janeiro, a composição soma o Orçamento, a receita não o segue, o corte cai primeiro no desperdício e não dá satisfação, a proposta diz a consequência em palavras e a conta dos imprevistos fecha à vista, o que fica por pagar não chega, os quatro sinais do Tribunal de Contas sem castigo no clique, cada gasto com nome no relatório, jogos antigos |
| `contas.js` | O ministro das Finanças avisa uma vez quando a receita cobre as contas três meses seguidos e uma vez quando deixa de cobrir; adiar a dívida ou uma entrada única não contam; o aviso sobrevive a gravar e não mexe em nada; jogos antigos |
| `prazos.js` | A data dita pelo ministro ou pela oposição é mesmo o último dia para responder, a frase não traz castigo, a jogada escondida não se denuncia, grupos em ordem fixa e «Crítico» fora |
| `auditoria.js` | Sem custos à vista antes, dinheiro e dia no arranque, Prestígio de cada resultado, abafar, falha que não se nota, a Economia, risco acumulado de escândalo, desculpa e silêncio nos meses seguintes, e uma auditoria inteira |
| `discursos.js` | Cada discurso abre só nas suas datas |
| `apresentacao.js` | A 320 px, em todos os separadores e ministérios: barra fixa no fundo, valor e unidade na mesma linha, faixa com o texto inteiro, dinheiro com um só formato, milhares que não partem, promessa e avisos completos |
| `ecras.js` | Estilos, janelas da sondagem, substituição de cargo, crise e cartões do Painel |
| `gravacoes.js` | Jogos guardados antigos, cores na noite eleitoral e na segunda volta, "relação contigo" |
| `hora.js` | Relógio e céu conforme a hora |
| `cores.js 390 844` | As 5 cores sem repetições e as janelas da sondagem, nesse tamanho de ecrã |
| `largura.js 360 560` | Nada cortado nem fora do ecrã, da criação do partido ao mandato, e nenhum texto da campanha mostra a mecânica. Terceiro valor: escala da letra |
| `lib.js` | Funções comuns. Não se corre |

## Opções

- `CAPTURAS=1` guarda imagens em `testes/capturas/`, que o git ignora.
- `JOGO=caminho.html` testa outro ficheiro. Sem isto, usa a versão mais alta na raiz.
- `CHROMIUM=caminho` usa outro Chromium.
