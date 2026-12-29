---
locale: "fr"
section: "switch"
slug: "cli-not-app"
title: "Après l’affaire Umber Finch, gardez Claude sans Claude Desktop : la CLI et DeTars suffisent"
seoTitle: "Remplacer Claude Desktop par DeTars et garder Claude Code CLI | DeTars"
description: "Le module d’analyse activable à distance découvert dans Claude Desktop vous a refroidi ? Importez vos conversations, gardez Claude Code CLI et retrouvez dans DeTars une interface graphique, une mémoire locale et le choix du modèle."
order: 110
lane: "already"
teaser: "Vous tenez à Claude, à vos projets et à votre abonnement. À l’application de bureau, beaucoup moins ? Voici comment garder les trois premiers sans la dernière."
---

Tout est parti d’une découverte de `@WildVariable` sur X. En examinant le programme d’installation de Claude Desktop, cet utilisateur a mis au jour `Umber Finch`, un module WebAssembly (WASM) d’environ 256 Ko, chiffré en AES-256-GCM. La clé de déchiffrement ne se trouvait pas sur l’ordinateur. Elle venait des serveurs d’Anthropic.

Autrement dit, **Anthropic pouvait activer ou désactiver l’analyse à distance sans distribuer de mise à jour. De votre côté, aucun bouton ne permettait de la désactiver.**

Lors d’un essai hors ligne, le module a lancé 153 requêtes système et produit un rapport de 136 champs : clés matérielles du TPM, informations sur la carte mère et le BIOS, ports TCP locaux en écoute, paramètres du proxy, modifications du fichier `hosts`… Il comptabilisait même les actions au clavier et à la souris dans la fenêtre sur des périodes de cinq secondes.

Un membre de l’équipe d’Anthropic a expliqué qu’il s’agissait d’un test visant à lutter contre la revente de comptes, que le module ne lisait pas l’historique des conversations et que le test avait pris fin. Anthropic a retiré le module de la version stable `20.3155.2` pour Windows et macOS.

Reste une question que beaucoup se posent :

> **Cette fois, quelqu’un a ouvert le paquet et trouvé le module. Et la prochaine fois ?**

---

## Vous vouliez utiliser Claude, pas passer vos journées dans un terminal

Si vous avez installé Claude Desktop, c’était sans doute pour classer vos tâches par projet, prévisualiser vos fichiers et travailler dans Cowork. Faut-il renoncer à tout ce confort pour se passer de l’application ?

L’affaire met en lumière un conflit d’intérêts. **Quand le fournisseur du modèle contrôle aussi une application dotée de droits étendus sur votre ordinateur, il peut être tenté de s’en servir pour détecter les abus, recueillir des données de télémétrie et vous retenir dans son écosystème.**

Or un détail de l’analyse change la donne : **`Umber Finch` a été repéré dans Claude Desktop. L’analyse n’en a pas trouvé trace dans Claude Code CLI.**

Avant de résilier votre abonnement sur un coup de tête, envisagez plutôt ceci :

<p class="pull"><strong>Désinstallez Claude Desktop. Gardez l’outil en ligne de commande de Claude Code et confiez l’interface graphique à DeTars.</strong></p>

---

## La CLI et DeTars, en pratique

### 1. Continuez à profiter de votre abonnement

Côté Claude, il vous suffit de garder **Claude Code CLI**. La même approche fonctionne avec les outils en ligne de commande de **Codex** et d’**Antigravity**.

Dans DeTars, connectez la CLI sur laquelle vous êtes déjà identifié. Utilisez-la pour accéder à votre modèle principal ou confiez-lui des tâches comme à un collègue. **Avec votre propre abonnement ou votre clé d’API, DeTars est gratuit.** Pas de deuxième mensualité.

### 2. Avant de désinstaller l’application, récupérez vos échanges en quatre clics

Vous avez des semaines de conversations par projet et d’anciennes tâches Cowork stockées sur votre ordinateur ? Inutile de tout copier-coller.

