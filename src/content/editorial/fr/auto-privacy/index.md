---
locale: "fr"
section: "auto-privacy"
slug: "index"
title: "La Confidentialité auto dans DeTars"
seoTitle: "Confidentialité auto dans DeTars : laissez l’IA examiner vos contrats sans exposer les vrais noms"
description: "La Confidentialité auto de DeTars remplace les noms et autres textes sensibles par des alias sur votre ordinateur avant qu’ils n’atteignent le modèle, puis les rétablit dans votre propre vue. En quoi elle diffère du caviardage, cinq cas d’usage et une comparaison des modèles de confidentialité."
order: 0
---

**Masquez les noms. Gardez le fil de l’histoire.**

Avant de demander à l’IA de comparer deux contrats, vous enregistrez une copie de travail. Vous remplacez les entreprises par des lettres et les personnes par des chiffres. Neuf clauses plus loin, la réponse tombe : « La responsabilité du paiement est passée de l’entreprise B à l’entreprise A. »

Vous passez les dix minutes suivantes à consulter votre tableau de correspondance, en marmonnant une question :

**Mais qui est donc l’entreprise A ?**

## Confidentialité auto et caviardage : deux tâches différentes

Vous caviardez un document pour le remettre à quelqu’un d’autre. La Confidentialité auto de DeTars existe pour que l’IA puisse vous aider à travailler et vous rendre un résultat que vous pouvez réellement lire.

Activez la Confidentialité auto avant d’envoyer le premier message dans une tâche Cowork prise en charge. Localement, sur votre ordinateur, DeTars remplace le texte sensible détecté par des alias cohérents avant qu’il n’atteigne le modèle. Passez à la **vue du modèle** pour examiner les alias exacts envoyés. Revenez à **Ma vue** et les vrais noms réapparaissent sur votre appareil : plus besoin de tableau de correspondance ni d’une seconde manipulation manuelle.

**Un contrat, deux vues · Exemple fictif, alias simplifiés**

> Vue du modèle : dans l’ancienne version, l’entreprise A valide et l’entreprise B paie. Dans la nouvelle, l’entreprise A fait les deux.

> Ma vue : dans l’ancienne version, Brookside Books valide et Valley Press paie. Dans la nouvelle, Brookside Books fait les deux.

Les vrais noms rétablis, la vraie question saute aux yeux : **« Brookside Books n’a jamais fait que réceptionner la livraison. Qui a accepté de faire payer la librairie ? »**

## Cinq tâches où éviter le double remplacement manuel fait immédiatement gagner du temps

**Avocats et juristes d’entreprise · Deux accords, trois noms d’entreprise qui se ressemblent.** Comparez le contrat-cadre, l’avenant et le fil d’e-mails pour savoir qui livre, qui signe et qui paie. Vérifiez que les noms d’entreprise et les contacts sont masqués pour le modèle, tandis que les numéros de clause et les échéances restent lisibles ; vous récupérez un tableau interne avec les vrais noms et des références exactes.

**Achats et partenariats · Un mot ordinaire peut parfois être le secret.** *Paper Plane* est un projet non annoncé, et votre fournisseur utilise deux abréviations dans ses e-mails. Ajoutez le nom de code, le nom complet et les deux abréviations à **Toujours masquer** avant de comparer trois devis de livraison ; pour des passages entiers sensibles comme les prix cibles, les formules ou la stratégie, ne fournissez que les sections réellement nécessaires à la comparaison.

**Service public · Masquez la date de naissance, gardez l’échéance.** Pour une correspondance dont l’utilisation avec une IA est autorisée, vérifiez les noms, numéros de téléphone, adresses postales et dates de naissance, puis demandez une chronologie qui distingue clairement la réception du 12 juin et la date limite de réponse du 19 juin. De retour dans Ma vue, les agents assurent le suivi avec les vrais noms.

**Enquêteurs et équipes chargées de dossiers · Trois témoins, un après-midi.** À partir de comptes rendus écrits dont l’utilisation est autorisée, attribuez à chaque témoin un alias stable et établissez qui a vu quoi directement, qui le tient d’une autre personne et où deux récits se contredisent. Vérifiez dans la vue du modèle qu’aucun nom, date de naissance ou numéro de téléphone n’a échappé au masquage, puis confrontez la chronologie aux originaux dans Ma vue.

**À la maison · Trier le courrier d’assurance d’un parent.** Vous avez simplement besoin de savoir quel justificatif manque et qui appeler demain. Laissez la détection masquer les noms et coordonnées, ajoutez tout numéro de contrat sensible à **Toujours masquer**, puis lisez votre liste d’appels terminée avec les vrais noms rétablis.

