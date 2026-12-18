+++
title = "Sous-traitants ultérieurs"
description = "Liste des sous-traitants ultérieurs auxquels Agorà Security S.r.l. fait appel pour fournir la plateforme Resysto (le Service), conformément à l'article 28 du RGPD."
template = "page.html"
weight = 102
+++

Dernière mise à jour : 16 décembre 2026.

Cette page recense les sous-traitants ultérieurs tiers auxquels **Agorà Security S.r.l.** fait appel pour fournir la **plateforme Resysto** (le « Service »), les traitements qu'ils effectuent sur les Données du Client, la localisation de ces données et les garanties appliquées. Elle est citée dans les **Conditions d'utilisation** de Resysto et fait partie de l'accord de traitement des données (DPA) conclu conformément à l'article 28 du RGPD.

> Cette liste concerne l'**application/plateforme Resysto**. Les traitements effectués via le **site web marketing resysto.ai** (hébergement statique, CDN, polices) sont décrits séparément dans la [politique de confidentialité](/fr/privacy/).

## Données personnelles traitées

Le Service traite un nombre limité de données personnelles : **prénom, nom, adresse e-mail et numéro de téléphone**. Aucune catégorie particulière de données personnelles (article 9 du RGPD) n'est traitée.

## Sous-traitants ultérieurs

| Sous-traitant ultérieur | Activité de traitement | Localisation (résidence des données) | Garanties |
|---|---|---|---|
| **Contabo GmbH** (Munich, Allemagne) | Calcul cloud et hébergement applicatif (serveurs privés virtuels) | Allemagne (UE) | Traitement au sein de l'UE ; accord de traitement des données au titre de l'article 28 |
| **Wasabi Technologies, Inc.** (États-Unis, avec régions de stockage dans l'UE) | Stockage objet compatible S3 et sauvegardes des Données du Client | Italie (Milan) (UE) | Données stockées dans des régions de l'UE ; clauses contractuelles types / analyse d'impact des transferts pour la société mère américaine ; accord de traitement des données au titre de l'article 28 |
| **Cloudflare, Inc.** (États-Unis) | DNS faisant autorité, CDN et reverse proxy / sécurité en périphérie (WAF, gestion des bots) pour les domaines des tenants Resysto (`*.resysto.io`) | Réseau périphérique mondial (société américaine) | Conditions de traitement des données RGPD de Cloudflare ; EU-US Data Privacy Framework ; clauses contractuelles types |
| **Proton AG** (Genève, Suisse) | Envoi des e-mails transactionnels (invitations aux comptes, notifications, réinitialisations de mot de passe) via le SMTP de Proton Mail. Données personnelles : nom et adresse e-mail des destinataires | Suisse | Décision d'adéquation de la Commission européenne pour la Suisse ; accord de traitement des données au titre de l'article 28 |

Les Données du Client sont **stockées et traitées au repos au sein de l'UE/EEE** (Contabo, Allemagne ; Wasabi, Italie (Milan) ; IA sur site, Italie). Les e-mails transactionnels sont envoyés par **Proton AG** depuis la Suisse, pays couvert par une décision d'adéquation de la Commission européenne. Le trafic entrant vers les domaines des tenants transite par le **CDN / reverse proxy mondial de Cloudflare** (Cloudflare, Inc., États-Unis), dans le cadre de ses conditions de traitement des données RGPD, de l'EU-US Data Privacy Framework et des clauses contractuelles types.

## Lieux de traitement propres à Agorà Security (hors sous-traitants ultérieurs)

Les traitements suivants sont effectués sur l'infrastructure propre d'Agorà Security et ne font intervenir aucun sous-traitant ultérieur tiers :

- **Serveur d'IA sur site** (Resysto AI Assistant / GraphRAG) : Italie (UE). Les modèles d'IA sont des modèles à poids ouverts exécutés sur ce serveur ; aucune Donnée du Client n'est envoyée à des fournisseurs d'IA tiers. Un nombre limité de données personnelles (nom, prénom, e-mail, téléphone) peut être traité pour fournir les fonctionnalités d'IA.
- **Suivi des erreurs applicatives** (auto-hébergé), sur l'hébergement propre d'Agorà Security. Aucun tiers n'intervient.
- **Moteur de tâches d'arrière-plan** (auto-hébergé), sur l'hébergement propre d'Agorà Security. Aucun tiers n'intervient.

## Services configurés par le client

Les connecteurs et les sources documentaires qu'un client configure (par exemple son tenant Microsoft 365 ou Google Workspace, ou ses consoles EDR) sont les propres services du client, auxquels il est accédé sur instruction du client ; leurs fournisseurs ne sont pas des sous-traitants ultérieurs d'Agorà Security. Lorsqu'un administrateur active la recherche facultative dans la documentation Microsoft pour l'AI Assistant, les requêtes de recherche sont envoyées au service public de documentation Microsoft Learn.

## Modifications de cette liste

Agorà Security informera les clients de tout ajout ou remplacement envisagé d'un sous-traitant ultérieur conformément à l'**article 28, paragraphe 2, du RGPD**, en leur donnant la possibilité de s'y opposer. Les changements substantiels seront communiqués sur cette page et/ou par notification aux clients.

## Références

- [Politique de confidentialité](/fr/privacy/)
- [Politique relative aux cookies](/fr/cookie/)
