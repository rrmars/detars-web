import { withLocale } from "@/lib/site";
import {
  CREDITS_PER_USD,
  PADDLE_BUYER_TERMS_URL,
  caps,
  creditPacks,
  mailto,
  type Href,
  type LegalKey
} from "@/lib/legal";
import type { PageContent } from "@/lib/pages";

const n = (value: number) => value.toLocaleString("fr-FR");
const ext = (url: string, label: string) => `<a href="${url}" rel="noopener" target="_blank">${label}</a>`;

export function legalFr(href: Href): Record<LegalKey, PageContent> {
  const link = (route: string, label: string) => `<a href="${href(route)}">${label}</a>`;
  const updated = "Dernière mise à jour : 30 novembre 2026";
  const notice = (route: string) => `Cette page est une traduction. En cas de divergence, la <a href="${withLocale("en", route)}" hreflang="en">version anglaise</a> fait foi.`;
  const buyerTerms = ext(PADDLE_BUYER_TERMS_URL, "conditions d’achat de Paddle");

  return {
    pricing: {
      title: "Tarifs DeTars | Gratuit avec vos clés, crédits en option",
      description: `Avec vos propres clés API, DeTars est gratuit. Les crédits DeTars sont facultatifs et donnent accès aux modèles officiels : 1 USD = ${CREDITS_PER_USD} crédits, taxes comprises.`,
      kicker: "Tarifs",
      h1: "Gratuit avec vos clés. <span class='o'>Des crédits si vous le souhaitez.</span>",
      updated,
      notice: notice("/pricing"),
      answer:
        `Plus de 20 fournisseurs de modèles sont compatibles. Si vous utilisez vos propres clés API, DeTars ne vous facture rien. Vous préférez ne pas gérer de clés ? Achetez des crédits DeTars pour utiliser les modèles officiels dans l’application. 1 USD = ${CREDITS_PER_USD} crédits, taxes comprises.`,
      sections: [
        {
          h2: "Lots de crédits",
          id: "packs",
          blocks: [
            {
              type: "table",
              caption: "Lots de crédits DeTars",
              head: ["Prix en USD, taxes comprises", "Crédits"],
              rows: creditPacks.map((p) => [`${n(p.usd)} $`, n(p.credits)])
            },
            {
              type: "list",
              items: [
                `<b>1 USD = ${CREDITS_PER_USD} crédits.</b> Le tarif unitaire est le même pour tous les lots.`,
                "<b>Taxes comprises.</b> Les prix en dollars américains incluent déjà les taxes sur les ventes ou la TVA applicables, calculées par Paddle lors du paiement.",
                "<b>Validité.</b> Toute durée de validité est indiquée à l’achat. Nous pouvons ponctuellement modifier les règles d’utilisation des crédits.",
                "<b>Les lots et tarifs peuvent changer.</b> Le tableau présente l’offre actuelle."
              ]
            }
          ]
        },
        {
          h2: "Vos propres clés restent gratuites chez DeTars",
          blocks: [
            {
              type: "p",
              html:
                "DeTars accepte les clés API de plus de 20 fournisseurs et ne facture rien pour leur utilisation. Vous réglez directement votre fournisseur selon votre contrat avec lui. Les crédits s’adressent à ceux qui souhaitent utiliser les modèles officiels sans configurer de clés."
            }
          ]
        },
        {
          h2: "Comment les crédits sont décomptés",
          blocks: [
            {
              type: "list",
              items: [
                "Chaque requête à un modèle officiel consomme des crédits selon le nombre de jetons de votre envoi et de la réponse. Le tarif varie selon le modèle.",
                "L’application affiche le coût de chaque requête pour vous permettre de suivre votre consommation.",
                "La liste des modèles officiels et leurs tarifs peuvent évoluer. Aucun changement ne s’applique aux requêtes déjà terminées.",
                "Les crédits ne servent que dans DeTars pour les modèles officiels et les autres fonctions facturées en crédits. Ce n’est pas de l’argent : ils n’ont aucune valeur monétaire et ne peuvent être retirés, cédés ou revendus."
              ]
            }
          ]
        },
        {
          h2: "Acheter des crédits",
          blocks: [
            {
              type: "p",
              html:
                "Il n’y a pas de boutique en ligne. L’achat se fait dans l’application DeTars, qui ouvre la page de paiement de Paddle. En tant que vendeur officiel (Merchant of Record), Paddle traite le paiement, gère les taxes et vous envoie le reçu. Nous ne voyons jamais votre numéro de carte."
            }
          ]
        },
        {
          h2: "Remboursements et conditions",
          blocks: [
            {
              type: "p",
              html: `Les achats sont en principe définitifs et non remboursables. Consultez notre ${link("/refund", "politique de remboursement")} pour les détails. Nos ${link("/terms", "conditions d’utilisation")} régissent les crédits.`
            }
          ]
        }
      ],
      cta: { label: "Télécharger l’application pour acheter des crédits →", route: "/download" }
    },

    terms: {
      title: "Conditions d’utilisation | DeTars",
      description:
        "Conditions régissant l’utilisation de l’application, des comptes et des crédits DeTars, du service de modèles officiels et de ce site.",
      kicker: "Informations juridiques",
      h1: "Conditions d’utilisation",
      doc: true,
      updated,
      notice: notice("/terms"),
      answer:
        "Ces conditions régissent votre utilisation de DeTars. Les crédits prépayés permettent d’utiliser les modèles officiels et les autres fonctions facturées en crédits dans l’application. Ils n’ont aucune valeur monétaire et toute durée de validité est précisée à l’achat. Les achats sont en principe définitifs. Paddle traite les paiements en tant que vendeur officiel. Les Services et les résultats de l’IA sont fournis en l’état. Le droit de Singapour s’applique et les litiges sont réglés par arbitrage à Singapour.",
      sections: [
        {
          h2: "1. Accord",
          id: "agreement",
          blocks: [
            {
              type: "p",
              html: "Les présentes conditions d’utilisation (« Conditions ») constituent un accord entre vous et DeTars (« DeTars » ou « nous »). Elles régissent l’accès à l’application, aux comptes et aux crédits DeTars, au service de modèles officiels et à ce site (ensemble, les « Services »), ainsi que leur utilisation."
            },
            {
              type: "p",
              html: "En accédant aux Services ou en les utilisant, vous acceptez ces Conditions. Si vous ne les acceptez pas, vous ne devez ni y accéder ni les utiliser."
            }
          ]
        },
        {
          h2: "2. Les Services",
          blocks: [
            {
              type: "p",
              html:
                "DeTars est un assistant IA de bureau qui fonctionne sur votre ordinateur. Nous ne facturons rien si vous utilisez vos propres clés API. Plus de 20 fournisseurs de modèles sont compatibles. Votre contrat avec chaque fournisseur régit votre utilisation de ses services. Vous pouvez aussi acheter des crédits DeTars pour utiliser les modèles officiels dans l’application sans gérer vos propres clés."
            },
            {
              type: "p",
              html:
                "L’utilisation de l’application DeTars par une organisation ou pour son compte nécessite une licence commerciale payante de DeTars si, sociétés affiliées comprises, elle emploie plus de 28 personnes ou a réalisé un chiffre d’affaires supérieur à 880 000 USD au dernier exercice. DeTars apprécie raisonnablement si ces seuils sont franchis et quels revenus retenir. Contactez-nous en cas de doute. Tant que DeTars n’a pas officiellement annoncé sur ce site ou dans l’application la mise en vente de la licence, ces organisations peuvent utiliser l’application gratuitement. Elles bénéficient ensuite d’une période transitoire gratuite de 188 jours à compter de l’annonce. Au-delà, la poursuite de l’utilisation exige une licence commerciale. Toute organisation qui franchit pour la première fois l’un des seuils après l’annonce, y compris à la suite d’une acquisition, dispose d’un délai raisonnable pour obtenir la licence. L’usage individuel non professionnel n’est pas concerné. La gratuité au sens des présentes Conditions ne vise que la licence d’utilisation de l’application. Les crédits DeTars, services de modèles officiels, Packs, fonctions et autres services payants sont facturés séparément selon leurs propres tarifs et conditions. L’application est aussi soumise au contrat de licence qu’elle contient."
            },
            {
              type: "p",
              html:
                "Certains Packs et certaines fonctions peuvent être payants, par abonnement, achat unique ou en crédits. Le contenu, le prix et les modalités de renouvellement éventuelles sont précisés avant l’achat. L’abonnement se renouvelle automatiquement jusqu’à sa résiliation, qui prend effet à la fin de la période de facturation en cours. Nous pouvons modifier ou retirer les Packs et fonctions payantes à notre discrétion. Un achat unique donne le droit d’utiliser le Pack tant que nous le proposons."
            }
          ]
        },
        {
          h2: "3. Conditions d’accès et comptes",
          id: "account",
          blocks: [
            {
              type: "list",
              items: [
                "Vous devez avoir au moins 16 ans. Les Services ne s’adressent pas aux enfants.",
                "Vous vous connectez avec Google via notre fournisseur d’identité Auth0 (Okta). Un compte est nécessaire pour acheter ou utiliser des crédits.",
                "Vous devez nous fournir des informations exactes, notamment à la création du compte et lorsque vous nous contactez.",
                "Vous êtes responsable de toute activité sur votre compte DeTars et de la sécurité de votre compte Google."
              ]
            }
          ]
        },
        {
          h2: "4. Crédits DeTars",
          id: "credits",
          blocks: [
            {
              type: "list",
              items: [
                `Les crédits sont vendus par lots. 1 USD = ${CREDITS_PER_USD} crédits. Retrouvez les lots disponibles sur notre ${link("/pricing", "page des tarifs")}.`,
                "Les crédits servent à payer (a) les modèles officiels DeTars, par requête selon les jetons consommés, le coût de chaque requête étant affiché dans l’application ; et (b) les autres fonctions et services payants facturés en crédits, par exemple des tâches à prix fixe ou des ensembles de livrables, lorsque nous les proposons.",
                "Le tarif indiqué dans l’application pour chaque fonction s’applique. Il peut être fixe ou dépendre du travail réellement effectué, auquel cas le montant final peut n’être connu qu’à la fin de la tâche.",
                "Les crédits consommés ne sont généralement pas restitués, même si le résultat vous déçoit ou si vous changez le périmètre de la tâche. Nous pouvons les rétablir à notre discrétion, par exemple si une tâche échoue de notre fait.",
                "Nous pouvons modifier à tout moment et à notre discrétion les lots, les prix, les modèles officiels et leurs tarifs, les fonctions facturées en crédits et leurs prix. Les changements ne s’appliquent jamais aux requêtes ou tâches terminées.",
                "Les crédits sont utilisables uniquement dans les Services.",
                "Les crédits ne sont pas de l’argent. Ils n’ont aucune valeur monétaire et ne peuvent être retirés, transférés, revendus ou échangés. Ils sont liés à votre compte DeTars.",
                "Toute durée de validité est indiquée à l’achat. Nous pouvons modifier les règles à notre discrétion, sans raccourcir la validité des crédits déjà achetés."
              ]
            }
          ]
        },
        {
          h2: "5. Paiements",
          id: "payments",
          blocks: [
            {
              type: "list",
              items: [
                "Paddle.com est le vendeur officiel et revendeur pour tous les achats. Paddle traite le paiement et gère les taxes sur les ventes, la TVA, les factures et les remboursements.",
                `Les ${buyerTerms} s’appliquent à chaque achat en complément des présentes Conditions.`,
                "Les prix en dollars américains incluent les taxes sur les ventes ou la TVA applicables, calculées par Paddle au paiement.",
                "L’achat est lancé dans l’application DeTars, qui ouvre la page de paiement de Paddle. Nous ne voyons et ne conservons jamais votre numéro de carte complet.",
                "Nous pouvons limiter les achats, notamment sur les nouveaux comptes ou pour prévenir la fraude.",
                "Nous pouvons refuser ou annuler une commande à notre discrétion, par exemple en cas de soupçon de fraude. Si nous l’annulons avant livraison, le paiement sera remboursé."
              ]
            }
          ]
        },
        {
          h2: "6. Remboursements et rétrofacturations",
          id: "refunds",
          blocks: [
            {
              type: "p",
              html: `Tout achat est définitif et non remboursable, sauf obligation légale ou disposition contraire des ${buyerTerms}. Nous pouvons accorder un remboursement à notre discrétion ; voir notre ${link("/refund", "politique de remboursement")}.`
            },
            {
              type: "p",
              html:
                "En cas de rétrofacturation ou d’autre annulation du paiement, nous retirerons les crédits correspondants de votre compte et pourrons suspendre celui-ci et contester la rétrofacturation."
            }
          ]
        },
        {
          h2: "7. Utilisation autorisée",
          id: "acceptable-use",
          intro: "Il est interdit de faire ou de tenter de faire ce qui suit :",
          blocks: [
            {
              type: "list",
              items: [
                "utiliser les Services pour créer, stocker ou partager du contenu illicite ou mener une activité illégale ;",
                "enregistrer, transcrire ou analyser les conversations d’autrui sans l’information ou le consentement exigés par la loi ;",
                "cloner ou imiter la voix d’une personne sans son autorisation ou présenter des paroles de synthèse comme réellement prononcées par elle ;",
                "revendre ou partager l’accès aux modèles officiels, à notre API ou à votre compte (utiliser les Résultats pour votre travail ou vos clients n’est pas revendre l’accès) ;",
                "contourner les limites de fréquence, d’achat ou toute autre limite des Services ;",
                "attaquer, sonder, surcharger ou perturber les Services ou gêner les autres utilisateurs ;",
                "procéder à l’ingénierie inverse du service de modèles officiels ou contourner ses mesures de sécurité ou d’authentification ;",
                "utiliser ce service pour développer des modèles d’IA concurrents des modèles officiels ;",
                "enfreindre les règles d’utilisation des fournisseurs des modèles officiels en utilisant les Services."
              ]
            }
          ]
        },
        {
          h2: "8. Entrées et Résultats",
          id: "content",
          blocks: [
            {
              type: "p",
              html:
                "Les « Entrées » désignent les instructions et autres contenus que vous transmettez via les Services. Les « Résultats » sont les contenus générés en réponse."
            },
            {
              type: "list",
              items: [
                "Vous conservez vos droits sur vos Entrées. Vous nous autorisez à les traiter et à les transmettre dans la mesure nécessaire aux Services, par exemple au fournisseur du modèle qui produit la réponse.",
                "Dans nos rapports avec vous, nous vous cédons tous les droits, titres et intérêts que nous pourrions détenir sur les Résultats.",
                "Il vous appartient de disposer des droits nécessaires sur vos Entrées. Vous êtes responsable de votre utilisation des Résultats.",
                "Les Résultats ne sont pas nécessairement uniques. D’autres utilisateurs peuvent obtenir des résultats similaires ou identiques, auxquels vos droits ne s’étendent pas."
              ]
            }
          ]
        },
        {
          h2: "9. Commentaires",
          blocks: [
            {
              type: "p",
              html:
                "Nous pouvons utiliser librement vos commentaires et suggestions sur les Services à toute fin, sans obligation ni rémunération à votre égard."
            }
          ]
        },
        {
          h2: "10. Services tiers",
          blocks: [
            {
              type: "p",
              html:
                "Les Services interagissent avec des services tiers, notamment OpenRouter, les fournisseurs des modèles officiels, des messageries comme Telegram et les fournisseurs auxquels vous accédez avec vos clés API. Leurs propres conditions et politiques régissent leur utilisation. Nous ne sommes responsables ni de ces services, ni de leur disponibilité, ni de leur contenu."
            }
          ]
        },
        {
          h2: "11. Résultats de l’IA et actions de l’agent",
          blocks: [
            {
              type: "p",
              html:
                "Les modèles d’IA font des erreurs. Les Résultats peuvent être inexacts, incomplets ou obsolètes. Vous êtes seul responsable de leur utilisation. Vérifiez indépendamment les informations importantes avant de vous y fier."
            },
            {
              type: "p",
              html:
                "DeTars peut agir sur votre ordinateur. Selon les autorisations accordées, il peut lire, créer, modifier ou supprimer des fichiers, exécuter des commandes et envoyer des messages ou données à d’autres applications et services. Vous décidez des accès et devez contrôler les actions importantes et sauvegarder vos données essentielles. Dans la mesure permise par la loi, DeTars ne répond pas des pertes ou dommages résultant d’actions effectuées dans le cadre de ces autorisations."
            },
            {
              type: "p",
              html:
                "Le Pack consacré aux actions boursières fournit uniquement des informations et des relevés, pas de conseils en investissement. Le Pack pour animaux ne pose pas de diagnostic et ne remplace pas un vétérinaire habilité."
            }
          ]
        },
        {
          h2: "12. Confidentialité",
          blocks: [
            {
              type: "p",
              html: `Notre ${link("/privacy", "politique de confidentialité")} décrit la collecte, l’utilisation et le partage des données personnelles dans le cadre des Services.`
            }
          ]
        },
        {
          h2: "13. Modification des Services",
          blocks: [
            {
              type: "p",
              html:
                "Nous pouvons à tout moment et à notre discrétion modifier, suspendre ou arrêter tout ou partie des Services, y compris les fonctions, Packs, modèles officiels et leurs tarifs."
            }
          ]
        },
        {
          h2: "14. Suspension et résiliation",
          id: "suspension",
          blocks: [
            {
              type: "p",
              html:
                "Nous pouvons suspendre ou supprimer votre accès à tout ou partie des Services à tout moment, avec ou sans préavis, si nous estimons que vous avez enfreint ces Conditions ou les règles des fournisseurs des modèles officiels, en cas de fraude, d’abus ou de rétrofacturation, pour respecter la loi ou pour protéger les Services ou les autres utilisateurs."
            },
            {
              type: "p",
              html:
                "Si nous fermons votre compte pour violation des Conditions, les crédits inutilisés sont perdus dans la mesure permise par la loi."
            },
            {
              type: "p",
              html: `Vous pouvez cesser d’utiliser les Services à tout moment. Pour supprimer votre compte, écrivez à ${mailto}.`
            },
            {
              type: "p",
              html:
                "Les dispositions qui doivent par nature survivre à la résiliation restent applicables, notamment celles sur les remboursements, les Entrées et Résultats, les exclusions de garantie, la limitation de responsabilité, l’indemnisation et le droit applicable."
            }
          ]
        },
        {
          h2: "15. Exclusion de garanties",
          id: "disclaimer",
          blocks: [
            {
              type: "p",
              html: caps(
                "Dans toute la mesure permise par la loi, les Services et tous les Résultats sont fournis en l’état et selon leur disponibilité, sans garantie expresse, implicite ou légale. DeTars exclut toute garantie, notamment de qualité marchande, d’adéquation à un usage particulier, d’absence de violation des droits de tiers, d’exactitude ou de fonctionnement ininterrompu ou sans erreur."
              )
            }
          ]
        },
        {
          h2: "16. Limitation de responsabilité",
          id: "liability",
          blocks: [
            {
              type: "p",
              html: caps(
                "Dans toute la mesure permise par la loi, DeTars ne répond en aucun cas des dommages indirects, accessoires, spéciaux, consécutifs ou punitifs, ni des pertes de bénéfices, de données ou de valeur commerciale découlant des Services ou des Conditions ou s’y rapportant, quels qu’en soient la cause et le fondement juridique, même après avoir été informé de leur éventualité."
              )
            },
            {
              type: "p",
              html: caps(
                "Dans toute la mesure permise par la loi, la responsabilité totale cumulée de DeTars pour l’ensemble des réclamations liées aux Services ou aux Conditions ne dépassera pas le plus élevé des deux montants suivants : (a) les sommes versées pour les Services, y compris via Paddle, dans les six mois précédant le fait générateur ou (b) 100 USD."
              )
            },
            {
              type: "p",
              html:
                "Rien n’exclut ni ne limite une responsabilité qui ne peut légalement l’être, ni ne vous prive des droits du consommateur reconnus par la loi de votre pays de résidence."
            }
          ]
        },
        {
          h2: "17. Indemnisation",
          blocks: [
            {
              type: "p",
              html:
                "Dans la mesure permise par la loi, vous indemniserez et garantirez DeTars contre toute réclamation, perte, responsabilité, tout dommage, coût ou frais, y compris les frais juridiques raisonnables, découlant de votre violation des Conditions, de votre usage abusif des Services, de vos Entrées ou de votre violation d’une loi ou des droits d’un tiers, ou s’y rapportant."
            }
          ]
        },
        {
          h2: "18. Droit applicable et litiges",
          id: "governing-law",
          blocks: [
            {
              type: "p",
              html:
                "Les Conditions et tout litige ou réclamation liés à celles-ci ou aux Services sont régis par le droit de Singapour, à l’exclusion de ses règles de conflit de lois. Ils sont tranchés par arbitrage à Singapour sous l’égide du Singapore International Arbitration Centre (SIAC), conformément à son règlement en vigueur à l’ouverture de la procédure. L’arbitrage a lieu en anglais et la sentence est définitive. DeTars peut néanmoins demander à toute juridiction compétente une injonction ou toute autre mesure provisoire pour faire cesser une atteinte à sa propriété intellectuelle."
            },
            {
              type: "p",
              html: `Avant de déposer une réclamation, vous acceptez de nous contacter à ${mailto} et de tenter pendant 30 jours de régler le litige à l’amiable.`
            },
            {
              type: "p",
              html:
                "Si vous êtes consommateur, cette section ne vous prive ni des protections impératives de la loi de votre pays de résidence ni du droit d’y saisir les tribunaux lorsque la loi le prévoit."
            }
          ]
        },
        {
          h2: "19. Force majeure",
          blocks: [
            {
              type: "p",
              html:
                "Nous ne répondons pas des retards ou manquements dus à des événements échappant à notre contrôle raisonnable, notamment catastrophes naturelles, épidémies, guerres, terrorisme, troubles civils, conflits sociaux, actes des pouvoirs publics, cyberattaques ou défaillances d’Internet, de réseaux de distribution, d’hébergeurs ou de fournisseurs de modèles."
            }
          ]
        },
        {
          h2: "20. Dispositions générales",
          blocks: [
            {
              type: "list",
              items: [
                `<b>Intégralité de l’accord.</b> Les Conditions, notre ${link("/privacy", "politique de confidentialité")}, notre ${link("/refund", "politique de remboursement")}, le contrat de licence inclus dans l’application et, pour les achats, les ${buyerTerms} constituent l’intégralité de notre accord avec vous sur les Services.`,
                "<b>Divisibilité.</b> Toute disposition jugée invalide ou inapplicable sera appliquée dans toute la mesure permise. Les autres resteront pleinement en vigueur.",
                "<b>Absence de renonciation.</b> Ne pas appliquer une disposition ne vaut pas renonciation à l’appliquer ultérieurement.",
                "<b>Cession.</b> Nous pouvons céder ou transférer tout ou partie des Conditions sans votre accord. Vous ne pouvez le faire sans notre accord écrit préalable.",
                "<b>Langue.</b> Ces Conditions sont rédigées en anglais. En cas de divergence avec une traduction, la version anglaise prévaut."
              ]
            }
          ]
        },
        {
          h2: "21. Modification des Conditions",
          blocks: [
            {
              type: "p",
              html:
                "Nous pouvons réviser ces Conditions à notre discrétion. Nous publierons la nouvelle version ici et actualiserons la date en haut de page. En cas de changement important, nous vous avertirons par un moyen raisonnable, par exemple par courriel ou dans l’application. En continuant à utiliser les Services après l’entrée en vigueur des Conditions révisées, vous les acceptez."
            }
          ]
        },
        {
          h2: "22. Contact",
          blocks: [{ type: "p", html: `Pour toute question sur ces Conditions, écrivez à ${mailto}.` }]
        }
      ]
    },

    privacy: {
      title: "Politique de confidentialité | DeTars",
      description:
        "Quelles données personnelles DeTars traite, pourquoi, avec quels prestataires et comment y accéder ou les supprimer. Vos conversations restent sur votre appareil. Nous ne vendons pas vos données.",
      kicker: "Informations juridiques",
      h1: "Politique de confidentialité",
      doc: true,
      updated,
      notice: notice("/privacy"),
      answer:
        "L’application DeTars conserve vos conversations et sa mémoire sur votre appareil. Pour gérer les comptes, les crédits et les modèles officiels, nous traitons un nombre limité de données personnelles : informations de compte, clés d’appareil, relevés d’utilisation et commandes. Nos bases de données ne conservent pas le contenu de vos instructions ou des réponses. Nous ne vendons pas de données personnelles.",
      sections: [
        {
          h2: "1. Qui sommes-nous ?",
          blocks: [
            {
              type: "p",
              html: `DeTars (« DeTars » ou « nous ») est responsable des données personnelles décrites ici. Cette politique couvre l’application, les comptes et les crédits DeTars, le service de modèles officiels et ce site (ensemble, les « Services »). Contact : ${mailto}.`
            }
          ]
        },
        {
          h2: "2. Données conservées sur votre appareil",
          id: "local",
          blocks: [
            {
              type: "p",
              html:
                "L’application fonctionne sur votre ordinateur. Vos conversations, la mémoire constituée par l’application et les fichiers qu’elle utilise restent sur votre disque. Vous pouvez les consulter et les supprimer à tout moment sur votre appareil."
            },
            {
              type: "p",
              html:
                "Pour exécuter une fonction, les contenus nécessaires (instructions, fichiers, sons ou transcriptions, par exemple) sont envoyés aux prestataires d’IA, de traitement vocal ou autres concernés, directement ou via notre passerelle, selon leurs propres politiques (section 4). Si vous communiquez avec DeTars via Telegram, Slack, Feishu, WeChat ou une autre messagerie, vos messages transitent par ce service et relèvent de sa politique de confidentialité."
            }
          ]
        },
        {
          h2: "3. Données traitées sur nos serveurs",
          id: "data",
          blocks: [
            {
              type: "list",
              items: [
                "<b>Compte :</b> adresse électronique, nom et identifiant de compte issus de la connexion Google.",
                "<b>Appareil :</b> son identifiant et sa clé publique, qui servent à vérifier qu’il signe les requêtes, ainsi que les renseignements de base transmis par l’application à l’enregistrement (nom de l’appareil, système d’exploitation et version, type de processeur, par exemple).",
                "<b>Utilisation des modèles officiels :</b> horodatage, modèle, nombre de jetons et crédits déduits pour chaque requête.",
                "<b>Commandes et paiements :</b> numéro de commande, lot, montant et état. Nous ne recevons ni ne conservons le numéro de carte complet. Les notifications de paiement de Paddle conservées avec la commande peuvent mentionner le type de carte, ses quatre derniers chiffres, sa date d’expiration et le nom du titulaire.",
                "<b>Assistance :</b> vos courriels et nos réponses."
              ]
            },
            {
              type: "p",
              html:
                "Ces données servent à gérer le compte, vérifier les appareils, exploiter et facturer les modèles officiels, traiter commandes et remboursements, prévenir fraudes et abus et répondre aux demandes d’assistance."
            }
          ]
        },
        {
          h2: "4. Vos instructions et les réponses",
          id: "content",
          blocks: [
            {
              type: "p",
              html:
                "<b>Avec les modèles officiels DeTars, nous ne conservons pas le contenu de vos instructions ni des réponses dans nos bases de données.</b> Ces contenus transitent via notre passerelle par OpenRouter et le fournisseur du modèle pour générer la réponse, selon leurs propres politiques."
            },
            {
              type: "p",
              html:
                "Comme la plupart des services en ligne, nous tenons des journaux d’exploitation et de sécurité pour assurer le fonctionnement, la protection et le dépannage des Services. Des fragments limités de requêtes ou de réponses peuvent s’y retrouver incidemment, par exemple lorsqu’un fournisseur renvoie une erreur. Nous ne les conservons que le temps nécessaire à ces fins."
            },
            {
              type: "p",
              html:
                "Pour aider OpenRouter à prévenir les abus, nous lui transmettons un identifiant pseudonyme dérivé de votre compte, jamais votre nom ni votre adresse électronique."
            },
            {
              type: "p",
              html:
                "Avec vos propres clés API, les requêtes vont au fournisseur configuré, selon votre contrat avec lui. Elles n’utilisent ni crédits DeTars ni passerelle des modèles officiels."
            }
          ]
        },
        {
          h2: "5. Paiements",
          blocks: [
            {
              type: "p",
              html:
                "Paddle est le vendeur officiel des crédits DeTars. Lors du paiement, Paddle recueille vos coordonnées de paiement, votre adresse électronique et vos informations de facturation et les traite selon sa politique de confidentialité. Nous lui indiquons le compte concerné au moyen d’un identifiant interne. Paddle nous informe des paiements, remboursements et rétrofacturations."
            }
          ]
        },
        {
          h2: "6. Ce site",
          id: "website",
          blocks: [
            {
              type: "p",
              html:
                "Ce site n’utilise ni outil d’analyse d’audience ni cookie de suivi. Son hébergeur GitHub Pages peut consigner des données techniques comme l’adresse IP pour servir et protéger le site. Votre navigateur demande les polices Google Fonts aux serveurs de Google. La page <code>/pay</code> charge le module de paiement de Paddle, qui dépose ses propres cookies."
            }
          ]
        },
        {
          h2: "7. Prestataires et communication de données",
          id: "processors",
          intro:
            "Les prestataires suivants nous aident à exploiter les Services. Nous ne partageons que les données nécessaires à leur fourniture, dans le respect des conditions et engagements de protection des données de ces prestataires.",
          blocks: [
            {
              type: "list",
              items: [
                "<b>Cloudflare :</b> hébergement et infrastructure de nos serveurs, passerelle et bases de données.",
                "<b>Auth0 (Okta) :</b> connexion.",
                "<b>Google :</b> connexion.",
                "<b>Paddle :</b> paiements, en tant que vendeur officiel.",
                "<b>OpenRouter et les fournisseurs de modèles auxquels il transmet les requêtes :</b> génération des réponses des modèles officiels.",
                "<b>Autres prestataires d’IA, de traitement vocal et de services :</b> exécution des fonctions que vous choisissez.",
                "<b>GitHub Pages :</b> hébergement de ce site."
              ]
            },
            {
              type: "p",
              html:
                "Ces prestataires peuvent traiter des données hors de votre pays, notamment aux États-Unis. Nous pouvons aussi communiquer des données personnelles si la loi l’exige ou pour protéger DeTars et ses utilisateurs contre les fraudes ou abus."
            }
          ]
        },
        {
          h2: "8. Bases légales",
          id: "legal-bases",
          intro: "Si le RGPD de l’Union européenne ou du Royaume-Uni s’applique, nous fondons le traitement de vos données personnelles sur les bases suivantes :",
          blocks: [
            {
              type: "list",
              items: [
                "<b>Exécution de notre contrat :</b> fourniture du compte, des crédits et des modèles officiels.",
                "<b>Intérêts légitimes :</b> sécurité des Services, prévention des fraudes et abus et amélioration des Services à partir de données d’exploitation, et non de vos conversations.",
                "<b>Obligations légales :</b> conservation des pièces fiscales et comptables.",
                "<b>Consentement :</b> lorsque nous vous le demandons. Vous pouvez le retirer à tout moment."
              ]
            }
          ]
        },
        {
          h2: "9. Durées de conservation",
          blocks: [
            {
              type: "list",
              items: [
                "Données de compte et d’appareil : tant que le compte existe.",
                "Commandes et paiements : pendant la durée imposée par la législation fiscale et comptable.",
                "Relevés d’utilisation : le temps nécessaire à la facturation et à l’assistance.",
                "Journaux d’exploitation et de sécurité : uniquement le temps nécessaire au fonctionnement, à la protection et au dépannage des Services."
              ]
            }
          ]
        },
        {
          h2: "10. Vos droits",
          id: "rights",
          blocks: [
            {
              type: "p",
              html: `Selon votre lieu de résidence, des lois comme le RGPD européen ou britannique et le CCPA vous donnent notamment le droit d’accéder à vos données, de les rectifier, de les supprimer, d’en obtenir une copie, de vous opposer au traitement ou d’en demander la limitation. Écrivez à ${mailto}, de préférence depuis votre adresse de connexion. Nous pourrons vérifier votre identité et répondrons dans le délai légal. Après suppression du compte, les commandes restent archivées pendant la durée légale. Vous pouvez aussi saisir votre autorité locale de protection des données.`
            }
          ]
        },
        {
          h2: "11. Aucune vente de données personnelles",
          blocks: [
            {
              type: "p",
              html: "Nous ne vendons pas de données personnelles et n’en partageons pas à des fins publicitaires."
            }
          ]
        },
        {
          h2: "12. Enfants",
          blocks: [
            {
              type: "p",
              html: `Les Services sont réservés aux personnes de 16 ans et plus et ne s’adressent pas aux enfants. Si vous pensez qu’un enfant nous a transmis des données personnelles, écrivez à ${mailto} et nous les supprimerons.`
            }
          ]
        },
        {
          h2: "13. Sécurité",
          blocks: [
            {
              type: "p",
              html:
                "Nous prenons des mesures techniques et organisationnelles raisonnables pour protéger les données personnelles. Les connexions sont chiffrées, chaque appareil s’identifie avec sa propre clé et l’accès à nos systèmes est restreint. Aucune méthode de transmission ou de stockage n’est toutefois totalement sûre. Si la loi l’exige, nous vous informerons de toute violation de données personnelles vous concernant."
            }
          ]
        },
        {
          h2: "14. Modifications de cette politique",
          blocks: [
            {
              type: "p",
              html:
                "Nous pouvons actualiser cette politique. Nous publierons la nouvelle version ici avec une nouvelle date en haut de page. En cas de changement important, nous vous préviendrons par un moyen raisonnable, notamment par courriel ou dans l’application."
            }
          ]
        },
        {
          h2: "15. Contact",
          blocks: [{ type: "p", html: `Pour toute question sur cette politique ou notre traitement de vos données, écrivez à ${mailto}.` }]
        }
      ]
    },

    refund: {
      title: "Politique de remboursement | DeTars",
      description:
        "Les achats DeTars sont définitifs et non remboursables, sauf obligation légale ou disposition contraire des conditions d’achat de Paddle. Nous pouvons toutefois accorder un remboursement à notre discrétion.",
      kicker: "Informations juridiques",
      h1: "Politique de remboursement",
      doc: true,
      updated,
      notice: notice("/refund"),
      answer: `Tout achat est définitif et non remboursable, sauf obligation légale ou disposition contraire des conditions d’achat de Paddle. En cas de problème, envoyez l’adresse électronique de votre compte et le numéro de commande à ${mailto}. Nous pouvons accorder un remboursement à notre discrétion.`,
      sections: [
        {
          h2: "1. Principe",
          blocks: [
            {
              type: "p",
              html: `Tout achat, y compris les lots de crédits, abonnements à des Packs et achats uniques, est définitif et non remboursable, sauf obligation légale ou disposition contraire des ${buyerTerms}. Résilier un abonnement empêche les renouvellements futurs sans rembourser la période en cours.`
            }
          ]
        },
        {
          h2: "2. Remboursements discrétionnaires",
          blocks: [
            {
              type: "p",
              html:
                "Dans d’autres cas, nous pouvons à notre discrétion accorder un remboursement ou rétablir des crédits. Cela ne nous oblige pas à faire de même dans d’autres circonstances."
            }
          ]
        },
        {
          h2: "3. Demander un remboursement",
          blocks: [
            {
              type: "p",
              html: `Envoyez à ${mailto} l’adresse électronique de votre compte DeTars et le numéro de commande, ou votre reçu Paddle. Vous pouvez aussi contacter directement Paddle via le lien du courriel contenant votre reçu.`
            }
          ]
        },
        {
          h2: "4. Traitement des remboursements",
          blocks: [
            {
              type: "p",
              html:
                "Notre vendeur officiel Paddle effectue les remboursements approuvés sur le moyen de paiement initial. Les crédits ou l’achat remboursés sont retirés du compte. Le délai dépend de votre banque ou de l’émetteur de votre carte."
            }
          ]
        },
        {
          h2: "5. Rétrofacturations",
          blocks: [
            {
              type: "p",
              html:
                "En cas de problème, contactez-nous avant de contester le paiement auprès de votre banque ou de l’émetteur de votre carte. En cas de rétrofacturation ou d’autre annulation du paiement, nous retirerons les crédits ou l’achat correspondants de votre compte et pourrons suspendre celui-ci et contester la rétrofacturation."
            }
          ]
        },
        {
          h2: "6. Vos droits légaux",
          blocks: [
            {
              type: "p",
              html: `Cette politique ne porte pas atteinte aux droits que la loi de votre pays de résidence vous confère en tant que consommateur. Nos ${link("/terms", "conditions d’utilisation")} régissent vos achats de manière générale.`
            }
          ]
        },
        {
          h2: "7. Contact",
          blocks: [
            {
              type: "p",
              html: `Pour toute question sur cette politique, écrivez à ${mailto}. Indiquez votre numéro de commande pour que nous retrouvions votre achat.`
            }
          ]
        }
      ]
    }
  };
}
