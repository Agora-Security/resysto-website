+++
title = "Roadmap - Resysto | Piano di Sviluppo del Prodotto"
description = "Scopri cosa è stato realizzato, cosa c'è in programma e dove stiamo andando con resysto. La nostra roadmap di sviluppo organizzata in fasi."
template = "roadmap.html"

[extra]
# Hero Section
hero_title = "<span class=\"text-accent-blue\">Roadmap</span> del Prodotto"
hero_subtitle = "Scopri cos'è stato realizzato e cosa c'è in programma."

# Introduction
intro_text = "La roadmap di sviluppo è organizzata nelle seguenti fasi, focalizzate su funzionalità core, integrazioni e automazione intelligente."

# Labels
completed_label = "Completato"
in_progress_label = "In Corso"
deliverables_label = "Obiettivi Chiave"
technical_focus_label = "Focus Tecnico"
looking_ahead_label = "Prospettive Future"

# Disclaimer
disclaimer_text = "La tempistica è soggetta a modifiche in base al feedback degli utenti e alle esigenze del mercato."
disclaimer_updates_text = "Per gli ultimi aggiornamenti, segui il nostro"
disclaimer_blog_link = "blog"
disclaimer_blog_url = "/it/blog"
disclaimer_contact_text = "o contattaci all'indirizzo"
disclaimer_email = "support@resysto.io"

# CTA Section
cta_title = "Il vostro feedback è prezioso"
cta_description = "Condividete le vostre priorità e aiutateci a plasmare il futuro di resysto."
cta_primary_text = "Prenota una demo"
cta_primary_url = "/it/access"
cta_secondary_text = "Contattaci"
cta_secondary_url = "/it/about#contact"

# Phases
[[extra.phases]]
name = "Fase 1<br>Fondamenta dell'applicazione virtual-CISO (vCISO)"
timeline = "Q2–Q3 2025"
description = "Ambito di lancio principale per l'applicazione virtual-CISO e moduli fondamentali dell'app."
status = "completed"
status_label = "Completato"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🛡️", title = "Applicazione vCISO", description = "Applicazione virtual-CISO (oggi CyberGov) con i moduli core per governance, asset, strumenti e postura di sicurezza" },
    { icon = "📄", title = "Documents Manager", description = "Repository documentale con adozione dei template dall'hub MSSP, indicizzazione semantica dei contenuti e collegamento dei documenti come evidenza dei controlli" },
    { icon = "🚀", title = "Onboarding e Documentazione", description = "Percorso di onboarding utente e documentazione completa della piattaforma" }
]
technical_focus = [
    "Architettura dei moduli core dell'applicazione vCISO",
    "Servizio di gestione documentale con archiviazione e ricerca semantica"
]

[[extra.phases]]
name = "Fase 2<br>Integrazione MSSP e applicazione Incident Management"
timeline = "Q4 2025"
description = "Focus su abilitazione MSSP e automazione della gestione degli incidenti."
status = "completed"
status_label = "Completato"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🌐", title = "Accesso Multi-tenant MSSP", description = "Console dedicata per i fornitori di servizi gestiti" },
    { icon = "🚨", title = "Gestione Incidenti", description = "Migliora la piattaforma con una soluzione di Gestione Incidenti, per workflow di gestione degli incidenti e automazione" }
]
technical_focus = [
    "Implementazione architettura multi-tenant",
    "Workflow e automazione di gestione degli incidenti",
    "Automazione avanzata dei workflow"
]

[[extra.phases]]
name = "Fase 3<br>Integrazioni strumenti, servizi AI e reporting avanzato"
timeline = "Q1–Q2 2026"
description = "Focus su integrazioni strumenti tech, servizi AI, reporting e controlli enterprise."
status = "completed"
status_label = "Completato"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🧠", title = "Conoscenza GraphRAG", description = "Sistema GraphRAG per assistenza di sicurezza contestuale e automatizzata" },
    { icon = "🤖", title = "Assistente AI", description = "Assistente AI per raccomandazioni e bozze di automazione di sicurezza (es. precompilazione di valutazioni di sicurezza o questionari di terze parti)" },
    { icon = "🔗", title = "Integrazione Strumenti Esterni", description = "Dieci connettori first-party al lancio verso strumenti di sicurezza e CMDB; oggi la famiglia conta 34 connettori, oltre ai collettori on-premises" },
    { icon = "📊", title = "Reportistica Avanzata", description = "Analisi di postura, gap e piani di remediation, con export per tenant" },
    { icon = "🔐", title = "Funzionalità Enterprise", description = "Gestione avanzata dei ruoli e capacità di audit" }
]
technical_focus = [
    "Sviluppo API per integrazioni di terze parti",
    "Sicurezza e conformità di livello enterprise"
]

