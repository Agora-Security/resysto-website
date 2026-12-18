+++
title = "Feuille de route - Resysto | Plan de développement produit"
description = "Découvrez ce qui est construit, ce qui arrive et où va resysto. Notre feuille de route de développement, organisée en phases."
template = "roadmap.html"

[extra]
# Hero Section
hero_title = "<span class=\"text-accent-blue\">Feuille de route</span> produit"
hero_subtitle = "Découvrez ce qui est construit et ce qui arrive."

# Introduction
intro_text = "La feuille de route de développement est organisée selon les phases suivantes, centrées sur les fonctionnalités de base, les intégrations et l'automatisation intelligente."

# Labels
completed_label = "Terminée"
in_progress_label = "En cours"
deliverables_label = "Livrables clés"
technical_focus_label = "Priorités techniques"
looking_ahead_label = "Perspectives"

# Disclaimer
disclaimer_text = "Le calendrier peut évoluer en fonction des retours des utilisateurs et des besoins du marché."
disclaimer_updates_text = "Pour les dernières nouvelles, suivez notre"
disclaimer_blog_link = "blog"
disclaimer_blog_url = "/fr/blog"
disclaimer_contact_text = "ou contactez-nous à"
disclaimer_email = "support@resysto.io"

# CTA Section
cta_title = "Vos retours comptent"
cta_description = "Partagez vos priorités et contribuez à façonner l'avenir de resysto."
cta_primary_text = "Réserver une démo"
cta_primary_url = "/fr/access"
cta_secondary_text = "Nous contacter"
cta_secondary_url = "/fr/about#contact"

# Phases
[[extra.phases]]
name = "Phase 1<br>Fondations de l'application RSSI virtuel (vCISO)"
timeline = "T2–T3 2025"
description = "Périmètre de lancement de l'application de RSSI virtuel et modules applicatifs de base."
status = "completed"
status_label = "Terminée"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🛡️", title = "Application vCISO", description = "Application de RSSI virtuel (aujourd'hui CyberGov) avec les modules de base pour la gouvernance, les actifs, les outils et la posture de sécurité" },
    { icon = "📄", title = "Gestionnaire de documents", description = "Référentiel documentaire avec reprise des modèles du hub MSSP, indexation sémantique du contenu et documents rattachables comme preuves de contrôle" },
    { icon = "🚀", title = "Prise en main et documentation", description = "Parcours de prise en main des utilisateurs et documentation complète de la plateforme" }
]
technical_focus = [
    "Architecture modulaire de base de l'application vCISO",
    "Service de gestion documentaire avec stockage et recherche sémantique"
]

[[extra.phases]]
name = "Phase 2<br>Intégration MSSP et application de gestion des incidents"
timeline = "T4 2025"
description = "Priorité à l'outillage des MSSP et à l'automatisation de la gestion des incidents."
status = "completed"
status_label = "Terminée"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🌐", title = "Accès multi-tenant MSSP", description = "Console dédiée aux prestataires de services managés" },
    { icon = "🚨", title = "Gestion des incidents", description = "Enrichir la plateforme d'une solution de gestion des incidents, pour les workflows et l'automatisation de la gestion des incidents" }
]
technical_focus = [
    "Mise en œuvre de l'architecture multi-tenant",
    "Workflows et automatisation de la gestion des incidents",
    "Automatisation avancée des workflows"
]

[[extra.phases]]
name = "Phase 3<br>Intégrations d'outils, services d'IA et reporting avancé"
timeline = "T1–T2 2026"
description = "Priorité aux intégrations d'outils techniques, aux services d'IA, au reporting et aux contrôles pour les grandes entreprises."
status = "completed"
status_label = "Terminée"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🧠", title = "Système de connaissance GraphRAG", description = "Un GraphRAG pour une assistance à la sécurité contextuelle et automatisée" },
    { icon = "🤖", title = "Assistant IA", description = "Un agent IA intelligent pour les recommandations et automatisations de sécurité (par exemple le remplissage automatique d'évaluations de sécurité ou de questionnaires tiers)" },
    { icon = "🔗", title = "Intégration d'outils externes", description = "Dix connecteurs natifs au lancement, couvrant outils de sécurité et CMDB ; la famille compte depuis 34 connecteurs, plus des collecteurs sur site" },
    { icon = "📊", title = "Reporting enrichi", description = "Analyses de la posture, des écarts et du plan de remédiation, avec des exports par tenant" },
    { icon = "🔐", title = "Fonctionnalités entreprise", description = "Gestion avancée des rôles et capacités d'audit" }
]
technical_focus = [
    "Développement d'API pour les intégrations tierces",
    "Sécurité et conformité de niveau entreprise"
]

