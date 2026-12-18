+++
title = "CyberGov - Applicazione Resysto"
description = "CyberGov è l'applicazione di governance, rischio e conformità di resysto: asset, identità, documenti, postura di sicurezza, gap e roadmap, gestione del rischio, terze parti e privacy, in un unico posto."
template = "application.html"
aliases = ["/it/features/vciso/"]

[extra]
name = "Applicazione: CyberGov"
status = "implemented"
status_label = "Online"
color = "green"
description = "Governance, rischio e conformità su dati reali. CyberGov raccoglie ciò che l'organizzazione possiede, chi può accedervi, i documenti che la governano e i framework a cui deve rispondere; poi misura la postura requisito per requisito e trasforma ogni carenza in lavoro pianificato. Fino a ottobre 2026 si chiamava vCISO."

[[extra.modules]]
name = "Persone e formazione"
group = "Governance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-people/persons.webp",
    "/images/features/screens/it/vciso-people/raci.webp",
    "/images/features/screens/it/vciso-training/courses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>'
description = "L'organigramma con persone, team e ruoli organizzativi come CISO e DPO, la matrice RACI e le competenze. Il registro della formazione tiene corsi, completamenti e scadenze di rinnovo, con le presenze importabili da KnowBe4."

[[extra.modules]]
name = "Documenti"
group = "Governance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-documents/isms-folder.webp",
    "/images/features/screens/it/vciso-documents/approval.webp",
    "/images/features/screens/it/vciso-documents/version-history.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>'
description = "Policy, procedure ed evidenze in un unico archivio, caricate oppure lette dove già si trovano: SharePoint, OneDrive, Google Drive, Dropbox, S3 e WebDAV. L'AI legge ogni documento e propone le persone, gli asset, i fornitori e i servizi che vi compaiono, da confermare. L'approvazione è legata alla revisione su cui è stata data: se il file cambia, la piattaforma segnala che va riapprovato."

[[extra.modules]]
name = "Calendario della conformità"
group = "Governance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-calendar/month.webp",
    "/images/features/screens/it/vciso-calendar/agenda.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>'
description = "Tutte le scadenze dell'organizzazione su un'unica linea del tempo: revisioni periodiche, date obiettivo delle remediation, rinnovi della formazione e scadenze dei registri, con in cima ciò che è in ritardo. Ogni responsabile ha una pagina con i gap e le remediation assegnati a lui."

[[extra.modules]]
name = "Asset"
group = "Asset e identità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-assets-inventory/endpoints.webp",
    "/images/features/screens/it/vciso-assets-inventory/endpoint-protection.webp",
    "/images/features/screens/it/vciso-assets-inventory/it-services.webp",
    "/images/features/screens/it/vciso-assets-inventory/software.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "L'inventario di dati, endpoint, software, servizi di business e dei sistemi che li sostengono, alimentato dai connettori e dai documenti invece che inserito a mano. Ogni endpoint mostra lo stato di protezione e lo storico delle manutenzioni, ogni asset la sua criticità e la fonte da cui proviene; un grafo delle relazioni mostra cosa dipende da cosa."

[[extra.modules]]
name = "Identità e accessi remoti"
group = "Asset e identità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-identities/identities.webp",
    "/images/features/screens/it/vciso-identity-risk/gaps.webp",
    "/images/features/screens/it/vciso-remote-connections/paths.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>'
description = "Account, percorsi di accesso remoto e ricertificazioni degli accessi, importati da Microsoft 365, Google Workspace e Active Directory. Il rischio identità confronta l'autenticazione che ogni identità richiede con quella che ha davvero; ogni percorso di accesso remoto è ordinato per il rischio che porta, senza punteggi manuali."

[[extra.modules]]
name = "Strumenti di sicurezza"
group = "Asset e identità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-tools/tools.webp",
    "/images/features/screens/it/vciso-tools/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M8 21a2 2 0 0 0 2-2v-8a4 4 0 0 0-8 0v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8a4 4 0 0 0-4-4H6"/><path d="M2 13h20"/><path d="M14 15v-4"/><path d="M18 15v-4"/></svg>'
description = "L'inventario degli strumenti di sicurezza in uso (SIEM, EDR, firewall e gli altri), collegati al software che li implementa e ai connettori che ne leggono i dati."

