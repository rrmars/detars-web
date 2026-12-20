---
locale: "fr"
section: "switch"
slug: "orca-eight-agents"
title: "Pourquoi ce guide viral sur Orca (46k vues) est le meilleur argument pour passer à DeTars"
seoTitle: "Gérer 8 IA sur Orca vire à l’incendie dès la semaine 2 ? Orca vs DeTars | DeTars"
description: "Un utilisateur avancé d’Orca a partagé sa méthode en 6 étapes pour piloter 8 IA — tout en avouant passer sa deuxième semaine à éteindre des incendies. À voir les règles, les purges de mémoire et le plugin maison qu’il a dû bricoler, on comprend vite pourquoi DeTars tourne plus rond dès l’installation."
order: 108
lane: "already"
teaser: "Tout ce qu’un expert d’Orca a dû rafistoler à coups de huit règles maison, de purges de mémoire et d’un plugin sur mesure est déjà intégré par défaut dans DeTars."
---

Il y a quelques jours, un long retour d’expérience sur Orca a fait le tour de X.

Le créateur 数字生命king (`@shjinjn14110`) y détaille comment il pilote huit IA dans Orca pour absorber sa charge de travail quotidienne. Le fil a rapidement dépassé les 46 000 vues ([publication d’origine](https://x.com/shjinjn14110/status/2133866896998994408)), et dans la vidéo de 15 minutes qui l’accompagne, il précise que même le fondateur d’Orca est venu liker sa configuration.

Soyons justes : ce n’est ni un avis théorique écrit depuis un canapé, ni un débutant qui peine à installer son logiciel. Il utilise réellement Orca au quotidien pour produire des vidéos courtes en série, rédiger des articles longs, suivre des dossiers clients et développer des scripts utilitaires — au point d’avoir codé et publié son propre plugin dans le [répertoire communautaire officiel d’Orca](https://orca.dev/plugins/kingkk469/orca-cloud-progress) pour faire tenir l’ensemble.

C’est précisément parce qu’il maîtrise Orca sur le bout des doigts que l’aveu qui ouvre son fil frappe aussi fort :

> **« La première semaine, on tourne à la nouveauté. La deuxième, on passe presque chaque journée à éteindre des incendies : tout ralentit, les tokens partent en fumée sans prévenir, une seule nouvelle règle fait s’entre-déchirer les bots, et dès que les tâches s’accumulent, impossible de savoir laquelle est bloquée. »**

Si vous lisez sa méthode en six étapes et regardez sa démonstration jusqu’au bout, un paradoxe saute aux yeux :

**Ce tutoriel viral, pensé pour montrer tout ce qu’on peut tirer d’Orca, devient malgré lui la démonstration la plus nette de ce qui rend DeTars plus fluide au quotidien.**

---

## Cinq couches d’organisation qu’il a dû bricoler lui-même pour Orca

En mettant à plat sa liste de correctifs, on réalise que plus de la moitié de son énergie sert à compenser une structure d’équipe absente — à grands coups de **discipline de prompt, d’isolation manuelle et de plugins maison**.

### 1. « Tout ralentit, les tokens partent en fumée » → Séparer « salle de réunion » et « atelier », et relayer à la main

Le réflexe naturel d’un nouvel utilisateur d’Orca, c’est de continuer à travailler dans le Bot qui le connaît le mieux. L’auteur prévient immédiatement de ne surtout pas le faire : dès qu’on exécute du vrai travail dans un Bot, le contexte explose en deux jours, les réponses deviennent interminables et chaque message relit tout l’historique jusqu’à faire flamber la facture de tokens.

Il faut donc créer un Bot « poste de contrôle » vierge, lui coller un long prompt qui l’oblige à ne fixer que le cap, à distribuer les tâches et à ne répondre qu’un mot (« envoyé »), tout en ouvrant une fenêtre projet propre pour chaque vrai chantier. Et quand une tâche s’allonge, il faut lui imposer une fiche d’avancement de 25 lignes maximum, puis **ouvrir soi-même une nouvelle fenêtre pour passer le relais**.

**Avec DeTars :**  
Le [**chef de cabinet**](/fr/ai-team/), qui garde une vue d’ensemble, et les tâches Cowork indépendantes, pilotées chacune par leur propre directeur, sont séparés par architecture — pas en croisant les doigts pour qu’une IA se souvienne d’une consigne dans son prompt.  
Et les chantiers longs ne cassent pas quand le contexte gonfle : DeTars gère nativement la compression de contexte et la continuité d’un modèle à l’autre. Même sur une tâche qui tourne plusieurs jours et dépasse les 900 000 tokens, vous pouvez basculer en cours de route vers un modèle à la fenêtre bien plus réduite et continuer sans coupure — sans fiche de 25 lignes ni changement manuel de fenêtre.

### 2. « Une nouvelle règle fait s’entre-déchirer les bots » → Couper la mémoire intégrée et tout purger à la main chaque semaine

Après l’avoir testée en conditions réelles, l’auteur tranche net : **désactivez la mémoire automatique nocturne d’Orca** — elle aspire trop de bruit quotidien et devient vite ingérable.

Sa parade : monter à côté un wiki LLM à trois niveaux, le nettoyer à la main chaque semaine, et centraliser toutes les lignes rouges, règles de ton et conventions de nommage dans un unique règlement général pour éviter qu’une modification sur un Bot n’en contredise cinq autres.

**Avec DeTars :**  
Vos notes et votre mémoire à long terme restent sur votre propre disque dur (les notes sont de simples fichiers Markdown), survivent aux changements de modèle et sont partagées entre vos différents espaces de travail — inutile de recopier le même contexte et les mêmes garde-fous dans huit fenêtres. Quand vous utilisez un modèle cloud, seules les entrées nécessaires à la tâche en cours sont envoyées au fournisseur concerné ; le contexte accumulé reste chez vous.  
Le chef de cabinet passe aussi régulièrement en revue ce que DeTars a retenu : une note a dérivé ou vous avez changé d’avis ? Dites-le-lui une fois et il met le dossier à jour, sans avoir à couper la mémoire native pour la réinventer de zéro.

### 3. « Dès que les tâches s’accumulent, impossible de savoir qui est bloqué » → Des relais aveugles qui l’ont forcé à coder son propre plugin

C’est le passage le plus parlant de toute la vidéo.

L’auteur pointe sans détour un angle mort d’Orca : quand un agent passe le relais à un autre — par exemple Antigravity qui termine un plan et le confie à Codex pour l’exécution — **depuis le fil d’origine, vous n’avez aucune idée d’où en est Codex, s’il est coincé ou s’il a terminé.** On oublie vite un chantier en route, et toute l’automatisation patiemment montée vous renvoie au point de départ : faire le standardiste d’une fenêtre à l’autre pour chasser l’info.

Sa solution ? Développer et publier en open source son propre tableau de suivi ([`orca-cloud-progress`](https://orca.dev/plugins/kingkk469/orca-cloud-progress)) pour rassembler dans une barre latérale l’état des tâches, le temps écoulé, les blocages et l’aperçu des livrables.

Encore plus révélateur, il suffit de jeter un œil juste à côté dans le répertoire communautaire d’Orca : on y trouve `Ensemble` (qui regroupe les agents en équipe avec un responsable et un tableau partagé) ou encore un tableau de revue des conversations (pour isoler les échanges en attente de validation). **Les utilisateurs avancés s’y mettent les uns après les autres pour souder eux-mêmes un directeur, un suivi d’avancement et un circuit de validation par-dessus Orca.**

**Avec DeTars :**  
Les outils Claude Code, Codex et Antigravity déjà installés sur votre ordinateur se branchent eux aussi directement dans DeTars — comme modèle principal ou comme collègues à qui déléguer.  
La différence, c’est que les passages de relais ne disparaissent jamais dans le noir. Chaque tâche a son propre directeur qui découpe le travail, délègue aux collègues en parallèle, récupère les résultats et les vérifie. À l’échelle de tous vos chantiers, le chef de cabinet fait remonter les blocages, les contradictions et les vraies décisions qui demandent votre arbitrage.  
**Vous ne devriez pas avoir à devenir développeur de plugins juste pour savoir où en sont vos IA.**

### 4. « Des boucles nocturnes qui vident le quota » → Un règlement intérieur en prompts comme garde-fou fragile

Pour empêcher la facture de tokens de déraper, l’auteur a dû graver tout un manuel de règles apprises à la dure dans ses prompts :

- Ne jamais confier à une IA ce qu’un script peut faire ;
- Découper chaque tâche en quatre niveaux (de L0 à L3) ;
- Interdire l’orchestration double modèle dans un Bot, sous peine de perdre le cache et de brûler 100 000 tokens pour rien ;
- Enregistrer sur disque tout log de commande de plus de 40 lignes et n’en fournir qu’un résumé de 15 lignes ;
- Tout stopper après trois échecs consécutifs pour éviter qu’une boucle sans surveillance ne vide le quota pendant la nuit.

Chaque leçon est parfaitement réelle. Le problème, c’est que **les règles écrites dans un prompt restent des garde-fous souples** : dès qu’une longue conversation dérive, le modèle finit tôt ou tard par déraper. Et chaque nouvel utilisateur doit mémoriser, copier et ajuster ce règlement complet avant même de se mettre au travail.

**Avec DeTars :**  
La compression de contexte, le routage d’outils, les workflows métier et la gestion des erreurs vivent dans la couche logicielle — empêcher vos IA de sortir de la route ne devient pas une corvée de maintenance de prompts à traîner indéfiniment.

### 5. Faire tourner vidéos, articles et suivi client dans un IDE de code → Lecteur local et écran coupé en quatre

Regardez de près ce que ces huit IA font vraiment toute la journée : presque rien ne relève du développement pur. Production de vidéos courtes en série, mise en page d’articles longs, vérification de fichiers clients, scénarios et recherche de sujets.

Faire tout cela dans un IDE pensé d’abord pour le code oblige à lancer un lecteur web local sur `127.0.0.1` rien que pour visionner une vidéo verticale, et à découper son écran en trois ou quatre panneaux pour relire un texte face au montage.

**Avec DeTars :**  
Chaque métier dispose d’emblée de son propre espace dédié (les [**Packs**](/fr/packs/)) :

- Pour creuser des sources de première main et produire des dossiers sourcés, utilisez [**Recherche**](/fr/packs/research/) ;
- Pour les vidéos courtes et les formats face caméra, [**Vidéo IA**](/fr/packs/ai-video/) et [**Montage vidéo**](/fr/packs/talking-head/) travaillent directement sur l’image, le texte et le rythme, sans lecteur local à bricoler ;
- Pour les articles longs et les scénarios, [**Écriture créative**](/fr/packs/creative-writing/) permet de retravailler et d’annoter passage par passage ;
- Pour les tableaux clients et les données métier, déposez-les dans [**Atelier de données**](/fr/packs/data-studio/) pour obtenir des graphiques interactifs et filtrables ;
- Pour le vrai travail d’ingénierie, passez à [**Code**](/fr/packs/coding/), qui comprend le dépôt, modifie le code et lance ses propres vérifications.

En dessous, ce sont toujours les abonnements que vous payez déjà. Changez simplement de Pack, et le même cerveau prend en main les bons outils et le bon plan de travail — sans avoir à reconvertir un établi de code en studio de contenu.

---

## Et sur ce que tout le monde aime le plus — aucun abonnement supplémentaire — c’est pareil ici

Si tant de gens acceptent de passer une ou deux semaines à dompter Orca, c’est pour une raison simple : il ne vous réclame pas un abonnement mensuel de plus.

DeTars non plus :

- **Claude Code** et **Antigravity**, déjà installés et connectés sur votre machine, se branchent directement dans DeTars comme modèles principaux ;
- Votre **compte ChatGPT (quota Codex)** se connecte tout aussi directement ;
- Vous avez du crédit ailleurs ? DeTars prend en charge les **clés API de plus de 20 fournisseurs** ;
- **Avec vos propres abonnements ou clés API, DeTars est gratuit** — et si vous préférez ne pas gérer de clés du tout, vous pouvez simplement acheter des crédits officiels DeTars.

Loin de votre bureau ? Reliez votre chef de cabinet à **WeChat, Feishu/Lark, Telegram, Slack ou Discord** : glissez une idée depuis votre téléphone en déplacement, validez un point rapide si besoin, et recevez le résultat fini dans la messagerie que vous gardez déjà ouverte.

---

## Parlons franchement : qui devrait rester sur Orca, et qui va souffler avec DeTars

En mettant ce retour d’expérience aux 46 000 vues en face de cette comparaison, la frontière entre les deux outils est limpide.

**Restez sur Orca si :**
- Vous aimez vraiment mettre les mains dans le moteur — vous tenez à la **licence open source MIT**, vous prenez plaisir à coder vos propres plugins, à bricoler vos tableaux de bord et à agencer quatre panneaux côte à côte ;
- Vous devez absolument tourner sur **Linux** (DeTars prend en charge macOS et Windows, pas encore Linux) ;
- Votre quotidien repose sur les courses multi-agents en git worktree, les commentaires de diff ligne par ligne ou l’intégration PR d’Orca.

**Essayez DeTars si, en lisant « la deuxième semaine, on passe presque chaque journée à éteindre des incendies », vous vous êtes dit *je veux juste que le travail avance, pas passer d’abord un diplôme d’architecte d’organisation IA et de développeur de plugins* :**
- Vous n’avez aucune envie de jouer au gendarme entre « salle de réunion » et « atelier », ni de rédiger des fiches de 25 lignes pour relayer une tâche d’une fenêtre à l’autre ;
- Vous n’avez pas envie de couper la mémoire intégrée pour la purger à la main chaque semaine, ni d’entretenir un règlement en huit points pour éviter que vos bots ne se contredisent ou ne vident votre quota la nuit ;
- Vous ne voulez pas que les passages de relais disparaissent dans le vide — ni devoir coder un plugin juste pour savoir où en est le travail ;
- Vos semaines mêlent recherche, vidéo, écriture, données et code, et vous voulez une équipe d’IA qui **s’ouvre déjà équipée d’un chef de cabinet, de rôles spécialisés, d’une mémoire partagée et d’un vrai suivi**.

---

Orca vous livre un plateau brut et une caisse d’outils électriques haut de gamme. Entre des mains expertes, on peut en faire quelque chose de superbe — à condition d’accepter deux semaines à éteindre des incendies, rédiger le règlement intérieur et souder ses propres plugins.

Ce sont exactement ces deux semaines que DeTars vous fait gagner.

[Télécharger DeTars](/fr/download/) — branchez les abonnements que vous payez déjà et passez directement à l’action.
