+++
title = "De vCISO a cuatro aplicaciones: qué ha cambiado en resysto"
description = "resysto se compone ahora de cuatro aplicaciones sobre un mismo conjunto de datos: CyberBoard para el consejo, CyberGov para el gobierno, CyberOps para las operaciones y CyberDev para el desarrollo seguro. Le contamos qué hace cada una y qué viene después."
date = 2026-12-16
template = "blog_page.html"

[extra]
author_id = "matteo-brunati"
article_type = "informative"  # Options: "informative" or "technical"
tags = ["NIS2", "GRC", "Cyber Resilience"]
cover = "/images/features/screens/en/board-dashboard/summary.webp"
cover_alt = "El panel de CyberBoard: brechas abiertas, incidentes en curso y acciones correctivas vencidas"
+++

Cuando presentamos resysto, era un único espacio de trabajo de CISO virtual: un lugar donde evaluar la postura de seguridad, controlar los activos y planificar los siguientes pasos.

Desde entonces, resysto ha entrado en producción en organizaciones y proveedores de servicios. Trabajar con ellos nos ha enseñado algo sencillo:

> El consejo de administración, la oficina de seguridad, el equipo de operaciones y los desarrolladores necesitan **los mismos datos**, pero no la misma pantalla.

Por eso resysto se organiza ahora en **cuatro aplicaciones**: CyberBoard, CyberGov, CyberOps y CyberDev. No son cuatro productos distintos. Comparten un mismo conjunto de datos:

- un activo registrado en CyberGov es el mismo activo al que apunta una vulnerabilidad en CyberOps;
- un incidente gestionado en CyberOps es el mismo que el consejo ve en CyberBoard;
- nadie copia información de una herramienta a otra.

## CyberBoard: lo que el consejo necesita saber

NIS 2 hace responsables de la ciberseguridad a los órganos de dirección, que deben supervisarla sin convertirse en especialistas. [CyberBoard](/es/features/cyberboard/) les ofrece:

- un **panel** con la postura, las brechas abiertas, el avance de la remediación y los incidentes, en un lenguaje claro;
- los **incidentes en curso**, con una actualización redactada para ellos por el equipo que gestiona cada uno;
- un **informe periódico en PDF** listo para llevar a una reunión del consejo;
- la **formación del consejo**, realizada y registrada en el mismo lugar en el que siguen los resultados.

![Los incidentes en curso tal como CyberBoard los muestra al consejo](/images/features/screens/en/board-incidents/incidents.webp)
*Los incidentes en curso en CyberBoard, leídos del mismo registro con el que trabaja el equipo de seguridad.*

## CyberGov: un gobierno basado en evidencias

[CyberGov](/es/features/cybergov/) es la evolución del anterior espacio de trabajo vCISO. Contiene los registros de activos, identidades y documentos, y mide su postura de ciberseguridad frente a los marcos que le son aplicables.

La evaluación puede cumplimentarse **con ayuda de la IA**. El sistema lee sus políticas y procedimientos y propone una respuesta para cada requisito, citando el documento y la página en los que se ha basado. El revisor comprueba la fuente antes de aceptarla.

![Un requisito de una evaluación de postura, con su nivel de madurez y las evidencias que lo respaldan](/images/features/screens/en/vciso-posture/requirement-panel.webp)
*Una evaluación de postura requisito por requisito: cada respuesta muestra su nivel de madurez y de dónde procede.*

De la evaluación surgen las **brechas** y una **hoja de ruta de remediación**. A su alrededor se sitúan las demás disciplinas de gobierno:

- la gestión de riesgos, incluido el análisis de impacto en el negocio;
- la continuidad de negocio y el aseguramiento;
- el riesgo de terceros;
- la privacidad.

## CyberOps: las operaciones de seguridad del día a día

[CyberOps](/es/features/cyberops/) reúne vulnerabilidades, avisos de seguridad, líneas base de configuración, comprobaciones de postura y flujos de red. El equipo de operaciones trabaja con datos actualizados en lugar de exportaciones periódicas.