[[extra.phases]]
name = "Phase 4<br>Couverture réglementaire et capacités opérationnelles"
timeline = "T3–T4 2026"
description = "Couverture réglementaire européenne, gouvernance des identités et des risques, et trois nouvelles applications : CyberOps, CyberBoard et CyberDev."
status = "completed"
status_label = "Terminée"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🪪", title = "Identités et accès", description = "Identités, recertification des accès, risque lié aux identités et chemins d'accès distant, lus depuis Microsoft 365, Google Workspace et Active Directory" },
    { icon = "🎯", title = "Gestion des risques", description = "Tables de référence des impacts, analyse d'impact sur l'activité, registre des menaces, registre des risques cyber avec plans de traitement, tests de continuité, assurance et registre des exceptions" },
    { icon = "✍️", title = "Cycle de vie des documents", description = "Approbation liée à la révision exacte, avec des documents lus sur place depuis SharePoint, OneDrive, Google Drive, Dropbox, S3 et WebDAV" },
    { icon = "🗓️", title = "Calendrier de conformité", description = "Échéances, revues périodiques et rappels dans une vue unique" },
    { icon = "🔗", title = "Davantage de preuves issues des outils en place", description = "34 connecteurs et collecteurs sur site, avec contrôles de posture, référentiels de configuration et vérification de l'immuabilité des sauvegardes" },
    { icon = "⚙️", title = "Application CyberOps", description = "Les opérations de sécurité dans une seule application : vulnérabilités, avis de sécurité, référentiels de configuration, flux réseau et gestion des incidents" },
    { icon = "🚨", title = "Gestion des incidents", description = "Évaluation NIS 2 du caractère important, exercices sur table, retours d'expérience et notifications aux autorités par pays" },
    { icon = "📈", title = "Application CyberBoard", description = "Pour la direction générale et le conseil : tableau de bord, formation des dirigeants, incidents en cours et rapport PDF périodique" },
    { icon = "💻", title = "Application CyberDev", description = "Première version pour le développement sécurisé : dépôts de code avec SBOM, tri des constats d'analyse de code issus de SARIF, GitHub, SonarQube, Snyk et DefectDojo, et politiques de sécurité comptées comme preuves de conformité" },
    { icon = "🔌", title = "Serveur MCP et jetons API", description = "Les agents IA travaillent dans resysto via un serveur MCP, avec des jetons API dotés des mêmes permissions que l'utilisateur qui les a émis" },
    { icon = "🌍", title = "Langues et bibliothèques réglementaires", description = "L'espagnol et le français aux côtés de l'italien et de l'anglais, et plus de 80 bibliothèques : NIS 2 pour les États membres qui l'ont transposée, DORA, RGPD, AI Act, Data Act, CRA, ISO 22301, ISO 42001 et IEC 62443" }
]
technical_focus = [
    "Des modèles de domaine réutilisables pour plusieurs référentiels réglementaires",
    "Une famille de 34 connecteurs, avec des collecteurs sur site pour les réseaux que le cloud ne peut pas atteindre",
    "Un modèle de permissions unique pour les personnes, les jetons API et les agents IA"
]

[[extra.phases]]
name = "Phase 5<br>Cyber Resilience Act, agent IA et profondeur opérationnelle"
timeline = "T1–T2 2027"
description = "Préparation au Cyber Resilience Act, un agent IA à côté de chaque page, et une couverture approfondie des changements, des vulnérabilités, de la détection et des fournisseurs."
status = "in-progress"
status_label = "En cours"
status_icon = "🔄"
color = "purple"
deliverables = [
    { icon = "🛡️", title = "Cyber Resilience Act", description = "Les obligations de signalement, applicables à partir de septembre 2026, et le développement sécurisé avec SBOM, construits sur CyberDev, avant l'application complète le 11 décembre 2027" },
    { icon = "🤖", title = "Panneau d'agent IA", description = "Un assistant toujours disponible à côté de chaque page, qui sait ce que vous consultez, avec des conversations que vous pouvez reprendre" },
    { icon = "🔑", title = "SSO entreprise", description = "Connexion via le fournisseur d'identité du client" },
    { icon = "🔄", title = "Gestion des changements et des configurations", description = "Un registre des changements, la dérive des configurations par rapport aux référentiels approuvés et le suivi des systèmes arrivant en fin de support" },
    { icon = "🎯", title = "Priorisation des vulnérabilités", description = "Une priorité fondée sur l'exploitabilité, l'exposition et la criticité des actifs, avec des SLA de remédiation" },
    { icon = "📡", title = "Couverture de la détection", description = "Plan de surveillance, couverture des sources de journaux et posture du SIEM, sans ingérer les journaux eux-mêmes" },
    { icon = "🔐", title = "Clés et certificats", description = "Un inventaire des clés et des certificats, avec des preuves de chiffrement sur les actifs et les flux réseau" },
    { icon = "🤝", title = "Cycle de vie des fournisseurs", description = "Due diligence, intégration et sortie, et une vision claire de la façon dont chaque fournisseur accède à vos systèmes" },
    { icon = "🔗", title = "Davantage de connecteurs", description = "De nouvelles sources de preuves, comme Cloudflare, les passerelles web sécurisées et le filtrage DNS" },
    { icon = "💬", title = "Canaux de communication externes", description = "Notifications et collaboration via Microsoft Teams, Slack et Matrix" }
]
technical_focus = [
    "Une IA agentique sur le même modèle de permissions que les personnes",
    "Des modèles de domaine réutilisables d'un référentiel à l'autre"
]

[[extra.phases]]
name = "Phase 6<br>Perspectives futures"
timeline = "À partir du S2 2027"
description = "Des idées que nous comptons explorer et valider avec les utilisateurs."
status = "future"
status_label = "À venir"
status_icon = "👀"
color = "blue"
looking_ahead = [
    "Une GRC et une gouvernance guidées par la threat intelligence",
    "Une gestion des incidents pilotée par l'IA générative",
    "Une analyse continue de la surface d'attaque",
    "Davantage d'intégrations d'outils externes",
    "Des compétences et workflows d'IA agentique",
    "Une architecture multi-agents",
    "Des modules de conformité spécifiques à chaque secteur"
]
+++
