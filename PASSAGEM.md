# Passagem de trabalho: Rumo à Presidência

Atualizado a 28 de dezembro de 2026. Serve para outra pessoa, ou outra sessão, continuar sem ler o histórico.

## 1. Estado atual

- O jogo é um só ficheiro, `rumo-a-presidencia-v18.1.html` (cerca de 710 KB): CSS, imagens e JavaScript juntos. Não há compilação nem dependências. Abre-se no navegador.
- As alterações por tema estão em `o-que-mudou-na-v18.md`.
- Está completo e jogável do início ao fim: criar partido, campanha, eleição (uma ou duas voltas), posse e mandato de 48 meses.
- A última regressão passou sem erros. Falta o teste do dono do jogo num telemóvel a sério: tudo foi testado em Chromium sem ecrã, com tamanhos de telemóvel.

### Estado de cada decisão (23 de dezembro de 2026)

| Tema | Estado |
| --- | --- |
| Pesos do Censo 2024 | Implementado na branch, por juntar à `main` |
| Sondagem em janelas e mapa pintado | Implementado na branch, por juntar à `main` |
| Evento "Província a deslizar" | **Implementado** na branch (`7a5ab66`): cidade 10 dias, municípios 5 |
| Princípios do crescimento dos rivais | **Decididos** (secção 4, Rivais). Não implementados |
| Sistema reativo dos rivais, com os valores da ronda 3 (secção 4, Rivais) | **Implementado na branch** (`f39326d`), à espera do teste humano. Sem nova calibração |
| Sorte 0,7 a 1,4 e visitas da 2.ª volta a 10% | **Implementadas na branch** |
| Voto útil condicional na 1.ª volta | **Experiência, implementada na branch**, não é regra final. O dono quer senti-lo a jogar |
| Correções dos estilos e fim do limite próprio de cada rival | **Implementadas na branch** |
| Mecânica invisível, consequência visível | **Decidido e implementado na branch**. O dono parou o primeiro teste por ver a aritmética do motor. Regras na secção 4, Apresentação |
| Aviso com três prioridades | **Implementado na branch** como "Relatórios das equipas locais", sem prazos. O resumo e a lista das 21 províncias saíram |
| Prazos iniciais escalonados | **Implementados na branch**. O Difícil ficou mais fácil (secção 3). Sem nova calibração |
| Nomes de pessoas | **Proibidos no jogo**. Só cargos, ministérios, partidos e instituições. O autor fica nos créditos |
| Alvo da boa campanha | **Aplica-se a quem segue o aviso.** Hoje esse jogador ganha 96% em Normal e 67% em Difícil, acima do alvo. Só se recalibra depois do teste humano |
| Normal atento em 98% | **Aceite** |
| Página "Cria o teu partido" nova | **Aprovada pelo dono e aplicada na branch** (24 de dezembro). Regras na secção 4, Criação do partido |
| Auditoria ortográfica | **Feita na branch**, com as dúvidas decididas pelo dono. Lista completa em `correcoes-de-lingua.md` |
| Junção à `main` | **Não autorizada** |
| Equilíbrio das províncias (custo, resistência, saturação) | **Por decidir**. A proposta de valores está na secção 4, Visitas |
| Auditoria a ministérios, nova regra | **Implementada na branch** (25 de dezembro), à espera do teste do dono. É o molde das outras ações (secção 4, Molde das ações) |
| Médicos, professores e polícia como forças com memória | **Lógica aprovada, não implementada.** Só depois de o dono jogar a auditoria |
| Crises pagas em dinheiro e 12 botões grátis | **Decidido, não implementado.** Recalibração do mandato só depois do molde: ficou mais fácil, porque o risco mensal de escândalo desceu de 20% para 1,5% |
| Votação do Orçamento anual | **Corrigida na branch** (25 de dezembro). Nunca acontecia. Regras na secção 4, Orçamento anual |
| Inventário da base (31 defeitos) e 8 passos | **Ordem aprovada pelo dono** (26 de dezembro). Para no fim de cada passo para ele ver |
| Passo 1: fecho do mês, Reserva e textos falsos | **Testado e APROVADO pelo dono no telemóvel** (26 de dezembro). E3, E4, E9, E10, E11, E12, R1, R3 e R9 fechados. O commit testado é o **`6fa1e67`**. Guardado no GitHub na branch **`passo-1-aprovado`**, que não se mexe (o ambiente recusa etiquetas) |
| O jogo cala-se antes e reage depois | **Regra decidida pelo dono**, implementa-se no passo 7. Revoga «o preço da escolha fica, mostrado no botão». Mapa das 49 ações, 18 forças e 56 crises em `mapa-das-acoes.html` |
| Auditoria da campanha (defeitos C1 a C18) | **Entregue, nada corrigido.** À espera de o dono aprovar a correção do 1.º bloco |
| Passo 2: um só dinheiro | **Aberto.** O dono testou janeiro no telemóvel e pediu quatro correções, já feitas na branch, e depois o aviso das contas. Testou o dia 3 de outubro (proposta do Orçamento) e pediu consequências políticas, já feitas; **falta o resto de outubro**. E2 e R5 fechados. Base de dificuldade: **69/57**. O passo 3 só abre depois de ele dizer que passou. Secção 4, «Um só dinheiro» |
| Passos 3 a 8 | **Não iniciados.** 3 dívida · 4 crises em dinheiro · 5 números sem dono · 6 avisos e pessoas · 7 forças, botões grátis e crises · 8 limpeza e calibração |
| Resto da governação | Muda ação a ação, com ordem do dono |

O que foi feito até aqui:

| Tema | Resumo |
| --- | --- |
| Lotes A, B e C | Textos mais curtos, discursos com datas próprias, cargos, mapa de bolinhas |
| Eleição | Sondagens com indecisos e rejeição, observadores, noite eleitoral, reclamações, segunda volta, legitimidade |
| Dificuldade | Calibrada por modo e por estilo (secção 3) |
| Hora real | Relógio do aparelho e céu do topo conforme a hora, só visual |
| Cores e sondagens | Paleta única de 5 cores e sondagem em janelas sobrepostas |

## 2. Branch e commits

- A referência é a `main`. Todo o trabalho descrito aqui foi feito numa branch à parte e juntou-se à `main` a 23 de dezembro de 2026, sem PR.
- Antes disso, a `main` estava em `f624ae3`.

Depois dessa junção há trabalho só na branch `claude/blissful-galileo-pa87jk`, à espera do teste do dono no telemóvel.

| Commit | O que traz |
| --- | --- |
| «Passo 2: sai o «Não propor» e o corte só dá apoio quando entra em vigor» | Só na branch, a seguir a `170af53`: proposta com quatro opções; o corte do 4.º ano não dá apoio |
| `170af53` | Só na branch, a seguir a `e1a3548`: linhas políticas por opção, conta dos imprevistos à vista, corte sem prémio de satisfação |
| `e1a3548` | Só na branch, a seguir a `f1370bc`: aviso ao fechar e ao reabrir o buraco; teste `contas` |
| `f1370bc` | Só na branch, a seguir a `aff5ceb`: zero em âmbar, dinheiro para imprevistos, receita esperada, faixa que se recolhe |
| `aff5ceb` | Só na branch: Orçamento que só autoriza, corte pelo desperdício, verba para imprevistos, Tribunal de Contas, conta inteira nas Finanças; teste `dinheiro` |
| `6fa1e67` | **Passo 1 aprovado.** Só na branch: prazos ditos por quem espera, grupos em ordem fixa, «Muito fraco», teste `prazos` |
| `8a2a093` | Só na branch: primeiro mês de atraso sem Prestígio, reação do Banco Central, frases de desperdício e das províncias fora |
| `d83624b` | Só na branch: Reserva tira só o que falta, botão da Reserva calado, frase da ajuda fora das páginas, mapa das ações |
| `f75c62f` | Só na branch: passo 1, pedido de explicações suspenso, prémio da Reserva corrigido, gasto e limite no relatório |
| `c77bf30` | Só na branch: passo 1, limite da recuperação, prémios que não se renovam por falhar, folga herdada temporária |
| `4026503` | Só na branch: passo 1, escada do atraso |
| `8f9eea6` | Só na branch: passo 1, fecho do mês, Reserva e textos falsos; teste `fecho` |
| `f999cb9` | Só na branch: Assembleia a pesar mais, à experiência |
| `846dc8f` | Só na branch: texto do mandato outra vez à esquerda |
| `2add615` | Só na branch: unidades, relatório, promessa e textos do mandato; teste `apresentacao` |
| `79442b2` | Só na branch: leituras fáceis sem explicação; botões ao centro |
| `30daa69` | Só na branch: cartões do Painel sem "Desempenho" |
| `f634bb7` | Só na branch: dólares, milhares, meses e registo das correções |
| `685f842` | Só na branch: página de criação do partido e auditoria ortográfica |
| `26a8b7b` | Só na branch: botões de "Onde vais hoje?" mais limpos |
| `3638e00` | Só na branch: camada de apresentação, prazos escalonados e teste `largura` |
| `f39326d` | Só na branch: sistema reativo dos rivais, avisos, voto útil, estilos e testes novos |
| `7a5ab66` | Só na branch: prazo do evento "Província a deslizar" |
| `d0c9cd1` | Só na branch: pesos do Censo 2024 |
| `257a8f1` | Só na branch: mapa pintado por quem lidera |
| `082244b` | Só na branch: sondagem em janelas |
| `3089bb8` | Testes e medição da dificuldade em `testes/` |
| `ae20ddd` | Corrige o relatório do mês, desfigurado pelo relógio |
| `d5a8fde` | Este documento |
| `f3c5c1c` | Paleta única de cores e quadro das sondagens |
| `3222d5c` | Hora real e céu conforme a hora do dia |
| `f22077e` | Equilíbrio dos estilos, Difícil e primeira volta |
| `ec7b7e3` | Primeiro acerto da dificuldade |
| `45f8341` | Reformulação da campanha e da eleição |
| `e0c9e80` | Datas oficiais de discurso sem bloqueio; FNR roxo (cor já substituída) |
| `cca858d` | Lote C: mapa de bolinhas e sondagem com uma só conta |
| `e3a1289` | Lote B |
| `87280dc` | Lote A |