[[extra.modules]]
name = "Postura di cybersicurezza"
group = "Postura e conformità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-posture/framework-assessments.webp",
    "/images/features/screens/it/vciso-posture/requirement-panel.webp",
    "/images/features/screens/it/vciso-posture/notes.webp",
    "/images/features/screens/it/vciso-posture-comparison/summary.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "La postura misurata requisito per requisito rispetto ai framework applicabili: la NIS 2 in ogni Stato membro che l'ha recepita, ISO 27001, NIST CSF 2.0, CIS Controls, DORA, GDPR, AI Act e Cyber Resilience Act, tra gli altri. Con un clic l'AI compila l'assessment a partire da documenti e dati della piattaforma, cita documento e pagina e motiva ogni livello di maturità. Il risultato si può confrontare con un assessment esterno."

[[extra.modules]]
name = "Gap e roadmap di remediation"
group = "Postura e conformità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-gaps/gaps.webp",
    "/images/features/screens/it/vciso-roadmap/projects.webp",
    "/images/features/screens/it/vciso-roadmap/review.webp",
    "/images/features/screens/it/vciso-gaps/merge.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>'
description = "Un solo gap per ogni carenza, condiviso tra framework e assessment: si chiude quando i requisiti sono soddisfatti e si riapre se tornano a fallire. Le remediation sono raggruppate in progetti, con responsabili e date obiettivo. Resysto propone di unire i duplicati e un grafo delle dipendenze mostra la catena di attività che decide quando il piano finisce."

[[extra.modules]]
name = "Conformità"
group = "Postura e conformità"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-compliance/categorization.webp",
    "/images/features/screens/it/vciso-compliance/suppliers.webp",
    "/images/features/screens/it/vciso-compliance/nis-data.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>'
description = "Il banco di lavoro regolatorio per la NIS 2 secondo i criteri dell'ACN: categorizzazione del soggetto, fornitori rilevanti, rilevanza di sistemi e servizi ed esportazioni regolatorie. Banchi di lavoro per altri regimi nazionali possono essere richiesti e prioritizzati in base alla domanda."

[[extra.modules]]
name = "Gestione del rischio"
group = "Rischio e resilienza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-bia/round.webp",
    "/images/features/screens/it/vciso-risk-assessment/scenarios.webp",
    "/images/features/screens/it/vciso-risk-assessment/scenario.webp",
    "/images/features/screens/it/vciso-threats/register.webp",
    "/images/features/screens/it/vciso-birt/dimensions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Un unico percorso dall'impatto al trattamento: tabelle di riferimento degli impatti, una business impact analysis che ricava gli obiettivi di ripristino dalla curva d'impatto, il registro delle minacce e un registro continuo del rischio cyber. Gli scenari di rischio si definiscono sull'inventario e sono collegati a vulnerabilità, identità e accessi remoti; ogni vulnerabilità aperta può diventare uno scenario."

[[extra.modules]]
name = "Continuità e assurance"
group = "Rischio e resilienza"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-continuity/register.webp",
    "/images/features/screens/it/vciso-assurance/programmes.webp",
    "/images/features/screens/it/vciso-exceptions/register.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "Ciò che è stato davvero provato: ripristini da backup, failover, simulazioni ed esercitazioni table-top, con i tempi di ripristino misurati rispetto agli obiettivi. I programmi di assurance registrano chi ha verificato le misure e che fine hanno fatto i rilievi; il registro delle eccezioni conserva ogni deroga con le misure compensative e la sua scadenza."

[[extra.modules]]
name = "Rischio terze parti"
group = "Terze parti"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-tprm/table.webp",
    "/images/features/screens/it/vciso-tprm/risk-assessment.webp",
    "/images/features/screens/it/vciso-tprm/graph.webp",
    "/images/features/screens/it/vciso-tprm/contract-clauses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "Fornitori e clienti con gli asset che toccano, rischio valutato su cinque criteri, campagne di verifica periodiche e una libreria di clausole contrattuali di sicurezza suggerite in base al rischio del fornitore."

[[extra.modules]]
name = "Privacy"
group = "Privacy"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-processing-activities/list.webp",
    "/images/features/screens/it/vciso-processing-activities/screening.webp",
    "/images/features/screens/it/vciso-rights-assessment/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "Il registro dei trattamenti e la valutazione d'impatto sui diritti per i trattamenti segnalati dallo screening: necessità, proporzionalità, motivazioni e soggetti consultati, registrati nel modo in cui li leggerebbe un'autorità di controllo."

[[extra.modules]]
name = "Marketplace"
group = "Terze parti"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-marketplace/catalog.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>'
description = "Il catalogo degli strumenti e dei servizi gestiti offerti dal vostro provider, con richieste di preventivo inviate direttamente dalla piattaforma."
+++
