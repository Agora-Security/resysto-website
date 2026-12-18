+++
title = "CyberOps - Applicazione Resysto"
description = "CyberOps è l'applicazione di resysto per le operazioni di sicurezza: vulnerabilità, advisory, baseline di configurazione, controlli di postura, flussi di rete e l'intero ciclo di gestione degli incidenti, notifiche NIS 2 comprese."
template = "application.html"
aliases = ["/it/features/incident-management/"]

[extra]
name = "Applicazione: CyberOps"
status = "implemented"
status_label = "Online"
color = "blue"
description = "Le operazioni di sicurezza di tutti i giorni, alimentate dagli strumenti già in uso. CyberOps raccoglie le vulnerabilità, gli advisory, le configurazioni e i flussi di rete portati dai connettori, e gestisce gli incidenti dalla prima segnalazione fino alla notifica all'autorità e alle lezioni apprese. Comprende quella che era l'applicazione Incident Management."

[[extra.modules]]
name = "Vulnerabilità"
group = "Operazioni di sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-vulnerabilities/findings.webp",
    "/images/features/screens/it/vciso-vulnerabilities/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Un unico registro per ogni debolezza nota: i rilievi degli scanner e degli strumenti sugli endpoint, quelli emersi dai test di sicurezza e quelli inseriti a mano. I bersagli si scelgono dall'inventario e una vulnerabilità aperta diventa con un passaggio uno scenario di rischio in CyberGov."

[[extra.modules]]
name = "Advisory di sicurezza"
group = "Operazioni di sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-advisories/advisories.webp",
    "/images/features/screens/it/vciso-advisories/advisory.webp",
    "/images/features/screens/it/vciso-advisories/triage.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/></svg>'
description = "I feed di CSIRT, CERT e vendor che seguite, con ogni advisory confrontato con l'inventario software e con il registro delle vulnerabilità. La decisione motivata su ciascun advisory resta registrata ed è l'evidenza che i canali sono monitorati."

[[extra.modules]]
name = "Baseline di configurazione"
group = "Operazioni di sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-configuration-baselines/baselines.webp",
    "/images/features/screens/it/vciso-configuration-baselines/non-conforming.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>'
description = "Il riferimento di hardening a cui ogni tipo di sistema deve attenersi, un benchmark CIS o uno vostro, e gli endpoint che se ne discostano o non sono mai stati valutati. Una baseline può anche misurare le patch di sicurezza mancanti, con una soglia in giorni."

[[extra.modules]]
name = "Controlli di postura"
group = "Operazioni di sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-posture-checks/list.webp",
    "/images/features/screens/it/vciso-posture-checks/check-wazuh.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "L'ultimo esito di ogni verifica che i vostri strumenti di sicurezza eseguono su sé stessi (Microsoft Secure Score, Defender for Cloud, benchmark CIS di Wazuh, controlli di Active Directory tramite un collector), collegato ai controlli a cui si riferisce. Un controllo fallito è un rilievo, uno superato è un'evidenza."

[[extra.modules]]
name = "Flussi di rete"
group = "Operazioni di sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/ops-network-flows/flows.webp",
    "/images/features/screens/it/ops-network-flows/matrix.webp",
    "/images/features/screens/it/ops-network-flows/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "L'inventario di quale sistema comunica con quale, su quale protocollo e porta, con approvazione, matrice dei flussi e grafo. I flussi si possono importare da Wazuh."

[[extra.modules]]
name = "Allerte"
group = "Operazioni di sicurezza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/inc-alerts/alerts.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.411 13.956 18 12.5 18 8a6 6 0 0 0-4.084-5.686"/><path d="M17.5 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0"/></svg>'
description = "Le allerte di sicurezza sollevate dalle fonti collegate, come accessi sospetti, password trapelate, phishing e dispositivi compromessi, in attesa che qualcuno decida di cosa si tratta."

[[extra.modules]]
name = "Registro incidenti"
group = "Gestione degli incidenti"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/inc-tracker/tracker.webp",
    "/images/features/screens/it/inc-tracker/overview.webp",
    "/images/features/screens/it/inc-tracker/significance-decision.webp",
    "/images/features/screens/it/inc-tracker/timeline.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "Gli incidenti aperti, classificati e seguiti fino alla chiusura, con timeline, asset coinvolti ed evidenze forensi. Il test di significatività NIS 2 arriva precompilato con una decisione motivata e le scadenze che ne derivano; un breve aggiornamento per il board compare in CyberBoard."

[[extra.modules]]
name = "Playbook"
group = "Gestione degli incidenti"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/inc-playbooks/playbooks.webp",
    "/images/features/screens/it/inc-playbooks/editor.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "Procedure operative scritte una volta e riusate su ogni incidente dello stesso tipo, perché ogni incidente sia gestito sempre con gli stessi passi."

[[extra.modules]]
name = "Notifiche alle autorità"
group = "Gestione degli incidenti"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/inc-notifications/notifications.webp",
    "/images/features/screens/it/inc-notifications/incident-tab.webp",
    "/images/features/screens/it/inc-authorities/authorities.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></svg>'
description = "Lo stato di ogni notifica obbligatoria su tutti gli incidenti, con le autorità dei paesi in cui operano le vostre organizzazioni già proposte sul singolo incidente."

[[extra.modules]]
name = "Esercitazioni e lezioni apprese"
group = "Gestione degli incidenti"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/inc-exercises/run.webp",
    "/images/features/screens/it/inc-exercises/debrief.webp",
    "/images/features/screens/it/inc-lessons/lessons.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/></svg>'
description = "Esercitazioni table-top che provano la gestione di un incidente su uno scenario, con debriefing e report, e le lezioni degli incidenti reali e delle esercitazioni seguite in un unico posto finché non vengono messe in pratica."
+++