## 3. Calibração da eleição

### Como se mede

- **Ao acaso:** visitas e respostas todas à sorte.
- **Boa campanha:** escolhe a resposta com a maior soma de efeitos, descontando risco e ataques, e visita uma das três prioridades dos avisos.
- **Atento:** as mesmas respostas, e visita a província sem proteção com mais população × força² do rival.
- Cada eleição simulada é completa: campanha, eventos, reclamações, recontagens e segunda volta.
- "Boa campanha" é uma regra automática. Uma pessoa pode sair-se melhor ou pior.

### Alvos novos, para o sistema reativo dos rivais

Definidos pelo dono a 23 de dezembro de 2026. Não se mudam para justificar resultados.

| Modo | Ao acaso | Boa campanha | Jogador atento |
| --- | --- | --- | --- |
| Normal | 0% a 5% | 80% a 90% | 90% a 97% (98% aceite) |
| Difícil | 0% a 5% | 30% a 40% | 60% a 75% |

- **Boa campanha = responde bem e segue os avisos.** Decisão do dono.
- **Vitória à primeira volta:** 2% a 5% em Normal com boa campanha; em Difícil, rara ou nenhuma.
- **Estilos:** menos de 10 pontos entre eles, em Difícil com boa campanha.
- **Jogador atento:** responde bem e visita onde a sondagem mostra o rival forte e o prazo protegido a acabar.
- **Em Difícil, as escolhas têm de explicar mais do resultado do que qualquer fator aleatório individual.**

### Medido no jogo da branch (1000 eleições por valor, margem de ±4 pontos)

Entre parênteses, antes de escalonar os prazos iniciais, com a mesma amostra.

| Modo | Estilo | Ao acaso | Boa campanha | Atento | Primeira volta, boa campanha |
| --- | --- | --- | --- | --- | --- |
| Normal | Reformista | 0% (0) | 95% (93) | 97% (95) | 16% (16) |
| Normal | Popular | 1% (1) | 97% (95) | 99% (98) | 26% (23) |
| Normal | Soberanista | 1% (1) | 96% (94) | 97% (98) | 22% (21) |
| Difícil | Reformista | 0% (0) | 63% (52) | 69% (64) | 0% (0) |
| Difícil | Popular | 0% (0) | 70% (60) | 82% (77) | 0% (0) |
| Difícil | Soberanista | 0% (0) | 68% (53) | 74% (67) | 0% (0) |

**Fora dos alvos, e assim fica até ao teste humano:** a boa campanha (alvo 80% a 90% e 30% a 40%) e a sua vitória à primeira volta em Normal (alvo 2% a 5%), e o Popular atento em Difícil (alvo 60% a 75%). `testes/dificuldade.js` marca-as com `*`.

A `main` ainda tem o sistema antigo: Normal 20% ao acaso e 78% com boa campanha, Difícil 3% e 35%.

### Onde se mexe

Os valores estão no objeto `CT`. Onde há dois, são [1.ª volta, 2.ª volta].

| Parâmetro | Valor | Efeito |
| --- | --- | --- |
| `CR` | Normal [0,7; 2,7], Difícil [0,7; 2,25] | Ritmo da negligência. É o primeiro a mexer se o Difícil estiver fácil |
| `TN`, `TP` | [20; 24] e [24; 30] | Tetos no país e por província |
| `PP`, `SP` | [12; 7] e [7; 3] | Dias protegidos por visita e dias até à força máxima |
| `FM`, `CO`, `FR` | 1,5, 1,5 e 0,7 | Concentração máxima, pontos por comício e força das respostas |
| `UD`, `UM`, `UK`, `UX`, `UR` | 7, 9, 0,5, 16 e 0,15 | Voto útil: dias, vantagem mínima, ritmo, máximo e parte tirada aos pequenos. `UX` a 0 desliga-o |
| `AV` | 5 | Dias de antecedência do aviso |
| `PE` | 3,4 | Valor do programa próprio, igual nos três estilos |
| `V2` | 0,1 | Quanto valem as visitas na segunda volta |
| `NV`, `NE`, `NH` | 0,06, 0,013 e 0,6 | Quanto rende uma visita, uma boa resposta, e corte das visitas no Difícil |
| `MO`, `MH` | 0,23 e 1 | Sorte do ritmo da campanha (0,7 a 1,4); `MH` ajusta-a no Difícil |
| `TR`, `TA`, `TD` | 0,34, 0,5 e 0,06 | Votos dos eliminados que vão para o jogador: sem acordo, com acordo e corte no Difícil |

## 4. Decisões de desenho e porquê

### Eleição
- **Maioria absoluta dos votos válidos.** Pedido do dono: o país é inspirado em Angola, não é uma cópia.
- **O apoio real nunca se mostra.** O jogador vê só a sondagem publicada, com ruído dentro da margem (±3 no país, ±7 por província). O valor nacional é a média das províncias publicadas, para o mapa e as barras baterem certo.
- **A percentagem de voto sai de votos inteiros.** Assim a soma dá sempre 100 e a maioria é testada nos votos, não em valores arredondados.
- **Segunda volta em 14 dias, com os mesmos observadores.** Evita repetir o ecrã de convites.
- **Quem fica fora dos dois primeiros perde o jogo.** Não há papel de oposição para o jogador.
- **A recontagem muda até 0,6% dos votos.** Decide resultados apertados sem virar os claros.
- **Legitimidade:** parte de 35, soma ou tira um terço de credibilidade × impacto de cada observador e dá 8 de bónus com os quatro grupos. No mandato, 55 é neutro. O efeito na oposição está limitado a −10 e +20, porque sem limite a oposição podia começar em zero.

### Apresentação
- **Mecânica invisível, consequência visível.** O jogador decide com leitura política, não com a aritmética do motor.
- **Nunca se mostra:** proteção, dias de prazo, força, tetos, legitimidade em número, nem percentagens dos rivais por província (campanha, noite eleitoral e janelas).
- **Pode mostrar-se:** sondagem e contagem nacionais, a percentagem do próprio jogador em cada província e o lugar em que está. Na campanha vê-se na janela da província, nunca nos botões de "Onde vais hoje?".
- **Quando se fala de uma margem, dizem-se os dois partidos.**
- **`equipa(q)`** traduz o prazo interno numa frase da equipa local. `avisos()` escolhe as três prioridades com a mesma conta de antes.
- **Vantagem no mapa por palavras** (`VANT`): muito curta, curta, clara, larga. Os degraus são os mesmos.
- **Partidos por extenso nas frases** (`oP`, `doP`); a sigla fica para tabelas, legenda e a linha "Relação". `emQ` e `deQ` dão a preposição certa de cada província.
- **Um só relógio:** a data e "Faltam X dias para as eleições". Vota-se no dia seguinte ao último da campanha (`DIA_CAL`).

### Painel
- **Leituras fáceis não se explicam.** Regra do dono para o jogo inteiro: nada de rótulos, legendas ou subtítulos que repetem o que o ecrã já mostra. A nota é só "Razoável · 55 ↑" com a barra, sem a palavra "Desempenho" nem a legenda dos níveis.
- **Rodapé dos indicadores** (`ng`): só aparece se estiver em `NSV` ou disser algo que o título não diz (`nsOk`), como "Neste mandato".
- **Fica o que não se adivinha:** regras do Fundo Soberano, da revisão do orçamento e do Prestígio, avisos e consequências.
- **Botões de abrir e fechar** (`fold`): sempre ao centro, e o nome diz o que abrem ("Destino da verba", nunca "Ver para onde vai").
- **Texto alinhado à esquerda em todo o mandato; ao centro só os botões.** Centrar os textos foi tentado e o dono mandou desfazer: mudava a cara do jogo. Não repetir.
- **Dinheiro: só `money()` o escreve.** "US$ 3,20 mil milhões", "US$ 157,9 mil milhões", "US$ 202 milhões/mês". Duas casas até 100 mil milhões, uma daí para cima. Nunca "M" nem "mil M". Petróleo: `barril()`, "US$ 78,4/barril".
- **Indicadores:** valor e unidade na mesma linha; se não couber, o cartão alarga.
- **Faixa dos ministérios:** texto inteiro, em várias linhas se for preciso. Já não desliza.
- **Relatório do mês:** do saldo inicial ao saldo final, com todas as parcelas (`RB.t`, `RB.u` Reserva, `RB.f` Fundo, `RB.z` dívida amortizada). Em janeiro não entra receita: é regra do jogo (`buildSch`), não erro.
- **Promessa** (`prmTx`): texto, meta, ponto atual, prazo e custo. Falhar custa **Prestígio**, não aprovação. `prmCt` repete a conta de `prmChk`: se uma mudar, muda a outra.

