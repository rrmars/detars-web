---
locale: "fr"
section: "switch"
slug: "import-claude-code"
title: "Envie de passer à un autre modèle sans perdre le contexte de Claude Code ? Importez-le dans DeTars en quelques clics"
seoTitle: "Importez le contexte de Claude Code dans DeTars en quelques clics et changez de modèle sans repartir de zéro | DeTars"
description: "Plus besoin de copier-coller vos échanges ni de réexpliquer le travail en cours. DeTars repère vos sessions Claude Code sur votre ordinateur et importe localement conversations et pièces jointes sans toucher aux originaux. Reprenez là où vous en étiez avec le modèle de votre choix."
order: 109
lane: "already"
teaser: "Changer d’outil, c’est facile. Retrouver sa conversation et sa tâche exactement là où on les avait laissées, beaucoup moins. Désormais, quelques clics suffisent."
---

Précisons-le d’emblée : il ne s’agit pas de vous convaincre d’abandonner Claude Code.

Claude Code est l’un des meilleurs outils de programmation du moment. Si vous vous y sentez à l’aise, gardez-le. Vous pouvez même l’intégrer directement à DeTars avec votre connexion existante, comme modèle natif ou comme collègue à qui déléguer du travail.

Pourtant, ces derniers mois, une même question très concrète est revenue chez les développeurs et les petites équipes de développement :

**« Ça fait des semaines que j’accumule du contexte dans Claude Code. Et si j’atteins mon plafond d’utilisation, si je veux poursuivre un travail de longue haleine avec DeepSeek ou GPT, ou montrer l’avancement à un chef de projet non technique dans une interface graphique ? Faut-il vraiment copier-coller les échanges dans une conversation vide et tout réexpliquer depuis le début ? »**

Changer d’outil n’a rien de compliqué : votre code source se trouve déjà dans vos dossiers locaux et vos dépôts Git. **Ce qui vous retient, c’est le risque de perdre l’historique des échanges, les décisions déjà prises, les pièces jointes et les résultats associés à une tâche en cours.**

Nous avons donc intégré une solution toute simple à DeTars : **en quelques clics, importez vos sessions Claude Code locales et reprenez immédiatement le travail avec le modèle de votre choix.**

---

## En pratique : quatre clics, tout en local

À partir de la version 1.3.2 de DeTars pour Mac, inutile de lancer des scripts de migration ou de fouiller des répertoires cachés à la recherche de fichiers JSON :

1. Ouvrez les paramètres et choisissez **Importer les tâches Claude**.
2. Cliquez sur **Analyser les données locales** ou, si vos données se trouvent ailleurs, sur **Choisir un autre dossier…**.
3. DeTars parcourt les dossiers locaux de **Claude Code CLI, de Desktop Code et de l’ancienne version de Cowork**. Il affiche le nombre de projets et de tâches trouvés, ainsi que la taille des textes des conversations, des pièces jointes et des fichiers produits. Cochez ce qui vous intéresse ou cliquez sur **Tout sélectionner**.
4. Cliquez sur **Lancer l’importation**, attendez quelques secondes puis cliquez sur **Ouvrir** pour accéder directement à l’espace de travail.

L’importation se déroule entièrement sur votre ordinateur : **rien n’est envoyé en ligne, rien n’est synchronisé et vos fichiers Claude d’origine restent intacts.** Vous pouvez retourner dans Claude Code à tout moment.

---

## Pourquoi la reprise en cours de route est si fluide

La plupart des outils d’importation se contentent de déposer une transcription au format Markdown dans un dossier. À vous ensuite de redonner le contexte, petit à petit, dans une nouvelle conversation. DeTars transforme les sessions importées en espaces de travail où vous pouvez reprendre votre tâche :

### 1. Votre code reste à sa place

Dans un projet de développement, l’essentiel du travail se trouve déjà dans le répertoire local et le dépôt Git. DeTars ne duplique pas des gigaoctets de code sur votre disque. Il laisse le dépôt en place, reprend l’historique des échanges et ne copie que les pièces jointes et les fichiers produits localement pour les tâches concernées.

Même pour un projet de longue date, il suffit donc souvent de copier quelques mégaoctets de pièces jointes. L’importation ne prend alors que quelques secondes.

### 2. Un classement automatique qui n’encombre pas votre espace de travail

DeTars crée des projets `From Claude` pour les sessions importées et les dirige automatiquement vers le bon espace :

- **Les projets de code dotés d’un répertoire racine local** s’ouvrent dans le [Pack Programmation](/fr/packs/coding/). Vous pouvez aussitôt explorer le dépôt, modifier le code et lancer les vérifications.
- **Les autres sessions** s’ouvrent dans **Cowork** ou dans une boîte de réception dédiée, **Importations Claude**, à l’écart de vos tâches en cours.

### 3. Des recherches possibles après redémarrage et des imports sans doublons

Les tâches importées ne sont pas de simples instantanés en lecture seule. La conversation d’origine reste intégralement dans la tâche. Vous pouvez toujours y faire des recherches après avoir fermé puis relancé DeTars, qui garde la trace de ce qu’il a déjà importé.

Vous effectuez d’autres tâches dans Claude Code la semaine suivante ? Cliquez sur **Relancer l’analyse** et recommencez l’importation. **Les tâches déjà importées sont automatiquement ignorées.** Aucun doublon à l’arrivée.

### 4. Rouvrez la conversation, changez de modèle et continuez

Quand on compare des outils compatibles avec plusieurs fournisseurs, c’est la question qui compte : en changeant de modèle, retrouve-t-on sa conversation et sa tâche dans leur état actuel, ou a-t-on simplement accès aux mêmes fichiers sources ?

Ouvrez un projet importé dans DeTars, passez à **DeepSeek, ChatGPT (quota Codex) ou Gemini**, ou choisissez l’un des plus de 20 fournisseurs d’API pris en charge que vous avez connectés. Dites simplement : « Reprends là où on en était. » Le modèle lit la conversation importée et les copies locales des fichiers, puis reprend directement le travail.

Soyons clairs sur la limite : **aucun outil ne peut extraire le raisonnement interne caché d’un modèle ni la mémoire conservée sur les serveurs de son fournisseur.** En revanche, DeTars reprend fidèlement tout ce qui est enregistré sur votre ordinateur : l’historique réel des échanges, les chemins des répertoires racines, les pièces jointes et les résultats. Votre tâche se poursuit sans interruption. Et désormais, la mémoire qui s’enrichit au fil du travail et l’historique de vos activités restent sur votre disque dur, sans dépendre d’un seul fournisseur.

---

## Ce n’est qu’un début : votre contexte doit pouvoir vous suivre

Répétons-le, nous n’avons pas conçu cette fonction pour détourner qui que ce soit de Claude. Le travail, les quotas et les équipes évoluent. Il faut pouvoir passer librement d’un outil ou d’un modèle à l’autre. Nous avons simplement trouvé un moyen pratique de le faire.

L’importation de Claude Code en un clic n’est qu’une première étape. Nous préparons **d’autres migrations en un clic et des passages de relais fluides entre outils d’IA**. Les heures passées à expliquer votre projet à une IA doivent rester à votre service, quel que soit l’outil que vous choisirez ensuite.

Vous voulez reprendre une session Claude Code en cours avec un autre modèle ?

[Téléchargez DeTars](/fr/download/), ouvrez **Paramètres → Importer les tâches Claude** et reprenez exactement là où vous en étiez.
