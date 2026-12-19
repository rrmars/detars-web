---
locale: "fr"
section: "switch"
slug: "built-with-detars"
title: "Comment utilisons-nous DeTars pour développer DeTars ?"
seoTitle: "Comment utilisons-nous DeTars pour développer DeTars ? Au-delà de Claude Code et Codex"
description: "387e inspection : un fichier de session passé de 39,6 Mo à 2,8 Mo, zéro écriture lente en quatre heures et demie. Mais le rapport dit : ne rayez pas encore ce problème."
order: 106
lane: "already"
teaser: "Que faut-il changer, au juste ? Qui s’en charge ? Et ensuite, comment savoir qu’on a vraiment vu juste ?"
---

À 22 h 24, nous recevons un rapport.

Il annonce qu’un problème ne s’est pas produit une seule fois au cours des quatre heures et demie écoulées.

L’IA qui l’a rédigé en est à sa 387e inspection.

C’est un peu comique, quand on y pense. Nous avons installé toute une bande d’IA sur notre ordinateur pour nous aider, et voilà qu’il nous faut une IA de plus, rien que pour vérifier que cette bande ne ralentit pas la machine.

## Avec Claude Code et Codex, pourquoi utiliser aussi DeTars ?

Pour développer DeTars, nous utilisons souvent en même temps Claude Code, Codex et d’autres agents IA.

Nous avons remarqué un phénomène intéressant.

À mesure que les IA codent de mieux en mieux, ce qui prend le plus de temps, ce n’est plus vraiment d’écrire le code.

C’est de juger :

<p class="pull"><strong>Que faut-il changer, au juste ? Qui s’en charge ? Et ensuite, comment savoir qu’on a vraiment vu juste ?</strong></p>

### Un cas réel : un utilisateur dit que « le logiciel rame »

Supposons que vous développiez une application de bureau.

Un utilisateur vous dit que le logiciel rame parfois.

Vous pourriez ouvrir directement Claude Code et lui demander d’optimiser les performances.

Mais le problème peut venir d’endroits complètement différents : le rendu de l’interface, les lectures et écritures sur le disque, les tâches en arrière-plan, la base de données, voire une opération qui ne se déclenche qu’à la toute première utilisation.

Si vous ouvrez cinq terminaux en même temps et confiez l’enquête à cinq IA, vous trouverez peut-être la réponse plus vite, bien sûr.

Le problème, c’est que vous vous retrouvez aussi avec cinq rapports d’enquête qui ne cessent d’évoluer.

Deux de ces IA sont peut-être en train de modifier le même bout de code.

Ce qu’une autre a découvert explique peut-être justement ce que les trois dernières ont observé.

Qui va faire le lien entre tout ça ?

### Laisser chaque IA faire ce qu’elle fait le mieux

Dans DeTars, voici comment nous travaillons souvent nous-mêmes :

- Claude Code Opus joue le rôle de [directeur technique](/fr/packs/coding/) : il comprend le problème, cerne la cause profonde et fixe l’orientation technique.
- Un modèle GPT se charge de l’implémentation concrète, des tests et de la collecte de preuves.
- Une autre IA, indépendante, vérifie que la modification n’est pas passée à côté du vrai problème.
- Le [chef de cabinet](/fr/ai-team/) garde un œil sur les dépendances et les conflits entre les tâches, et sur la livraison finale.

Ce n’est pas un classement figé des modèles, ni une répartition obligatoire.

Vous pouvez décider qui fait quoi selon votre expérience, vos quotas d’abonnement et les besoins de la tâche.

L’essentiel, c’est que **ces IA peuvent collaborer au sein d’un même système de travail, et que vous n’avez plus à être celui qui fait du copier-coller d’un terminal à l’autre.**

### Le code est écrit. Le problème est-il résolu pour autant ?

Revenons à ce rapport.

DeTars doit garder en mémoire beaucoup de travaux en cours. Par exemple, jusqu’où un collègue IA en est arrivé dans la lecture d’un très long document, et où il devra reprendre la prochaine fois.

Avant, certains de ces repères de lecture s’entassaient eux aussi dans le même fichier de session. Le fichier grossissait sans cesse, et la moindre mise à jour pouvait parfois se faire attendre longtemps.

Nous avons rangé à part ce qui prenait de la place, et fait le ménage dans les liaisons de session inutilisées. Les tests dans l’environnement de développement sont devenus nettement plus rapides.

Mais l’ordinateur qui nous importait le plus, c’est ce Mac sur lequel nous développons DeTars tous les jours. Il porte des mois de vrais projets, des dizaines de choses à moitié faites, et des habitudes d’utilisation qui n’ont rien de standard. Ce n’est pas parce que les tests passent qu’il aura la politesse de ramer deux fois de moins.

À 17 h 52, ce Mac est passé à DeTars 1.3.0.

Quatre heures et demie plus tard, l’IA chargée de l’inspection a vérifié la version réellement installée sur cette machine, et confirmé que les modifications en question s’y trouvaient bien. Puis elle a donné ces chiffres :

- Le fichier de session est passé de 39,6 Mo à 2,8 Mo.
- Pendant les trois périodes d’observation de six heures avant la mise à jour, on avait relevé respectivement 68, 18 et 9 écritures lentes.
- Pendant les quatre premières heures et demie après la mise à jour : 0.

Ce que nous préférons, en fait, c’est ce que dit la fin du rapport : **ne rayez pas encore ce problème.**

Ce soir, la machine n’était pas très chargée. Et un autre scénario, qui avait déjà figé le service d’arrière-plan pendant 15 secondes, ne s’est pas encore présenté. Quand l’ordinateur sera vraiment occupé, on regardera à nouveau.

### Vous pouvez fermer le terminal, le problème reste sur la liste de quelqu’un

S’il s’agit juste de modifier un bout de code, nous aussi, nous trouvons très agréable de travailler dans un terminal avec Claude Code ou Codex.

Mais entre le moment où l’on repère un ralentissement, où l’on en trouve la cause et où l’on modifie le code, puis celui où une nouvelle version est installée et où arrive enfin une soirée assez chargée, il peut s’écouler plusieurs jours. Vous serez passé depuis longtemps à dix autres choses.

Dans DeTars, nous confions cette observation au long cours à une tâche de longue durée. Elle se réveille comme convenu et reprend là où elle s’était arrêtée la dernière fois. Le chef de cabinet peut relier ses découvertes au développement et à la distribution en cours, et quand un problème mérite notre attention, il vient nous trouver.

Nous ne nous sommes pas soudain rappelé, à 22 h 23, qu’il fallait vérifier ce fichier.

<p class="pull"><strong>Quelqu’un s’en souvenait.</strong></p>
