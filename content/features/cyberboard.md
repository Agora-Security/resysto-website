+++
title = "CyberBoard - Resysto Application"
description = "CyberBoard is the resysto application for top management and the board: the state of security at a glance, training for the management bodies, ongoing incidents and the periodic report."
template = "application.html"

[extra]
name = "Application: CyberBoard"
status = "implemented"
status_label = "Online"
color = "purple"
description = "For the people accountable for cybersecurity who do not run it day to day. CyberBoard keeps no data of its own: it reads what the security team keeps in CyberGov and CyberOps, and what a board member does in it is written back where the team already sees it."

[[extra.modules]]
name = "Dashboard"
group = "The state of security"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/board-dashboard/summary.webp",
    "/images/features/screens/en/board-dashboard/posture.webp",
    "/images/features/screens/en/board-dashboard/plans.webp",
    "/images/features/screens/en/board-dashboard/risks-deadlines.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "Posture, open gaps, remediation progress and incidents for the organizations you choose, on one page and in plain terms."

[[extra.modules]]
name = "Periodic report"
group = "The state of security"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/board-reports/reports.webp",
    "/images/features/screens/en/board-reports/generate.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "A PDF to hand to the management bodies as it is: the state of security, the outcome of the effectiveness evaluations and what happened in the period. Every report generated is recorded with who generated it and for which period, as evidence that the board was informed."

[[extra.modules]]
name = "Ongoing incidents"
group = "Accountability"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/board-incidents/incidents.webp",
    "/images/features/screens/en/board-incidents/incident.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "The incidents in progress as the board needs to see them, with the update the incident team wrote for them. A board member acknowledges the update and the team sees it on the incident."

[[extra.modules]]
name = "Board training"
group = "Accountability"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/board-training/training.webp",
    "/images/features/screens/en/board-training/course.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "The training the management bodies owe under NIS 2 and similar rules: board members go through the courses and record their completion, which lands in the training register as proof."
+++
