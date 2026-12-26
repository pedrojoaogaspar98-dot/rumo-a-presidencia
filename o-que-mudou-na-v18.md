# O que mudou da v17 para a v18

A v17 não foi alterada. A v18 é um ficheiro novo, feito só com substituições exatas sobre a v17 (`constroi-v18.py`).

## Regras

| O quê | Antes | Depois |
| --- | --- | --- |
| Oposição por mês em Normal | (52 − aprovação) ÷ 6 | o mesmo, +1 |
| Oposição por mês em Difícil | +2 | +2, igual |
| Estilos | Urbano, Rural, Soberanista antigos | Reformista, Popular, Soberanista novos |
| Efeito dos estilos | campanha e dia da posse | campanha e mandato inteiro, sem bónus na posse |
| Jogos guardados na v17 | | continuam, sem estilo novo, mas com a oposição +1 em Normal |

### Reformista e de mercado
- Campanha: cidades +5, petróleo +4, interior −2, geral −2.
- Investimento estrangeiro +50%.
- Indústria ou Transportes com +10% na última Revisão: impostos +8%.
- Inflação acima de 5%: −0,3 de apoio nas cidades por ponto e por mês, até −2.
- Inflação acima de 8% (nos outros, 20%): Ação Social −3 e Economia −2 por trimestre.
- Responder a protestos e greves não dá Prestígio.

### Popular e social
- Campanha: interior +7, cidades −3, geral −2.
- Fora das cidades: +0,3 de apoio por mês.
- Greves custam metade ao Estado.
- Saúde, Educação ou Ação Social com +10% na última Revisão: +1 nos três a cada 4 meses.
- Transferências sociais: $80 milhões por mês.

### Soberanista e de Estado
- Campanha: petróleo +8, fronteira +8, cidades −4, geral −2.
- Crises de fronteira: metade do dano. Renegociar a dívida poupa mais $20 milhões.
- Petróleo ou Energia com +10% na última Revisão: petróleo +3%.
- Petróleo abaixo de $87,4: a queda pesa 50% mais. Choque do petróleo: dano a dobrar.
- Moeda sob pressão: 50% mais dano.

## Eleições (reformulação)
- Ganha quem passar de 50% dos votos válidos. Sem maioria, há segunda volta entre os dois primeiros.
- Sondagem: intenção de voto com indecisos, rejeição e margem de erro (±3 no país, ±7 por província). O apoio real fica escondido.
- Calendário: 30 dias de campanha, reflexão, votação, noite eleitoral, reclamações e proclamação. A segunda volta tem 14 dias e começa com a negociação de apoios.
- Observadores: até 8 convites, no dia 13 da campanha. Os relatórios definem a legitimidade (0 a 100).
- Legitimidade no mandato: muda a oposição e o apoio na posse e o risco de protestos no primeiro ano. 55 é neutro.
- Dificuldade (em teste, 1000 eleições por grupo): em Normal ganha-se 1% das vezes ao acaso, 95% com boas respostas e a seguir os avisos; em Difícil, 0% e 58%.
- Jogos guardados antes desta alteração continuam sem efeito de legitimidade.

## Campanha
- As respostas e as sugestões de visita aparecem por ordem ao acaso. Os efeitos não mudaram.

## Cores dos partidos
- Paleta única: preto, vermelho, amarelo, verde e azul. O azul é novo na criação do partido.
- O jogador escolhe uma cor e os rivais ficam com as outras quatro, sem repetir: FNR preto, UDA azul, MRA amarelo, BPA vermelho. O rival que perder a cor para o jogador fica com o verde.
- O amarelo aparece em dourado escuro no mapa e nas barras.
- Jogos guardados mantêm a cor do jogador; os rivais passam para a paleta nova.

## População das províncias
- Os pesos da campanha e da eleição passam a ser os habitantes exatos do Censo 2024 (INE): 36.604.681 no total.
- Pesam mais do que antes sobretudo Icolo e Bengo, Lunda Norte e Cunene. Pesam menos Luanda, Cuanza Sul, Huambo, Cubango e Cuando.
- Os 14,4 milhões de eleitores repartem-se pela população.

## Província a deslizar
- Uma visita aos municípios também conta: dá 5 dias de prazo. A visita à cidade continua a dar 10.

