+++
title = "Hoja de ruta - Resysto | Plan de desarrollo del producto"
description = "Vea lo que ya está construido, lo que viene después y hacia dónde va resysto. Nuestra hoja de ruta de desarrollo, organizada en fases."
template = "roadmap.html"

[extra]
# Hero Section
hero_title = "<span class=\"text-accent-blue\">Hoja de ruta</span> del producto"
hero_subtitle = "Vea lo que ya está construido y lo que viene después."

# Introduction
intro_text = "La hoja de ruta de desarrollo se organiza en las siguientes fases, centradas en las funcionalidades básicas, las integraciones y la automatización inteligente."

# Labels
completed_label = "Completado"
in_progress_label = "En curso"
deliverables_label = "Entregables clave"
technical_focus_label = "Enfoque técnico"
looking_ahead_label = "Mirando al futuro"

# Disclaimer
disclaimer_text = "El calendario puede cambiar en función de los comentarios de los usuarios y de las necesidades del mercado."
disclaimer_updates_text = "Para conocer las últimas novedades, siga nuestro"
disclaimer_blog_link = "blog"
disclaimer_blog_url = "/es/blog"
disclaimer_contact_text = "o escríbanos a"
disclaimer_email = "support@resysto.io"

# CTA Section
cta_title = "Su opinión es valiosa"
cta_description = "Comparta sus prioridades y ayude a definir el futuro de resysto."
cta_primary_text = "Solicitar una demo"
cta_primary_url = "/es/access"
cta_secondary_text = "Contacto"
cta_secondary_url = "/es/about#contact"

# Phases
[[extra.phases]]
name = "Fase 1<br>Bases de la aplicación virtual-CISO (vCISO)"
timeline = "T2–T3 2025"
description = "Alcance básico de lanzamiento de la aplicación virtual-CISO y de sus módulos fundamentales."
status = "completed"
status_label = "Completado"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🛡️", title = "Aplicación vCISO", description = "Aplicación virtual-CISO (hoy CyberGov) con los módulos básicos de gobierno, activos, herramientas y postura de seguridad" },
    { icon = "📄", title = "Gestor documental", description = "Repositorio documental con adopción de plantillas desde el hub MSSP, indexación semántica del contenido y documentos que pueden vincularse como evidencia de los controles" },
    { icon = "🚀", title = "Incorporación y documentación", description = "Recorrido de incorporación para los usuarios y documentación completa de la plataforma" }
]
technical_focus = [
    "Arquitectura de los módulos básicos de la aplicación vCISO",
    "Servicio de gestión documental con almacenamiento y búsqueda semántica"
]

[[extra.phases]]
name = "Fase 2<br>Integración MSSP y aplicación de gestión de incidentes"
timeline = "T4 2025"
description = "Centrada en habilitar a los MSSP y en automatizar la gestión de incidentes."
status = "completed"
status_label = "Completado"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🌐", title = "Acceso multi-tenant para MSSP", description = "Consola dedicada para proveedores de servicios gestionados" },
    { icon = "🚨", title = "Gestión de incidentes", description = "Ampliación de la plataforma con una solución de gestión de incidentes, para los flujos de gestión de incidentes y su automatización" }
]
technical_focus = [
    "Implementación de la arquitectura multi-tenant",
    "Flujos de gestión de incidentes y su automatización",
    "Automatización avanzada de flujos de trabajo"
]

[[extra.phases]]
name = "Fase 3<br>Integración de herramientas, servicios de IA e informes avanzados"
timeline = "T1–T2 2026"
description = "Centrada en la integración de herramientas técnicas, los servicios de IA, los informes y los controles empresariales."
status = "completed"
status_label = "Completado"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🧠", title = "Sistema de conocimiento GraphRAG", description = "Un GraphRAG para una asistencia de seguridad contextual y automatizada" },
    { icon = "🤖", title = "Asistente de IA", description = "Un agente de IA inteligente para recomendaciones y automatizaciones de seguridad (por ejemplo, el autocompletado de evaluaciones de seguridad o de cuestionarios a terceros)" },
    { icon = "🔗", title = "Integración con herramientas externas", description = "Diez conectores propios en el lanzamiento, entre herramientas de seguridad y CMDB; desde entonces la familia ha crecido hasta 34, además de los colectores on-premise" },
    { icon = "📊", title = "Informes mejorados", description = "Análisis de la postura, de las brechas y del plan de remediación, con exportaciones por tenant" },
    { icon = "🔐", title = "Funcionalidades empresariales", description = "Gestión avanzada de roles y capacidades de auditoría" }
]
technical_focus = [
    "Desarrollo de API para integraciones con terceros",
    "Seguridad y cumplimiento de nivel empresarial"
]