### Molde das ações (decidido pelo dono)
**O jogo cala-se antes e reage depois.** O jogador decide por raciocínio, não por cálculo: quem agradar, quem é mais perigoso irritado, quem se consegue conter.
- **O botão cala-se.** Sem custos políticos, números ou avisos. Fica **revogada** a exceção «o preço da escolha fica, mostrado no botão».
- **Dinheiro é facto e mostra-se:** quanto devo, quanto falta, quanto sai da Reserva.
- **O Prestígio não é taxa no clique.** Mexe no fim, pelo que aconteceu.
- **O aviso vem de pessoas e instituições,** nunca do sistema: ministro, sindicato, general, pais, oposição. Diz factos («segundo mês em atraso», «greve para dia 15»), nunca consequências calculadas, setas, cores de perigo ou contagens.
- **A irritação sobe em quatro sinais:** murmúrio em privado, pressão pública, ameaça com data, consequência. Só no quarto mexe o Prestígio.
- **Cada um soa à sua maneira.** Professores fazem greve; militares calam-se, e o silêncio é o aviso. Nenhum ecrã ordena os perigos por tamanho.
- **Alguém se ressente** sempre. Não fazer nada também tem preço. Não pode haver botão grátis.
- **Prazos (decidido e feito):** a data é dita por quem espera (`rqV`, `opV`). A frase traz a data e a intenção de quem fala, **nunca o castigo**: isso acontece na mesma, mas descobre-se. O dia dito é o último em que ainda se responde; antes, o sistema dizia o dia seguinte, já tarde de mais. Saiu também o aviso «se adiares mais N vezes, o pedido caduca».
- **Notas (decidido e feito):** grupos sempre na mesma ordem, «Muito fraco» em vez de «Crítico». Palavra, número e seta ficam: são estado, e o presidente conhece o estado. O aviso «Em nível fraco» do Gabinete **sai no passo 7**, quando houver pessoas a avisar no lugar dele.
- **Cores (DECIDIDO, executa-se no passo 7, não reabrir):** uma cor neutra nos grupos e ministérios, com os sinais já prontos. O mapa das províncias mantém as cores.
- **Só depois de decidir o mapa ação a ação:** botões com custo ou ganho, tabela da exoneração e «Se falhares: −N» na promessa. Porquê: tirar números antes de haver sinais deixava o jogador cego.
- **Aba «Recados» (sugestão do dono para o passo 7, registada, não implementada):** aba em baixo com ligações, mensagens e conversas em privado, o «Disseram-te» incluído. Cada entrada diz quem e como chegou («ligação do governador», «comunicado do sindicato», «recado do ministro»). Ordem cronológica, nunca por urgência, sem contadores nem cores de alarme. Responde-se dentro de cada conversa, àquela pessoa. Por resolver: já há cinco abas; sem contador, como se nota que chegou um recado com data.
- **Decide-se no passo 7:** o espaço nas abas e a linha neutra no Gabinete. A linha, se existir, mostra o recado **mais recente, nunca o mais urgente** (decidido).
- **«Falar com o povo» (`ct`) MORRE no passo 7, dentro dos Recados (decidido).** Confirmado: é resposta à oposição com nome de outra coisa, e grátis. Só responde à oposição: anula a jogada (Oposição −3) e não mexe em nenhum grupo. Protesto ou greve: Prestígio +2, ou 0 no estilo Reformista. Assembleia ou imprensa: Prestígio −3. O nome engana. No passo 7 dá lugar às respostas próprias na conversa do porta-voz.
- **Decisão tomada não espera** pelo passo 7: as frases de desperdício e das províncias saíram logo.
- **Notas do teste do passo 1, a cumprir nos passos seguintes:**
  - **Dinheiro é facto e mostra-se antes.** O subsídio aos combustíveis só dizia os 60 milhões depois de aceite. Vale para todas as crises (passo 4).
  - **«O governador do Banco Central reagiu»** aparece em «Hoje» logo abaixo da fala dele. É repetição: sai com os Recados, ou antes se o dono quiser.
  - **Finanças:** o «faltam» não batia com o Disponível e o «a pagar», porque a receita prevista não aparece. O cartão «Por pagar» mostrava a falta. **Resolvido no passo 2.**
- **Onde se ouvem as pessoas:** `diz(mês, dia, texto)` mostra a frase no Gabinete, em «Disseram-te», durante 5 dias (`VZ`, `vozG`). A faixa passa depressa e o relatório está dobrado. **Foi acrescento do Claude, não pedido pelo dono, e está em teste.** Se os sinais precisam de um sítio, esse sítio decide-se com o dono, como os outros ecrãs. Até lá, não pôr lá vozes novas.

### Fecho do mês, Reserva e atraso (passo 1)
- **Sobra (`SBR`, `levaSobra`):** no fecho, `pagaAtr` paga primeiro os atrasos, do mais antigo para o mais recente. O resto fica no Tesouro, salvo escolha no "Resumo do mês". A escolha não passa para o mês seguinte: nada vai para o Fundo sozinho. Amortizar baixa a prestação 0,5% do valor por mês, a mesma regra do Fundo.
- **Reserva (`pedeCx`, `payG`, `contas`):** ordem do dono, "nunca ir à Reserva sem eu saber". Antes de gastar mostra a falta e a Reserva antes e depois. **Sai só o que falta, ao milhão, sem blocos**: a sobra do fecho nunca é dinheiro da Reserva. O texto do Prestígio saiu do botão, sem substituto. Nas Finanças, o cartão só aparece quando falta mesmo dinheiro (`rsvF`). No Conselho delegado não há volta: o Vice-Presidente já decidiu.
- **Uma pergunta por conta:** sem blocos, cada conta sem cobertura pergunta por si. Em meses com receita cortada, 2,4 perguntas em média e 6 no máximo.
- **Limite do mês:** `gasM` (tudo o que saiu, sem atrasos antigos) contra Orçamento ÷ 12 (`gasL`). Desde o passo 2 contam também viagens, pedidos dos ministérios e desvios.
- **Apoio da Assembleia:** fora do resultado do voto, só `asPal()`, "subiu" e "desceu". Sem barra, porque a largura entregava o valor.
- **Posse (`POSC`):** está ao lado de `causas()`. **Só se promete na posse o que o motor faz.** Quando o passo 4 mudar a derrota por Finanças, muda-se a posse na mesma tarefa.
- **Dificuldade, mesmos mandatos de antes, com a escada:** Normal, de 20,9 para 22,4 meses e de 2,9 para 4,0% de reeleições; outro jogador automático, de 19,6 para 21,0 e de 2,4 para 3,4%; Difícil, de 17,8 para 19,0 e de 2,1 para 2,4%. Um pouco mais fácil. Não se afinou nada.

**Escada do atraso (E10), implementada. Valores em `ATV`, conta em `atrPr` e `atrasoFx`.** `n` = meses de atraso, `g` = total em atraso ÷ US$ 3,20 mil milhões. Tudo soma, por ordem do dono de ver o total:
- **1.º mês: só murmúrio** (`atMur`). O ministro do setor, o das Finanças ou o banco perguntam em privado; o Prestígio não mexe. Dinheiro (multa) e desempenho mexem. **Regra do dono:** o Prestígio mexe na consequência, não no atraso, e não se fura a regra para salvar a dificuldade.
- **Prestígio, a partir do 2.º mês:** −(1 + 3g + n − 1), até −15. Com dívida vencida, mais −2, **fora do teto** (máximo 17). Perdem-se também os prémios de contas em dia: cerca de 1,5 num mês normal e mais 6 no mês em que saía o de estabilidade.
- **Prémios (`PRB` em `PT`):** valem metade por cada repetição em 3 meses. Falhar devolvia-os ao valor inteiro e falhar um mês em quatro rendia mais do que pagar sempre (5,1 contra 3,8 por mês). Agora um mês com atraso conta como repetição, e nenhum padrão testado rende mais.
- **Salários:** ministérios do setor −2, −2, −3 por mês; greve a partir do 2.º mês (Satisfação −2 por setor). Sem nenhum salário em atraso, recuperam 2 por mês até voltar o que perderam, nunca acima; as províncias voltam na mesma proporção (`GRV`). Pára se algum setor voltar a atrasar.
- **Multa por atraso:** 2, 3, 4, 5, 6% ao mês, só sobre a prestação vencida, nunca sobre a dívida total nem sobre multas. O ecrã compara-a com os Bilhetes.
- **Fornecedores:** obras paradas e −1, −2, −3.
- **Assembleia:** −1 por mês de atraso, até −5. A partir do 3.º mês não recebe o Presidente nem aceita pedidos de aumento.
- **Oposição**, a partir do 3.º mês: n − 1 + 2g, até +8, contando só o que não é salário. Os salários somam só +1.
- **Porquê a recuperação:** o dono queria 3 meses de salários recuperáveis (eram 77% de quedas até ao mês 20, contra 49% de quem paga). Tirar só a Oposição deixava 76%: o que condenava era a queda dos ministérios nunca voltar. Alvo aprovado: 60%, mais ou menos 5. Medido então: 61%, contra 50% de quem paga.
- **Medição de 26 de dezembro** (3 meses sem pagar salários; quedas até ao mês 20; 569 mandatos, os mesmos nas duas últimas linhas; 452 na primeira):

  | Versão | Deve 3 meses | Paga sempre |
  | --- | --- | --- |
  | Aprovada (`4026503`) | 60% | 50% |
  | `d83624b`, Reserva exata | 71,5% | 60,6% |
  | Hoje | 72,8% | 61,3% |

  **O salto vem da Reserva exata**, e escapou na altura porque não se voltou a medir: repondo só os lotes de US$ 500 milhões, volta a 63% e 49%. O troco de cada lote era dinheiro no bolso. As decisões de hoje mexem cerca de 1 ponto. 
