+++
title = "CyberOps - Aplicación de Resysto"
description = "CyberOps es la aplicación de operaciones de seguridad de resysto: vulnerabilidades, avisos de seguridad, líneas base de configuración, comprobaciones de postura, flujos de red y el ciclo completo de gestión de incidentes, incluidas las notificaciones NIS 2."
template = "application.html"

[extra]
name = "Aplicación: CyberOps"
status = "implemented"
status_label = "Disponible"
color = "blue"
description = "Las operaciones de seguridad del día a día, alimentadas por las herramientas ya implantadas. CyberOps conserva las debilidades, los avisos de seguridad, las configuraciones y los flujos de red que aportan los conectores, y gestiona los incidentes desde el primer aviso hasta la notificación a la autoridad y las lecciones aprendidas. Incluye la antigua aplicación Incident Management."

[[extra.modules]]
name = "Vulnerabilidades"
group = "Operaciones de seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-vulnerabilities/findings.webp",
    "/images/features/screens/en/vciso-vulnerabilities/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Un único registro para cada debilidad conocida: hallazgos obtenidos por los escáneres y las herramientas de endpoint, hallazgos de las pruebas de seguridad y hallazgos introducidos a mano. Los objetivos se eligen del inventario, y un hallazgo abierto puede convertirse en un escenario de riesgo en CyberGov en un solo paso."

[[extra.modules]]
name = "Avisos de seguridad"
group = "Operaciones de seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-advisories/advisories.webp",
    "/images/features/screens/en/vciso-advisories/advisory.webp",
    "/images/features/screens/en/vciso-advisories/triage.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/></svg>'
description = "Los canales de CSIRT, CERT y fabricantes que usted sigue, con cada aviso cotejado con el inventario de software y el registro de vulnerabilidades. Se conserva la decisión motivada sobre cada aviso, que es la evidencia de que los canales se supervisan."

[[extra.modules]]
name = "Líneas base de configuración"
group = "Operaciones de seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-configuration-baselines/baselines.webp",
    "/images/features/screens/en/vciso-configuration-baselines/non-conforming.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>'
description = "La referencia de bastionado que debe cumplir cada tipo de sistema, un benchmark CIS o una propia, y los endpoints que se desvían de ella o que nunca se han evaluado. Una línea base también puede medirse por los parches de seguridad pendientes, con un umbral en días."

[[extra.modules]]
name = "Comprobaciones de postura"
group = "Operaciones de seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/vciso-posture-checks/list.webp",
    "/images/features/screens/en/vciso-posture-checks/check-wazuh.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "El último resultado de cada comprobación que sus herramientas de seguridad realizan sobre sí mismas (Microsoft Secure Score, Defender for Cloud, benchmarks CIS de Wazuh, comprobaciones de Active Directory desde un colector), vinculado a los controles a los que afecta. Una comprobación fallida es un hallazgo; una superada, una evidencia."

[[extra.modules]]
name = "Flujos de red"
group = "Operaciones de seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/ops-network-flows/flows.webp",
    "/images/features/screens/en/ops-network-flows/matrix.webp",
    "/images/features/screens/en/ops-network-flows/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "El inventario de qué sistema se comunica con cuál, con qué protocolo y por qué puerto, con aprobación, una matriz de flujos y un grafo. Los flujos pueden importarse desde Wazuh."

[[extra.modules]]
name = "Alertas"
group = "Operaciones de seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/inc-alerts/alerts.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.411 13.956 18 12.5 18 8a6 6 0 0 0-4.084-5.686"/><path d="M17.5 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0"/></svg>'
description = "Las alertas de seguridad generadas por las fuentes conectadas, como inicios de sesión sospechosos, contraseñas filtradas, phishing y dispositivos comprometidos, a la espera de que alguien decida qué son."

[[extra.modules]]
name = "Registro de incidentes"
group = "Gestión de incidentes"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/inc-tracker/tracker.webp",
    "/images/features/screens/en/inc-tracker/overview.webp",
    "/images/features/screens/en/inc-tracker/significance-decision.webp",
    "/images/features/screens/en/inc-tracker/timeline.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "Incidentes abiertos, clasificados y seguidos hasta su cierre, con cronología, activos afectados y evidencias forenses. La prueba de significatividad NIS 2 llega precumplimentada con una decisión motivada y los plazos resultantes, y una breve actualización para el consejo aparece en CyberBoard."

[[extra.modules]]
name = "Playbooks"
group = "Gestión de incidentes"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/inc-playbooks/playbooks.webp",
    "/images/features/screens/en/inc-playbooks/editor.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "Procedimientos operativos estándar redactados una vez y reutilizados en cada incidente del mismo tipo, para que cada incidente se gestione siempre con los mismos pasos."

[[extra.modules]]
name = "Notificaciones a las autoridades"
group = "Gestión de incidentes"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/inc-notifications/notifications.webp",
    "/images/features/screens/en/inc-notifications/incident-tab.webp",
    "/images/features/screens/en/inc-authorities/authorities.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></svg>'
description = "El estado de cada notificación obligatoria en todos los incidentes, con las autoridades de los países en los que operan sus organizaciones ya propuestas en cada incidente."

[[extra.modules]]
name = "Ejercicios y lecciones aprendidas"
group = "Gestión de incidentes"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/inc-exercises/run.webp",
    "/images/features/screens/en/inc-exercises/debrief.webp",
    "/images/features/screens/en/inc-lessons/lessons.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/></svg>'
description = "Ejercicios de simulación que ensayan la gestión de un incidente sobre un escenario, con sesión de análisis posterior e informe, y las lecciones de incidentes reales y ejercicios seguidas en un único lugar hasta que se actúa sobre ellas."
+++
