---
locale: "pt-BR"
section: "switch"
slug: "import-claude-code"
title: "Quer trocar de modelo sem perder o contexto do Claude Code? Leve tudo para o DeTars em poucos cliques"
seoTitle: "Importe o contexto do Claude Code para o DeTars e troque de modelo sem recomeçar | DeTars"
description: "Localize sessões do Claude Code no computador e importe conversas e anexos sem mexer nos originais. Continue com outro modelo sem copiar o histórico nem explicar o projeto de novo."
order: 109
lane: "already"
teaser: "Trocar de ferramenta é fácil. O difícil é levar a conversa e o andamento de uma tarefa pela metade. Agora bastam alguns cliques."
---

Antes de mais nada: a ideia aqui não é convencer você a abandonar o Claude Code.

É uma das melhores ferramentas de programação disponíveis. Se funciona bem para você, continue usando. Inclusive, dá para conectar ao DeTars a sessão do Claude Code em que você já fez login e usá-lo como modelo principal ou como colega a quem delegar tarefas.

Mas, nos últimos meses, ouvimos várias vezes a mesma pergunta de desenvolvedores e pequenas equipes de software:

**“Passei semanas construindo o contexto do projeto no Claude Code. Agora atingi o limite de uso, quero terminar uma tarefa longa no DeepSeek ou no GPT ou preciso que alguém da gestão de projetos que não programa confira o andamento numa interface gráfica. Tenho mesmo que copiar e colar o histórico em um chat vazio e explicar tudo de novo?”**

Trocar de ferramenta é simples. O código já está nas suas pastas locais e nos repositórios Git. **O que prende você é o risco de perder o fio da conversa, as decisões já tomadas, os anexos e os arquivos gerados durante uma tarefa em andamento.**

Por isso, incluímos uma solução no próprio DeTars: **em poucos cliques, você importa as sessões locais do Claude Code e continua na hora com o modelo que preferir.**

---

## Quatro passos, tudo no seu computador

A partir do DeTars para Mac 1.3.2, você não precisa rodar scripts de migração nem procurar arquivos JSON em pastas ocultas:

1. Abra as Configurações e entre em **Importar tarefas do Claude**.
2. Clique em **Buscar dados locais** ou, se os dados estiverem em outro lugar, em **Escolher outra pasta…**.
3. O DeTars verifica as pastas locais do **Claude Code CLI, do Desktop Code e da versão antiga do Cowork**. Ele mostra quantos projetos e tarefas encontrou e quanto espaço ocupam as conversas, os anexos e os arquivos gerados. Marque o que quiser ou clique em **Selecionar tudo**.
4. Clique em **Iniciar importação**, aguarde alguns segundos e clique em **Abrir** para entrar no espaço de trabalho.

A importação acontece no seu computador: **nada é enviado ou sincronizado, e os arquivos originais do Claude permanecem intactos.** Você pode voltar ao Claude Code quando quiser.

---

## Por que é tão fácil retomar uma tarefa pela metade?

Muitos importadores só salvam a conversa em Markdown numa pasta. Aí você precisa passar o contexto todo para um chat novo. No DeTars, as sessões importadas viram espaços de trabalho onde você pode continuar de fato.

### 1. Seu código fica onde está

Quase todo o trabalho de programação já está na pasta local e no repositório Git. Em vez de duplicar gigabytes de código, o DeTars mantém o vínculo com a pasta original, importa o histórico e copia apenas os anexos e arquivos gerados localmente que pertencem àquelas tarefas.

Mesmo em projetos antigos, muitas vezes são só alguns megabytes de anexos. Por isso a importação leva segundos.

### 2. Cada sessão vai para o lugar certo, sem bagunça

O DeTars cria projetos `From Claude` e organiza as sessões automaticamente:

- **Projetos de código com uma pasta raiz local** abrem no [Pack de programação](/pt-br/packs/coding/). Você já pode examinar o repositório, editar o código e executar verificações.
- **As demais sessões** vão para o **Cowork** ou para uma caixa de entrada própria, **Claude Imports**, sem se misturar às tarefas em andamento.

### 3. Dá para pesquisar depois de reiniciar e importar de novo sem duplicar

As tarefas importadas não são cópias só para leitura. Cada uma mantém a conversa original na íntegra, e você pode pesquisar nela mesmo depois de fechar e reabrir o DeTars. O aplicativo também registra o que já foi importado.

Fez mais algumas tarefas no Claude Code na semana seguinte? Clique em **Buscar novamente** e repita a importação. **As tarefas já importadas são ignoradas automaticamente.**

### 4. Abra a conversa, troque de modelo e continue

Na hora de comparar ferramentas que aceitam vários provedores, não basta saber se os modelos acessam os mesmos arquivos. O que interessa é se a conversa e o andamento da tarefa são preservados na troca.

Abra o projeto importado no DeTars, escolha **DeepSeek, ChatGPT (com a cota do Codex), Gemini** ou um dos mais de 20 provedores que você pode conectar via API e diga: “Continue de onde paramos”. O modelo lê a conversa importada e as cópias locais dos arquivos e retoma o trabalho.

Vale esclarecer um limite: **nenhuma ferramenta consegue extrair o raciocínio interno oculto do modelo nem a memória privada que o provedor mantém no servidor.** O DeTars recupera o que está no seu computador: o histórico real, as pastas raiz dos projetos, os anexos, os resultados e o ponto em que cada tarefa parou. Dali em diante, a memória e o histórico de trabalho ficam no seu disco, sem prender você a um único provedor.

---

## É só o começo: seu contexto deve acompanhar você

Mais uma vez, a intenção não é que você deixe o Claude. O trabalho, as cotas e as equipes mudam. Você precisa ter liberdade para trocar de ferramenta e de modelo, e encontramos um jeito simples de fazer isso.

Importar do Claude Code com um clique é o primeiro passo. Estamos trabalhando para oferecer **migração com um clique e continuidade entre mais ferramentas de IA**. Assim, as horas que você passou explicando o projeto à IA continuam valendo onde quer que decida trabalhar.

Quer retomar com outro modelo uma sessão que ficou pela metade no Claude Code?

[Baixe o DeTars](/pt-br/download/), abra **Configurações → Importar tarefas do Claude** e continue de onde parou.
