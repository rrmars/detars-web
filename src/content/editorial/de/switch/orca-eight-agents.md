---
locale: "de"
section: "switch"
slug: "orca-eight-agents"
title: "Warum ein viraler Orca-Praxisguide mit 46.000 Aufrufen das beste Argument für DeTars ist"
seoTitle: "Mit Orca 8 KIs steuern – und ab Woche zwei nur noch Feuer löschen? Orca vs. DeTars im Praxischeck | DeTars"
description: "Ein Orca-Power-User teilte auf X seinen 6-Schritte-Leitfaden für 8 KIs – und gab offen zu, ab Woche zwei fast täglich Brände gelöscht zu haben. Schaut man sich seine Hausregeln, manuellen Speicher-Bereinigungen und sein eigenes Plugin an, wird sofort klar, warum DeTars von Haus aus runder läuft."
order: 108
lane: "already"
teaser: "Alles, was sich selbst ein Orca-Profi erst mit acht Hausregeln, manuellem Gedächtnis-Aufräumen und eigenem Fortschritts-Plugin zusammenbauen musste, bringt DeTars ab Werk mit."
---

Vor ein paar Tagen ging auf X ein langer Praxisbericht zu Orca viral.

Der Creator 数字生命king (`@shjinjn14110`) erklärte darin Schritt für Schritt, wie er mit Orca acht KIs gleichzeitig im Arbeitsalltag steuert. Der Beitrag knackte in kürzester Zeit 46.000 Aufrufe ([Originalbeitrag](https://x.com/shjinjn14110/status/2133866896998994408)), und im begleitenden 15-minütigen Tutorial-Video erwähnte er, dass selbst der Orca-Gründer persönlich ein Like für sein Setup dagelassen hat.

Fair bleiben: Das ist kein Theoretiker-Urteil vom Schreibtisch aus und auch kein Anfänger, der an der Installation scheitert. Der Autor nutzt Orca tatsächlich produktiv für Kurzvideo-Formate, lange Artikel, Kundendaten und Skript-Entwicklung – und ging so weit, ein eigenes Plugin zu programmieren und im [offiziellen Orca-Community-Plugin-Verzeichnis](https://orca.dev/plugins/kingkk469/orca-cloud-progress) zu veröffentlichen, damit sein Workflow überhaupt zusammenhält.

Genau deshalb trifft das offene Geständnis gleich zu Beginn seines Beitrags so ins Schwarze:

> **„Die erste Woche lebte vom Reiz des Neuen. Ab der zweiten Woche war ich fast täglich im Feuerlösch-Modus: Alles wurde immer langsamer, Tokens verbrannten scheinbar aus dem Nichts, eine geänderte Regel ließ die Bots gegeneinander arbeiten – und bei vielen parallelen Aufgaben wusste ich irgendwann gar nicht mehr, wer gerade feststeckt.“**

Liest man seinen 6-Schritte-Plan und schaut sich das Walkthrough-Video genauer an, fällt etwas ziemlich Ironisches auf:

**Ausgerechnet dieser virale Leitfaden, der eigentlich zeigen sollte, wie stark Orca ist, liefert das schlagendste Argument dafür, warum es sich mit DeTars deutlich entspannter arbeitet.**

---

## Fünf Schichten „Organisationsstruktur“, die er für Orca von Hand nachbauen musste

Legt man seine Feuerlösch-Checkliste aus Beitrag und Video nebeneinander, wird schnell klar: Mehr als die Hälfte seiner Energie floss darin, Orca per **Prompt-Disziplin, manueller Fenstertrennung und selbst gebauten Plugins** eine Organisationsstruktur nachzurüsten, die das Tool von Haus aus nicht mitbringt.

### 1. „Alles wird langsamer, Tokens verbrennen“ → Strenge Trennung von „Konferenzraum vs. Werkstatt“ plus handgeschriebene Übergabekarten

Das Natürlichste für jeden Orca-Einsteiger ist es, einfach in dem Bot weiterzuarbeiten, der einen schon am besten kennt. Genau davor warnt der Autor sofort: Sobald in einem Bot echte Schwerstarbeit läuft, bläht sich der Kontext binnen zwei Tagen auf, Antworten kriechen im Schneckentempo, und jede Nachricht liest die gesamte Historie neu ein – bis die Token-Rechnung explodiert.

Also legst du zuerst einen leeren „Master-Control“-Bot an und zwingst ihn mit einem langen System-Prompt dazu, nur die Richtung vorzugeben, Aufgaben weiterzureichen und danach bloß noch „verschickt“ zu antworten – während jede echte Aufgabe in einem frischen Projektfenster startet. Dauert ein Job länger, muss der Bot zusätzlich eine höchstens 25 Zeilen lange Fortschrittskarte schreiben, damit **du selbst von Hand ein neues Fenster öffnest und den Staffelstab übergibst**.

**Bei DeTars:**  
Der [**Stabschef**](/de/ai-team/), der das große Ganze im Blick behält, und die einzelnen Cowork-Aufgaben mit ihrem jeweiligen Verantwortlichen (Director) sind ab Werk getrennt – als Architektur der Software, nicht als mündliche Prompt-Disziplin, bei der du hoffen musst, dass die KI sie nicht vergisst.  
Noch entscheidender bei langen Projekten: DeTars beherrscht Kontextkomprimierung und modellübergreifendes Weiterarbeiten nativ. Selbst wenn eine große Aufgabe tagelang läuft und über 900.000 Tokens ansammelt, kannst du mittendrin auf ein Modell mit deutlich kleinerem Kontextfenster wechseln und nahtlos weitermachen – ohne 25-Zeilen-Übergabekarten und ohne manuelles Fensterwechseln.

### 2. „Eine neue Regel, und die Bots arbeiten gegeneinander“ → Eingebautes Gedächtnis abschalten und jede Woche von Hand ausmisten

Nach eigenen Tests gibt der Autor einen sehr klaren Rat: **Schalte Orcas nächtliche automatische Speicher-Sortierung aus** – denn das native Gedächtnis sammelt allen möglichen Alltagskram ein und vermüllt in kürzester Zeit.

Seine Lösung: Er baut sich daneben ein dreistufiges LLM-Wiki auf, mistet es jede Woche manuell aus und bündelt alle roten Linien, Stilvorgaben und Benennungsregeln in einem einzigen „Gesamtregelwerk“, damit eine Änderung an einer Stelle nicht dazu führt, dass fünf andere Bots plötzlich dagegenarbeiten.

**Bei DeTars:**  
Deine Notizen und dein Langzeitgedächtnis bleiben lokal auf deiner eigenen Festplatte (Notizen sind schlichte Markdown-Dateien), gehen bei einem Modellwechsel nicht verloren und stehen über verschiedene Arbeitsbereiche hinweg gemeinsam zur Verfügung – du musst denselben Kontext und dieselben Leitplanken also nicht mühsam in acht Fenster einzeln synchronisieren. Wenn du Cloud-Modelle nutzt, gehen nur die für die aktuelle Aufgabe nötigen Eingaben an den jeweiligen Anbieter; dein gewachsener Arbeitskontext bleibt in deiner Hand.  
Zudem prüft der Stabschef regelmäßig, was sich das System gemerkt hat: Ist etwas schief abgespeichert oder hast du deine Meinung geändert, reicht ein kurzer Satz – ohne erst das eingebaute Gedächtnis abzuschalten und alles selbst neu zu erfinden.

### 3. „Bei vielen Aufgaben weiß ich nicht mehr, wer feststeckt“ → Abgebrochene Übergaben zwingen zum eigenen Plugin

Das ist die ehrlichste Stelle im gesamten Tutorial.

Im Video benennt der Autor eine harte Schwachstelle von Orca: Sobald zwei Agenten zusammenarbeiten – etwa wenn Antigravity den Plan ausarbeitet und die Umsetzung an Codex übergibt –, **hast du im ursprünglichen Chat keine Ahnung, wie weit Codex ist, ob er festhängt oder ob er längst fertig ist.** Im Handumdrehen geht etwas unter, und die mühsam gebaute Automatisierung fällt wieder in den Modus „ich spiele selbst Disponent und suche mir über zehn Fenster den Status zusammen“ zurück.

Sein Ausweg? Er entwickelt kurzerhand ein eigenes Fortschritts-Plugin als Open Source ([Cloud Task Progress / `orca-cloud-progress`](https://orca.dev/plugins/kingkk469/orca-cloud-progress)), um Aufgabenstatus, Laufzeiten, Blocker und Ergebnisvorschauen in eine eigene Übersicht zu zwingen.

Spannend wird es, wenn man im offiziellen Orca-Community-Verzeichnis direkt daneben schaut: Dort stehen `Ensemble` (verpackt mehrere Agenten in ein Team mit Leitung und gemeinsamem Taskboard) und `Review Board` (zieht offene Rückfragen zur Freigabe gesondert heraus). **Eine Welle Power-User nach der anderen schweißt sich auf Orca gerade selbst einen Director, ein Fortschrittsboard und einen Freigabe-Workflow drauf.**

**Bei DeTars:**  
Dein auf dem Rechner installiertes Claude Code, Codex und Antigravity lassen sich in DeTars genauso direkt einbinden – als Hauptmodell oder als „Kollegen“, an die du Arbeit delegierst.  
Der Unterschied: Übergaben laufen nicht im Blindflug. Jede Aufgabe hat ihren eigenen Verantwortlichen (Director), der größere Brocken selbst zerlegt, parallel an Kollegen verteilt, die Ergebnisse einsammelt und überprüft. Aufgabenübergreifend bündelt der Stabschef, wer gerade feststeckt, wo sich zwei Stränge in die Quere kommen und welche Entscheidung wirklich dich braucht.  
**Du solltest nicht erst zum Plugin-Entwickler werden müssen, nur um zu sehen, wo deine KIs gerade hängen.**

### 4. „Endlosschleife über Nacht frisst das Kontingent“ → Ein ganzes „Hausregelwerk“ als weiche Leitplanke per Prompt

Um explodierende Token-Rechnungen in den Griff zu bekommen, musste der Autor sämtliche Lehren aus seinen Pannen als festes Regelwerk in die Prompts kippen:

- Was ein Skript erledigen kann, macht niemals die KI;
- jede Aufgabe wird streng in vier Stufen von L0 bis L3 geschnitten;
- in Bots ist Dual-Model-Orchestrierung streng verboten, weil Cache-Misses sonst 100.000 Tokens ins Leere verbrennen;
- Befehls-Logs über 40 Zeilen werden erst lokal gespeichert und nur als 15-Zeilen-Zusammenfassung weitergegeben;
- nach drei Fehlversuchen in Folge ist sofort Schluss, damit keine unbeaufsichtigte Endlosschleife über Nacht das Kontingent leerzieht.

Jeder einzelne Punkt ist echtes Erfahrungswissen. Der Haken: **Hausregeln per Prompt bleiben immer weiche Leitplanken** – sobald ein langes Gespräch abdriftet, patzen Modelle trotzdem. Und jeder neue Nutzer muss diese acht eisernen Regeln erst auswendig lernen, kopieren und selbst feinjustieren, bevor überhaupt produktive Arbeit beginnt.

**Bei DeTars:**  
Kontextkomprimierung, Tool-Zuweisung, spezialisierte Abläufe und Fehlerbegrenzung stecken direkt im Fundament der Software – statt die Verantwortung fürs „KI-Ausbremsen“ als immer längere Prompt-Bibel beim Nutzer abzuladen.

### 5. Kurzvideos, Artikel und Kundendaten in einer Code-Werkbank → Lokaler Player und Vierfach-Splitscreen als Notlösung

Schaut man genau hin, was diese acht KIs den ganzen Tag über eigentlich tun, ist der kleinste Teil davon klassisches Programmieren: Kurzvideo-Serien, Artikel-Layout, Prüfung von Kundendaten, Skripte und Themenplanung.

Wer all das in einer Code-IDE wie Orca stemmt, muss lokal auf `127.0.0.1` erst einen eigenen Web-Player hochfahren, um ein Hochkant-Video zu prüfen, und den Bildschirm in drei oder vier Splitscreens ziehen, um Text und Schnitt gegeneinanderzulegen.

**Bei DeTars:**  
Für unterschiedliche Arbeitsfelder gibt es von Haus aus spezialisierte Anwendungen ([**Packs**](/de/packs/)):

- Tiefenrecherche mit belegten Quellen aus erster Hand übernimmt [**Recherche**](/de/packs/research/);
- Kurzvideos und Talking-Head-Clips entstehen in [**KI-Video**](/de/packs/ai-video/) und [**Videoschnitt**](/de/packs/talking-head/) – direkt nach Story, Text und Rhythmus, ganz ohne selbst gebastelten Lokal-Player;
- lange Artikel und Skripte feilst du Absatz für Absatz in [**Kreatives Schreiben**](/de/packs/creative-writing/);
- Kundentabellen und Geschäftsdaten landen direkt in [**Data Studio**](/de/packs/data-studio/) für filterbare Diagramme;
- echte Entwicklungsarbeit geht an [**Programmieren**](/de/packs/coding/), das sich ins Repository einliest, Änderungen umsetzt und selbst verifiziert.

Darunter laufen weiterhin genau die Modell-Abos, für die du ohnehin bezahlst. Wechselst du ins passende Pack, greift derselbe kluge Kopf direkt zu den richtigen Werkzeugen und der passenden Oberfläche – statt eine Code-Werkbank mühsam zur Content-Redaktion umzubauen.

---

## Und das Wichtigste für die meisten – kein neues Modell-Abo – funktioniert genauso

Ein Hauptgrund, warum viele bereit sind, ein bis zwei Wochen an Orca herumzuschrauben, ist simpel: Es zwingt dir kein weiteres Monatsabo auf, sondern nutzt die Abos, die ohnehin auf deinem Rechner laufen.

Bei DeTars gilt genau dasselbe:

- Lokal installierte und angemeldete **Claude Code**- und **Antigravity**-Zugänge bindet DeTars direkt als Hauptmodell ein;
- dein **ChatGPT-Konto (Codex-Kontingent)** lässt sich ebenso direkt verbinden;
- noch Guthaben bei anderen Anbietern? DeTars unterstützt **API-Keys von über 20 Modellanbietern**;
- **mit eigenem Abo oder API-Key ist DeTars kostenlos** – und wenn du keine Lust auf Key-Verwaltung hast, kannst du einfach offizielle DeTars-Credits kaufen und entspannt loslegen.

Und wenn du unterwegs bist, läuft es genauso weiter: Verbinde den Stabschef direkt mit dem Messenger, der bei dir ohnehin offen ist – **WeChat, Feishu, Telegram, Slack oder Discord**. Kommt dir unterwegs eine Idee, wirfst du kurz einen Satz rein, beantwortest bei Bedarf eine Rückfrage und bekommst das fertige Ergebnis direkt im Chat zurück.

---

## Klartext: Wer bei Orca bleiben sollte – und wer mit DeTars sofort aufatmet

Stellt man den Praxisbericht mit 46.000 Aufrufen neben diesen Vergleich, ist die Trennlinie zwischen beiden Tools glasklar:

**Bei Orca bleibst du genau richtig, wenn:**
- du gern bastelst – Wert auf **MIT-Open-Source** legst und Spaß daran hast, eigene Plugins zu schreiben, Dashboards umzubauen und dir dein Cockpit aus vier Splitscreens selbst zusammenzuzimmern;
- du zwingend auf **Linux** arbeitest (DeTars unterstützt derzeit macOS und Windows, noch kein Linux);
- du stark auf Orcas paralleles Git-Worktree-Rennen, zeilenweise Diff-Kommentare oder PR-Integration angewiesen bist.

**Probier DeTars aus, wenn es dir bei „ab der zweiten Woche fast täglich im Feuerlösch-Modus“ kurz kalt den Rücken herunterlief und du gedacht hast: *Ich will einfach meine Arbeit erledigt kriegen – nicht erst ein Diplom in KI-Organisationsdesign und Plugin-Entwicklung machen*:**
- Du willst keine „Konferenzraum vs. Werkstatt“-Regeln auswendig lernen und mitten in der Arbeit keine 25-Zeilen-Übergabekarten schreiben, um im neuen Fenster den Staffelstab weiterzureichen;
- du willst weder das eingebaute Gedächtnis abschalten und jede Woche von Hand ausmisten noch eine acht Punkte lange Prompt-Verfassung pflegen, damit Bots nicht gegeneinander arbeiten oder über Nacht dein Kontingent verbrennen;
- du willst nicht, dass Übergaben zwischen Modellen im Blindflug enden – und schon gar kein eigenes Plugin schreiben müssen, nur um den Fortschritt zu sehen;
- dein echter Arbeitsalltag mischt Recherche, Video, Schreiben, Daten und Code – und du willst ein KI-Team, bei dem **Stabschef, Fachrollen, gemeinsames Gedächtnis und echtes Reporting ab dem ersten Start sitzen**.

---

Orca stellt dir einen Rohbau samt Kiste voller Profi-Bohrmaschinen hin – in den richtigen Händen entsteht daraus etwas Beeindruckendes, vorausgesetzt du investierst zuerst zwei Wochen ins Feuerlöschen, Regeln-Aufstellen und Plugin-Zusammenschweißen.

Genau diese zwei Wochen will dir DeTars ersparen.

[DeTars herunterladen](/de/download/), deine bereits bezahlten Abos verbinden und direkt loslegen.
