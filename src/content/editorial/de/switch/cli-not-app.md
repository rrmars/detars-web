---
locale: "de"
section: "switch"
slug: "cli-not-app"
title: "Nach dem Wirbel um Umber Finch: Claude Desktop runter, CLI behalten und mit DeTars weiterarbeiten"
seoTitle: "Claude ohne Claude Desktop nutzen: Claude Code CLI mit DeTars verbinden | DeTars"
description: "Seit in Claude Desktop ein aus der Ferne aktivierbarer Scanner entdeckt wurde, willst du die App loswerden? Mit Claude Code CLI und DeTars behältst du dein Abo, eine grafische Oberfläche und die freie Modellwahl."
order: 110
lane: "already"
teaser: "Du willst Claude Desktop deinstallieren, aber nicht den ganzen Tag im Terminal arbeiten? Behalte die CLI. DeTars bringt die grafische Oberfläche mit und speichert dein Projektwissen lokal."
---

Als `@WildVariable` das Installationspaket von Claude Desktop unter die Lupe nahm, kam ein Fund ans Licht, der auf X für Aufregung sorgte: `Umber Finch`, ein rund 256 KB großes, mit AES-256-GCM verschlüsseltes WebAssembly-Modul (WASM). Der Schlüssel lag nicht auf dem Rechner. Er kam von den Servern von Anthropic.

Das hieß: **Anthropic konnte den Scanner aus der Ferne ein- und ausschalten, ohne ein Update auszuliefern. In der App selbst gab es für dich keinen Schalter dafür.**

Im Offline-Test führte das Modul 153 Systemabfragen aus und erstellte einen Bericht mit 136 Feldern. Darin standen unter anderem TPM-Hardwareschlüssel, Angaben zu Mainboard und BIOS, lokale TCP-Ports, die auf Verbindungen warteten, Proxy-Einstellungen und Änderungen an der `hosts`-Datei. Das Modul zählte sogar, wie viele Tastatur- und Mausereignisse innerhalb von fünf Sekunden im App-Fenster anfielen.

Ein Mitglied des Anthropic-Teams erklärte, der Test habe sich gegen den Weiterverkauf von Konten gerichtet. Chatverläufe seien nicht gelesen worden, der Test sei beendet. Mit der stabilen Version `20.3155.2` für Windows und macOS entfernte Anthropic das Modul.

Eine Frage aus der Community bleibt:

> **Diesmal hat jemand ins Installationspaket geschaut und das Modul entdeckt. Und beim nächsten Mal?**

---

## Du wolltest das Modell. Brauchst du dafür auch die App des Anbieters?

Vermutlich hast du Claude Desktop installiert, weil du Aufgaben nach Projekten sortieren, Dateien in der Vorschau öffnen und Cowork nutzen wolltest. Wer will dafür schon den ganzen Tag Befehle ins Terminal tippen?

Der Fall zeigt aber auch einen Interessenkonflikt: **Wer das Modell anbietet und zugleich eine Desktop-App mit weitreichenden Zugriffsrechten kontrolliert, hat einen Anreiz, sie zur Missbrauchserkennung und für Telemetrie zu nutzen und dich ans eigene Ökosystem zu binden.**

Dabei ging ein entscheidendes Detail fast unter: **Bei der Untersuchung wurde `Umber Finch` in Claude Desktop gefunden. In der Claude Code CLI fand sich das Modul nicht.**

Bevor du aus Ärger dein Abo kündigst, gibt es also eine andere Möglichkeit:

<p class="pull"><strong>Deinstalliere Claude Desktop, behalte die schlanke Kommandozeilenversion von Claude Code und nutze DeTars als Desktop-Client.</strong></p>

---

## So arbeitest du mit CLI und DeTars

### 1. Nutze dein bezahltes Abo weiter

Von Claude brauchst du auf deinem Rechner nur die **Claude Code CLI**. Das Prinzip funktioniert auch mit den CLIs von **Codex** und **Antigravity**.

Verbinde die CLI, bei der du schon angemeldet bist, mit DeTars. Nutze sie als Zugang zu deinem Hauptmodell oder übertrage ihr einzelne Aufgaben wie einem Kollegen. **Mit deinem eigenen Abo oder API-Schlüssel nutzt du DeTars kostenlos.** Eine zweite Monatsgebühr fällt nicht an.

### 2. Hol vor der Deinstallation deine bisherigen Aufgaben mit vier Klicks rüber

