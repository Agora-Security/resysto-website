+++
title = "Accès - Resysto | Réserver une démo ou demander un essai"
description = "Découvrez resysto en action : réservez une démo guidée avec notre équipe ou demandez un tenant d'essai pour évaluer la plateforme sur votre propre organisation."
template = "access.html"

[extra]
# Hero Section
hero_title = "Réservez une démo ou demandez un essai"
hero_subtitle = "resysto est aujourd'hui en production chez des organisations et des prestataires de services. Réservez une démo guidée pour le découvrir sur des données réalistes, ou demandez un tenant d'essai pour l'évaluer sur votre propre organisation. Parlez-nous un peu de vos besoins et nous reviendrons vers vous pour l'organiser."
hero_cta_primary_text = "Demander une démo ou un essai"
hero_cta_primary_url = "#request-beta-access"
hero_cta_secondary_text = ""
hero_cta_secondary_url = ""

# Console Selection Section
console_title = "Ce que vous verrez"
console_intro = "Une plateforme avec quatre applications pour votre propre organisation, et un hub multi-tenant pour les prestataires de services qui gèrent plusieurs clients."

# Security & Support Section (title must be before arrays)
security_title = "Sécurité et support"

# Mobile Section
mobile_title = "Fonctionne sur ordinateur et tablette"
mobile_text = "resysto s'utilise dans le navigateur, sans client à installer. Il fonctionne sur ordinateur et sur tablette, pour que les membres de la direction puissent suivre le tableau de bord et les rapports où qu'ils soient."

# Final CTA
final_cta_text = "Besoin d'aide pour accéder à votre console ?"
final_cta_link_text = "Contacter le support"
final_cta_link_url = "mailto:support@resysto.io"

# Main Console
[[extra.consoles]]
id = "main-console"
title = "Plateforme resysto"
icon = '<svg class="w-8 h-8 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>'
target = "Pour : les organisations, leurs instances dirigeantes, les équipes sécurité et informatique, et les équipes de développement."
description = "Quatre applications sur un même ensemble de données, chacune pour les personnes qui en ont besoin :"
features = [
    "CyberBoard : tableau de bord pour la direction, formation des dirigeants, incidents en cours et rapport PDF périodique",
    "CyberGov : actifs, identités et documents dans un registre unique",
    "CyberGov : posture de cybersécurité avec une évaluation assistée par l'IA qui cite le document et la page",
    "CyberGov : écarts et feuille de route de remédiation, gestion des risques avec BIA, continuité, risque tiers et protection des données",
    "CyberOps : vulnérabilités, avis de sécurité, référentiels de configuration, contrôles de posture et flux réseau",
    "CyberOps : gestion des incidents avec l'évaluation NIS 2 du caractère important et les notifications aux autorités",
    "CyberDev : dépôts de code avec SBOM, tri des constats sur le code et politiques de sécurité",
    "34 connecteurs et collecteurs sur site qui importent les données réelles de vos outils",
    "Plus de 80 bibliothèques réglementaires, dont NIS 2, ISO 27001, NIST CSF 2.0, DORA et l'AI Act"
]
cta_text = "Demander une démo"
cta_url = "#request-beta-access-button"
cta_type = "primary"

[[extra.consoles]]
id = "mssp-console"
title = "Hub MSSP"
icon = '<svg class="w-8 h-8 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>'
target = "Pour : les prestataires de services managés, les MSSP et les cabinets de conseil qui servent plusieurs clients."
description = "Un hub multi-tenant pour les prestataires qui gèrent plusieurs environnements clients :"
features = [
    "Un tenant distinct pour chaque client, avec ses propres données et comptes",
    "Modèles de documents, bibliothèques réglementaires et échelles d'évaluation partagés",
    "Marketplace pour sélectionner des services et obtenir des devis",
    "Comptes limités à certaines organisations",
    "Une vue des tâches d'arrière-plan sur l'ensemble des tenants"
]
cta_text = "Demander une démo"
cta_url = "#request-beta-access-button"
cta_type = "secondary"

[[extra.security_columns]]
title = "Authentification"
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>'
items = [
    "Authentification multifacteur (MFA)",
    "Contrôle d'accès par rôle, avec un périmètre par organisation",
    "Jetons API dotés des permissions du compte, révocables par les administrateurs"
]

[[extra.security_columns]]
title = "Obtenir de l'aide"
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>'
items = [
    { text = "Manuel intégré au produit", link = "" },
    { text = "Support", link = "mailto:support@resysto.io" },
    { text = "Formation", link = "/fr/about/#contact" }
]
+++
