# Passagem de trabalho: Rumo à Presidência

Atualizado a 23 de dezembro de 2026. Serve para outra pessoa, ou outra sessão, continuar sem ler o histórico.

## 1. Estado atual

- O jogo é um só ficheiro, `rumo-a-presidencia-v18.1.html` (cerca de 710 KB): CSS, imagens e JavaScript juntos. Não há compilação nem dependências. Abre-se no navegador.
- As alterações por tema estão em `o-que-mudou-na-v18.md`.
- Está completo e jogável do início ao fim: criar partido, campanha, eleição (uma ou duas voltas), posse e mandato de 48 meses.
- A última regressão passou sem erros. Falta o teste do dono do jogo num telemóvel a sério: tudo foi testado em Chromium sem ecrã, com tamanhos de telemóvel.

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

| Commit | O que traz |
| --- | --- |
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
- **Boa campanha:** segue as visitas sugeridas e escolhe a resposta com a maior soma de efeitos, descontando risco e ataques.
- Cada eleição simulada é completa: campanha, eventos, reclamações, recontagens e segunda volta.
- "Boa campanha" é uma regra automática. Uma pessoa pode sair-se melhor ou pior.

### Alvos (valem para cada estilo, não só para a média)

| | Normal | Difícil |
| --- | --- | --- |
| Ao acaso | 15% a 30% | 0% a 10%, a apontar para 5% |
| Boa campanha | 70% a 85% | 25% a 40%, a apontar para 35% |
| Distância mínima entre as duas | 40 pontos | 25 pontos |
| Vitória à primeira volta, boa campanha | 5% a 10% | rara |

### Medido em `f22077e` (1000 eleições por valor)

| Modo | Estilo | Ao acaso | Boa campanha | Primeira volta, boa campanha |
| --- | --- | --- | --- | --- |
| Normal | Reformista | 17% | 78% | 6,5% |
| Normal | Popular | 21% | 82% | 6,8% |
| Normal | Soberanista | 22% | 73% | 5,0% |
| Difícil | Reformista | 4% | 39% | 0,4% |
| Difícil | Popular | 3% | 34% | 0,4% |
| Difícil | Soberanista | 3% | 35% | 0,4% |

Em `f3c5c1c` repetiu-se com uma amostra menor (250 por valor), só para ver se algo mudou. As médias ficaram em 20% e 79% no Normal e 3% e 39% no Difícil. O Reformista no Difícil deu 42%, acima do teto. As regras não mudaram entre os dois commits e uma amostra de 250 varia cerca de 6 pontos, por isso não prova um desvio. É, ainda assim, o valor com menos margem.

### Onde se mexe

Os valores estão no objeto `CT`:

| Parâmetro | Valor | Efeito |
| --- | --- | --- |
| `NV` | 0,06 | Quanto rende uma visita ao partido do jogador |
| `NE` | 0,013 | Quanto rende uma boa resposta. É o que mais separa jogar bem de chutar |
| `NH` | 0,6 | Corte das visitas no Difícil |
| `MO`, `MH` | 1,32 e 1 | Sorte do ritmo da campanha; `MH` ajusta-a no Difícil |
| `VU` | 0,011 | Voto útil nos dois primeiros. Sobe as vitórias à primeira volta |
| `TR`, `TA`, `TD` | 0,34, 0,5 e 0,06 | Votos dos eliminados que vão para o jogador: sem acordo, com acordo e corte no Difícil |
| `RN`, `RH` | 0,029 e 0,0365 | Força diária do rival na segunda volta, em Normal e Difícil |
| `RV`, `RVH` | 0,8 e 1 | Variação dessa força de jogo para jogo, em Normal e Difícil |
| `RP` | 0,0075 | Força extra do rival contra o estilo Popular, só no Difícil |

## 4. Decisões de desenho e porquê

### Eleição
- **Maioria absoluta dos votos válidos.** Pedido do dono: o país é inspirado em Angola, não é uma cópia.
- **O apoio real nunca se mostra.** O jogador vê só a sondagem publicada, com ruído dentro da margem (±3 no país, ±7 por província). O valor nacional é a média das províncias publicadas, para o mapa e as barras baterem certo.
- **A percentagem de voto sai de votos inteiros.** Assim a soma dá sempre 100 e a maioria é testada nos votos, não em valores arredondados.
- **Segunda volta em 14 dias, com os mesmos observadores.** Evita repetir o ecrã de convites.
- **Quem fica fora dos dois primeiros perde o jogo.** Não há papel de oposição para o jogador.
- **A recontagem muda até 0,6% dos votos.** Decide resultados apertados sem virar os claros.
- **Legitimidade:** parte de 35, soma ou tira um terço de credibilidade × impacto de cada observador e dá 8 de bónus com os quatro grupos. No mandato, 55 é neutro. O efeito na oposição está limitado a −10 e +20, porque sem limite a oposição podia começar em zero.
- **O Popular é travado só no Difícil.** Os estilos devem ser diferentes entre si, desde que cada um cumpra os alvos.

