+++
title = "CyberBoard - Application Resysto"
description = "CyberBoard est l'application resysto pour la direction générale et le conseil : l'état de la sécurité en un coup d'œil, la formation des organes de direction, les incidents en cours et le rapport périodique."
template = "application.html"

[extra]
name = "Application : CyberBoard"
status = "implemented"
status_label = "En ligne"
color = "purple"
description = "Pour les personnes responsables de la cybersécurité qui ne la pilotent pas au quotidien. CyberBoard ne conserve aucune donnée propre : elle lit ce que l'équipe sécurité tient à jour dans CyberGov et CyberOps, et ce qu'un membre de la direction y fait est réinscrit là où l'équipe le voit déjà."

[[extra.modules]]
name = "Tableau de bord"
group = "L'état de la sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/board-dashboard/summary.webp",
    "/images/features/screens/en/board-dashboard/posture.webp",
    "/images/features/screens/en/board-dashboard/plans.webp",
    "/images/features/screens/en/board-dashboard/risks-deadlines.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "Posture, écarts ouverts, avancement de la remédiation et incidents pour les organisations de votre choix, sur une seule page et en termes clairs."

[[extra.modules]]
name = "Rapport périodique"
group = "L'état de la sécurité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/board-reports/reports.webp",
    "/images/features/screens/en/board-reports/generate.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "Un PDF à remettre tel quel aux organes de direction : l'état de la sécurité, le résultat des évaluations d'efficacité et ce qui s'est passé sur la période. Chaque rapport généré est enregistré avec son auteur et la période couverte, comme preuve que la direction a été informée."

[[extra.modules]]
name = "Incidents en cours"
group = "Responsabilité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/board-incidents/incidents.webp",
    "/images/features/screens/en/board-incidents/incident.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "Les incidents en cours tels que la direction a besoin de les voir, avec le point rédigé à son intention par l'équipe en charge de l'incident. Un membre de la direction prend connaissance du point et l'équipe le voit sur l'incident."

[[extra.modules]]
name = "Formation de la direction"
group = "Responsabilité"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/board-training/training.webp",
    "/images/features/screens/en/board-training/course.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "La formation que les organes de direction doivent suivre au titre de NIS 2 et de règles similaires : les membres de la direction suivent les cours et enregistrent leur réalisation, qui est versée au registre des formations comme preuve."
+++
