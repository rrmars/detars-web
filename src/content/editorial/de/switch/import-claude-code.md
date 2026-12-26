---
locale: "de"
section: "switch"
slug: "import-claude-code"
title: "Du willst mit einem anderen Modell weiterarbeiten? Nimm deinen Claude-Code-Kontext mit wenigen Klicks in DeTars mit"
seoTitle: "Claude-Code-Kontext mit wenigen Klicks in DeTars importieren – Modell wechseln, ohne neu anzufangen | DeTars"
description: "Kein Kopieren von Chatverläufen, kein erneutes Erklären angefangener Arbeiten. Lass DeTars auf deinem Rechner nach Claude-Code-Sitzungen suchen, importiere Gespräche und Anhänge lokal, ohne die Originale anzutasten, und mach mit einem Modell deiner Wahl genau dort weiter, wo du aufgehört hast."
order: 109
lane: "already"
teaser: "Das Tool zu wechseln ist leicht. Schwierig ist es, das laufende Gespräch und den Stand deiner Aufgabe mitzunehmen. Jetzt reichen dafür ein paar Klicks."
---

Eines vorweg: Wir wollen dir Claude Code nicht ausreden.

Claude Code gehört zu den besten Programmierwerkzeugen, die es heute gibt. Wenn es zu deiner Arbeitsweise passt, bleib dabei. In DeTars kannst du Claude Code sogar mit deiner bestehenden Anmeldung direkt einbinden – als natives Modell oder als Kollegen, dem du Aufgaben überträgst.

Trotzdem haben uns Entwickler und kleine Softwareteams in den letzten Monaten immer wieder dieselbe praktische Frage gestellt:

**„Seit Wochen sammelt sich in Claude Code der Kontext für meine Aufgabe an. Jetzt ist mein Kontingent aufgebraucht, ich würde eine längere Arbeit gern mit DeepSeek oder GPT fortsetzen oder der Projektleitung ohne technischen Hintergrund den Fortschritt auf einer grafischen Oberfläche zeigen. Muss ich wirklich den ganzen Verlauf in einen leeren Chat kopieren und alles von vorn erklären?“**

Am Toolwechsel selbst liegt es nicht. Dein Quellcode liegt ohnehin in lokalen Ordnern und Git-Repositories. **Was dich an ein Tool bindet, ist die Sorge, bei einer laufenden Aufgabe den Gesprächsverlauf, bereits getroffene Entscheidungen und die zugehörigen Anhänge und Ergebnisse zu verlieren.**

Deshalb haben wir eine einfache Lösung direkt in DeTars eingebaut: **Mit wenigen Klicks holst du deine lokalen Claude-Code-Sitzungen nach DeTars und arbeitest sofort mit dem Modell deiner Wahl weiter.**

---

## So geht’s: vier Klicks, alles lokal

Ab Version 1.3.2 von DeTars für Mac musst du weder Migrationsskripte ausführen noch versteckte Verzeichnisse nach JSON-Dateien durchsuchen:

1. Öffne die Einstellungen und gehe zu **Claude-Aufgaben importieren**.
2. Klicke auf **Lokale Daten durchsuchen** oder, falls deine Daten woanders liegen, auf **Anderen Ordner wählen…**.
3. DeTars durchsucht die lokalen Ordner von **Claude Code CLI, Desktop Code und dem früheren Cowork**. Du siehst, wie viele Projekte und Aufgaben gefunden wurden und wie viel Speicherplatz Gesprächstexte, Anhänge und Ergebnisse belegen. Markiere, was du brauchst, oder klicke auf **Alle auswählen**.
4. Klicke auf **Import starten**, warte ein paar Sekunden und gehe mit **Öffnen** direkt in den Arbeitsbereich.

Der gesamte Import läuft auf deinem Rechner: **Nichts wird hochgeladen oder synchronisiert, und deine ursprünglichen Claude-Dateien bleiben völlig unangetastet.** Du kannst jederzeit zu Claude Code zurückkehren.

---

## Warum du mitten in der Aufgabe nahtlos weitermachen kannst

Die meisten Importfunktionen legen einfach ein statisches Markdown-Protokoll in einem Ordner ab. Den Kontext musst du einem neuen Chat trotzdem Stück für Stück wieder vermitteln. DeTars macht aus importierten Sitzungen Arbeitsbereiche, in denen du direkt weiterarbeiten kannst:

