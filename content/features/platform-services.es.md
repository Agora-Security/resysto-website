+++
title = "Servicios de la plataforma - Resysto"
description = "Los servicios que dan soporte a todas las aplicaciones de resysto: 34 conectores y colectores on-premise, un motor de IA que cita sus evidencias, acceso por API y MCP para agentes de IA, más de 80 bibliotecas normativas y un hub multi-tenant para proveedores de servicios."
template = "application.html"

[extra]
name = "Servicios de la plataforma"
status = "implemented"
status_label = "Disponible"
color = "purple"
description = "Lo que sostiene a todas las aplicaciones: las integraciones que incorporan datos reales, una IA que propone y cita mientras una persona decide, acceso abierto para scripts y agentes de IA, y las bibliotecas y el hub multi-tenant que permiten a un proveedor atender a muchas organizaciones de la misma manera."

[[extra.modules]]
name = "Conectores"
group = "Integraciones"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/pl-connectors/available-connectors.webp",
    "/images/features/screens/en/pl-connectors/connections.webp",
    "/images/features/screens/en/pl-connectors/last-import.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>'
description = "34 conectores con las herramientas que las organizaciones ya utilizan: endpoint y EDR (CrowdStrike, SentinelOne, Microsoft Defender for Endpoint, Bitdefender, Sophos, Huntress, Fleet, NinjaOne, Wazuh), gestión de vulnerabilidades (Tenable, Qualys, Rapid7, Wiz), red y detección (Palo Alto Networks, Darktrace, Forescout, QRadar), identidad y cloud (Active Directory, Microsoft 365, Azure, Google Workspace), CMDB e ITSM (ServiceNow, CMDBuild, GLPI), código (GitHub, SonarQube, Snyk, DefectDojo), concienciación (KnowBe4) e inmutabilidad de las copias de seguridad en almacenamiento de objetos S3. Cada conexión pertenece a una organización, lee su fuente página a página hasta el final y muestra su progreso en directo."

[[extra.modules]]
name = "Colectores on-premise"
group = "Integraciones"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/pl-collectors/list.webp",
    "/images/features/screens/en/pl-collectors/detail.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "Una pequeña sonda instalada dentro de la red del cliente para las fuentes que solo responden allí, como Active Directory o un appliance interno. Ejecuta los mismos conectores y envía lo que lee a través de una conexión solo saliente: no se abre nada hacia la red del cliente y no se necesita VPN."

[[extra.modules]]
name = "Fuentes documentales"
group = "Integraciones"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/pl-connectors/webdav-form-scope.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>'
description = "Los documentos de SharePoint, OneDrive, Google Drive, Dropbox, S3 y WebDAV se indexan y se consultan donde están, sin copiarlos en resysto. Cuando un documento cambia en origen, los resultados que lo citan se marcan para una nueva revisión."

[[extra.modules]]
name = "Motor de IA"
group = "Inteligencia artificial"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-posture/analyze-many.webp",
    "/images/features/screens/en/vciso-posture/notes.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>'
description = "La IA cumplimenta evaluaciones, extrae registros de documentos y hojas de cálculo, propone brechas y remediaciones sin duplicarlas y explica cada nivel de madurez, citando siempre documento y página. Funciona con modelos abiertos en nuestros propios servidores en Italia, y solo propone: una persona confirma o corrige."

[[extra.modules]]
name = "Grafo de conocimiento"
group = "Inteligencia artificial"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-tprm/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "Todo lo que la plataforma registra, no solo los documentos, se enlaza en un grafo que refleja cómo está hecha realmente la organización. Las respuestas tienen en cuenta las relaciones entre activos, servicios, personas, proveedores y controles, no solo las palabras."

[[extra.modules]]
name = "Calidad de la IA"
group = "Inteligencia artificial"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/pl-ai-quality/verdicts.webp",
    "/images/features/screens/en/pl-ai-quality/extractions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "Con qué frecuencia las personas confirmaron o corrigieron lo que propuso la IA en los últimos doce meses, tanto en los resultados de las evaluaciones como en los registros extraídos de documentos. La propuesta original de la IA se conserva junto a la decisión humana."

[[extra.modules]]
name = "API y MCP para agentes de IA"
group = "Apertura"
status = "implemented"
status_label = "Disponible"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>'
description = "Cada cuenta puede crear tokens de API que permiten a scripts y agentes de IA trabajar en resysto con sus mismos permisos. Los asistentes compatibles con MCP, como Claude, Codex o Cursor, se conectan con un token y utilizan directamente las funciones de la plataforma, con resultados paginados, límites de uso y un registro de cada llamada."

[[extra.modules]]
name = "Bibliotecas normativas"
group = "Contenidos"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/hub-libraries/list.webp",
    "/images/features/screens/en/hub-libraries/framework.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/></svg>'
description = "Más de 80 bibliotecas listas para evaluar: NIS 2 para los Estados miembros que la han transpuesto, ISO 27001, 22301 y 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, GDPR, el AI Act, el Cyber Resilience Act, el Data Act y esquemas nacionales como el ENS español y las medidas mínimas de AgID en Italia. Cada una está asociada a un catálogo común de requisitos y controles, de modo que una evidencia recogida una vez sirve para todos los marcos."

[[extra.modules]]
name = "Hub multi-tenant"
group = "Contenidos"
status = "implemented"
status_label = "Disponible"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "La consola para proveedores de servicios y grupos empresariales: un tenant por cliente, plantillas de documentos, bibliotecas y escalas de puntuación compartidas, el marketplace de servicios y cuentas que pueden restringirse a determinadas organizaciones. Los datos de cada cliente permanecen en su propio tenant."

[[extra.modules]]
name = "Cuatro idiomas"
group = "Contenidos"
status = "implemented"
status_label = "Disponible"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'
description = "Interfaz, manual, correos electrónicos y contenido de las bibliotecas en inglés, italiano, español y francés. La IA redacta una evaluación en el idioma que usted elija, y las fechas, horas e importes siguen el idioma y la zona horaria de quien lee."
+++
