+++
title = "CyberGov - Application Resysto"
description = "CyberGov est l'application de gouvernance, de gestion des risques et de conformité de resysto : actifs, identités, documents, posture de cybersécurité, écarts et feuille de route, gestion des risques, tiers et protection des données, en un seul endroit."
template = "application.html"

[extra]
name = "Application : CyberGov"
status = "implemented"
status_label = "En ligne"
color = "green"
description = "Gouvernance, risques et conformité sur des données réelles. CyberGov recense ce que l'organisation possède, qui peut y accéder, les documents qui la régissent et les référentiels auxquels elle doit répondre, puis mesure la posture exigence par exigence et transforme chaque manque en travail planifié. Elle s'appelait vCISO jusqu'en octobre 2026."

[[extra.modules]]
name = "Personnes et formation"
group = "Gouvernance"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-people/persons.webp",
    "/images/features/screens/en/vciso-people/raci.webp",
    "/images/features/screens/en/vciso-training/courses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>'
description = "L'organigramme avec les personnes, les équipes et les rôles organisationnels comme le RSSI et le DPO, la matrice RACI et les compétences. Le registre des formations suit les cours, les participations et les dates de renouvellement, avec une présence importable depuis KnowBe4."

[[extra.modules]]
name = "Documents"
group = "Gouvernance"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-documents/isms-folder.webp",
    "/images/features/screens/en/vciso-documents/approval.webp",
    "/images/features/screens/en/vciso-documents/version-history.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>'
description = "Politiques, procédures et preuves dans une archive unique, téléversées ou lues sur place depuis SharePoint, OneDrive, Google Drive, Dropbox, S3 et WebDAV. L'IA lit chaque document et propose les personnes, actifs, fournisseurs et services qu'il mentionne, pour que vous les confirmiez. L'approbation est liée à la révision sur laquelle elle a été donnée : un fichier modifié indique qu'il doit être approuvé à nouveau."

[[extra.modules]]
name = "Calendrier de conformité"
group = "Gouvernance"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-calendar/month.webp",
    "/images/features/screens/en/vciso-calendar/agenda.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>'
description = "Toutes les échéances de l'organisation sur un même axe temporel : revues périodiques, dates cibles de remédiation, renouvellements de formation et expirations de registres, avec les retards en tête. Chaque responsable dispose d'une page regroupant les écarts et les remédiations qui lui sont attribués."

[[extra.modules]]
name = "Actifs"
group = "Actifs et identités"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-assets-inventory/endpoints.webp",
    "/images/features/screens/en/vciso-assets-inventory/endpoint-protection.webp",
    "/images/features/screens/en/vciso-assets-inventory/it-services.webp",
    "/images/features/screens/en/vciso-assets-inventory/software.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "L'inventaire des données, des postes et serveurs, des logiciels, des services métier et des systèmes qui les portent, alimenté par les connecteurs et par les documents plutôt que saisi à la main. Chaque poste affiche son état de protection et son historique de maintenance, chaque actif sa criticité et sa source, et un graphe de relations montre ce qui dépend de quoi."

[[extra.modules]]
name = "Identités et accès distants"
group = "Actifs et identités"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-identities/identities.webp",
    "/images/features/screens/en/vciso-identity-risk/gaps.webp",
    "/images/features/screens/en/vciso-remote-connections/paths.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>'
description = "Comptes, chemins d'accès distant et recertifications des accès, importés depuis Microsoft 365, Google Workspace et Active Directory. Le risque lié aux identités compare l'authentification dont chaque identité a besoin avec celle dont elle dispose réellement ; chaque chemin d'accès distant est classé selon le risque qu'il porte, sans notation manuelle."

[[extra.modules]]
name = "Outils de sécurité"
group = "Actifs et identités"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-tools/tools.webp",
    "/images/features/screens/en/vciso-tools/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M8 21a2 2 0 0 0 2-2v-8a4 4 0 0 0-8 0v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8a4 4 0 0 0-4-4H6"/><path d="M2 13h20"/><path d="M14 15v-4"/><path d="M18 15v-4"/></svg>'
description = "L'inventaire des outils de sécurité en place (SIEM, EDR, pare-feu et autres), reliés aux logiciels qui les mettent en œuvre et aux connecteurs qui les lisent."