### 1. Dein Quellcode bleibt, wo er ist

Bei einem Softwareprojekt steckt der Großteil der Arbeit schon in deinem lokalen Projektverzeichnis und im Git-Repository. DeTars legt keine zweite Kopie von mehreren Gigabyte Quellcode auf deiner Festplatte an. Es lässt das Repository an Ort und Stelle, übernimmt den Gesprächsverlauf und kopiert nur die lokalen Anhänge und Ergebnisse der jeweiligen Aufgaben.

So müssen selbst bei einem langjährigen Projekt oft nur ein paar Megabyte an Anhängen kopiert werden. Der Import ist in Sekunden erledigt.

### 2. Automatisch einsortiert, ohne deinen Arbeitsbereich durcheinanderzubringen

DeTars legt für die importierten Sitzungen neue Projekte unter `From Claude` an und ordnet sie automatisch zu:

- **Codeprojekte mit lokalem Stammverzeichnis** öffnen sich im [Programmier-Pack](/de/packs/coding/). Dort kannst du gleich das Repository untersuchen, Code bearbeiten und Prüfungen ausführen.
- **Andere Sitzungen** öffnen sich in **Cowork** oder im eigenen Posteingang **Claude-Importe**, getrennt von deinen laufenden Aufgaben.

### 3. Auch nach einem Neustart durchsuchbar, beim nächsten Import nicht doppelt

Importierte Aufgaben sind keine schreibgeschützten Momentaufnahmen. Das ursprüngliche Gespräch bleibt innerhalb der Aufgabe vollständig erhalten und lässt sich auch nach dem Beenden und erneuten Öffnen von DeTars durchsuchen. DeTars merkt sich, was es schon importiert hat.

Du hast nächste Woche ein paar weitere Aufgaben in Claude Code erledigt? Klicke auf **Erneut durchsuchen** und importiere noch einmal. **Bereits importierte Aufgaben werden automatisch übersprungen.** So entstehen keine Duplikate.

### 4. Gespräch öffnen, Modell wechseln und weitermachen

Beim Vergleich von Tools, die mehrere Anbieter unterstützen, zählt vor allem eines: Bleiben beim Modellwechsel das Gespräch und der Stand der Aufgabe erhalten oder hat das neue Modell lediglich Zugriff auf dieselben Quelldateien?

Öffne ein importiertes Projekt in DeTars, wechsle zu **DeepSeek, ChatGPT (Codex-Kontingent), Gemini** oder einem der über 20 unterstützten API-Anbieter, den du angebunden hast, und sag einfach: „Mach da weiter, wo wir aufgehört haben.“ Das Modell liest das importierte Gespräch und die lokalen Dateikopien und setzt die Arbeit direkt fort.

Eine Grenze wollen wir klar benennen: **Kein Tool kann die verborgenen internen Gedankengänge eines Modells oder das serverseitige Gedächtnis des Anbieters auslesen.** Was DeTars zuverlässig übernimmt, ist alles, was auf deinem Rechner liegt: der tatsächliche Gesprächsverlauf, die lokalen Projektpfade, Anhänge und Ergebnisse. So kannst du die Aufgabe nahtlos fortsetzen. Und ab dann bleiben auch die neuen Erinnerungen und dein weiterer Arbeitsverlauf auf deiner eigenen Festplatte, statt an einen einzigen Anbieter gebunden zu sein.

---

## Erst der Anfang: Dein Kontext sollte mit dir umziehen

Noch einmal: Wir haben diese Funktion nicht entwickelt, um jemanden von Claude wegzulocken. Arbeit, Kontingente und Teams verändern sich. Wer dann frei zwischen Tools und Modellen wechseln will, braucht einen unkomplizierten Weg dafür. Genau den haben wir geschaffen.

Der Ein-Klick-Import aus Claude Code ist nur der Anfang. Wir arbeiten an **weiteren Umzügen per Klick und nahtlosen Übergaben zwischen KI-Tools**. Die Stunden, in denen du einer KI dein Projekt erklärt hast, sollen dir zugutekommen – egal, wo du als Nächstes arbeitest.

Du willst eine angefangene Claude-Code-Sitzung mitnehmen und mit einem anderen Modell fortsetzen?

[Lade DeTars herunter](/de/download/), öffne **Einstellungen → Claude-Aufgaben importieren** und mach genau dort weiter, wo du aufgehört hast.