- **BASE NOVA, decidida pelo dono a 26 de dezembro: 73% (deve 3 meses) e 61% (paga sempre).** A de 60/50 morreu. A causa foi a Reserva exata tirar o troco dos lotes. A Reserva exata fica e não se afina nada agora, porque o passo 2 volta a mexer no dinheiro. O passo 2 comparou-se com 73/61 e criou a base seguinte, **69/57**.
- **Aliados:** o atraso não aciona a cobrança do aliado (`ALK`), para não haver Oposição escondida por cima.

**Folga herdada: MORREU no passo 2**, como decidido.

**Para o passo 5 (decisão do dono, não mexer antes):** a greve tira Satisfação, que é decorativa (E7). Ou a Satisfação passa a contar, ou a greve tira Aprovação.

**Pedido de explicações:** voltou no passo 2, pelo Tribunal de Contas. O antigo (`PEX`, `ogeEv`) saiu do código.

**Governador do Banco Central (`BCR`, `bcUsou`, `bcFecho`, `bcMes`):** entrou no lugar do prémio por não usar a Reserva, que saiu. Porquê: prémio que se perde sem saber é cálculo escondido. Reage **depois** da escolha, sem números, e **não mexe em nada**.
- **Usou:** fala no dia seguinte, uma vez por mês. A sós, na rádio ao 2.º mês seguido, falta à cerimónia ao 3.º; com a Reserva quase vazia, entra sem bater.
- **Recusou a Reserva e deixou por pagar:** fala no dia 2 do mês seguinte.
- **Voltou a não a usar** depois de a ter usado, ou 3 meses seguidos sem lhe tocar (depois, uma vez por ano): elogia. Nos outros meses cala-se.

### Auditoria (valores em `AUV`)
- **Arranque:** dia e um quinto da verba mensal (US$ 10 a 40 milhões), só do Disponível. Uma de cada vez no governo, uma por ano em cada ministério. Resultado em 80 a 100 dias.
- **Reação do ministro**, pela lealdade: acima de 68 colabora; 45 a 68 abranda o trabalho; abaixo de 45 fala à imprensa ou esconde papéis.
- **Sinal a meio:** engana 1 vez em 5.
- **Corrupção** (integridade abaixo de 35), provada 4 em 5 vezes, 3 em 5 com papéis escondidos. O jogador escolhe: demitir e anunciar (Prestígio +8, Assembleia −4, Oposição +3) ou abafar (fica leal e deixa de roubar; 3% por mês de vazar, 6% se já saiu, e aí perde-se o dobro de um escândalo normal).
- **Já era pública:** Prestígio +3 e o ministro cai sozinho.
- **Desleixo** (desperdício acima de 12%): Prestígio −2, desperdício −3 pontos em 3 meses.
- **Nada:** Prestígio −5, e escolhe-se. Nunca mexe na Lealdade, que é traço da pessoa.
  - **Pedir desculpa** (`GRT`): gasta o dia e dá Oposição +2. O ministro fica grato 4 meses: no 1.º e no 3.º, a entrega em curso chega um mês mais cedo ou, sem entrega, o ministério sobe 1.
  - **Calar** (`OFN`): ofendido 6 meses. No 1.º, no 3.º e no 5.º, a entrega atrasa um mês ou o ministério desce 1. Em cada mês, 5% de hipótese de se demitir.
- **A equipa falhou e havia corrupção:** ecrã e registo iguais aos de "nada". O jogador não sabe. O escândalo, se vier, custa mais 5.
- **Risco mensal de escândalo de um corrupto:** 1,5% se nunca foi auditado; depois de uma auditoria falhada, começa em 1,5% e sobe 0,25 por mês, até 4% (5%, 12% e 29% acumulados em 3, 6 e 12 meses). A regra antiga era 20% fixo, ou seja, 93% num ano. As duas desceram juntas: se só uma descesse, falhar uma auditoria protegia o corrupto.
- **Economia:** custa sempre US$ 25 milhões, o meio da escala dos outros, porque não tem verba e o desvio possível é o mesmo (US$ 300 milhões). Tem os mesmos resultados. O desperdício conta-se só por quem a dirige; no desleixo, o desempenho sobe 1 por mês durante 3 meses; o relatório avisa dos contratos caros, sem valor.
- **Porquê o desperdício do corrupto (+4 pontos):** antes, a corrupção não mexia no desperdício, e o sinal que o dono pediu não existia. O relatório do mês mostra as perdas dos ministérios auditados durante 6 meses.
- **Medido em 20 000 auditorias:** às cegas rende em média −2,6 de Prestígio; seguindo a pista dos serviços de informação, +0,5. "Nada" com perdas ainda altas é corrupção em 1 de cada 4 casos.

### Assembleia a pesar mais: implementada na branch, à experiência
Aprovada pelo dono a 25 de dezembro para ele jogar. **Não afinar mais em simulação** até ele dizer como correu. Valores em `ASV`.
- **Causa à vista (condição do dono):** o ecrã da votação lista o que veio do pedido (obras, apoio, corte, cansaço, Tribunal de Contas). A dívida automática do pedido saiu no passo 2. O cartão "Apoio na Assembleia" mostra as últimas 3 causas em 6 meses (`ASR`).
- **−5%** (o −10% saiu no passo 2): apoio +10 e limpa o cansaço, os valores que o −10% tinha. Foi assim que se mediu.
- **Não propor:** retirado do ecrã a 28 de dezembro, por ordem do dono (era sempre pior do que pedir o mesmo).
- **Recusar as obras:** apoio −4, além do corte. Este valor não estava na tabela aprovada; foi dito ao dono.
- **Receber deputados:** +5, gasta o dia, uma vez por mês, metade em meses seguidos.
- **Obras sem dinheiro:** pergunta antes de ir à Reserva.
- **Episódios:** lista em `episodios-assembleia.md`, por aprovar. Não estão no jogo; até lá o apoio não tem os ±12 por trimestre da simulação.
- **Último ano:** o Orçamento votado em novembro de 2030 só valeria depois do mandato.
- **Tudo o que vem abaixo sobre dívida do pedido é história:** a regra saiu no passo 2.

Proposta como foi simulada:
Descoberta: `dvm()` é fixo (US$ 1,35 mil milhões por mês), seja qual for a dívida. Por isso pedir mais no Orçamento não custa nada.
- **Apoio preciso (escondido):** 44 para o mesmo valor, 54 para +5%, 64 para +10%; mais 8 por cada ano seguido a pedir mais; ambiente de ±8 à sorte.
- **Contrapartidas**, só ao pedir mais: US$ 20 milhões × (15 + pontos em falta). Quem recusa leva corte de 1,5% por ponto em falta, até 25%. Com 30 em falta: rejeitado, menos 5%, apoio −4.
- **Depois do voto:** apoio −12 (+10%), −6 (+5%), +3 (mesmo valor). Com corte, −2.
- **Dívida:** a partir de abril, 30% do aumento mensal da receita vai para a dívida, até ao fim do mandato.
- **Apoio:** (aprovação − 55) / 10 por mês, 3% de volta aos 60, contas por pagar −1 por mês, escândalo −4, episódio de ±12 por trimestre, receber deputados +5 (metade em meses seguidos). Abaixo de 60, 2% por ponto e por mês de bloqueio (Finanças −4, Justiça −2).
- **Validado com 6 000 mandatos novos por estratégia** (pontuação e reeleição): sempre +10%, 22,7 e 22,7%; mesmo valor, 23,1 e 22,8%; sempre +5%, 23,6 e 23,8%; conforme o apoio, 24,2 e 24,3%. As três diferenças para a última estão fora da margem de erro.
- **Limites:** o jogador automático conhece o apoio preciso, menos o ambiente; ler 8 pontos por excesso tirou 1,4 pontos num ensaio. O petróleo previsto, as prioridades e o −10% não entraram.

### Abafar contra demitir: desenho registado, por implementar
O dono parou a afinação até a Assembleia pesar. A Assembleia já pesa na branch, mas o dono quer jogar primeiro. O jogo mantém os valores de `AUV`.
- **Sucessor:** nunca garantido. O jogador escolhe entre três candidatos sorteados, cada um com dois sinais vagos (competência, lealdade ou integridade), errados 1 vez em 5, e aguenta a escolha.
- **Aliados do ministro:** cada colega tem uma ligação escondida a ele, mais provável no mesmo cartão. A reação cresce com a soma das ligações, sem limiar: a Assembleia desce, a Oposição sobe (mais quanto mais fraca a Assembleia) e os colegas ligados perdem Lealdade.
- **Abafar:** favores de US$ 20 milhões por mês, a subir com o tempo. O aumento está por decidir.
- **Recusado pelo dono:** competência mínima garantida e salto nos 60 de apoio.
- **Critério:** simular sempre demitir, sempre abafar e decidir conforme o momento; a terceira tem de ganhar. Até aqui não ganhou: com +20 milhões por mês, empatam todas (margem de 1 ponto em 2 400 mandatos por estratégia); com +10, abafar ganha a demitir por pouco.
- **Cuidado ao simular:** duas vezes, um resultado bom nas primeiras sementes não se confirmou com mandatos novos. Validar sempre com sementes por usar.

