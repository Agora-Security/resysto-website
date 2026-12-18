+++
title = "CyberBoard - Aplicación de Resysto"
description = "CyberBoard es la aplicación de resysto para la alta dirección y el consejo: el estado de la seguridad de un vistazo, la formación de los órganos de dirección, los incidentes en curso y el informe periódico."
template = "application.html"

[extra]
name = "Aplicación: CyberBoard"
status = "implemented"
status_label = "Disponible"
color = "purple"
description = "Para quienes responden de la ciberseguridad sin gestionarla en el día a día. CyberBoard no guarda datos propios: lee lo que el equipo de seguridad mantiene en CyberGov y CyberOps, y lo que un miembro del consejo hace en él se registra allí donde el equipo ya lo ve."

[[extra.modules]]
name = "Panel"
group = "El estado de la seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/board-dashboard/summary.webp",
    "/images/features/screens/en/board-dashboard/posture.webp",
    "/images/features/screens/en/board-dashboard/plans.webp",
    "/images/features/screens/en/board-dashboard/risks-deadlines.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "Postura, brechas abiertas, avance de la remediación e incidentes de las organizaciones que usted elija, en una sola página y en términos claros."

[[extra.modules]]
name = "Informe periódico"
group = "El estado de la seguridad"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/board-reports/reports.webp",
    "/images/features/screens/en/board-reports/generate.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "Un PDF para entregar tal cual a los órganos de dirección: el estado de la seguridad, el resultado de las evaluaciones de eficacia y lo ocurrido en el periodo. Cada informe generado queda registrado con quién lo generó y para qué periodo, como evidencia de que se informó al consejo."

[[extra.modules]]
name = "Incidentes en curso"
group = "Rendición de cuentas"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/board-incidents/incidents.webp",
    "/images/features/screens/en/board-incidents/incident.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "Los incidentes en curso tal como el consejo necesita verlos, con la actualización que el equipo que gestiona el incidente ha redactado para él. Un miembro del consejo confirma la lectura de la actualización y el equipo lo ve en el incidente."

[[extra.modules]]
name = "Formación del consejo"
group = "Rendición de cuentas"
status = "implemented"
status_label = "Disponible"
images = [
    "/images/features/screens/en/board-training/training.webp",
    "/images/features/screens/en/board-training/course.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "La formación que deben recibir los órganos de dirección según NIS 2 y normas similares: los miembros del consejo realizan los cursos y registran su finalización, que queda en el registro de formación como prueba."
+++
