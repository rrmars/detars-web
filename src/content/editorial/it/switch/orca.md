---
locale: "it"
section: "switch"
slug: "orca"
title: "Orca ha raggiunto 194.000 stelle. Se non vuoi sorvegliare dieci terminali, prova DeTars"
seoTitle: "Orca ha raggiunto 194.000 stelle. Se non vuoi sorvegliare dieci terminali, prova DeTars | DeTars"
description: "Orca è diventato virale con l’invito a usare gli abbonamenti che paghi già. Anche DeTars collega Claude Code, ChatGPT e Antigravity, poi aggiunge un capo di gabinetto e Pack specializzati per farne una squadra."
order: 107
lane: "already"
teaser: "Metti in fila dieci IA brillanti e non ottieni una squadra. Ottieni dieci rapporti da ricucire da solo."
---

Se negli ultimi mesi hai frequentato anche solo un po’ gli ambienti degli sviluppatori, è stato impossibile non notare Orca.

194.000 stelle su GitHub in nove mesi, 29 gruppi di utenti al completo, bacheche di X piene di schermate con tre, quattro o cinque agenti al lavoro fianco a fianco. Non ha fatto il botto solo perché è open source. A farlo esplodere è stata una frase che tutti hanno rilanciato al volo:

> **Usa gli abbonamenti che paghi già. Non comprarne un altro.**

Ha toccato un nervo scoperto. Sul computer hai già Claude Code, sulla carta ti addebitano ChatGPT o hai un cassetto pieno di chiavi API. Nessuno vuole un altro canone mensile ogni volta che esce uno strumento nuovo di zecca.

Guarda caso, **anche DeTars lo fa fin da subito.**

Chiariamo però una cosa: Orca è gratuito e open source con licenza MIT. Quando proponiamo DeTars come «alternativa» a Orca, **non parliamo di risparmiare sul software, ma su qualcosa di molto più costoso: l’attenzione che consumi ogni giorno per tenere insieme tutte quelle IA.**

---

## «Usa gli abbonamenti che paghi già»: vale anche qui, con un’alternativa in più

Se ti ha attirato Orca perché non ne puoi più di abbonarti a un altro modello, passare a DeTars è semplicissimo:

- Hai già installato **Claude Code** o **Antigravity** e fatto l’accesso? DeTars li collega direttamente come modello principale, con i rispettivi account.

- Puoi collegare direttamente anche il tuo **account ChatGPT (quota Codex)**.

- Ti restano crediti altrove? DeTars accetta **chiavi API di oltre 20 fornitori di modelli**. Inserisci la tua e parti.

**Se usi un tuo abbonamento o una tua chiave API, DeTars è gratuito.** Se preferisci non gestire account e chiavi, puoi acquistare i crediti ufficiali di DeTars e saltare la configurazione.

Non devi disdire nemmeno un abbonamento né rinunciare ai tuoi strumenti da riga di comando preferiti. Non sprechi un centesimo di quello che hai già speso.

---

## Orca ti aiuta a sorvegliare dieci terminali insieme. DeTars vuole che tu smetta di sorvegliarli.

Diamo a Orca quel che è di Orca: l’entusiasmo è meritato.

Aprire tre worktree Git per far gareggiare più agenti sullo stesso incarico, annotare un diff riga per riga e rimandarlo indietro con un clic, selezionare gli elementi di una pagina in Design Mode per ritoccare il frontend, far correggere a un agente una build CI fallita: i primi cinque minuti della demo fanno davvero impressione.

Ma chi lavora per qualche giorno in una plancia di controllo per più agenti tende a scontrarsi con un limite diverso.

Per ogni nuovo worktree devi configurare tu la condivisione di `.env` e `node_modules`. Nella barra laterale lampeggiano una dozzina di sessioni: `working`, `needs you`, `done`.

Sembra di comandare una flotta. **In realtà fai da centralinista e caporeparto per dieci terminali.**

Il terminale A cambia un’API. Il B non lo sa e continua a programmare per quella vecchia. Ieri hai passato mezz’ora a concordare una soluzione con un agente, oggi apri una nuova finestra e rispieghi tutto da capo. Guardi dieci barre di avanzamento strisciare sullo schermo e ti accorgi che sei più stanco di quando avevi un solo terminale aperto.

Il motivo è semplice:

> **Metti in fila dieci IA brillanti e non ottieni una squadra. Ottieni dieci rapporti da ricucire da solo.**

