import type { HomeCopy } from "@/lib/home-copy";

export const homeIt: HomeCopy = {
  metaTitle: "DeTars | Una squadra di IA per il tuo lavoro. E per la vita oltre il lavoro.",
  metaDescription: "Con DeTars hai una squadra di IA sul tuo computer. Un direttore segue ogni incarico fino alla consegna e un capo di gabinetto tiene allineati i tuoi progetti.",
  heroEyebrow: "La tua squadra personale di IA",
  heroH1: "Una squadra di IA per il tuo lavoro.<br><span class='grad'>E per la vita oltre il lavoro.</span>",
  heroSub: "Uno strumento velocizza quello che stai facendo. Una squadra tiene le fila di tutta la settimana.<br>DeTars porta sul tuo computer una squadra di IA tutta tua. Un direttore segue ogni incarico fino alla consegna. Il tuo capo di gabinetto recupera le decisioni già prese, mette in discussione i nuovi piani e ti avvisa se due progetti vanno in direzioni opposte. Come goderti il pomeriggio che hai recuperato, lo decidi tu.",
  heroPrimary: "Parti da un obiettivo →",
  heroSecondary: "Guarda la squadra al lavoro",
  futureKicker: "Il futuro che stiamo costruendo",
  futureH2: "Più lavoro sul tuo dispositivo.<br>Più possibilità per te.",
  futureP: "Abbiamo addestrato un nostro modello per la privacy che gira sul tuo dispositivo. Se attivi la privacy automatica, nomi, numeri di telefono, estremi dei documenti e altri dati sensibili vengono sostituiti da segnaposto prima che la richiesta raggiunga un modello nel cloud. Al ritorno, i dati originali vengono reinseriti sul tuo computer. Anche un modello locale svolge parte del lavoro e, con i progressi dell’IA, può fare sempre di più. Man mano che la potenza di calcolo diventa più accessibile, vogliamo affidare sempre più attività al tuo dispositivo. Così l’IA locale e quella nel cloud possono fare ciascuna ciò che sa fare meglio, senza perdere di vista la tua privacy.",
  futureViz: { device: "Il tuo dispositivo", privacy: "Modello per la privacy · oscura i dati in locale", local: "Modello locale · svolge sempre più attività", cloud: "Modelli nel cloud · scegli tu quali", wire: "Escono solo segnaposto ⟦PERSON_1⟧" },
  proof: [
    { n: "Giorni", l: "un incarico può durare giorni e i progetti vanno avanti" },
    { n: "Tutti", l: "i principali modelli · cambi quando vuoi" },
    { n: "Il tuo dispositivo", l: "La casa della tua squadra di IA" }
  ],
  verify: "· Puoi verificare ogni affermazione sul tuo computer. Non sono slogan da presentazione.",
  hookKicker: "Perché proprio ora",
  hookH2: "L’IA di oggi è una stagista brillante ma <span class='o'>inaffidabile</span>.",
  hookP: "A volte ti stupisce. Poi si dimentica le cose, dice di aver finito quando non è vero o si blocca a metà. A chi lavora così non affideresti nulla di importante. <b>DeTars ne fa una squadra a cui puoi affidare il lavoro che conta.</b>",
  liveKicker: "DeTars nella vita di tutti i giorni",
  liveH2: "Scrivi una riga. <span class='o'>Ti torna il lavoro finito.</span>",
  steps: [
    { st: "Scrivi da dove vuoi", sd: "Un messaggio o una foto su Telegram, Slack o Feishu. Su WeChat, solo testo." },
    { st: "La squadra lavora in sottofondo", sd: "Anche per giorni. I progetti a lungo termine avanzano e ricevi aggiornamenti." },
    { st: "I risultati arrivano da te", sd: "<b>È la squadra a stare dietro a te, non il contrario.</b>" }
  ],
  scenarios: [
    {
      av: "🧭", pack: "Capo di gabinetto", via: "Slack",
      meta: "capo di gabinetto · segue ogni incarico",
      input: "Tieni d’occhio questi progetti. Fammi un riepilogo di quello che richiede il mio intervento.",
      work: "segue 4 incarichi · coordina le attività collegate · controlla le consegne",
      result: "<b>Il punto di oggi</b><br>✓ Ricerca consegnata, fonti verificate<br>⟳ Secondo montaggio del corto pronto stasera<br>⚑ Analisi degli investimenti: una decisione spetta a te",
      story: "Più progetti segui, più fatica fai a tenerli d’occhio. <b>Il capo di gabinetto coordina tutta la squadra</b>: passa le richieste a chi di dovere, stabilisce cosa va fatto prima, verifica le consegne e ti porta solo i risultati e le decisioni che spettano davvero a te. Le altre IA aspettano una domanda. Questa tiene sempre il quadro d’insieme."
    },
    {
      av: "💬", pack: "Chat", via: "WhatsApp",
      meta: "chat · ricorda appunti e decisioni",
      input: "Perché l’altra volta avevamo scartato quel fornitore?",
      work: "cerca al volo fra appunti e conversazioni",
      result: "A marzo ha consegnato con due settimane di ritardo e hai scritto «non rinnovare». Ecco la nota.<br>Vuoi valutare le alternative con 20 esperti di acquisti, diritto e finanza?",
      story: "<b>È già su WhatsApp, Telegram o Slack</b>. Non serve aprire un’altra app. Risponde subito e ricorda i tuoi appunti, i progetti e le scelte che hai fatto. Vuoi altri pareri? Può chiamare in chat gli esperti del marketplace degli agenti, scegliendo tra <b>centinaia di profili</b>. Per i lavori più impegnativi coinvolge la squadra."
    },
    {
      av: "🔍", pack: "Ricerca", via: "WhatsApp",
      meta: "pack: research · una fonte per ogni affermazione",
      input: "Un amico dice che Anthropic sta per quotarsi in Borsa. L’IA è una bolla?",
      work: "legge il prospetto S-1 · confronta presentazioni e previsioni",
      result: "✓ Il punto chiave del rapporto:<br><b>la domanda è reale, ma la redditività è ancora da dimostrare</b>",
      story: "Da una voce raccolta per caso risale al prospetto di quotazione, alle presentazioni per gli investitori e ai dati grezzi. Mette in luce le prove e i punti controversi e ti consegna un rapporto che puoi verificare fonte per fonte. <b>Quello che segue è nato proprio così.</b>",
      link: { href: "/it/research/anthropic-ipo-ai-bubble-2026-11-11", label: "Leggi l’analisi sulla quotazione di Anthropic e la bolla dell’IA →" }
    },
    {
      av: "☾", pack: "Evocazione", via: "DeTars",
      meta: "pack: summon · nel momento storico che scegli tu",
      input: "Don Chisciotte, il mio capo dice che lotto contro i mulini a vento.",
      work: "Don Chisciotte della Mancia · La Mancia, 1605",
      result: "«Mulini? Così li chiama chi non ha mai visto un gigante. Ma non fidatevi troppo di me, amico mio: uno di quei cosi mi ha conciato per le feste. Caricate pure, se il cuore ve lo comanda, ma portatevi un Sancho: lui sa distinguerli.»",
      story: "Incontra un personaggio di un romanzo o una figura storica. <b>Lo ritrovi nell’epoca che scegli</b>, con i suoi ricordi, la sua voce e il suo carattere. Oggi parti all’assalto dei giganti con Don Chisciotte. Domani discuti di scienza con Galileo.",
      link: { href: "/it/packs/summon", label: "Scopri Evocazione →" }
    },
    {
      av: "✷", pack: "Destino", via: "DeTars",
      meta: "pack: destiny · l’osservatorio",
      input: "Non so se cambiare lavoro. Mi leggi tre carte?",
      work: "mescola le carte · passato / presente / futuro",
      result: "Otto di Spade → Cavaliere di Bastoni → La Stella<br>Le sbarre che ti trattengono sono soprattutto nella tua mente. Metti per iscritto cosa hai davvero da perdere e da guadagnare. Poi fai il primo passo.",
      story: "Racconta cosa stai vivendo. Tarocchi, tema natale e simboli ti aiutano a dare un nome ai dubbi e a riportare le intuizioni nella vita di ogni giorno. <b>Tocca una carta nell’osservatorio per fare altre domande sulla stessa stesa.</b>",
      link: { href: "/it/packs/destiny", label: "Entra nell’osservatorio →" },
      tarot: [{ pos: "Passato", name: "Otto di Spade" }, { pos: "Presente", name: "Cavaliere di Bastoni" }, { pos: "Futuro", name: "La Stella" }]
    },
    {
      av: "▶", pack: "Video con IA", via: "WhatsApp",
      meta: "pack: ai-video · confermi la spesa prima di generare",
      input: "Crea un video di 15 secondi con il mio gatto in missione nello spazio.",
      work: "propone due stili visivi · pianifica le inquadrature",
      result: "✓ Due stili a scelta: <b>fantascienza rétro</b> o <b>fiaba disegnata a mano</b><br>Scegline uno. Creo le scene una alla volta e ti consegno il video in MP4.",
      story: "Hai già in mente un’immagine? Il regista ti propone prima stili visivi ben diversi. <b>Inizi a spendere solo dopo aver scelto.</b> «Mantieni questa atmosfera», «stesso personaggio, altro movimento»: per cambiare basta una riga.",
      link: { href: "/it/packs/ai-video", label: "Scopri Video con IA →" }
    },
    {
      av: "◈", pack: "Assistente azionario", via: "Slack",
      meta: "pack: equity · nessun accesso al broker, nessun ordine",
      input: "Ho sentito parlare di un titolo e ho chiesto un parere, così, per curiosità.",
      work: "analizza le tue ipotesi · segue i dati",
      result: "🔔 Un aggiornamento spontaneo: gli ultimi risultati cambiano il secondo punto della tua analisi. Ne parliamo?",
      story: "Ragioni a favore, obiezioni e aspetti da monitorare, tutti nello stesso posto. <b>Quando arriva una notizia, la prima domanda è: quale delle tue ipotesi cambia?</b> Ti aiuta a ragionare con lucidità senza mai toccare il tuo conto.",
      link: { href: "/it/packs/equity", label: "Scopri l’assistente azionario →" }
    },
    {
      av: "▦", pack: "Laboratorio dati", via: "Slack",
      meta: "pack: data-studio",
      input: "(Allega il foglio delle vendite) Dove è calato di più il margine quest’anno?",
      work: "verifica campi e definizioni · suddivide per zona e prodotto",
      result: "✓ Zona Est · linea hardware −18%<br>Pannello pronto: fai clic su una zona per chiedere il motivo.",
      story: "Trascina un foglio di calcolo, fai una domanda e ricevi un pannello interattivo. <b>Dal quadro generale al dettaglio, dai numeri alle cause</b>: l’analisi procede come una conversazione.",
      link: { href: "/it/packs/data-studio", label: "Scopri il laboratorio dati →" }
    },
    {
      av: "⌘", pack: "Programmazione", via: "Slack",
      meta: "pack: coding",
      input: "Mi spieghi come funziona l’accesso in questo progetto? Cosa conviene sistemare per prima cosa?",
      work: "individua i file principali · segue le chiamate",
      result: "✓ La procedura di accesso coinvolge 3 file.<br>Ecco la modifica più utile e le sue conseguenze.",
      story: "Una montagna di codice che non hai mai visto? <b>Prima di toccarlo, lo studia.</b> Individua i file principali, segue definizioni e chiamate, ti spiega le alternative e le conseguenze. Poi fa le modifiche e le verifica con te.",
      link: { href: "/it/packs/coding", label: "Scopri Programmazione →" }
    },
    {
      av: "🎙️", pack: "Montaggio video", via: "WhatsApp",
      meta: "pack: talking-head · la voce resta la tua",
      input: "Ho registrato al volo un video in cui spiego come sono cambiati i costi.",
      work: "taglia le ripetizioni · corregge i sottotitoli · prepara le schede",
      result: "✓ Anteprima completa pronta: la tua voce originale e i dati principali in sovrimpressione.",
      story: "Hai qualcosa da dire. Non dovresti passare tre giorni al montaggio. <b>DeTars riordina il racconto, corregge i sottotitoli e aggiunge i grafici.</b> A te basta dire «questa pausa è troppo lunga» o «questa frase è importante».",
      link: { href: "/it/packs/talking-head", label: "Scopri Montaggio video →" }
    }
  ],
  phoneFoot: "Il tuo messaggio → lavoro in sottofondo → risultato",
  corridorKicker: "Perché puoi fidarti",
  scenes: [
    {
      idx: "01", h3: "Ragiona con la sua testa",
      story: "Dai alla squadra un obiettivo: «Analizzate i risultati di tre concorrenti in questo trimestre e preparate un rapporto con le fonti». DeTars divide il lavoro, sceglie gli specialisti, segue i progressi e ti consegna una bozza completa. <b>Decide come procedere strada facendo, senza seguire un copione prestabilito.</b>",
      head: "orchestrator.log", lab: "in diretta",
      body: ["<span class='hl'>piano</span> obiettivo → 3 incarichi", "<span class='ok'>↳</span> agente A · bilanci", "<span class='ok'>↳</span> agente B · notizie", "<span class='ok'>↳</span> agente C · riscontri", "<span class='dim'>pausa · attesa A/B → sintesi</span>"],
      foot: "<b>In pratica:</b> forma la squadra, assegna i compiti, si ferma e riparte. Non è una simulazione."
    },
    {
      idx: "02", h3: "Riparte da dove si era fermato",
      story: "In ore di lavoro può saltare la rete, scattare un limite alle richieste o andare in sospensione il portatile. Per molti strumenti basta un intoppo per perdere tutto. DeTars lo mette in conto: aspetta, riprova e prosegue, anche dopo un riavvio. <b>Lascialo lavorare di notte e controlla i risultati al mattino.</b>",
      head: "runtime.recovery", lab: "03:14",
      body: ["<span class='dim'>429</span> troppe richieste → attesa", "<span class='ok'>✓ ripresa dal passaggio 7</span>", "<span class='dim'>sospensione</span> stato salvato", "<span class='ok'>✓ ripresa dall’ultimo salvataggio</span>"],
      foot: "<b>In pratica:</b> un errore è un ostacolo da superare, non la fine del lavoro."
    },
    {
      idx: "03", h3: "Non basta dire «fatto»",
      story: "Il difetto peggiore dell’IA? Giurare di aver finito quando manca ancora il lavoro. O citare una fonte che non esiste. Con DeTars «fatto» richiede <b>una ricevuta verificabile</b>: la consegna c’è? Le prove la confermano? Ogni citazione ha un sigillo digitale. Basta cambiare un carattere per invalidarla.",
      head: "completion.receipt", lab: "verificato",
      body: ["consegna ........ <span class='ok'>✓ presente</span>", "catena di prove . <span class='ok'>✓ completa</span>", "<span class='dim'>sha256: 9f4c…a1e</span>", "revisione ....... <span class='ok'>✓ firmata</span>", "<span class='hl'>citazione alterata → <span class='dim'>respinta</span></span>"],
      foot: "<b>In pratica:</b> il lavoro è finito quando puoi verificarlo, non quando sembra finito."
    },
    {
      idx: "04", h3: "La tua IA, con la privacy al centro",
      story: "Salvare i dati in locale non significa che ogni attività si svolga offline. Quando usi un modello nel cloud, i dati pertinenti all’incarico vengono inviati al fornitore. <b>Il nostro obiettivo è far lavorare sempre di più il tuo dispositivo, in collaborazione con il cloud.</b>",
      head: "locale + cloud", lab: "Sul dispositivo",
      body: ["<span class='dim'>DeTars</span>", "Cloud → invio dei dati pertinenti", "Obiettivo → più capacità in locale"],
      foot: "<b>La direzione:</b> più lavoro in locale, non la promessa che tutto funzioni offline."
    },
    {
      idx: "05", h3: "Impara dai propri errori",
      story: "Trasforma ogni errore che individua in un test di regressione permanente e riorganizza la propria memoria. Se un incarico richiede una capacità che gli manca, genera, installa e gestisce da sé strumenti e competenze. <b>Ogni versione è più robusta della precedente.</b>",
      head: "evolution.log", lab: "automatico",
      body: ["<span class='hl'>regressione</span> +1 caso registrato", "<span class='ok'>↳</span> memoria reindicizzata", "<span class='hl'>competenza</span> richiesta: pdf-extract", "<span class='ok'>↳ creata · installata · ✓</span>", "<span class='dim'>più robusto a ogni versione</span>"],
      foot: "<b>In pratica:</b> diventa più affidabile nel tempo e sviluppa da sé nuove capacità."
    },
    {
      idx: "06", h3: "Non brucia il tuo budget",
      story: "Lasciare un’IA al lavoro per ore può costare caro. DeTars instrada le richieste per riutilizzare al meglio la cache del modello, così non paghi due volte lo stesso contesto. <b>Molti meno token per incarico e costi ancora più bassi quando scendono le tariffe dei modelli.</b> Puoi lasciarlo lavorare tutta la notte senza tenere d’occhio il conto.",
      head: "routing.cache", lab: "in diretta",
      body: ["<span class='dim'>contesto</span> 184.000 token", "<span class='ok'>↳ istruzioni trovate in cache</span>", "addebito → solo i nuovi token", "<span class='dim'>contesto ripetuto: nessun nuovo addebito</span>"],
      foot: "<b>In pratica:</b> il riuso della cache riduce i token fatturati e tiene sotto controllo la spesa."
    }
  ],
  bombCap: "righe di codice · metà le ha scritte DeTars",
  bombH2: "Per creare DeTars <span class='o'>abbiamo usato DeTars.</span>",
  bombP: "Oltre 3,4 milioni di righe di codice. <b>Metà le ha scritte proprio DeTars.</b> Difficilmente gli chiederai qualcosa di più complesso che creare se stesso. <b>È un’app e una base su cui costruire.</b> Le conoscenze, i metodi e i risultati che accumuli qui restano tuoi, qualunque modello si imponga l’anno prossimo.",
  closeH2: "DeTars resta al tuo fianco, indipendente dai modelli.<br><span class='grad'>Un’IA dalla tua parte.</span>",
  closeP: "Per portare a termine il lavoro e vivere meglio.<br>La tua squadra personale di IA lavora in sottofondo, riceve istruzioni dalle chat che usi già e ti aggiorna senza che tu debba chiedere.",
  closePrimary: "Installa DeTars sul tuo computer →",
  closeSecondary: "Guarda i casi reali",
  guides: {
    kicker: "Prima di cambiare",
    h2: "Se basta una domanda, tieni l’IA che usi già.<br><span class='grad'>Passa a una squadra quando ti ritrovi a fare da tramite fra più IA.</span>",
    cards: [
      { href: "/it/ai-team/", title: "Perché una squadra di IA", body: "Una singola IA ti aiuta a risolvere il problema di oggi. Una squadra ricorda la promessa che hai fatto cento incarichi fa." },
      { href: "/it/switch/", title: "Mi conviene cambiare?", body: "19 risposte sincere su quando bastano ChatGPT, Claude, OpenClaw, Hermes o il tuo programma per le presentazioni e quando conviene DeTars." },
      { href: "/it/auto-privacy/", title: "Privacy automatica", body: "Nascondi i nomi senza perdere il filo. Fai confrontare due contratti all’IA senza dover tenere un elenco di nomi in codice." },
      { href: "/it/stories/", title: "Storie", body: "Per il primo montaggio chiedi di togliere tutte le voci dagli spalti. Per il secondo vuoi sentire solo quelle." }
    ]
  }
};