### Orçamento anual
- **Passos:** proposta em outubro (−5%, o mesmo, +5% ou +10%), votação em novembro, promulgação em dezembro. Em janeiro muda o que se pode gastar, nunca a receita. Cada opção mostra antes o que se paga por mês e o que falta ou sobra com a receita de hoje.
- **Só se recebe o que se pediu, ou menos.** Petróleo, prioridades, dívida e execução deixaram de mexer na autorização. O preço do petróleo continua a mexer na receita mensal (`proxEnt`), mas não na dívida.
- **Votação:** decide-se uma vez e fica em `OGP.r` (`g` pontos em falta, `f` cansaço, `cp` preço das obras, `cf` parte do preço que vem do cansaço, `t` resultado, `L` linhas com a causa). Só vai para o registo ao carregar em "Continuar".

### Um só dinheiro (passo 2): implementado na branch, à espera do teste
Valores por mês, em mil milhões de dólares.

- **O Orçamento (`OGE`) só autoriza.** Não mexe na receita. Abre em 40,32 por ano (`OG0`): dívida 1,35 (`DVB`) + verbas dos ministérios 1,85 (`NB`) + **verba para imprevistos** 0,16 (`IMP`).
- **O que se paga** continua em 3,20: dívida 1,35, salários 0,76, funcionamento e obras 1,09. A linha «Pensões» saiu e o 0,17 está dentro das verbas, sem nome inventado (decisão do dono).
- **As necessidades dos ministérios não seguem o Orçamento** (`NB` fixo). Pedir mais dá-lhes mais; cortar tira-lhes.
- **O corte cai primeiro no desperdício** (`dgCalc`), que não passa abaixo de 1% da verba. Só vale para o Orçamento anual, não para a revisão semestral.
- **O que ficar por pagar** em funcionamento e obras não chega aos ministérios nesse mês (`chega`). A previsão da Revisão não conta com isso (`dgCalc(k,1)`).
- **Sem −10%, e chão de 95% (`OGMIN`).** O corte dos deputados podia chegar a 25% e condenava o mandato; fica no mesmo limite do corte do Presidente. **O chão foi acrescento do Claude**, dito ao dono.
- **Toda a despesa passa por uma porta** (`pagaG`) e conta para o Orçamento. `RB.mx` guarda o nome de cada gasto e o relatório mostra viagens, pedidos dos ministérios, desvios, investimento. «Outros movimentos» deve ficar vazio.
- **Finanças (`fiCards`):** três cartões. A conta do mês (há + entra − paga = falta ou sobra), o Orçamento do ano e a dívida. A dívida em % do PIB usa agora o PIB verdadeiro. O peso da prestação nos pagamentos do mês é outra percentagem, com nome próprio.

- **Correções do teste de janeiro (pedidas pelo dono):**
  - **Zero é âmbar:** «Não sobra nada». Verde só acima de zero, vermelho quando falta (`sobL`, `livL`, cores em `COR`).
  - **Os imprevistos têm dinheiro:** o Disponível inicial passou de 3,20 para 3,36, menos o que a campanha tiver custado. Por baixo da sobra, «Fica para imprevistos» e «Livre» (`impFica`). Tudo o que sai fora das contas certas gasta primeiro essa linha; só depois baixa o «Livre». Renova-se em cada mês, até ao que houver. **Só apresenta:** os botões continuam a contar com toda a sobra (`lvr`). Vale nas Finanças e no cimo dos Ministérios.
  - **Efeito na dificuldade, sem afinar:** quem paga sempre, de 60,4 para 60,2%; quem deve 3 meses, de 68,9 para 69,1% (os mesmos 492 mandatos, antes e depois). Dentro do acaso. A base continua 69/57.
  - **Receita esperada em janeiro:** é a conta que o motor usa no fecho (`proxEnt`, por `recPrev`), cerca de 3,14 por mês. Muda com o petróleo e com os acontecimentos.
  - **Faixa do ministério (`BND`, `bndV`):** recolhe-se ao fim de 5 segundos ou com um toque; fica uma seta que a volta a abrir. Reaparece ao abrir um ministério ou quando o texto muda.

**O buraco entre receita e obrigações fica como está** (decisão do dono, 26 de dezembro). É ele que cria a tensão de governar, com a condição de governar bem o conseguir fechar. Não se mexe nos valores.

Medido com jogadores automáticos, 200 mandatos por linha, sem mexer no jogo. «Fecha» é a receita cobrir as contas três meses seguidos; o mês é o primeiro dos três, contado em meses depois de janeiro da posse (7 é agosto):

| Caminho | Fecha | Mês típico (8 em cada 10) |
| --- | --- | --- |
| Jogador comum | 38% | 6 (2 a 17) |
| Bom jogador, aposta na receita | 86% | 7 (2 a 13) |
| Bom jogador, −5% uma vez | 72% | 6 (1 a 16) |
| Bom jogador, receita e um corte | 90% | 7 (2 a 12) |

- Em 44% dos jogos bem jogados que fecham, volta a abrir três meses seguidos. O bom jogador que nunca fecha perde quase sempre por causa do petróleo barato.
- Cortar desperdício não baixa a conta: os ministérios trabalham melhor com a mesma verba. Só o corte do Orçamento a baixa.
- Quem aposta na receita junta um mês inteiro de contas em caixa, em 72% dos jogos, a partir do mês 13 (fevereiro do 2.º ano): a tensão acaba aí.

**Proposta do Orçamento (`ogeP`, pedido do dono, 28 de dezembro):**
- **Uma linha de palavras por opção** (`ogPal`), por baixo do dinheiro. É uma **exceção aprovada à regra** de calar o custo político antes da escolha: só neste ecrã, e sem números.
- A linha do corte segue a conta (`ogCai`): «Corta sobretudo desperdício» enquanto o desperdício absorver mais de metade do corte, «Serviços mais fracos» depois.
- «O voto depende do apoio que tens e do ambiente deste ano.» Não há sorte no voto: o ambiente é sorteado em outubro.
- **A conta fecha à vista** (`ogMes`): autorizado por mês = contas + verba para imprevistos. Com dívida abatida, aparece uma terceira parcela.
- **O corte já não dá satisfação** (`Wn` em `dgCalc`). O jogo premeia ministérios com pouco desperdício e o corte criava esse prémio. Agora a satisfação só olha para o desperdício da casa, que baixa com auditorias e melhores ministros. O desperdício mostrado (`W`) continua a ser o verdadeiro.

Dificuldade, 500 mandatos por célula, os mesmos antes e depois (`c` comum, `b` bom jogador):

| Cai antes do fim do mandato | Antes | Depois |
| --- | --- | --- |
| Pede o mesmo | c 96% · b 45% | c 96% · b 45% |
| Corta uma vez | c 92% · b 39% | c 94% · b 40% |
| Corta duas vezes seguidas | c 99% · b 81% | c 100% · b 83% |

- Aprovação de quem corta uma vez, contra pedir o mesmo, um ano depois do corte: de +2 para +1. **Cortar uma vez continua a compensar;** cortar duas perde o mandato.
- A base 69/57 não muda: mede quem não corta.
- **PARA O PASSO 7, ordem do dono:** alguém perder com o corte (ministros ou funcionários que reagem nos meses seguintes).
- **«Não propor este ano» saiu do ecrã** (ordem do dono): não havia cenário em que fosse a melhor jogada. O motor ainda entende `OGP.no`, para jogos guardados a meio.
- **O apoio de quem corta (+10) só chega em janeiro**, quando o corte entra em vigor (`ogeEx`, marca `P.ex`). No 4.º ano nunca entra, por isso não dá nada, e a linha deixa de dizer que os deputados aplaudem (`ogUlt`). Efeito na dificuldade dentro do acaso (500 mandatos): corta uma vez, comum 94 para 93%, bom 40 para 41%.
- **Como ler as quedas:** «cair» é perder o mandato antes dos 48 meses (fim de governo ou golpe). Chegar ao fim não é ganhar a reeleição. A base **69/57** é o jogador comum, só até ao mês 20 e só quem estava vivo em setembro; na mesma janela, estes jogos dão 55%, o mesmo que a base dentro do acaso. Até ao fim, o comum cai 96%: 19% no 1.º ano, 50% no 2.º, 18% no 3.º e 9% no 4.º.
- **POR DECIDIR:** nunca houve alvo para o mandato inteiro. 96% e 45% são o que o jogo dá hoje, não uma calibração. O jogador comum simulado escolhe com muito ruído. Decidir no passo 8, depois de o dono jogar.