Orca è una plancia di controllo molto curata per più agenti, pensata perché sia tu a creare i rami, seguire gli stati e approvare ogni pezzo.

DeTars prende un’altra strada: **ti toglie dal centralino e ti rimette al comando.**

---

## Stessi Claude Code e Codex, organigramma diverso. E cambia tutto.

### 1. Claude Code, Codex e Antigravity non sono solo modelli: sono colleghi a cui delegare

In DeTars, Claude Code, Codex e Antigravity già presenti sul tuo computer possono lavorare al tuo fianco come colleghi. DeTars può affidare a questi agenti da riga di comando una parte concreta del lavoro, lasciarli procedere e riportarti i risultati.

E non devi aprire dieci finestre e scomporre ogni incarico a mano.

In DeTars **ogni incarico ha un responsabile, il direttore**. Se è piccolo, lo svolge direttamente. Se è grande, mette al lavoro in parallelo una piccola squadra che divide i compiti, realizza e verifica. Torna da te solo quando c’è una scelta vera da fare o un compromesso da valutare.

Tu stabilisci l’obiettivo e cosa significhi aver finito. La squadra sbriga tutto il resto.

### 2. Un’IA che non scrive codice: il capo di gabinetto

È la differenza fondamentale fra DeTars e le plance di controllo con più terminali.

Apri dieci finestre in Orca e tutti e dieci gli agenti lavorano a testa bassa nel proprio ambito. **Nessuno alza gli occhi per guardare l’insieme.**

DeTars ti affianca un’IA il cui compito non è immergersi in un singolo ticket. Rimane al tuo fianco e segue tutto ciò che è in movimento. La chiamiamo **[capo di gabinetto](/it/ai-team/)**.

La sua specialità è accorgersi dei problemi che nascono quando ogni finestra, presa da sola, sembra a posto, ma insieme fanno un disastro.

Metti che tu stia per pubblicare una nuova versione:

- L’IA dello sviluppo ti dice: il bug è risolto.

- L’IA del rilascio ti dice: il pacchetto d’installazione è pronto.

Sono vere entrambe le cose. Eppure la correzione non è mai entrata in quella build.

Potresti fissare venti barre di avanzamento e non accorgertene in tempo. Il capo di gabinetto ti ferma prima di pubblicare:

> «Aspetta. Quel problema che ieri ti preoccupava tanto è stato davvero risolto dagli sviluppatori. Ma se pubblichiamo ora, domani gli utenti apriranno l’app e ci ricascheranno in pieno. Aspettiamo?»

Coordinare gli incarichi, ricordarti quello che ti è sfuggito, cogliere la frase persa fra due rapporti: ecco la persona che ti mancava davvero.

### 3. La tua giornata non è fatta solo di codice: stessi abbonamenti, specialisti diversi grazie ai Pack

Orca è un ambiente di sviluppo per agenti pensato per programmare. Il suo terreno sono repository, rami e pull request.

Ma fra chi oggi cerca di far lavorare insieme più agenti ci sono tanti sviluppatori indipendenti, fondatori di piccole imprese e persone che fanno tutto da sole. Scrivere codice occupa solo metà settimana. Chi studia i concorrenti? Chi monta il video di lancio? Chi ripulisce i dati sugli utenti e prepara i rapporti? E se vuoi approfondire i risultati trimestrali di una società, ti ritrovi a incollare documenti in una chat vuota.

DeTars risponde con i **[Pack](/it/packs/)**, strumenti e metodi di lavoro pensati per i singoli settori:

- [**Programmazione**](/it/packs/coding/): un responsabile tecnico guida il lavoro, esplora il repository, modifica il codice ed esegue le verifiche.
- [**Ricerca e fonti**](/it/packs/research/): trova fonti di prima mano, incrocia le affermazioni e consegna un rapporto con valutazioni motivate.
- [**Video con l’IA**](/it/packs/ai-video/): parte da storia, inquadrature, suono e ritmo, invece di generare clip a ripetizione sperando di azzeccarne una.
- [**Investimenti azionari**](/it/packs/equity/): segue le società, ricorda la tua tesi e verifica nel tempo se le premesse reggono.
- [**Analisi dati**](/it/packs/data-studio/): dai dati grezzi passa alla pulizia, all’analisi e a conclusioni chiare.

**Sotto ci sono sempre gli stessi abbonamenti ai modelli che paghi già.** Dai allo stesso cervello brillante strumenti e metodi diversi e avrai uno specialista completamente diverso.

