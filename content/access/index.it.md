+++
title = "Accesso - Resysto | Prenota una demo o richiedi una prova"
description = "Vedete resysto all'opera: prenotate una demo guidata con il nostro team o richiedete un tenant di prova per valutare la piattaforma sulla vostra organizzazione."
template = "access.html"

[extra]
# Hero Section
hero_title = "Prenotate una demo o richiedete una prova"
hero_subtitle = "resysto è già in produzione presso organizzazioni e fornitori di servizi. Prenotate una demo guidata per vederlo all'opera su dati realistici, oppure richiedete un tenant di prova per metterlo alla prova sulla vostra organizzazione. Raccontateci in breve le vostre esigenze: vi ricontatteremo per organizzare l'incontro."
hero_cta_primary_text = "Richiedi una demo o una prova"
hero_cta_primary_url = "#request-access"
hero_cta_secondary_text = ""
hero_cta_secondary_url = ""

# Console Selection Section
console_title = "Cosa vedrete"
console_intro = "Un'unica piattaforma con quattro applicazioni per la vostra organizzazione e un hub multi-tenant per i fornitori di servizi che seguono più clienti."

# Security & Support Section (title must be before arrays)
security_title = "Sicurezza e Supporto"

# Mobile Section
mobile_title = "Funziona su desktop e tablet"
mobile_text = "resysto si usa dal browser, senza installare nulla. Funziona su desktop e su tablet, così i membri del consiglio possono consultare dashboard e report ovunque si trovino."

# Final CTA
final_cta_text = "Avete bisogno di aiuto per accedere alla vostra console?"
final_cta_link_text = "Contatta il Supporto"
final_cta_link_url = "mailto:support@resysto.io"

# Main Console
[[extra.consoles]]
id = "main-console"
title = "Piattaforma resysto"
icon = '<svg class="w-8 h-8 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>'
target = "Per: organizzazioni, i loro organi di amministrazione, i team di sicurezza, IT e sviluppo."
description = "Quattro applicazioni sugli stessi dati, ciascuna per chi ne ha bisogno:"
features = [
    "CyberBoard: cruscotto per il consiglio, formazione degli amministratori, incidenti in corso e report PDF periodico",
    "CyberGov: asset, identità e documenti in un unico registro",
    "CyberGov: postura di cybersicurezza con valutazione assistita dall'AI che cita documento e pagina",
    "CyberGov: gap e roadmap di rimedio, gestione del rischio con BIA, continuità operativa, rischio di terze parti e privacy",
    "CyberOps: vulnerabilità, bollettini di sicurezza, baseline di configurazione, controlli di postura e flussi di rete",
    "CyberOps: gestione degli incidenti con test di significatività NIS 2 e notifiche alle autorità",
    "CyberDev: repository di codice con SBOM, triage dei finding sul codice e policy di sicurezza",
    "34 connettori e collector on-premise che portano dati reali dai vostri strumenti",
    "Oltre 80 librerie normative, tra cui NIS 2, ISO 27001, NIST CSF 2.0, DORA e AI Act"
]
cta_text = "Richiedi una demo"
cta_url = "#request-beta-access-button"
cta_type = "primary"

[[extra.consoles]]
id = "mssp-console"
title = "Hub MSSP"
icon = '<svg class="w-8 h-8 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>'
target = "Per: managed service provider, MSSP e società di consulenza con più clienti."
description = "Un hub multi-tenant per i fornitori di servizi che gestiscono gli ambienti di più clienti:"
features = [
    "Un tenant separato per ogni cliente, con dati e account propri",
    "Modelli di documento, librerie normative e scale di valutazione condivisi",
    "Marketplace per la ricerca e la quotazione di servizi",
    "Account limitati a organizzazioni specifiche",
    "Vista dei processi in background di tutti i tenant"
]
cta_text = "Richiedi una demo"
cta_url = "#request-beta-access-button"
cta_type = "secondary"

[[extra.security_columns]]
title = "Autenticazione"
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>'
items = [
    "Autenticazione a più fattori (MFA)",
    "Controllo degli accessi basato sui ruoli, con visibilità limitabile per organizzazione",
    "Token API con i soli permessi dell'account, revocabili dagli amministratori"
]

[[extra.security_columns]]
title = "Supporto"
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>'
items = [
    { text = "Manuale integrato nel prodotto", link = "" },
    { text = "Supporto Tecnico", link = "mailto:support@resysto.io" },
    { text = "Formazione", link = "/it/about/#contact" }
]
+++
