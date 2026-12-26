import { withLocale } from "@/lib/site";
import { privacyDe } from "@/lib/privacy.de";
import {
  CREDITS_PER_USD,
  PADDLE_BUYER_TERMS_URL,
  caps,
  creditPacks,
  mailto,
  type Href,
  type LegalKey
} from "@/lib/legal";
import type { PageContent } from "@/lib/pages";

const n = (value: number) => value.toLocaleString("de-DE");
const ext = (url: string, label: string) => `<a href="${url}" rel="noopener" target="_blank">${label}</a>`;

export function legalDe(href: Href): Record<LegalKey, PageContent> {
  const link = (route: string, label: string) => `<a href="${href(route)}">${label}</a>`;
  const updated = "Zuletzt aktualisiert: 30. November 2026";
  const notice = (route: string) => `Diese Seite ist eine Übersetzung. Bei Abweichungen gilt die <a href="${withLocale("en", route)}" hreflang="en">englische Fassung</a>.`;
  const buyerTerms = ext(PADDLE_BUYER_TERMS_URL, "Kaufbedingungen von Paddle");

  return {
    pricing: {
      title: "DeTars Preise | Mit eigenen Schlüsseln kostenlos, Credits optional",
      description: `Mit eigenen API-Schlüsseln nutzt du DeTars kostenlos. Für die offiziellen Modelle gibt es optional DeTars-Credits: 1 USD = ${CREDITS_PER_USD} Credits, inklusive Steuern.`,
      kicker: "Preise",
      h1: "Mit eigenen Schlüsseln kostenlos. <span class='o'>Credits nur bei Bedarf.</span>",
      updated,
      notice: notice("/pricing"),
      answer:
        `Für die Nutzung mit eigenen API-Schlüsseln von über 20 Modellanbietern verlangt DeTars nichts. Möchtest du keine Schlüssel verwalten, kannst du DeTars-Credits kaufen und die offiziellen Modelle direkt in der App nutzen. 1 USD = ${CREDITS_PER_USD} Credits, Steuern inklusive.`,
      sections: [
        {
          h2: "Credit-Pakete",
          id: "packs",
          blocks: [
            {
              type: "table",
              caption: "Credit-Pakete von DeTars",
              head: ["Preis (USD, inkl. Steuern)", "Credits"],
              rows: creditPacks.map((p) => [`${n(p.usd)} $`, n(p.credits)])
            },
            {
              type: "list",
              items: [
                `<b>1 USD = ${CREDITS_PER_USD} Credits.</b> Das Verhältnis ist bei allen Paketen gleich.`,
                "<b>Inklusive Steuern.</b> Alle Preise sind in US-Dollar angegeben und enthalten bereits die anfallende Verkaufs- oder Mehrwertsteuer, die Paddle beim Bezahlen berechnet.",
                "<b>Gültigkeit.</b> Eine etwaige Gültigkeitsdauer siehst du beim Kauf. Die Regeln für Credits können sich gelegentlich ändern.",
                "<b>Pakete und Preise können sich ändern.</b> Die Tabelle zeigt das aktuelle Angebot."
              ]
            }
          ]
        },
        {
          h2: "Eigene Schlüssel bleiben kostenlos",
          blocks: [
            {
              type: "p",
              html:
                "Mit einem eigenen API-Schlüssel eines der über 20 unterstützten Modellanbieter zahlst du an DeTars nichts. Du bezahlst den Anbieter direkt nach eurer Vereinbarung. Credits brauchst du nur, wenn du die offiziellen Modelle von DeTars ohne eigene Schlüssel nutzen möchtest."
            }
          ]
        },
        {
          h2: "So werden Credits abgerechnet",
          blocks: [
            {
              type: "list",
              items: [
                "Bei offiziellen Modellen richtet sich der Verbrauch pro Anfrage nach der Anzahl der Tokens in deiner Eingabe und der Antwort. Die Tarife unterscheiden sich je nach Modell.",
                "Die App zeigt dir die Kosten jeder Anfrage. So weißt du, wofür du Credits verbraucht hast.",
                "Die verfügbaren offiziellen Modelle und ihre Tarife können sich ändern. Bereits abgeschlossene Anfragen bleiben davon unberührt.",
                "Credits gelten nur innerhalb von DeTars für offizielle Modelle und andere in Credits abgerechnete Funktionen. Sie sind kein Geld, haben keinen Barwert und können weder ausgezahlt noch übertragen oder weiterverkauft werden."
              ]
            }
          ]
        },
        {
          h2: "So kaufst du Credits",
          blocks: [
            {
              type: "p",
              html:
                "Es gibt keinen Webshop. Beim Kauf in der DeTars-App öffnet sich die Zahlungsseite von Paddle. Als verantwortlicher Verkäufer (Merchant of Record) wickelt Paddle die Zahlung ab, kümmert sich um Steuern und sendet dir den Beleg. Deine Kartennummer sehen wir nicht."
            }
          ]
        },
        {
          h2: "Erstattungen und Bedingungen",
          blocks: [
            {
              type: "p",
              html: `Käufe sind grundsätzlich endgültig und werden nicht erstattet. Näheres steht in unserer ${link("/refund", "Erstattungsrichtlinie")}. Für Credits gelten unsere ${link("/terms", "Nutzungsbedingungen")}.`
            }
          ]
        }
      ],
      cta: { label: "App herunterladen und Credits kaufen →", route: "/download" }
    },

    terms: {
      title: "Nutzungsbedingungen | DeTars",
      description:
        "Bedingungen für die Nutzung der DeTars-App, der DeTars-Konten und -Credits, des Dienstes für offizielle Modelle und dieser Website.",
      kicker: "Rechtliches",
      h1: "Nutzungsbedingungen",
      doc: true,
      updated,
      notice: notice("/terms"),
      answer:
        "Diese Bedingungen regeln die Nutzung von DeTars. Mit Credits bezahlst du die Nutzung offizieller Modelle und anderer in Credits abgerechneter Funktionen in der App im Voraus. Credits haben keinen Barwert; eine etwaige Gültigkeitsdauer wird beim Kauf angezeigt. Käufe sind grundsätzlich endgültig. Paddle wickelt Zahlungen als Merchant of Record ab. Die Dienste und KI-Ausgaben werden im jeweiligen Istzustand bereitgestellt. Es gilt das Recht Singapurs. Streitigkeiten werden in einem Schiedsverfahren in Singapur entschieden.",
      sections: [
        {
          h2: "1. Vereinbarung",
          id: "agreement",
          blocks: [
            {
              type: "p",
              html: "Diese Nutzungsbedingungen („Bedingungen“) sind eine Vereinbarung zwischen dir und DeTars („DeTars“, „wir“, „uns“). Sie regeln deinen Zugriff auf die DeTars-App, DeTars-Konten, DeTars-Credits, den Dienst für offizielle Modelle und diese Website (zusammen „Dienste“) sowie deren Nutzung."
            },
            {
              type: "p",
              html: "Indem du auf die Dienste zugreifst oder sie nutzt, stimmst du diesen Bedingungen zu. Andernfalls darfst du weder auf die Dienste zugreifen noch sie nutzen."
            }
          ]
        },
        {
          h2: "2. Die Dienste",
          blocks: [
            {
              type: "p",
              html:
                "DeTars ist ein KI-Assistent für den Desktop, der auf deinem Computer läuft. Mit eigenen API-Schlüsseln von über 20 Modellanbietern verlangen wir für die Nutzung nichts. Für die Nutzung der Anbieter gilt deine jeweilige Vereinbarung mit ihnen. Alternativ kannst du DeTars-Credits kaufen, um die offiziellen Modelle in der App ohne eigene Schlüssel zu nutzen."
            },
            {
              type: "p",
              html:
                "Beschäftigt eine Organisation einschließlich verbundener Unternehmen mehr als 28 Personen oder hat sie im letzten Geschäftsjahr mehr als 880.000 USD Umsatz erzielt, ist für die Nutzung der DeTars-App durch sie oder in ihrem Auftrag eine kostenpflichtige gewerbliche Lizenz von DeTars erforderlich. DeTars beurteilt nach vernünftigem Ermessen, ob diese Schwellen überschritten sind und was als Umsatz zählt. Frag uns im Zweifel. Bis DeTars auf dieser Website oder in der App offiziell bekannt gibt, dass die Lizenz erhältlich ist, dürfen solche Organisationen die App kostenlos nutzen. Ab der Bekanntgabe gilt eine Übergangsfrist von 188 Tagen, in der die Nutzung weiterhin kostenlos ist. Danach ist für die weitere Nutzung eine gewerbliche Lizenz nötig. Organisationen, die erst nach der Bekanntgabe eine Schwelle überschreiten, etwa durch eine Übernahme, erhalten eine angemessene Frist für den Lizenzerwerb. Die private, nicht berufliche Nutzung durch Einzelpersonen bleibt unberührt. Kostenlose Nutzung meint hier nur die Lizenz zur Nutzung der App. DeTars-Credits, offizielle Modelldienste, kostenpflichtige Packs, Funktionen und sonstige kostenpflichtige Dienste werden separat zu ihren jeweiligen Preisen und Bedingungen abgerechnet. Für die App gilt außerdem die darin enthaltene Lizenzvereinbarung."
            },
            {
              type: "p",
              html:
                "Bestimmte Packs und Funktionen können wir gegen Entgelt als Abo, Einmalkauf oder gegen Credits anbieten. Umfang, Preis und etwaige Verlängerungsbedingungen siehst du vor dem Kauf. Abos verlängern sich automatisch bis zur Kündigung. Diese wird zum Ende des laufenden Abrechnungszeitraums wirksam. Wir können Packs und kostenpflichtige Funktionen nach eigenem Ermessen ändern oder einstellen. Nach einem Einmalkauf darfst du das Pack nutzen, solange wir es anbieten."
            }
          ]
        },
        {
          h2: "3. Voraussetzungen und Konten",
          id: "account",
          blocks: [
            {
              type: "list",
              items: [
                "Du musst mindestens 16 Jahre alt sein. Die Dienste richten sich nicht an Kinder.",
                "Die Anmeldung erfolgt mit Google über unseren Identitätsdienst Auth0 (Okta). Für Kauf und Nutzung von Credits ist ein Konto nötig.",
                "Deine Angaben uns gegenüber müssen korrekt sein, auch bei der Kontoerstellung und Kontaktaufnahme.",
                "Du bist für alle Aktivitäten in deinem DeTars-Konto und für die Sicherheit deines Google-Kontos verantwortlich."
              ]
            }
          ]
        },
        {
          h2: "4. DeTars-Credits",
          id: "credits",
          blocks: [
            {
              type: "list",
              items: [
                `Credits gibt es in Paketen. 1 USD = ${CREDITS_PER_USD} Credits. Die aktuellen Pakete findest du auf der ${link("/pricing", "Preisseite")}.`,
                "Credits dienen (a) zur Nutzung offizieller DeTars-Modelle, abgerechnet pro Anfrage nach Tokenverbrauch mit Kostenanzeige in der App, und (b) zur Bezahlung weiterer in Credits angebotener Funktionen und Dienste, etwa Aufgaben zum Festpreis oder Paketen mit vereinbarten Arbeitsergebnissen, soweit verfügbar.",
                "Es gilt der in der App für die jeweilige Funktion angezeigte Tarif. Bei Abrechnung nach tatsächlichem Aufwand statt zum Festpreis steht der Endbetrag unter Umständen erst nach Abschluss der Aufgabe fest.",
                "Verbrauchte Credits werden grundsätzlich nicht gutgeschrieben, auch wenn das Ergebnis nicht deinen Erwartungen entspricht oder du den Aufgabenumfang änderst. Wir können Credits nach eigenem Ermessen wieder gutschreiben, etwa wenn eine Aufgabe wegen eines Fehlers auf unserer Seite scheitert.",
                "Wir können Credit-Pakete, Preise, offizielle Modelle und ihre Tarife sowie in Credits abgerechnete Funktionen und deren Preise jederzeit nach eigenem Ermessen ändern. Bereits abgeschlossene Anfragen und Aufgaben bleiben unberührt.",
                "Credits dürfen nur innerhalb der Dienste verwendet werden.",
                "Credits sind kein Geld und haben keinen Barwert. Sie sind an dein DeTars-Konto gebunden und können nicht ausgezahlt, übertragen, weiterverkauft oder umgetauscht werden.",
                "Eine etwaige Gültigkeitsdauer wird beim Kauf angezeigt. Wir können die Regeln für Credits nach eigenem Ermessen ändern, ohne die Gültigkeit bereits erworbener Credits zu verkürzen."
              ]
            }
          ]
        },
        {
          h2: "5. Zahlungen",
          id: "payments",
          blocks: [
            {
              type: "list",
              items: [
                "Paddle.com ist bei allen Käufen Merchant of Record und Wiederverkäufer. Paddle verarbeitet Zahlungen und kümmert sich um Verkaufs- und Mehrwertsteuer, Rechnungen und Erstattungen.",
                `Neben diesen Bedingungen gelten für jeden Kauf die ${buyerTerms}.`,
                "Preise sind in US-Dollar angegeben und enthalten die anfallende Verkaufs- oder Mehrwertsteuer, die Paddle beim Bezahlen berechnet.",
                "Du startest den Kauf in der DeTars-App, die die Zahlungsseite von Paddle öffnet. Deine vollständige Kartennummer sehen und speichern wir nie.",
                "Wir können Käufe einschränken, etwa bei neuen Konten oder zur Betrugsprävention.",
                "Wir können Bestellungen nach eigenem Ermessen ablehnen oder stornieren, etwa bei Betrugsverdacht. Stornieren wir vor der Lieferung, wird die Zahlung erstattet."
              ]
            }
          ]
        },
        {
          h2: "6. Erstattungen und Rückbuchungen",
          id: "refunds",
          blocks: [
            {
              type: "p",
              html: `Alle Käufe sind endgültig und nicht erstattungsfähig, sofern nicht das Gesetz oder die ${buyerTerms} etwas anderes vorsehen. Erstattungen nach unserem Ermessen sind möglich; siehe ${link("/refund", "Erstattungsrichtlinie")}.`
            },
            {
              type: "p",
              html:
                "Wird eine Zahlung zurückgebucht oder anderweitig rückgängig gemacht, entfernen wir die zugehörigen Credits von deinem Konto. Wir können das Konto sperren und die Rückbuchung anfechten."
            }
          ]
        },
        {
          h2: "7. Zulässige Nutzung",
          id: "acceptable-use",
          intro: "Folgendes ist dir untersagt, auch als Versuch:",
          blocks: [
            {
              type: "list",
              items: [
                "über die Dienste rechtswidrige Inhalte erstellen, speichern oder verbreiten oder rechtswidrige Handlungen vornehmen;",
                "Gespräche anderer ohne die gesetzlich vorgeschriebene Information oder Einwilligung aufzeichnen, transkribieren oder analysieren;",
                "die Stimme einer Person ohne ihre Erlaubnis klonen oder nachahmen oder synthetische Sprache als echte Aussage dieser Person ausgeben;",
                "Zugang zu den offiziellen Modellen, unserer API oder deinem Konto weiterverkaufen oder teilen (Ausgaben für deine Arbeit oder deine Kunden zu nutzen ist kein Weiterverkauf des Zugangs);",
                "Anfrage-, Kauf- oder sonstige Nutzungsgrenzen umgehen;",
                "die Dienste angreifen, ausforschen, überlasten oder stören oder die Nutzung durch andere beeinträchtigen;",
                "den Dienst für offizielle Modelle zurückentwickeln oder seine Sicherheits- oder Authentifizierungsmaßnahmen umgehen;",
                "mit diesem Dienst KI-Modelle entwickeln, die mit den offiziellen Modellen konkurrieren;",
                "die Dienste entgegen den Nutzungsrichtlinien der Anbieter hinter den offiziellen Modellen verwenden."
              ]
            }
          ]
        },
        {
          h2: "8. Eingaben und Ausgaben",
          id: "content",
          blocks: [
            {
              type: "p",
              html:
                "„Eingaben“ sind deine über die Dienste übermittelten Prompts und sonstigen Inhalte. „Ausgaben“ sind die daraufhin erzeugten Inhalte."
            },
            {
              type: "list",
              items: [
                "Deine Rechte an Eingaben bleiben bestehen. Du erlaubst uns, Eingaben für die Bereitstellung der Dienste im nötigen Umfang zu verarbeiten und zu übertragen, etwa an den Modellanbieter, der die Antwort erzeugt.",
                "Im Verhältnis zwischen dir und DeTars übertragen wir dir sämtliche Rechte, Rechtstitel und Ansprüche an den Ausgaben, die uns möglicherweise zustehen.",
                "Du bist dafür verantwortlich, alle nötigen Rechte an deinen Eingaben zu haben, und trägst die Verantwortung für die Nutzung der Ausgaben.",
                "Ausgaben sind nicht unbedingt einmalig. Andere können ähnliche oder identische Ausgaben erhalten, auf die sich deine Rechte nicht erstrecken."
              ]
            }
          ]
        },
        {
          h2: "9. Rückmeldungen",
          blocks: [
            {
              type: "p",
              html:
                "Deine Rückmeldungen und Vorschläge zu den Diensten dürfen wir frei und für jeden Zweck nutzen, ohne dir gegenüber Verpflichtungen zu haben oder eine Vergütung zu schulden."
            }
          ]
        },
        {
          h2: "10. Dienste Dritter",
          blocks: [
            {
              type: "p",
              html:
                "Unsere Dienste arbeiten mit Diensten Dritter zusammen, darunter OpenRouter, die Anbieter hinter den offiziellen Modellen, Chat-Apps wie Telegram und Anbieter, deren API-Schlüssel du selbst verwendest. Es gelten deren eigene Bedingungen und Richtlinien. Wir sind für Dienste Dritter, ihre Verfügbarkeit und ihre Inhalte nicht verantwortlich."
            }
          ]
        },
        {
          h2: "11. KI-Ausgaben und Aktionen des Agenten",
          blocks: [
            {
              type: "p",
              html:
                "KI-Modelle machen Fehler. Ausgaben können falsch, unvollständig oder veraltet sein. Du allein bist für ihre Verwendung verantwortlich. Prüfe wichtige Informationen unabhängig, bevor du dich darauf verlässt."
            },
            {
              type: "p",
              html:
                "DeTars kann auf deinem Computer handeln. Je nach erteilten Berechtigungen kann es Dateien lesen, erstellen, ändern oder löschen, Befehle ausführen und Nachrichten oder Daten an andere Apps und Dienste senden. Du bestimmst den Zugriff, prüfst wichtige Aktionen und sorgst für Sicherungskopien wichtiger Daten. Soweit gesetzlich zulässig, haftet DeTars nicht für Verluste oder Schäden aus Handlungen innerhalb der von dir erteilten Berechtigungen."
            },
            {
              type: "p",
              html:
                "Das Aktien-Pack liefert nur Informationen und Aufzeichnungen, keine Anlageberatung. Das Haustier-Pack stellt keine Diagnosen und ersetzt keine zugelassene Tierärztin und keinen zugelassenen Tierarzt."
            }
          ]
        },
        {
          h2: "12. Datenschutz",
          blocks: [
            {
              type: "p",
              html: `Unsere ${link("/privacy", "Datenschutzerklärung")} erläutert, wie wir im Zusammenhang mit den Diensten personenbezogene Daten erheben, verwenden und weitergeben.`
            }
          ]
        },
        {
          h2: "13. Änderungen der Dienste",
          blocks: [
            {
              type: "p",
              html:
                "Wir können jeden Teil der Dienste, einschließlich Funktionen, Packs, offizieller Modelle und ihrer Tarife, jederzeit nach eigenem Ermessen ändern, aussetzen oder einstellen."
            }
          ]
        },
        {
          h2: "14. Sperrung und Beendigung",
          id: "suspension",
          blocks: [
            {
              type: "p",
              html:
                "Wir können deinen Zugang ganz oder teilweise jederzeit mit oder ohne Vorankündigung sperren oder beenden, wenn wir von einem Verstoß gegen diese Bedingungen oder die Nutzungsrichtlinien der Anbieter hinter den offiziellen Modellen ausgehen, bei Betrug, Missbrauch oder Rückbuchungen, zur Erfüllung gesetzlicher Pflichten oder zum Schutz der Dienste oder anderer Nutzer."
            },
            {
              type: "p",
              html:
                "Beenden wir dein Konto wegen eines Verstoßes gegen diese Bedingungen, verfallen ungenutzte Credits, soweit gesetzlich zulässig."
            },
            {
              type: "p",
              html: `Du kannst die Nutzung jederzeit einstellen. Zur Kontolöschung schreibe an ${mailto}.`
            },
            {
              type: "p",
              html:
                "Bestimmungen, die ihrer Natur nach fortgelten sollen, bleiben wirksam, insbesondere zu Erstattungen, Eingaben und Ausgaben, Gewährleistungsausschluss, Haftungsbeschränkung, Freistellung und anwendbarem Recht."
            }
          ]
        },
        {
          h2: "15. Gewährleistungsausschluss",
          id: "disclaimer",
          blocks: [
            {
              type: "p",
              html: caps(
                "Soweit gesetzlich zulässig, stellen wir die Dienste und alle Ausgaben im Istzustand und nach Verfügbarkeit bereit, ohne ausdrückliche, stillschweigende oder gesetzliche Gewährleistungen. DeTars schließt jede Gewährleistung aus, insbesondere für Marktgängigkeit, Eignung für einen bestimmten Zweck, Freiheit von Rechtsverletzungen, Richtigkeit sowie unterbrechungs- oder fehlerfreien Betrieb."
              )
            }
          ]
        },
        {
          h2: "16. Haftungsbeschränkung",
          id: "liability",
          blocks: [
            {
              type: "p",
              html: caps(
                "Soweit gesetzlich zulässig, haftet DeTars in keinem Fall für mittelbare, zufällige, besondere oder Folgeschäden, Strafschadensersatz oder den Verlust von Gewinn, Daten oder Geschäftswert aus oder im Zusammenhang mit den Diensten oder diesen Bedingungen. Dies gilt unabhängig von Ursache und Haftungsgrund, selbst wenn DeTars auf die Möglichkeit solcher Schäden hingewiesen wurde."
              )
            },
            {
              type: "p",
              html: caps(
                "Soweit gesetzlich zulässig, ist die Gesamthaftung von DeTars für alle Ansprüche aus oder im Zusammenhang mit den Diensten oder diesen Bedingungen auf den höheren der folgenden Beträge begrenzt: (a) deine Zahlungen für die Dienste, auch über Paddle, in den sechs Monaten vor dem anspruchsbegründenden Ereignis oder (b) 100 USD."
              )
            },
            {
              type: "p",
              html:
                "Gesetzlich nicht ausschließbare oder nicht beschränkbare Haftung bleibt unberührt. Deine Verbraucherrechte nach dem Recht deines Wohnsitzlandes bleiben gewahrt."
            }
          ]
        },
        {
          h2: "17. Freistellung",
          blocks: [
            {
              type: "p",
              html:
                "Soweit gesetzlich zulässig, stellst du DeTars von allen Ansprüchen, Verlusten, Verbindlichkeiten, Schäden, Kosten und Aufwendungen (einschließlich angemessener Rechtsverfolgungskosten) frei und hältst DeTars schadlos, wenn sie aus oder im Zusammenhang mit deinem Verstoß gegen diese Bedingungen, deinem Missbrauch der Dienste, deinen Eingaben oder deiner Verletzung von Gesetzen oder Rechten Dritter entstehen."
            }
          ]
        },
        {
          h2: "18. Anwendbares Recht und Streitigkeiten",
          id: "governing-law",
          blocks: [
            {
              type: "p",
              html:
                "Diese Bedingungen und alle Streitigkeiten oder Ansprüche aus oder im Zusammenhang mit ihnen oder den Diensten unterliegen dem Recht Singapurs unter Ausschluss seines Kollisionsrechts. Sie werden durch ein Schiedsverfahren in Singapur entschieden, das vom Singapore International Arbitration Centre (SIAC) nach seiner bei Verfahrensbeginn geltenden Schiedsordnung verwaltet wird. Verfahrenssprache ist Englisch, der Schiedsspruch ist endgültig. DeTars kann weiterhin bei jedem zuständigen Gericht Unterlassungsverfügungen oder andere vorläufige Maßnahmen beantragen, um Verletzungen seines geistigen Eigentums zu stoppen."
            },
            {
              type: "p",
              html: `Bevor du Ansprüche geltend machst, verpflichtest du dich, uns unter ${mailto} zu kontaktieren und 30 Tage lang eine informelle Beilegung zu versuchen.`
            },
            {
              type: "p",
              html:
                "Als Verbraucher behältst du den Schutz zwingender Vorschriften deines Wohnsitzlandes und das Recht, dort vor Gericht zu gehen, soweit dir dieses Recht gesetzlich zusteht."
            }
          ]
        },
        {
          h2: "19. Höhere Gewalt",
          blocks: [
            {
              type: "p",
              html:
                "Wir haften nicht für Verzögerungen oder Nichterfüllung durch Ereignisse außerhalb unserer zumutbaren Kontrolle, darunter Naturkatastrophen, Epidemien, Krieg, Terrorismus, Unruhen, Arbeitskämpfe, staatliche Maßnahmen, Cyberangriffe und Ausfälle des Internets, der Versorgung, von Hosting- oder Modellanbietern."
            }
          ]
        },
        {
          h2: "20. Allgemeines",
          blocks: [
            {
              type: "list",
              items: [
                `<b>Vollständige Vereinbarung.</b> Diese Bedingungen, unsere ${link("/privacy", "Datenschutzerklärung")}, unsere ${link("/refund", "Erstattungsrichtlinie")}, die Lizenzvereinbarung in der App und bei Käufen die ${buyerTerms} bilden die gesamte Vereinbarung zwischen dir und DeTars zu den Diensten.`,
                "<b>Teilunwirksamkeit.</b> Ungültige oder undurchsetzbare Bestimmungen werden im höchstmöglichen zulässigen Umfang durchgesetzt. Die übrigen bleiben uneingeschränkt wirksam.",
                "<b>Kein Verzicht.</b> Setzen wir eine Bestimmung nicht durch, verzichten wir nicht auf die spätere Durchsetzung.",
                "<b>Übertragung.</b> Wir dürfen diese Bedingungen ganz oder teilweise ohne deine Zustimmung abtreten oder übertragen. Du benötigst dafür unsere vorherige schriftliche Zustimmung.",
                "<b>Sprache.</b> Diese Bedingungen sind auf Englisch verfasst. Bei Widersprüchen zwischen einer Übersetzung und der englischen Fassung geht die englische Fassung vor."
              ]
            }
          ]
        },
        {
          h2: "21. Änderungen dieser Bedingungen",
          blocks: [
            {
              type: "p",
              html:
                "Wir können diese Bedingungen gelegentlich nach eigenem Ermessen ändern. Die neue Fassung veröffentlichen wir hier mit aktualisiertem Datum oben auf der Seite. Bei wesentlichen Änderungen informieren wir dich auf angemessenem Weg, etwa per E-Mail oder in der App. Nutzt du die Dienste nach Inkrafttreten weiter, akzeptierst du die neuen Bedingungen."
            }
          ]
        },
        {
          h2: "22. Kontakt",
          blocks: [{ type: "p", html: `Fragen zu diesen Bedingungen kannst du an ${mailto} richten.` }]
        }
      ]
    },

    privacy: privacyDe(href),

    refund: {
      title: "Erstattungsrichtlinie | DeTars",
      description:
        "Käufe bei DeTars sind endgültig und nicht erstattungsfähig, sofern nicht das Gesetz oder die Kaufbedingungen von Paddle etwas anderes verlangen. Erstattungen nach unserem Ermessen bleiben möglich.",
      kicker: "Rechtliches",
      h1: "Erstattungsrichtlinie",
      doc: true,
      updated,
      notice: notice("/refund"),
      answer: `Alle Käufe sind endgültig und nicht erstattungsfähig, außer das Gesetz oder die Kaufbedingungen von Paddle schreiben etwas anderes vor. Ist etwas schiefgegangen, sende die E-Mail-Adresse deines Kontos und die Bestellnummer an ${mailto}. Wir können nach eigenem Ermessen eine Erstattung gewähren.`,
      sections: [
        {
          h2: "1. Grundsatz",
          blocks: [
            {
              type: "p",
              html: `Alle Käufe einschließlich Credit-Paketen, Pack-Abos und Einmalkäufen sind endgültig und nicht erstattungsfähig, sofern nicht das Gesetz oder die ${buyerTerms} etwas anderes verlangen. Eine Kündigung verhindert zukünftige Verlängerungen, erstattet aber nicht den laufenden Abrechnungszeitraum.`
            }
          ]
        },
        {
          h2: "2. Erstattungen nach Ermessen",
          blocks: [
            {
              type: "p",
              html:
                "Wir können auch in anderen Fällen nach eigenem Ermessen Zahlungen erstatten oder Credits wieder gutschreiben. Daraus entsteht keine Verpflichtung, in anderen Fällen ebenso zu verfahren."
            }
          ]
        },
        {
          h2: "3. Erstattung beantragen",
          blocks: [
            {
              type: "p",
              html: `Sende die E-Mail-Adresse deines DeTars-Kontos und die Bestellnummer oder deinen Paddle-Beleg an ${mailto}. Über den Link in der Beleg-E-Mail kannst du dich auch direkt an Paddle wenden.`
            }
          ]
        },
        {
          h2: "4. Ablauf einer Erstattung",
          blocks: [
            {
              type: "p",
              html:
                "Genehmigte Erstattungen erfolgen über unseren verantwortlichen Verkäufer Paddle auf das ursprüngliche Zahlungsmittel. Die erstatteten Credits oder der Kauf werden aus deinem Konto entfernt. Wann das Geld eintrifft, hängt von deiner Bank oder deinem Kartenanbieter ab."
            }
          ]
        },
        {
          h2: "5. Rückbuchungen",
          blocks: [
            {
              type: "p",
              html:
                "Bitte kontaktiere uns bei Problemen, bevor du eine Zahlung bei der Bank oder dem Kartenanbieter beanstandest. Bei Rückbuchung oder sonstiger Rückabwicklung entfernen wir die zugehörigen Credits oder den Kauf aus deinem Konto. Wir können das Konto sperren und die Rückbuchung anfechten."
            }
          ]
        },
        {
          h2: "6. Deine gesetzlichen Rechte",
          blocks: [
            {
              type: "p",
              html: `Deine gesetzlichen Verbraucherrechte im Wohnsitzland bleiben unberührt. Für Käufe gelten allgemein unsere ${link("/terms", "Nutzungsbedingungen")}.`
            }
          ]
        },
        {
          h2: "7. Kontakt",
          blocks: [
            {
              type: "p",
              html: `Fragen zu dieser Richtlinie kannst du an ${mailto} senden. Nenne bitte deine Bestellnummer, damit wir den Kauf finden können.`
            }
          ]
        }
      ]
    }
  };
}
