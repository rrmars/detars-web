---
locale: "fr"
section: "switch"
slug: "recurring-checks-context-cost"
title: "Ma vérification horaire a repéré une petite modification. Pourquoi ma facture d’IA a-t-elle explosé ?"
seoTitle: "Ma vérification horaire a repéré une petite modification. Pourquoi ma facture d’IA a-t-elle explosé ? | DeTars"
description: "Restez sur un simple outil de surveillance de page si vous avez seulement besoin d’être averti qu’un fichier a changé. Changez lorsque vous répondez à un appel d’offres et qu’une nouvelle pièce jointe de questions-réponses déplace le lieu de dépôt des échantillons sans modifier la date limite."
order: 11
group: "research-and-monitoring"
groupTitle: "Recherche et veille"
groupOrder: 3
---

**Restez sur votre outil** de surveillance de page si vous avez seulement besoin d’être averti qu’un fichier a changé.

**Changez** lorsque vous répondez à un appel d’offres et qu’une nouvelle pièce jointe de questions-réponses déplace le lieu de dépôt des échantillons sans modifier la date limite. « La page a changé » ne suffit pas : il vous faut quelqu’un qui lise l’avenant, ouvre votre liste de vérification et vous dise s’il faut appeler le coursier.

> « Vérifiez les avis et les pièces jointes de questions-réponses de cet appel d’offres toutes les heures. Alertez-moi uniquement si les prix, les échantillons ou les dates limites changent. Montrez l’ancien et le nouveau texte côte à côte et mettez à jour la même liste de vérification. »

À 14 h, le lieu de dépôt passe de l’accueil du troisième étage à un entrepôt en dehors de la ville. Même date limite ; nouveau trajet pour le coursier.

Cela fait 24 vérifications par jour. Le changement réel peut tenir en une ligne, mais la requête suivante peut tout de même emporter tous les avis, extraits et vérifications précédents. Une fois le cache expiré, tout cet ancien texte peut être de nouveau facturé au plein tarif d’entrée ; et avec les modèles à tarification par paliers, franchir un seuil de longueur change le tarif de l’ensemble de la requête.

**La fréquence des vérifications relève de la planification. Le moment où vous condensez l’ancien historique est un choix distinct.** Sur les modèles pris en charge, DeTars peut résumer le travail antérieur après livraison tout en gardant intacts les détails récents. Les conversations et tâches ordinaires utilisent par défaut un rappel, avec une option de compactage automatique selon le fournisseur ; votre chef de cabinet et vos objectifs Cowork en cours ont leurs propres réglages automatiques. Même à tarif uniforme, réduire un historique trop volumineux diminue les entrées répétées et laisse de la place pour de nouvelles pièces jointes. À l’inverse, lorsque l’historique est court et que les accès au cache coûtent peu, payer pour des résumés constants n’a pas de sens.

**Comment un palier tarifaire change le calcul.** Prenons les tarifs API standard de Gemini 3.1 Pro Preview au 13 décembre 2026, avant tout résumé, en supposant une requête par heure, aucun accès au cache et uniquement des tokens d’entrée :

- **190 000** tokens par requête à 2 $ par million : **9,12 $** pour 24 vérifications.
- **210 000** tokens par requête à 4 $ par million : **20,16 $** pour 24 vérifications.

Franchir les 200 000 tokens double le tarif sur l’ensemble de l’entrée. Le moment opportun pour compacter dépend de votre modèle et de la vitesse d’exécution de votre tâche.

[Consulter les tarifs de l’API Gemini →](https://aistudio.google.com/docs/pricing#gemini-3.1-pro-preview)
