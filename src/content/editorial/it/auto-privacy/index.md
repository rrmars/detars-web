---
locale: "it"
section: "auto-privacy"
slug: "index"
title: "Privacy automatica in DeTars"
seoTitle: "Privacy automatica in DeTars: fai esaminare i contratti all’IA senza rivelare i nomi reali"
description: "Privacy automatica sostituisce nomi e altri dati sensibili con alias sul tuo computer prima dell’invio al modello, poi li ripristina nella tua vista. Le differenze rispetto all’oscuramento, cinque casi d’uso e un confronto tra modelli."
order: 0
---

**Nascondi i nomi senza perdere il filo.**

Prima di chiedere all’IA di confrontare due contratti, salvi una copia di lavoro. Sostituisci le aziende con lettere e le persone con numeri. Alla nona clausola arriva la risposta: «L’obbligo di pagamento è passato dalla società B alla società A».

Passi i dieci minuti successivi a scorrere la tua tabella di corrispondenza, ripetendo fra i denti una sola domanda:

**Ma chi diavolo è la società A?**

## Privacy automatica e oscuramento dei dati hanno scopi diversi

Oscuri i dati di un documento per consegnarlo a qualcun altro. Privacy automatica di DeTars serve a far lavorare l’IA al tuo fianco e a restituirti qualcosa che tu possa leggere senza doverlo decifrare.

Attiva Privacy automatica prima di inviare il primo messaggio in un incarico Cowork compatibile. Sul tuo computer, prima che il modello riceva alcunché, DeTars sostituisce il testo sensibile rilevato usando sempre lo stesso alias per lo stesso dato. Passa a **Vista del modello** per controllare gli alias effettivamente inviati. Torna a **La mia vista** e sul tuo dispositivo ricompaiono i nomi reali, senza consultare tabelle né sostituire tutto a mano una seconda volta.

**Un accordo, due viste · Esempio di fantasia con alias semplificati**

> Vista del modello: nella vecchia bozza la società A approva la consegna e la società B paga. Nella nuova la società A fa entrambe le cose.

> La mia vista: nella vecchia bozza Brookside Books approva la consegna e Valley Press paga. Nella nuova Brookside Books fa entrambe le cose.

Con i nomi al loro posto, la domanda che conta salta subito agli occhi: **«Brookside Books si limitava ad accettare la consegna. Chi ha deciso di far pagare il conto alla libreria?»**

## Cinque situazioni in cui evitare la doppia sostituzione manuale conviene subito

**Avvocati e uffici legali · Due accordi, tre ragioni sociali quasi identiche.** Confronta il contratto quadro, l’atto integrativo e lo scambio di mail per capire chi consegna, chi firma e chi paga. Controlla che il modello non veda nomi delle aziende e riferimenti dei contatti, ma possa leggere i numeri delle clausole e le scadenze. Riceverai una tabella per uso interno con i nomi reali e i riferimenti esatti ai testi.

**Acquisti e collaborazioni · A volte il segreto è una parola comune.** *Paper Plane* è un progetto non ancora annunciato e nelle mail il fornitore usa due abbreviazioni. Prima di confrontare tre preventivi di consegna, aggiungi il nome in codice, il nome completo ed entrambe le abbreviazioni a **Maschera sempre**. Se interi passaggi contengono informazioni riservate, come prezzi obiettivo, formule o strategie, includi solo le sezioni indispensabili per il confronto.

**Pubblica amministrazione · Nascondi la data di nascita, conserva la scadenza.** Per la corrispondenza che sei autorizzato a trattare con l’IA, verifica che siano mascherati nomi, numeri di telefono, indirizzi e date di nascita. Chiedi poi una cronologia che distingua chiaramente la ricezione del 12 giugno dal termine per rispondere del 19 giugno. Una volta tornato a La mia vista, il personale può proseguire la pratica con i nomi reali.

**Indagini e istruttorie · Tre testimoni, un pomeriggio.** Usa i verbali in formato testuale che sei autorizzato a trattare. Assegna a ogni testimone un alias stabile e ricostruisci chi ha visto cosa di persona, chi lo ha saputo da altri e dove due versioni si contraddicono. Controlla nella Vista del modello che non sia sfuggito nessun nome, data di nascita o numero di telefono. Poi, in La mia vista, confronta la cronologia con gli originali.

**A casa · Riordinare la corrispondenza dell’assicurazione di un genitore.** Vuoi solo sapere quale ricevuta manca e chi chiamare domani. Lascia che il sistema rilevi e mascheri nomi e recapiti, inserisci eventuali numeri di polizza riservati in **Maschera sempre** e leggi l’elenco delle telefonate da fare con i nomi reali già al loro posto.

