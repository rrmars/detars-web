---
locale: "it"
section: "switch"
slug: "recurring-checks-context-cost"
title: "Un controllo ogni ora ha rilevato una sola piccola modifica. Perché la spesa per l’IA è esplosa?"
seoTitle: "Un controllo ogni ora ha rilevato una sola piccola modifica. Perché la spesa per l’IA è esplosa? | DeTars"
description: "Per sapere se un file è cambiato basta un avviso. Per capire se un allegato a una gara sposta la consegna dei campioni serve anche il contesto. Quanto costa rileggerlo ogni ora?"
order: 11
group: "research-and-monitoring"
groupTitle: "Ricerca e monitoraggio"
groupOrder: 3
---

**Tieni un semplice monitor delle pagine** se ti basta una notifica quando cambia un file.

**Cambia** se partecipi a una gara e un nuovo allegato con le risposte ai quesiti sposta il punto di consegna dei campioni senza cambiare la scadenza. «Pagina modificata» non basta. Ti serve qualcuno che legga l’integrazione, apra la lista degli adempimenti e ti dica se devi chiamare il corriere.

> «Controlla ogni ora gli avvisi e gli allegati con i chiarimenti di questa gara. Avvisami solo se cambiano prezzi, campioni o scadenze. Affianca il testo vecchio al nuovo e aggiorna la stessa lista.»

Alle 14 il punto di consegna passa dalla reception al terzo piano a un magazzino fuori città. Stessa scadenza, altro giro per il corriere.

Sono 24 controlli al giorno. Può cambiare una sola riga, eppure la richiesta successiva rischia di trascinarsi dietro tutti gli avvisi, gli estratti e i controlli precedenti. Scaduta la cache, quel testo può tornare a costare la tariffa piena di input. E con i modelli a scaglioni, superare una soglia di lunghezza cambia il prezzo dell’intera richiesta.

**La frequenza dei controlli dipende dalla pianificazione. Quando condensare la cronologia è una scelta a parte.** Con i modelli compatibili, DeTars può sintetizzare il lavoro precedente dopo la consegna conservando i dettagli recenti. Per chat e incarichi ordinari è previsto un promemoria, con compressione automatica facoltativa per fornitore. Il capo di gabinetto e gli obiettivi continuativi di Cowork hanno impostazioni automatiche proprie. Anche a tariffa uniforme, alleggerire la cronologia riduce il testo ripetuto e libera spazio per nuovi allegati. Viceversa, se la cronologia è breve e leggere dalla cache costa poco, pagare per riassunti continui non ha senso.

**Quanto incide uno scaglione.** Prendiamo le tariffe API standard di Gemini 3.1 Pro Preview al 13 dicembre 2026. Prima di qualsiasi sintesi, con una richiesta all’ora, nessun dato recuperato dalla cache e contando solo i token in ingresso:

- **190.000** token a richiesta a 2 dollari per milione: **9,12 dollari** per 24 controlli.

- **210.000** token a richiesta a 4 dollari per milione: **20,16 dollari** per 24 controlli.

Superati i 200.000 token, la tariffa raddoppia per tutto l’input. Il momento giusto per comprimere dipende dal modello e dal ritmo dell’incarico.

[Consulta i prezzi delle API Gemini →](https://aistudio.google.com/docs/pricing#gemini-3.1-pro-preview)
