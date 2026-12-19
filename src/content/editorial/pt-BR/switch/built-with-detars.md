---
locale: "pt-BR"
section: "switch"
slug: "built-with-detars"
title: "Como usamos o DeTars para desenvolver o DeTars?"
seoTitle: "Como usamos o DeTars para desenvolver o DeTars? Já temos Claude Code e Codex, então por que o DeTars"
description: "Além do Claude Code e do Codex: na 387ª inspeção, a sessão caiu de 39,6 MB para 2,8 MB, com 0 gravações lentas. Mesmo assim, o recado: não risque o problema ainda."
order: 106
lane: "already"
teaser: "O que exatamente mudar? Quem vai mudar? E, depois, como saber que acertamos mesmo?"
---

Às dez e vinte e quatro da noite, recebemos um relatório.

Dizia que um certo problema não tinha aparecido nem uma vez nas últimas quatro horas e meia.

A IA que escreveu esse relatório já estava na sua 387ª inspeção.

Chega a ser engraçado. Instalamos um bando de IAs no computador para nos ajudar a trabalhar e, agora, precisamos de mais uma IA só para vigiar se esse bando está deixando o computador lento.

## Já temos Claude Code e Codex. Por que usar o DeTars?

Durante o desenvolvimento do DeTars, muitas vezes usamos ao mesmo tempo o Claude Code, o Codex e outros agentes de IA.

E notamos uma coisa curiosa.

À medida que as IAs programam cada vez melhor, o que mais consome tempo, aos poucos, deixa de ser escrever código.

Passa a ser decidir:

<p class="pull"><strong>O que exatamente mudar? Quem vai mudar? E, depois, como saber que acertamos mesmo?</strong></p>

### Um problema real: o usuário diz que “o programa está travando”

Imagine que você está desenvolvendo um aplicativo para desktop.

Um usuário conta que, às vezes, o programa fica muito travado.

Você pode simplesmente abrir o Claude Code e pedir que ele otimize o desempenho.

Mas o problema pode estar num lugar completamente diferente: na renderização da interface, na leitura e gravação em disco, nas tarefas em segundo plano, no banco de dados ou até numa operação que só acontece na primeira vez que alguém usa o programa.

Se você abrir cinco terminais e puser cinco IAs para investigar cada uma por conta própria, claro que talvez encontre a resposta mais rápido.

O problema é que você também passa a ter cinco relatórios de investigação que não param de se atualizar.

Duas dessas IAs podem estar mexendo no mesmo trecho de código.

O que outra delas descobriu pode explicar justamente o que as outras três observaram.

Quem vai ligar os pontos?

### Deixe cada IA fazer aquilo em que é boa

No DeTars, é comum a gente trabalhar assim:

- O Claude Code Opus como [diretor técnico](/pt-br/packs/coding/): entende o problema, identifica a causa raiz e define a direção técnica.
- Modelos GPT cuidando da implementação, dos testes e da coleta de evidências.
- Uma outra IA, independente, conferindo se a mudança deixou passar o problema de verdade.
- O [chefe de gabinete](/pt-br/ai-team/) de olho nas dependências e nos conflitos entre tarefas, e na entrega final.

Isso não é um ranking fixo de modelos, nem uma divisão de trabalho obrigatória.

Você pode decidir quem cuida do quê de acordo com a sua experiência, a cota das suas assinaturas e o que a tarefa pede.

O importante é que **elas podem colaborar no mesmo sistema de trabalho, e você não precisa ser a pessoa que passa o dia copiando e colando entre terminais.**

### Depois de escrever o código, quanto falta para resolver o problema?

Voltando àquele relatório.

O DeTars precisa lembrar de muito trabalho em andamento. Por exemplo, até onde um colega de IA chegou na leitura de um material longo e de onde deve continuar na próxima vez.

Antes, alguns desses registros de onde parou também ficavam espremidos no mesmo arquivo de sessão. O arquivo foi crescendo, e às vezes até uma pequena atualização demorava bastante.

Separamos a parte que ocupava espaço e limpamos as associações de sessão que estavam paradas. Os testes no ambiente de desenvolvimento ficaram bem mais rápidos.

Mas o computador que mais nos importava era este Mac em que desenvolvemos o DeTars todos os dias. Nele estão meses de projetos reais, dezenas de coisas pela metade e hábitos de uso nada padronizados. Não é porque os testes passaram que ele vai fazer a gentileza de travar duas vezes a menos.

Às cinco e cinquenta e dois da tarde, esse Mac recebeu o DeTars 1.3.0.

Quatro horas e meia depois, a IA responsável pelas inspeções conferiu a versão que estava de fato rodando nesse computador e confirmou que aquelas mudanças tinham mesmo sido instaladas. Depois, apresentou estes números:

- Aquele arquivo de sessão caiu de 39,6 MB para 2,8 MB.
- Nos três períodos de observação de seis horas antes da atualização, foram registradas 68, 18 e 9 gravações lentas.
- Nas primeiras quatro horas e meia depois da atualização: 0.

O que mais gostamos, na verdade, foi do recado no fim do relatório: **não risque esse problema da lista ainda.**

Esta noite não estava tão movimentada. E outro cenário, que uma vez fez o serviço em segundo plano parar por 15 segundos, ainda não apareceu. Quando o computador estiver realmente ocupado, vale olhar de novo.

### Você pode fechar o terminal, e o problema continua na lista de alguém

Se é só para mudar um trecho de código, trabalhar no terminal com o Claude Code ou o Codex também nos parece muito prático.

Mas, entre perceber a lentidão, entender a causa, mudar o código, esperar uma versão nova ser instalada e depois esperar uma noite movimentada o bastante, podem se passar vários dias. A essa altura, você já foi cuidar de outras dez coisas.

No DeTars, entregamos esse acompanhamento contínuo a uma tarefa de longo prazo. Ela acorda no horário combinado e continua investigando de onde parou da última vez. O chefe de gabinete consegue relacionar o que ela descobre com o desenvolvimento e a distribuição em andamento e, quando aparece algo que merece a nossa atenção, vem falar com a gente.

A gente não precisou lembrar de repente, às dez e vinte e três da noite, que estava na hora de checar aquele arquivo.

<p class="pull"><strong>Alguém ainda lembrava.</strong></p>
