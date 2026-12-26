import { assets, availability, dl } from "@/lib/download";
import type { PageContent, PageKey } from "@/lib/pages";

export const pagesIt: Record<PageKey, PageContent> = {
  "how-it-works": {
    title: "Come funziona DeTars | Da un messaggio al lavoro finito",
    description:
      "Invia a DeTars una frase o una foto dalla tua app di messaggistica. Lavora per ore in background e ti avvisa quando il risultato è pronto.",
    kicker: "DeTars nella vita di tutti i giorni",
    h1: "Basta una frase. <span class='o'>Al resto pensa DeTars.</span>",
    answer:
      "Scrivi a DeTars dalla chat che usi già. Lavora in background per ore, anche tutta la notte, e ti ricontatta a lavoro finito. È DeTars ad adattarsi ai tuoi ritmi, non il contrario.",
    sections: [
      {
        h2: "Tre passaggi, sempre gli stessi",
        intro: "Qualunque sia il compito, il modo di lavorare con DeTars non cambia.",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Scrivi da dove vuoi.</b> Invia una frase o una foto su Telegram, Slack, Feishu o WeChat. Non devi imparare a usare un’altra app.",
              "<b>DeTars lavora in background.</b> Prepara un piano, coinvolge gli specialisti e va avanti per ore senza bisogno di supervisione continua.",
              "<b>Ti avvisa al momento giusto.</b> Ti scrive quando ha finito o quando serve davvero una tua decisione."
            ]
          }
        ]
      },
      {
        h2: "Cosa cambia da una chat all’altra",
        intro: "DeTars svolge lo stesso lavoro su tutti i canali. Cambia ciò che puoi fare <i>direttamente nella chat</i>.",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Telegram, Slack e Feishu: più opzioni.</b> Dove il canale lo consente, puoi approvare azioni e scegliere tra alternative con i pulsanti e le schede dell’app, oltre a inviare e ricevere messaggi vocali.",
              "<b>WeChat: solo testo.</b> Stesso lavoro, stessi risultati, in formato testuale. Anziché toccare una scheda, scrivi la risposta. Anche i messaggi vocali e i contenuti interattivi ti arrivano come testo.",
              "<b>Basta il testo.</b> Ogni richiesta di DeTars ha una versione testuale, così il lavoro non si blocca nemmeno sui canali privi di funzioni interattive."
            ]
          }
        ]
      },
      {
        h2: "Quattro esempi di come viene già usato",
        blocks: [
          {
            type: "cards",
            items: [
              { tag: "Evocazione", title: "🕯️ Una domanda a un personaggio storico", body: "Scegli una figura del passato. Ti risponde con il suo modo di parlare e resta nel personaggio per tutta la conversazione." },
              { tag: "Assistente azionario", title: "💡 Un titolo di cui hai sentito parlare", body: "Basta nominarlo una volta: DeTars lo tiene d’occhio e ti avvisa se qualcosa cambia. Non si collega a broker e non ha strumenti per inviare ordini." },
              { tag: "Montaggio video", title: "🎙️ Un video in cui parli in camera", body: "Registra dove vuoi. Ricevi un video montato e sottotitolato, con la tua voce originale, non una voce sintetica." },
              { tag: "Ricerca", title: "🔍 Una notizia colta al volo", body: "Scrivi una frase e ricevi un rapporto con le fonti. DeTars continua a seguire l’argomento per te." }
            ]
          }
        ]
      },
      {
        h2: "Perché non è l’ennesimo chatbot",
        blocks: [
          {
            type: "p",
            html:
              "Un chatbot aspetta che tu scriva, poi dimentica. DeTars tiene a mente l’obiettivo, decide <b>come</b> raggiungerlo, riprende il lavoro dopo un imprevisto e lo dichiara concluso solo quando può dimostrarlo. La chat è solo la parte visibile."
          }
        ]
      }
    ],
    cta: { label: "Scopri perché puoi fidarti →", route: "/reliable" }
  },

  reliable: {
    title: "Perché DeTars è affidabile | Sei caratteristiche che fanno la differenza",
    description:
      "DeTars trasforma un’IA brillante ma incostante in una squadra a cui affidare compiti concreti. Ragiona, supera gli imprevisti, dimostra i risultati, si corregge e resta tua, senza vincoli di fornitore.",
    kicker: "Perché puoi fidarti",
    h1: "L’affidabilità <span class='o'>parte dall’architettura.</span>",
    answer:
      "I modelli di oggi sono come stagisti brillanti ma incostanti. DeTars li rende affidabili con sei meccanismi integrati nel sistema. Puoi verificarli, senza doverti fidare di una promessa.",
    sections: [
      {
        h2: "Sei meccanismi per lavorare in autonomia",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Ragiona in autonomia.</b> Indica l’obiettivo. DeTars suddivide il lavoro, forma una squadra di specialisti, segue i progressi, attende i risultati e riparte. Decide come procedere caso per caso, senza seguire un copione prestabilito.",
              "<b>Riparte dopo gli imprevisti.</b> Troppe richieste, tempi scaduti, computer in sospensione o arresti anomali: in base al problema, aspetta, riprova, salva i progressi o riprende da dove era rimasto. Lascialo lavorare di notte e leggi i risultati al mattino.",
              "<b>Non può fingere di aver finito.</b> Per dichiarare concluso un lavoro servono una consegna verificabile, prove e una revisione tra pari. Un hash del contenuto protegge ogni citazione: basta cambiare un carattere per invalidarla.",
              "<b>Ha un sistema immunitario.</b> Cerca i propri errori e per ciascuno crea un test di regressione permanente. Ha già scoperto due volte difetti nei suoi stessi strumenti di verifica.",
              "<b>Il controllo resta a te.</b> DeTars vive sul tuo computer. I ricordi che approvi vengono salvati come file sul tuo disco. Nessuno può renderlo inutilizzabile come è successo ai clienti di Rewind e Humane.",
              "<b>Non dipende da un solo fornitore.</b> Per ogni compito sceglie il modello più adatto tra i principali modelli statunitensi e cinesi e quelli locali sul tuo portatile. Puoi cambiare quando vuoi. Il motore è nostro, non una semplice interfaccia per le API altrui."
            ]
          }
        ]
      },
      {
        h2: "E <span class='o'>migliora da sé</span>",
        intro: "L’affidabilità si costruisce nel tempo. Tre processi rendono ogni versione più solida della precedente.",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Impara dagli errori.</b> Ogni errore che scopre diventa un test di regressione permanente. A ogni versione ci sono meno modi di mandarlo in crisi. È un’affidabilità che si accumula, non si compra.",
              "<b>Ottimizza la memoria.</b> Riordina di continuo le informazioni ed elimina il superfluo per ritrovare ciò che serve anche quando la memoria cresce. Per ricordare qualcosa <i>su di te</i> serve sempre il tuo consenso.",
              "<b>Amplia le proprie capacità.</b> Se per un compito gli manca una funzione, DeTars può creare, installare e gestire strumenti e competenze senza aspettare una nuova versione."
            ]
          }
        ]
      },
      {
        h2: "La tecnologia dietro le quinte",
        intro: "Non devi conoscere ogni dettaglio per usare DeTars. Puoi però verificarli tutti, anche se il codice alla base di questi meccanismi è proprietario e non lo pubblichiamo.",
        blocks: [
          {
            type: "list",
            items: [
              "Controlli in scrittura rigorosi come quelli di un database impediscono agli agenti di sovrascrivere il lavoro dei colleghi.",
              "Un’impronta digitale identifica il contenuto di ogni fonte. DeTars non può citare una fonte che non ha letto o che è stata modificata.",
              "Le richieste vengono indirizzate in modo da riutilizzare la cache KV e quella dei prompt. Non paghi due volte lo stesso contesto, le attività lunghe consumano molti meno token e la spesa scende con i prezzi dei modelli.",
              "Anche un milione di parole viene organizzato in un indice prima che il modello inizi a leggere.",
              "Un registro tiene conto del budget assegnato. DeTars non può aumentare a piacere la spesa o l’ambito del lavoro.",
              "Un secondo agente con accesso in sola lettura esamina il lavoro in corso e suggerisce correzioni.",
              "Il recupero dipende dal tipo di problema: troppe richieste, tempo scaduto e blocchi richiedono interventi diversi.",
              "Le azioni irreversibili o delicate, come effettuare ordini, inviare messaggi o usare credenziali riservate, restano bloccate finché non le autorizzi."
            ]
          }
        ]
      }
    ],
    cta: { label: "Scopri i casi d’uso reali →", route: "/scenarios" }
  },

  download: {
    title: "Scarica DeTars per Mac e Windows",
    description: "Scarica DeTars per Mac con chip Apple o Windows 10/11 (x64). La tua squadra di IA lavora sul tuo computer e la memoria resta sul tuo disco.",
    kicker: "Scarica DeTars",
    h1: "Inizia dal <span class='o'>tuo</span> computer.",
    answer:
      "DeTars funziona in modo nativo su macOS e Windows. Lo scarichi per metterti al lavoro, non per occuparti della manutenzione. La memoria resta sul tuo disco fin dal primo giorno.",
    sections: [
      {
        h2: "Scegli la tua piattaforma",
        blocks: [
          {
            type: "tiles",
            items: [
              { title: "macOS", sub: "Chip Apple (serie M).", note: availability.macArm ? "Scarica .dmg" : "In arrivo", href: availability.macArm ? dl(assets.macArm) : undefined },
              { title: "macOS", sub: "Intel.", note: availability.macIntel ? "Scarica .dmg" : "In arrivo", href: availability.macIntel ? dl(assets.macIntel) : undefined },
              { title: "Windows", sub: "Windows 10/11 (x64).", note: availability.win ? "Scarica .exe" : "In arrivo", href: availability.win ? dl(assets.win) : undefined }
            ]
          },
          { type: "p", html: "<b>Installazione su Windows:</b> questa versione non ha ancora una firma digitale. Se compare il messaggio «PC protetto da Windows», scegli <b>Ulteriori informazioni → Esegui comunque</b>." }
        ]
      },
      { h2: "Altri metodi di installazione", intro: "Preferisci il terminale? Questi comandi installano la stessa app dei pulsanti qui sopra e prima verificano l’hash SHA-256 del file scaricato.", blocks: [{ type: "commands", items: [
        { label: "Mac · Homebrew", code: "brew trust rrmars/tap\nbrew install --cask rrmars/tap/detars" },
        { label: "Mac · Terminale", code: "curl -fsSL https://get.detars.xyz/install.sh | sh" },
        { label: "Windows · PowerShell", code: "irm https://get.detars.xyz/install.ps1 | iex" }
      ], note: "Homebrew ti chiede una sola volta di autorizzare un repository di terze parti (tap). Qualunque metodo tu scelga, dopo l’installazione DeTars si aggiorna da solo." }] },
      {
        h2: "Cosa ottieni",
        blocks: [
          {
            type: "list",
            items: [
              "Una squadra privata di IA che lavora in locale e si ricorda di te.",
              "I principali modelli di IA, più quelli locali. Passa da uno all’altro quando vuoi, senza vincoli.",
              "La memoria è salvata in file sul tuo disco. Non devi caricarla su un server."
            ]
          }
        ]
      }
    ]
  },

  faq: {
    title: "Domande frequenti su DeTars | Risposte dirette",
    description: "Risposte su affidabilità, privacy, costi, dipendenza dai fornitori e differenze tra DeTars, i chatbot e gli agenti nel cloud.",
    kicker: "Domande frequenti",
    h1: "Domande scomode, <span class='o'>risposte dirette.</span>",
    answer: "Niente slogan. Rispondiamo alle obiezioni più difficili e diciamo chiaramente dove sono i limiti.",
    sections: [
      {
        h2: "Le vostre domande",
        blocks: [
          {
            type: "faq",
            items: [
              { q: "Non è solo un altro modello preconfezionato del GPT Store?", a: "No. Sul GPT Store trovi istruzioni pronte per una singola interazione, senza memoria, accesso a più app o permessi locali. Non rischi di perdere nulla perché nulla è davvero tuo. I pacchetti di DeTars sono agenti che conservano lo stato del lavoro, crescono, usano più strumenti e si ricordano di te." },
              { q: "Siete solo un’interfaccia per OpenAI e Anthropic? Se abbassano i prezzi, che fine fate?", a: "I prezzi sono già scesi e per noi è un vantaggio. Il costo per token si è ridotto a circa un decimo, ma i cicli di lavoro degli agenti moltiplicano i consumi per circa 100. Così il conto per chi li usa sale. Il nostro vantaggio è combinare riuso della cache, libertà di scegliere il fornitore e collaborazione con i modelli locali. Più scendono i prezzi, più conta questa combinazione." },
              { q: "Rewind, Humane, Pi: quanti progetti di IA sotto il controllo dell’utente sono già falliti?", a: "È un’obiezione fondata. La differenza è che non vendiamo il funzionamento in locale come fine a sé stesso. Offriamo una squadra privata di IA su cui contare, e il controllo sui dati ne è una conseguenza. Tra dispositivi resi inutilizzabili e nuove regole, il tema ormai interessa ben più di quell’1% di appassionati di tecnologia." },
              { q: "I miei dati restano privati?", a: "Memoria e identità sono file sul tuo disco. Per ogni nuovo ricordo serve la tua conferma. Nella versione 1 l’intera conversazione vocale viene elaborata sul dispositivo. Un assistente sempre in ascolto nell’ambiente circostante è invece ancora in programma." },
              { q: "Il pacchetto azionario offre consulenza finanziaria o esegue operazioni?", a: "No. Ti aiuta nelle ricerche personali, controlla le fonti e documenta le decisioni. Non può inviare ordini: il prodotto non ha collegamenti a broker, strumenti per operare né campi in cui inserire le credenziali del conto di intermediazione." },
              { q: "Se il 2025 non è stato «l’anno degli agenti», perché il 2026 dovrebbe essere diverso?", a: "Puntiamo sul decennio, non su un singolo anno. Nel 2025 gli agenti non sono decollati perché mancavano affidabilità, costi sostenibili per singolo utilizzo e fiducia. Sono proprio i problemi che DeTars affronta." }
            ]
          }
        ]
      }
    ]
  },

  about: {
    title: "DeTars | Un’IA tua, non a noleggio",
    description: "DeTars è il personal computer dell’era dell’IA personale: una piattaforma per agenti che controlli tu. Perché nasce ora e quali sono i suoi limiti.",
    kicker: "Chi siamo",
    h1: "Il personal computer <span class='o'>dell’era dell’IA.</span>",
    answer:
      "DeTars è il tuo punto di accesso stabile all’IA, indipendente dai fornitori. Funziona su hardware di tua proprietà, risponde nelle chat che usi già, lavora in background e ti ricontatta con i risultati.",
    sections: [
      {
        h2: "Perché proprio ora",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Sono cambiati i conti.</b> I token costano meno, ma i cicli degli agenti ne moltiplicano il consumo. Chi renderà sostenibile il costo per utente guiderà il mercato. DeTars indirizza le richieste per sfruttare al massimo la cache KV e quella dei prompt, così non paghi due volte lo stesso contesto. Per le grandi piattaforme fare altrettanto significherebbe ridurre i propri margini.",
              "<b>Il controllo interessa a tutti.</b> Tra prodotti disattivati a distanza e regole più severe, sapere che nessuno può spegnere la tua IA non è più una priorità solo per gli appassionati di tecnologia.",
              "<b>I modelli sono diventati intercambiabili.</b> Mentre si consolidano i protocolli di interoperabilità, resta aperta una domanda: chi controllerà il punto di accesso dell’utente? La partita è ancora aperta."
            ]
          }
        ]
      },
      {
        h2: "I limiti di oggi",
        blocks: [
          {
            type: "p",
            html:
              "Parliamo di ciò che possiamo offrire oggi. Nella versione 1 la conversazione vocale avviene interamente in locale, ma non c’è un assistente sempre attivo nell’ambiente. Stiamo ultimando la ripresa automatica del lavoro al riavvio dopo un arresto anomalo. L’installazione automatica di nuove competenze è una proposta, non una funzione disponibile. Vogliamo poter rispondere delle affermazioni che leggi su questo sito."
          }
        ]
      }
    ],
    cta: { label: "Scopri cosa rende affidabile DeTars →", route: "/reliable" }
  },

  updates: {
    title: "Aggiornamenti di DeTars | Le novità disponibili",
    description: "Un registro sempre aggiornato di ciò che rilasciamo. Qui puoi seguire i progressi di DeTars, non sfogliare una vecchia brochure.",
    kicker: "Aggiornamenti",
    h1: "I progressi <span class='o'>si vedono.</span>",
    answer: "Un breve registro delle modifiche, senza fronzoli. Lo aggiorniamo per offrire a te, ai motori di ricerca e ai sistemi di IA informazioni sempre attuali.",
    sections: [
      {
        h2: "Ultime novità",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Cura degli animali · ultimi ritocchi.</b> Lettura delle cartelle cliniche tramite OCR, 36 segnali di allarme per la salute con relative fonti, diario di crescita e rapporto mensile. Sarà disponibile appena finiti gli ultimi controlli.",
              "<b>Giugno 2026 · disponibile l’assistente azionario.</b> Verifica delle prove, controllo degli scostamenti dal ragionamento iniziale e cronologia delle decisioni. Nessun collegamento a broker né strumenti per inviare ordini.",
              "<b>Oggi.</b> Otto pacchetti hanno una pagina dedicata: azioni, destino, ricerca, programmazione, montaggio di video parlati, video con IA, evocazione e cura degli animali (in arrivo). Ogni pagina si chiude spiegando cosa il pacchetto non può fare."
            ]
          }
        ]
      }
    ]
  },

  research: {
    title: "Ricerca DeTars | Rapporti prodotti e verificati da DeTars",
    description: "Rapporti con fonti, preparati dal pacchetto di ricerca di DeTars con prove sigillate e revisione tra pari. Contenuti utili che mostrano il prodotto all’opera.",
    kicker: "Ricerca",
    h1: "Rapporti scritti da DeTars, <span class='o'>con prove verificabili.</span>",
    answer:
      "Qui pubblichiamo i rapporti con fonti prodotti dal pacchetto di ricerca di DeTars. Per ciascuno, le prove vengono sigillate e il testo passa per una revisione tra pari e un controllo umano. Sono letture utili e un esempio concreto di ciò che fa DeTars.",
    sections: [
      {
        h2: "Come nascono i rapporti",
        blocks: [
          {
            type: "p",
            html:
              "Ogni rapporto passa attraverso i controlli di DeTars: attestazione di completamento, citazioni sigillate e revisione indipendente. Prima della pubblicazione una persona esegue un controllo a campione. Preferiamo pochi rapporti davvero originali a contenuti riempitivi pubblicati in automatico."
          },
          {
            type: "p",
            html: "<b>Stiamo preparando i primi rapporti.</b> Torna a trovarci tra poco o segui la pagina degli aggiornamenti."
          }
        ]
      }
    ],
    cta: { label: "Vai agli aggiornamenti →", route: "/updates" }
  }
};
