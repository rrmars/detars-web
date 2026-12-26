---
title: "Agents grand public : pourquoi le routage selon le cache détermine la rentabilité par tâche"
description: "Le prix du token baisse, mais la facture des agents grimpe : chaque boucle multiplie les appels. En IA grand public, l’avantage va aux équipes qui maintiennent le cache du modèle actif."
locale: fr
publishedAt: 2026-06-20
author: DeTars Research
generatedBy: editorial
tldr: "Malgré la baisse du prix du token, les nombreux appels au modèle par tâche alourdissent la facture. Relire les instructions en cache coûte environ 10 % du prix normal en entrée, à condition de garder le cache actif. Un routage qui en tient compte rend les agents accessibles au grand public."
sources:
  - title: "DigitalOcean — Mise en cache des instructions pour les modèles Anthropic et OpenAI"
    url: "https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean"
  - title: "AI Cost Check — Économies liées au cache des instructions : OpenAI et Anthropic"
    url: "https://aicostcheck.com/blog/ai-prompt-caching-cost-savings"
faq:
  - q: "Pourquoi la facture des agents augmente-t-elle alors que le token coûte moins cher ?"
    a: "L’agent planifie, utilise des outils, vérifie et réessaie : souvent des dizaines, voire des centaines d’appels au modèle par tâche. L’usage augmente plus vite que le prix unitaire ne baisse, d’où la hausse de la facture."
  - q: "Combien économise-t-on avec le cache des instructions ?"
    a: "Les entrées en cache sont facturées à environ 10 % du prix normal, soit 90 % de remise sur la partie répétée. En pratique, la facture totale des tokens baisse souvent de 70 à 90 %, mais seul le contexte retrouvé en cache bénéficie de la remise."
draft: false
---

Une idée rassure dans l’IA : à mesure que les prix des modèles baissent, les agents coûteront toujours moins cher à faire tourner. C’est trompeur. Le prix du token baisse, mais une tâche ne se limite pas à un appel. L’agent planifie, lance des agents spécialisés, utilise des outils, vérifie son travail et réessaie en cas d’échec. Cela représente souvent des dizaines à des centaines d’appels par tâche. **L’usage augmente plus vite que les prix ne baissent : la facture du particulier grimpe au lieu de diminuer.**

Le vrai frein à l’IA grand public n’est pas la puissance des modèles, mais le coût par tâche. Si on laisse un assistant tourner des heures, il faut qu’un abonnement ordinaire suffise à couvrir ce coût.

## D’où viennent les économies ?

Le principal levier est le cache des instructions. À chaque tour, l’appel renvoie un long contexte presque inchangé : instructions système, définitions des outils, documents utilisés. Les fournisseurs permettent de mettre ce préfixe en cache et facturent sa relecture à environ **10 % du tarif de base en entrée**, soit 90 % de remise sur la partie répétée ([DigitalOcean](https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean)). En pratique, les systèmes qui en tirent parti réduisent le coût total des tokens de **70 à 90 %** ([AI Cost Check](https://aicostcheck.com/blog/ai-prompt-caching-cost-savings)).

Mais la remise ne vaut que pour le contexte **retrouvé dans le cache**. Les entrées expirent vite et toute modification du contenu ou de l’ordre des éléments en amont invalide le bloc. Une boucle mal conçue rate systématiquement le cache et paie plein tarif.

## Pourquoi le routage offre un avantage difficile à reproduire

Une option ne suffit pas. Il faut une architecture qui **oriente le travail pour garder le cache actif** : stabiliser le contexte entre les appels, programmer les lectures avant expiration et choisir le fournisseur et le modèle qui conservent encore le préfixe. Ce travail d’ingénierie discret ne se facture pas à part, mais détermine la rentabilité d’un agent grand public.

C’est aussi pourquoi les grandes plateformes ont du mal à faire de même : difficile de réduire au maximum ses recettes sur les tokens quand on en tire sa marge.

## L’approche de DeTars

DeTars tient compte du cache dans le routage. Il maintient actif le cache des clés et valeurs (KV) ou des instructions pour ne pas payer deux fois le même contexte. La baisse du prix du token amplifie l’effet de ce routage, réduisant encore le coût par tâche. Un particulier peut ainsi se permettre de laisser un agent actif en permanence, même toute la nuit.