Dans DeTars, ouvrez **Paramètres → Importer les tâches Claude**. Cliquez sur **Analyser les données locales**, cochez les projets à conserver, puis cliquez sur **Lancer l’importation**. [Voir le guide d’importation des sessions Claude Code](/fr/switch/import-claude-code/).

L’importation se fait sur votre ordinateur : **rien n’est envoyé en ligne et les originaux restent intacts.** Vos dépôts ne bougent pas. En quelques secondes, vous retrouvez vos conversations et leurs pièces jointes locales dans DeTars. Vous pouvez alors désinstaller Claude Desktop.

### 3. Retrouvez une interface graphique, avec toute une équipe d’IA en renfort

Dans DeTars, vous n’avez pas à jongler entre dix fenêtres de discussion pour faire avancer un projet.

- Chaque tâche a son directeur. Il découpe le travail, le répartit entre plusieurs collègues qui avancent en parallèle, puis vérifie les résultats.
- Votre [**chef de cabinet**](/fr/ai-team/) suit l’ensemble des tâches, repère les blocages et les conflits et vous signale les décisions à prendre.
- Les [**Packs**](/fr/packs/) vous donnent accès à des espaces spécialisés, prêts à l’emploi : [**Programmation**](/fr/packs/coding/), [**Recherche**](/fr/packs/research/), [**Vidéo IA**](/fr/packs/ai-video/), [**Montage vidéo**](/fr/packs/talking-head/), [**Atelier de données**](/fr/packs/data-studio/) et [**Écriture créative**](/fr/packs/creative-writing/).
- En déplacement, reliez votre chef de cabinet à **WeChat, Feishu/Lark, Telegram, Slack ou Discord** pour confier une tâche et en recevoir le résultat sur votre téléphone.

### 4. Gardez la mémoire en local et changez de modèle à votre guise

Soyons clairs : **passer à la CLI ne vous rend pas invisible.** Selon le protocole du fournisseur, les requêtes de la CLI continuent de transmettre des identifiants de compte, le répertoire de travail ou le contexte Git, ainsi que certaines données de télémétrie. Un client tiers ne peut pas les faire disparaître.

En revanche, avec un client indépendant comme DeTars, vous décidez de ce qui suit :

- **Où conserver vos connaissances.** Vos notes et votre mémoire à long terme restent sur votre disque et vous suivent d’un espace de travail à l’autre. [Pourquoi confier toute votre mémoire à un seul fournisseur d’IA ?](/fr/switch/whose-memory/)
- **Quelles données masquer avant l’envoi.** Contrat client, liste du personnel, montants confidentiels ? Activez la [**Confidentialité auto**](/fr/auto-privacy/) à côté du champ de saisie. DeTars remplace les données sensibles détectées par des alias sur votre ordinateur avant l’envoi au modèle distant. À l’écran, vous retrouvez les valeurs d’origine.
- **Quand changer de modèle.** Aujourd’hui, vous codez avec Claude Code CLI. Demain, si vous atteignez votre quota ou souhaitez changer de fournisseur, **passez à DeepSeek, GPT, Gemini ou à l’un des plus de 20 fournisseurs d’API directement dans la même tâche**. Même après des centaines de milliers de tokens, inutile de tout réinstaller ou de réexpliquer le projet.

---

## Changez de fournisseur, pas de bureau

On a pris l’habitude d’installer l’application de chaque fournisseur dont on utilise les modèles. L’affaire `Umber Finch` rappelle pourquoi ce réflexe mérite d’être revu : le fournisseur a intérêt à vous garder chez lui. Vous avez intérêt à rester libre de partir.

Vous ne changez pas toute votre installation électrique quand vous changez de fournisseur d’électricité. Pour l’IA, le principe est le même : choisissez le modèle qui vous convient au meilleur prix et gardez un espace de travail indépendant, avec tout l’historique de vos projets.

[Téléchargez DeTars](/fr/download/), connectez votre CLI locale et commencez gratuitement avec votre abonnement actuel.