La **gestión de incidentes** también está ahora aquí, e integra lo que antes era una aplicación independiente. Cuando se produce un incidente, CyberOps guía al equipo a través de la prueba de significatividad de NIS 2 y de las notificaciones debidas a las autoridades, con toda la cronología en un único registro.

![La prueba de significatividad de NIS 2 sobre un incidente, con su decisión motivada](/images/features/screens/en/inc-tracker/significance-decision.webp)
*La prueba de significatividad de NIS 2 llega precumplimentada, con una decisión motivada y los plazos que de ella se derivan.*

## CyberDev: la seguridad en el código que entrega

[CyberDev](/es/features/cyberdev/) extiende resysto al software que desarrolla una organización. Esta aplicación:

- se conecta a sus repositorios de código y mantiene la **SBOM** de cada uno;
- reúne los hallazgos en el código de sus herramientas de análisis en **una única cola** para su triaje;
- comprueba las **políticas de seguridad** que sigue el desarrollo y computa cada veredicto como evidencia de cumplimiento.

Para cualquier empresa que desarrolle software, es aquí donde el desarrollo seguro se vuelve visible para el gobierno.


![La cola de hallazgos en el código de CyberDev, reunidos desde varios escáneres](/images/features/screens/en/dev-findings/findings.webp)
*Una única cola para los hallazgos de todos los escáneres, con gravedad, repositorio y fecha límite.*

## Una única plataforma por debajo

Las cuatro aplicaciones se apoyan en los mismos [servicios de la plataforma](/es/features/platform-services/).

**Datos reales en lugar de cuestionarios.** 34 conectores leen las herramientas que usted ya utiliza, desde las plataformas de identidad y cloud hasta la protección de endpoints y el alojamiento de código. Cuando un sistema no es accesible desde la nube, un colector on-premise se ejecuta dentro de su red y envía solo los resultados.

![El catálogo de conectores, agrupados por tipo](/images/features/screens/en/pl-connectors/available-connectors.webp)
*El catálogo de conectores: cada conexión pertenece a una organización y lee su fuente hasta el final.*

**La IA propone, una persona decide.** La IA funciona con modelos abiertos en nuestros propios servidores en Italia. Propone respuestas, resúmenes y clasificaciones, citando siempre sus fuentes, y una persona las revisa. Sus documentos no se envían a proveedores de IA de terceros.

**Abierta a sus agentes de IA.** Mediante tokens de API y el Model Context Protocol (MCP), agentes como Claude, Codex o Cursor pueden trabajar en resysto con los mismos permisos que la cuenta que emitió el token. Los administradores pueden revocar un token en cualquier momento.

**Normativa de toda Europa.** Se incluyen más de 80 bibliotecas normativas: NIS 2 tal como la han transpuesto los Estados miembros, ISO 27001, 22301 y 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, el RGPD, el AI Act, el Cyber Resilience Act y el Data Act. Están asociadas a un conjunto común de requisitos y controles, de modo que una evidencia recogida una vez cuenta para todos los marcos que la exigen.

**Pensada para proveedores de servicios.** Un hub multi-tenant permite a los MSSP y a las consultoras gestionar un tenant para cada cliente, compartiendo plantillas de documentos, bibliotecas y escalas de evaluación.

**Cuatro idiomas.** Inglés, italiano, español y francés, para la interfaz, el manual y el contenido de las bibliotecas.

## Lo que viene después

Tres áreas encabezan nuestra hoja de ruta:

1. **Cyber Resilience Act.** Los fabricantes de productos con elementos digitales tendrán que gestionar las vulnerabilidades y documentar la seguridad a lo largo de todo el ciclo de vida del producto. CyberDev es la base sobre la que estamos construyendo ese soporte.
2. **Un panel del agente de IA** dentro del producto, para que las personas puedan delegar en un asistente trabajos de varios pasos y seguir lo que hace.
3. **Inicio de sesión único (SSO) empresarial**, para que las organizaciones gestionen el acceso a resysto a través de su propio proveedor de identidad.

## Véalo en su propia organización

La forma más rápida de entender resysto es verlo funcionar con datos parecidos a los suyos. [Solicite una demo](/es/access/) con nuestro equipo, o pida una prueba y evalúe la plataforma en su propia organización.
