---
locale: "de"
section: "switch"
slug: "built-with-detars"
title: "Wie entwickeln wir DeTars mit DeTars?"
seoTitle: "Wie entwickeln wir DeTars mit DeTars? Warum neben Claude Code und Codex noch DeTars"
description: "Kontrollrunde 387: Sitzungsdatei von 39,6 MB auf 2,8 MB, null langsame Schreibvorgänge in viereinhalb Stunden – und doch: noch nicht abhaken. Jemand hat daran gedacht."
order: 106
lane: "already"
teaser: "Was genau sollen wir ändern? Wer ändert es? Und woher wissen wir hinterher, dass die Änderung wirklich stimmt?"
---

Um 22:24 Uhr bekommen wir einen Bericht.

Darin steht: Ein bestimmtes Problem ist in den letzten viereinhalb Stunden kein einziges Mal aufgetreten.

Die KI, die ihn geschrieben hat, war gerade bei ihrer 387. Kontrollrunde.

Eigentlich zum Lachen. Wir haben uns einen ganzen Schwarm KIs auf den Rechner geholt, die für uns arbeiten – und jetzt brauchen wir noch eine KI, die nur darauf aufpasst, dass dieser Schwarm den Rechner nicht ausbremst.

## Es gibt doch schon Claude Code und Codex. Warum dann noch DeTars?

Bei der Entwicklung von DeTars arbeiten wir oft gleichzeitig mit Claude Code, Codex und anderen KI-Agenten.

Dabei ist uns etwas Interessantes aufgefallen.

Je besser KI programmieren kann, desto seltener ist das Schreiben von Code das, was die meiste Zeit frisst.

Die meiste Zeit kostet etwas anderes – die Entscheidung:

<p class="pull"><strong>Was genau sollen wir ändern? Wer ändert es? Und woher wissen wir hinterher, dass die Änderung wirklich stimmt?</strong></p>

### Ein echtes Problem: Nutzer sagen, die App „hängt“

Angenommen, du entwickelst eine Desktop-App.

Nutzer erzählen dir, dass sie manchmal ganz schön hängt.

Du könntest einfach Claude Code öffnen und es bitten, die Performance zu optimieren.

Aber das Problem kann an ganz unterschiedlichen Stellen liegen: beim Rendern der Oberfläche, beim Lesen und Schreiben auf der Festplatte, bei Hintergrundaufgaben, in der Datenbank – oder bei einem Vorgang, der nur bei der allerersten Nutzung ausgelöst wird.

Wenn du fünf Terminals gleichzeitig öffnest und fünf KIs getrennt ermitteln lässt, findest du die Antwort vielleicht tatsächlich schneller.

Nur hast du dann auch fünf Untersuchungsberichte, die sich ständig aktualisieren.

Zwei der KIs ändern womöglich gerade denselben Code.

Und was eine weitere gefunden hat, könnte genau erklären, was die übrigen drei beobachtet haben.

Wer bringt das alles zusammen?

### Jede KI macht das, was sie gut kann

In DeTars arbeiten wir selbst oft so:

- Claude Code Opus übernimmt die Rolle des [technischen Leiters](/de/packs/coding/): das Problem verstehen, die eigentliche Ursache bestimmen, die technische Richtung festlegen.
- Ein GPT-Modell übernimmt die konkrete Umsetzung, die Tests und das Sammeln von Belegen.
- Eine weitere, unabhängige KI prüft, ob die Änderung am eigentlichen Problem vorbeigeht.
- Der [Stabschef](/de/ai-team/) behält Abhängigkeiten und Konflikte zwischen den Aufgaben im Blick – und die finale Auslieferung.

Das ist keine feste Rangliste der Modelle und auch keine Arbeitsteilung, an die man sich halten muss.

Du kannst nach deiner eigenen Erfahrung, deinem Abo-Kontingent und den Anforderungen der Aufgabe entscheiden, wer wofür zuständig ist.

Wichtig ist: **Sie können im selben Arbeitssystem zusammenarbeiten – und du musst nicht derjenige sein, der unentwegt zwischen Terminals hin und her kopiert.**

### Der Code ist geschrieben. Wie weit ist das Problem noch von seiner Lösung entfernt?

Zurück zu dem Bericht.

DeTars muss sich an viele laufende Arbeiten erinnern. Zum Beispiel daran, wie weit ein KI-Kollege beim Lesen eines sehr langen Dokuments gekommen ist und wo er beim nächsten Mal weiterlesen soll.

Früher lagen manche dieser Lesezeichen mit in derselben Sitzungsdatei. Die Datei wurde immer größer, und selbst eine kleine Aktualisierung dauerte manchmal ewig.

Wir haben den Teil, der so viel Platz braucht, getrennt abgelegt und ungenutzte Sitzungsverknüpfungen aufgeräumt. Die Tests in der Entwicklungsumgebung liefen deutlich schneller.

Aber der Rechner, der uns am meisten interessiert, ist der Mac, auf dem wir jeden Tag DeTars entwickeln. Darauf stapeln sich Monate echter Projekte und Dutzende halb erledigte Aufgaben, und von Standardnutzung kann keine Rede sein. Der hängt nicht aus reiner Höflichkeit zweimal weniger, bloß weil die Tests grün sind.

Um 17:52 Uhr bekam dieser Mac DeTars 1.3.0.

Viereinhalb Stunden später prüfte die KI, die für die Kontrollrunden zuständig ist, welche Version auf diesem Rechner tatsächlich lief, und bestätigte, dass die Änderungen wirklich angekommen waren. Dann lieferte sie diese Zahlen:

- Die Sitzungsdatei schrumpfte von 39,6 MB auf 2,8 MB.
- In den drei sechsstündigen Beobachtungszeiträumen vor dem Update wurden 68, 18 und 9 langsame Schreibvorgänge gezählt.
- In den ersten viereinhalb Stunden nach dem Update: 0.

Am liebsten mochten wir aber, was der Bericht danach sagte: **Das Problem bitte noch nicht abhaken.**

Heute Abend war nicht viel los. Und ein anderes Szenario, bei dem der Hintergrunddienst einmal 15 Sekunden stehen geblieben war, ist auch noch nicht wieder vorgekommen. Wenn auf dem Rechner wirklich Betrieb herrscht, wird noch einmal nachgesehen.

### Du kannst das Terminal schließen – das Problem bleibt trotzdem auf jemandes Liste

Wenn es nur darum geht, ein Stück Code zu ändern, arbeiten auch wir gern im Terminal mit Claude Code oder Codex.

Aber zwischen dem ersten Ruckeln, der Ursachensuche, der Codeänderung, dem Warten auf die neue Version und dem Warten auf einen wirklich vollen Abend können mehrere Tage liegen. Du bist längst mit zehn anderen Dingen beschäftigt.

In DeTars übergeben wir das fortlaufende Beobachten an eine Langzeitaufgabe. Sie wacht zur vereinbarten Zeit auf und macht dort weiter, wo sie beim letzten Mal aufgehört hat. Der Stabschef kann ihre Befunde mit der laufenden Entwicklung und Auslieferung verknüpfen – und wenn etwas auftaucht, um das wir uns kümmern sollten, meldet er sich bei uns.

Uns ist um 22:23 Uhr nicht plötzlich eingefallen: Wir sollten mal wieder nach dieser Datei sehen.

<p class="pull"><strong>Jemand hat daran gedacht.</strong></p>
