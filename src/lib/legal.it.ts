import { CREDITS_PER_USD, PADDLE_BUYER_TERMS_URL, creditPacks, mailto, type Href, type LegalKey } from "@/lib/legal";
import type { PageContent, Block } from "@/lib/pages";
import { withLocale } from "@/lib/site";

const p = (html: string): Block => ({ type: "p", html });
const list = (...items: string[]): Block => ({ type: "list", items });

export function legalIt(href: Href): Record<LegalKey, PageContent> {
  const updated = "Ultimo aggiornamento: 30 novembre 2026";
  const link = (route: string, label: string) => `<a href="${href(route)}">${label}</a>`;
  const notice = (route: string) => `Questa pagina è una traduzione. In caso di discrepanze prevale la <a href="${withLocale("en", route)}" hreflang="en">versione inglese</a>.`;
  const buyerTerms = `<a href="${PADDLE_BUYER_TERMS_URL}" rel="noopener" target="_blank">Condizioni di acquisto di Paddle</a>`;
  const terms = link("/terms", "Condizioni di servizio");
  const privacy = link("/privacy", "Informativa sulla privacy");
  const refund = link("/refund", "Politica di rimborso");
  return {
    pricing: {
      title: "Prezzi di DeTars | Gratis con le tue chiavi, crediti facoltativi",
      description: `Usa DeTars gratis con le tue chiavi API. Puoi acquistare crediti per i modelli ufficiali: 1 USD = ${CREDITS_PER_USD} crediti, imposte incluse.`,
      kicker: "Prezzi", h1: "Gratis con le tue chiavi. <span class='o'>I crediti sono facoltativi.</span>",
      updated, notice: notice("/pricing"),
      answer: `DeTars non ti addebita nulla se usi le tue chiavi API di oltre 20 fornitori di modelli. Se preferisci non gestire le chiavi, puoi acquistare crediti DeTars e usare i modelli ufficiali direttamente nell’app. 1 USD = ${CREDITS_PER_USD} crediti, imposte incluse.`,
      sections: [
        { h2: "Pacchetti di crediti", id: "packs", blocks: [
          { type: "table", caption: "Pacchetti di crediti DeTars", head: ["Prezzo (USD, imposte incluse)", "Crediti"], rows: creditPacks.map(({ usd, credits }) => [`${usd} $`, credits.toLocaleString("it-IT")]) },
          list(
            `<b>1 USD = ${CREDITS_PER_USD} crediti.</b> La tariffa è la stessa per tutti i pacchetti.`,
            "<b>Imposte incluse.</b> I prezzi sono in dollari statunitensi e includono già l’imposta sulle vendite o l’IVA applicabile, calcolata da Paddle al momento del pagamento.",
            "<b>Validità dei crediti.</b> L’eventuale scadenza è indicata al momento dell’acquisto. Possiamo modificare di tanto in tanto le regole sui crediti.",
            "<b>Pacchetti e prezzi possono cambiare.</b> La tabella mostra i pacchetti attualmente in vendita."
          )
        ] },
        { h2: "Con le tue chiavi è sempre gratis", blocks: [p("Usa la tua chiave API di uno degli oltre 20 fornitori di modelli supportati: DeTars non ti addebita nulla. Paghi direttamente il fornitore in base al contratto che hai con lui. I crediti sono pensati per chi vuole usare i modelli ufficiali di DeTars senza configurare chiavi.")] },
        { h2: "Come si consumano i crediti", blocks: [list(
          "Ogni richiesta a un modello ufficiale consuma crediti in base ai token del contenuto che invii e della risposta del modello. Le tariffe variano da un modello all’altro.",
          "L’app mostra il costo di ogni richiesta, così sai come hai speso i tuoi crediti.",
          "L’elenco dei modelli ufficiali e le tariffe possono cambiare. Le modifiche non si applicano mai alle richieste già completate.",
          "Puoi usare i crediti solo in DeTars, per i modelli ufficiali e altre funzioni con prezzo in crediti. Non sono denaro: non hanno valore monetario e non si possono prelevare, trasferire o rivendere."
        )] },
        { h2: "Come acquistare", blocks: [p("Non c’è un negozio online. Acquisti i crediti dall’app DeTars, che apre la pagina di pagamento di Paddle. In qualità di venditore responsabile della transazione (Merchant of Record), Paddle elabora il pagamento, gestisce le imposte e ti invia la ricevuta. Non vediamo mai il numero della tua carta.")] },
        { h2: "Rimborsi e condizioni", blocks: [p(`Di norma gli acquisti sono definitivi e non rimborsabili. Per i dettagli consulta la nostra ${refund}. Ai crediti si applicano le nostre ${terms}.`)] }
      ],
      cta: { label: "Scarica l’app per acquistare crediti →", route: "/download" }
    },
    terms: {
      title: "Condizioni di servizio | DeTars",
      description: "Le condizioni che disciplinano l’uso dell’app, degli account e dei crediti DeTars, del servizio di modelli ufficiali e di questo sito web.",
      kicker: "Note legali", h1: "Condizioni di servizio", doc: true, updated, notice: notice("/terms"),
      answer: "Queste condizioni disciplinano l’uso di DeTars. I crediti consentono di pagare in anticipo l’uso dei modelli ufficiali e di altre funzioni con prezzo in crediti nell’app. Non hanno valore monetario e l’eventuale scadenza è indicata all’acquisto. Di norma gli acquisti sono definitivi. Paddle gestisce i pagamenti come venditore responsabile della transazione. I Servizi e i risultati dell’IA sono forniti così come sono. Si applica la legge di Singapore e le controversie sono risolte mediante arbitrato a Singapore.",
      sections: [
        { h2: "1. Accordo", id: "agreement", blocks: [
          p("Le presenti Condizioni di servizio («Condizioni») costituiscono un accordo tra te e DeTars («DeTars» o «noi»). Disciplinano l’accesso all’app, agli account e ai crediti DeTars, al servizio di modelli ufficiali e a questo sito web (collettivamente, i «Servizi»), nonché il loro utilizzo."),
          p("Accedendo ai Servizi o utilizzandoli accetti queste Condizioni. Se non le accetti, non devi accedere ai Servizi né utilizzarli.")
        ] },
        { h2: "2. I Servizi", blocks: [
          p("DeTars è un assistente di IA per desktop che funziona sul tuo computer. Puoi usare le tue chiavi API di oltre 20 fornitori di modelli senza costi da parte nostra. L’uso dei loro servizi è regolato dal tuo contratto con ciascun fornitore. In alternativa, puoi acquistare crediti DeTars per usare i modelli ufficiali nell’app senza gestire chiavi personali."),
          p("L’uso dell’app DeTars da parte o per conto di un’organizzazione richiede una licenza commerciale a pagamento di DeTars se l’organizzazione, insieme alle sue affiliate, ha più di 28 dipendenti o ha registrato ricavi superiori a 880.000 USD nell’ultimo esercizio fiscale. DeTars determina secondo criteri ragionevoli se sono superate queste soglie e quali voci costituiscono ricavi. In caso di dubbi contattaci. Tali organizzazioni possono usare l’app gratuitamente finché DeTars non annuncia ufficialmente, su questo sito o nell’app, che la licenza commerciale è in vendita. Dalla data dell’annuncio possono continuare a usarla gratis per un periodo transitorio di 188 giorni. In seguito, per continuare a usarla occorre la licenza commerciale. Le organizzazioni che superano per la prima volta una delle soglie dopo l’annuncio, anche a seguito di un’acquisizione, avranno un termine ragionevole per ottenere la licenza. L’uso individuale per scopi non lavorativi non è interessato. In queste Condizioni l’uso gratuito si riferisce solo alla licenza d’uso dell’app DeTars. I crediti DeTars, i servizi di modelli ufficiali, i Pack e le funzioni a pagamento e gli altri servizi a pagamento sono addebitati separatamente secondo i rispettivi prezzi e condizioni. All’app si applica anche il contratto di licenza incluso nell’app stessa."),
          p("Alcuni Pack e funzioni possono essere offerti a pagamento tramite abbonamento, acquisto una tantum o crediti. Prima dell’acquisto sono indicati i contenuti inclusi, il prezzo e le eventuali condizioni di rinnovo. Gli abbonamenti si rinnovano automaticamente fino alla disdetta, che ha effetto alla fine del periodo di fatturazione in corso. Possiamo modificare o ritirare Pack e funzioni a pagamento a nostra discrezione. L’acquisto una tantum dà diritto a usare il Pack finché continuiamo a offrirlo.")
        ] },
        { h2: "3. Requisiti e account", id: "account", blocks: [list(
          "Per usare i Servizi devi avere almeno 16 anni. I Servizi non sono rivolti ai bambini.",
          "Accedi con Google tramite il nostro fornitore di identità Auth0 (Okta). Per acquistare o usare crediti serve un account.",
          "Devi fornirci informazioni accurate, anche quando crei un account o ci contatti.",
          "Sei responsabile di tutte le attività svolte con il tuo account DeTars e della sicurezza del tuo account Google."
        )] },
        { h2: "4. Crediti DeTars", id: "credits", blocks: [list(
          `I crediti sono venduti in pacchetti. 1 USD = ${CREDITS_PER_USD} crediti. Trovi i pacchetti disponibili nella ${link("/pricing", "pagina dei prezzi")}.`,
          "I crediti si usano in due modi: (a) per i modelli ufficiali di DeTars, con addebito per richiesta in base ai token consumati dal modello e costo di ogni richiesta indicato nell’app; (b) per altre funzioni e servizi a pagamento con prezzo in crediti, come attività a prezzo fisso o pacchetti di elaborati, se disponibili.",
          "Per le funzioni con prezzo in crediti si applica la tariffa indicata nell’app per ciascuna funzione. Il prezzo può essere fisso o dipendere dal lavoro svolto. In quest’ultimo caso l’importo definitivo potrebbe essere noto solo al termine dell’attività.",
          "Di norma i crediti usati non vengono restituiti, anche se il risultato non soddisfa le tue aspettative o se modifichi l’ambito dell’attività. Possiamo riaccreditarli a nostra discrezione, per esempio se l’attività non riesce per un problema da parte nostra.",
          "Possiamo modificare in qualsiasi momento e a nostra discrezione i pacchetti di crediti, i prezzi, i modelli ufficiali e le relative tariffe, nonché le funzioni con prezzo in crediti e i relativi prezzi. Le modifiche non si applicano mai alle richieste o attività già completate.",
          "I crediti possono essere usati solo nell’ambito dei Servizi.",
          "I crediti non sono denaro. Non hanno valore monetario e non possono essere prelevati, trasferiti, rivenduti o scambiati. Sono associati al tuo account DeTars.",
          "L’eventuale scadenza dei crediti è indicata al momento dell’acquisto. Possiamo modificarne le regole a nostra discrezione senza ridurre il periodo di validità dei crediti già acquistati."
        )] },
        { h2: "5. Pagamenti", id: "payments", blocks: [list(
          "Paddle.com è il venditore responsabile della transazione (Merchant of Record) e il rivenditore per tutti gli acquisti. Paddle elabora il pagamento e gestisce l’imposta sulle vendite, l’IVA, le fatture e i rimborsi.",
          `A ogni acquisto si applicano, oltre alle presenti Condizioni, le ${buyerTerms}.`,
          "I prezzi sono in dollari statunitensi e includono l’imposta sulle vendite o l’IVA applicabile, calcolata da Paddle al momento del pagamento.",
          "Gli acquisti si avviano nell’app DeTars, che apre la pagina di pagamento di Paddle. Non vediamo né memorizziamo mai il numero completo della tua carta.",
          "Possiamo limitare gli acquisti, ad esempio per gli account nuovi o per prevenire frodi.",
          "Possiamo rifiutare o annullare qualsiasi ordine a nostra discrezione, ad esempio in caso di sospetta frode. Se annulliamo l’ordine prima della consegna di quanto acquistato, il pagamento verrà rimborsato."
        )] },
        { h2: "6. Rimborsi e storni", id: "refunds", blocks: [
          p(`Tutti gli acquisti sono definitivi e non rimborsabili, salvo diversa disposizione di legge o delle ${buyerTerms}. Possiamo concedere rimborsi a nostra discrezione. Consulta la nostra ${refund}.`),
          p("Se un pagamento viene stornato o altrimenti revocato, rimuoveremo i crediti corrispondenti dal tuo account e potremo sospendere l’account e contestare lo storno.")
        ] },
        { h2: "7. Uso consentito", id: "acceptable-use", intro: "Non puoi compiere né tentare di compiere le seguenti azioni:", blocks: [list(
          "usare i Servizi per creare, conservare o condividere contenuti illeciti o svolgere attività illegali;",
          "registrare, trascrivere o analizzare conversazioni altrui senza l’informativa o il consenso richiesti dalla legge;",
          "clonare o imitare la voce di una persona senza il suo permesso o presentare una voce sintetica come se riproducesse parole realmente pronunciate da quella persona;",
          "rivendere o condividere l’accesso ai modelli ufficiali, alla nostra API o al tuo account (usare i Risultati nel tuo lavoro o per i tuoi clienti non equivale a rivendere l’accesso);",
          "aggirare i limiti di frequenza, di acquisto o altri limiti dei Servizi;",
          "attaccare, sondare, sovraccaricare o interrompere i Servizi o interferire con l’uso da parte di altri utenti;",
          "effettuare operazioni di ingegneria inversa sul servizio di modelli ufficiali o aggirarne le misure di sicurezza o autenticazione;",
          "usare il servizio di modelli ufficiali per sviluppare modelli di IA in concorrenza con quelli ufficiali;",
          "usare i Servizi in violazione delle regole d’uso dei fornitori dei modelli ufficiali."
        )] },
        { h2: "8. Contenuti inviati e Risultati", id: "content", blocks: [
          p("In queste Condizioni, per «Contenuti inviati» si intendono i prompt e gli altri contenuti che trasmetti tramite i Servizi, e per «Risultati» i contenuti generati in risposta."),
          list(
            "Conservi tutti i tuoi diritti sui Contenuti inviati. Ci autorizzi a elaborarli e trasmetterli nella misura necessaria a fornire i Servizi, ad esempio inoltrandoli al fornitore del modello che genera la risposta.",
            "Nei rapporti tra te e DeTars, ti cediamo ogni eventuale diritto, titolo e interesse che ci spetti sui Risultati.",
            "Sei responsabile di disporre di tutti i diritti necessari sui Contenuti inviati e dell’uso che fai dei Risultati.",
            "I Risultati potrebbero non essere unici. Altri utenti potrebbero ricevere Risultati simili o identici, ai quali i tuoi diritti non si estendono."
          )
        ] },
        { h2: "9. Commenti e suggerimenti", blocks: [p("Se ci invii commenti o suggerimenti sui Servizi, possiamo usarli liberamente per qualsiasi scopo, senza obblighi nei tuoi confronti né compensi a tuo favore.")] },
        { h2: "10. Servizi di terzi", blocks: [p("I Servizi interagiscono con servizi gestiti da terzi, tra cui OpenRouter e i fornitori dei modelli ufficiali, app di messaggistica come Telegram e i fornitori che usi con le tue chiavi API. L’uso di tali servizi è disciplinato dalle rispettive condizioni e politiche. Non rispondiamo dei servizi di terzi, della loro disponibilità o dei loro contenuti.")] },
        { h2: "11. Risultati dell’IA e azioni dell’agente", blocks: [
          p("I modelli di IA commettono errori. I Risultati possono essere inesatti, incompleti o non aggiornati. L’uso che ne fai è sotto la tua esclusiva responsabilità. Verifica autonomamente le informazioni importanti prima di farvi affidamento."),
          p("DeTars può agire sul tuo computer. In base alle autorizzazioni che concedi, può leggere, creare, modificare o eliminare file, eseguire comandi e inviare messaggi o dati ad altre app e servizi. Decidi tu a cosa può accedere. Spetta a te controllare le azioni importanti e conservare copie di sicurezza dei dati a cui tieni. Nei limiti consentiti dalla legge, DeTars non risponde delle perdite o dei danni derivanti da azioni compiute nell’ambito delle autorizzazioni concesse."),
          p("Il Pack dedicato ai titoli azionari offre solo informazioni e registrazioni e non costituisce consulenza finanziaria in materia di investimenti. Il Pack per gli animali domestici non formula diagnosi e non sostituisce un veterinario abilitato.")
        ] },
        { h2: "12. Privacy", blocks: [p(`La nostra ${privacy} spiega come raccogliamo, usiamo e condividiamo i dati personali in relazione ai Servizi.`)] },
        { h2: "13. Modifiche ai Servizi", blocks: [p("Possiamo modificare, sospendere o interrompere qualsiasi parte dei Servizi, comprese le funzioni, i Pack, i modelli ufficiali e le relative tariffe, in qualsiasi momento e a nostra discrezione.")] },
        { h2: "14. Sospensione e cessazione", id: "suspension", blocks: [
          p("Possiamo sospendere o revocare in tutto o in parte il tuo accesso ai Servizi in qualsiasi momento, con o senza preavviso, se riteniamo che tu abbia violato queste Condizioni o le regole d’uso dei fornitori dei modelli ufficiali; in caso di frode, abuso o storno; quando necessario per rispettare la legge; o per proteggere i Servizi o altri utenti."),
          p("Se chiudiamo il tuo account per violazione di queste Condizioni, perderai i crediti inutilizzati nei limiti consentiti dalla legge."),
          p(`Puoi smettere di usare i Servizi in qualsiasi momento. Per eliminare l’account scrivi a ${mailto}.`),
          p("Le disposizioni che per loro natura devono restare efficaci dopo la cessazione resteranno in vigore, incluse quelle su rimborsi, Contenuti inviati e Risultati, esclusione delle garanzie, limitazione di responsabilità, manleva e legge applicabile.")
        ] },
        { h2: "15. Esclusione delle garanzie", id: "disclaimer", blocks: [p("<b>Nella misura massima consentita dalla legge, i Servizi e tutti i Risultati sono forniti «così come sono» e «secondo disponibilità», senza garanzie di alcun tipo, espresse, implicite o di legge. DeTars esclude ogni garanzia, comprese quelle di commerciabilità, idoneità a uno scopo specifico, non violazione di diritti e accuratezza, e non garantisce che i Servizi funzionino senza interruzioni o errori.</b>")] },
        { h2: "16. Limitazione di responsabilità", id: "liability", blocks: [
          p("<b>Nella misura massima consentita dalla legge, DeTars non risponderà in alcun caso di danni indiretti, incidentali, speciali, consequenziali o punitivi, né di perdite di profitti, dati o avviamento derivanti dai Servizi o da queste Condizioni o a essi connesse, indipendentemente dalla causa e dal titolo di responsabilità, anche se informata della possibilità di tali danni.</b>"),
          p("<b>Nella misura massima consentita dalla legge, la responsabilità complessiva di DeTars per tutte le pretese derivanti dai Servizi o da queste Condizioni o a essi connesse non supererà il maggiore tra (A) gli importi pagati per i Servizi, anche tramite Paddle, nei sei mesi precedenti l’evento che ha dato origine alla pretesa e (B) 100 USD.</b>"),
          p("Queste Condizioni non escludono né limitano responsabilità che per legge non possono essere escluse o limitate e non ti privano dei diritti riconosciuti ai consumatori dalla legge del tuo paese di residenza.")
        ] },
        { h2: "17. Manleva", blocks: [p("Nei limiti consentiti dalla legge, ti impegni a manlevare e tenere indenne DeTars da pretese, perdite, responsabilità, danni, costi e spese (incluse ragionevoli spese legali) derivanti dalla tua violazione di queste Condizioni, dall’uso improprio dei Servizi, dai tuoi Contenuti inviati o dalla tua violazione di leggi o diritti di terzi, o comunque connessi a tali circostanze.")] },
        { h2: "18. Legge applicabile e controversie", id: "governing-law", blocks: [
          p("Queste Condizioni e tutte le controversie o pretese che ne derivano o che riguardano le Condizioni o i Servizi sono disciplinate dalla legge di Singapore, escluse le norme sul conflitto di leggi. Tali controversie o pretese saranno risolte mediante arbitrato a Singapore, amministrato dal Centro internazionale di arbitrato di Singapore (SIAC) secondo il regolamento in vigore all’avvio dell’arbitrato. La lingua dell’arbitrato è l’inglese e il lodo è definitivo. DeTars può comunque chiedere a qualsiasi giudice competente provvedimenti inibitori o altre misure cautelari per far cessare violazioni della propria proprietà intellettuale."),
          p(`Prima di avanzare una pretesa accetti di contattarci all’indirizzo ${mailto} e di tentare di risolvere la controversia in via informale per 30 giorni.`),
          p("Se sei un consumatore, questa sezione non ti priva della tutela delle norme inderogabili del tuo paese di residenza né del diritto di agire davanti ai giudici di quel paese quando la legge te lo riconosce.")
        ] },
        { h2: "19. Forza maggiore", blocks: [p("Non rispondiamo di ritardi o inadempimenti causati da eventi che sfuggono al nostro ragionevole controllo, tra cui calamità naturali, epidemie, guerre, terrorismo, disordini civili, vertenze sindacali, atti governativi, attacchi informatici e guasti della rete internet, dei servizi di pubblica utilità o dei fornitori di hosting o di modelli.")] },
        { h2: "20. Disposizioni generali", blocks: [list(
          `<b>Intero accordo.</b> Queste Condizioni, la nostra ${privacy}, la nostra ${refund}, il contratto di licenza incluso nell’app e, per gli acquisti, le ${buyerTerms} costituiscono l’intero accordo tra te e DeTars sui Servizi.`,
          "<b>Separabilità.</b> Se una disposizione è dichiarata invalida o inapplicabile, sarà applicata nella massima misura consentita e le altre resteranno pienamente valide ed efficaci.",
          "<b>Nessuna rinuncia.</b> Il fatto che non esigiamo il rispetto di una disposizione non implica la rinuncia al diritto di esigerlo in seguito.",
          "<b>Cessione.</b> Possiamo cedere o trasferire queste Condizioni in tutto o in parte senza il tuo consenso. Tu non puoi cederle o trasferirle senza il nostro previo consenso scritto.",
          "<b>Lingua.</b> Queste Condizioni sono redatte in inglese. In caso di contrasto tra una traduzione e la versione inglese, prevale quest’ultima."
        )] },
        { h2: "21. Modifiche alle Condizioni", blocks: [p("Possiamo rivedere periodicamente queste Condizioni a nostra discrezione. Pubblicheremo il testo rivisto su questa pagina aggiornando la data in alto. Per modifiche sostanziali ti avviseremo con mezzi ragionevoli, ad esempio via email o nell’app. Continuando a usare i Servizi dopo l’entrata in vigore delle nuove Condizioni, le accetti.")] },
        { h2: "22. Contatti", blocks: [p(`Per domande su queste Condizioni scrivi a ${mailto}.`)] }
      ]
    },
    privacy: {
      title: "Informativa sulla privacy | DeTars",
      description: "Quali dati personali tratta DeTars, perché, chi ci aiuta a trattarli e come accedervi o eliminarli. Le conversazioni restano sul tuo dispositivo. Non vendiamo dati personali.",
      kicker: "Note legali", h1: "Informativa sulla privacy", doc: true, updated, notice: notice("/privacy"),
      answer: "L’app DeTars conserva le tue conversazioni e la memoria sul tuo dispositivo. Per gestire account, crediti e modelli ufficiali trattiamo un insieme limitato di dati personali: dati dell’account, chiavi dei dispositivi, registri di utilizzo e degli ordini. Non salviamo il contenuto dei prompt o delle risposte nei nostri database e non vendiamo dati personali.",
      sections: [
        { h2: "1. Chi siamo", blocks: [p(`DeTars («DeTars» o «noi») è il titolare del trattamento dei dati personali descritti in questa Informativa sulla privacy. L’informativa si applica all’app, agli account e ai crediti DeTars, al servizio di modelli ufficiali e a questo sito web (collettivamente, i «Servizi»). Puoi contattarci all’indirizzo ${mailto}.`)] },
        { h2: "2. Dati che restano sul dispositivo", id: "local", blocks: [
          p("L’app DeTars funziona sul tuo computer. Le conversazioni, la memoria creata dall’app e i file su cui lavora sono salvati sul tuo disco. Puoi consultarli ed eliminarli sul dispositivo in qualsiasi momento."),
          p("Per eseguire una funzione che utilizzi, i contenuti necessari (ad esempio prompt, file, audio o trascrizioni) vengono inviati direttamente o tramite il nostro gateway ai fornitori di IA, servizi vocali o altri servizi che la eseguono, secondo le loro politiche (vedi sezione 4). Se comunichi con DeTars tramite app di messaggistica come Telegram, Slack, Feishu o WeChat, i messaggi transitano per il servizio dell’app e sono soggetti alla sua informativa sulla privacy.")
        ] },
        { h2: "3. Dati trattati sui nostri server", id: "data", blocks: [
          list(
            "<b>Dati dell’account</b> ottenuti con l’accesso tramite Google: indirizzo email, nome e identificativo dell’account.",
            "<b>Dati del dispositivo:</b> identificativo e chiave pubblica, usati per verificare che le richieste siano firmate dal dispositivo, insieme ai dati di base comunicati dall’app alla registrazione del dispositivo, come nome, sistema operativo e versione e tipo di processore.",
            "<b>Registri di utilizzo dei modelli ufficiali:</b> data e ora, modello, conteggio dei token e crediti addebitati per ogni richiesta.",
            "<b>Registri degli ordini e dei pagamenti:</b> ID ordine, pacchetto, importo e stato. Non riceviamo né conserviamo mai il numero completo della carta. Le notifiche di pagamento di Paddle che conserviamo con l’ordine possono includere dati limitati come tipo di carta, ultime quattro cifre, scadenza e nome del titolare.",
            "<b>Comunicazioni con l’assistenza:</b> email che ci invii e nostre risposte."
          ),
          p("Usiamo questi dati per fornirti l’account, verificare i dispositivi, gestire e fatturare l’uso dei modelli ufficiali, elaborare ordini e rimborsi, prevenire frodi e abusi e rispondere alle richieste di assistenza.")
        ] },
        { h2: "4. Prompt e risposte", id: "content", blocks: [
          p("<b>Quando usi i modelli ufficiali di DeTars, non salviamo il contenuto dei tuoi prompt o delle risposte nei nostri database.</b> Per generare la risposta, lo scambio con OpenRouter e il fornitore del modello avviene tramite il nostro gateway, secondo le politiche di tali fornitori."),
          p("Come la maggior parte dei servizi online, conserviamo registri operativi e di sicurezza per far funzionare e proteggere i Servizi e risolvere problemi. Questi registri possono contenere incidentalmente parti limitate dei dati di richieste o risposte, ad esempio quando un fornitore restituisce un errore. Li conserviamo solo per il tempo necessario a questi fini."),
          p("Per aiutare OpenRouter a prevenire abusi, gli inviamo un identificativo pseudonimo ricavato dal tuo account, mai il tuo indirizzo email o il tuo nome."),
          p("Se usi invece le tue chiavi API, le richieste vanno al fornitore configurato secondo il tuo contratto con quel fornitore. Non consumano crediti DeTars né passano dal nostro gateway dei modelli ufficiali.")
        ] },
        { h2: "5. Pagamenti", blocks: [p("Paddle è il venditore responsabile delle transazioni (Merchant of Record) per i crediti DeTars. Al pagamento raccoglie i tuoi dati di pagamento, l’indirizzo email e i dati di fatturazione e li tratta secondo la propria informativa sulla privacy. Indichiamo a Paddle l’account DeTars associato all’ordine tramite un ID interno. Paddle ci avvisa quando l’ordine viene pagato o rimborsato o il pagamento viene stornato.")] },
        { h2: "6. Questo sito web", id: "website", blocks: [p("Questo sito non usa strumenti di analisi né cookie di tracciamento. È ospitato su GitHub Pages, che può registrare dati tecnici come il tuo indirizzo IP per rendere disponibile e proteggere il sito. Le pagine caricano i caratteri da Google Fonts, quindi il browser li richiede ai server di Google. La pagina <code>/pay</code> carica il sistema di pagamento di Paddle, che imposta i propri cookie.")] },
        { h2: "7. Fornitori di servizi e comunicazione dei dati", id: "processors", intro: "Per gestire i Servizi ci affidiamo ai seguenti fornitori. Condividiamo con loro dati personali solo nella misura necessaria a erogare i Servizi, nel rispetto delle loro condizioni e degli impegni sulla protezione dei dati.", blocks: [
          list(
            "<b>Cloudflare:</b> hosting e infrastruttura per server, gateway e database.",
            "<b>Auth0 (Okta):</b> accesso.",
            "<b>Google:</b> accesso.",
            "<b>Paddle:</b> pagamenti, come venditore responsabile della transazione.",
            "<b>OpenRouter e i fornitori di modelli a cui inoltra le richieste:</b> generazione delle risposte dei modelli ufficiali.",
            "<b>Altri fornitori di IA, servizi vocali e altri servizi:</b> esecuzione delle funzioni che scegli di usare.",
            "<b>GitHub Pages:</b> hosting di questo sito web."
          ),
          p("Questi fornitori possono trattare dati personali in paesi diversi dal tuo, inclusi gli Stati Uniti. Possiamo inoltre comunicare dati personali quando lo richiede la legge o per proteggere DeTars e i suoi utenti da frodi o abusi.")
        ] },
        { h2: "8. Basi giuridiche", id: "legal-bases", intro: "Se a te si applica il GDPR dell’UE o del Regno Unito, trattiamo i tuoi dati personali sulle seguenti basi giuridiche:", blocks: [list(
          "<b>Esecuzione del contratto con te:</b> fornirti l’account, i crediti e i modelli ufficiali.",
          "<b>Legittimi interessi:</b> proteggere i Servizi, prevenire frodi e abusi e migliorare i Servizi usando dati operativi, non le tue conversazioni.",
          "<b>Obblighi di legge:</b> conservare la documentazione fiscale e contabile.",
          "<b>Consenso:</b> quando te lo chiediamo. Puoi revocarlo in qualsiasi momento."
        )] },
        { h2: "9. Conservazione dei dati", blocks: [list(
          "Dati dell’account e del dispositivo: per tutta la durata dell’account.",
          "Registri degli ordini e dei pagamenti: per il periodo previsto dalla normativa fiscale e contabile.",
          "Registri di utilizzo: per il tempo necessario alla fatturazione e all’assistenza.",
          "Registri operativi e di sicurezza: solo per il tempo necessario a far funzionare e proteggere i Servizi e risolvere problemi."
        )] },
        { h2: "10. I tuoi diritti", id: "rights", blocks: [p(`A seconda di dove vivi, norme come il GDPR, il GDPR del Regno Unito e il CCPA ti riconoscono diritti sui dati personali, tra cui accedervi, rettificarli, eliminarli, riceverne copia e opporti al trattamento o limitarlo. Per esercitarli scrivi a ${mailto}, preferibilmente dall’indirizzo con cui accedi. Potremmo dover verificare la tua identità. Risponderemo entro i termini di legge. Se l’account viene eliminato, conserveremo i registri degli ordini per il tempo previsto dalla legge. Hai inoltre il diritto di proporre reclamo all’autorità locale per la protezione dei dati.`)] },
        { h2: "11. Non vendiamo dati personali", blocks: [p("Non vendiamo dati personali e non li condividiamo a fini pubblicitari.")] },
        { h2: "12. Minori", blocks: [p(`I Servizi sono destinati a chi ha almeno 16 anni e non sono rivolti ai bambini. Se ritieni che un bambino ci abbia fornito dati personali, scrivi a ${mailto} e li elimineremo.`)] },
        { h2: "13. Sicurezza", blocks: [p("Adottiamo misure tecniche e organizzative ragionevoli per proteggere i dati personali. Le connessioni ai nostri servizi sono cifrate, ogni dispositivo dimostra la propria identità con una chiave personale e l’accesso ai nostri sistemi è limitato. Nessun metodo di trasmissione o archiviazione è del tutto sicuro. Quando lo richiede la legge, ti informeremo di eventuali violazioni dei dati personali che ti riguardano.")] },
        { h2: "14. Modifiche a questa informativa", blocks: [p("Possiamo aggiornare periodicamente questa Informativa sulla privacy. Pubblicheremo la versione aggiornata su questa pagina con la nuova data in alto. Per modifiche sostanziali ti avviseremo con mezzi ragionevoli, ad esempio via email o nell’app.")] },
        { h2: "15. Contatti", blocks: [p(`Per domande su questa informativa o su come trattiamo i dati personali scrivi a ${mailto}.`)] }
      ]
    },
    refund: {
      title: "Politica di rimborso | DeTars",
      description: "Gli acquisti su DeTars sono definitivi e non rimborsabili, salvo diversa disposizione di legge o delle Condizioni di acquisto di Paddle. Possiamo concedere rimborsi a nostra discrezione.",
      kicker: "Note legali", h1: "Politica di rimborso", doc: true, updated, notice: notice("/refund"),
      answer: `Tutti gli acquisti sono definitivi e non rimborsabili, salvo diversa disposizione di legge o delle Condizioni di acquisto di Paddle. Se qualcosa è andato storto, scrivi a ${mailto} indicando l’email dell’account e l’ID dell’ordine. Possiamo concedere un rimborso a nostra discrezione.`,
      sections: [
        { h2: "1. Regola generale", blocks: [p(`Tutti gli acquisti, inclusi pacchetti di crediti, abbonamenti ai Pack e acquisti una tantum, sono definitivi e non rimborsabili, salvo diversa disposizione di legge o delle ${buyerTerms}. La disdetta dell’abbonamento blocca i rinnovi futuri, ma non dà diritto al rimborso del periodo di fatturazione in corso.`)] },
        { h2: "2. Rimborsi discrezionali", blocks: [p("In altri casi possiamo concedere rimborsi o ripristinare crediti a nostra discrezione. Questo non ci obbliga a fare altrettanto in nessun altro caso.")] },
        { h2: "3. Come chiedere un rimborso", blocks: [p(`Scrivi a ${mailto} indicando l’email del tuo account DeTars e l’ID dell’ordine oppure allegando la ricevuta di Paddle. Puoi anche contattare direttamente Paddle tramite il link nell’email con la ricevuta.`)] },
        { h2: "4. Come avviene il rimborso", blocks: [p("I rimborsi approvati sono accreditati sul metodo di pagamento originale tramite Paddle, il venditore responsabile della transazione. I crediti o l’acquisto rimborsati vengono rimossi dall’account. I tempi di accredito dipendono dalla banca o dall’emittente della carta.")] },
        { h2: "5. Storni", blocks: [p("Se hai un problema con un acquisto, contattaci prima di contestare il pagamento alla banca o all’emittente della carta. Se un pagamento viene stornato o altrimenti revocato, rimuoveremo dall’account i crediti o l’acquisto corrispondenti e potremo sospendere l’account e contestare lo storno.")] },
        { h2: "6. Diritti di legge", blocks: [p(`Questa politica non incide sui diritti che la legge del tuo paese di residenza ti riconosce come consumatore. In generale i tuoi acquisti sono disciplinati dalle nostre ${terms}.`)] },
        { h2: "7. Contatti", blocks: [p(`Per domande su questa politica scrivi a ${mailto}. Indica l’ID dell’ordine per aiutarci a individuare l’acquisto.`)] }
      ]
    }
  };
}
