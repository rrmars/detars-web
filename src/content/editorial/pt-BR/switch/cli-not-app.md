---
locale: "pt-BR"
section: "switch"
slug: "cli-not-app"
title: "Depois da polêmica do scanner do Claude Desktop, dá para desinstalar o app e ficar só com a CLI e o DeTars"
seoTitle: "Como usar a Claude Code CLI no DeTars sem o Claude Desktop | DeTars"
description: "O caso Umber Finch fez você repensar o Claude Desktop? Importe suas tarefas, mantenha a Claude Code CLI e use o DeTars para trabalhar com uma interface gráfica, guardar a memória no computador e trocar de modelo."
order: 110
lane: "already"
teaser: "Quer tirar o Claude Desktop do computador sem abrir mão do Claude nem voltar a fazer tudo pelo terminal? Conecte a CLI ao DeTars com a assinatura que você já paga."
---

O que agitou a comunidade de desenvolvimento foi uma descoberta no instalador do Claude Desktop. Havia ali um scanner que a Anthropic podia ligar à distância. E o usuário, como fazia para desligar?

Ao analisar o instalador, `@WildVariable` encontrou o `Umber Finch`, um módulo de WebAssembly de cerca de 256 KB criptografado com AES-256-GCM. Segundo o relato publicado no X, a chave para descriptografar o módulo não ficava no computador. Ela vinha dos servidores da Anthropic. **A empresa podia ativar e desativar o scanner sem distribuir uma nova versão do app. Na interface, não havia opção para o usuário desativá-lo.**

Em um teste offline, o módulo fez 153 consultas ao sistema e gerou um relatório com 136 campos. A lista incluía chaves de hardware do TPM, dados da placa-mãe e do BIOS, portas TCP locais em escuta, configurações de proxy, alterações no arquivo `hosts` e até a contagem de eventos de teclado e mouse na janela do app em um intervalo de cinco segundos.

Uma pessoa da equipe da Anthropic explicou que o teste tinha como alvo a revenda de contas, que o módulo não lia o histórico das conversas e que a empresa já havia encerrado o teste. A Anthropic removeu o módulo na versão estável `20.3155.2` para Windows e macOS.

Mas uma pergunta ficou no ar:

> **Desta vez, alguém abriu o instalador, achou o módulo e a Anthropic retirou o recurso. E da próxima vez?**

---

## Você queria usar o Claude. Precisa mesmo manter o app da Anthropic?

Provavelmente você instalou o Claude Desktop para organizar tarefas por projeto, pré-visualizar arquivos e usar o Cowork sem ter que digitar comandos no terminal o dia inteiro.

Só que, quando a empresa que fornece o modelo também controla um aplicativo com permissões amplas no seu computador, **o seu espaço de trabalho pode virar uma ferramenta para detectar abusos, coletar telemetria e dificultar a troca de fornecedor.**

É aí que um detalhe da análise faz toda a diferença: **o `Umber Finch` foi encontrado no Claude Desktop. Na Claude Code CLI, não.**

Antes de cancelar a assinatura no calor do momento, considere uma alternativa:

<p class="pull"><strong>Desinstale o Claude Desktop, mantenha a interface de linha de comando do Claude Code e use o DeTars como seu aplicativo de desktop.</strong></p>

---

## Como usar a CLI com o DeTars na prática

### 1. Aproveite a assinatura que você já paga

Já fez login na **Claude Code CLI** no computador? Conecte essa sessão ao DeTars. Você pode usar o Claude como modelo principal ou chamar o Claude para a equipe como um colega a quem delegar tarefas. Também dá para conectar as CLIs do **Codex** e do **Antigravity**.

**Com a sua própria assinatura ou chave de API, o DeTars é grátis.** Nada de pagar outra mensalidade só para ter uma interface gráfica.

### 2. Antes de desinstalar o app, traga as conversas em quatro cliques

Às vezes, o que prende você ao app é uma decisão tomada semanas atrás numa conversa do projeto. Ou um anexo que ficou em uma tarefa local da versão anterior do Cowork.