## Leitura política em vez de números (em teste)
- "Relatórios das equipas locais" mostram as províncias onde se perde terreno. Os botões têm só o nome da província; os dados dela estão no mapa. Saem os prazos, a proteção e a lista das 21 províncias.
- As percentagens dos rivais por província saem de todo o lado. Fica a do teu partido, com o lugar em que estás.
- A legitimidade e as margens das reclamações passam a palavras, sempre com o nome dos dois partidos.
- Ecrã novo no início da campanha, com os partidos pelo nome completo.
- Deixa de haver nomes de pessoas: só cargos, partidos e instituições.
- O topo mostra só a data e os dias que faltam para as eleições.
- O nome do teu partido aparece sempre inteiro. Nada sai do ecrã no telemóvel, mesmo com letra maior.

## Rivais na campanha (em teste)
- Uma visita à cidade ou aos municípios protege a província: 12 dias na 1.ª volta, 7 na 2.ª. Sem proteção, os rivais crescem lá e fazem comícios.
- As respostas que convêm a um rival também o fazem crescer, em todo o país.
- Há um limite ao que os rivais podem ganhar numa volta, por província e no país.
- **Relatórios das equipas locais:** as três visitas mais urgentes.
- As províncias deixam de ficar expostas todas no mesmo dia.
- **Voto útil (experiência):** nos últimos 7 dias da 1.ª volta, quem lidera a sondagem por mais de 9 pontos recebe votos dos partidos pequenos.
- A sorte escondida da campanha pesa menos. As visitas da 2.ª volta contam o dobro do que contavam.
- "Programa à medida do partido" vale o mesmo nos três estilos. Antes prejudicava o Soberanista.

## Mapa da campanha e da noite eleitoral
- Cada província tem a cor de quem lidera nela, mais forte quanto maior a vantagem: muito curta, curta, clara ou larga. Cinzento claro é empate ou por apurar.
- Tocar numa província abre uma janela pequena com o partido da frente, o resultado do teu partido e o que diz a equipa local. Tocar em qualquer lugar fecha.
- As bolinhas saíram: não representavam bem a força nacional de cada partido.
- A legenda com cores e nomes está sempre por baixo do mapa.

## Sondagens em janelas
- "Ver sondagem" abre uma janela no centro do ecrã, só com os partidos e a percentagem de cada um. Os indecisos ficam no fim.
- Tocar num partido abre outra janela por cima: intenção, rejeição, tendência, províncias fortes e fracas, leitura e relação com o jogador.
- Fechar o partido volta à lista. Tocar fora fecha.
- O quadro fixo por baixo do mapa deixa de existir. Os dados e os cálculos são os mesmos.

## Hora real (só imersão)
- Relógio de 24 h no topo, com a hora do aparelho do jogador. Atualiza a cada minuto.
- A imagem do topo muda com a hora: madrugada (0h–5h59), manhã (6h–11h59), tarde (12h–16h59), entardecer (17h–18h59) e noite (19h–23h59).
- À noite, céu escuro e janelas do Palácio acesas. A passagem entre fases é gradual.
- Não muda regras e não entra nos jogos guardados.

## Ecrãs
- "Cria o teu partido": refeito, com fundo de areia e samakaka. Tocar num estilo abre uma janela com o retrato, a força e o risco, sem números. O ecrã seguinte tem o botão "Continuar". Créditos: 11 px, no fundo, com botão Voltar.
- Menos ruído no mandato: a nota aparece só como "Razoável · 55", sem a palavra "Desempenho" nem legendas. Saíram subtítulos e rodapés que repetiam o título.
- Botões de abrir e fechar, como "Ver relatório completo", ao centro.
- Modo escuro: opção e cores retiradas. O ecrã de abertura fica escuro, por ser imagem.
- Relatório do mês: linha nova "Estilo do partido", com os números. Finanças: nota do efeito nos impostos e no petróleo.

## Textos
- Auditoria ortográfica e gramatical em português de Portugal: brasileirismos, grafias antigas e concordâncias corrigidos. Sem efeito nas regras.

