---
locale: "it"
section: "switch"
slug: "built-with-detars"
title: "Come usiamo DeTars per sviluppare DeTars?"
seoTitle: "Come usiamo DeTars per sviluppare DeTars? | DeTars"
description: "Controllo n. 387: un file di sessione sceso da 39,6 MB a 2,8 MB, zero scritture lente in quattro ore e mezza. Eppure il rapporto diceva: non chiudete la questione. Qualcuno se n’era ricordato."
order: 106
lane: "already"
teaser: "Cosa dobbiamo cambiare esattamente? Chi deve farlo? E dopo la modifica, come sappiamo se abbiamo risolto il problema?"
---

Alle 22:24 è arrivato un rapporto.

Diceva che nelle ultime quattro ore e mezza un certo problema non si era presentato nemmeno una volta.

L’IA che lo aveva scritto aveva appena concluso il suo 387º controllo.

A pensarci fa sorridere. Abbiamo installato sul computer una squadra di IA per darci una mano e adesso serve un’altra IA il cui unico compito è assicurarsi che la squadra non rallenti il computer.

## Abbiamo già Claude Code e Codex. Perché usare DeTars?

Per sviluppare DeTars usiamo spesso Claude Code, Codex e altri agenti IA fianco a fianco.

Abbiamo notato una cosa interessante.

Più l’IA diventa brava a programmare, meno spesso è scrivere il codice la parte che richiede più tempo.

A richiedere tempo è decidere:

<p class="pull"><strong>Cosa dobbiamo cambiare esattamente? Chi deve farlo? E dopo la modifica, come sappiamo se abbiamo risolto il problema?</strong></p>

### Un problema vero: gli utenti dicono «è lenta»

Immagina di sviluppare un’app desktop.

Gli utenti ti dicono che ogni tanto rallenta.

Potresti aprire Claude Code e chiedergli di ottimizzare le prestazioni.

Ma la causa potrebbe essere ovunque: nel disegno dell’interfaccia, nelle letture e scritture su disco, nei processi in background, nel database, perfino in un’operazione che scatta solo al primo utilizzo.

Certo, se apri cinque terminali e fai indagare cinque IA separatamente potresti arrivare prima alla risposta.

Il guaio è che ora hai anche cinque rapporti d’indagine che si aggiornano in contemporanea.

Due IA potrebbero modificare lo stesso pezzo di codice.

La scoperta di una potrebbe spiegare esattamente quello che vedono altre tre.

Chi mette insieme i pezzi?

### A ogni IA quello che sa fare meglio

Ecco come lavoriamo spesso noi in DeTars:

- Claude Code Opus fa da [direttore tecnico](/it/packs/coding/): inquadra il problema, risale alla causa e stabilisce la direzione tecnica.

- I modelli GPT si occupano dell’implementazione, dei test e della raccolta dei riscontri.

- Un’altra IA indipendente verifica che la modifica abbia centrato il problema vero.

- Il [capo di gabinetto](/it/ai-team/) segue le dipendenze e i conflitti tra incarichi e tiene d’occhio la consegna finale.

Non è una classifica fissa dei modelli e non devi per forza dividere così il lavoro.

Decidi tu chi fa cosa, in base all’esperienza, ai limiti degli abbonamenti e alle esigenze dell’incarico.

Conta che **possano collaborare nello stesso sistema senza costringerti a passare la giornata a fare copia e incolla fra terminali.**

### Scritto il codice, quanto manca alla soluzione?

Torniamo a quel rapporto.

DeTars deve tenere traccia di molti lavori in corso. Se un collega IA sta leggendo un documento lungo, per esempio, deve sapere fin dove è arrivato e da dove riprendere la prossima volta.

Una parte di queste informazioni finiva tutta nello stesso file di sessione. Il file continuava a crescere e a volte bastava una minuscola modifica per dover aspettare un’eternità.

Abbiamo spostato la parte più pesante in un archivio separato e rimosso i collegamenti alle sessioni inattive. Nell’ambiente di sviluppo i test sono diventati sensibilmente più veloci.

Ma il computer che ci interessava di più era il Mac su cui sviluppiamo DeTars ogni giorno. Ci sono mesi di progetti reali e decine di lavori a metà. L’uso che ne facciamo è tutt’altro che da manuale. Non ci farà certo la cortesia di rallentare un paio di volte in meno solo perché i test sono passati.

Alle 17:52 abbiamo aggiornato quel Mac a DeTars 1.3.0.

Quattro ore e mezza dopo, l’IA di turno ha controllato quale versione fosse davvero in esecuzione e confermato che le modifiche erano arrivate sulla macchina. Poi ha riportato questi numeri:

- Il file di sessione era sceso da 39,6 MB a 2,8 MB.

- Nelle tre finestre di osservazione di sei ore prima dell’aggiornamento aveva registrato 68, 18 e 9 scritture lente.

- Nelle prime quattro ore e mezza dopo l’aggiornamento: zero.

La nostra parte preferita era la frase successiva: **non depennate ancora questo problema.**

La serata è stata tranquilla. Non si è nemmeno ripresentato un altro scenario che una volta aveva bloccato un servizio in background per 15 secondi. Ricontrollare quando il computer sarà davvero sotto carico.

### Puoi chiudere il terminale. Il problema resta nella lista di qualcuno

Anche noi troviamo comodissimo lavorare dal terminale con Claude Code o Codex quando si tratta solo di cambiare un po’ di codice.

Ma fra notare il rallentamento, capirne il motivo, modificare il codice, aspettare che venga installata una nuova versione e poi attendere una serata abbastanza intensa possono passare giorni. Nel frattempo sei già passato ad altre dieci cose.

In DeTars affidiamo il monitoraggio a un incarico di lunga durata. Si riattiva agli orari previsti e riprende da dove si era fermato. Il capo di gabinetto può collegare ciò che emerge allo sviluppo e al rilascio in corso e, quando qualcosa merita attenzione, viene a cercarci.

Non è che alle 22:23 ci sia tornato in mente di controllare quel file.

<p class="pull"><strong>Qualcuno se n’era ricordato.</strong></p>