In più, **la memoria a lungo termine resta sul tuo disco, quindi cambiare modello non la cancella.** Se usi modelli nel cloud, i dati necessari per l’incarico corrente vanno al fornitore come di consueto, mentre la memoria accumulata e il contesto di lavoro restano sul disco locale. Oggi hai esaurito la quota di Claude? Domani passa a Codex o usa una chiave API e riprendi da dove eri rimasto, senza ricopiare i precedenti.

### 4. Non sei alla scrivania? Scrivigli nella chat che tieni già aperta

A tanti piace Orca perché possono approvare qualcosa dal telefono e far proseguire gli agenti anche lontano dal portatile.

Anche con DeTars puoi restare in contatto dal telefono, con un ingombro in meno: **non devi installare un’altra app dedicata.**

Collega il capo di gabinetto direttamente alle app che usi ogni giorno: **Telegram, Feishu, Slack o Discord**.

Esci a prendere un caffè o ti viene un’idea in treno? Scrivi due righe su Feishu o Telegram per avviare un incarico. Quando serve una tua decisione, il capo ti avvisa. Rispondi con due parole, lui prosegue e ti manda il risultato finito nella stessa chat. Come taggare con la @ un collega affidabile.

---

## E una stranezza che non trovi in Orca: la modalità Crazy Chief

Eccoci alla funzione che meno somiglia a uno strumento di produttività serio e che, chissà come, finisce nelle schermate condivise più di tutte le altre.

Tutti gli strumenti per più agenti fanno a gara per velocizzare l’IA. Ma diciamolo: metà delle cose che da una settimana aspettano di uscire **non sono ferme perché l’IA è lenta. Sono ferme perché continui a rimandare.**

In DeTars puoi mettere il capo di gabinetto in **[modalità Crazy Chief](/it/switch/ten-seconds/)**. Di colpo la squadra che gestisce non comprende più solo le IA, ma anche la persona più difficile da gestire: **te**.

Ricorda quello che hai detto ad alta voce di voler fare e ti sta davvero alle costole finché non lo fai:

> «Capo, siamo alla SETTIMA versione del copione!! Dovevamo girare mercoledì. È venerdì. Basta cercare microfoni, registra la prima frase. Dieci secondi. Non devi pubblicarla: se la registri hai vinto!»

Una fredda plancia di controllo aspetta il tuo prossimo comando. Un bravo capo di gabinetto ti tira fuori dalla spirale dei rinvii prima che un altro progetto muoia sul nascere.

---

## Parliamoci chiaro: a chi conviene restare con Orca e a chi provare DeTars

Se parliamo di alternative, mettiamo tutte le carte in tavola.

**Resta con Orca, non serve cambiare, se:**

- Quello che conta di più per te è il **codice aperto con licenza MIT** e la libertà di modificarlo. DeTars non è open source.
- Ti servono spesso **worktree Git creati automaticamente per far gareggiare gli agenti in parallelo, commenti in linea sui diff, integrazione con le PR, selezione di elementi web in Design Mode o bot attivati da eventi di Slack, Linear o GitHub**. Sono i punti di forza di Orca. DeTars non li offre e non stiamo cercando di costruire un altro IDE.

**Prova DeTars oggi se:**

- Hai già **Claude Code, Antigravity, ChatGPT (quota Codex) o chiavi API** e vuoi sfruttare meglio ciò che paghi senza aggiungere un abbonamento, oppure preferisci i crediti ufficiali per non gestire chiavi.
- Hai aperto dieci terminali, visto il lavoro accelerare e scoperto che la persona più occupata della stanza sei tu, fra centralino e supervisione.
- Le tue giornate comprendono **molto più del codice**: ricerca, video, dati e investimenti. Vuoi una squadra di IA con un responsabile per progetto e un capo di gabinetto che segua l’insieme.
- Vuoi assegnare incarichi e ricevere i risultati su **Feishu o Telegram** mentre sei fuori. E non ti dispiacerebbe un’IA che non ha paura di incalzare il capo quando cominci a rimandare.

---

Gli stessi abbonamenti che paghi già. Gli stessi Claude Code e Codex che usi già.

L’unica differenza: alla plancia sei tu a smistare il lavoro fissando dieci schermi insieme. In DeTars affidi l’obiettivo e torni finalmente a fare il capo, quello che prende le decisioni.

[Scarica DeTars](/it/download/), collega i tuoi abbonamenti e inizia gratis.
