+++
title = "CyberDev - Applicazione Resysto"
description = "CyberDev è l'applicazione di resysto per la sicurezza dello sviluppo software: repository di codice con i loro SBOM, triage dei rilievi delle scansioni del codice e policy di sicurezza che valgono come evidenza di conformità."
template = "application.html"

[extra]
name = "Applicazione: CyberDev"
status = "progress"
status_label = "In sviluppo"
color = "green"
description = "Lo sviluppo sicuro, governato invece che eseguito. CyberDev si appoggia ai repository, alle pipeline e agli scanner che il team di sviluppo usa già, e dà alla funzione di sicurezza un unico posto dove vedere cosa si costruisce, cosa trovano gli strumenti e se le regole concordate sono rispettate. È la base del lavoro sul Cyber Resilience Act previsto in roadmap."

[[extra.modules]]
name = "Repository di codice"
group = "Sviluppo sicuro"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/dev-repositories/repositories.webp",
    "/images/features/screens/it/dev-repositories/repository-sbom.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>'
description = "Il registro di ciò che l'organizzazione sviluppa: ogni repository, dove è ospitato, il servizio di business che serve, se è esposto su internet, quali motori lo analizzano e il suo SBOM. I repository arrivano da GitHub e dagli inventari degli scanner."

[[extra.modules]]
name = "Rilievi sul codice"
group = "Sviluppo sicuro"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/dev-findings/findings.webp",
    "/images/features/screens/it/dev-findings/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Un'unica coda di ciò che segnalano l'analisi statica, la ricerca di segreti e la scansione dell'infrastructure-as-code, importato da GitHub, SonarQube, Snyk, DefectDojo o da qualsiasi file SARIF. La decisione presa su ogni rilievo sopravvive alla scansione successiva."

[[extra.modules]]
name = "Policy di sicurezza"
group = "Sviluppo sicuro"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/dev-policies/policies.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "Le regole a cui ogni repository deve attenersi, valutate per organizzazione a partire da ciò che CyberDev sa già. Ogni esito diventa un controllo di postura e vale quindi come evidenza per i controlli a cui si riferisce."
+++
