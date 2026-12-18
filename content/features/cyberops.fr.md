+++
title = "CyberOps - Application Resysto"
description = "CyberOps est l'application d'opérations de sécurité de resysto : vulnérabilités, avis de sécurité, référentiels de configuration, contrôles de posture, flux réseau et cycle complet de gestion des incidents, notifications NIS 2 comprises."
template = "application.html"

[extra]
name = "Application : CyberOps"
status = "implemented"
status_label = "En ligne"
color = "blue"
description = "Les opérations de sécurité au quotidien, alimentées par les outils déjà en place. CyberOps conserve les faiblesses, les avis, les configurations et les flux réseau que les connecteurs importent, et pilote les incidents du premier signalement jusqu'à la notification à l'autorité et aux retours d'expérience. Elle intègre l'ancienne application Incident Management."

[[extra.modules]]
name = "Vulnérabilités"
group = "Opérations de sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-vulnerabilities/findings.webp",
    "/images/features/screens/en/vciso-vulnerabilities/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Un registre unique pour chaque faiblesse connue : constats remontés par les scanners et les outils de protection des postes, constats issus des tests de sécurité, constats saisis à la main. Les cibles sont choisies dans l'inventaire, et un constat ouvert peut être promu en une étape en scénario de risque dans CyberGov."

[[extra.modules]]
name = "Avis de sécurité"
group = "Opérations de sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-advisories/advisories.webp",
    "/images/features/screens/en/vciso-advisories/advisory.webp",
    "/images/features/screens/en/vciso-advisories/triage.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/></svg>'
description = "Les flux des CSIRT, des CERT et des éditeurs que vous suivez, chaque avis étant rapproché de l'inventaire logiciel et du registre des vulnérabilités. La décision motivée prise sur chaque avis est conservée, et elle prouve que les canaux sont surveillés."

[[extra.modules]]
name = "Référentiels de configuration"
group = "Opérations de sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-configuration-baselines/baselines.webp",
    "/images/features/screens/en/vciso-configuration-baselines/non-conforming.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>'
description = "La configuration de référence durcie à laquelle chaque type de système doit se conformer, un benchmark CIS ou la vôtre, et les postes qui s'en écartent ou n'ont jamais été évalués. Un référentiel peut aussi se mesurer aux correctifs de sécurité manquants, avec un seuil en jours."

[[extra.modules]]
name = "Contrôles de posture"
group = "Opérations de sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-posture-checks/list.webp",
    "/images/features/screens/en/vciso-posture-checks/check-wazuh.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "Le dernier verdict de chaque contrôle que vos outils de sécurité exécutent sur eux-mêmes (Microsoft Secure Score, Defender for Cloud, benchmarks CIS de Wazuh, contrôles Active Directory depuis un collecteur), relié aux contrôles qu'il concerne. Un contrôle en échec est un constat, un contrôle réussi est une preuve."

[[extra.modules]]
name = "Flux réseau"
group = "Opérations de sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/ops-network-flows/flows.webp",
    "/images/features/screens/en/ops-network-flows/matrix.webp",
    "/images/features/screens/en/ops-network-flows/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "L'inventaire des échanges entre systèmes, avec le protocole et le port utilisés, leur approbation, une matrice des flux et un graphe. Les flux peuvent être importés depuis Wazuh."

[[extra.modules]]
name = "Alertes"
group = "Opérations de sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/inc-alerts/alerts.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.411 13.956 18 12.5 18 8a6 6 0 0 0-4.084-5.686"/><path d="M17.5 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0"/></svg>'
description = "Les alertes de sécurité levées par les sources connectées, comme les connexions suspectes, les mots de passe divulgués, le phishing et les appareils compromis, en attente d'une décision sur leur nature."

[[extra.modules]]
name = "Suivi des incidents"
group = "Gestion des incidents"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/inc-tracker/tracker.webp",
    "/images/features/screens/en/inc-tracker/overview.webp",
    "/images/features/screens/en/inc-tracker/significance-decision.webp",
    "/images/features/screens/en/inc-tracker/timeline.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "Des incidents ouverts, classés et suivis jusqu'à leur clôture, avec chronologie, actifs touchés et preuves forensiques. L'évaluation NIS 2 du caractère important arrive préremplie avec une décision motivée et les délais qui en découlent, et un bref point pour la direction apparaît dans CyberBoard."

[[extra.modules]]
name = "Playbooks"
group = "Gestion des incidents"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/inc-playbooks/playbooks.webp",
    "/images/features/screens/en/inc-playbooks/editor.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "Des procédures opérationnelles standard rédigées une fois et réutilisées pour chaque incident du même type, pour que chaque incident soit traité selon les mêmes étapes."

[[extra.modules]]
name = "Notifications aux autorités"
group = "Gestion des incidents"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/inc-notifications/notifications.webp",
    "/images/features/screens/en/inc-notifications/incident-tab.webp",
    "/images/features/screens/en/inc-authorities/authorities.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></svg>'
description = "L'état de chaque notification obligatoire sur l'ensemble des incidents, avec les autorités des pays où vos organisations opèrent déjà proposées sur chaque incident."

[[extra.modules]]
name = "Exercices et retours d'expérience"
group = "Gestion des incidents"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/inc-exercises/run.webp",
    "/images/features/screens/en/inc-exercises/debrief.webp",
    "/images/features/screens/en/inc-lessons/lessons.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/></svg>'
description = "Des exercices sur table qui répètent la gestion d'un incident sur un scénario, avec débriefing et rapport, et les enseignements des incidents réels et des exercices suivis en un seul endroit jusqu'à leur mise en œuvre."
+++