## Usi già un modello per la privacy o uno strumento di oscuramento? Ti conviene cambiare?

- **Continua con quello che usi** se hai già integrato nei tuoi sistemi un rilevatore con un vocabolario su misura e una procedura di revisione. Se vuoi confrontare la sola capacità di rilevamento, puoi valutare separatamente il modello aperto DeTars-PII.
- **Continua a usare strumenti specifici di oscuramento e verifica** quando devi produrre una copia da diffondere all’esterno con i dati rimossi in modo irreversibile. Privacy automatica lascia intatti gli originali e le bozze di lavoro locali contengono i nomi reali.
- **Passa a DeTars** se ogni settimana sostituisci i nomi reali prima di interrogare l’IA e li reinserisci dopo ogni revisione. DeTars riunisce rilevamento, assegnazione degli alias, controllo e ripristino locale in un solo incarico.

## Devi scegliere un rilevatore? Fatti due domande di segno opposto

**Che cosa è sfuggito? E quante parole utili sono state nascoste?**

Non scegliere basandoti solo sulle medie. Prova con un brano inventato ma simile ai tuoi documenti: un nome ripetuto, due società con nomi quasi uguali, una data di nascita, una data di consegna e un codice di progetto che solo la tua squadra riconoscerebbe.

> «Referente: Maya Brook. Data di nascita: 3 febbraio 1990. Brookside Books consegnerà a Brookside Print entro il 19 giugno. Progetto: Paper Plane. Avvisare Maya Brook dopo l’accettazione.»

**Dati pubblicati dal team di DeTars · DeTars-PII 3.1**

Abbiamo valutato i modelli su 600 documenti sintetici creati appositamente in dieci lingue. La tabella riporta la media tra le lingue per tre modelli. **Non rilevati** è la percentuale di caratteri sensibili rimasti visibili. **Mascherati in eccesso ogni 1.000** indica quanti caratteri ordinari sono stati nascosti ogni mille caratteri in ingresso.

| Rilevatore | Non rilevati | Mascherati in eccesso ogni 1.000 |
|:--|--:|--:|
| DeTars-PII | **4,0%** | 12,2 |
| Urchade GLiNER multi-PII | 7,2% | 31,0 |
| OpenAI Privacy Filter | 21,3% | **7,1** |

Il compromesso è evidente. Nell’insieme delle prove, DeTars-PII ha lasciato visibile la percentuale più bassa di testo sensibile, mentre OpenAI Privacy Filter ha conservato più testo ordinario. In coreano e in portoghese a Urchade sono sfuggiti meno caratteri sensibili rispetto a DeTars-PII, ma ha nascosto più del doppio dei caratteri ordinari.

Se lavori con accordi commerciali, c’è un dettaglio importante: il test valuta anche i nomi delle aziende, che OpenAI Privacy Filter non tratta come categoria distinta. Prima di scegliere, prova un esempio inventato nella tua lingua e nel formato dei tuoi documenti. Valuta il risultato con i tuoi occhi.

[Risultati e metodo di prova](https://huggingface.co/DeTars/DeTars-PII) · [Confronta i modelli con un testo inventato](https://huggingface.co/spaces/DeTars/DeTars-PII-Compare)

## Tre controlli rapidi per il primo incarico

1. **Proteggi prima dell’invio i dati che sai di dover tenere riservati.** Inserisci subito nomi dei clienti, abbreviazioni e codici di progetto in **Maschera sempre**. L’anteprima mostra ciò che è stato rilevato fino a quel momento, non è una verifica esaustiva di ogni allegato. Controlla anche le impostazioni di **ricerca con nomi reali**: per impostazione predefinita, i nomi delle aziende e gli indirizzi possono essere cercati in chiaro. Disattiva queste opzioni per gli incarichi delicati oppure chiedi alla squadra di non cercare sul web quando confronta due documenti.
2. **Usa testo estraibile.** Privacy automatica funziona con Word, PDF, Excel e messaggi di posta testuali. Non sfoca i pixel nelle fotografie o nelle pagine scansionate. Se il materiale può essere usato solo in locale o su reti isolate, non spostarlo dall’ambiente autorizzato.
3. **Controlla il pannello mentre lavori e il file finale prima di inviarlo.** Nel pannello della privacy dell’incarico verifica termini reali, alias e conteggi. Le correzioni alle omissioni valgono per le richieste successive. **Prima di condividere il lavoro all’esterno, esamina il documento che stai per inviare**: una bozza locale contiene i nomi reali ripristinati, non è una copia con i dati oscurati.

[Torna alla guida](/it/switch/#office-work) · [Scarica DeTars](/it/download/)
