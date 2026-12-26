---
title: "Agenti per il grande pubblico: perché la redditività per attività dipende da come si instradano le richieste in base alla cache"
description: "Il prezzo dei token scende ma la spesa sale: i cicli degli agenti moltiplicano le chiamate. Nell’IA per il grande pubblico vince chi mantiene attiva la cache del modello."
locale: it
publishedAt: 2026-06-20
author: DeTars Research
generatedBy: editorial
tldr: "Il token costa meno ma ogni attività richiede molte chiamate al modello, quindi la spesa sale. Rileggere i prompt in cache costa circa il 10% della tariffa base in ingresso, solo se la cache resta attiva. Instradare le richieste tenendone conto rende gli agenti accessibili ai privati."
sources:
  - title: "DigitalOcean — Cache dei prompt per i modelli Anthropic e OpenAI"
    url: "https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean"
  - title: "AI Cost Check — Risparmi con la cache dei prompt: OpenAI e Anthropic a confronto"
    url: "https://aicostcheck.com/blog/ai-prompt-caching-cost-savings"
faq:
  - q: "Se il prezzo dei token scende, perché la spesa per gli agenti sale?"
    a: "L’agente pianifica, usa strumenti, verifica e riprova: spesso fa decine o centinaia di chiamate al modello per attività. Il consumo cresce più rapidamente di quanto scenda il prezzo per token, quindi il totale aumenta."
  - q: "Quanto si risparmia con la cache dei prompt?"
    a: "Gli input in cache costano circa il 10% della tariffa base, uno sconto del 90% sulla parte ripetuta. In pratica il costo totale dei token cala spesso del 70–90%, ma lo sconto vale solo per il contesto effettivamente trovato in cache."
draft: false
---

Nel mondo dell’IA circola un’idea rassicurante: se i prezzi dei modelli scendono, usare gli agenti costerà sempre meno. È un’illusione. Il prezzo per token scende, ma un’attività non si esaurisce in una chiamata. L’agente pianifica, avvia agenti specializzati, usa strumenti, controlla il proprio lavoro e riprova in caso di errore. Spesso servono decine o centinaia di chiamate. **I consumi crescono più rapidamente di quanto scendano i prezzi, quindi la spesa dei privati sale anziché scendere.**

Il vero limite dell’IA per il grande pubblico non è la capacità, ma la redditività per attività. Se un assistente lavora per ore, ogni attività deve costare così poco che basti un normale abbonamento a coprirla.

## Dove si risparmia davvero

La leva principale è la cache dei prompt. A ogni chiamata del ciclo si reinvia un contesto ampio e quasi invariato: prompt di sistema, definizioni degli strumenti e documenti in uso. I fornitori consentono di memorizzare il prefisso in cache e fatturano le riletture a circa il **10% della tariffa base in ingresso**, uno sconto del 90% sulla parte ripetuta ([DigitalOcean](https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean)). In pratica chi sfrutta questa possibilità riduce il costo totale dei token del **70–90%** ([AI Cost Check](https://aicostcheck.com/blog/ai-prompt-caching-cost-savings)).

C’è una condizione: lo sconto vale solo per il contesto **trovato in cache**. Le voci scadono presto e ogni modifica al contenuto o all’ordine degli elementi prima del blocco memorizzato lo invalida. Un ciclo progettato con superficialità continua a mancare la cache e paga il prezzo intero.

## Perché l’instradamento è un vantaggio difficile da replicare

Non basta attivare un’opzione. Serve un’architettura che **instradi il lavoro per mantenere attiva la cache**: stabilizzare il contesto fra le chiamate, programmare le letture prima della scadenza e scegliere il fornitore e il modello che conservano ancora il prefisso. È un lavoro tecnico poco appariscente, non fatturabile a parte, che decide la redditività dell’agente.

Anche per questo le grandi piattaforme faticano a imitarlo: è scomodo tagliare al massimo i ricavi dai token quando sono proprio i token a generare il margine.

## La scelta di DeTars

DeTars instrada le chiamate tenendo attiva la cache delle chiavi e dei valori (KV) o dei prompt del modello per non pagare due volte lo stesso contesto. Con il calo del prezzo dei token, lo stesso instradamento riduce ulteriormente il costo delle singole attività. Così anche un privato può permettersi di tenere un agente sempre attivo, perfino tutta la notte.