## Vous utilisez déjà un modèle de confidentialité ou un outil de caviardage ? Faut-il changer ?

- **Gardez votre solution** si vous avez déjà intégré un détecteur à vos systèmes avec un vocabulaire et un processus de vérification adaptés. Si vous voulez comparer la détection seule, vous pouvez évaluer indépendamment le modèle ouvert DeTars-PII.
- **Gardez votre solution** et ses outils spécialisés de caviardage et de vérification lorsque vous produisez une copie irréversiblement expurgée destinée à une diffusion externe. La Confidentialité auto garde vos originaux intacts et les brouillons de travail locaux contiennent les vrais noms.
- **Changez** si vous passez chaque semaine à remplacer les vrais noms avant de solliciter l’IA, puis à les rétablir après chaque révision. DeTars réunit la détection, l’attribution d’alias, la vérification et le rétablissement local dans une seule tâche.

## Vous choisissez un détecteur de données sensibles ? Posez deux questions opposées.

**Qu’est-ce qui a échappé au masquage ? Et combien de mots utiles ont été masqués ?**

Ne vous fiez pas aux seules moyennes. Testez un extrait fictif qui ressemble aux fichiers que vous manipulez réellement : un nom répété, deux entreprises aux noms proches, une date de naissance, une date de livraison et un code de projet que seule votre équipe reconnaîtrait :

> « Contact : Maya Brook. Date de naissance : 3 février 1990. Brookside Books livrera à Brookside Print au plus tard le 19 juin. Projet : Paper Plane. Prévenir Maya Brook après acceptation. »

**Publié par l’équipe DeTars · DeTars-PII 3.1**

Nous avons évalué les modèles sur 600 documents synthétiques nouvellement générés dans dix langues. Voici les résultats de trois modèles, moyennés sur les langues : **Non masqués** mesure la part des caractères sensibles restés visibles ; **Masqués à tort pour 1 000** compte les caractères ordinaires masqués pour mille caractères en entrée.

| Détecteur | Non masqués | Masqués à tort pour 1 000 |
|:--|--:|--:|
| DeTars-PII | **4.0%** | 12.2 |
| Urchade GLiNER multi-PII | 7.2% | 31.0 |
| OpenAI Privacy Filter | 21.3% | **7.1** |

Le compromis est clair. Sur cet ensemble de tests, DeTars-PII a laissé visible la plus faible part de texte sensible, tandis qu’OpenAI Privacy Filter a préservé davantage de texte ordinaire. Par langue, Urchade a laissé échapper moins de caractères sensibles que DeTars-PII en coréen et en portugais, au prix du masquage de plus du double de texte ordinaire.

Un détail du périmètre compte si vous travaillez sur des accords commerciaux : ce test évalue les noms d’entreprise, qu’OpenAI Privacy Filter ne traite pas comme une catégorie distincte. Avant de choisir, testez un échantillon fictif dans votre langue et votre format de document et jugez par vous-même.

[Résultats et conception du test](https://huggingface.co/DeTars/DeTars-PII) · [Comparer avec un texte fictif](https://huggingface.co/spaces/DeTars/DeTars-PII-Compare)

## Trois vérifications rapides pour votre première tâche

1. **Protégez les secrets connus avant l’envoi.** Ajoutez d’emblée les noms de clients, abréviations et codes de projet à **Toujours masquer** : l’aperçu montre ce qui a été détecté jusque-là, pas un audit exhaustif de chaque pièce jointe. Vérifiez aussi les paramètres de **recherche par nom réel** : les noms d’entreprise et les adresses peuvent être recherchés en clair par défaut ; désactivez donc ces recherches pour les tâches sensibles, ou demandez simplement à l’équipe de ne pas chercher sur le Web lorsqu’elle compare deux documents.
2. **Fournissez du texte extractible.** La Confidentialité auto fonctionne avec Word, PDF, Excel et les e-mails textuels ; elle ne floute pas les pixels des photos ou des pages numérisées. Gardez les documents réservés à un usage exclusivement local ou sur un réseau isolé dans leur environnement approuvé.
3. **Consultez le panneau pendant le travail et vérifiez le fichier final avant de l’envoyer.** Dans le panneau de confidentialité de la tâche, parcourez les termes réels, les alias et les décomptes ; toute omission corrigée s’applique aux requêtes suivantes. **Avant tout partage externe, vérifiez le livrable final lui-même** : un brouillon de travail local contient les vrais noms rétablis et n’est pas une copie caviardée.

[Retour au guide](/fr/switch/#office-work) · [Télécharger DeTars](/fr/download/)
