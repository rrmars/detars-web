---
locale: "it"
section: "switch"
slug: "cli-not-app"
title: "Dopo il caso Umber Finch, puoi disinstallare Claude Desktop e tenerti Claude: bastano la CLI e DeTars"
seoTitle: "Come usare Claude senza Claude Desktop: collega Claude Code CLI a DeTars | DeTars"
description: "Lo scanner attivabile da remoto scoperto in Claude Desktop ti ha fatto passare la voglia di usare l’app? Importa le conversazioni e collega la CLI di Claude Code a DeTars. Avrai un’interfaccia grafica, la memoria in locale e la libertà di cambiare modello."
order: 110
lane: "already"
teaser: "Per continuare a usare Claude non devi scegliere tra l’app ufficiale e una giornata passata nel terminale. Tieni la CLI e porta i tuoi progetti in DeTars."
---

Tutto è partito da una scoperta raccontata su X da `@WildVariable`. Dentro il pacchetto di installazione di Claude Desktop c’era `Umber Finch`, un modulo WebAssembly (WASM) di circa 256 KB cifrato con AES-256-GCM. La chiave per decifrarlo non era sul computer: arrivava dai server di Anthropic.

In pratica, **Anthropic poteva attivare e disattivare la scansione da remoto senza distribuire un aggiornamento. Nell’app, invece, tu non avevi un pulsante per disattivarla.**

In una prova offline il modulo ha eseguito 153 interrogazioni di sistema e compilato un rapporto di 136 campi. Tra i dati figuravano chiavi hardware del TPM, informazioni sulla scheda madre e sul BIOS, porte TCP locali in ascolto, impostazioni del proxy e modifiche al file `hosts`. Il modulo contava persino gli eventi di tastiera e mouse nella finestra dell’app a intervalli di cinque secondi.

Un membro del team di Anthropic ha spiegato che il test serviva a contrastare la rivendita degli account, che il modulo non leggeva la cronologia delle chat e che la prova era stata interrotta. Anthropic ha rimosso il modulo nella versione stabile `20.3155.2` per Windows e macOS.

Rimane la domanda che molti si sono fatti:

> **Stavolta qualcuno ha aperto il pacchetto e ha trovato il modulo. E la prossima volta?**

---

## Volevi usare il modello. Ti serve davvero anche l’app di chi lo fornisce?

Probabilmente hai installato Claude Desktop per organizzare le attività per progetto, vedere i file in anteprima e lavorare in Cowork. Tutte cose che preferiresti continuare a fare senza passare la giornata a digitare comandi.

Il caso ha messo in luce un conflitto di interessi. **Quando chi fornisce il modello controlla anche un’app con ampi permessi sul tuo computer, ha tutto l’interesse a usarla per individuare abusi, raccogliere dati di telemetria e legarti al proprio ecosistema.**

Ma nell’analisi c’è un dettaglio che cambia le carte in tavola: **`Umber Finch` è stato trovato in Claude Desktop. Nella CLI di Claude Code non ne è stata trovata traccia.**

Prima di disdire l’abbonamento sull’onda della rabbia, considera un’alternativa:

<p class="pull"><strong>Disinstalla Claude Desktop, tieni la versione leggera di Claude Code da riga di comando e usa DeTars come app desktop.</strong></p>

---

## Come funziona la coppia CLI e DeTars

### 1. Continua a usare l’abbonamento che hai già pagato

Di Claude ti basta tenere sul computer **Claude Code CLI**. Lo stesso vale per le interfacce a riga di comando di **Codex** e **Antigravity**.

Apri DeTars e collega la CLI con cui hai già effettuato l’accesso. Puoi usarla per accedere al tuo modello principale oppure affidarle singoli incarichi come faresti con un collega. **Con il tuo abbonamento o la tua chiave API, usi DeTars gratis.** Nessun secondo canone mensile.

### 2. Prima di disinstallare l’app, recupera le conversazioni in quattro clic