**Aviso das contas (`COB`, `cobFecho`, `cobQ`, `cobEv`):** o ministro das Finanças pede para falar, num ecrã de decisão, como o Tribunal de Contas.
- «Pela primeira vez, a receita cobre as contas», no mês a seguir ao terceiro mês seguido. «A receita deixou de cobrir as contas», ao fim de três meses seguidos sem cobrir, e só depois do primeiro aviso.
- **Uma vez cada por mandato.** Mostra os dois totais dos três meses. Não dá conselho e não mexe em nada.
- Conta petróleo e impostos contra as contas do mês nas Finanças, cheias e greves incluídas. Fundo, investimento, Bilhetes e a entrada única de um acontecimento não contam. Uma prestação adiada conta como paga.
- É mais exigente do que a medição de cima, que deixava de fora os custos de cheias e secas. No jogo sai em 40% dos mandatos do jogador comum e em 86% dos do bom jogador, em regra em outubro ou novembro do 1.º ano.
- Um jogo guardado antigo começa a contar do zero.

**Tribunal de Contas (`TCO`, `tcFecho`, `tcEv`, `tcVoto`):** soma gasto e autorizado desde janeiro. No fim de cada trimestre acima, sobe um sinal; dentro do limite, volta ao zero.
- 1.º em privado · 2.º pedido público (explicar gasta o dia, ou não responder) · 3.º anuncia o relatório para o voto de novembro · 4.º a consequência.
- **Consequência:** só depois do 3.º sinal e se em novembro ainda estiver acima. Apoio na Assembleia −4 a quem explicou, −8 a quem não respondeu (`ASV.tcR`, `ASV.tcI`). Valores do Claude, por aprovar.
- **Nada mexe no clique.** Os ecrãs dizem os factos, nunca o castigo. Dezembro acima abre o ano seguinte com o 1.º sinal.

**Medido no jogo implementado (26 de dezembro).** Quedas até ao mês 20:

| Caso | Base do passo 1 | Protótipo | Jogo (991 mandatos) |
| --- | --- | --- | --- |
| Deve 3 meses | 73% | 69% | 67% |
| Paga sempre | 61% | 57% | 57% |

- **BASE DESTE PASSO: 69/57**, registada por ordem do dono. O passo 3 compara-se com ela.

Tribunal de Contas, por cada 100 anos completos (400 mandatos por linha, pedindo o mesmo valor):

| Jogador simulado | Trimestres acima | 1.º | 2.º | 3.º | Consequência |
| --- | --- | --- | --- | --- | --- |
| Não olha para o limite, comum | 83% | 164 | 117 | 88 | 75 |
| Não olha para o limite, bom governo | 70% | 135 | 89 | 65 | 55 |
| Só gasta se couber, comum | 49% | 139 | 65 | 28 | 20 |
| Só gasta se couber, bom governo | 28% | 84 | 28 | 10 | 6 |

- **É mais do que se disse no desenho (47% e 23%).** O protótipo não contava pedidos dos ministérios, cimeiras nem desvios. Contadas todas as portas, quem não olha para o limite gasta 3,45 e quem olha gasta 3,36, contra 3,36 autorizados.
- **Os 5% não se mexeram:** não se afina em simulação. O dono decide depois de jogar.
- **Ignorar o Tribunal** baixa o apoio na Assembleia cerca de 4 pontos ao fim de 24 meses (60 para 56) e não muda as quedas.

**Caminhos, medidos no protótipo** (chega ao fim do mandato; 800 mandatos nas linhas com *, 400 nas outras):

| Caminho | Comum | Bom governo |
| --- | --- | --- |
| −5% uma vez, depois o mesmo * | 9% | 16% |
| −5% todos os anos | 1% | 3% |
| O mesmo * | 5% | 11% |
| +5% todos os anos * | 10% | 22% |
| +10% todos os anos | 7% | 20% |

- No jogo implementado, −5% uma vez deu 10 e 16%, o mesmo 5 e 11%, +5% 10 e 24%, +10% 8 e 22% (400 mandatos por valor).
- **DÍVIDA DE DESENHO, ordem do dono:** +5% ser a melhor escolha aceita-se só até ao passo 3. Rever depois dele; se continuar a ganhar sempre, volta-se a isto.
- **PARA O PASSO 3, ordem do dono (por desenhar; só abre depois de ele fechar o passo 2 com o teste de outubro):**
  - a dívida como destino do dinheiro a mais, a partir do mês 13;
  - guardar nos meses bons como defesa contra o petróleo a 30 dólares.
- **BURACO DE DESENHO, a tratar no passo 3:** o acordo com os EUA pode repetir-se todos os meses quase de graça. Custa 30 milhões e, quando corre bem, melhora a economia e traz investimento. Não corrigir antes.
- **Jogos guardados (`umDin`, marca `UMD`):** Orçamento +3,92, nunca abaixo do chão; pedido de −10% a meio passa a −5%; a dívida dos pedidos antigos sai.
- **Por medir:** revisão semestral com dinheiro a sério e jogador humano.

### Criação do partido
- **Só apresentação.** Os valores dos estilos (`ID`) não mudaram.
- **Fundo:** areia com samakaka gasta, como estampada à mão, mais fraca em cima e mais forte nas margens. O dono rejeitou o mapa de Angola e um padrão forte.
- **Estilo:** tocar abre uma janela com retrato, força e risco, sem números. Só o botão "Escolher este estilo" muda a escolha. Escolhido: letra forte e moldura dourada, sem seta nem visto.
- **Nome do terceiro estilo:** "Soberanista e de Estado". "De ordem" foi um engano.
- **Nível:** interruptor Normal/Difícil com uma frase por baixo (`LV`).
- **Botões:** "Começar a campanha" na criação, "Continuar" na apresentação dos partidos.

### Língua
- Português de Portugal com o Acordo de 1990 (setor, tática, receção). Evitar brasileirismos.
- Meses e dias da semana com minúscula, salvo no início da frase. Dólares sempre "US$ 60 milhões". Milhares com espaço: "3 000". Nos dois casos o espaço é não separável (U+00A0).

### Hora real
- **Só visual.** Não entra nas regras nem nos jogos guardados.
- **Sem data.** A data verdadeira ao lado da data do jogo confundia.
- **Só muda a imagem do topo.** Os cartões ficam claros a qualquer hora, para o texto se ler sempre.
- **Transição por opacidade**, em camadas sobrepostas, para não piscar.

### População
- **Fonte única: Censo 2024 do INE**, 36 604 681 habitantes, na constante `POP`. Os pesos antigos eram arredondados e sem fonte conhecida.
- **Pesos puramente populacionais.** Médias nacionais, votos, visitas, comícios dos rivais e sugestões usam o número exato. Só se arredonda ao mostrar.
- **Os limites de província pequena (1,1 milhões) e grande (1,7 milhões) aplicam-se ao Censo.** Cunene, Lunda Norte, Icolo e Bengo e Malanje deixaram de ser pequenas; Cunene e Lunda Norte passaram a grandes.
- **Eleitores:** 14,4 milhões (`ELEIT`), repartidos pela população. Participação de 65% na primeira volta e 60% na segunda, com ±2,5 pontos por província. Não há dados de adultos por província.
- **No mandato a população ainda não conta:** a aprovação dá o mesmo peso a todas as províncias. Fica para o tema da governação.

### Visitas
- **"Província a deslizar":** a visita à cidade dá 10 dias de prazo e a visita aos municípios dá 5.
- **Custo, resistência e saturação: proposta POR APROVAR, não implementada.** Hoje a primeira visita leva o apoio interno a 95 em qualquer província, e o custo são só dias (1 perto de Luanda, 3 longe, mais 1 nos municípios).
- **Valores propostos, simulados numa cópia e dentro dos alvos com 1000 eleições:**
  - Dias: cidade 2, Luanda 3, municípios mais 1.
  - Resistência: ganho = 50% do que falta até 95 × min(1; (0,7 / milhões de habitantes)^0,3) × lealdade. Lealdade: 1 menos 1% por ponto do líder adversário acima de 30%, mínimo 0,7.
  - Primeira visita: a dobrar até 0,7 milhões, a descer em linha reta até ao normal nos 2,4 milhões. A resistência não reduz a notoriedade; a lealdade, a saturação e o bónus aplicam-se às duas.
  - Saturação: 100%, 30%, 12%, 4%. Recupera um degrau a cada 12 dias.
  - Afinação: `NV` 0,045, `NH` 0,64, base da notoriedade 0,30 + 0,45 × raiz dos milhões, votos tirados ao rival 0,525 do ganho. Na segunda volta, 12% do ganho local.

### Rivais (implementado na branch)
1. **Domínio:** conquistar uma província dá vantagem real, sem penalização automática por sucesso.
2. **Negligência:** ignorar uma região abre oportunidade aos rivais, proporcional, limitada e assente no apoio que já lá têm.
3. **Saturação:** repetir ações rende menos ao jogador, sem dar votos aos rivais.
4. **Reação, não sorteio:** os rivais reagem à campanha, sem multiplicadores aleatórios escondidos.
5. **As duas voltas** seguem a mesma lógica, com números próprios.

Porquê: na auditoria, o crescimento sorteado do rival na segunda volta (`EL.rr`) decidia mais do que as escolhas. Em Difícil, com boa campanha, a vitória nessa volta ia de 89% a 0% conforme o sorteio.

Base em simulação: sistema B (crescimento por negligência), `MO` 0,23 (sorte 0,7 a 1,4) e visitas da segunda volta a 10% do ganho local, em vez de 5%. 