### Hora real
- **Só visual.** Não entra nas regras nem nos jogos guardados.
- **Sem data.** A data verdadeira ao lado da data do jogo confundia.
- **Só muda a imagem do topo.** Os cartões ficam claros a qualquer hora, para o texto se ler sempre.
- **Transição por opacidade**, em camadas sobrepostas, para não piscar.

### Mapa
- **Províncias pintadas em vez de bolinhas.** As bolinhas eram fiéis dentro de cada província, mas o número por província era 20 mais um pouco pela população, limitado pela área. Luanda tem 26% do peso e tinha 18 de 562. Em 109 de 200 campanhas simuladas, o líder nacional tinha menos bolinhas do que outro.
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
2. Dizer o que quer na governação, que é o próximo tema.

**Sugestões, ainda não pedidas**
- Dar margem ao Reformista no Difícil (39%, teto de 40%) e ao Soberanista à primeira volta (5,0%, mínimo de 5%).
- Guardar o jogo a meio da campanha. Hoje só o mandato se guarda.
- Mostrar no quadro que a leitura pode ser só ruído quando a mudança cabe na margem de erro.
- Capa inicial com a hora do dia. Hoje mantém o pôr do sol fixo.

## 7. Armadilhas conhecidas

**Código**
- **Ordem do script:** `$` é definido a meio. Código solto que o use antes disso impede o jogo de arrancar. Os toques e o relógio são ligados no fim por isso.
- **Nomes globais:** está tudo no mesmo espaço e os nomes são curtos. `LEG` já é a legenda do mapa, por isso a legitimidade chama-se `LGT`. Procurar sempre antes de criar um nome.
- **`id` repetidos:** a página é uma só e um `id` novo pode já existir noutro ecrã. O relógio usou `rel`, que era o relatório do mês, e desfigurou-o. O teste `ecras` avisa se voltar a acontecer no Painel.
- **Classes CSS repetidas:** `.pt` serve para mais do que uma coisa e chegou a pintar de azul os nomes nas sondagens.
- **Várias regras para o mesmo elemento:** há CSS antigo por cima do qual se foi escrevendo, muitas vezes com `!important`. Confirmar no ecrã.
- **Imagens em base64:** há linhas enormes. Cortar as linhas ao pesquisar.
- **`mode` fica em `"camp"` até à posse.** A fase real da eleição está em `EL.ph`: `camp`, `refl`, `voto`, `noite`, `recl`, `neg` e `fim`.
- **`ACT`** é a lista de partidos em corrida. Na segunda volta tem dois. Percorrer os cinco (`SKS`) nesse momento dá erros.
- **`EL.part`** só é definido na abertura da votação. Saltar esse passo dá votos inválidos.
- **Novo campo no jogo guardado:** tem de entrar em `save`, em `load` e ter valor por omissão para jogos antigos.
- **O botão "Ver sondagem" vem na nota do dia** (`cnote`). É o único acesso à sondagem: um ecrã da campanha sem nota fica sem ele. O teste `eleicao` confirma-o em cada passo.

**Calibração**
- Qualquer mudança em visitas, respostas, rejeição ou transferência de votos mexe nas taxas de vitória. Voltar a medir por estilo, não só a média.
- Medir com 1000 eleições por valor. Com 250, a margem chega a 6 pontos.
- Os parâmetros da segunda volta (`RN`, `RH`, `TR`) têm muito efeito: quase todas as vitórias passam por ela.

**Testes**
- Os testes e a medição da dificuldade estão em `testes/`. O `README.md` dessa pasta diz como se correm.
- Pôr o apoio do jogador a 95 nas províncias já não garante a vitória. Para a forçar, usar `FOR.me=60`.
- O ecrã de observadores (dia 13) prende um teste que carregue sempre no primeiro botão. É preciso carregar em `#obk`.
- Se um teste mudar o apoio depois de a sondagem sair, no mesmo dia, parece que ela está fora da margem. Não está.