[[extra.phases]]
name = "Fase 4<br>Copertura normativa e capacità operative"
timeline = "Q3–Q4 2026"
description = "Copertura dei quadri normativi europei, governo delle identità e del rischio, e tre nuove applicazioni: CyberOps, CyberBoard e CyberDev."
status = "completed"
status_label = "Completato"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🪪", title = "Identità e accessi", description = "Identità, ricertificazione degli accessi, rischio sulle identità e percorsi di accesso remoto, letti da Microsoft 365, Google Workspace e Active Directory" },
    { icon = "🎯", title = "Gestione del rischio", description = "Tabelle di riferimento degli impatti, business impact analysis, registro delle minacce, registro dei rischi cyber con piani di trattamento, test di continuità, assurance e registro delle eccezioni" },
    { icon = "✍️", title = "Ciclo di vita documentale", description = "Approvazione legata alla revisione esatta, con i documenti letti direttamente da SharePoint, OneDrive, Google Drive, Dropbox, S3 e WebDAV" },
    { icon = "🗓️", title = "Calendario degli adempimenti", description = "Scadenze, riesami periodici e promemoria in un'unica vista" },
    { icon = "🔗", title = "Più evidenze dagli strumenti in uso", description = "34 connettori e collettori on-premises, con verifiche di postura, baseline di configurazione e controllo dell'immutabilità dei backup" },
    { icon = "⚙️", title = "Applicazione CyberOps", description = "Le attività operative di sicurezza in un'unica applicazione: vulnerabilità, advisory, baseline di configurazione, flussi di rete e gestione degli incidenti" },
    { icon = "🚨", title = "Gestione degli incidenti", description = "Test di significatività NIS 2, esercitazioni table-top, lezioni apprese e notifiche alle autorità paese per paese" },
    { icon = "📈", title = "Applicazione CyberBoard", description = "Per il vertice aziendale e il consiglio di amministrazione: cruscotto, formazione del board, incidenti in corso e report periodico in PDF" },
    { icon = "💻", title = "Applicazione CyberDev", description = "Prima versione per lo sviluppo sicuro: repository di codice con SBOM, triage dei risultati di code scanning da SARIF, GitHub, SonarQube, Snyk e DefectDojo, e policy di sicurezza conteggiate come evidenze di conformità" },
    { icon = "🔌", title = "Server MCP e token API", description = "Gli agenti AI lavorano in resysto tramite un server MCP, con token API che portano gli stessi permessi dell'utente che li ha emessi" },
    { icon = "🌍", title = "Lingue e librerie normative", description = "Spagnolo e francese accanto a italiano e inglese, e oltre 80 librerie: NIS 2 per gli Stati membri che l'hanno recepita, DORA, GDPR, AI Act, Data Act, CRA, ISO 22301, ISO 42001 e IEC 62443" }
]
technical_focus = [
    "Modelli di dominio riusabili fra più quadri normativi",
    "Una famiglia di 34 connettori, con collettori on-premises per le reti che il cloud non raggiunge",
    "Un unico modello di permessi per persone, token API e agenti AI"
]

[[extra.phases]]
name = "Fase 5<br>Cyber Resilience Act, agente AI e profondità operativa"
timeline = "Q1–Q2 2027"
description = "Preparazione al Cyber Resilience Act, un agente AI accanto a ogni pagina e una copertura più profonda di cambiamenti, vulnerabilità, rilevamento e fornitori."
status = "in-progress"
status_label = "In corso"
status_icon = "🔄"
color = "purple"
deliverables = [
    { icon = "🛡️", title = "Cyber Resilience Act", description = "Obblighi di segnalazione, in vigore da settembre 2026, e sviluppo sicuro con SBOM a partire da CyberDev, in vista della piena applicazione dell'11 dicembre 2027" },
    { icon = "🤖", title = "Pannello dell'agente AI", description = "Un assistente sempre disponibile accanto a ogni pagina, che conosce il contesto in cui state lavorando e conserva le conversazioni" },
    { icon = "🔑", title = "SSO enterprise", description = "Accesso tramite l'identity provider del cliente" },
    { icon = "🔄", title = "Gestione dei cambiamenti e delle configurazioni", description = "Registro dei cambiamenti, scostamenti dalle baseline approvate e monitoraggio dei sistemi a fine supporto" },
    { icon = "🎯", title = "Priorità delle vulnerabilità", description = "Priorità calcolata su sfruttabilità, esposizione e criticità dell'asset, con SLA di remediation" },
    { icon = "📡", title = "Copertura del rilevamento", description = "Piano di monitoraggio, copertura delle fonti di log e postura del SIEM, senza acquisire i log" },
    { icon = "🔐", title = "Chiavi e certificati", description = "Inventario di chiavi e certificati, con evidenze di cifratura su asset e flussi di rete" },
    { icon = "🤝", title = "Ciclo di vita dei fornitori", description = "Due diligence, onboarding e uscita, con una visione chiara di come ogni fornitore raggiunge i vostri sistemi" },
    { icon = "🔗", title = "Nuovi connettori", description = "Nuove fonti di evidenza, come Cloudflare, secure web gateway e filtri DNS" },
    { icon = "💬", title = "Canali di comunicazione esterni", description = "Notifiche e collaborazione tramite Microsoft Teams, Slack e Matrix" }
]
technical_focus = [
    "AI agentica sullo stesso modello di permessi delle persone",
    "Modelli di dominio riusabili fra quadri normativi"
]

[[extra.phases]]
name = "Fase 6<br>Considerazioni Future"
timeline = "H2 2027 in avanti"
description = "Idee che intendiamo esplorare e validare con gli utenti."
status = "future"
status_label = "Futuro"
status_icon = "👀"
color = "blue"
looking_ahead = [
    "GRC e governance guidate dalla threat intelligence",
    "Gestione degli incidenti guidata dalla GenAI",
    "Analisi continua della superficie di attacco",
    "Ulteriori integrazioni con strumenti esterni",
    "Skill e workflow di AI agentica",
    "Architettura multi-agente",
    "Moduli di conformità specifici per settore"
]
+++