Não precisa copiar e colar o histórico. No DeTars, abra **Configurações → Importar tarefas do Claude**, clique em **Buscar dados locais**, marque os projetos que quer trazer e clique em **Iniciar importação**. Veja o [passo a passo para importar o contexto do Claude Code](/pt-br/switch/import-claude-code/).

A importação acontece no seu computador: **nada é enviado para a nuvem e os arquivos originais ficam intactos**. Os repositórios de código continuam onde estão. Em segundos, você pode abrir as conversas com os anexos locais, conferir se está tudo lá e desinstalar o Claude Desktop.

### 3. Saia da janela de chat com uma equipe de IA à disposição

Você continua trabalhando em uma interface gráfica. A diferença aparece quando vários projetos estão andando ao mesmo tempo:

- Cada tarefa tem um diretor que divide o trabalho, distribui as partes entre colegas para que avancem em paralelo e confere os resultados.
- O [**chefe de gabinete**](/pt-br/ai-team/) acompanha todas as tarefas, identifica conflitos e bloqueios e leva até você as decisões que precisam do seu aval.
- Os [**Packs**](/pt-br/packs/) vêm prontos para cada tipo de trabalho: [**Programação**](/pt-br/packs/coding/), [**Pesquisa**](/pt-br/packs/research/), [**Vídeo com IA**](/pt-br/packs/ai-video/), [**Edição de vídeo**](/pt-br/packs/talking-head/), [**Data Studio**](/pt-br/packs/data-studio/) e [**Escrita criativa**](/pt-br/packs/creative-writing/).
- Longe do computador? Conecte o chefe de gabinete ao **WeChat, Feishu/Lark, Telegram, Slack ou Discord** para passar tarefas e receber as entregas pelo celular.

### 4. Mantenha a memória no computador e troque de modelo quando quiser

Vale deixar claro: **usar a CLI não torna você invisível**. As solicitações ao provedor do modelo continuam levando, conforme o protocolo do serviço, identificadores da conta, informações sobre o diretório de trabalho ou o contexto do Git e alguns dados de telemetria. Um aplicativo de terceiros não elimina esses envios.

O que muda com um aplicativo independente é que você decide onde guardar o histórico do trabalho e com qual modelo continuar:

- **A memória fica com você.** Suas notas e sua memória de longo prazo ficam no disco do computador e podem ser usadas em diferentes espaços de trabalho. [Por que deixar sua memória nas mãos de uma única empresa de IA?](/pt-br/switch/whose-memory/)
- **Proteja dados sensíveis antes do envio.** Vai revisar contratos de clientes, listas de funcionários ou valores confidenciais? Ative a [**Privacidade automática**](/pt-br/auto-privacy/) ao lado do campo de mensagem da tarefa. Antes de enviar o texto ao modelo na nuvem, o DeTars troca os dados sensíveis detectados por marcadores no próprio computador. Na sua tela, os valores reais voltam ao lugar.
- **Acabou a cota? Continue na mesma tarefa.** Você pode sair da Claude Code CLI e passar para **DeepSeek, GPT, Gemini ou um dos mais de 20 provedores disponíveis via API**. Mesmo com centenas de milhares de tokens de contexto, dá para continuar sem reinstalar nada nem explicar o projeto de novo.

---

## O modelo é um serviço. O aplicativo de desktop tem que estar do seu lado.

Nos últimos dois anos, a gente se acostumou a instalar o app de cada empresa para usar o modelo dela. O caso `Umber Finch` mostrou por que vale a pena repensar esse hábito. Para o fornecedor, é interessante saber mais sobre o seu ambiente e manter você na plataforma. Para você, é importante poder sair sem perder o fio do trabalho.

Pense no modelo como um serviço básico, como água ou luz. Escolha o que resolve melhor a tarefa pelo preço que cabe no orçamento. Já o aplicativo que fica no seu computador e guarda o histórico de cada projeto pode ser independente dessa escolha.

[Baixe o DeTars](/pt-br/download/), conecte a CLI que já está no computador e comece de graça com a sua assinatura atual.