## Mandato: unidades e textos
- Dinheiro com um só formato em todo o jogo: "US$ 3,20 mil milhões", "US$ 202 milhões/mês", "US$ 78,4/barril".
- Indicadores com valor e unidade na mesma linha. Faixa dos ministérios com o texto inteiro.
- Relatório do mês: saldo inicial, entradas, pagamentos, reserva, Fundo Soberano e saldo final.
- Promessa com meta, ponto atual, prazo e o que custa falhar. Aparece logo no primeiro dia.
- O aviso "país a piorar" diz em quê. A ajuda entre ministérios e os botões de verba têm texto novo.
- Alinhamento, regras e valores iguais.

## Mandato: Orçamento anual
- A proposta, a votação na Assembleia e a promulgação passam a acontecer. Antes, aparecia um "pedido de explicações" no lugar delas e o Orçamento nunca mudava.
- O Orçamento aprovado muda a receita mensal a partir de janeiro.
- Só recebes o que pediste, ou menos. O petróleo e as prioridades já não aumentam o Orçamento.
- Pedir mais custa apoio, obras para os deputados, dívida mensal a partir de abril e cansaço nos anos seguintes. Cada custo aparece ligado ao pedido.
- Podes propor um corte de 10%: ganhas apoio e aliviam-se os pagamentos da dívida.
- Cartão novo "Apoio na Assembleia", com sinais, as últimas causas e o botão "Receber os deputados", que gasta o dia.
- Com pouco apoio, os deputados podem bloquear leis e prejudicar Finanças e Justiça.

## Mandato: fecho do mês e Reserva
- No fecho pagam-se primeiro as contas em atraso. A sobra fica no Tesouro, ou vai para o Fundo Soberano ou para a dívida, se o escolheres.
- A Reserva só sai com um botão que o diz. Se faltar dinheiro numa visita, no Conselho ou no reforço às tropas, vês a falta, o custo e as saídas.
- O Tesouro mostra o total em atraso e há quantos meses.
- O pedido de explicações por passar o duodécimo está suspenso, sem castigo. O relatório do mês mostra quanto gastaste e qual era o limite.
- O prémio de Prestígio por não usar a Reserva acabou. O governador do Banco Central reage ao que fizeste, sem números.
- No primeiro mês de atraso ninguém passa do murmúrio: um ministro ou o banco perguntam em privado e o Prestígio não desce.
- O Gabinete mostra durante 5 dias o que te disseram.
- Os prazos são ditos por quem espera: o ministro ou o porta-voz da oposição dizem a data, sem anunciar o castigo.
- Os grupos da População aparecem sempre na mesma ordem. «Crítico» passou a «Muito fraco».
- Dever custa mais quanto maior e mais antigo for o atraso: Prestígio, greve e desempenho nos ministérios sem salário, multa sobre a prestação da dívida, obras paradas e apoio na Assembleia. Ao fim de 3 meses, a Oposição sobe e a Assembleia não aceita pedidos novos.
- Pagos os salários, os ministérios recuperam aos poucos o que perderam, nunca mais do que isso. Pára se os salários voltarem a atrasar.
- Falhar um mês e pagar no seguinte deixou de render mais Prestígio do que pagar sempre.
- O apoio da Assembleia lê-se em palavras. O número só aparece no resultado da votação.
- A posse diz as causas reais da queda do governo.

## Mandato: auditoria
- O botão diz só "Mandar auditar". Custa dinheiro e o dia, sem Prestígio no clique. O resultado chega cerca de 3 meses depois.
- O ministro reage conforme é, e há sinais a meio, nem sempre certos.
- Resultado: corrupção (demitir e anunciar, ou abafar), desarrumação, nada, ou o que já era público. O Prestígio mexe só no fim.
- Um caso abafado pode vir a público.
- A Economia também pode ser auditada, com os mesmos resultados dos outros ministérios.
- Uma auditoria em vão deixa o ministro ofendido: calar-te trava o trabalho dele durante 6 meses; reconhecer o erro torna-o mais cooperante durante 4.
- Os escândalos de corrupção ficaram muito mais raros: são uma dúvida, não uma certeza adiada.
- Um ministro corrupto passa a desperdiçar mais verba. O relatório do mês mostra as perdas dos ministérios auditados.
- Os avisos de desperdício saíram. As perdas veem-se na verba do ministério e no relatório do mês.

## v18.1
- A Marginal substitui a savana na campanha e na faixa fina do Painel. Regras, textos e calibração iguais.
