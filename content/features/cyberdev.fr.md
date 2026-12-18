+++
title = "CyberDev - Application Resysto"
description = "CyberDev est l'application resysto dédiée à la sécurité du développement logiciel : dépôts de code avec leurs SBOM, tri des constats d'analyse de code et politiques de sécurité qui valent preuve de conformité."
template = "application.html"

[extra]
name = "Application : CyberDev"
status = "progress"
status_label = "En développement"
color = "green"
description = "Le développement sécurisé, gouverné plutôt qu'exécuté. CyberDev s'appuie sur les dépôts, les pipelines et les scanners qu'une équipe de développement utilise déjà, et offre à la fonction sécurité un seul endroit pour voir ce qui est développé, ce que trouvent les outils et si les règles convenues sont respectées. C'est la base des travaux sur le Cyber Resilience Act prévus dans la feuille de route."

[[extra.modules]]
name = "Dépôts de code"
group = "Développement sécurisé"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/dev-repositories/repositories.webp",
    "/images/features/screens/en/dev-repositories/repository-sbom.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>'
description = "Le registre de ce que l'organisation développe : chaque dépôt, son hébergement, le service métier qu'il sert, son exposition à Internet, les moteurs qui l'analysent et son SBOM. Les dépôts proviennent de GitHub et des inventaires propres aux scanners."

[[extra.modules]]
name = "Constats sur le code"
group = "Développement sécurisé"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/dev-findings/findings.webp",
    "/images/features/screens/en/dev-findings/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Une seule file pour ce que remontent l'analyse statique, la détection de secrets et l'analyse de l'infrastructure as code, importés depuis GitHub, SonarQube, Snyk, DefectDojo ou tout fichier SARIF. La décision prise sur chaque constat est conservée lors de l'analyse suivante."

[[extra.modules]]
name = "Politiques de sécurité"
group = "Développement sécurisé"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/dev-policies/policies.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "Les règles auxquelles chaque dépôt doit se conformer, évaluées par organisation à partir de ce que CyberDev sait déjà. Chaque verdict est enregistré comme contrôle de posture, et vaut donc preuve pour les contrôles qu'il concerne."
+++