[[extra.modules]]
name = "Posture de cybersécurité"
group = "Posture et conformité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-posture/framework-assessments.webp",
    "/images/features/screens/en/vciso-posture/requirement-panel.webp",
    "/images/features/screens/en/vciso-posture/notes.webp",
    "/images/features/screens/en/vciso-posture-comparison/summary.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "La posture mesurée exigence par exigence au regard des référentiels applicables : NIS 2 dans chaque État membre qui l'a transposée, ISO 27001, NIST CSF 2.0, CIS Controls, DORA, le RGPD, l'AI Act et le Cyber Resilience Act, entre autres. En un clic, l'IA renseigne une évaluation à partir des documents et des données de la plateforme, en citant le document et la page et en justifiant chaque niveau de maturité. Vous pouvez aussi la comparer avec une évaluation externe."

[[extra.modules]]
name = "Écarts et feuille de route de remédiation"
group = "Posture et conformité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-gaps/gaps.webp",
    "/images/features/screens/en/vciso-roadmap/projects.webp",
    "/images/features/screens/en/vciso-roadmap/review.webp",
    "/images/features/screens/en/vciso-gaps/merge.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>'
description = "Un seul écart par lacune, partagé entre référentiels et évaluations, qui se clôt lorsque ses exigences sont satisfaites et se rouvre si elles ne le sont plus. Les remédiations sont regroupées en projets avec responsables et dates cibles. Resysto propose de fusionner les doublons, et un graphe de dépendances montre l'enchaînement de travaux qui détermine la date de fin du plan."

[[extra.modules]]
name = "Conformité"
group = "Posture et conformité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-compliance/categorization.webp",
    "/images/features/screens/en/vciso-compliance/suppliers.webp",
    "/images/features/screens/en/vciso-compliance/nis-data.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>'
description = "L'espace de travail réglementaire pour NIS 2 telle que l'applique l'ACN italienne : catégorisation de l'entité, fournisseurs pertinents, importance des systèmes et des services, et exports réglementaires. Des espaces de travail pour d'autres régimes nationaux peuvent être demandés et priorisés à la demande."

[[extra.modules]]
name = "Gestion des risques"
group = "Risques et résilience"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-bia/round.webp",
    "/images/features/screens/en/vciso-risk-assessment/scenarios.webp",
    "/images/features/screens/en/vciso-risk-assessment/scenario.webp",
    "/images/features/screens/en/vciso-threats/register.webp",
    "/images/features/screens/en/vciso-birt/dimensions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Un seul parcours de l'impact au traitement : tables de référence des impacts, une analyse d'impact sur l'activité qui déduit les objectifs de reprise de la courbe d'impact, le registre des menaces et un registre continu des risques cyber. Les scénarios de risque sont délimités sur l'inventaire et reliés aux vulnérabilités, aux identités et aux accès distants, et toute vulnérabilité ouverte peut être promue en scénario."

[[extra.modules]]
name = "Continuité et assurance"
group = "Risques et résilience"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-continuity/register.webp",
    "/images/features/screens/en/vciso-assurance/programmes.webp",
    "/images/features/screens/en/vciso-exceptions/register.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "Ce qui a réellement été testé : restaurations de sauvegardes, basculements, exercices et exercices sur table, avec les temps de reprise mesurés au regard des objectifs. Les programmes d'assurance enregistrent qui a vérifié les mesures et ce qu'il est advenu des constats, et le registre des exceptions conserve chaque dérogation avec ses mesures compensatoires et son expiration."

[[extra.modules]]
name = "Risque tiers"
group = "Tiers"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-tprm/table.webp",
    "/images/features/screens/en/vciso-tprm/risk-assessment.webp",
    "/images/features/screens/en/vciso-tprm/graph.webp",
    "/images/features/screens/en/vciso-tprm/contract-clauses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "Fournisseurs et clients avec les actifs qu'ils touchent, un risque noté sur cinq critères, des campagnes de vérification périodiques et une bibliothèque de clauses contractuelles de sécurité suggérées selon le risque du fournisseur."

[[extra.modules]]
name = "Protection des données"
group = "Protection des données"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-processing-activities/list.webp",
    "/images/features/screens/en/vciso-processing-activities/screening.webp",
    "/images/features/screens/en/vciso-rights-assessment/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "Le registre des activités de traitement et l'analyse d'impact sur les droits, menée sur les activités signalées par un examen préalable : nécessité, proportionnalité, justifications et parties consultées, consignées comme une autorité de contrôle les lirait."

[[extra.modules]]
name = "Marketplace"
group = "Tiers"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-marketplace/catalog.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>'
description = "Le catalogue des outils et des services managés proposés par votre prestataire, avec des demandes de devis envoyées directement depuis la plateforme."
+++
