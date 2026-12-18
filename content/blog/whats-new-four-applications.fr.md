+++
title = "De vCISO à quatre applications : ce qui a changé dans resysto"
description = "resysto se compose désormais de quatre applications sur un même ensemble de données : CyberBoard pour la direction, CyberGov pour la gouvernance, CyberOps pour les opérations et CyberDev pour le développement sécurisé. Voici ce que fait chacune et ce qui arrive ensuite."
date = 2026-12-16
template = "blog_page.html"

[extra]
author_id = "matteo-brunati"
article_type = "informative"  # Options: "informative" or "technical"
tags = ["NIS2", "GRC", "Cyber Resilience"]
cover = "/images/features/screens/en/board-dashboard/summary.webp"
cover_alt = "Le tableau de bord de CyberBoard : écarts ouverts, incidents en cours et actions correctives en retard"
+++

Lorsque nous avons présenté resysto, c'était un espace de travail unique de RSSI virtuel : un endroit pour évaluer votre posture de sécurité, suivre vos actifs et planifier les étapes suivantes.

Depuis, resysto est entré en production chez des organisations et des prestataires de services. Travailler à leurs côtés nous a appris une chose simple :

> La direction, la fonction sécurité, l'équipe des opérations et les développeurs ont tous besoin des **mêmes faits**, mais pas du même écran.

resysto est donc désormais organisé en **quatre applications** : CyberBoard, CyberGov, CyberOps et CyberDev. Ce ne sont pas quatre produits distincts. Elles partagent un même ensemble de données :

- un actif enregistré dans CyberGov est le même actif que celui que vise une vulnérabilité dans CyberOps ;
- un incident géré dans CyberOps est le même que celui que la direction voit dans CyberBoard ;
- personne ne recopie d'information d'un outil à l'autre.

## CyberBoard : ce que la direction doit savoir

NIS 2 rend les organes de direction responsables de la cybersécurité. Ils doivent pouvoir la superviser sans devenir des spécialistes. [CyberBoard](/fr/features/cyberboard/) leur donne :

- un **tableau de bord** de la posture, des écarts ouverts, de l'avancement de la remédiation et des incidents, en termes clairs ;
- les **incidents en cours**, avec un point rédigé à leur intention par l'équipe qui gère chacun d'eux ;
- un **rapport PDF périodique** prêt à être présenté en conseil ;
- la **formation de la direction**, suivie et enregistrée au même endroit que celui où ils suivent les résultats.

![Les incidents en cours tels que CyberBoard les présente à la direction](/images/features/screens/en/board-incidents/incidents.webp)
*Les incidents en cours dans CyberBoard, lus dans le même registre que celui où travaille l'équipe sécurité.*

## CyberGov : une gouvernance fondée sur les preuves

[CyberGov](/fr/features/cybergov/) est l'aboutissement de l'ancien espace vCISO. Il contient les registres des actifs, des identités et des documents, et mesure votre posture de cybersécurité au regard des référentiels qui vous concernent.

L'évaluation peut être renseignée **avec l'aide de l'IA**. Le système lit vos politiques et procédures et propose une réponse pour chaque exigence, en citant le document et la page sur lesquels il s'est appuyé. Le relecteur vérifie la source avant de l'accepter.

![Une exigence d'une évaluation de posture, avec son niveau de maturité et les preuves qui l'étayent](/images/features/screens/en/vciso-posture/requirement-panel.webp)
*Une évaluation de posture exigence par exigence : chaque réponse indique son niveau de maturité et sa provenance.*

De l'évaluation découlent les **écarts** et une **feuille de route de remédiation**. Autour d'eux s'articulent les autres disciplines de la gouvernance :

- la gestion des risques, analyse d'impact sur l'activité comprise ;
- la continuité d'activité et l'assurance ;
- le risque tiers ;
- la protection des données.

## CyberOps : les opérations de sécurité au quotidien

[CyberOps](/fr/features/cyberops/) réunit les vulnérabilités, les avis de sécurité, les référentiels de configuration, les contrôles de posture et les flux réseau. L'équipe des opérations travaille sur des données à jour plutôt que sur des exports périodiques.

