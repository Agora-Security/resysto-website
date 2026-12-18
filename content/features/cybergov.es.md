+++
title = "CyberGov - Aplicación de Resysto"
description = "CyberGov es la aplicación de gobierno, riesgo y cumplimiento de resysto: activos, identidades, documentos, postura de ciberseguridad, brechas y hoja de ruta, gestión de riesgos, terceros y privacidad, en un único lugar."
template = "application.html"

[extra]
name = "Aplicación: CyberGov"
status = "implemented"
status_label = "Disponible"
color = "green"
description = "Gobierno, riesgo y cumplimiento sobre datos reales. CyberGov recoge lo que posee la organización, quién puede acceder a ello, los documentos que la rigen y los marcos a los que debe responder; después mide la postura requisito por requisito y convierte cada carencia en trabajo planificado. Hasta octubre de 2026 se llamaba vCISO."

[[extra.modules]]
name = "Personas y formación"
group = "Gobierno"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-people/persons.webp",
    "/images/features/screens/en/vciso-people/raci.webp",
    "/images/features/screens/en/vciso-training/courses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>'
description = "El organigrama con personas, equipos y roles organizativos como CISO y DPD, la matriz RACI y las competencias. El registro de formación sigue los cursos, las finalizaciones y las fechas de renovación, con la asistencia importable desde KnowBe4."

[[extra.modules]]
name = "Documentos"
group = "Gobierno"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-documents/isms-folder.webp",
    "/images/features/screens/en/vciso-documents/approval.webp",
    "/images/features/screens/en/vciso-documents/version-history.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>'
description = "Políticas, procedimientos y evidencias en un único archivo, cargados o leídos en su ubicación de SharePoint, OneDrive, Google Drive, Dropbox, S3 y WebDAV. La IA lee cada documento y propone las personas, activos, proveedores y servicios que menciona, para que usted los confirme. La aprobación queda vinculada a la revisión sobre la que se otorgó, de modo que un archivo modificado indica que debe aprobarse de nuevo."

[[extra.modules]]
name = "Calendario de cumplimiento"
group = "Gobierno"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-calendar/month.webp",
    "/images/features/screens/en/vciso-calendar/agenda.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>'
description = "Todos los plazos de la organización en un único eje temporal: revisiones periódicas, fechas objetivo de remediación, renovaciones de formación y vencimientos de registros, con lo que va con retraso en primer lugar. Cada responsable tiene una página con las brechas y remediaciones que tiene asignadas."

[[extra.modules]]
name = "Activos"
group = "Activos e identidades"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-assets-inventory/endpoints.webp",
    "/images/features/screens/en/vciso-assets-inventory/endpoint-protection.webp",
    "/images/features/screens/en/vciso-assets-inventory/it-services.webp",
    "/images/features/screens/en/vciso-assets-inventory/software.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "El inventario de datos, endpoints, software, servicios de negocio y los sistemas que los sostienen, alimentado por los conectores y por los documentos en lugar de introducido a mano. Cada endpoint muestra su estado de protección y su historial de mantenimiento, cada activo su criticidad y la fuente de la que procede, y un grafo de relaciones muestra qué depende de qué."

[[extra.modules]]
name = "Identidades y accesos remotos"
group = "Activos e identidades"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-identities/identities.webp",
    "/images/features/screens/en/vciso-identity-risk/gaps.webp",
    "/images/features/screens/en/vciso-remote-connections/paths.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>'
description = "Cuentas, vías de acceso remoto y recertificaciones de accesos, importadas de Microsoft 365, Google Workspace y Active Directory. El riesgo de identidad compara la autenticación que necesita cada identidad con la que tiene realmente; cada vía de acceso remoto se clasifica según el riesgo que conlleva, sin puntuaciones manuales."

[[extra.modules]]
name = "Herramientas de seguridad"
group = "Activos e identidades"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-tools/tools.webp",
    "/images/features/screens/en/vciso-tools/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M8 21a2 2 0 0 0 2-2v-8a4 4 0 0 0-8 0v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8a4 4 0 0 0-4-4H6"/><path d="M2 13h20"/><path d="M14 15v-4"/><path d="M18 15v-4"/></svg>'
description = "El inventario de las herramientas de seguridad en uso (SIEM, EDR, cortafuegos y demás), vinculadas al software que las implementa y a los conectores que leen de ellas."