Hai settimane di conversazioni sui tuoi progetti e vecchie attività di Cowork salvate in locale? Non serve copiarle e incollarle una per una.

In DeTars apri **Impostazioni → Importa attività da Claude**. Fai clic su **Cerca dati locali**, seleziona i progetti che vuoi portare con te e scegli **Avvia importazione**. [Segui la guida per importare le sessioni di Claude Code](/it/switch/import-claude-code/).

L’importazione avviene sul tuo computer: **non viene caricato nulla online e i file originali restano intatti.** I repository rimangono dove sono. In pochi secondi ritrovi le conversazioni e gli allegati locali in DeTars. A quel punto puoi disinstallare Claude Desktop.

### 3. Ritrovi l’interfaccia grafica e in più hai una squadra di IA

Con DeTars hai molto più di una nuova finestra di chat:

- Ogni attività ha un direttore che suddivide il lavoro, affida le singole parti a colleghi che procedono in parallelo e verifica i risultati.
- Il [capo di gabinetto](/it/ai-team/) segue tutte le attività, individua conflitti e ostacoli e ti segnala le decisioni che spettano a te.
- Per ogni tipo di lavoro c’è un [Pack](/it/packs/) pronto all’uso: [Programmazione](/it/packs/coding/), [Ricerca e fonti](/it/packs/research/), [Video con l’IA](/it/packs/ai-video/), [Montaggio video](/it/packs/talking-head/), [Analisi dati](/it/packs/data-studio/) e [Scrittura creativa](/it/packs/creative-writing/).
- Quando sei fuori, collega il capo di gabinetto a **WeChat, Feishu/Lark, Telegram, Slack o Discord** per assegnare incarichi e ricevere i risultati sul telefono.

### 4. Tieni la memoria sul computer e cambia modello quando vuoi

Chiariamo subito un punto: **passare alla CLI non ti rende invisibile.** A seconda del protocollo del fornitore, la CLI continua a inviare con le richieste gli identificativi dell’account, la cartella di lavoro o il contesto Git e alcuni dati di telemetria. Un’app di terze parti non può far sparire questi dati.

Con un’app indipendente come DeTars, però, sei tu a decidere su tre fronti:

- **Dove conservare la memoria.** Gli appunti e la memoria a lungo termine restano sul tuo disco e ti seguono da un’area di lavoro all’altra. [Perché affidare tutta la tua memoria a un solo fornitore di IA?](/it/switch/whose-memory/)
- **Cosa mascherare prima dell’invio.** Stai lavorando a un contratto, a un elenco del personale o a un prospetto con importi riservati? Attiva la [privacy automatica](/it/auto-privacy/) accanto al campo di testo. Prima che la richiesta raggiunga il modello nel cloud, DeTars sostituisce sul tuo computer i dati sensibili rilevati con segnaposto. Sullo schermo rivedi i valori originali.
- **Quando cambiare modello.** Oggi scrivi codice con la CLI di Claude Code. Domani esaurisci la quota o decidi di cambiare fornitore? **Passa a DeepSeek, GPT, Gemini o a uno degli oltre 20 fornitori collegabili tramite API senza uscire dall’attività.** Anche dopo centinaia di migliaia di token, non devi reinstallare nulla né rispiegare il progetto.

---

## Cambia fornitore, non scrivania

Ci siamo abituati a installare l’app di ogni fornitore di cui usiamo i modelli. Il caso `Umber Finch` ci ricorda che gli interessi non sempre coincidono: al fornitore conviene che tu rimanga nel suo ecosistema. A te conviene poter scegliere.

Quando cambi gestore della luce, non rifai l’impianto elettrico. Con l’IA puoi fare lo stesso: scegli di volta in volta il modello più adatto al lavoro e al tuo budget. Lascia la scrivania, con tutta la storia dei tuoi progetti, a un’app indipendente che sta dalla tua parte.

[Scarica DeTars](/it/download/), collega la CLI sul tuo computer e inizia gratis con il tuo abbonamento attuale.
