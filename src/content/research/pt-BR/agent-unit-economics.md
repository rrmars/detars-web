---
title: "Por que o roteamento com base no cache define a rentabilidade por tarefa dos agentes para consumidores"
description: "O preço dos tokens cai, mas a conta dos agentes sobe porque cada ciclo multiplica as chamadas. Na IA para consumidores, leva vantagem quem mantém o cache do modelo ativo."
locale: pt-BR
publishedAt: 2026-06-20
author: DeTars Research
generatedBy: editorial
tldr: "O preço por token cai, mas as várias chamadas ao modelo por tarefa elevam a conta. Reler entradas do cache de prompts custa cerca de 10% da tarifa básica, desde que o cache continue ativo. O roteamento que leva isso em conta torna os agentes acessíveis."
sources:
  - title: "DigitalOcean — Cache de prompts nos modelos da Anthropic e da OpenAI"
    url: "https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean"
  - title: "AI Cost Check — Economia com cache de prompts: OpenAI e Anthropic"
    url: "https://aicostcheck.com/blog/ai-prompt-caching-cost-savings"
faq:
  - q: "Se o preço dos tokens cai, por que a conta dos agentes sobe?"
    a: "O agente planeja, usa ferramentas, revisa e tenta de novo. Em vez de uma chamada ao modelo, são dezenas ou centenas por tarefa. O uso cresce mais rápido do que cai o preço por token, e a conta aumenta."
  - q: "Quanto dá para economizar com o cache de prompts?"
    a: "Entradas em cache custam cerca de 10% da tarifa básica, um desconto de 90% sobre a parte repetida. Na prática o custo total dos tokens costuma cair de 70% a 90%, mas só há desconto para o contexto recuperado do cache."
draft: false
---

Há uma ideia reconfortante no mundo da IA: com a queda dos preços dos modelos, usar agentes vai ficar cada vez mais barato. É uma ilusão. O preço por token cai, mas uma tarefa não se resume a uma chamada. O agente planeja, aciona especialistas, usa ferramentas, revisa o próprio trabalho e tenta de novo se algo falha. São dezenas ou centenas de chamadas por tarefa. **O consumo cresce mais rápido do que os preços caem, e a conta do consumidor sobe em vez de cair.**

O verdadeiro gargalo da IA para consumidores não é a capacidade, mas a rentabilidade por tarefa. Se você deixa um assistente trabalhando por horas, cada tarefa precisa custar tão pouco que uma assinatura comum cubra a despesa.

## De onde vem a economia

O principal recurso é o cache de prompts. A cada chamada do ciclo, o agente reenvia um contexto extenso que quase não muda: prompt do sistema, definições das ferramentas e documentos em uso. Os provedores permitem guardar esse prefixo em cache e cobram cerca de **10% da tarifa básica de entrada** pelas releituras, um desconto de 90% sobre a parte repetida ([DigitalOcean](https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean)). Na prática, sistemas que exploram esse recurso reduzem o custo total dos tokens em **70% a 90%** ([AI Cost Check](https://aicostcheck.com/blog/ai-prompt-caching-cost-savings)).

Há uma condição: o desconto só vale para o contexto **encontrado no cache**. As entradas expiram logo, e qualquer edição ou mudança de ordem antes do bloco armazenado o invalida. Um ciclo mal projetado perde essa oportunidade repetidamente e paga a tarifa cheia.

## Por que o roteamento é uma vantagem difícil de copiar

Não basta ativar uma opção. A arquitetura precisa **direcionar o trabalho para manter o cache ativo**: estabilizar o contexto entre chamadas, agendar as leituras antes da expiração e escolher o provedor e o modelo que ainda guardam o prefixo. É um trabalho de engenharia discreto que não dá para cobrar à parte, mas que decide se o agente dá lucro.

Isso também explica a dificuldade das grandes plataformas em reproduzir o resultado: é complicado reduzir ao máximo a própria receita com tokens quando é daí que vem a margem.

## A abordagem do DeTars

O DeTars direciona as chamadas para manter ativo o cache de chaves e valores (KV) ou de prompts do modelo, evitando pagar duas vezes pelo mesmo contexto. Com a queda do preço por token, esse mesmo roteamento reduz ainda mais o custo por tarefa. Assim, cabe no orçamento de uma pessoa deixar um agente sempre ativo, até a noite toda.