[[extra.modules]]
name = "Postura de ciberseguridad"
group = "Postura y cumplimiento"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-posture/framework-assessments.webp",
    "/images/features/screens/en/vciso-posture/requirement-panel.webp",
    "/images/features/screens/en/vciso-posture/notes.webp",
    "/images/features/screens/en/vciso-posture-comparison/summary.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "La postura medida requisito por requisito frente a los marcos aplicables: NIS 2 en cada Estado miembro que la ha transpuesto, ISO 27001, NIST CSF 2.0, CIS Controls, DORA, GDPR, el AI Act y el Cyber Resilience Act, entre otros. Con un clic, la IA cumplimenta una evaluación a partir de los documentos y de los datos de la plataforma, citando documento y página y explicando cada nivel de madurez. También puede compararla con una evaluación externa."

[[extra.modules]]
name = "Brechas y hoja de ruta de remediación"
group = "Postura y cumplimiento"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-gaps/gaps.webp",
    "/images/features/screens/en/vciso-roadmap/projects.webp",
    "/images/features/screens/en/vciso-roadmap/review.webp",
    "/images/features/screens/en/vciso-gaps/merge.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>'
description = "Una brecha por cada deficiencia, compartida entre marcos y evaluaciones, que se cierra cuando se cumplen sus requisitos y se reabre si vuelven a fallar. Las remediaciones se agrupan en proyectos con responsables y fechas objetivo. Resysto propone fusionar los duplicados, y un grafo de dependencias muestra la cadena de trabajo que determina cuándo termina el plan."

[[extra.modules]]
name = "Cumplimiento"
group = "Postura y cumplimiento"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-compliance/categorization.webp",
    "/images/features/screens/en/vciso-compliance/suppliers.webp",
    "/images/features/screens/en/vciso-compliance/nis-data.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>'
description = "El espacio de trabajo normativo para NIS 2 tal como la aplica la ACN italiana: categorización de la entidad, proveedores relevantes, relevancia de los sistemas y servicios, y exportaciones normativas. Los espacios de trabajo para otros regímenes nacionales pueden solicitarse y priorizarse bajo demanda."

[[extra.modules]]
name = "Gestión de riesgos"
group = "Riesgo y resiliencia"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-bia/round.webp",
    "/images/features/screens/en/vciso-risk-assessment/scenarios.webp",
    "/images/features/screens/en/vciso-risk-assessment/scenario.webp",
    "/images/features/screens/en/vciso-threats/register.webp",
    "/images/features/screens/en/vciso-birt/dimensions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Un único recorrido desde el impacto hasta el tratamiento: tablas de referencia de impacto, un análisis de impacto en el negocio que deriva los objetivos de recuperación de la curva de impacto, el registro de amenazas y un registro continuo de riesgos cibernéticos. Los escenarios de riesgo se delimitan sobre el inventario y se vinculan a vulnerabilidades, identidades y accesos remotos, y cualquier hallazgo de vulnerabilidad abierto puede convertirse en un escenario."

[[extra.modules]]
name = "Continuidad y aseguramiento"
group = "Riesgo y resiliencia"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-continuity/register.webp",
    "/images/features/screens/en/vciso-assurance/programmes.webp",
    "/images/features/screens/en/vciso-exceptions/register.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "Lo que realmente se ha probado: restauraciones de copias de seguridad, conmutaciones por error, simulacros y ejercicios de simulación, con los tiempos de recuperación medidos frente a los objetivos. Los programas de aseguramiento registran quién verificó las medidas y qué ocurrió con los hallazgos, y el registro de excepciones conserva cada excepción con sus medidas compensatorias y su vencimiento."

[[extra.modules]]
name = "Riesgo de terceros"
group = "Terceros"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-tprm/table.webp",
    "/images/features/screens/en/vciso-tprm/risk-assessment.webp",
    "/images/features/screens/en/vciso-tprm/graph.webp",
    "/images/features/screens/en/vciso-tprm/contract-clauses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "Proveedores y clientes con los activos con los que interactúan, riesgo puntuado según cinco criterios, campañas periódicas de verificación y una biblioteca de cláusulas contractuales de seguridad sugeridas en función del riesgo del proveedor."

[[extra.modules]]
name = "Privacidad"
group = "Privacidad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-processing-activities/list.webp",
    "/images/features/screens/en/vciso-processing-activities/screening.webp",
    "/images/features/screens/en/vciso-rights-assessment/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "El registro de actividades de tratamiento y la evaluación de impacto sobre los derechos que se aplica a las actividades señaladas por un cribado previo: necesidad, proporcionalidad, motivaciones y partes consultadas, registradas tal como las leería una autoridad de control."

[[extra.modules]]
name = "Marketplace"
group = "Terceros"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-marketplace/catalog.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>'
description = "El catálogo de herramientas y servicios gestionados que ofrece su proveedor, con solicitudes de presupuesto enviadas directamente desde la plataforma."
+++
