+++
title = "Servizi della Piattaforma - Resysto"
description = "I servizi su cui poggiano tutte le applicazioni di resysto: 34 connettori e collector on-premise, un motore AI che cita le proprie evidenze, accesso via API e MCP per gli agenti AI, oltre 80 librerie normative e un hub multi-tenant per i fornitori di servizi."
template = "application.html"

[extra]
name = "Servizi della Piattaforma"
status = "implemented"
status_label = "Online"
color = "purple"
description = "Ciò su cui poggia ogni applicazione: le integrazioni che portano dentro dati reali, un'AI che propone e cita mentre la decisione resta a una persona, un accesso aperto per script e agenti AI, e le librerie e l'hub multi-tenant che permettono a un fornitore di servire molte organizzazioni nello stesso modo."

[[extra.modules]]
name = "Connettori"
group = "Integrazioni"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/pl-connectors/available-connectors.webp",
    "/images/features/screens/it/pl-connectors/connections.webp",
    "/images/features/screens/it/pl-connectors/last-import.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>'
description = "34 connettori verso gli strumenti che le organizzazioni usano già: endpoint ed EDR (CrowdStrike, SentinelOne, Microsoft Defender for Endpoint, Bitdefender, Sophos, Huntress, Fleet, NinjaOne, Wazuh), gestione delle vulnerabilità (Tenable, Qualys, Rapid7, Wiz), rete e rilevamento (Palo Alto Networks, Darktrace, Forescout, QRadar), identità e cloud (Active Directory, Microsoft 365, Azure, Google Workspace), CMDB e ITSM (ServiceNow, CMDBuild, GLPI), codice (GitHub, SonarQube, Snyk, DefectDojo), awareness (KnowBe4) e immutabilità dei backup su object storage S3. Ogni connessione appartiene a una sola organizzazione, legge la fonte pagina per pagina fino in fondo e mostra l'avanzamento in tempo reale."

[[extra.modules]]
name = "Collector on-premise"
group = "Integrazioni"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/pl-collectors/list.webp",
    "/images/features/screens/it/pl-collectors/detail.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "Una piccola sonda installata nella rete del cliente per le fonti che rispondono solo lì, come Active Directory o un apparato interno. Esegue gli stessi connettori e invia ciò che legge su una connessione solo in uscita: verso la rete del cliente non si apre nulla e non serve una VPN."

[[extra.modules]]
name = "Sorgenti documentali"
group = "Integrazioni"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/pl-connectors/webdav-form-scope.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>'
description = "I documenti su SharePoint, OneDrive, Google Drive, Dropbox, S3 e WebDAV vengono indicizzati e cercati dove si trovano, senza copiarli in resysto. Quando un documento cambia alla fonte, i rilievi che lo citano vengono segnalati per una nuova verifica."

[[extra.modules]]
name = "Motore AI"
group = "Intelligenza artificiale"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-posture/analyze-many.webp",
    "/images/features/screens/it/vciso-posture/notes.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>'
description = "L'AI compila gli assessment, estrae i dati da documenti e fogli di calcolo, propone gap e remediation senza duplicarli e motiva ogni livello di maturità, citando ogni volta documento e pagina. Gira su modelli aperti, sui nostri server in Italia, e si limita a proporre: è una persona a confermare o correggere."

[[extra.modules]]
name = "Grafo della conoscenza"
group = "Intelligenza artificiale"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/vciso-tprm/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "Tutto ciò che la piattaforma tiene, non solo i documenti, è collegato in un grafo che ricostruisce com'è fatta davvero l'organizzazione. Le risposte tengono conto delle relazioni tra asset, servizi, persone, fornitori e controlli, non solo delle parole."

[[extra.modules]]
name = "Qualità dell'AI"
group = "Intelligenza artificiale"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/pl-ai-quality/verdicts.webp",
    "/images/features/screens/it/pl-ai-quality/extractions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "Quante volte negli ultimi dodici mesi le persone hanno confermato o corretto ciò che l'AI aveva proposto, per gli esiti degli assessment e per i dati estratti dai documenti. La proposta originale dell'AI resta accanto alla decisione umana."

[[extra.modules]]
name = "API e MCP per gli agenti AI"
group = "Apertura"
status = "implemented"
status_label = "Online"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>'
description = "Ogni account può creare token API con cui script e agenti AI lavorano in resysto con i suoi stessi permessi. Gli assistenti che supportano MCP, come Claude, Codex o Cursor, si collegano con un token e usano direttamente le funzioni della piattaforma, con risultati paginati, limiti d'uso e un registro di ogni chiamata."

[[extra.modules]]
name = "Librerie normative"
group = "Contenuti"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/it/hub-libraries/list.webp",
    "/images/features/screens/it/hub-libraries/framework.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/></svg>'
description = "Oltre 80 librerie pronte per la valutazione: la NIS 2 negli Stati membri che l'hanno recepita, ISO 27001, 22301 e 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, GDPR, AI Act, Cyber Resilience Act, Data Act e schemi nazionali come l'ENS spagnolo e le Misure minime AgID. Ognuna è mappata su un catalogo comune di requisiti e controlli, così un'evidenza raccolta una volta vale per tutti i framework."

[[extra.modules]]
name = "Hub multi-tenant"
group = "Contenuti"
status = "implemented"
status_label = "Online"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "La console per fornitori di servizi e gruppi: un tenant per cliente, modelli di documenti, librerie e scale di valutazione condivisi, il marketplace dei servizi e account limitabili ad alcune organizzazioni. I dati di ogni cliente restano nel suo tenant."

[[extra.modules]]
name = "Quattro lingue"
group = "Contenuti"
status = "implemented"
status_label = "Online"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'
description = "Interfaccia, manuale, email e contenuti delle librerie in italiano, inglese, spagnolo e francese. L'AI scrive l'assessment nella lingua che scegliete, e date, orari e importi seguono la lingua e il fuso orario di chi legge."
+++