La **gestion des incidents** y est désormais intégrée elle aussi, et reprend ce qui était auparavant une application distincte. Lorsqu'un incident survient, CyberOps guide l'équipe dans l'évaluation NIS 2 du caractère important et dans les notifications dues aux autorités, avec toute la chronologie conservée dans un seul dossier.

![L'évaluation NIS 2 du caractère important d'un incident, avec sa décision motivée](/images/features/screens/en/inc-tracker/significance-decision.webp)
*L'évaluation NIS 2 du caractère important arrive préremplie, avec une décision motivée et les délais qui en découlent.*

## CyberDev : la sécurité dans le code que vous livrez

[CyberDev](/fr/features/cyberdev/) étend resysto aux logiciels qu'une organisation développe. Il :

- se connecte à vos dépôts de code et conserve la **SBOM** de chacun ;
- rassemble les constats sur le code issus de vos outils d'analyse dans **une seule file** à trier ;
- vérifie les **politiques de sécurité** que suit le développement et compte chaque verdict comme preuve de conformité.

Pour toute entreprise qui produit du logiciel, c'est là que le développement sécurisé devient visible pour la gouvernance.


![La file des constats sur le code dans CyberDev, issus de plusieurs scanners](/images/features/screens/en/dev-findings/findings.webp)
*Une seule file pour les constats de tous les scanners, avec gravité, dépôt et échéance.*

## Une seule plateforme en dessous

Les quatre applications reposent sur les mêmes [services de plateforme](/fr/features/platform-services/).

**Des données réelles au lieu de questionnaires.** 34 connecteurs lisent les outils que vous utilisez déjà, des plateformes d'identité et de cloud à la protection des postes et à l'hébergement de code. Lorsqu'un système n'est pas joignable depuis le cloud, un collecteur sur site fonctionne dans votre réseau et ne renvoie que les résultats.

![Le catalogue des connecteurs, regroupés par type](/images/features/screens/en/pl-connectors/available-connectors.webp)
*Le catalogue des connecteurs : chaque connexion appartient à une organisation et lit sa source jusqu'au bout.*

**Une IA qui propose, une personne qui décide.** L'IA fonctionne sur des modèles ouverts, sur nos propres serveurs en Italie. Elle propose des réponses, des synthèses et des classifications, en citant toujours ses sources, et une personne les examine. Vos documents ne sont pas envoyés à des fournisseurs d'IA tiers.

**Ouvert à vos agents IA.** Grâce aux jetons API et au Model Context Protocol (MCP), des agents comme Claude, Codex ou Cursor peuvent travailler dans resysto avec les mêmes permissions que le compte qui a émis le jeton. Les administrateurs peuvent révoquer un jeton à tout moment.

**La réglementation dans toute l'Europe.** Plus de 80 bibliothèques réglementaires sont incluses : NIS 2 telle que transposée par les États membres, ISO 27001, 22301 et 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, le RGPD, l'AI Act, le Cyber Resilience Act et le Data Act. Elles sont rattachées à un ensemble commun d'exigences et de contrôles : une preuve recueillie une fois compte pour chaque référentiel qui la demande.

**Conçu pour les prestataires de services.** Un hub multi-tenant permet aux MSSP et aux cabinets de conseil d'exploiter un tenant par client tout en partageant modèles de documents, bibliothèques et échelles d'évaluation.

**Quatre langues.** Anglais, italien, espagnol et français, pour l'interface, le manuel et le contenu des bibliothèques.

## La suite

Trois chantiers sont en tête de notre feuille de route :

1. **Cyber Resilience Act.** Les fabricants de produits comportant des éléments numériques devront gérer les vulnérabilités et documenter la sécurité tout au long du cycle de vie du produit. CyberDev est la base sur laquelle nous construisons cet accompagnement.
2. **Un panneau d'agent IA** dans le produit, pour que chacun puisse confier à un assistant un travail en plusieurs étapes et suivre ce qu'il fait.
3. **L'authentification unique (SSO) pour les entreprises**, afin que les organisations gèrent l'accès à resysto via leur propre fournisseur d'identité.

## Voyez-le sur votre propre organisation

Le moyen le plus rapide de comprendre resysto est de le voir fonctionner sur des données qui ressemblent aux vôtres. [Réservez une démo](/fr/access/) avec notre équipe, ou demandez un essai et évaluez la plateforme sur votre propre organisation.
