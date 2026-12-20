---
locale: "pt-BR"
section: "switch"
slug: "orca-eight-agents"
title: "Por que um guia viral de 46 mil visualizações sobre o Orca virou o melhor motivo para migrar para o DeTars"
seoTitle: "Apagando incêndio com 8 IAs no Orca? O que um relato real revela sobre Orca vs. DeTars | DeTars"
description: "Um usuário avançado do Orca publicou um roteiro em 6 passos para domar 8 IAs — e admitiu que a segunda semana foi só apagando incêndio. Olhando as regras caseiras, limpezas manuais de memória e o plugin que ele precisou criar, fica claro por que o DeTars flui melhor de fábrica."
order: 108
lane: "already"
teaser: "Tudo o que um usuário avançado do Orca precisou remendar com oito regras caseiras, limpezas manuais de memória e um plugin próprio de progresso já vem pronto de fábrica no DeTars."
---

Há poucos dias, um relato longo sobre o uso real do Orca viralizou no X.

O criador 数字生命king (`@shjinjn14110`) detalhou como organiza oito IAs dentro do Orca para dar conta da rotina diária. O post bateu rápido mais de 46 mil visualizações ([post original](https://x.com/shjinjn14110/status/2133866896998994408)) e, no vídeo de 15 minutos que acompanha o guia, ele conta que até o próprio fundador do Orca foi lá curtir o setup.

Justiça seja feita: não é uma resenha rasa nem desabafo de iniciante apanhando para instalar o programa. Ele usa o Orca de verdade no dia a dia para tocar produção de vídeos curtos, artigos longos, bases de clientes e scripts — e foi tão fundo que chegou a programar e publicar o próprio plugin no [diretório oficial de plugins da comunidade Orca](https://orca.dev/plugins/kingkk469/orca-cloud-progress) só para manter o fluxo de pé.

E é exatamente por ser um usuário que levou o Orca ao limite que a confissão logo na abertura do post bate tão forte:

> **“Na primeira semana tudo vai no embalo da novidade. Na segunda, você passa quase todo dia apagando incêndio: tudo fica cada vez mais lento, os tokens somem do nada, uma regra nova faz os bots brigarem entre si e, quando acumulam tarefas, você não faz ideia de qual travou.”**

Se você lê o roteiro em seis passos dele e assiste ao vídeo com calma, salta aos olhos uma ironia difícil de ignorar:

**Um guia viral feito para mostrar o quanto o Orca é poderoso acaba virando o argumento mais claro de por que o DeTars é muito mais leve de usar no dia a dia.**

---

## Cinco camadas de “estrutura de equipe” que ele teve de construir no braço para o Orca funcionar

Colocando o checklist de sobrevivência dele lado a lado, fica evidente que mais da metade do esforço foi gasto usando **disciplina de prompt, isolamento manual de janelas e plugins próprios** para tapar uma camada organizacional que o Orca simplesmente não traz.

### 1. “Tudo ficou lento e queimou tokens” → Lei rígida de “sala de reunião vs. oficina” e cartões manuais de revezamento

O instinto natural de quem instala o Orca é continuar trabalhando dentro do Bot que já conhece bem o seu jeito. O criador trata de cortar isso logo de cara: botou trabalho pesado dentro do Bot, em dois dias o contexto explode, as respostas se arrastam e cada mensagem relê o histórico inteiro até a conta de tokens ir para o espaço.

A saída que ele arranjou é criar um Bot “Controle Central” zerado, colar um prompt enorme obrigando-o a apenas definir o rumo, despachar a tarefa e responder só uma linha (“enviado”), enquanto todo trabalho de verdade precisa abrir numa janela limpa de projeto. E quando a tarefa fica longa, ainda é preciso mandar a IA escrever um cartão de progresso de no máximo 25 linhas e **abrir manualmente outra janela do zero para passar o bastão**.

**No DeTars:**  
O [**chefe de gabinete**](/pt-br/ai-team/) (que acompanha o quadro geral) e as tarefas individuais do Cowork com seus próprios diretores (que colocam a mão na massa) já nascem separados na arquitetura do software — não dependem de você rezar para a IA lembrar das regras de um prompt gigante.  
E tarefas longas não quebram quando o contexto cresce: o DeTars faz compressão de contexto e continuidade de forma nativa. Mesmo que um projeto rode por vários dias e passe de 900 mil tokens acumulados, você pode trocar no meio do caminho para um modelo com janela bem menor e seguir exatamente de onde parou — sem cartão de 25 linhas e sem revezamento manual de janela.

### 2. “Mudou uma regra, os bots começaram a brigar entre si” → Desligar a memória nativa e fazer faxina manual toda semana

Depois de testar na prática, a recomendação dele é direta: **desligue a organização automática de memória noturna do Orca** — a memória nativa puxa todo tipo de ruído do dia a dia e vira bagunça rápido.

O remédio foi montar uma base de conhecimento paralela em três camadas (LLM Wiki), fazer faxina manual toda semana e centralizar todas as regras, tom de voz e convenções de nome em um único “Regulamento Geral da Equipe”, para que mudar uma instrução num Bot não deixe outros cinco falando o contrário.

**No DeTars:**  
Suas notas e sua memória de longo prazo ficam no seu próprio disco rígido (as notas são arquivos Markdown comuns), continuam intactas quando você troca de modelo e são compartilhadas entre os diferentes espaços de trabalho — sem copiar e colar o mesmo contexto e as mesmas regras em oito janelas separadas. Quando você usa um modelo na nuvem, só os dados necessários para a tarefa atual seguem para o provedor escolhido; todo o histórico acumulado continua nas suas mãos.  
O chefe de gabinete também revisa periodicamente o que o DeTars guardou: se algo saiu do rumo ou você mudou de ideia, basta avisar uma vez que ele atualiza o registro — sem precisar desligar a memória nativa para reinventar a roda.

### 3. “Com várias tarefas rodando, você não sabe quem travou” → Passagem de bastão no escuro que o obrigou a criar um plugin

Esse é o trecho mais revelador de todo o tutorial.

No vídeo, ele aponta direto para um ponto cego do Orca: quando um agente passa o trabalho para outro — por exemplo, o Antigravity fecha o plano e entrega a execução para o Codex — **na conversa original você não faz ideia de em que pé o Codex está, se empacou ou se já terminou.** Fácil deixar algo escapar, e a automação que deu tanto trabalho para montar volta num instante para o velho papel de despachante clicando de janela em janela atrás de status.

A solução dele? Programar e publicar um rastreador próprio ([Cloud Task Progress / `orca-cloud-progress`](https://orca.dev/plugins/kingkk469/orca-cloud-progress)) para costurar status de múltiplos agentes, tempo decorrido, gargalos e prévia das entregas num painel lateral.

E olha que curioso: basta abrir o diretório oficial de plugins da comunidade Orca e olhar os vizinhos dele lá dentro. Você encontra o `Ensemble` (que empacota vários agentes como um time com líder e quadro compartilhado) e painéis de revisão para separar respostas esperando aprovação. **Uma leva atrás da outra de usuários avançados está soldando no braço um diretor, um quadro de progresso e um fluxo de aprovação em cima do Orca.**

**No DeTars:**  
O Claude Code, o Codex e o Antigravity que já estão no seu computador também entram direto no DeTars — como modelo principal ou como “colegas” para quem delegar trabalho.  
A diferença é que ninguém some na passagem de bastão. Cada tarefa tem o próprio responsável (um diretor) que quebra a demanda, delega em paralelo para os colegas, recolhe as entregas e confere o resultado. Entre tarefas diferentes, o chefe de gabinete reúne o que travou, o que está entrando em conflito e o que realmente precisa da sua palavra final.  
**Você não deveria ter de virar desenvolvedor de plugin só para enxergar onde suas IAs empacaram.**

### 4. “Loop de madrugada queimando a cota inteira” → Um muro de regras caseiras funcionando só como freio mole

Para impedir a conta de tokens de explodir, o criador precisou transformar todas as cicatrizes em um manual de regras colado no sistema:

- Nunca deixar a IA fazer o que um script resolve;
- Dividir toda tarefa em quatro níveis (L0 a L3);
- Proibir orquestração com dois modelos dentro de um Bot, para não perder cache e queimar 100 mil tokens à toa;
- Salvar logs de comando com mais de 40 linhas em arquivo local e mandar só um resumo de 15 linhas;
- Parar imediatamente após 3 falhas seguidas, evitando que um loop sem supervisão zere a cota de madrugada.

Cada lição dessas é real. O problema é que **regra em prompt é sempre um freio mole** — basta a conversa ficar longa e o modelo se distrair para escorregar de novo. E todo usuário novo precisa decorar, copiar e calibrar esse manual inteiro antes mesmo de começar a produzir.

**No DeTars:**  
Compressão de contexto, divisão de ferramentas, fluxos especializados e controle de falhas moram na camada do próprio produto — para que impedir suas IAs de sair dos trilhos não vire uma manutenção eterna de prompts gigantes.

### 5. Rodar vídeos, artigos e operação de clientes num cockpit de código → Player local improvisado e malabarismo de quatro telas

Repare bem no que essas oito IAs realmente fazem o dia inteiro: quase nada ali é engenharia de software pura. É produção em lote de vídeos curtos, formatação de artigos, conferência de dados de clientes, roteiros e planejamento de pautas.

Fazer tudo isso dentro de uma base de IDE de código significa subir um player web local em `127.0.0.1` só para pré-visualizar um vídeo vertical e arrastar abas em três ou quatro painéis divididos para conferir texto contra imagem.

**No DeTars:**  
Cada tipo de trabalho já vem com o seu aplicativo dedicado ([**Packs**](/pt-br/packs/)) pronto para usar:

- Apuração de primeira mão e relatórios verificáveis ficam em [**Pesquisa**](/pt-br/packs/research/);
- Vídeos curtos e cortes de câmera falada ficam em [**Vídeo com IA**](/pt-br/packs/ai-video/) e [**Edição de vídeo**](/pt-br/packs/talking-head/) — pensados em torno de narrativa, texto e ritmo, sem precisar subir player local no improviso;
- Textos longos e roteiros ganham espaço próprio em [**Escrita criativa**](/pt-br/packs/creative-writing/);
- Planilhas de clientes e dados do negócio entram direto no [**Data Studio**](/pt-br/packs/data-studio/) para virar gráficos interativos;
- Desenvolvimento de verdade vai para [**Programação**](/pt-br/packs/coding/), que lê o repositório, altera o código e roda as verificações.

Por baixo continuam rodando exatamente as mesmas assinaturas de modelos que você já paga. Só que, ao trocar de Pack, o mesmo cérebro já pega as ferramentas, o método e a tela de entrega certos — sem precisar adaptar uma bancada de código para virar estúdio de conteúdo.

---

## E a parte que todo mundo mais curte — não pagar nova assinatura de modelo — funciona igualzinho

Um dos maiores motivos pelos quais tanta gente topa passar uma ou duas semanas brigando com o Orca é simples: ele não empurra mais uma mensalidade de IA.

O DeTars também não:

- O **Claude Code** e o **Antigravity** já instalados e logados no seu computador entram direto no DeTars como modelos nativos;
- A sua **conta do ChatGPT (cota do Codex)** também conecta direto;
- Tem créditos em outros lugares? O DeTars aceita **chaves de API de mais de 20 provedores**;
- **Trazendo suas assinaturas ou chaves de API, o DeTars é grátis** — e, se você preferir nem mexer com chaves, pode simplesmente comprar créditos oficiais do DeTars e rodar sem dor de cabeça.

Longe do computador? Conecte o chefe de gabinete no **WeChat, Feishu/Lark, Telegram, Slack ou Discord** que já ficam abertos no seu celular — jogue uma ideia no caminho, responda uma confirmação rápida e receba o trabalho pronto ali mesmo no chat.

---

## Falando a real: quem deve continuar no Orca e quem vai respirar aliviado no DeTars

Colocando aquele relato de 46 mil visualizações lado a lado com essa comparação, a fronteira entre as duas ferramentas fica cristalina.

**Continue no Orca se:**
- Você curte mesmo colocar a mão na graxa — faz questão de **código aberto sob licença MIT**, gosta de escrever os próprios plugins e se diverte arrastando quatro painéis para montar seu cockpit do zero;
- Você precisa rodar em **Linux** (o DeTars atualmente suporta macOS e Windows, ainda sem suporte para Linux);
- Você depende pesado das corridas paralelas em múltiplos git worktrees, comentários linha a linha em diff ou integração com PRs do Orca.

**Teste o DeTars se você leu “na segunda semana passei todo dia apagando incêndio” e pensou *eu só quero entregar o trabalho, não tirar diploma de arquiteto organizacional de IA e desenvolvedor de plugin primeiro*:**
- Você não quer policiar fronteira de “sala de reunião vs. oficina” nem escrever cartão de 25 linhas para trocar de janela no meio de uma tarefa;
- Você não quer desligar a memória nativa para fazer faxina manual toda semana, nem manter uma constituição de oito regras para impedir os bots de se contradizerem e queimarem sua cota de madrugada;
- Você não quer perder o rastro da entrega assim que um agente passa a bola para outro — nem criar um plugin de progresso só para conseguir acompanhar;
- A sua semana real mistura pesquisa, vídeo, escrita, dados e código, e você quer uma equipe de IA que **já abre com chefe de gabinete, funções especializadas, memória compartilhada e reporte de verdade ligados de fábrica**.

---

O Orca entrega a você uma sala no osso e uma caixa com as melhores furadeiras do mercado. Na mão de quem domina, dá para deixar o espaço incrível — desde que você tope passar duas semanas apagando incêndio, escrevendo regras da casa e soldando plugins antes.

Essas duas semanas são exatamente o que o DeTars foi feito para poupar.

[Baixe o DeTars](/pt-br/download/), conecte as assinaturas que você já paga e comece a trabalhar direto.