**Como funciona no código:** `negligencia`, `rivais` (comícios) e `ctema` (respostas) fazem pedidos; `cresce` é o único sítio que os aplica e guarda os tetos em `EL.rs`. `util` é o voto útil. `avisos` e `protL` escolhem as prioridades. `prazos0` escalona os prazos iniciais.

- **Negligência:** por dia, província e camada, `G × negligência × F` pontos. Saem do jogador e repartem-se pelos rivais conforme a parte de cada um na província no início da volta. `F` = mínimo entre 1,5 e `n.º de partidos × soma(parte²) ÷ soma(parte)`, só com rivais. Abranda a partir de metade de cada teto.
- **Prazos iniciais escalonados** (`EL.rs.d0`): sem visita, a primeira proteção acaba entre os dias 6 e 18 (metade do desvio na 2.ª volta), em vez de no mesmo dia nas 21. Trios de população parecida somam cerca de zero, por isso a média continua em 12 e 7. A ordem muda de partida para partida.
- **Comícios:** 1,5 pontos na camada, com saturação 100/42/21/8%. Só onde o prazo acabou.
- **Respostas:** 70% da força de hoje, em todas as províncias, mesmo nas protegidas.
- **Tetos:** nacional e provincial, partilhados pelas três fontes e por todos os rivais. Sem limite próprio por rival.
- **O que um teto corta perde-se.** Não passa para outro rival.
- **Voto útil:** nos últimos 7 dias da 1.ª volta, se o líder da sondagem publicada tem mais de 9 pontos de vantagem, recebe por dia 0,5 × (vantagem − 9) pontos dos partidos do 3.º lugar para baixo, até 16 no total e no máximo 15% do apoio deles por dia. Vale para qualquer partido.
- **Estilos:** o desvio regional do apoio de partida desconta-se em separado na cidade e nos municípios; "Programa à medida do partido" passa a valer 3,4 em média nacional nos três estilos.

| Valor | 1.ª volta | 2.ª volta |
| --- | --- | --- |
| `G` Normal / Difícil | 0,7 / 0,7 | 2,7 / 2,25 |
| Teto nacional | 20 | 24 |
| Teto por província | 24 | 30 |
| Prazo protegido | 12 dias | 7 dias |
| Subida até ao máximo | 7 dias | 3 dias |

Antes de escalonar os prazos iniciais, o jogo dava os mesmos números que a cópia validada, dia a dia, em 120 campanhas com as mesmas sementes. Única diferença deliberada: a força dos rivais regista-se no início da volta, antes da primeira resposta (milésimas de ponto).

Validação na cópia, 1000 eleições por grupo. Aqui a boa campanha ainda não seguia os avisos:

| Modo | Ao acaso | Boa campanha | Atento |
| --- | --- | --- | --- |
| Normal | 0,8% | 85,3% | 98,1% |
| Difícil | 0,0% | 38,2% | 74,7% |

- **Falha:** Normal atento, 1 ponto acima do alvo. Entra em conflito com a vitória à 1.ª volta.
- **Vitória à 1.ª volta:** Normal boa 4,8%, atento 24,5%. Difícil: 1 em 3000.
- **Estilos, Difícil boa:** Reformista 31%, Popular 38%, Soberanista 36% (1500 por estilo). Na validação, com 333 por estilo, a diferença foi de 12 pontos.
- **Boa campanha a seguir o aviso:** 95,8% em Normal e 57,5% em Difícil. Sai dos alvos.
- **Escolhas no resultado (Shapley, três perfis):** Difícil 64%, maior sorte 12%. Normal 86% e 5%.
- **Tetos:** nunca atingidos em 6000 eleições. Uso médio da 1.ª volta em Difícil: 16 de 20.

**Causas do desequilíbrio dos estilos, encontradas na ronda 3**
- "Programa à medida do partido" valia ao Soberanista −1,3 de média nacional, contra +0,6 no Reformista e +1,2 no Popular. A soma dos efeitos parece a melhor (8), mas os ganhos caem em províncias pouco povoadas.
- O apoio de partida é acertado para 14,65% de voto nos três, mas a normalização trata cidade e municípios como iguais. O Reformista fica com apoio interno mais alto e multiplicador mais baixo, e cada resposta rende-lhe menos.
- As duas causas continuam na `main`. Na branch estão corrigidas, e o cartão do Reformista diz que a campanha dele é um pouco mais difícil.

### Mapa
- **Províncias pintadas em vez de bolinhas.** As bolinhas eram fiéis dentro de cada província, mas o número por província era 20 mais um pouco pela população, limitado pela área. Luanda tinha 26% do peso e só 18 de 562. Em 109 de 200 campanhas simuladas, o líder nacional tinha menos bolinhas do que outro.
- **Quatro tons por vantagem** (`TONS`, `tomDe`): 1–2, 3–5, 6–10 e 11 ou mais pontos. Os limites vêm das vantagens medidas, com mediana de 2 a 4 pontos na primeira volta.
- **O mapa diz quem lidera onde, não quem ganha o país.** Uma província grande e pouco povoada pinta mais do que Luanda.
- **Líder e vantagem saem de `lidera`**, com os mesmos números inteiros que a janela mostra.
- **Na noite eleitoral**, a janela mostra os votos de todos os partidos, porque são resultados e não sondagem.
- **A legenda voltou à campanha**, porque a lista das sondagens deixou de estar ao lado do mapa.

### Sondagens
- **Janelas em vez de um quadro fixo.** "Ver sondagem" abre a lista e tocar num partido abre a janela dele por cima. Pedido do dono: a página ficava longa e rolava até lá abaixo.
- **A lista só tem partidos e percentagens.** A rejeição, a margem e o resto estão na janela do partido.
- **A janela do partido ocupa cerca de um terço do ecrã.** Por isso as províncias ficam numa só linha: três quando cabem, senão duas ou uma.

### Cores
- **Os rivais têm cor preferida:** FNR preto, UDA azul, MRA amarelo, BPA vermelho. O verde é a cor de reserva para quem a perder para o jogador. Assim muda no máximo um rival.
- **A atribuição calcula-se a partir da cor do jogador** (`corDe`), por isso é estável e não se guarda.
- **Amarelo escurecido** no mapa e nas barras, para se ver sobre fundo claro.
- **O nome aparece sempre junto da cor**, por causa do daltonismo.
- **Estilo dos rivais** (por exemplo, "Social e do interior"): é só texto, escrito a partir dos temas de cada um. Não tem efeito nas regras.

## 5. Como se calcula a "relação contigo"

Aparece na janela de cada partido, só nos rivais e só na primeira volta. Código: `quadro` e `dispo`.

### Contra quem se compara

A pergunta é: "se este partido ficar de fora, apoia-te contra quem?"

1. Tira-se da última sondagem publicada o jogador e o partido do quadro.
2. Dos três rivais que sobram, escolhe-se o que tem mais intenção de voto. É esse o adversário provável.
3. Em caso de empate na sondagem, conta a ordem FNR, UDA, MRA, BPA.

Exemplo: se a sondagem dá MRA 15%, FNR 14%, BPA 14% e UDA 13%, os quadros de FNR, BPA e UDA comparam-te com o MRA. O quadro do próprio MRA compara-te com o FNR, que é o mais forte dos outros. Por isso o adversário indicado muda de quadro para quadro e de sondagem para sondagem.

### A conta

`disposição = 0,40 + (rejeição do adversário − a tua rejeição) ÷ 100 − 0,15 se forem aliados naturais + 0,08 se estás à frente do adversário`

- **Aliados naturais:** FNR com BPA, e UDA com MRA. É o campo `part` de cada rival.
- **Rejeição e posição:** as da sondagem publicada.

| Resultado | Texto no quadro | Disposição |
| --- | --- | --- |
| acima de 0,50 | próximo de ti | alta |
| acima de 0,35, até 0,50 | a meio caminho | média |
| até 0,35 | distante de ti | baixa |

Exemplo: quadro da UDA, adversário MRA com 33% de rejeição, tu com 25% e à frente. `0,40 + 0,08 − 0,15 + 0,08 = 0,41`, ou seja, "a meio caminho", disposição média.

### O que isto não é

- **Não há distância ideológica no jogo.** "Próximo" e "distante" são outra forma de dizer a mesma disposição.
- **É uma previsão.** A negociação usa a mesma função, mas com a rejeição real (escondida), os votos contados e o adversário que de facto passou. Pode dar outro resultado.
- **Na negociação, a oferta soma à disposição:** +0,35 com cargos e +0,18 com um compromisso de políticas. Esse total é a probabilidade de aceitarem. Se recusarem, ou se não negociares, há 55% de hipóteses de apoiarem o rival; senão, dão liberdade de voto.
- **Na segunda volta**, o quadro do rival diz só que é o teu adversário.

## 6. O que falta fazer

**Do dono do jogo**
1. Testar num telemóvel a sério: campanha, noite eleitoral, segunda volta, quadro das sondagens e relógio.
2. Depois do teste, dizer se o voto útil fica e se o Difícil está fácil de mais para quem segue os avisos. Só então se recalibra.
3. Decidir o equilíbrio das províncias.
4. Dizer se as alterações da branch vão para a `main`.
5. Jogar a auditoria nova. Se estiver certa, seguem-se as forças, as crises pagas em dinheiro e os 12 botões grátis.
6. Ler o mapa em conjunto e decidir cada botão com custo. À espera: Impor ordem, Reforço às tropas, Visitar, Fundo Soberano, tabela da exoneração, promessa.
7. **Testar o passo 2 no telemóvel:** a conta inteira nas Finanças, o Orçamento a autorizar sem criar receita, a verba para imprevistos com nome, o Tribunal de Contas. Só depois abre o passo 3.
8. No passo 7, fechar o desenho da aba «Recados» (secção 4), para onde vai o «Disseram-te».

