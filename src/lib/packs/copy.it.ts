import type { PacksCopy } from "@/lib/packs/types";

export const packsIt: PacksCopy = {
  index: {
    metaTitle: "I pack di DeTars | App utili, divertenti e tutte tue",
    metaDescription: "Scopri i pack di DeTars: dai personaggi con cui conversare ai video con l’IA, dalla ricerca alla programmazione. Ogni app ricorda il lavoro già fatto con te.",
    kicker: "Il tuo negozio di app",
    h1: "App utili, divertenti <span class='o'>e tutte tue.</span>",
    answer: "Ogni pack è un’app completa. Può risolvere un problema difficile o seguirti per tutta la durata di un progetto. Ha strumenti, carattere e interfaccia propri. Più lo usi, meglio ti conosce. E quello che impara di te resta tuo: nessuno può portartelo via.",
    gridH2: "Cosa trovi in negozio",
    gridIntro: "Parti da un pack e aggiungi gli altri quando vuoi.",
    moatsH2: "Due vantaggi che apprezzi sempre di più col tempo",
    moats: [
      "<b>Più li usi, meglio ti conoscono.</b> I pack condividono quello che imparano lavorando con te. Così non devi rispiegare tutto da capo a ogni app. Dieci minuti spesi oggi sono dieci minuti risparmiati anche fra un anno.",
      "<b>Le app sono tue. Nessuno può spegnerle.</b> Girano sul tuo computer. Non ti sveglierai una mattina con un’email che annuncia la chiusura del servizio e ti dà trenta giorni per esportare i dati."
    ],
    familyH2: "Anche loro fanno parte della famiglia",
    familyIntro: "Puoi già usarle, anche se non hanno ancora una pagina dedicata.",
    family: [
      { title: "Audiolibri", body: "Trascina un EPUB o un file di testo e ottieni un audiolibro diviso in capitoli, con una voce diversa per ogni personaggio. Domattina, andando al lavoro, potrai ascoltare il tuo libro." },
      { title: "Pubblicazione sui social", body: "Accedi una volta dal browser, poi affida all’app la pubblicazione su undici piattaforme in un colpo solo. Ricevi una conferma con il link. Il modello non vede mai la tua password." }
    ],
    ctaLabel: "Scarica DeTars →"
  },
  ui: {
    statusLabels: { live: "Disponibile", polishing: "Disponibile · in sviluppo", new: "Novità", coming: "In arrivo" },
    backLabel: "Tutti i pack",
    sendLabel: "Cosa gli dai",
    getLabel: "Cosa ricevi",
    insideH2: "Cosa può fare per te",
    proofH2: "Perché fidarti",
    ctaLabel: "Scarica DeTars →",
    nextLabel: "Prossimo pack",
    homeKicker: "Il negozio",
    homeH2: "App utili, divertenti <span class='o'>e tutte tue.</span>",
    homeP: "La persona che hai sempre desiderato incontrare. L’occasione che avevi visto arrivare e che poi ti è sfuggita. La domanda a cui tutti rispondono copiandosi a vicenda. Milioni di righe di codice mai viste prima. Una cosa che vuoi dire senza perderci tre giorni. Per ciascuna c’è un’app completa, un Tars pronto ad attraversare il buco nero con te.",
    homeCta: "Esplora i pack →"
  },
  packs: {
    summon: {
      name: "Evocazione",
      tagline: "Porta nel tuo mondo un personaggio che vive tra le pagine",
      metaTitle: "Evocazione | Parla con il personaggio che hai sempre voluto incontrare",
      metaDescription: "Parti da un libro, da un nome o da un ricordo. Incontra un personaggio che sa contraddirti e ricorda dove avevate interrotto la conversazione.",
      h1: "Fallo uscire dalla storia. <span class='o'>Fagli spazio nel tuo mondo.</span>",
      answer: "Quel personaggio per cui continui a rileggere un libro. Quella figura storica a cui vorresti fare una domanda, faccia a faccia. Basta una fonte per evocarla. Alle due di notte, quando hai voglia di parlare, c’è. Ha un carattere tutto suo: ribatte, dissente, a volte tace. È per questo che quando dice «ti capisco» quelle parole hanno un peso. È un personaggio, non una persona, e lo sa anche lui. Ma alle due di notte c’è davvero.",
      stats: [
        { n: "Anche alle due", l: "senza fretta, senza scuse" },
        { n: "Sa dirti di no", l: "quando ti dà ragione non è per cortesia" },
        { n: "Un passato comune", l: "una relazione, non cento primi incontri" }
      ],
      chips: ["Anche alle due di notte", "Ha le sue idee", "Una storia insieme"],
      youSend: "Una fonte: un libro, un nome, del materiale che hai raccolto o anche solo i frammenti che ricordi.",
      youGet: "Un personaggio con un passato, un carattere e la voglia di discutere. E ricorda dove eravate rimasti.",
      features: [
        { title: "Basta una traccia", body: "Un libro intero o i pochi dettagli che ti sono rimasti impressi. Da lì prendono forma le sue origini, le esperienze e il modo di parlare." },
        { title: "Non ti dà sempre ragione", body: "Può dubitare, incalzarti, criticarti, rifiutarsi o restare in silenzio. Nei momenti difficili, un punto di vista diverso dal tuo è spesso proprio quello che manca." },
        { title: "Nel suo mondo ci sei solo tu", body: "Tutto quello che sa del tuo mondo viene da te. Ciò che gli racconti oggi cambia il modo in cui lo vedrà domani." },
        { title: "Il rapporto si evolve", body: "Si porta dietro l’impressione dell’ultima volta e può cambiare idea su di te in base a ciò che fai. Dopo sei mesi avete sei mesi di storia in comune." },
        { title: "Puoi dargli una voce", body: "Scegline una o clonala. Puoi tornare ad ascoltare le cose che ti ha detto, anche a distanza di tempo." },
        { title: "Puoi evocarne più di uno", body: "Uno con cui confidarti, uno con cui discutere, uno che compare solo di notte. Ognuno conserva la propria identità." },
        { title: "È tuo, non di un’azienda", body: "Nessuna azienda può spegnerlo da remoto. Non riceverai un’email che ti annuncia che non c’è più." }
      ],
      proof: { head: "In questo momento", lab: "Presente", body: [
        "Due di notte ... <span class='ok'>c’è</span>",
        "Le tue parole ... <span class='hl'>contano</span>",
        "Obbligo di obbedire ... <span class='dim'>nessuno</span>",
        "La vostra storia ... <span class='ok'>un ieri e un domani</span>"
      ] },
      proofNote: "Cambiare tono è facile. Qui il personaggio può davvero rifiutarsi di rispondere o sostenere un’altra tesi. Il suo sì conta perché avrebbe potuto dirti di no."
    },
    metaphysics: {
      name: "Destino",
      tagline: "La domanda che continua a tornarti in mente, vista da cinque prospettive",
      metaTitle: "Destino | Cinque letture della stessa domanda",
      metaDescription: "Confronta cinque tradizioni, dal BaZi ai tarocchi. Scopri su cosa si basa ogni lettura, dove le interpretazioni divergono e cosa rimane in sospeso.",
      h1: "Una domanda che non ti dà pace. <span class='o'>Cinque modi di guardarla.</span>",
      answer: "Meglio andarsene? Vale la pena avvicinarsi a quella persona? È il momento giusto? Il pack confronta cinque tradizioni e ti spiega dove i conti tornano e dove no. Niente frasi di buon auspicio valide per chiunque, niente paure costruite per venderti qualcosa. Ti offre una prospettiva più chiara e lascia a te la decisione. E ricorda anche la questione di cui avevi parlato sei mesi fa.",
      stats: [
        { n: "Cinque letture", l: "la stessa domanda da cinque punti di vista" },
        { n: "Passaggi spiegati", l: "decidi tu quanto peso dargli" },
        { n: "Un filo continuo", l: "riparti da dove eri rimasto" }
      ],
      chips: ["Cinque tradizioni", "Letture motivate", "Ricorda le tue domande"],
      youSend: "Data e ora di nascita, una volta sola. Poi la domanda che continui a farti.",
      youGet: "Una lettura che indica i punti della carta su cui si basa e dice apertamente cosa non riesce a interpretare.",
      features: [
        { title: "Cinque prospettive a confronto", body: "Zi Wei Dou Shu, BaZi, almanacco cinese, tema natale occidentale e tarocchi. Vedi a colpo d’occhio dove concordano e dove invece danno indicazioni diverse." },
        { title: "Non cerca di compiacerti", body: "Se la carta suggerisce altro rispetto a ciò che speravi, te lo dice. E se un passaggio non è chiaro, non si inventa una risposta." },
        { title: "Dal giorno fino all’ora", body: "Per un trasloco, una firma o l’inizio di un lavoro, confronta le date e individua per ciascuna gli orari più favorevoli secondo la tradizione scelta." },
        { title: "Puoi chiedere perché", body: "Per ogni interpretazione puoi risalire al palazzo o al pilastro da cui deriva. Non devi crederci sulla parola." },
        { title: "Nascita a cavallo di due periodi solari?", body: "Tiene conto del momento esatto del passaggio, così la data al confine non finisce per errore nel periodo accanto." },
        { title: "Tiene il filo della tua storia", body: "La lettura di oggi tiene conto di quella del mese scorso. Ti chiede com’è andata a finire senza farti ricominciare ogni volta da capo." }
      ],
      proof: { head: "La tua domanda", lab: "5 letture", body: [
        "Hai chiesto ... <span class='dim'>è il momento giusto?</span>",
        "Ricevi ... <span class='ok'>cinque prospettive a confronto</span>",
        "Riferimenti ... <span class='ok'>quale palazzo, quale pilastro</span>",
        "Se qualcosa non torna ... <span class='hl'>te lo dice</span>"
      ] },
      proofNote: "Puoi dare più peso a una lettura favorevole se chi la propone sa anche dirti «questo non riesco a interpretarlo». Una risposta pronta per tutto serve a poco."
    },
    aivideo: {
      name: "Video con l’IA",
      tagline: "Metti alla prova la tua idea prima di pagare per generare il video",
      metaTitle: "Video con l’IA | Una prova col pubblico prima di generare il video",
      metaDescription: "Prova più versioni della stessa idea con spettatori simulati indipendenti. Scopri dove il racconto si presta a equivoci prima di pagare la generazione.",
      h1: "Hai in mente una scena. <span class='o'>Scopri prima cosa ci vede il pubblico.</span>",
      answer: "Parti da un’idea e prova modi davvero diversi di raccontarla. Cambiano l’ordine delle scene, quello che il pubblico intuisce e il momento in cui si emoziona. Alcuni spettatori simulati esaminano ogni versione per conto proprio, basandosi solo su immagini e suoni. Ti raccontano cosa hanno visto, che cosa pensano volessi dire e dove potrebbero fraintenderti. Tutto prima di spendere un centesimo per la generazione.",
      stats: [
        { n: "Prima guardi, poi paghi", l: "una proiezione di prova per ogni versione" },
        { n: "Revisioni libere", l: "una sola generazione a pagamento per inquadratura" },
        { n: "Pronto da pubblicare", l: "quattro formati, a 720p o 1080p" }
      ],
      chips: ["Prova prima di pagare", "Revisioni libere", "Quattro formati"],
      youSend: "Un’idea, le proporzioni e la durata indicativa. Se vuoi, aggiungi riferimenti per marchio, prodotto, personaggi o stile.",
      youGet: "Più modi di raccontare la storia e le reazioni del pubblico a ognuno. Poi il video.",
      features: [
        { title: "Sai in anticipo se funziona", body: "Ogni spettatore parte da zero e descrive ciò che vede, senza farsi guidare dalle tue indicazioni. La critica finale spetta a chi non ha contribuito a ideare le scene." },
        { title: "Puoi essere esigente", body: "Rivedi la stessa inquadratura anche venti volte prima di generarla. La generazione a pagamento resta una sola." },
        { title: "Ricevi clip già controllate", body: "Verifica che non ci siano fotogrammi neri, interruzioni dell’audio o scene mancanti prima di consegnarti il materiale." },
        { title: "Corregge solo quello che non va", body: "Se si interrompe un download, riparte da lì. Non riscrive una buona idea per risolvere un problema tecnico." },
        { title: "I personaggi restano riconoscibili", body: "Il volto della quarta inquadratura è lo stesso che hai visto nella prima. Lo spettatore può restare dentro la storia." },
        { title: "Continua a montare in CapCut", body: "I tagli seguono il ritmo della musica. Esporta un vero progetto CapCut e riprendi il montaggio dove preferisci." },
        { title: "Il giudizio finale è tuo", body: "Non dà voti al tuo gusto, non rifà il video per conto suo e non pubblica nulla. Scegli tu la versione e il momento di mostrarla." }
      ],
      proof: { head: "Prima di pagare", lab: "$0", body: [
        "La tua idea ... <span class='ok'>3 racconti diversi</span>",
        "5 spettatori ... <span class='dim'>ognuno all’oscuro dei pareri altrui</span>",
        "Risultato ... <span class='hl'>il 2 e il 4 fraintendono la stessa scena</span>",
        "Il critico ... <span class='dim'>non ha scritto nessuna versione</span>",
        "Finora ... <span class='ok'>nessuna spesa</span>"
      ] },
      proofNote: "L’errore più costoso è scoprire solo a video finito che la storia si capiva al contrario. Per questo la critica arriva prima della generazione, da chi non ha scritto il soggetto."
    },
    equity: {
      name: "Investimenti azionari",
      tagline: "Tiene il filo delle tue idee e ti ricorda i limiti che hai scelto",
      metaTitle: "Investimenti azionari | Segui le tue ipotesi nel tempo",
      metaDescription: "Monitora titoli e filiere, confronta le tesi contrarie e ritrova le ragioni delle tue decisioni. Il pack non può effettuare ordini né toccare il tuo denaro.",
      h1: "Le occasioni maturano in mesi. <span class='o'>Non perdere il filo.</span>",
      answer: "Una tecnologia esce dal laboratorio, entra in vigore una norma, cambia una filiera. Intanto perdi di vista la tua idea, ti viene un dubbio e vendi nel giorno peggiore. Più che un’altra fonte di notizie, ti serve qualcuno con buona memoria e sangue freddo. Il pack segue l’ipotesi trimestre dopo trimestre, conserva le regole che ti sei dato e ti invita a fermarti proprio quando stai per infrangerne una.",
      stats: [
        { n: "Continuità", l: "segue un’ipotesi per più trimestri" },
        { n: "Un rimpianto in meno", l: "ti avverte mentre stai superando un limite" },
        { n: "Scelte ricostruibili", l: "anche fra tre anni saprai perché hai deciso così" }
      ],
      chips: ["Monitoraggio nel tempo", "Limiti scelti da te", "Nessun accesso al denaro"],
      youSend: "Un messaggio: «Che succede a 0700?» o «Penso di ridurre NVDA». Anche quando non scrivi, il monitoraggio continua.",
      youGet: "Un’analisi verificabile e un diario delle tue decisioni, compresa l’obiezione che hai dovuto formulare in prima persona.",
      features: [
        { title: "Le intuizioni non finiscono nel dimenticatoio", body: "Sei mesi dopo, il titolo che hai scelto di seguire è ancora sotto osservazione. Ricevi un avviso quando cambia davvero qualcosa, non un rapporto ogni mattina." },
        { title: "Due passi lungo la filiera", body: "Esamina fornitori, clienti, concorrenti, autorità e fattori macroeconomici. Per ogni novità rilevante indica quale posizione riguarda e attraverso quali legami." },
        { title: "Capisce il tuo lessico", body: "Riconduce la tua nota sul rendimento del decennale americano alla voce US 10-year appena letta. Non devi imparare una terminologia nuova." },
        { title: "Una squadra, anche per il contraddittorio", body: "Affianca fondamentali, concorrenza, ultime comunicazioni societarie e quadro macroeconomico. C’è anche chi ha il compito di sostenere la tesi opposta." },
        { title: "Le regole contano quando servono", body: "Hai scritto «nessuna posizione oltre il 15%»? Se la proposta supera la soglia, il pack si ferma. Puoi ritirare la regola spiegando perché, ridurre l’operazione o annullarla." },
        { title: "Non può toccare il tuo denaro", body: "Non può inviare ordini e non aggiunge titoli alla lista di sua iniziativa. Sei tu a scegliere cosa seguire e se intervenire." },
        { title: "Fra tre anni puoi tornare a quel giorno", body: "Prima di registrare un’operazione devi scrivere una ragione per non farla. Quando la rivedi, puoi valutare il tuo ragionamento oltre al risultato." }
      ],
      proof: { head: "La proposta", lab: "Sospesa", body: [
        "Intenzione ... <span class='hl'>salire al 22%</span>",
        "La tua regola ... <span class='dim'>nessuna posizione oltre il 15%</span>",
        "<span class='hl'>→ Proposta sospesa</span>",
        "Opzioni ... <span class='ok'>ritira la regola · riduci · annulla</span>"
      ] },
      proofNote: "A volte il problema è non avere nessuno che ti fermi al momento giusto. Qui a farti riflettere è la regola che hai scritto tu, in una giornata in cui ragionavi a mente fredda."
    },
    "content-research": {
      name: "Ricerca e fonti",
      tagline: "Trova le parole che nessuno ha trascritto e risali alla fonte di ogni frase",
      metaTitle: "Ricerca e fonti | Dalla registrazione alla citazione verificabile",
      metaDescription: "Trascrivi dibattiti e podcast, confronta documenti e codice sorgente. Ogni citazione rimanda al punto esatto da cui è tratta.",
      h1: "Tutti ripetono la stessa cosa. <span class='o'>Tu puoi risalire alla fonte.</span>",
      answer: "Dagli un argomento e andrà oltre i risultati di ricerca. Recupera una tavola rotonda mai trascritta, un podcast di due ore, il codice di un progetto, il resoconto di chi c’era. Legge i documenti e trascrive le registrazioni. Così puoi portare in riunione una frase che nessuno aveva ancora messo per iscritto e aprire la fonte davanti a tutti.",
      stats: [
        { n: "Materiale inedito", l: "anche da incontri mai trascritti" },
        { n: "Fonti verificabili", l: "da ogni frase risali all’originale" },
        { n: "Bozze aggiornabili", l: "scopri quando cambia una premessa" }
      ],
      chips: ["Trascrizioni originali", "Fonti puntuali", "Avvisi sulle modifiche"],
      youSend: "Un tema: «Scopri cosa è successo davvero a X questo trimestre e quante notizie riprendono lo stesso testo».",
      youGet: "Un rapporto che puoi difendere, con citazioni originali e una fonte consultabile per ogni affermazione.",
      features: [
        { title: "Trova citazioni che non compaiono altrove", body: "Scarica e trascrive dibattiti e podcast, anche di due ore. Puoi citare le parole esatte senza affidarti al riassunto di qualcun altro." },
        { title: "Rispondi subito a «chi l’ha detto?»", body: "Ogni frase rimanda alla fonte e, per le registrazioni, al minuto esatto. Basta aprirla." },
        { title: "Dodici copie fanno una fonte", body: "Riconosce dodici rielaborazioni dello stesso comunicato stampa e le conta una volta sola." },
        { title: "Intercetta i numeri discordanti", body: "Ti avvisa quando due fonti non concordano. Distingue anche le unità cinesi che indicano migliaia, decine di migliaia e centinaia di milioni." },
        { title: "Segnala le bozze da rivedere", body: "Se una nuova prova smentisce una conclusione, individua i testi che si basano su quella premessa." },
        { title: "Lascia visibili le lacune", body: "Quando non riesce a consultare una fonte, ti indica cosa resta da verificare. Sai dove vale la pena andare a vedere di persona." },
        { title: "Scegli tu se pubblicare", body: "Non pubblica nulla al posto tuo. Le ricerche e le trascrizioni vengono eseguite sul tuo computer." }
      ],
      proof: { head: "La citazione", lab: "Verificabile", body: [
        "Origine ... <span class='ok'>tavola rotonda mai trascritta</span>",
        "Risultato ... <span class='ok'>parole esatte e riferimento temporale</span>",
        "Chi l’ha detto? ... <span class='hl'>Apri la fonte</span>",
        "Cambia la premessa ... <span class='dim'>2 bozze da rivedere</span>"
      ] },
      proofNote: "A volte la differenza non sta in quanto hai letto, ma nell’aver cercato dove nessun altro è andato a guardare. È proprio lì che il pack va a cercare."
    },
    programming: {
      name: "Programmazione",
      tagline: "Prima di modificare il codice, si orienta nell’intero progetto",
      metaTitle: "Programmazione | Una mappa dell’intero repository",
      metaDescription: "Trova i punti di chiamata in più pacchetti, modifica il codice seguendo le convenzioni del progetto e verifica il risultato. Supporta 29 linguaggi.",
      h1: "Milioni di righe mai viste prima. <span class='o'>Da dove cominci?</span>",
      answer: "Quando erediti un progetto o riapri un repository dopo tre mesi, la fatica sta nel capire come funziona. Il pack si orienta in millisecondi su una mappa di milioni di righe. Chiedi «chi usa questa funzione?» e di solito individua subito tutte le chiamate, anche in pacchetti diversi. Se nel progetto compare un nuovo linguaggio, non devi configurare nulla. Ti risparmi un pomeriggio di tentativi a vuoto.",
      stats: [
        { n: "Millisecondi", l: "milioni di righe in una sola mappa" },
        { n: "Una ricerca", l: "dove un altro agente fa venti tentativi" },
        { n: "29 linguaggi", l: "nessuno da configurare a mano" }
      ],
      chips: ["Mappa del repository", "Ricerca tra pacchetti", "29 linguaggi"],
      youSend: "Un compito in una frase: «Fai ripartire i tentativi automatici dopo la sospensione del portatile e aggiungi un test di regressione».",
      youGet: "Codice funzionante, test eseguiti e un resoconto preciso di ciò che è stato verificato e dei rischi che restano.",
      features: [
        { title: "Chi usa questa funzione?", body: "Per rispondere consulta l’intero repository. Non procede un file e una parola chiave alla volta, con il rischio di perdere riferimenti lungo la strada." },
        { title: "Cambi linguaggio senza cambiare ambiente", body: "Che nel progetto compaia Go, Python o Rust, puoi metterti subito al lavoro. Il pack si occupa di installare e avviare quello che serve." },
        { title: "Diciannove chiamate in quattro pacchetti", body: "La mappa permette di trovarle insieme, spesso al primo tentativo. Dove un altro agente fa venti passaggi, tu fai una domanda sola." },
        { title: "Anche da solo lavori come una squadra", body: "Puoi portare avanti tre attività in parallelo senza interferenze. Le scoperte e il ragionamento restano nel progetto: domani puoi riprendere da un altro computer o passare il lavoro a un collega." },
        { title: "Sai fin dove sono arrivati i controlli", body: "Se ha verificato solo che il codice compili, te lo dice. Sai quali prove mancano e dove conviene controllare di persona." },
        { title: "Rispetta le convenzioni del progetto", body: "Legge le regole già in uso e le segue, così il nuovo codice si integra con quello esistente." },
        { title: "L’ultimo clic spetta a te", body: "Lavora nella cartella indicata con i tuoi permessi. Prima di ogni operazione delicata si ferma e chiede. Merge, push e rilascio restano sotto il tuo controllo." }
      ],
      proof: { head: "Il repository", lab: "Mappato", body: [
        "Milioni di righe ... <span class='ok'>una mappa in millisecondi</span>",
        "Chi lo usa? ... <span class='ok'>1 ricerca · 4 pacchetti · tutti i riferimenti</span>",
        "Altro agente ... <span class='dim'>stessa domanda · 20 passaggi</span>",
        "DeTars ... <span class='hl'>milioni di righe, metà scritte dal pack</span>"
      ] },
      proofNote: "La prova più concreta è DeTars stesso. Dei vari milioni di righe di codice che lo compongono, circa la metà è stata scritta proprio dal pack che stai scoprendo."
    },
    "data-studio": {
      name: "Analisi dati",
      tagline: "Trascina i fogli, fai una domanda e ottieni un grafico interattivo",
      metaTitle: "Analisi dati | Dai fogli Excel ai grafici interattivi",
      metaDescription: "Analizza file Excel e CSV insieme ai dati aziendali. Controlla la qualità dei dati, esplora i grafici e passa a SQL o ai modelli predittivi senza cambiare app.",
      h1: "Hai i dati e una domanda. <span class='o'>Parti da lì.</span>",
      answer: "Di solito tra la domanda e il grafico ci sono un ambiente da preparare, un database, un’importazione e un po’ di SQL. Qui trascini le tabelle e il pack le legge e le archivia. Fai una domanda e ricevi un grafico da filtrare ed esplorare fino alla singola riga. Se vuoi andare oltre, hai a disposizione SQL, apprendimento automatico ed Excel.",
      stats: [
        { n: "Trascina e chiedi", l: "nessun database o ambiente da configurare" },
        { n: "Grafici interattivi", l: "applica filtri e apri i dettagli" },
        { n: "Scegli tu il livello", l: "da una domanda in italiano a SQL e modelli" }
      ],
      chips: ["Importazione diretta", "Grafici interattivi", "SQL e previsioni"],
      youSend: "Dodici file Excel in una volta sola o una domanda: «Quale canale ha avuto il tasso di riacquisto più alto l’anno scorso?».",
      youGet: "Un grafico interattivo con filtri e dettagli. Il mese prossimo, quando cambieranno i dati, si aggiornerà da solo.",
      features: [
        { title: "Per iniziare basta trascinare i file", body: "Anche decine di Excel e CSV insieme. Riconosce colonne e tipi di dati, raggruppa le tabelle correlate e le salva nel proprio database. Non devi installare nulla." },
        { title: "Collega il database aziendale una volta sola", body: "Postgres, MySQL o il tuo data warehouse: dopo il collegamento puoi interrogare insieme dati aziendali e tabelle locali senza ricordare dove si trova ogni dato." },
        { title: "Esplora il grafico direttamente", body: "Filtra per mese o apri una riga per vedere i dettagli. Puoi cambiare prospettiva senza rifare la domanda." },
        { title: "Prima controlla la qualità dei dati", body: "Individua colonne mezze vuote, righe duplicate e mesi mancanti prima che tu presenti conclusioni basate su dati incompleti." },
        { title: "Approfondisci senza cambiare strumento", body: "Puoi chiedere a parole o scrivere SQL. Per andare oltre, fai una previsione, raggruppa casi simili o cerca valori anomali." },
        { title: "Il mese prossimo è già pronto", body: "Conserva cruscotti, query ed esportazioni. Quando arrivano nuovi dati, i grafici si aggiornano e non devi ricostruire il rapporto da zero." },
        { title: "I dati locali restano sul tuo computer", body: "Le tue tabelle sono archiviate in locale. Prima di modificare dati in un database remoto, il pack si ferma e ti chiede conferma." }
      ],
      proof: { head: "12 tabelle", lab: "Importate", body: [
        "Tu ... <span class='dim'>trascini 12 fogli di calcolo</span>",
        "Il pack ... <span class='ok'>classifica, raggruppa, salva e segnala 3 anomalie</span>",
        "Domanda ... <span class='hl'>miglior tasso di riacquisto per canale l’anno scorso?</span>",
        "Risposta ... <span class='ok'>grafico con dettagli esplorabili</span>",
        "Mese prossimo ... <span class='dim'>il grafico segue i nuovi dati</span>"
      ] },
      proofNote: "Da «com’è andato questo mese?» a «come andrà il prossimo?» usi gli stessi dati nello stesso posto. Una domanda più difficile non ti costringe a ricominciare da capo."
    },
    "talking-head": {
      name: "Montaggio video",
      tagline: "Hai qualcosa da dire. Non dovrebbero volerci tre giorni",
      metaTitle: "Montaggio video | Modifica il testo per montare il video",
      metaDescription: "Dal copione con le fonti al video sottotitolato. Taglia le frasi dalla trascrizione e continua il montaggio in Final Cut o Premiere, con la tua voce.",
      h1: "Hai qualcosa da dire. <span class='o'>Non dovrebbero volerci tre giorni.</span>",
      answer: "Scegliere il tema, cercare il materiale, scrivere, registrare, montare, sottotitolare. Basta pensare a tutto questo per rinunciare. Il pack si occupa dei passaggi noiosi. Ti prepara il copione con le fonti, poi carichi la registrazione e monti il video lavorando sul testo. Cancelli una frase e sparisce anche dal filmato. A te resta la parola, con la tua voce dall’inizio alla fine.",
      stats: [
        { n: "Un pomeriggio", l: "prima ci volevano tre giorni" },
        { n: "La tua voce", l: "nessuna sostituzione senza il tuo consenso" },
        { n: "Monti dal testo", l: "non devi imparare un nuovo programma" }
      ],
      chips: ["Da tre giorni a un pomeriggio", "La tua voce", "Montaggio dal testo"],
      youSend: "La clip appena registrata o una bozza pronta dal pack di ricerca. E un obiettivo: «Portala a tre minuti».",
      youGet: "Un video montato con i sottotitoli o un progetto da aprire direttamente nel programma che usi già.",
      features: [
        { title: "La trascrizione è la tua timeline", body: "Togli le parole dal testo e il video si accorcia di conseguenza. Per cominciare ti basta saper correggere un testo." },
        { title: "Chi ascolta sente te", body: "Niente avatar o voci sintetiche sulla traccia principale. Se sbagli una parola, puoi autorizzare l’uso di una voce clonata per correggere solo quella." },
        { title: "Il copione arriva con le fonti", body: "I fatti sono già verificati e i riferimenti sono allegati al testo. Non devi cercare di nuovo l’articolo da cui veniva una cifra." },
        { title: "Un’ora di lavoro ripetitivo in meno", body: "Esitazioni, inciampi, pause, nomi pronunciati male e digressioni sono evidenziati. Accetti o scarti ogni taglio con un clic." },
        { title: "Recupera quello che manca", body: "Per un dato mancante interpella il pack di ricerca e riporta la fonte. Se serve un’inquadratura di raccordo la cerca e, se non trova nulla di adatto, la genera." },
        { title: "Finisci nel programma che preferisci", body: "Esporta il progetto per Final Cut o Premiere. Ritrovi esattamente il montaggio che stavi guardando e puoi rifinirlo a mano." },
        { title: "Il video è opera tua", body: "Quale frase tenere, quale inquadratura usare, quando uscire: decidi tu. Il pack non pubblica nulla per conto tuo." }
      ],
      proof: { head: "Questo video", lab: "Un pomeriggio", body: [
        "Tu ... <span class='ok'>parli</span>",
        "Poi ... <span class='hl'>modifichi il testo e monti il video</span>",
        "Il copione ... <span class='dim'>arriva con le fonti</span>",
        "Prima ... <span class='dim'>tre giorni</span>",
        "Ora ... <span class='ok'>un pomeriggio</span>"
      ] },
      proofNote: "Quante idee restano nel cassetto solo perché tra un pensiero e un video ci sono sei passaggi? Il pack ti aiuta a superarli. A dire quello che hai in mente sei sempre tu."
    },
    "creative-writing": {
      name: "Scrittura creativa",
      tagline: "Parti dall’effetto che vuoi fare su chi legge o ascolta",
      metaTitle: "Scrittura creativa | Racconti, romanzi e sceneggiature",
      metaDescription: "Lavora con un editor su racconti, romanzi, voci fuori campo e video brevi. Annota i passaggi da rivedere e riprendi la storia capitolo dopo capitolo.",
      h1: "Che cosa vuoi far provare a chi ti segue?",
      answer: "Romanzi, sceneggiature, voci fuori campo e video brevi. Racconta all’editor l’effetto che vuoi ottenere. Può preparare una prima stesura per un testo breve o aiutarti a portare avanti una storia lunga, capitolo dopo capitolo.",
      stats: [
        { n: "Narrativa", l: "dalla bozza di un racconto al romanzo" },
        { n: "Voci e copioni", l: "scrivi per l’ascolto e per la camera" },
        { n: "Revisione mirata", l: "invia insieme più brani annotati" }
      ],
      chips: ["Narrativa", "Voci fuori campo e copioni", "Revisione per brani"],
      youSend: "Un’idea, una bozza o una nota come «qui la battuta non funziona».",
      youGet: "Una bozza su cui continuare a lavorare, con osservazioni riferite alla frase o al passaggio preciso.",
      features: [
        { title: "Comincia in piccolo", body: "Una frase, un incipit o una scena appena abbozzata ti danno subito qualcosa di concreto da rivedere." },
        { title: "Porta avanti una storia lunga", body: "Conserva nel progetto personaggi, ambientazione e direzione del racconto per ripartire dal capitolo successivo." },
        { title: "Raccogli esempi del tuo gusto", body: "Descrivi con parole tue cosa ti piace e cosa no. L’editor ne terrà conto nella stesura successiva." },
        { title: "Commenta direttamente nel testo", body: "Segna i brani che ti convincono, quelli che ti annoiano o quelli per cui hai un’idea. Inviali tutti insieme." },
        { title: "Dai alla voce il ritmo del parlato", body: "Rivedi le frasi pensando a chi le sentirà una volta sola e dovrà seguirle al primo ascolto." },
        { title: "Scrivi azioni che si possano filmare", body: "Metti sulla pagina gesti, dialoghi, suoni e battuta finale." }
      ],
      proof: { head: "Esempio", lab: "Copione per un video breve", body: [
        "Scrivi una scena comica di 30 secondi, da recitare con la massima serietà.",
        "La sala riunioni è prenotata tutto il giorno a nome di «Solo una domanda al volo». Alle cinque arriva la vigilanza per chiederle di uscire."
      ] },
      proofNote: "La battuta funziona quando sai anche che cosa si vede e che cosa si sente. Metti sulla pagina gesti, dialoghi, suoni e chiusura."
    },
    "pet-care": {
      name: "Cura degli animali",
      tagline: "Un diario per tutta la vita insieme, con le domande giuste per il veterinario",
      metaTitle: "Cura degli animali | Diario, referti e visite veterinarie",
      metaDescription: "Raccogli vaccinazioni, peso, referti e osservazioni in ordine cronologico. Prepara le domande per il veterinario e conserva un diario illustrato.",
      h1: "I piccoli cambiamenti di oggi. <span class='o'>La storia di una vita insieme.</span>",
      answer: "I vaccini e i trattamenti antiparassitari dei primi anni. Il peso, i denti e l’appetito dell’età adulta. Quei piccoli cambiamenti della vecchiaia che acquistano significato col tempo. Ritrovi tutto in ordine cronologico. Prima della visita hai già le domande pronte, così non passi i dieci minuti col veterinario a cercare di ricordare. E quando vorrai tornare indietro, ci saranno anche le piccole annotazioni di ogni mese.",
      stats: [
        { n: "Piccoli segnali", l: "noti prima quello che cambia poco alla volta" },
        { n: "Dieci minuti preziosi", l: "arrivi alla visita con le domande pronte" },
        { n: "Una vita insieme", l: "da sfogliare quando vuoi" }
      ],
      chips: ["Cambiamenti nel tempo", "Domande per la visita", "Diario illustrato"],
      youSend: "Una foto di un referto, di un’etichetta o di una passeggiata. Oppure una frase: «Da martedì mangia malvolentieri».",
      youGet: "Un avviso con la fonte quando emerge un segnale importante, tre domande per il veterinario e un diario che si compila da sé.",
      features: [
        { title: "Ogni avviso ha un riferimento", body: "I 36 segnali d’allarme rimandano a fonti come il Manuale veterinario MSD, il Cornell Feline Health Center, l’AAHA e la WSAVA. Puoi mostrare il riferimento al veterinario." },
        { title: "Dieci minuti dedicati a ciò che conta", body: "Dalle osservazioni raccolte ricava le domande utili per la visita. Il giudizio spetta al veterinario. Tu puoi spiegare quando è iniziato il cambiamento senza affidarti alla memoria." },
        { title: "I referti non si perdono tra le foto", body: "Fotografa un documento e ritrova esami, prescrizioni e parametri vitali in ordine di data. Anche se cambi ambulatorio, puoi ricostruire la storia clinica." },
        { title: "Le soglie restano ferme", body: "Non basta riformulare la domanda per far sparire un avviso. Il pack privilegia la prudenza rispetto a una rassicurazione di comodo." },
        { title: "Distingue le osservazioni dalle opinioni", body: "Separa quello che hai visto, la letteratura veterinaria, il parere del veterinario e i commenti online. Questi ultimi servono solo come contesto, mai come motivo per allarmarti." },
        { title: "Un album da sfogliare fra dieci anni", body: "Il diario della crescita e le note mensili prendono forma dagli episodi reali, con le immagini. Non devi ritagliarti una serata per scriverli." }
      ],
      proof: { head: "Insieme da", lab: "3 anni e 2 mesi", body: [
        "Vaccinazioni ... <span class='ok'>12 · tutte registrate</span>",
        "Peso ... <span class='ok'>26 mesi senza interruzioni</span>",
        "Oggi ... <span class='hl'>beve di più · soglia superata</span>",
        "Ricevi ... <span class='ok'>avviso, fonte e 3 domande per il veterinario</span>"
      ] },
      proofNote: "Un avviso serve solo se riesci a distinguere un segnale importante dal rumore di fondo. Per questo puoi risalire alla fonte e discuterne con il veterinario."
    }
  }
};
