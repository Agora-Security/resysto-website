+++
title = "Subencargados del tratamiento"
description = "Lista de subencargados del tratamiento a los que recurre Agorà Security S.r.l. para prestar la plataforma Resysto (el Servicio), conforme al artículo 28 del RGPD."
template = "page.html"
weight = 102
+++

Última actualización: 16 de diciembre de 2026.

Esta página enumera los subencargados del tratamiento a los que recurre **Agorà Security S.r.l.** para prestar la **plataforma Resysto** (el «Servicio»), los tratamientos que realizan sobre los Datos del Cliente, dónde se encuentran dichos datos y las garantías aplicadas. Se cita en las **Condiciones del Servicio** de Resysto y forma parte del Acuerdo de Tratamiento de Datos (DPA) celebrado conforme al artículo 28 del RGPD.

> Esta lista se refiere a la **aplicación o plataforma Resysto**. Los tratamientos realizados a través del **sitio web comercial resysto.ai** (alojamiento estático, CDN, fuentes tipográficas) se describen por separado en la [Política de privacidad](/es/privacy/).

## Datos personales tratados

El Servicio trata datos personales limitados: **nombre, apellidos, dirección de correo electrónico y número de teléfono**. No se tratan categorías especiales de datos personales (artículo 9 del RGPD).

## Subencargados del tratamiento

| Subencargado | Actividad de tratamiento | Ubicación (residencia de los datos) | Garantías |
|---|---|---|---|
| **Contabo GmbH** (Múnich, Alemania) | Computación en la nube y alojamiento de la aplicación (servidores privados virtuales) | Alemania (UE) | Tratamiento dentro de la UE; acuerdo de tratamiento de datos conforme al art. 28 |
| **Wasabi Technologies, Inc.** (EE. UU., con regiones de almacenamiento en la UE) | Almacenamiento de objetos compatible con S3 y copias de seguridad de los Datos del Cliente | Italia (Milán) (UE) | Datos almacenados en regiones de la UE; Cláusulas Contractuales Tipo / evaluación de impacto de la transferencia respecto a la matriz estadounidense; acuerdo de tratamiento de datos conforme al art. 28 |
| **Cloudflare, Inc.** (EE. UU.) | DNS autoritativo, CDN y proxy inverso / seguridad perimetral (WAF, gestión de bots) para los dominios de los tenants de Resysto (`*.resysto.io`) | Red perimetral global (empresa estadounidense) | Condiciones de tratamiento de datos de Cloudflare conformes al RGPD; Marco de Privacidad de Datos UE-EE. UU.; Cláusulas Contractuales Tipo |
| **Proton AG** (Ginebra, Suiza) | Envío de correo electrónico transaccional (invitaciones a cuentas, notificaciones, restablecimiento de contraseñas) mediante SMTP de Proton Mail. Datos personales: nombre y dirección de correo electrónico de los destinatarios | Suiza | Decisión de adecuación de la Comisión Europea para Suiza; acuerdo de tratamiento de datos conforme al art. 28 |

Los Datos del Cliente se **almacenan y se tratan en reposo dentro de la UE/EEE** (Contabo, Alemania; Wasabi, Italia (Milán); IA on-premise, Italia). El correo electrónico transaccional lo envía **Proton AG** desde Suiza, país cubierto por una decisión de adecuación de la Comisión Europea. El tráfico entrante hacia los dominios de los tenants se encamina a través de la **CDN global / proxy inverso de Cloudflare** (Cloudflare, Inc., EE. UU.) conforme a sus condiciones de tratamiento de datos conformes al RGPD, al Marco de Privacidad de Datos UE-EE. UU. y a las Cláusulas Contractuales Tipo.

## Ubicaciones de tratamiento de Agorà Security (no son subencargados)

Los siguientes tratamientos se realizan en la infraestructura propia de Agorà Security y no implican a ningún subencargado externo:

- **Servidor de IA on-premise** (Asistente de IA de Resysto / GraphRAG): Italia (UE). Los modelos de IA son modelos de pesos abiertos que se ejecutan en este servidor; no se envía ningún Dato del Cliente a proveedores de IA de terceros. Pueden tratarse datos personales limitados (nombre, apellidos, correo electrónico, teléfono) para prestar las funcionalidades de IA.
- **Seguimiento de errores de la aplicación** (autoalojado), en el alojamiento propio de Agorà Security. No interviene ningún tercero.
- **Motor de tareas en segundo plano** (autoalojado), en el alojamiento propio de Agorà Security. No interviene ningún tercero.

## Servicios configurados por el cliente

Los conectores y las fuentes documentales que configura un cliente (por ejemplo, su tenant de Microsoft 365 o de Google Workspace, o sus consolas EDR) son servicios propios del cliente, a los que se accede siguiendo sus instrucciones; sus proveedores no son subencargados de Agorà Security. Cuando un administrador activa la consulta opcional de la documentación de Microsoft para el Asistente de IA, las consultas de búsqueda se envían al servicio público de documentación de Microsoft Learn.

## Cambios en esta lista

Agorà Security informará a los clientes de cualquier incorporación o sustitución prevista de un subencargado de conformidad con el **artículo 28, apartado 2, del RGPD**, dándoles la oportunidad de oponerse. Los cambios sustanciales se comunicarán a través de esta página o mediante aviso a los clientes, o por ambas vías.

## Referencias

- [Política de privacidad](/es/privacy/)
- [Política de cookies](/es/cookie/)
