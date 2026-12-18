+++
title = "CyberDev - Aplicación de Resysto"
description = "CyberDev es la aplicación de resysto para la seguridad del desarrollo de software: repositorios de código con sus SBOM, triaje de los hallazgos del análisis de código y políticas de seguridad que cuentan como evidencia de cumplimiento."
template = "application.html"

[extra]
name = "Aplicación: CyberDev"
status = "progress"
status_label = "En desarrollo"
color = "green"
description = "Desarrollo seguro, gobernado más que ejecutado. CyberDev se sitúa por encima de los repositorios, los pipelines y los escáneres que el equipo de desarrollo ya utiliza, y ofrece a la función de seguridad un único lugar para ver qué se desarrolla, qué detectan las herramientas y si se cumplen las reglas acordadas. Es la base del trabajo sobre el Cyber Resilience Act previsto en la hoja de ruta."

[[extra.modules]]
name = "Repositorios de código"
group = "Desarrollo seguro"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/dev-repositories/repositories.webp",
    "/images/features/screens/en/dev-repositories/repository-sbom.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>'
description = "El registro de lo que desarrolla la organización: cada repositorio, dónde está alojado, el servicio de negocio al que da soporte, si está expuesto a internet, qué motores lo analizan y su SBOM. Los repositorios llegan desde GitHub y desde los inventarios de los propios escáneres."

[[extra.modules]]
name = "Hallazgos en el código"
group = "Desarrollo seguro"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/dev-findings/findings.webp",
    "/images/features/screens/en/dev-findings/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "Una única cola con lo que detectan el análisis estático, la búsqueda de secretos y el análisis de infraestructura como código, importado de GitHub, SonarQube, Snyk, DefectDojo o cualquier archivo SARIF. La decisión tomada sobre cada hallazgo se conserva en el siguiente análisis."

[[extra.modules]]
name = "Políticas de seguridad"
group = "Desarrollo seguro"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/dev-policies/policies.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "Las reglas que debe cumplir cada repositorio, evaluadas por organización a partir de lo que CyberDev ya sabe. Cada resultado se registra como una comprobación de postura, de modo que cuenta como evidencia para los controles a los que afecta."
+++