**Sugestões, ainda não pedidas**
- Decidir se a aprovação no mandato passa a pesar pela população.
- Guardar o jogo a meio da campanha. Hoje só o mandato se guarda.
- Mostrar no quadro que a leitura pode ser só ruído quando a mudança cabe na margem de erro.
- Capa inicial com a hora do dia. Hoje mantém o pôr do sol fixo.

## 7. Armadilhas conhecidas

**Código**
- **Ordem do script:** `$` é definido a meio. Código solto que o use antes disso impede o jogo de arrancar. Os toques e o relógio são ligados no fim por isso.
- **Nomes globais:** está tudo no mesmo espaço e os nomes são curtos. `LEG` já é a legenda do mapa, por isso a legitimidade chama-se `LGT`. Procurar sempre antes de criar um nome.
- **`id` repetidos:** a página é uma só e um `id` novo pode já existir noutro ecrã. O relógio usou `rel`, que era o relatório do mês, e desfigurou-o. O teste `ecras` avisa se voltar a acontecer no Painel.
- **Classes CSS repetidas:** `.pr` e `.pv` já existem e desfiguraram a lista das províncias. `.pt` serve para mais do que uma coisa e chegou a pintar de azul os nomes nas sondagens.
- **Várias regras para o mesmo elemento:** há CSS antigo por cima do qual se foi escrevendo, muitas vezes com `!important`. Confirmar no ecrã.
- **Imagens em base64:** há linhas enormes. Cortar as linhas ao pesquisar.
- **`mode` fica em `"camp"` até à posse.** A fase real da eleição está em `EL.ph`: `camp`, `refl`, `voto`, `noite`, `recl`, `neg` e `fim`.
- **`ACT`** é a lista de partidos em corrida. Na segunda volta tem dois. Percorrer os cinco (`SKS`) nesse momento dá erros.
- **`EL.part`** só é definido na abertura da votação. Saltar esse passo dá votos inválidos.
- **Novo campo no jogo guardado:** tem de entrar em `save`, em `load` e ter valor por omissão para jogos antigos.
- **O botão "Ver sondagem" vem na nota do dia** (`cnote`). É o único acesso à sondagem: um ecrã da campanha sem nota fica sem ele. O teste `eleicao` confirma-o em cada passo.

- **Dois prazos parecidos:** o evento "Província a deslizar" conta 10 dias (5 nos municípios) e a proteção conta 12. O evento pode aparecer numa província que ainda tem 1 ou 2 dias de proteção. Não se mexeu para não alterar a calibração.
- **O aviso mostra só um rival:** o mais forte no país, ou o da segunda volta. No mapa, essa província pode ter outro líder.
- **Uma resposta no mesmo dia muda o apoio real depois de a sondagem sair.** A margem de erro só se testa no momento da publicação.

- **Largura no telemóvel:** `scrollWidth <= innerWidth` engana em emulação móvel, porque a página afasta e `innerWidth` cresce com ela. Comparar com a largura do aparelho, como faz `largura.js`.
- **Nome do partido:** até 24 letras, escolhido pelo jogador. Nunca `nowrap` com reticências; deixar partir a linha.

- **Capturas de página inteira enganam:** com `fullPage: true`, a barra de baixo aparece a meio da página. Capturar só o que se vê no ecrã.
- **A promessa escolhe-se depois de o Painel estar desenhado:** é preciso `renderPn()` a seguir, ou o Gabinete não a mostra no primeiro dia.

- **Medir a dificuldade em cada ronda que mexa em dinheiro,** mesmo que pareça só um acerto. A Reserva exata subiu as quedas 11 pontos sem ninguém dar por isso.
- **Medir o atraso exige injetar a dívida antes do fecho das contas** (logo a seguir a `levaSobra()`). Injetada depois, o motor não a vê e todos os casos dão o mesmo.
- **Um mês com atraso fica marcado em `PHIST` com valor 0** no 1.º mês. Sem essa marca, falhar e pagar voltava a renovar os prémios (`prN`).
- **Teste que falha por acaso:** o `auditoria` falhava cerca de 1 vez em 50 porque deitava fora a fila inteira de decisões, com o resultado da auditoria lá dentro. O defeito era do teste. Tirar da fila só a primeira decisão.
- **O título de uma crise é também chave** da tabela `DSE`. Mudar o título obriga a mudar a chave, ou a crise perde os efeitos nos ministérios.

- **`dg(k)` rebenta em `ec`:** a Economia não tem verba nem gavetas (`DGD`). A auditoria trata-a à parte (`auW`, `AUV.ec`, `AUM`). Confirmar `DGD[k]` antes de usar `dg`.
- **O dia 1 nunca é executado:** o tempo corre a partir do dia 2. Um acontecimento marcado para o dia 1 perde-se sem erro.
- **Passos do Orçamento anual na agenda:** `schedDecs` guarda só a letra `q` (`p` proposta, `v` votação, `i` promulgação) e `armDec` vai buscar o ecrã a `OGF`. Uma decisão nova sem marca desaparece sem aviso: foi este o defeito que escondeu a votação desde o início.
- **Dinheiro novo passa sempre por `pagaG` (sai) ou `entraD` (entra).** Mexer em `tes` à mão tira a despesa do Orçamento e do relatório. Exceções: `payG`, `pagaAtr`, `levaSobra` e as obras dos deputados.
- **A ordem de `fluxo().sai` importa:** 0 salários, 1 dívida, do 2 em diante funcionamento. `estEv`, `chega` e as Finanças contam com ela.
- **Um protótipo mede o que conta.** O do passo 2 não contava todas as portas de despesa e deu metade dos trimestres acima do limite. Medir outra vez no jogo implementado.
- **`proxEnt` escreve em `WHYL`.** Para só espreitar a receita esperada, usar `recPrev`, que repõe o texto.
- **`AU` é o som.** A auditoria usa `AUV`.
- **`pagaG` só toca na Reserva com o modo `"r"`.** Um gasto novo do jogador, crises incluídas, chama primeiro `pedeCx` e passa-lhe o modo escolhido. Só `usaRsv`, `payG`, `ogeDec` e o botão manual mexem em `rsv`.
- **A janela de `pedeCx` é o `avf`, que `hud()` fecha.** Quem a abrir não pode chamar `hud()` a seguir.
- **`livre0` arredonda à 9.ª casa.** Sem isso, 3,20 − 3,20 dava negativo e o primeiro dia dizia "Por pagar US$ 0".
- **Comparar com zero exato no desperdício engana:** 10% certos dão 0,0999… ou 0,1000… conforme a conta e mudam a satisfação. Ao medir antes e depois, confirmar que o grupo que não devia mudar fica igual.
- **Procurar um número solto num ecrã falha por acaso:** o teste `fecho` procurava o apoio «61» e apanhava uma receita de «US$ 3,61». Tirar primeiro os valores em dinheiro.
- **Nos simuladores, substituir `pedeCx`.** Sem resposta, o gasto não acontece.
- **Conspirações nos testes do mandato:** cerca de 1 em 200 mandatos acaba à sorte por chefia desleal. `orcamento.js` fixa a lealdade por isso.

- **`rsvU` fica a 1 depois de usar a Reserva** e só volta a 0 no fecho. Um teste que corra vários casos seguidos tem de o repor.

**Calibração**
- Qualquer mudança em visitas, respostas, rejeição ou transferência de votos mexe nas taxas de vitória. Voltar a medir por estilo, não só a média.
- Medir com 1000 eleições por valor. Com 250, a margem chega a 6 pontos.
- Os parâmetros da segunda volta (`CR`, `TR`) têm muito efeito: quase todas as vitórias passam por ela.

- **Teto baixo com ritmo alto vira imposto fixo:** o rival bate no teto faça o jogador o que fizer. Ver sempre quantos jogos chegam ao teto.
- **Efeitos por tipo de província não são médias nacionais.** Somar os números de uma resposta engana: pesar sempre pela população.
- **Taxas por estilo precisam de cerca de 1500 eleições cada.** Com 333, a margem da diferença é de ±7 pontos.
- **Comparar pontos de vitória com percentagem explicada é erro:** são medidas diferentes. Usar só uma conta para todos os fatores.

**Testes**
- Os testes e a medição da dificuldade estão em `testes/`. O `README.md` dessa pasta diz como se correm.
- Pôr o apoio do jogador a 95 nas províncias já não garante a vitória. Para a forçar, usar `FOR.me=60`.
- **`largura` falha por acaso cerca de 1 vez em 20**, com "não chegou ao mandato: ?". O teste força uma segunda volta ganha por 1 ponto, e a auditoria ou a recontagem podem virá-la. Repetir esse tamanho; se passar, não é erro.
- O ecrã de observadores (dia 13) prende um teste que carregue sempre no primeiro botão. É preciso carregar em `#obk`.
- Se um teste mudar o apoio depois de a sondagem sair, no mesmo dia, parece que ela está fora da margem. Não está.