[[extra.phases]]
name = "Fase 4<br>Cobertura normativa y capacidades operativas"
timeline = "T3–T4 2026"
description = "Cobertura normativa europea, gobierno de identidades y riesgos, y tres nuevas aplicaciones: CyberOps, CyberBoard y CyberDev."
status = "completed"
status_label = "Completado"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🪪", title = "Identidades y accesos", description = "Identidades, recertificación de accesos, riesgo de identidad y vías de acceso remoto, leídos de Microsoft 365, Google Workspace y Active Directory" },
    { icon = "🎯", title = "Gestión de riesgos", description = "Tablas de referencia de impacto, análisis de impacto en el negocio, registro de amenazas, registro de riesgos cibernéticos con planes de tratamiento, pruebas de continuidad, aseguramiento y un registro de excepciones" },
    { icon = "✍️", title = "Ciclo de vida de los documentos", description = "Aprobación vinculada a la revisión exacta, con documentos leídos en su ubicación de SharePoint, OneDrive, Google Drive, Dropbox, S3 y WebDAV" },
    { icon = "🗓️", title = "Calendario de cumplimiento", description = "Plazos, revisiones periódicas y recordatorios en una sola vista" },
    { icon = "🔗", title = "Más evidencias de las herramientas en uso", description = "34 conectores y colectores on-premise, con comprobaciones de postura, líneas base de configuración y verificación de la inmutabilidad de las copias de seguridad" },
    { icon = "⚙️", title = "Aplicación CyberOps", description = "Las operaciones de seguridad en una sola aplicación: vulnerabilidades, avisos de seguridad, líneas base de configuración, flujos de red y gestión de incidentes" },
    { icon = "🚨", title = "Gestión de incidentes", description = "Prueba de significatividad NIS 2, ejercicios de simulación, lecciones aprendidas y notificaciones a las autoridades por país" },
    { icon = "📈", title = "Aplicación CyberBoard", description = "Para la alta dirección y el consejo: panel, formación del consejo, incidentes en curso e informe periódico en PDF" },
    { icon = "💻", title = "Aplicación CyberDev", description = "Primera versión para el desarrollo seguro: repositorios de código con SBOM, triaje de los hallazgos del análisis de código procedentes de SARIF, GitHub, SonarQube, Snyk y DefectDojo, y políticas de seguridad computadas como evidencia de cumplimiento" },
    { icon = "🔌", title = "Servidor MCP y tokens de API", description = "Los agentes de IA trabajan en resysto a través de un servidor MCP, con tokens de API que tienen los mismos permisos que el usuario que los emitió" },
    { icon = "🌍", title = "Idiomas y bibliotecas normativas", description = "Español y francés junto al italiano y el inglés, y más de 80 bibliotecas: NIS 2 para los Estados miembros que la han transpuesto, DORA, GDPR, AI Act, Data Act, CRA, ISO 22301, ISO 42001 e IEC 62443" }
]
technical_focus = [
    "Modelos de dominio reutilizables en varios marcos normativos",
    "Una familia de 34 conectores, con colectores on-premise para las redes a las que la nube no llega",
    "Un único modelo de permisos para personas, tokens de API y agentes de IA"
]

[[extra.phases]]
name = "Fase 5<br>Cyber Resilience Act, agente de IA y profundidad operativa"
timeline = "T1–T2 2027"
description = "Preparación para el Cyber Resilience Act, un agente de IA junto a cada página y una cobertura más profunda de cambios, vulnerabilidades, detección y proveedores."
status = "in-progress"
status_label = "En curso"
status_icon = "🔄"
color = "purple"
deliverables = [
    { icon = "🛡️", title = "Cyber Resilience Act", description = "Obligaciones de notificación, aplicables desde septiembre de 2026, y desarrollo seguro con SBOM sobre la base de CyberDev, antes de la plena aplicación el 11 de diciembre de 2027" },
    { icon = "🤖", title = "Panel del agente de IA", description = "Un asistente siempre disponible junto a cada página, que sabe lo que usted está viendo, con conversaciones a las que puede volver" },
    { icon = "🔑", title = "SSO empresarial", description = "Inicio de sesión a través del proveedor de identidad del propio cliente" },
    { icon = "🔄", title = "Gestión de cambios y configuración", description = "Un registro de cambios, las desviaciones de configuración respecto a las líneas base aprobadas y el seguimiento de los sistemas que llegan al fin de soporte" },
    { icon = "🎯", title = "Priorización de vulnerabilidades", description = "Prioridad según explotabilidad, exposición y criticidad del activo, con SLA de remediación" },
    { icon = "📡", title = "Cobertura de detección", description = "Plan de monitorización, cobertura de las fuentes de logs y postura del SIEM, sin ingerir los propios logs" },
    { icon = "🔐", title = "Claves y certificados", description = "Un inventario de claves y certificados, con evidencias de cifrado en activos y flujos de red" },
    { icon = "🤝", title = "Ciclo de vida de los proveedores", description = "Diligencia debida, incorporación y salida, y una visión clara de cómo accede cada proveedor a sus sistemas" },
    { icon = "🔗", title = "Más conectores", description = "Nuevas fuentes de evidencias, como Cloudflare, las pasarelas web seguras y el filtrado DNS" },
    { icon = "💬", title = "Canales de comunicación externos", description = "Notificaciones y colaboración a través de Microsoft Teams, Slack y Matrix" }
]
technical_focus = [
    "IA agéntica con el mismo modelo de permisos que las personas",
    "Modelos de dominio reutilizables entre marcos"
]

[[extra.phases]]
name = "Fase 6<br>Consideraciones futuras"
timeline = "A partir del S2 2027"
description = "Ideas que queremos explorar y validar con los usuarios."
status = "future"
status_label = "Futuro"
status_icon = "👀"
color = "blue"
looking_ahead = [
    "GRC y gobierno guiados por la inteligencia de amenazas",
    "Gestión de incidentes impulsada por IA generativa",
    "Análisis continuo de la superficie de ataque",
    "Más integraciones con herramientas externas",
    "Habilidades y flujos de trabajo de IA agéntica",
    "Arquitectura multiagente",
    "Módulos de cumplimiento específicos por sector"
]
+++
