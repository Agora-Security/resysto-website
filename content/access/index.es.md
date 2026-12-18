+++
title = "Acceso - Resysto | Solicite una demo o una prueba"
description = "Vea resysto en funcionamiento: solicite una demo guiada con nuestro equipo o un tenant de prueba para evaluar la plataforma en su propia organización."
template = "access.html"

[extra]
# Hero Section
hero_title = "Solicite una demo o una prueba"
hero_subtitle = "resysto ya está en producción en organizaciones y proveedores de servicios. Solicite una demo guiada para verlo con datos realistas, o un tenant de prueba para evaluarlo en su propia organización. Cuéntenos brevemente qué necesita y nos pondremos en contacto con usted para organizarlo."
hero_cta_primary_text = "Solicitar una demo o una prueba"
hero_cta_primary_url = "#request-beta-access"
hero_cta_secondary_text = ""
hero_cta_secondary_url = ""

# Console Selection Section
console_title = "Qué verá"
console_intro = "Una plataforma con cuatro aplicaciones para su propia organización, y un hub multi-tenant para los proveedores de servicios que gestionan varios clientes."

# Security & Support Section (title must be before arrays)
security_title = "Seguridad y soporte"

# Mobile Section
mobile_title = "Funciona en ordenador y tableta"
mobile_text = "resysto funciona en el navegador, sin nada que instalar. Se puede usar en ordenador y en tableta, de modo que los miembros del consejo pueden seguir el panel y los informes estén donde estén."

# Final CTA
final_cta_text = "¿Necesita ayuda para acceder a su consola?"
final_cta_link_text = "Contactar con soporte"
final_cta_link_url = "mailto:support@resysto.io"

# Main Console
[[extra.consoles]]
id = "main-console"
title = "Plataforma resysto"
icon = '<svg class="w-8 h-8 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>'
target = "Para: organizaciones, sus consejos de administración, los equipos de seguridad y de TI, y los equipos de desarrollo."
description = "Cuatro aplicaciones sobre un mismo conjunto de datos compartido, cada una para quien la necesita:"
features = [
    "CyberBoard: panel para el consejo, formación del consejo, incidentes en curso e informe periódico en PDF",
    "CyberGov: activos, identidades y documentos en un único registro",
    "CyberGov: postura de ciberseguridad con evaluación asistida por IA que cita documento y página",
    "CyberGov: brechas y hoja de ruta de remediación, gestión de riesgos con BIA, continuidad, riesgo de terceros y privacidad",
    "CyberOps: vulnerabilidades, avisos de seguridad, líneas base de configuración, comprobaciones de postura y flujos de red",
    "CyberOps: gestión de incidentes con la prueba de significatividad NIS 2 y las notificaciones a las autoridades",
    "CyberDev: repositorios de código con SBOM, triaje de hallazgos en el código y políticas de seguridad",
    "34 conectores y colectores on-premise que incorporan datos reales de sus herramientas",
    "Más de 80 bibliotecas normativas, entre ellas NIS 2, ISO 27001, NIST CSF 2.0, DORA y el AI Act"
]
cta_text = "Solicitar una demo"
cta_url = "#request-beta-access-button"
cta_type = "primary"

[[extra.consoles]]
id = "mssp-console"
title = "Hub MSSP"
icon = '<svg class="w-8 h-8 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>'
target = "Para: proveedores de servicios gestionados, MSSP y consultoras que atienden a varios clientes."
description = "Un hub multi-tenant para los proveedores de servicios que gestionan varios entornos de clientes:"
features = [
    "Un tenant independiente para cada cliente, con sus propios datos y cuentas",
    "Plantillas de documentos, bibliotecas normativas y escalas de evaluación compartidas",
    "Marketplace para buscar y presupuestar servicios",
    "Cuentas restringidas a organizaciones seleccionadas",
    "Una vista de las tareas en segundo plano de todos los tenants"
]
cta_text = "Solicitar una demo"
cta_url = "#request-beta-access-button"
cta_type = "secondary"

[[extra.security_columns]]
title = "Autenticación"
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>'
items = [
    "Autenticación multifactor (MFA)",
    "Control de acceso basado en roles, con ámbito por organización",
    "Tokens de API con los mismos permisos de la cuenta, revocables por los administradores"
]

[[extra.security_columns]]
title = "Ayuda"
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>'
items = [
    { text = "Manual integrado en el producto", link = "" },
    { text = "Soporte", link = "mailto:support@resysto.io" },
    { text = "Formación", link = "/es/about/#contact" }
]
+++
