---
locale: "it"
section: "switch"
slug: "orca-eight-agents"
title: "Perché una guida avanzata a Orca da 46.000 visualizzazioni è il miglior argomento per passare a DeTars"
seoTitle: "Perché una guida avanzata a Orca da 46.000 visualizzazioni è il miglior argomento per passare a DeTars | DeTars"
description: "Un esperto di Orca racconta in sei passi come gestisce otto IA. La seconda settimana è stata un’emergenza continua. Regole, pulizia della memoria e un plugin su misura spiegano perché con DeTars si parte più facilmente."
order: 108
lane: "already"
teaser: "Quello che un esperto di Orca ha dovuto aggiungere con otto regole interne, pulizie manuali della memoria e un plugin per seguire i progressi, DeTars lo integra già."
---

Qualche giorno fa su X ha preso piede un lungo resoconto di prima mano sull’uso di Orca.

L’autore 数字生命king (`@shjinjn14110`) ha spiegato come usa otto IA in Orca per il lavoro quotidiano. Il post ha superato rapidamente le 46.000 visualizzazioni ([post originale](https://x.com/shjinjn14110/status/2133866896998994408)). Nel video di 15 minuti che lo accompagna ha raccontato che la sua configurazione è piaciuta perfino al fondatore di Orca.

Va detto: non è una recensione scritta a tavolino né il racconto di un principiante in difficoltà con l’installazione. Usa davvero Orca per produrre video brevi, scrivere articoli lunghi, gestire schede clienti e creare script di servizio. Per tenere insieme il tutto è arrivato a sviluppare e pubblicare un suo plugin nel [catalogo della comunità di Orca](https://orca.dev/plugins/kingkk469/orca-cloud-progress).

Proprio per questo colpisce tanto la confessione che apre il post:

> **«La prima settimana mi ha trascinato la novità. La seconda non facevo che spegnere incendi: tutto era lentissimo, i token sparivano senza motivo, bastava cambiare una regola perché i bot litigassero e, appena gli incarichi aumentavano, non sapevo più quale si fosse bloccato.»**

Leggi i suoi sei passaggi e guarda il video. Salta agli occhi un’ironia:

**Una guida virale nata per mostrare quanto è valido Orca finisce per spiegare meglio di chiunque altro perché è più facile convivere con DeTars.**

---

## Cinque livelli di «organizzazione aziendale» che ha dovuto costruire a mano per Orca

Affianca i rimedi alle varie emergenze e vedrai che più di metà del lavoro è servita a colmare una lacuna organizzativa con **istruzioni rigorose nei prompt, manutenzione manuale delle finestre e plugin su misura**.

### 1. «Tutto rallentava e divorava token» → Separazione rigorosa fra sala riunioni e officina, più schede di passaggio manuali

Per chi inizia con Orca è naturale continuare a lavorare nel bot che lo conosce meglio. L’autore deve subito mettere in guardia chi guarda: se fai il lavoro vero dentro un bot, in due giorni il contesto si gonfia, le risposte rallentano e ogni messaggio rilegge l’intera cronologia finché il budget di token salta.

Bisogna quindi creare un bot di controllo centrale vuoto e incollarci un lungo prompt che lo obblighi a limitarsi a dare la direzione, smistare il lavoro e rispondere con una sola riga («inviato»). Ogni incarico vero apre una nuova finestra di progetto. Se dura a lungo, bisogna anche fargli scrivere una scheda di avanzamento di 25 righe e **aprire a mano una finestra nuova per passare il testimone**.

**Con DeTars:**

Il [capo di gabinetto](/it/ai-team/), che segue il quadro generale, e i singoli incarichi Cowork con i loro direttori, che svolgono il lavoro, sono separati per progettazione. Non devi sperare che un’IA si ricordi le regole del prompt.

E gli incarichi lunghi non si interrompono quando cresce il contesto: DeTars gestisce direttamente compressione e continuità. Anche dopo giorni e più di 900.000 token, puoi passare in corsa a un modello con una finestra molto più piccola e proseguire. Niente schede da 25 righe né cambi di finestra manuali.

### 2. «Bastava cambiare una regola perché i bot litigassero» → Disattivare la memoria integrata e ripulirla a mano ogni settimana

Dopo averla provata, l’autore dà un consiglio netto: **disattivate la memoria automatica notturna di Orca**. Raccoglie troppo rumore e in poco tempo diventa un caos.

La sua soluzione è costruire a parte una wiki per LLM su tre livelli, sfoltirla a mano ogni settimana e raccogliere regole comuni, indicazioni sul tono e convenzioni sui nomi in un unico manuale. Così, quando si aggiorna un bot, non ne rimangono altri cinque a contraddirlo.

**Con DeTars:**

Appunti e memoria a lungo termine vivono sul tuo disco. Le note sono semplici file Markdown. Restano intatti quando cambi modello e sono condivisi tra le aree di lavoro: non devi incollare contesto e vincoli in otto finestre diverse. Con un modello nel cloud, al fornitore vanno solo gli input necessari per l’incarico corrente. Il contesto accumulato resta tuo.

Il capo di gabinetto rivede periodicamente anche ciò che DeTars ricorda. Se qualcosa è cambiato o hai cambiato idea, basta dirglielo una volta perché aggiorni le informazioni. Non serve disattivare la memoria integrata per reinventarla da zero.

### 3. «Con tanti incarichi non capivo più chi si fosse bloccato» → Passaggi di consegne incompleti lo hanno costretto a scrivere un plugin

È il momento più rivelatore di tutto il video.

L’autore indica senza giri di parole il punto cieco di Orca. Quando un agente passa il lavoro a un altro, per esempio quando Antigravity finisce il piano e affida l’esecuzione a Codex, **dalla conversazione originale non vedi a che punto sia Codex, se si sia bloccato o se abbia finito.** Qualcosa sfugge e in breve torni a fare da centralinista, passando da una finestra all’altra in cerca di aggiornamenti.

La sua soluzione? Creare e pubblicare come open source un sistema di monitoraggio ([Cloud Task Progress / `orca-cloud-progress`](https://orca.dev/plugins/kingkk469/orca-cloud-progress)) che riunisce nella barra laterale stati degli agenti, tempo trascorso, impedimenti e anteprime delle consegne.

Nel catalogo della comunità di Orca, proprio lì accanto, trovi anche `Ensemble`, che organizza gli agenti in una squadra con un responsabile e una bacheca comune, e `Review Board`, che separa le risposte in attesa di approvazione. **Un utente esperto dopo l’altro sta aggiungendo da sé a Orca un responsabile, una bacheca e una coda di revisione.**

**Con DeTars:**

Anche qui Claude Code, Codex e Antigravity già sul computer si collegano direttamente, come modello principale o come colleghi a cui delegare.

La differenza è che dopo il passaggio di consegne continui a vedere cosa succede. Ogni incarico ha un direttore che divide il lavoro, lo affida in parallelo ai colleghi, raccoglie i risultati e li verifica. Tra incarichi diversi, il capo di gabinetto segnala blocchi, conflitti e decisioni che richiedono davvero il tuo intervento.

**Non dovresti dover diventare sviluppatore di plugin solo per vedere dove si sono bloccate le tue IA.**

### 4. «Cicli che esauriscono la quota di notte» → Un muro di regole interne che non garantisce il rispetto dei limiti

Per evitare che il conto dei token esplodesse, l’autore ha dovuto tradurre in prompt un intero manuale di regole imparate a proprie spese:

- Mai far fare a un’IA ciò che può fare uno script.
- Suddividere ogni incarico in quattro livelli, da L0 a L3.
- Vietare il coordinamento di più modelli dentro un bot, altrimenti una mancata lettura dalla cache può bruciare inutilmente 100.000 token.
- Salvare su disco i log dei comandi che superano le 40 righe e passare al modello solo una sintesi di 15 righe.
- Fermarsi subito dopo tre tentativi falliti per evitare che un ciclo incustodito esaurisca la quota durante la notte.

Sono tutte lezioni concrete. Il problema è che **le regole nei prompt non sono vincolanti**: appena una lunga conversazione perde il filo, i modelli possono ancora sbagliare. E prima ancora di iniziare a lavorare, ogni nuovo utente deve imparare, copiare e adattare tutto il manuale.

**Con DeTars:**

La compressione del contesto, la scelta degli strumenti, i metodi di lavoro specialistici e la gestione degli errori sono integrati nel prodotto. Per tenere le IA in carreggiata non devi fare manutenzione ai prompt per il resto della vita.

### 5. Video, articoli e gestione clienti in un ambiente per programmare → Lettori locali e quattro riquadri da destreggiare

Se guardi bene cosa fanno tutto il giorno quelle otto IA, c’è pochissimo sviluppo software puro: serie di video brevi, impaginazione di articoli, verifica dei dati dei clienti, script e ricerca di argomenti.

Farlo in un IDE pensato per il codice significa avviare un lettore web locale su `127.0.0.1` solo per vedere l’anteprima di un video verticale e trascinare le schede in tre o quattro riquadri per confrontare il testo con le riprese.

**Con DeTars:**

Ogni tipo di lavoro ha già la sua applicazione dedicata, un [Pack](/it/packs/):

- Per cercare a fondo le fonti e produrre rapporti verificabili c’è [Ricerca e fonti](/it/packs/research/).
- Per i video brevi e il montaggio di interventi in camera ci sono [Video con l’IA](/it/packs/ai-video/) e [Montaggio video](/it/packs/talking-head/). Lavori su storia, ritmo e modifiche al testo senza costruirti un lettore locale.
- Per testi lunghi e copioni c’è [Scrittura creativa](/it/packs/creative-writing/).
- Fogli clienti e tabelle aziendali entrano direttamente in [Analisi dati](/it/packs/data-studio/) per creare grafici interattivi.
- Lo sviluppo software vero e proprio va a [Programmazione](/it/packs/coding/), che esplora il repository, apporta modifiche ed esegue le verifiche.

Alla base ci sono gli stessi abbonamenti ai modelli che paghi già. Cambia Pack e lo stesso cervello trova gli strumenti, il metodo e lo spazio di lavoro adatti al risultato da consegnare. Non devi trasformare un banco da programmatore in uno studio di produzione.

---

## E la parte che piace di più a tutti, niente nuovi abbonamenti ai modelli, funziona allo stesso modo

Uno dei motivi principali per cui tanti sono disposti a passare due settimane alle prese con Orca è semplice: non chiede un altro canone mensile per l’IA.

Nemmeno DeTars:

- **Claude Code** e **Antigravity**, se già installati sul computer con l’accesso effettuato, si collegano direttamente a DeTars come modelli nativi.
- Anche il tuo **account ChatGPT (quota Codex)** si collega direttamente.
- Hai crediti altrove? DeTars accetta **chiavi API di oltre 20 fornitori**.
- **Con un tuo abbonamento o una tua chiave API, DeTars è gratuito.** Se preferisci non gestire chiavi, puoi acquistare i crediti ufficiali di DeTars.

Lontano dalla scrivania? Collega il capo di gabinetto a **WeChat, Feishu/Lark, Telegram, Slack o Discord**. Manda un’idea dal telefono, rispondi a una domanda al volo e ricevi il lavoro finito nella chat che tieni già aperta.

---

## In tutta sincerità: chi dovrebbe restare con Orca e chi respirerà meglio con DeTars

Metti quel resoconto da 46.000 visualizzazioni accanto a questa analisi e la differenza fra i due strumenti diventa evidente.

**Resta con Orca se:**

- Ti piace davvero sperimentare. Vuoi **codice aperto con licenza MIT**, adori scrivere plugin e spostare quattro riquadri per costruire su misura la tua plancia di controllo.
- Devi lavorare su **Linux**. DeTars supporta macOS e Windows, ma non ancora Linux.
- Dipendi dalle gare fra agenti su worktree Git paralleli, dai commenti in linea sui diff o dall’integrazione con le PR di Orca.

**Prova DeTars se leggendo «la seconda settimana non facevo che spegnere incendi» hai pensato: *voglio solo finire il lavoro, non prendere prima una laurea in organizzazione delle IA e sviluppo di plugin*.**

- Non vuoi fare la guardia al confine fra sala riunioni e officina né scrivere schede di 25 righe per passare gli incarichi a finestre nuove.
- Non vuoi disattivare la memoria integrata per poi ripulirla a mano ogni settimana, né mantenere una costituzione di otto regole per evitare che i bot si contraddicano e brucino la quota di notte.
- Non vuoi perdere di vista il lavoro appena passa da un agente all’altro, né costruire un plugin solo per seguirne i progressi.
- Nella tua settimana si mescolano ricerca, video, scrittura, dati e codice. Vuoi una squadra di IA che **parta già con un capo di gabinetto, ruoli specialistici, memoria condivisa e rapporti sul lavoro svolto**.

---

Orca ti consegna un locale vuoto e una cassetta di elettroutensili di prim’ordine. Nelle mani giuste possono nascere cose notevoli, a patto di voler dedicare prima due settimane a spegnere incendi, scrivere regole interne e montare plugin.

DeTars è nato proprio per risparmiarti quelle due settimane.

[Scarica DeTars](/it/download/), collega gli abbonamenti che paghi già e mettiti subito al lavoro.