In deinen Projektchats stecken Wochen an Arbeit, dazu kommen ältere, lokal gespeicherte Cowork-Aufgaben. Die musst du nicht einzeln kopieren.

Öffne in DeTars **Einstellungen → Claude-Aufgaben importieren**. Klicke auf **Lokale Daten durchsuchen**, wähle die gewünschten Projekte aus und klicke auf **Import starten**. [Hier findest du die Schritt-für-Schritt-Anleitung für Claude Code.](/de/switch/import-claude-code/)

Der Import läuft komplett auf deinem Rechner. **Nichts wird hochgeladen, die Originaldateien bleiben unangetastet.** Deine Repositorys bleiben, wo sie sind. Nach wenigen Sekunden hast du die Gespräche samt lokalen Anhängen in DeTars und kannst Claude Desktop deinstallieren.

### 3. Hol dir die grafische Oberfläche zurück – samt KI-Team

Mit DeTars bekommst du mehr als ein neues Chatfenster:

- Jede Aufgabe hat einen eigenen Director. Er zerlegt größere Aufträge in Teilaufgaben, lässt Kollegen parallel daran arbeiten und prüft die Ergebnisse.
- Dein [**Stabschef**](/de/ai-team/) behält alle Aufgaben im Blick. Er erkennt Konflikte und Engpässe und meldet sich, wenn du etwas entscheiden musst.
- Für verschiedene Arbeiten stehen spezialisierte [**Packs**](/de/packs/) bereit: [**Programmieren**](/de/packs/coding/), [**Recherche**](/de/packs/research/), [**KI-Video**](/de/packs/ai-video/), [**Videoschnitt**](/de/packs/talking-head/), [**Data Studio**](/de/packs/data-studio/) und [**Kreatives Schreiben**](/de/packs/creative-writing/).
- Du bist unterwegs? Verbinde deinen Stabschef mit **WeChat, Feishu/Lark, Telegram, Slack oder Discord**. Dann kannst du vom Handy aus Aufträge erteilen und Ergebnisse abrufen.

### 4. Behalte dein Gedächtnis lokal und wechsle jederzeit das Modell

Eines vorweg: **Mit einer CLI bist du nicht unsichtbar.** Je nach Protokoll des Modellanbieters überträgt die CLI bei Anfragen weiterhin Kontokennungen, das Arbeitsverzeichnis oder Git-Kontext sowie einen Teil der Telemetriedaten. Auch ein unabhängiger Desktop-Client kann das nicht einfach abstellen.

Was du mit DeTars selbst in der Hand hast:

- **Dein Projektwissen.** Notizen und Langzeitgedächtnis liegen auf deiner Festplatte und stehen dir in verschiedenen Arbeitsbereichen zur Verfügung. [Warum das Langzeitgedächtnis einem einzigen KI-Anbieter überlassen?](/de/switch/whose-memory/)
- **Schutz vor dem Versand.** Du arbeitest mit Kundenverträgen, Personallisten oder vertraulichen Beträgen? Aktiviere neben dem Eingabefeld den [**Auto-Datenschutz**](/de/auto-privacy/). DeTars ersetzt erkannte sensible Angaben lokal durch Platzhalter, bevor die Anfrage ans Cloud-Modell geht. Auf deinem Bildschirm siehst du wieder die Originalwerte.
- **Die Wahl des Modells.** Heute programmierst du mit der Claude Code CLI. Morgen ist dein Kontingent aufgebraucht oder du willst den Anbieter wechseln? **Steig in derselben Aufgabe auf DeepSeek, GPT, Gemini oder einen von über 20 API-Anbietern um.** Auch nach Hunderttausenden von Tokens musst du weder deinen Arbeitsplatz neu einrichten noch das Projekt von vorn erklären.

---

## Wechsle den Anbieter, nicht deinen Arbeitsplatz

Wir haben uns angewöhnt, mit jedem neuen Modell gleich die App des Anbieters zu installieren. `Umber Finch` zeigt, warum sich ein zweiter Blick lohnt. Der Anbieter möchte dich möglichst eng an sich binden. Du möchtest jederzeit wechseln können.

Wenn du den Stromanbieter wechselst, verkabelst du auch nicht dein Büro neu. Such dir das Modell aus, das für deinen Auftrag am besten passt und sich für dich rechnet. Dein Arbeitsplatz und die Geschichte deiner Projekte bleiben bei einem unabhängigen Client, der auf deiner Seite steht.

[Lade DeTars herunter](/de/download/), verbinde deine lokale CLI und leg mit deinem bestehenden Abo kostenlos los.
