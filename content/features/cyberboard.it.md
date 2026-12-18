+++
title = "CyberBoard - Applicazione Resysto"
description = "CyberBoard è l'applicazione di resysto per l'alta direzione e il consiglio di amministrazione: lo stato della sicurezza in sintesi, la formazione degli organi di gestione, gli incidenti in corso e il report periodico."
template = "application.html"

[extra]
name = "Applicazione: CyberBoard"
status = "implemented"
status_label = "Online"
color = "purple"
description = "Per chi risponde della cybersicurezza senza gestirla ogni giorno. CyberBoard non ha dati propri: legge ciò che il team di sicurezza tiene in CyberGov e CyberOps, e ciò che un membro del board fa al suo interno viene riportato dove il team lo vede già."

[[extra.modules]]
name = "Dashboard"
group = "Lo stato della sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/board-dashboard/summary.webp",
    "/images/features/screens/it/board-dashboard/posture.webp",
    "/images/features/screens/it/board-dashboard/plans.webp",
    "/images/features/screens/it/board-dashboard/risks-deadlines.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "Postura, gap aperti, avanzamento delle remediation e incidenti delle organizzazioni che scegliete, in una sola pagina e con parole semplici."

[[extra.modules]]
name = "Report periodico"
group = "Lo stato della sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/board-reports/reports.webp",
    "/images/features/screens/it/board-reports/generate.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "Un PDF da consegnare così com'è agli organi di gestione: lo stato della sicurezza, l'esito delle valutazioni di efficacia e ciò che è accaduto nel periodo. Ogni report generato resta registrato con chi l'ha prodotto e per quale periodo, come evidenza che il board è stato informato."

[[extra.modules]]
name = "Incidenti in corso"
group = "Responsabilità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/board-incidents/incidents.webp",
    "/images/features/screens/it/board-incidents/incident.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "Gli incidenti in corso così come il board ha bisogno di vederli, con l'aggiornamento scritto per loro dal team che gestisce l'incidente. Il membro del board prende visione dell'aggiornamento e il team lo vede sull'incidente."

[[extra.modules]]
name = "Formazione del board"
group = "Responsabilità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/board-training/training.webp",
    "/images/features/screens/it/board-training/course.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "La formazione che la NIS 2 e norme simili chiedono agli organi di gestione: i membri del board seguono i corsi e ne registrano il completamento, che finisce nel registro della formazione come prova."
+++
