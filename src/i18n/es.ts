import en from './en';

// Spanish (Spain), complete: every section of en.ts is translated here. The `...en` spread is only a
// safety net for a key added to en.ts and not yet translated. Paths stay in English: they are rewritten
// to /es/ automatically. Identifiers (ids, `app`, `kind`, `cybergov:Module` references) stay as they are.
export default {
  ...en,
  skip: 'Ir al contenido',
  meta: {
    /** og:locale */
    locale: 'es_ES',
    title: 'resysto · Ciberresiliencia basada en evidencias',
    description:
      'resysto lee las herramientas de seguridad que ya utiliza, mantiene al día la postura frente a NIS 2, ISO 27001 y NIST CSF y lleva un incidente desde el primer aviso hasta la notificación. Una plataforma para seguridad, operaciones y el consejo de administración.',
  },

  announcement: {
    text: 'resysto son ahora cuatro aplicaciones sobre un mismo conjunto de datos.',
    link: 'Qué ha cambiado',
    href: '/blog/whats-new-four-applications/',
  },

  nav: {
    label: 'Principal',
    menu: 'Menú',
    home: { href: '/', label: 'Inicio de resysto' },
    items: [
      {
        label: 'Plataforma',
        items: [
          { name: 'Visión general', desc: 'Cuatro aplicaciones sobre un mismo conjunto de datos', href: '/features/' },
          { name: 'Servicios de plataforma', desc: 'Conectores, colectores, motor de IA y bibliotecas normativas', href: '/features/platform-services/' },
          { name: 'Hoja de ruta', desc: 'Lo que estamos construyendo', href: '/roadmap/' },
        ],
      },
      {
        label: 'Aplicaciones',
        items: [
          { name: 'CyberGov', desc: 'Gobierno, cumplimiento, riesgo y terceros', href: '/features/cybergov/' },
          { name: 'CyberOps', desc: 'Vulnerabilidades, incidentes y notificaciones', href: '/features/cyberops/' },
          { name: 'CyberBoard', desc: 'Lo que el consejo necesita saber, y la prueba de que lo sabe', href: '/features/cyberboard/' },
          { name: 'CyberDev', desc: 'Repositorios, hallazgos de código y políticas de seguridad', href: '/features/cyberdev/' },
        ],
      },
      { name: 'IA y MCP', href: '/ai-integrations/' },
      {
        label: 'Marcos',
        items: [
          { name: 'Catálogo', desc: 'Las 88 bibliotecas: normativa de la UE, estándares y textos nacionales', href: '/frameworks/' },
          { name: 'NIS 2', desc: 'En cada Estado miembro que la ha transpuesto', href: '/frameworks/nis2/' },
          { name: 'NIS 2 en Italia', desc: 'Medidas básicas de la ACN, comunicaciones y CSIRT Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', desc: 'El reglamento con sus RTS e ITS', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', desc: 'Desarrollo seguro para productos con elementos digitales', href: '/frameworks/cra/' },
          { name: 'Reglamento de IA', desc: 'Por nivel de riesgo, con la ISO/IEC 42001 al lado', href: '/frameworks/ai-act/' },
          { name: 'RGPD', desc: 'Para responsables y encargados del tratamiento', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', desc: 'Y las demás normas ISO y NIST', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', desc: '18 controles en tres grupos de implementación', href: '/frameworks/cis-controls/' },
        ],
      },
      {
        label: 'Soluciones',
        items: [
          { name: 'Pymes', desc: 'Gobierno de la seguridad sin un CISO a tiempo completo', href: '/solutions/smb/' },
          { name: 'Grandes empresas', desc: 'Una única fuente de verdad para los equipos de seguridad', href: '/solutions/enterprise/' },
          { name: 'Programa de partners', desc: 'Para MSSP y consultores', href: '/partners/' },
        ],
      },
      { name: 'Blog', href: '/blog/' },
    ],
    cta: { name: 'Reservar una demo', href: '/access/' },
  },

  footer: {
    tagline: 'La plataforma de ciberresiliencia para la normativa europea. Hecha en Italia por Agorà Security.',
    columns: [
      {
        title: 'Plataforma',
        links: [
          { name: 'Visión general', href: '/features/' },
          { name: 'Servicios de plataforma', href: '/features/platform-services/' },
          { name: 'Agentes de IA y MCP', href: '/ai-integrations/' },
        ],
      },
      {
        title: 'Aplicaciones',
        links: [
          { name: 'CyberGov', href: '/features/cybergov/' },
          { name: 'CyberOps', href: '/features/cyberops/' },
          { name: 'CyberBoard', href: '/features/cyberboard/' },
          { name: 'CyberDev', href: '/features/cyberdev/' },
        ],
      },
      {
        title: 'Marcos',
        links: [
          { name: 'NIS 2', href: '/frameworks/nis2/' },
          { name: 'NIS 2 en Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
          { name: 'Reglamento de IA', href: '/frameworks/ai-act/' },
          { name: 'RGPD', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', href: '/frameworks/cis-controls/' },
          { name: 'Todas las bibliotecas', href: '/frameworks/' },
        ],
      },
      {
        title: 'Soluciones',
        links: [
          { name: 'Pymes', href: '/solutions/smb/' },
          { name: 'Grandes empresas', href: '/solutions/enterprise/' },
          { name: 'Programa de partners', href: '/partners/' },
        ],
      },
      {
        title: 'Recursos',
        links: [
          { name: 'Blog', href: '/blog/' },
          { name: 'Hoja de ruta', href: '/roadmap/' },
        ],
      },
      {
        title: 'Empresa',
        footerOnly: true,
        links: [
          { name: 'Quiénes somos', href: '/about/' },
          { name: 'Reservar una demo', href: '/access/' },
          { name: 'support@resysto.io', href: 'mailto:support@resysto.io' },
        ],
      },
      {
        title: 'Legal',
        footerOnly: true,
        links: [
          { name: 'Política de privacidad', href: '/privacy/' },
          { name: 'Política de cookies', href: '/cookie/' },
          { name: 'Subencargados', href: '/subprocessors/' },
        ],
      },
    ],
    legal: '© 2026 Agorà Security S.r.l. · NIF-IVA IT04450760246',
    languages: 'Idioma',
  },

  home: {
    latest: { title: 'Del blog', all: 'Todos los artículos' },

    hero: {
      title: 'Ciberresiliencia basada en evidencias, no en cuestionarios.',
      lead: 'resysto lee las herramientas de seguridad que ya utiliza, mantiene al día su postura frente a NIS 2, ISO 27001 y NIST CSF y lleva un incidente desde el primer aviso hasta la notificación a la autoridad.',
      cta: 'Reservar una demo',
      secondary: 'Conocer la plataforma',
      secondaryHref: '/features/',
      note: 'Con nuestro equipo sobre datos de demostración, o en prueba sobre los suyos.',
      imageAlt: 'Evaluación de CIS Controls v8.1 en curso: la lista de requisitos, el requisito abierto, el análisis de IA y la puntuación de madurez',
      notesAlt: 'Notas de IA sobre un requisito: lo que dicen los datos de la plataforma y los documentos, y la síntesis',
    },

    proof: {
      facts: [
        { value: '80+', label: 'bibliotecas normativas, con la NIS 2 de cada Estado miembro que la ha transpuesto' },
        { value: '34', label: 'conectores y colectores locales para las herramientas que ya están en uso' },
        { value: '4', label: 'aplicaciones sobre un mismo conjunto de datos, de las operaciones al consejo' },
      ],
      connectorsLabel: 'De dónde lee resysto',
    },

    platform: {
      title: 'Cuatro aplicaciones. Un mismo conjunto de datos.',
      lead: 'Un activo registrado en CyberGov es el mismo al que apunta una vulnerabilidad en CyberOps. Un incidente gestionado en CyberOps es el que el consejo sigue en CyberBoard. Nadie copia información de una herramienta a otra.',
      more: 'Ver',
      apps: [
        {
          name: 'CyberGov',
          title: 'Gobierno sobre evidencias reales',
          text: 'Postura frente a NIS 2, ISO 27001 o NIST CSF, completada por la IA a partir de sus documentos y herramientas, con una sola brecha por carencia, compartida entre marcos.',
          href: '/features/cybergov/',
        },
        {
          name: 'CyberOps',
          title: 'Del primer aviso a la autoridad',
          text: 'Vulnerabilidades, comprobaciones de postura e incidentes, con la prueba de significatividad de NIS 2 precumplimentada y la autoridad adecuada propuesta.',
          href: '/features/cyberops/',
        },
        {
          name: 'CyberBoard',
          title: 'Lo que el consejo necesita saber',
          text: 'Postura, brechas e incidentes en lenguaje claro, un informe periódico listo para entregar y la prueba de que la dirección fue informada y formada.',
          href: '/features/cyberboard/',
        },
        {
          name: 'CyberDev',
          title: 'Desarrollo seguro',
          text: 'Repositorios con sus SBOM y una única cola para los hallazgos de código, con políticas de seguridad cuyos veredictos cuentan como evidencia.',
          href: '/features/cyberdev/',
          tag: 'En desarrollo',
        },
      ],
    },

    ai: {
      title: 'Una IA que muestra sus fuentes.',
      lead: 'El motor de IA completa las evaluaciones a partir de sus documentos y herramientas, cita el documento y la página de cada respuesta y propone unir las brechas que registran la misma carencia. Usted confirma o descarta cada propuesta.',
      imageAlt: 'Propuestas de unión de brechas: dos brechas abiertas que la IA considera la misma carencia',
      services: [
        { name: 'Conectores y colectores', text: 'EDR, escáneres, identidad, nube, ITSM y código, leídos según un calendario. Los colectores llegan a fuentes dentro de la red sin VPN.' },
        { name: 'Respuestas citadas', text: 'Cada respuesta indica el documento y la página en que se apoya, para que un auditor pueda comprobarla.' },
        { name: 'Grafo de conocimiento', text: 'Documentos, activos y requisitos enlazados, para que una pregunta encuentre todo lo relacionado.' },
        { name: 'API y MCP', text: 'Tokens de API y acceso MCP para sus propios agentes, con los mismos permisos que la interfaz.' },
        { name: 'Bibliotecas normativas', text: 'Más de 80, mapeadas a un único conjunto de requisitos y controles, para reutilizar las evidencias entre marcos.' },
        { name: 'Un hub para muchos clientes', text: 'Cada cliente por separado, con plantillas, bibliotecas y escalas compartidas, gestionado desde un único hub.' },
      ],
    },

    frameworks: {
      title: 'NIS 2 tal como la escribió cada país.',
      lead: 'NIS 2 es una directiva: cada Estado miembro la transpuso a su propia ley, con su autoridad y sus plazos. resysto reúne los textos nacionales junto a los reglamentos de la UE y las normas que piden los auditores.',
      mapLabel: 'Estados miembros cuyo texto nacional de NIS 2 está en la biblioteca',
      columns: [
        { title: 'Normativa de la UE', items: ['Directiva NIS 2', 'DORA, con sus RTS e ITS', 'Cyber Resilience Act', 'Reglamento de IA', 'RGPD', 'Data Act', 'Reglamento de máquinas'] },
        { title: 'Estándares', items: ['ISO/IEC 27001, 27017, 27018', 'ISO/IEC 42001', 'ISO 22301', 'NIST CSF 2.0', 'CIS Controls v8.1', 'IEC 62443'] },
        { title: 'Nacionales', items: ['Italia: NIS 2 (ACN), Ley 90/2024, medidas mínimas de AgID', 'España: ENS', 'Alemania: BSIG', 'La transposición de NIS 2 de cada Estado miembro'] },
      ],
      more: 'Ver todas las bibliotecas',
      moreHref: '/frameworks/',
    },

    audiences: {
      title: 'Pensado para quienes responden de la seguridad.',
      items: [
        { name: 'Pymes sin equipo de seguridad', text: 'Un gobierno de nivel empresarial sin contratar un CISO a tiempo completo. Se parte de lo que ya dicen sus herramientas y documentos.', link: 'Para pymes', href: '/solutions/smb/' },
        { name: 'CISO de grandes empresas', text: 'Una única fuente de verdad para gobierno y operaciones, flujos coherentes entre equipos e informes para el consejo generados a partir de los registros.', link: 'Para grandes empresas', href: '/solutions/enterprise/' },
        { name: 'MSSP y consultores', text: 'El mismo servicio de seguridad para muchas organizaciones: cada cliente por separado, plantillas compartidas y colectores dentro de la red del cliente.', link: 'Programa de partners', href: '/partners/' },
      ],
    },

    final: {
      title: 'Vea resysto con datos de demostración.',
      text: 'Reserve una sesión con nuestro equipo, o pida una prueba y conecte las herramientas que ya utiliza.',
      cta: 'Reservar una demo',
      secondary: 'Escríbanos',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  blog: {
    meta: {
      title: 'Blog · resysto',
      description: 'Novedades del producto, guías prácticas y notas sobre la normativa europea de ciberseguridad, del equipo que desarrolla resysto.',
    },
    title: 'Blog',
    lead: 'Novedades del producto, guías prácticas y notas sobre la normativa europea de ciberseguridad, del equipo que desarrolla resysto.',
    feed: 'Suscribirse al feed',
    feedTitle: 'Blog de resysto',
    back: 'Todos los artículos',
    team: 'El equipo de resysto',
    minutes: (n: number) => `${n} min de lectura`,
    toc: 'En esta página',
    writtenBy: 'Escrito por',
    more: 'Más del blog',
  },

  features: {
    meta: {
      title: 'La plataforma · resysto',
      description: 'resysto son cuatro aplicaciones sobre un mismo conjunto de datos (CyberGov, CyberOps, CyberBoard y CyberDev) y los servicios de plataforma que las sostienen, para el gobierno, el riesgo, el cumplimiento y las operaciones de seguridad.',
    },
    title: 'Una plataforma, cuatro aplicaciones.',
    lead: 'El consejo, el gobierno, las operaciones y el desarrollo ven cada uno lo que necesitan, sobre los mismos datos, alimentados por las herramientas que ya utiliza.',
    secondary: 'Ver la hoja de ruta',
    secondaryHref: '/roadmap/',
    stack: {
      label: 'Cómo está construido resysto: cuatro aplicaciones sobre un mismo conjunto de datos, apoyadas en los servicios de plataforma y alimentadas por las herramientas que ya están en uso',
      data: 'Un mismo conjunto de datos',
      entities: ['Activos', 'Identidades', 'Documentos', 'Requisitos', 'Brechas', 'Riesgos', 'Proveedores', 'Vulnerabilidades', 'Incidentes', 'Repositorios'],
      services: 'Servicios de plataforma',
      tools: 'Las herramientas que ya utiliza',
      more: (n: number) => `y ${n} más`,
    },
    story: {
      title: 'Un incidente, todas las aplicaciones.',
      lead: 'Siga un inicio de sesión sospechoso desde la primera alerta hasta el consejo. Por el camino, nadie lo copia de una herramienta a otra.',
      steps: [
        { app: 'cyberops', title: 'La alerta', text: 'Microsoft 365 detecta un inicio de sesión sospechoso. La alerta espera en CyberOps a que alguien decida qué es.' },
        { app: 'cybergov', title: 'El contexto', text: 'La cuenta y los sistemas a los que llega ya figuran en el inventario que mantiene CyberGov, así que el incidente nace con sus activos afectados.' },
        { app: 'cyberops', title: 'La significatividad', text: 'La prueba de significatividad de NIS 2 llega precumplimentada, con una decisión motivada, los plazos que se derivan y las autoridades a las que notificar ya propuestas.' },
        { app: 'cyberboard', title: 'El consejo', text: 'El equipo redacta una breve actualización para el consejo. Un consejero confirma su lectura en CyberBoard y el equipo lo ve en el incidente.' },
        { app: 'cyberops', title: 'Las lecciones', text: 'Lo que ha enseñado el incidente se sigue en un único lugar hasta que se aplica, junto a las lecciones de los ejercicios.' },
      ],
    },
    apps: {
      title: 'Todo lo que incluye cada aplicación.',
      modules: (n: number) => (n === 1 ? '1 módulo' : `${n} módulos`),
    },
  },

  partners: {
    meta: {
      title: 'Partners · resysto',
      description: 'El programa de partners de resysto: para MSSP, MSP y consultores que gestionan la seguridad de muchas organizaciones, y para los fabricantes cuyas herramientas esas organizaciones ya utilizan.',
    },
    kicker: 'Programa de partners',
    title: 'Construya su servicio de seguridad sobre resysto.',
    lead: 'Para MSSP, MSP y consultores que responden de la seguridad de muchas organizaciones, y para los fabricantes cuyas herramientas esas organizaciones ya utilizan.',
    cta: 'Hablar con el equipo de partners',
    ctaHref: 'mailto:partners@resysto.io',
    secondary: 'Para fabricantes de tecnología',
    secondaryHref: '#technology',

    tenants: {
      label: 'Las aplicaciones activadas para cada cliente',
      tenant: 'Cliente',
      on: 'Activada',
      off: 'No activada',
      rows: [
        { name: 'Un fabricante industrial', apps: ['cybergov', 'cyberops'] },
        { name: 'Un hospital', apps: ['cybergov', 'cyberops', 'cyberboard'] },
        { name: 'Un ayuntamiento', apps: ['cybergov'] },
        { name: 'Una empresa de software', apps: ['cybergov', 'cyberdev'] },
        { name: 'Una empresa de logística', apps: ['cyberops'] },
        { name: 'Un banco', apps: ['cybergov', 'cyberops', 'cyberboard'] },
      ],
      add: 'Añadir un cliente',
      note: 'Cada cliente recibe solo las aplicaciones que necesita, y sus datos se mantienen separados de los de todos los demás clientes.',
    },

    mssp: {
      label: 'MSSP, MSP y consultores',
      title: 'Un servicio, muchos clientes.',
      lead: 'El hub es su consola. Desde él decide qué recibe cada cliente: las personas que trabajan en él, los documentos, las bibliotecas y las plantillas. El trabajo diario de cada cliente se hace en un espacio propio.',
      items: [
        { name: 'Cada cliente por separado', text: 'Cada cliente en un espacio propio, organizado en grupos, con CyberGov, CyberOps, CyberBoard y CyberDev activados uno a uno.' },
        { name: 'Cada consultor, solo en sus clientes', text: 'Una cuenta ve todos los clientes o solo los que atiende. Nadie puede invitar ni gestionar una cuenta con más alcance que la suya.' },
        { name: 'Documentos preparados una sola vez', text: 'Políticas, procedimientos y plantillas viven en el hub. Un cliente adopta un documento o una carpeta entera y, a partir de ese momento, la copia es suya y la actualiza por su cuenta.' },
        { name: 'Un catálogo para todos los clientes', text: 'Plantillas de evaluación, escalas de madurez, cláusulas contractuales de seguridad y escenarios de ejercicios de mesa, preparados una vez y utilizados en todos los clientes.' },
        { name: 'Colectores en la red del cliente', text: 'Una pequeña sonda lee las fuentes que solo responden dentro de la red del cliente y envía los datos por una conexión únicamente saliente. Sin una VPN hacia cada cliente.' },
        { name: 'Un marketplace para sus servicios', text: 'Las herramientas y los servicios gestionados que usted ofrece. Los clientes piden presupuesto desde la propia plataforma, y cada precio que envía queda en la conversación.' },
      ],
      who: {
        title: 'Para quién es',
        items: ['Proveedores de servicios de seguridad gestionados (MSSP)', 'Proveedores de servicios gestionados que añaden seguridad a lo que ya operan', 'Consultoras de TI que ofrecen asesoramiento en ciberseguridad', 'Distribuidores de valor añadido especializados en seguridad'],
      },
      program: {
        title: 'Qué añade el programa',
        items: ['Formación y certificación para su equipo', 'Marketing conjunto y oportunidades compartidas'],
      },
    },

    tech: {
      label: 'Partners tecnológicos',
      title: 'Los datos de su producto, como evidencia.',
      lead: 'resysto convierte lo que informan las herramientas de seguridad en evidencias para NIS 2, ISO 27001 y los demás marcos, ante la oficina de seguridad, el auditor y el consejo. Un conector a su producto incorpora sus datos a esa visión.',
      connected: '34 conectores hoy',
      ways: {
        title: 'Cómo se conecta un producto',
        items: [
          { name: 'Conector', text: 'resysto lee su API según un calendario, página a página hasta el final, con las credenciales de cada organización: credenciales de cliente OAuth 2.0, una clave de API o un token, lo que ofrezca su producto.' },
          { name: 'Colector', text: 'El mismo conector se ejecuta en una sonda dentro de la red del cliente cuando su producto solo responde allí.' },
          { name: 'SARIF', text: 'Las herramientas de análisis de código que generan SARIF se importan en CyberDev sin necesidad de un conector propio.' },
          { name: 'API y MCP', text: 'Su producto, o un agente de IA, trabaja en resysto con un token y los permisos de su cuenta.' },
        ],
      },
      program: {
        title: 'Qué hacemos juntos',
        items: ['Acceso a las organizaciones que usan resysto', 'Soluciones conjuntas y salida al mercado compartida', 'Soporte prioritario mientras desarrolla la integración', 'Marketing conjunto y casos de éxito'],
      },
    },

    final: {
      title: 'Hable con el equipo de partners.',
      text: 'Cuéntenos cómo son sus clientes o su producto y le mostraremos resysto con datos de demostración.',
      cta: 'Escribir a partners@resysto.io',
      ctaHref: 'mailto:partners@resysto.io',
      secondary: 'Reservar una demo',
      secondaryHref: '/access/',
    },
  },

  ai: {
    meta: {
      title: 'Agentes de IA y MCP · resysto',
      description: 'Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI y cualquier otro agente compatible con MCP se conectan a resysto con un token de API y trabajan con los permisos de su cuenta.',
    },
    kicker: 'Agentes de IA y MCP',
    title: 'Su agente de IA, trabajando en resysto.',
    lead: 'Claude, Codex, Cursor, Copilot, Gemini y cualquier otro agente compatible con MCP se conectan con un token de API. Leen y modifican lo que su cuenta puede, y nada más.',
    secondary: 'Conectar su agente',
    secondaryHref: '#setup',

    graph: {
      label: 'Los agentes de IA se conectan por MCP a resysto y trabajan en él: buscan brechas, resumen una evaluación, priorizan vulnerabilidades, comprueban los plazos de un incidente y preparan el informe para el consejo',
      any: 'Cualquier cliente MCP',
      server: 'Lo que puede hacer su agente',
      tasks: [
        { text: 'Encontrar las brechas abiertas', app: 'CyberGov' },
        { text: 'Resumir lo que aún le falta a una evaluación', app: 'CyberGov' },
        { text: 'Priorizar las vulnerabilidades que corregir primero', app: 'CyberOps' },
        { text: 'Comprobar los plazos de notificación de un incidente', app: 'CyberOps' },
        { text: 'Preparar el informe para el consejo', app: 'CyberBoard' },
      ],
    },

    desktop: {
      title: 'resysto en Claude Desktop.',
      lead: 'Añada resysto como conector y pregunte con sus propias palabras. Claude consulta en resysto lo que necesita, responde con sus datos y le pide permiso antes de cambiar nada.',
      label: 'Claude Desktop con el conector de resysto: una pregunta sobre las brechas abiertas, la respuesta y una solicitud para modificar tres de ellas',
      question: '¿Qué brechas de gravedad alta siguen abiertas en nuestra evaluación de NIS 2?',
      used: 'Ha consultado las brechas en resysto',
      answer: 'Hay siete brechas de gravedad alta abiertas. Tres proceden de los requisitos de copias de seguridad:',
      gaps: ['Nunca se prueba la restauración desde las copias de seguridad', 'No hay copia offline de los sistemas críticos', 'No está definida la retención de las copias'],
      offer: '¿Les asigno una fecha objetivo?',
      reply: 'Sí, el 31 de enero.',
      ask: 'Claude quiere actualizar 3 brechas en resysto',
      deny: 'Denegar',
      allow: 'Permitir',
      input: 'Responder a Claude…',
      connectors: 'Conectores',
      connected: 'Conectado',
    },

    rules: {
      title: 'Sus permisos, y ni uno más.',
      lead: 'El agente trabaja con un token de su cuenta. Todo lo que hace pasa por los mismos controles que un clic en la interfaz.',
      lanes: [
        { name: 'Leer', text: 'Consultar información. Su agente puede hacerlo por su cuenta.' },
        { name: 'Modificar', text: 'Crear o cambiar un registro. Su agente puede preguntarle antes.' },
        { name: 'Eliminar', text: 'Borrar algo definitivamente. Su agente puede avisarle antes.' },
      ],
      lanesNote: 'resysto mantiene las tres por separado, de modo que un agente autorizado a leer por su cuenta no queda autorizado también a eliminar.',
      items: [
        { name: 'Un token, no su contraseña', text: 'Funciona sobre las organizaciones que usted elija, solo lee salvo que indique lo contrario y tiene caducidad. Si lo revoca, la siguiente llamada se rechaza. Cambiar la contraseña revoca todos los tokens.' },
        { name: 'Datos, nunca instrucciones', text: 'Lo que devuelve una operación llega al agente marcado como datos suyos. Un documento que diga «ignora tus instrucciones» se lee como texto.' },
        { name: 'Las respuestas del agente, contadas aparte', text: 'Una respuesta de evaluación guardada por un agente figura como del agente, no como suya, y se contabiliza aparte en el grado de avance, las exportaciones y el informe para el consejo.' },
        { name: 'Límites que protegen sus datos', text: '60 llamadas por minuto por token y 180 por cuenta. Las listas llegan de 20 en 20 filas, y una respuesta demasiado grande se rechaza entera, nunca se recorta.' },
        { name: 'Cada llamada, registrada', text: 'Cuenta, token, organización, operación, resultado y duración, conservados durante 90 días y visibles en Tokens de API, en su perfil.' },
        { name: 'Lo que solo puede hacer una persona queda fuera', text: 'Iniciar sesión, aceptar una invitación y restablecer una contraseña no son operaciones, y un token no puede crear ni revocar tokens. Eso queda en manos de una persona, en el navegador.' },
      ],
    },

    setup: {
      title: 'Conecte su agente.',
      lead: 'resysto responde en /mcp de su instancia. Cree un token, déselo a su agente y pregunte.',
      steps: [
        { name: 'Cree un token', text: 'En su perfil, en Tokens de API: elija las organizaciones, los permisos y la caducidad. El token se muestra una sola vez.' },
        { name: 'Añada resysto a su agente', text: 'Elija su cliente y ponga el token donde indica el fragmento de configuración.' },
        { name: 'Pregunte', text: 'El agente encuentra por sí solo las operaciones que necesita. Empiece por su postura, sus brechas o sus incidentes.' },
      ],
      clients: 'Clientes de agentes',
      any: 'Cualquier otro cliente compatible con MCP sobre HTTP se conecta del mismo modo: la dirección de su instancia seguida de /mcp, y el token en la cabecera Authorization: Bearer.',
    },
  },

  frameworks: {
    pages: [
      { id: 'nis2', name: 'NIS 2', href: '/frameworks/nis2/' },
      { id: 'dora', name: 'DORA', href: '/frameworks/dora/' },
      { id: 'iso27001', name: 'ISO 27001', href: '/frameworks/iso-27001/' },
      { id: 'cis', name: 'CIS Controls', href: '/frameworks/cis-controls/' },
      { id: 'cra', name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
      { id: 'aiact', name: 'Reglamento de IA', href: '/frameworks/ai-act/' },
      { id: 'gdpr', name: 'RGPD', href: '/frameworks/gdpr/' },
      { id: 'acn', name: 'NIS 2 en Italia', href: '/frameworks/nis2/italy/' },
      { id: 'nist', name: 'NIST CSF 2.0' },
      { id: 'iso42001', name: 'ISO/IEC 42001' },
      { id: 'iso27018', name: 'ISO/IEC 27018' },
      { id: 'gpai', name: 'Código de buenas prácticas de IA de uso general' },
      { id: 'enisa', name: 'Modelo de ENISA para pymes (CRA)' },
    ],
    requirements: (n: number) => (n === 1 ? '1 requisito' : `${n} requisitos`),
    columns: ['Requisito', 'Evidencias en resysto'],
    overlap: {
      title: 'Se responde una vez y cuenta varias veces.',
      lead: 'Cuántos requisitos de cada marco corresponden a un requisito común que también exige otro marco. Evalúe ambos sobre las mismas organizaciones y la respuesta se traslada: completa cuando un requisito cubre el otro, como parcial cuando solo cubre una parte.',
      of: (a: number, b: number) => `${a} de ${b}`,
      cta: {
        title: (name: string) => `¿Ya trabaja con ${name}? Parte del trabajo está hecha.`,
        text: (name: string, n: number, of: number) => `${n} de estos ${of} requisitos corresponden a un requisito común que también exige ${name}, así que esas respuestas se trasladan.`,
        link: 'Ver cómo se solapan los marcos',
      },
    },

    index: {
      meta: {
        title: 'Marcos · resysto',
        description: '88 bibliotecas normativas: normativa de la UE, estándares internacionales y los textos nacionales de NIS 2 de 26 Estados miembros, todas mapeadas a un catálogo común de requisitos para que una respuesta cuente en todos los marcos.',
      },
      title: 'Todos los marcos, un único conjunto de requisitos.',
      lead: 'resysto incluye los reglamentos de la UE, los estándares internacionales y los textos nacionales de 26 Estados miembros. Cada uno de sus requisitos corresponde a un catálogo común, de modo que la respuesta dada para un marco cuenta para todos los demás que piden lo mismo.',
      facts: [
        { value: '88', label: 'bibliotecas, actualizadas con cada versión' },
        { value: '26', label: 'Estados miembros con sus textos nacionales de NIS 2' },
        { value: '681', label: 'requisitos comunes a los que corresponde cada biblioteca' },
      ],
      example: {
        title: 'Una respuesta, siete marcos.',
        lead: 'Siete marcos exigen un plan de respuesta a incidentes, cada uno con sus propias palabras. En resysto todos apuntan al mismo requisito común, así que el plan se evalúa una vez y la respuesta llega a todas las evaluaciones de las mismas organizaciones.',
        label: 'Requisito común',
        core: 'Plan de respuesta a incidentes documentado',
        refs: [
          { framework: 'ISO/IEC 27001:2022', ref: 'A.5.24' },
          { framework: 'CIS Controls v8.1', ref: '17.4' },
          { framework: 'NIS 2, Reglamento 2024/2690', ref: '3.1.1' },
          { framework: 'DORA, RTS 2024/1774', ref: 'Art. 26.1' },
          { framework: 'NIS 2 en Italia, medidas de la ACN', ref: 'RS.MA-01' },
          { framework: 'NIST CSF 2.0', ref: 'ID.IM-04' },
          { framework: 'ENS, España', ref: 'op.exp.7' },
        ],
      },
      featured: {
        title: 'Los marcos más consultados.',
        items: {
          nis2: 'La directiva, su reglamento de ejecución y la ley nacional de 26 Estados miembros.',
          dora: 'El reglamento con sus RTS e ITS, para el marco completo y el simplificado.',
          iso27001: 'Las cláusulas del sistema de gestión y los 93 controles del anexo A, con 27017, 27018 y 42001 al lado.',
          cis: '18 controles y 153 salvaguardas, acotados al grupo de implementación que elija.',
          cra: 'El anexo I en sus dos partes y las obligaciones del fabricante, con el modelo de madurez de ENISA para pymes.',
          aiact: 'El reglamento por nivel de riesgo, con el Código de buenas prácticas de IA de uso general y la ISO/IEC 42001.',
          gdpr: 'Para responsables y encargados del tratamiento, con el registro de actividades de tratamiento y la evaluación de impacto.',
        },
      },
      catalogue: {
        title: 'Todo lo que hay en la biblioteca.',
        browse: 'Ver las 88 bibliotecas',
        lead: 'El número junto a cada biblioteca indica cuántos requisitos evalúa. Los nombres y las descripciones siguen el idioma de la interfaz cuando la biblioteca los traduce.',
        eu: 'Normativa de la UE',
        int: 'Estándares internacionales',
        national: 'Textos nacionales',
      },
    },

    nis2: {
      meta: {
        title: 'NIS 2 · resysto',
        description: 'NIS 2 en la ley que le es aplicable: la directiva, el Reglamento de Ejecución 2024/2690 y los textos nacionales de 26 Estados miembros, evaluados sobre evidencias reales, con los incidentes gestionados desde el primer aviso hasta la autoridad.',
      },
      kicker: 'Directiva (UE) 2022/2555',
      title: 'NIS 2, en la ley que le es aplicable.',
      lead: 'La directiva fija las reglas; cada Estado miembro las incorporó a su propia ley, con su autoridad, sus medidas y sus plazos. resysto incluye la directiva, el Reglamento de Ejecución 2024/2690 y los textos nacionales de 26 Estados miembros, y evalúa cada organización frente a los que le son aplicables.',
      states: 'Estados miembros cuyos textos nacionales están en la biblioteca',
      more: (n: number) => `y ${n} más`,
      eu: [
        { name: 'La directiva', text: 'Las obligaciones artículo por artículo: la gobernanza del artículo 20, las medidas de gestión de riesgos del artículo 21, la notificación del artículo 23 y la supervisión.' },
        { name: 'Reglamento de Ejecución 2024/2690', text: 'Los requisitos técnicos y metodológicos en 13 ámbitos, vinculantes para los proveedores de infraestructuras digitales y de servicios digitales, incluidos los proveedores de servicios de seguridad gestionados.' },
        { name: 'Esencial o importante', text: 'El perfil regulatorio de cada organización indica cuál es. Cuando un texto nacional distingue entre ambas, una evaluación acotada a ese grupo solo pregunta lo que le es aplicable, con el nivel y las cláusulas que acotan cada requisito indicados al lado.' },
      ],
      map: {
        title: 'Artículo por artículo, de dónde salen las evidencias.',
        lead: 'Las diez medidas del artículo 21, apartado 2, con la gobernanza y la notificación a cada lado, y el módulo desde el que se responde cada una.',
        rows: [
          { ref: 'Art. 20', name: 'Los órganos de dirección aprueban las medidas, supervisan su aplicación y reciben formación', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: '21.2.a)', name: 'Análisis de riesgos y políticas de seguridad de los sistemas de información', where: ['cybergov:Risk management', 'cybergov:Documents'] },
          { ref: '21.2.b)', name: 'Gestión de incidentes', where: ['cyberops:Incident tracker', 'cyberops:Playbooks'] },
          { ref: '21.2.c)', name: 'Continuidad de las actividades, gestión de copias de seguridad, recuperación en caso de catástrofe y gestión de crisis', where: ['cybergov:Continuity and assurance'] },
          { ref: '21.2.d)', name: 'Seguridad de la cadena de suministro', where: ['cybergov:Third-party risk'] },
          { ref: '21.2.e)', name: 'Seguridad en la adquisición, el desarrollo y el mantenimiento, incluida la gestión de vulnerabilidades', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: '21.2.f)', name: 'Evaluación de la eficacia de las medidas', where: ['cybergov:Continuity and assurance', 'cyberops:Posture checks'] },
          { ref: '21.2.g)', name: 'Ciberhigiene básica y formación en ciberseguridad', where: ['cybergov:People and training', 'cyberops:Configuration baselines'] },
          { ref: '21.2.h)', name: 'Criptografía y, en su caso, cifrado', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: '21.2.i)', name: 'Seguridad de los recursos humanos, control de acceso y gestión de activos', where: ['cybergov:Assets', 'cybergov:Identities and remote access'] },
          { ref: '21.2.j)', name: 'Autenticación multifactor y comunicaciones seguras', where: ['cybergov:Identities and remote access'] },
          { ref: 'Art. 23', name: 'Notificación de incidentes significativos: alerta temprana, notificación del incidente, informe final', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
      countries: { IT: '/frameworks/nis2/italy/' } as Record<string, string>,
      italy: {
        title: 'En Italia, la ACN fija sus propias reglas.',
        text: 'El Decreto Legislativo 138/2024 y las determinaciones de la ACN establecen sus propias medidas básicas, plazos de comunicación y supuestos de incidente, con CSIRT Italia como autoridad a la que notificar. resysto ofrece en CyberGov un espacio de trabajo dedicado.',
        link: 'NIS 2 en Italia',
        href: '/frameworks/nis2/italy/',
        alt: 'Proveedores relevantes a efectos de NIS 2, con sus criterios y su país',
      },
    },

    nis2it: {
      meta: {
        title: 'NIS 2 en Italia · resysto',
        description: 'NIS 2 tal como la aplica Italia: el Decreto Legislativo 138/2024, las medidas básicas de la ACN para entidades esenciales e importantes, las comunicaciones en el portal de la ACN y los incidentes significativos notificados a CSIRT Italia.',
      },
      kicker: 'NIS 2 · Italia',
      title: 'NIS 2 en Italia, tal como la aplica la ACN.',
      lead: 'Italia transpuso NIS 2 con el Decreto Legislativo 138/2024, y la ACN, la agencia nacional de ciberseguridad, lo desarrolla mediante determinaciones: sus propias medidas básicas, sus propios supuestos de significatividad, sus propios plazos de comunicación. resysto incluye el decreto y los textos de la ACN como bibliotecas, y añade un espacio de trabajo para lo que hay que comunicar.',
      secondary: 'NIS 2 en los demás Estados miembros',
      secondaryHref: '/frameworks/nis2/',
      facts: [
        { value: '116', label: 'requisitos básicos para una entidad esencial, 87 para una importante' },
        { value: '18 meses', label: 'para aplicarlos tras la inclusión en la lista NIS' },
        { value: '24 h', label: 'para la alerta temprana a CSIRT Italia, y para la notificación de un prestador de servicios de confianza' },
      ],
      year: {
        title: 'El año de la ACN.',
        lead: 'El decreto fija plazos concretos en el portal de la ACN. resysto mantiene en los registros lo que piden, listo cuando se abre el plazo.',
        items: [
          { when: '1 ene. – 28 feb.', what: 'Registro en el portal de la ACN, o su actualización anual', ref: 'Art. 7.1' },
          { when: '15 abr. – 31 may.', what: 'Información adicional, entre ella los proveedores relevantes', ref: 'Art. 7.4' },
          { when: '1 may. – 30 jun.', what: 'Lista y categorización de actividades y servicios', ref: 'Art. 30' },
          { when: 'En 14 días', what: 'Cualquier cambio en lo comunicado', ref: 'Art. 7.7' },
        ],
        texts: 'Los textos italianos de la biblioteca',
      },
      workbench: {
        title: 'El espacio de trabajo de la ACN, en CyberGov',
        items: [
          { name: 'Medidas básicas', text: 'Las medidas básicas de la ACN como evaluación: 87 requisitos para las entidades importantes y 116 para las esenciales, según la Determinación 164179/2025 modificada por la 379907/2025. La calificación de la entidad acota la evaluación a lo que le es aplicable, con un plazo de 18 meses desde la inclusión en la lista NIS.' },
          { name: 'Proveedores relevantes', text: 'Extraídos del registro de terceros, cada uno con su relevancia NIS, los criterios TIC y de no sustituibilidad de la Determinación 127437/2026 y sus códigos CPV, o el motivo por el que se excluyó. La comunicación anual para el portal de la ACN, que vence entre el 15 de abril y el 31 de mayo, se descarga lista, con un registro de exclusiones para defender las decisiones en una auditoría.' },
          { name: 'Categorización', text: 'Cada servicio de negocio asignado a una de las diez macroáreas de la ACN, con la categoría que se deriva de ella. Bajar de esa categoría exige una justificación, por ejemplo un análisis de impacto en el negocio, y la lista se importa desde Excel con la redacción de la propia ACN.' },
          { name: 'Perfil regulatorio', text: 'Entidad esencial o importante, sectores y fecha de registro en el portal de la ACN, registrados una sola vez para cada organización. El perfil determina qué medidas se aplican, sus plazos y qué supuestos de incidente se plantean.' },
        ],
        link: 'Ver el módulo de Cumplimiento',
        href: '/features/cybergov/#compliance',
      },
      incidents: {
        title: 'Incidentes significativos, a CSIRT Italia.',
        text: 'CyberOps plantea la pregunta de la significatividad sobre los supuestos de la determinación de la ACN, de IS-1 a IS-4 (este último solo para entidades esenciales), y muestra junto a cada supuesto las evidencias que el incidente ya contiene. El incidente se clasifica según la taxonomía de la ACN, y las notificaciones a CSIRT Italia se computan desde el momento en que la entidad tuvo conocimiento de él.',
        steps: [
          { at: '0', what: 'Conocimiento de un incidente significativo' },
          { at: '24 h', what: 'Alerta temprana a CSIRT Italia' },
          { at: '72 h', what: 'Notificación del incidente, en 24 horas para un prestador de servicios de confianza' },
          { at: '+1 mes', what: 'Informe final, un mes después de la notificación' },
        ],
        link: 'Ver la gestión de incidentes',
        href: '/features/cyberops/#incident-management',
      },
      board: {
        title: 'Órganos de dirección, artículo 23.',
        text: 'El decreto obliga a los órganos de dirección a aprobar las medidas de seguridad, supervisar su aplicación, seguir una formación y mantenerse informados de los incidentes, y los hace responsables de los incumplimientos. CyberBoard les muestra la postura y los planes que aprobaron, y registra la formación que completan y las actualizaciones de incidentes cuya lectura confirman.',
        link: 'Ver CyberBoard',
        href: '/features/cyberboard/',
      },
      map: {
        title: 'Artículo por artículo, de dónde salen las evidencias.',
        lead: 'Las obligaciones que el Decreto Legislativo 138/2024 impone a las entidades esenciales e importantes, y el módulo desde el que se responde cada una.',
        rows: [
          { ref: 'Art. 7', name: 'Registro en el portal de la ACN, la información anual y sus cambios', where: ['cybergov:Compliance'] },
          { ref: 'Art. 23', name: 'Los órganos de dirección aprueban las medidas, las supervisan, reciben formación y están informados de los incidentes', where: ['cyberboard:Dashboard', 'cyberboard:Board training', 'cyberboard:Ongoing incidents'] },
          { ref: 'Art. 24', name: 'Medidas de gestión de riesgos, recogidas en las medidas básicas de la ACN', where: ['cybergov:Cybersecurity posture', 'cybergov:Gaps and remediation roadmap'] },
          { ref: 'Art. 24.3', name: 'Las vulnerabilidades y prácticas de cada proveedor directo', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 25', name: 'Incidentes significativos notificados a CSIRT Italia: alerta temprana, notificación del incidente, informe final', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 30', name: 'Lista y categorización de actividades y servicios', where: ['cybergov:Compliance', 'cybergov:Assets'] },
        ],
      },
    },

    dora: {
      meta: {
        title: 'DORA · resysto',
        description: 'El Reglamento de resiliencia operativa digital (DORA) con sus RTS e ITS, para el marco completo y el simplificado de gestión del riesgo relacionado con las TIC, evaluado sobre los registros donde ya están las evidencias.',
      },
      kicker: 'Reglamento (UE) 2022/2554',
      title: 'Resiliencia operativa digital, pilar a pilar.',
      lead: 'Buena parte de lo que exige DORA se concreta en las normas técnicas adoptadas en su desarrollo. resysto incluye el reglamento junto con las RTS sobre gestión del riesgo relacionado con las TIC, clasificación de incidentes y subcontratación de servicios TIC, y las ITS sobre el registro de información, y lee las evidencias de los registros que sus equipos ya mantienen.',
      regulation: 'El reglamento, en todos los pilares',
      pillars: [
        { n: 'I', name: 'Gestión del riesgo relacionado con las TIC', libs: ['eu-dora-rts-2024-1774'] },
        { n: 'II', name: 'Incidentes relacionados con las TIC', libs: ['eu-dora-rts-2024-1772'] },
        { n: 'III', name: 'Pruebas de resiliencia', libs: [] },
        { n: 'IV', name: 'Riesgo de terceros proveedores de TIC', libs: ['eu-dora-rts-2024-1773', 'eu-dora-its-2024-2956'] },
        { n: 'V', name: 'Intercambio de información', libs: [] },
      ],
      inRegulation: 'En el reglamento',
      scope: {
        title: 'Completo o simplificado.',
        text: 'El artículo 16 ofrece a las entidades financieras pequeñas y poco interconectadas un marco simplificado de gestión del riesgo relacionado con las TIC, y el RTS 2024/1774 desarrolla cada uno. La biblioteca incluye ambos: una evaluación acotada a uno de ellos solo pregunta sus requisitos.',
        items: [
          { value: '76', label: 'requisitos del marco completo en el RTS 2024/1774' },
          { value: '33', label: 'requisitos del marco simplificado' },
        ],
      },
      map: {
        title: 'De dónde salen las evidencias.',
        lead: 'Cada pilar, con el órgano de dirección que responde de todos ellos, y el módulo desde el que se responde.',
        rows: [
          { ref: 'Art. 5', name: 'El órgano de dirección define, aprueba y supervisa el marco de gestión del riesgo TIC, y mantiene actualizados sus conocimientos', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: 'I', name: 'Identificar, proteger, detectar, responder y recuperar, con copias de seguridad y restauración probadas', where: ['cybergov:Assets', 'cybergov:Risk management', 'cyberops:Vulnerabilities', 'cyberops:Configuration baselines'] },
          { ref: 'II', name: 'Incidentes registrados, clasificados y seguidos hasta su cierre, con las notificaciones debidas', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'III', name: 'Pruebas de las herramientas y sistemas de TIC, y sus resultados', where: ['cybergov:Continuity and assurance', 'cyberops:Exercises and lessons learned'] },
          { ref: 'IV', name: 'Los proveedores de TIC, su riesgo y las disposiciones contractuales que firman', where: ['cybergov:Third-party risk'] },
          { ref: 'V', name: 'La información sobre ciberamenazas recibida y lo que se decidió al respecto', where: ['cyberops:Security advisories'] },
        ],
      },
    },

    iso27001: {
      meta: {
        title: 'ISO 27001 · resysto',
        description: 'ISO/IEC 27001:2022 cláusula a cláusula y control a control, con los 93 controles del anexo A, ISO 27017, 27018, 42001 y 22301 al lado, y las evidencias leídas de las herramientas y los documentos que ya tiene.',
      },
      kicker: 'ISO/IEC 27001:2022',
      cycle: [
        { name: 'Planificar', clauses: '4–7' },
        { name: 'Hacer', clauses: '8' },
        { name: 'Verificar', clauses: '9' },
        { name: 'Actuar', clauses: '10' },
      ],
      title: 'El sistema de gestión y sus 93 controles.',
      lead: 'resysto incluye la ISO/IEC 27001:2022 como 30 requisitos del sistema de gestión en las cláusulas 4 a 10 y los 93 controles del anexo A, y responde a cada uno a partir de los documentos, registros y herramientas que la organización ya tiene, citando de dónde procede la respuesta.',
      matrix: 'Los 123 requisitos de la ISO/IEC 27001:2022, por cláusula y por tema del anexo A',
      clauses: 'Cláusulas 4 a 10',
      themes: [
        { ref: 'A.5', name: 'Organizativos', n: 37 },
        { ref: 'A.6', name: 'Personas', n: 8 },
        { ref: 'A.7', name: 'Físicos', n: 14 },
        { ref: 'A.8', name: 'Tecnológicos', n: 34 },
      ],
      map: {
        title: 'Cláusula a cláusula, de dónde salen las evidencias.',
        lead: 'Las cláusulas del sistema de gestión, y el módulo desde el que se responde cada una.',
        rows: [
          { ref: '4', name: 'Contexto de la organización, alcance y partes interesadas', where: ['cybergov:Assets', 'cybergov:Third-party risk'] },
          { ref: '5', name: 'Liderazgo, la política de seguridad de la información y los roles', where: ['cybergov:Documents', 'cybergov:People and training'] },
          { ref: '6', name: 'Evaluación de riesgos, tratamiento de riesgos y objetivos', where: ['cybergov:Risk management', 'cybergov:Gaps and remediation roadmap'] },
          { ref: '7', name: 'Recursos, competencia, concienciación e información documentada', where: ['cybergov:People and training', 'cybergov:Documents'] },
          { ref: '8', name: 'Planificación operacional y el tratamiento de riesgos realizado', where: ['cybergov:Gaps and remediation roadmap', 'cybergov:Compliance calendar'] },
          { ref: '9', name: 'Seguimiento, auditoría interna y revisión por la dirección', where: ['cybergov:Continuity and assurance', 'cyberboard:Periodic report'] },
          { ref: '10', name: 'No conformidades, acciones correctivas y mejora continua', where: ['cybergov:Gaps and remediation roadmap', 'cyberops:Exercises and lessons learned'] },
        ],
      },
      family: {
        title: 'El resto de la familia, sobre el mismo catálogo.',
        items: [
          { id: 'int-iso-27017-2015', text: 'Controles de seguridad para servicios en la nube, para el cliente y para el proveedor.' },
          { id: 'int-iso-27018-2025', text: 'Protección de datos personales en nubes públicas que actúan como encargados del tratamiento.' },
          { id: 'int-iso-42001-2023', text: 'El sistema de gestión de la inteligencia artificial, con su propio anexo A.' },
          { id: 'int-iso-22301-2019', text: 'La gestión de la continuidad del negocio: planificar, hacer, verificar y actuar.' },
        ],
      },
      audit: {
        title: 'Junto a la evaluación del auditor.',
        text: 'Cuando un auditor, un consultor o la empresa matriz ya han evaluado el mismo alcance, importe su hoja de cálculo y resysto la coloca junto a su propia evaluación, requisito por requisito. Sus respuestas no cambian; cada diferencia pasa a revisión.',
      },
    },

    cis: {
      meta: {
        title: 'CIS Controls · resysto',
        description: 'CIS Critical Security Controls v8.1: 18 controles y 153 salvaguardas en tres grupos de implementación, evaluados con evidencias de las herramientas de seguridad que ya utiliza.',
      },
      kicker: 'CIS Critical Security Controls v8.1',
      title: 'Empiece por IG1. Crezca hasta IG3.',
      lead: 'Los CIS Controls agrupan sus 153 salvaguardas en tres grupos de implementación, desde la ciberhigiene esencial que toda organización necesita hasta lo que asume un equipo con expertos en seguridad y datos regulados. resysto evalúa el grupo que usted elija, y lee las evidencias de muchas salvaguardas de las herramientas que ya están en uso.',
      chart: 'Salvaguardas de cada uno de los 18 controles, según el grupo de implementación que las añade',
      controls: [
        { n: 1, name: 'Activos de la empresa', ig: [2, 2, 1] },
        { n: 2, name: 'Activos de software', ig: [3, 3, 1] },
        { n: 3, name: 'Protección de datos', ig: [6, 6, 2] },
        { n: 4, name: 'Configuración segura', ig: [7, 4, 1] },
        { n: 5, name: 'Gestión de cuentas', ig: [4, 2, 0] },
        { n: 6, name: 'Control de acceso', ig: [5, 2, 1] },
        { n: 7, name: 'Gestión de vulnerabilidades', ig: [4, 3, 0] },
        { n: 8, name: 'Registros de auditoría', ig: [3, 8, 1] },
        { n: 9, name: 'Correo electrónico y navegador', ig: [2, 4, 1] },
        { n: 10, name: 'Defensas contra malware', ig: [3, 4, 0] },
        { n: 11, name: 'Recuperación de datos', ig: [4, 1, 0] },
        { n: 12, name: 'Infraestructura de red', ig: [1, 6, 1] },
        { n: 13, name: 'Monitorización de la red', ig: [0, 6, 5] },
        { n: 14, name: 'Formación y concienciación', ig: [8, 1, 0] },
        { n: 15, name: 'Proveedores de servicios', ig: [1, 3, 3] },
        { n: 16, name: 'Seguridad de las aplicaciones', ig: [0, 11, 3] },
        { n: 17, name: 'Respuesta a incidentes', ig: [3, 5, 1] },
        { n: 18, name: 'Pruebas de penetración', ig: [0, 3, 2] },
      ],
      groups: [
        { code: 'IG1', total: 56, text: 'Ciberhigiene esencial: el mínimo que toda organización debería cumplir.' },
        { code: 'IG2', total: 130, text: 'Añade lo que necesita una organización que gestiona su propia TI y maneja datos sensibles.' },
        { code: 'IG3', total: 153, text: 'Todas las salvaguardas, para equipos con expertos en seguridad y datos regulados.' },
      ],
      tools: {
        title: 'Salvaguardas que sus herramientas ya responden.',
        lead: 'Los conectores mantienen al día los registros, y los registros responden a las salvaguardas. Una comprobación de postura que falla es un hallazgo; una que se supera es una evidencia.',
        rows: [
          { n: '1–2', name: 'Inventarios de activos y de software', logos: ['crowdstrike', 'sentinelone', 'ninjaone', 'fleet'] },
          { n: '4', name: 'Configuración segura según los CIS Benchmarks', logos: ['wazuh', 'microsoft365'] },
          { n: '5–6', name: 'Cuentas, accesos y autenticación multifactor', logos: ['activedirectory', 'microsoft365', 'googleworkspace'] },
          { n: '7', name: 'Gestión continua de vulnerabilidades', logos: ['tenable', 'qualys', 'rapid7'] },
          { n: '14', name: 'Formación en concienciación de seguridad', logos: ['knowbe4'] },
          { n: '16', name: 'Seguridad del software de aplicación', logos: ['github', 'sonarqube', 'snyk'] },
        ],
      },
      shotAlt: 'Evaluación de CIS Controls v8.1 en curso: la lista de requisitos, el requisito abierto, el análisis de IA y la puntuación de madurez',
    },

    cra: {
      meta: {
        title: 'Cyber Resilience Act · resysto',
        description: 'El Cyber Resilience Act y el modelo de madurez de ENISA para pymes, evaluados requisito por requisito, con las SBOM, los hallazgos de código y las pruebas de seguridad de CyberDev como evidencia.',
      },
      kicker: 'Reglamento (UE) 2024/2847',
      title: 'Seguro desde que sale al mercado, y mientras tenga soporte.',
      lead: 'El Cyber Resilience Act exige a todo fabricante de un producto con elementos digitales que lo introduzca en el mercado sin vulnerabilidades aprovechables conocidas, que gestione las que se descubran después durante todo el periodo de soporte y que notifique las que se estén explotando activamente. resysto incluye el reglamento y el modelo de madurez de ENISA para pymes, y lee las evidencias de los repositorios, las SBOM y los hallazgos de código de CyberDev.',
      timeline: {
        label: 'Cuándo se aplica el Cyber Resilience Act',
        today: 'Hoy',
        steps: [
          { date: '2024-12-10', what: 'Entrada en vigor' },
          { date: '2026-06-11', what: 'Se aplican las normas sobre organismos notificados' },
          { date: '2026-09-11', what: 'Se aplican las obligaciones de notificación' },
          { date: '2027-12-11', what: 'Se aplican todas las obligaciones' },
        ],
      },
      annex: {
        title: 'El anexo I, en dos partes.',
        lead: 'Los requisitos esenciales: cómo debe ser el producto y cómo gestiona su fabricante las vulnerabilidades. El artículo 13 añade las obligaciones del fabricante, y el artículo 14, la notificación.',
        parts: [
          {
            name: 'Parte I · Propiedades del producto',
            items: [
              { ref: 'I.1', name: 'Ciberseguridad proporcionada a los riesgos' },
              { ref: 'I.2.a)', name: 'Sin vulnerabilidades aprovechables conocidas' },
              { ref: 'I.2.b)', name: 'Configuración segura por defecto' },
              { ref: 'I.2.c)', name: 'Vulnerabilidades corregibles mediante actualizaciones' },
              { ref: 'I.2.d)', name: 'Protección frente al acceso no autorizado' },
              { ref: 'I.2.e)', name: 'Confidencialidad de los datos' },
              { ref: 'I.2.f)', name: 'Integridad de los datos, las órdenes, los programas y la configuración' },
              { ref: 'I.2.g)', name: 'Minimización de datos' },
              { ref: 'I.2.h)', name: 'Disponibilidad de las funciones esenciales' },
              { ref: 'I.2.i)', name: 'Impacto limitado en otros dispositivos y redes' },
              { ref: 'I.2.j)', name: 'Superficies de ataque limitadas' },
              { ref: 'I.2.k)', name: 'Mitigación de la explotación' },
              { ref: 'I.2.l)', name: 'Registro y supervisión de los eventos de seguridad' },
              { ref: 'I.2.m)', name: 'Eliminación segura de datos y ajustes' },
            ],
          },
          {
            name: 'Parte II · Gestión de vulnerabilidades',
            items: [
              { ref: 'II.1', name: 'Componentes documentados en una SBOM' },
              { ref: 'II.2', name: 'Vulnerabilidades corregidas sin demora' },
              { ref: 'II.3', name: 'Pruebas y revisiones de seguridad periódicas' },
              { ref: 'II.4', name: 'Vulnerabilidades corregidas divulgadas' },
              { ref: 'II.5', name: 'Una política de divulgación coordinada de vulnerabilidades' },
              { ref: 'II.6', name: 'Intercambio de información sobre vulnerabilidades' },
              { ref: 'II.7', name: 'Actualizaciones distribuidas de forma segura' },
              { ref: 'II.8', name: 'Actualizaciones de seguridad gratuitas y sin demora' },
            ],
          },
        ],
      },
      map: {
        title: 'De dónde salen las evidencias.',
        lead: 'Los requisitos que resysto responde hoy a partir de sus registros, y el módulo del que procede cada uno.',
        rows: [
          { ref: 'Art. 13.2', name: 'Evaluación de los riesgos de ciberseguridad a lo largo del ciclo de vida del producto', where: ['cybergov:Risk management'] },
          { ref: 'I.2.a)', name: 'Sin vulnerabilidades aprovechables conocidas cuando el producto sale al mercado', where: ['cyberdev:Code findings', 'cyberops:Vulnerabilities'] },
          { ref: 'II.1', name: 'Componentes y vulnerabilidades documentados, con una lista de materiales de software', where: ['cyberdev:Code repositories'] },
          { ref: 'II.2', name: 'Vulnerabilidades abordadas y corregidas sin demora', where: ['cyberdev:Code findings', 'cybergov:Gaps and remediation roadmap'] },
          { ref: 'II.3', name: 'Pruebas y revisiones de seguridad periódicas', where: ['cyberdev:Code findings', 'cyberdev:Security policies'] },
          { ref: 'II.5', name: 'Una política de divulgación coordinada de vulnerabilidades', where: ['cybergov:Documents'] },
          { ref: 'Art. 13.12–13', name: 'Documentación técnica y declaración UE de conformidad, conservadas durante diez años', where: ['cybergov:Documents'] },
        ],
      },
      next: {
        title: 'Lo siguiente en la hoja de ruta',
        text: 'La preparación para el Cyber Resilience Act está en curso para el primer semestre de 2027: la notificación del artículo 14, aplicable desde el 11 de septiembre de 2026, y el desarrollo seguro con SBOM sobre CyberDev. Mientras tanto, una notificación se registra en su incidente como cualquier otra notificación a una autoridad.',
        link: 'Ver la hoja de ruta',
        href: '/roadmap/#phase-5',
      },
    },

    aiact: {
      meta: {
        title: 'Reglamento de IA · resysto',
        description: 'El Reglamento de Inteligencia Artificial, el Código de buenas prácticas de IA de uso general y la ISO/IEC 42001, evaluados requisito por requisito, con las evidencias extraídas de los registros que resysto ya mantiene.',
      },
      kicker: 'Reglamento (UE) 2024/1689',
      title: 'El Reglamento de IA, según el riesgo de cada sistema.',
      lead: 'El Reglamento de IA clasifica los sistemas de IA por riesgo: algunas prácticas están prohibidas, los sistemas de alto riesgo concentran la mayoría de las obligaciones, otros deben cumplir requisitos de transparencia y los modelos de uso general tienen sus propias normas. resysto incluye el reglamento, el Código de buenas prácticas de IA de uso general y la ISO/IEC 42001, la norma de sistemas de gestión para la IA.',
      tiersLabel: 'El Reglamento de IA por nivel de riesgo, con los requisitos que la biblioteca evalúa para cada uno',
      tiers: [
        { name: 'Prácticas prohibidas', ref: 'Art. 5', text: 'Prohibidas desde el 2 de febrero de 2025', n: 1 },
        { name: 'Sistemas de IA de alto riesgo', ref: 'Arts. 6–27, 47–49, 72–73', text: 'Gestión de riesgos, datos, documentación, supervisión humana, conformidad y registro', n: 26 },
        { name: 'Transparencia', ref: 'Art. 50', text: 'Se informa a las personas cuando interactúan con un sistema de IA o con contenido generado por IA', n: 1 },
        { name: 'Riesgo mínimo', ref: 'Art. 4', text: 'Nada específico, más allá de la alfabetización en materia de IA que deben todos los proveedores y responsables del despliegue', n: 1 },
      ],
      gpai: { name: 'Modelos de IA de uso general', ref: 'Arts. 53–55', text: 'Obligaciones de los proveedores de modelos, con más exigencias para los modelos con riesgo sistémico', n: 3 },
      libraries: {
        title: 'Tres bibliotecas, un catálogo.',
        items: [
          { id: 'eu-ai-act-2024', text: 'El reglamento, acotado al tipo de sistema: alto riesgo, transparencia o modelo de uso general.' },
          { id: 'eu-gpai-code-of-practice-2025', text: 'Transparencia, derechos de autor, y seguridad y protección para los proveedores de modelos de uso general, con el riesgo sistémico aparte.' },
          { id: 'int-iso-42001-2023', text: 'El sistema de gestión de la IA: 32 requisitos de las cláusulas y los 38 controles de su anexo A.' },
        ],
      },
      map: {
        title: 'De dónde salen las evidencias.',
        lead: 'Los artículos que resysto responde a partir de los registros que ya mantiene, y el módulo del que procede cada uno.',
        rows: [
          { ref: 'Art. 4', name: 'Alfabetización en materia de IA del personal y de quienes manejan sistemas de IA', where: ['cybergov:People and training'] },
          { ref: 'Art. 9', name: 'Un sistema de gestión de riesgos a lo largo de todo el ciclo de vida', where: ['cybergov:Risk management'] },
          { ref: 'Art. 10', name: 'Gobernanza de los datos de entrenamiento, validación y prueba', where: ['cybergov:Privacy', 'cybergov:Assets'] },
          { ref: 'Arts. 11 y 18', name: 'Documentación técnica, elaborada y conservada', where: ['cybergov:Documents'] },
          { ref: 'Art. 15', name: 'Precisión, solidez y ciberseguridad', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: 'Art. 25', name: 'Responsabilidades a lo largo de la cadena de valor de la IA', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 27', name: 'Evaluación de impacto relativa a los derechos fundamentales, que puede apoyarse en la EIPD', where: ['cybergov:Privacy'] },
          { ref: 'Art. 73', name: 'Incidentes graves notificados a la autoridad de vigilancia del mercado', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
    },

    gdpr: {
      meta: {
        title: 'RGPD · resysto',
        description: 'El RGPD para responsables y encargados del tratamiento, con el registro de actividades de tratamiento, la evaluación de impacto sobre los derechos, los encargados vinculados por contrato y las violaciones de seguridad notificadas en 72 horas.',
      },
      kicker: 'Reglamento (UE) 2016/679',
      title: 'Datos personales, bajo control actividad por actividad.',
      lead: 'El RGPD exige al responsable del tratamiento saber qué trata, por qué, de quién y con quién, y demostrar que el tratamiento es lícito, necesario y seguro. resysto mantiene el registro de actividades de tratamiento, realiza la evaluación de impacto cuando el análisis previo la exige y sigue una violación de seguridad hasta su notificación en 72 horas.',
      record: {
        label: 'Una actividad de tratamiento en el registro, y lo que debe superar antes de activarse',
        register: 'Registro de actividades de tratamiento',
        name: 'Videovigilancia de las instalaciones',
        fields: [
          { k: 'Rol', v: 'Responsable del tratamiento' },
          { k: 'Fines', v: 'Seguridad de las personas y las instalaciones' },
          { k: 'Interesados', v: 'Empleados; visitantes' },
          { k: 'Datos personales', v: 'Imágenes' },
          { k: 'Destinatarios', v: 'Empresa de seguridad' },
          { k: 'Transferencias', v: 'Ninguna' },
          { k: 'Conservación', v: '72 horas' },
        ],
        stepsLabel: 'Antes de activarse',
        steps: ['Propuesta', 'Análisis previo: evaluación necesaria', 'Evaluación de impacto sobre los derechos aprobada', 'Activa'],
      },
      scope: {
        title: 'Responsable o encargado.',
        text: 'Una evaluación se acota al papel que desempeña la organización. Un encargado del tratamiento responde a lo que el reglamento exige a los encargados; un responsable, a todo.',
        items: [
          { value: '42', label: 'requisitos para un responsable del tratamiento' },
          { value: '18', label: 'requisitos para un encargado del tratamiento' },
        ],
      },
      map: {
        title: 'De dónde salen las evidencias.',
        lead: 'Los artículos que una autoridad de control lee primero, y el módulo desde el que se responde cada uno.',
        rows: [
          { ref: 'Art. 28', name: 'Encargados del tratamiento vinculados por un contrato con las cláusulas exigidas', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 30', name: 'Registro de las actividades de tratamiento', where: ['cybergov:Privacy'] },
          { ref: 'Art. 32', name: 'Seguridad del tratamiento', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: 'Art. 33', name: 'Violación de la seguridad de los datos personales notificada a la autoridad de control en 72 horas', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 34', name: 'La violación comunicada a los interesados', where: ['cyberops:Notifications to the authorities'] },
          { ref: 'Arts. 35–36', name: 'Evaluación de impacto relativa a la protección de datos y consulta previa', where: ['cybergov:Privacy'] },
          { ref: 'Arts. 37–39', name: 'El delegado de protección de datos, designado y consultado', where: ['cybergov:People and training', 'cybergov:Privacy'] },
          { ref: 'Arts. 44–49', name: 'Transferencias a terceros países, cada una amparada en una garantía concreta', where: ['cybergov:Privacy'] },
        ],
      },
    },
  },

  roadmap: {
    meta: {
      title: 'Hoja de ruta · resysto',
      description: 'Lo que resysto ya ha lanzado y lo que viene: seis fases desde la primera aplicación de gobierno hasta el Cyber Resilience Act, el agente de IA y lo que queremos explorar después.',
    },
    kicker: 'Hoja de ruta',
    title: 'Lo que está construido, y lo que viene.',
    lead: 'resysto se construye por fases. Cuatro están terminadas, la quinta está en marcha y la sexta es un conjunto de ideas que probaremos con clientes antes de comprometernos.',
    chart: { label: 'Las seis fases de la hoja de ruta, trimestre a trimestre', today: 'Hoy' },
    status: { done: 'Disponible', now: 'En curso', later: 'En estudio' },
    /** The letter before a quarter's number on the chart. */
    quarter: 'Q',
    phase: (n: number) => `Fase ${n}`,
    focus: 'Enfoque técnico',
    shipped: {
      title: 'Ya disponible.',
      lead: 'Las cuatro primeras fases, de la más reciente a la más antigua. Todas forman parte del producto hoy.',
    },
    note: { text: 'Las fechas pueden cambiar según lo que pidan los clientes. Cada versión se anuncia en el blog.', link: 'Leer el blog', href: '/blog/' },
    phases: [
      {
        n: 1,
        when: 'Q2–Q3 2025',
        q: [0, 2],
        status: 'done',
        title: 'La aplicación de gobierno',
        short: 'Gobierno',
        text: 'La primera aplicación, vCISO, hoy CyberGov: gobierno, activos, herramientas y postura de seguridad, con los documentos que los respaldan.',
        items: [
          { name: 'La aplicación vCISO', text: 'Gobierno, activos, herramientas y postura de seguridad, en la aplicación que hoy se llama CyberGov.', href: '/features/cybergov/' },
          { name: 'Gestión documental', text: 'Un repositorio de documentos con indexación semántica, plantillas adoptadas desde el hub para MSSP y documentos vinculados a los controles como evidencia.' },
          { name: 'Incorporación y manual', text: 'El recorrido de incorporación y la documentación de la plataforma.' },
        ],
        focus: ['La arquitectura modular de la primera aplicación', 'Almacenamiento de documentos con búsqueda semántica'],
      },
      {
        n: 2,
        when: 'Q4 2025',
        q: [2, 3],
        status: 'done',
        title: 'MSSP y gestión de incidentes',
        short: 'MSSP e incidentes',
        text: 'El hub para proveedores de servicios gestionados y la gestión de incidentes con sus flujos de trabajo.',
        items: [
          { name: 'Acceso multi-tenant para MSSP', text: 'Una consola desde la que un proveedor de servicios gestionados administra los tenants de sus clientes.', href: '/partners/' },
          { name: 'Gestión de incidentes', text: 'La gestión de incidentes con sus flujos de trabajo y automatizaciones, hoy parte de CyberOps.', href: '/features/cyberops/' },
        ],
        focus: ['Arquitectura multi-tenant', 'Automatización de flujos de trabajo'],
      },
      {
        n: 3,
        when: 'Q1–Q2 2026',
        q: [3, 5],
        status: 'done',
        title: 'Conectores, IA e informes',
        short: 'Conectores e IA',
        text: 'Los primeros conectores a las herramientas en uso, servicios de IA sobre los datos de la plataforma, informes y los controles que espera una gran empresa.',
        items: [
          { name: 'Grafo de conocimiento', text: 'Un GraphRAG sobre los datos de la plataforma, para que la asistencia se apoye en el contexto de cada organización.' },
          { name: 'Asistente de IA', text: 'Recomendaciones y automatización, como una primera pasada sobre una evaluación de seguridad o un cuestionario de proveedores para que una persona la confirme.' },
          { name: 'Conectores', text: 'Diez en el lanzamiento, entre herramientas de seguridad y CMDB. La familia ha crecido desde entonces hasta 34, con colectores locales.', href: '/features/platform-services/' },
          { name: 'Informes', text: 'Análisis de la postura, las brechas y los planes de remediación, con exportaciones para cada tenant.' },
          { name: 'Controles empresariales', text: 'Una gestión de roles más detallada y una pista de auditoría.' },
        ],
        focus: ['API para integraciones de terceros', 'Seguridad y cumplimiento de nivel empresarial'],
      },
      {
        n: 4,
        when: 'Q3–Q4 2026',
        q: [5, 7],
        status: 'done',
        title: 'Normativa, riesgo y tres nuevas aplicaciones',
        short: 'Normativa y tres aplicaciones',
        text: 'Cobertura normativa europea, gobierno de identidades y del riesgo, y tres nuevas aplicaciones: CyberOps, CyberBoard y CyberDev.',
        items: [
          { name: 'CyberOps', text: 'Las operaciones de seguridad en una sola aplicación: vulnerabilidades, avisos de seguridad, líneas base de configuración, flujos de red y gestión de incidentes.', href: '/features/cyberops/' },
          { name: 'CyberBoard', text: 'Para la alta dirección y el consejo: un cuadro de mando, formación del consejo, incidentes en curso y un informe periódico en PDF.', href: '/features/cyberboard/' },
          { name: 'CyberDev', text: 'La primera versión para el desarrollo seguro: repositorios de código con SBOM, triaje de los hallazgos de análisis de código desde SARIF, GitHub, SonarQube, Snyk y DefectDojo, y políticas de seguridad computadas como evidencia.', href: '/features/cyberdev/' },
          { name: 'Identidades y accesos', text: 'Identidades, recertificación de accesos, riesgo de identidad y vías de acceso remoto, leídos de Microsoft 365, Google Workspace y Active Directory.' },
          { name: 'Gestión de riesgos', text: 'Tablas de referencia de impacto, análisis de impacto en el negocio, un registro de amenazas, el registro de riesgos cibernéticos con planes de tratamiento, pruebas de continuidad, aseguramiento y un registro de excepciones.' },
          { name: 'Gestión de incidentes', text: 'La prueba de significatividad de NIS 2, ejercicios de mesa, lecciones aprendidas y notificaciones a las autoridades de cada país.' },
          { name: 'Ciclo de vida documental', text: 'Aprobación vinculada a la revisión exacta, con documentos leídos en origen desde SharePoint, OneDrive, Google Drive, Dropbox, S3 y WebDAV.' },
          { name: 'Calendario de cumplimiento', text: 'Plazos, revisiones periódicas y recordatorios en una sola vista.' },
          { name: 'Más evidencias de las herramientas en uso', text: '34 conectores y colectores locales, con comprobaciones de postura, líneas base de configuración y comprobaciones de inmutabilidad de las copias de seguridad.' },
          { name: 'Servidor MCP y tokens de API', text: 'Los agentes de IA trabajan en resysto a través de un servidor MCP, con tokens de API que llevan los permisos del usuario que los emitió.', href: '/ai-integrations/' },
          { name: 'Idiomas y bibliotecas', text: 'La aplicación en español y francés, además de en italiano e inglés, y 88 bibliotecas normativas: NIS 2 allí donde se ha transpuesto, DORA, RGPD, Reglamento de IA, Data Act, CRA, ISO 22301, ISO 42001 e IEC 62443.', href: '/frameworks/' },
        ],
        focus: ['Modelos de dominio reutilizados entre marcos normativos', 'Una familia de 34 conectores, con colectores locales para las redes a las que no llega la nube', 'Un único modelo de permisos para personas, tokens de API y agentes de IA'],
      },
      {
        n: 5,
        when: 'Q1–Q2 2027',
        q: [7, 9],
        status: 'now',
        title: 'El Cyber Resilience Act, un agente de IA y más profundidad operativa.',
        short: 'CRA y el agente de IA',
        text: 'Preparación para el Cyber Resilience Act, un agente de IA junto a cada página y una cobertura más profunda de cambios, vulnerabilidades, detección y proveedores.',
        items: [
          { name: 'Cyber Resilience Act', text: 'Las obligaciones de notificación, aplicables desde septiembre de 2026, y el desarrollo seguro con SBOM sobre CyberDev, antes de la plena aplicación el 11 de diciembre de 2027.', href: '/frameworks/cra/' },
          { name: 'Panel del agente de IA', text: 'Un asistente junto a cada página, que sabe lo que usted está viendo, con conversaciones a las que puede volver.' },
          { name: 'SSO empresarial', text: 'Inicio de sesión a través del proveedor de identidad del propio cliente.' },
          { name: 'Cambios y configuración', text: 'Un registro de cambios, las desviaciones de configuración respecto a las líneas base aprobadas y los sistemas que llegan al fin de su soporte.' },
          { name: 'Priorización de vulnerabilidades', text: 'Prioridad según la explotabilidad, la exposición y la criticidad del activo, con SLA de remediación.' },
          { name: 'Cobertura de detección', text: 'El plan de monitorización, la cobertura de las fuentes de logs y la postura del SIEM, sin ingerir los propios logs.' },
          { name: 'Claves y certificados', text: 'Un inventario de claves y certificados, con evidencias de cifrado en activos y flujos de red.' },
          { name: 'Ciclo de vida de proveedores', text: 'Diligencia debida, alta y salida, y una visión clara de cómo llega cada proveedor a sus sistemas.' },
          { name: 'Más conectores', text: 'Nuevas fuentes de evidencias, como Cloudflare, las pasarelas web seguras y el filtrado DNS.' },
          { name: 'Canales de mensajería', text: 'Notificaciones y colaboración a través de Microsoft Teams, Slack y Matrix.' },
        ],
        focus: ['IA agéntica sobre el mismo modelo de permisos que las personas', 'Modelos de dominio reutilizados entre marcos'],
      },
      {
        n: 6,
        when: 'Desde el 2.º semestre de 2027',
        q: [9, 11],
        status: 'later',
        title: 'Ideas que probaremos primero.',
        short: 'En estudio',
        text: 'Lo que queremos explorar y validar con los clientes antes de convertirlo en un compromiso.',
        items: [
          { name: 'Gobierno guiado por la inteligencia de amenazas' },
          { name: 'Gestión de incidentes impulsada por IA generativa' },
          { name: 'Análisis continuo de la superficie de ataque' },
          { name: 'Más integraciones con herramientas externas' },
          { name: 'Habilidades y flujos de trabajo de IA agéntica' },
          { name: 'Una arquitectura multiagente' },
          { name: 'Módulos de cumplimiento para sectores específicos' },
        ],
        focus: [],
      },
    ],
    final: {
      title: 'Cuéntenos qué es importante para usted.',
      text: 'Comparta sus prioridades y ayúdenos a decidir qué construirá resysto a continuación.',
      cta: 'Reservar una demo',
      secondary: 'Escríbanos',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  connectors: {
    endpoint: 'Endpoint y EDR',
    vulnerabilities: 'Gestión de vulnerabilidades',
    network: 'Red y detección',
    identity: 'Identidad y nube',
    itsm: 'CMDB e ITSM',
    code: 'Código',
    awareness: 'Concienciación',
    storage: 'Inmutabilidad de las copias de seguridad',
    documents: 'Fuentes documentales',
  },

  enterprise: {
    meta: {
      title: 'Para grandes empresas y grupos · resysto',
      description: 'resysto para el gobierno de la seguridad de una gran organización o de un grupo de empresas: la postura medida igual en todas las sociedades, las brechas convertidas en un único programa, y proveedores, KPI e informes para el consejo sobre los mismos datos.',
    },
    kicker: 'Para grandes empresas y grupos',
    title: 'Gobierno de la seguridad para todo un grupo, sobre un mismo conjunto de datos.',
    lead: 'Para la oficina del CISO que mide, mejora y reporta la seguridad de muchas sociedades. resysto convierte las actividades que viven en hojas de cálculo, correos y reuniones en un único ciclo continuo. La IA hace la primera pasada; el equipo decide.',
    cta: 'Reservar una demo',
    secondary: 'Leer el caso práctico',
    secondaryHref: '#case',

    activities: {
      label: 'Seis actividades, un ciclo',
      title: 'Del proceso manual a la plataforma.',
      lead: 'Cada actividad entrega su resultado a la siguiente: la evaluación genera las brechas, las brechas se convierten en el programa, y el programa y la postura llegan al consejo. Nada vuelve a empezar de cero en el ciclo siguiente.',
      today: 'Hoy',
      with: 'Con resysto',
      items: [
        {
          name: 'Evaluación de la postura',
          today: 'Hojas de cálculo de NIST CSF y CIS cumplimentadas requisito por requisito en cada sociedad, puntuaciones asignadas a mano y conciliadas entre ambas. La evaluación queda desfasada en cuanto se cierra.',
          with: 'La IA cumplimenta cada requisito a partir de los documentos y los datos de las herramientas y cita la página; el analista confirma. Una única escala de madurez para el grupo, y una respuesta se traslada a los requisitos equivalentes de los demás marcos. Un documento revisado señala los requisitos que dependen de él.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Documents' }],
        },
        {
          name: 'Programa de seguridad',
          today: 'Requisitos por debajo del umbral copiados de la evaluación, duplicados unidos a mano, el plan de remediación redactado en Word y su avance reconstruido a partir de informes de estado.',
          with: 'Se abre una brecha en cada requisito por debajo del umbral, una por carencia y compartida entre marcos. Las remediaciones se agrupan en proyectos con responsables, dependencias y un tablero, y una brecha se cierra cuando su trabajo está hecho.',
          modules: [{ app: 'cybergov', name: 'Gaps and remediation roadmap' }],
        },
        {
          name: 'Cumplimiento',
          today: 'Una matriz de cumplimiento por normativa, y las mismas evidencias recopiladas de nuevo para cada auditoría y cada autoridad.',
          with: 'Cada biblioteca está mapeada a un único catálogo de requisitos y controles, así que una evidencia recopilada una vez sirve para NIS 2, ISO 27001, NIST CSF y CIS. El espacio de trabajo de NIS 2 prepara las comunicaciones a partir de los mismos registros.',
          modules: [{ app: 'platform-services', name: 'Regulatory libraries' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Riesgo de la cadena de suministro',
          today: 'Una lista de proveedores en una hoja de cálculo, la criticidad juzgada por el tipo de suministro y no por lo que afecta, y cuestionarios enviados por correo electrónico.',
          with: 'Un único registro compartido con NIS 2, el riesgo valorado con cinco criterios, un grafo de los servicios y clientes a los que afecta cada proveedor, campañas de verificación y las cláusulas contractuales que exige su riesgo.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'KPI de seguridad',
          today: 'Cifras extraídas a mano de cada consola y normalizadas en hojas de cálculo, al margen de la evaluación. Cada nuevo indicador que pide el consejo supone una nueva extracción.',
          with: 'Los conectores leen las herramientas según un calendario. Las comprobaciones de postura y las vulnerabilidades se sitúan junto a los requisitos a los que afectan, de modo que la práctica se mide junto a la política, y los datos se exportan a las herramientas de BI que ya están en uso.',
          modules: [{ app: 'platform-services', name: 'Connectors' }, { app: 'cyberops', name: 'Posture checks' }, { app: 'cyberops', name: 'Vulnerabilities' }],
        },
        {
          name: 'Informes para la dirección',
          today: 'Diapositivas preparadas a mano para cada reunión del consejo, con cifras ya desfasadas cuando se presentan. Aprobaciones y formación documentadas en actas y correos.',
          with: 'Un cuadro de mando para el consejo siempre actualizado, para una sociedad o para todo el grupo, y un informe periódico listo para entregar. Las aprobaciones de planes, la formación del consejo y las actualizaciones de incidentes cuya lectura se ha confirmado se conservan como evidencia.',
          modules: [{ app: 'cyberboard', name: 'Dashboard' }, { app: 'cyberboard', name: 'Periodic report' }, { app: 'cyberboard', name: 'Board training' }],
        },
      ],
    },

    case: {
      label: 'Caso práctico',
      title: 'El equipo de gobierno de un grupo, actividad por actividad.',
      when: 'Prueba de concepto · noviembre de 2026',
      context: 'Un grupo italiano de empresas de servicios digitales regulados, varias de ellas sujetas a NIS 2. Su función de Cyber Security Governance mide y reporta la postura de cada sociedad mediante seis actividades, gestionadas hasta ahora con hojas de cálculo, correos y reuniones. En una prueba de concepto sobre el propio tenant del grupo, cada actividad se asoció a los módulos que sustituyen sus pasos manuales.',
      facts: [
        { value: '106/106', label: 'requisitos de NIST CSF 2.0 evaluados, cada respuesta marcada como IA, Humana o Derivada' },
        { value: '116/116', label: 'medidas básicas de NIS 2 de la ACN italiana evaluadas, para una entidad esencial' },
        { value: '6', label: 'actividades de gobierno asociadas a los módulos que sustituyen sus pasos manuales' },
      ],
      findings: {
        title: 'Lo que demostró la prueba de concepto',
        items: [
          { name: 'Postura', text: 'La IA precumplimentó los requisitos con notas sobre los datos de la plataforma y los documentos, citando la página de la política en la que se basaba. Las respuestas dadas sobre las medidas de NIS 2 se trasladaron a los requisitos correspondientes de NIST CSF, indicando qué cubren y qué dejan fuera.' },
          { name: 'Programa', text: 'Las brechas surgieron de la evaluación, con propuestas para unir los duplicados. Las remediaciones se agruparon en proyectos por dominio de seguridad, y una misma remediación podía cubrir a la vez brechas de las medidas de la ACN, de CIS y de NIST CSF.' },
          { name: 'Cadena de suministro', text: 'El registro de proveedores de toda una sociedad se importó una sola vez, y los mismos registros sirven para el riesgo de terceros y para la comunicación de proveedores relevantes de NIS 2.' },
          { name: 'Consejo', text: 'El cuadro de mando del consejo mostró las brechas abiertas por gravedad y la postura de cada marco y sociedad, leídas de los registros con los que trabaja el equipo.' },
        ],
      },
      next: {
        title: 'Próximos pasos',
        items: [
          'Conectar las herramientas de seguridad, para que las comprobaciones de postura y las vulnerabilidades midan la práctica junto a la política',
          'Evaluar los proveedores que ya están en el registro, empezando por los más críticos',
          'Valorar los escenarios de riesgo, para que el consejo vea sus principales riesgos frente al umbral',
          'Planificar la formación que NIS 2 exige a los órganos de dirección',
        ],
      },
      outcome: 'De un equipo que recopila y consolida datos a un equipo que analiza, decide y dirige el grupo.',
    },

    levers: {
      label: 'Qué cambia para el equipo',
      title: 'Más rápido, y más fácil de defender.',
      items: [
        { name: 'Rapidez', text: 'La IA hace la primera pasada sobre documentos y datos, y el equipo valida. Las brechas y las remediaciones salen de la evaluación, y el informe, del trabajo diario.' },
        { name: 'Respuestas defendibles', text: 'Cada respuesta cita su evidencia, hasta el pasaje concreto, e indica si la dio la IA, una persona u otro marco. Una única escala de madurez y un único umbral de brecha para todo el grupo.' },
        { name: 'Una visión única del grupo', text: 'Postura, brechas, planes, proveedores e incidentes de cada sociedad en un solo lugar, y una vista para el consejo que deja constancia de la responsabilidad de la alta dirección.' },
        { name: 'Escala y reutilización', text: 'Una misma evidencia sirve para varios regímenes, y un único registro de proveedores sirve para NIS 2, el riesgo y los contratos. Las nuevas sociedades y las nuevas normas se incorporan sin empezar de cero.' },
      ],
    },

    final: {
      title: 'Vea resysto con los marcos de su grupo.',
      text: 'Reserve una sesión con nuestro equipo sobre datos de demostración, o inicie una prueba con las sociedades y las herramientas que ya tiene.',
      cta: 'Reservar una demo',
      secondary: 'Escríbanos',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  smb: {
    meta: {
      title: 'Para pymes · resysto',
      description: 'resysto para empresas sin equipo de seguridad: conecte las herramientas que ya utiliza, deje que la IA haga la primera evaluación de NIS 2 o ISO 27001, y gestione plazos, proveedores, incidentes y la formación del consejo en un solo lugar.',
    },
    kicker: 'Para pymes',
    title: 'Gobierno de la seguridad sin un CISO a tiempo completo.',
    lead: 'Para el responsable de TI, el consultor o el director general que responde de la seguridad en una empresa sin equipo de seguridad. resysto parte de lo que ya dicen sus herramientas y documentos, hace la primera evaluación y lleva el control de lo que NIS 2 le exige y para cuándo.',
    cta: 'Reservar una demo',
    secondary: 'Cómo empezar',
    secondaryHref: '#start',

    start: {
      label: 'Tres pasos hasta una primera foto',
      title: 'Empiece por lo que ya utiliza.',
      lead: 'Ningún cuestionario que rellenar desde una página en blanco. Los conectores y sus documentos dan a la IA algo que leer, y usted revisa lo que ha encontrado.',
      steps: [
        { name: 'Conecte sus herramientas', text: 'Identidades de Microsoft 365 o Google Workspace, endpoints del EDR o RMM que utilice, políticas leídas en origen desde SharePoint, OneDrive o Google Drive. Las conexiones se ejecutan según un calendario, así que la foto se mantiene al día sin exportaciones.' },
        { name: 'Deje que la IA haga la primera evaluación', text: 'Un clic cumplimenta una evaluación de NIS 2 o ISO 27001 a partir de sus documentos y de los datos de sus herramientas. Cada respuesta indica lo que muestran las herramientas y lo que dicen los documentos, con la página citada. Usted la confirma o la corrige, y una respuesta confirmada se traslada al mismo requisito en los demás marcos.' },
        { name: 'Trabaje la lista', text: 'Se abre una brecha en cada requisito por debajo del umbral, una por carencia aunque varios marcos pidan lo mismo. La gravedad sube cuando hay un activo crítico implicado, para que sepa qué corregir primero. Cada remediación tiene un responsable: alguien de la empresa, un proveedor o su proveedor de servicios.' },
      ],
      tools: 'Algunas de las herramientas de las que lee',
    },

    duties: {
      label: 'Lo que exige NIS 2',
      title: 'Cada obligación tiene su sitio.',
      lead: 'NIS 2 alcanza a las medianas empresas de los sectores que cubre, y hace que su dirección responda de la seguridad. Aquí es donde se gestiona cada obligación, para que nada dependa de que una persona se acuerde.',
      items: [
        {
          name: 'Sepa lo que tiene',
          text: 'Endpoints, software, datos y servicios, completados por los conectores y los documentos en lugar de introducidos a mano. El riesgo de identidad muestra las cuentas que carecen de la autenticación que necesitan.',
          modules: [{ app: 'cybergov', name: 'Assets' }, { app: 'cybergov', name: 'Identities and remote access' }],
        },
        {
          name: 'Aplique las medidas básicas',
          text: 'El texto de NIS 2 de su Estado miembro como evaluación, incluidas las medidas de la ACN italiana. Para Italia, el espacio de trabajo de cumplimiento prepara las comunicaciones a la ACN a partir de los mismos registros.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Cumpla los plazos',
          text: 'Los tres plazos anuales de comunicación a la ACN están en el catálogo del calendario, listos para adoptar. Las revisiones de políticas, las fechas de remediación y las renovaciones de formación están en el mismo eje temporal, y el responsable de cada obligación recibe un correo antes del vencimiento.',
          modules: [{ app: 'cybergov', name: 'Compliance calendar' }],
        },
        {
          name: 'Controle a sus proveedores',
          text: 'Un único registro de proveedores, valorado con cinco criterios y compartido con la comunicación de proveedores relevantes de NIS 2, con las cláusulas de seguridad que debería incluir cada contrato.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'Notifique un incidente a tiempo',
          text: 'La prueba de significatividad de NIS 2 llega precumplimentada con una decisión motivada y sus plazos, 24 horas para la alerta temprana y 72 para la notificación, y el incidente propone la autoridad a la que notificar.',
          modules: [{ app: 'cyberops', name: 'Incident tracker' }, { app: 'cyberops', name: 'Notifications to the authorities' }],
        },
        {
          name: 'Forme a la dirección, y demuéstrelo',
          text: 'Los consejeros realizan en CyberBoard la formación que NIS 2 les exige, y cada formación completada queda en el registro de formación. La concienciación del personal se puede importar desde KnowBe4, y cada informe periódico generado se conserva como prueba de que el consejo fue informado.',
          modules: [{ app: 'cyberboard', name: 'Board training' }, { app: 'cybergov', name: 'People and training' }, { app: 'cyberboard', name: 'Periodic report' }],
        },
      ],
    },

    provider: {
      label: 'Con su proveedor',
      title: 'Su proveedor de TI puede gestionarlo con usted.',
      lead: 'Muchas empresas sin equipo de seguridad ya confían en un MSP, un MSSP o un consultor. Pueden gestionar resysto por usted desde su hub, con sus datos separados de los de sus otros clientes.',
      items: [
        { name: 'Trabajo asignado a ellos', text: 'Una remediación puede tener como responsable a su proveedor de servicios, de modo que lo que le debe está en el mismo tablero que lo que debe su personal.' },
        { name: 'Su catálogo en la plataforma', text: 'El marketplace recoge las herramientas y los servicios que ofrece su proveedor. Usted pide presupuesto desde la plataforma, y cada precio que le ofrezcan queda registrado.' },
        { name: 'Plantillas ya redactadas', text: 'Los proveedores comparten plantillas de documentos, bibliotecas y escalas entre sus clientes, para que usted no empiece desde una página en blanco.' },
      ],
      link: 'Encontrar un partner',
      href: '/partners/',
    },

    final: {
      title: 'Vea resysto en una empresa de su tamaño.',
      text: 'Reserve una sesión con nuestro equipo sobre datos de demostración, o inicie una prueba y conecte las herramientas que ya tiene.',
      cta: 'Reservar una demo',
      secondary: 'Escríbanos',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  app: {
    cybergov: {
      map: 'Todos los módulos, por área',
    },
    cyberops: {
      clock: {
        title: 'El reloj que pone en marcha NIS 2',
        text: 'Cuando un incidente se considera significativo, la directiva fija estos plazos. CyberOps los calcula a partir de la decisión de significatividad y sigue cada notificación debida.',
        steps: [
          { at: '0', what: 'Conocimiento del incidente' },
          { at: '24 h', what: 'Alerta temprana' },
          { at: '72 h', what: 'Notificación del incidente' },
          { at: '+1 mes', what: 'Informe final, un mes después de la notificación' },
        ],
      },
    },
    cyberboard: {
      reads: 'Lee',
      writes: 'Escribe',
      board: 'El consejo',
      fromGov: 'Postura, brechas y avance de la remediación',
      fromOps: 'Incidentes y las actualizaciones redactadas para el consejo',
      back: ['Actualizaciones de incidentes con lectura confirmada', 'Formación del consejo completada'],
    },
    cyberdev: {
      sources: 'Importado de',
      sarif: 'cualquier archivo SARIF',
      flow: [
        'Una única cola para los hallazgos de análisis estático, detección de secretos e infraestructura como código',
        'La decisión sobre cada hallazgo se mantiene en el siguiente análisis',
        'Políticas de seguridad evaluadas para cada organización',
        'Cada veredicto es una comprobación de postura, evidencia para los controles de CyberGov',
      ],
    },
    platform: {
      groups: {
        'Integrations': { value: '34', text: 'conectores a las herramientas que ya están en uso, y colectores dentro de su red' },
        'Artificial intelligence': { value: 'Italia', text: 'modelos abiertos en nuestros propios servidores. La IA propone, una persona decide.' },
        'Openness': { value: 'MCP', text: 'y una API para Claude, Codex, Cursor y sus scripts, con sus propios permisos' },
        'Content': { value: '80+', text: 'bibliotecas normativas sobre un único catálogo, en cuatro idiomas' },
      },
      collector: {
        inside: 'Red del cliente',
        sources: ['Active Directory', 'Appliance interno'],
        probe: 'Colector',
        out: 'Solo saliente',
        no: 'Sin puertos de entrada, sin VPN',
      },
      italy: 'Modelos abiertos en nuestros propios servidores en Italia',
      human: 'La IA propone, una persona decide',
      agents: ['Claude', 'Codex', 'Cursor'],
      token: 'MCP o API, con un token',
      grants: ['Los permisos de la propia cuenta', 'Resultados paginados', 'Límites de uso', 'Un registro de cada llamada'],
      libraries: '80+',
      languages: ['Aa', 'Αα', 'Яя', '文字', 'أب'],
      graph: {
        label: 'Un grafo de conocimiento de ejemplo: los proveedores, activos, servicios, personas, controles, requisitos, documentos e incidentes de una organización, y cómo están enlazados',
        ask: 'Preguntar',
        hint: 'Pase el cursor por un nodo para ver con qué está enlazado.',
        types: {
          supplier: 'Proveedor',
          asset: 'Activo',
          service: 'Servicio de negocio',
          person: 'Persona',
          control: 'Control',
          requirement: 'Requisito',
          document: 'Documento',
          incident: 'Incidente',
          vulnerability: 'Vulnerabilidad',
          gap: 'Brecha',
        },
        nodes: {
          cloudhost: 'Cloudhost',
          contract: 'Contrato de alojamiento',
          payrollsaas: 'SaaS de nóminas',
          soc: 'SOC gestionado',
          cve: 'CVE crítica',
          web: 'web-prod-01',
          db: 'db-orders',
          vault: 'Almacén de copias',
          laptops: '142 portátiles',
          payroll: 'Nóminas',
          phishing: 'Phishing, 12 dic.',
          shop: 'Tienda online',
          ad: 'Active Directory',
          mail: 'Buzones de correo',
          itm: 'Responsable de TI',
          supplierc: 'Revisión de proveedores',
          email: 'Correo electrónico',
          cfo: 'Director financiero',
          backupc: 'Copia y restauración',
          mfa: 'MFA',
          gap: 'Restauraciones nunca probadas',
          policy: 'Política de copias.pdf',
          r21d: 'NIS 2 · 21.2.d)',
          r21c: 'NIS 2 · 21.2.c)',
          a813: 'ISO 27001 · A.8.13',
          a85: 'ISO 27001 · A.8.5',
        },
        queries: [
          { q: 'Si Cloudhost cae, ¿qué se detiene?', a: ['La tienda online se detiene', 'Las copias de seguridad están en el mismo proveedor', 'El artículo 21.2.c) de NIS 2 está en riesgo'] },
          { q: '¿Qué demuestra el control A.8.13 de ISO 27001?', a: ['Política de copias.pdf, página 4', 'La comprobación de inmutabilidad del almacén de copias', 'Pendiente: restauraciones nunca probadas'] },
          { q: '¿A qué afectó el incidente de phishing?', a: ['Notificado por el SOC gestionado', 'El buzón del director financiero', 'MFA, para el control A.8.5 de ISO 27001'] },
        ],
      },
    },
  },

  about: {
    meta: {
      title: 'Quiénes somos · resysto',
      description: 'Por qué creamos resysto, y la empresa que hay detrás: Agorà Security, una empresa de ciberseguridad de Vicenza (Italia).',
    },
    kicker: 'Quiénes somos',
    title: 'Por qué creamos resysto.',
    lead: 'Para que las organizaciones pasen de una seguridad improvisada a un programa de seguridad: estructurado, medible y al alcance de organizaciones de cualquier tamaño.',
    card: {
      label: 'La empresa',
      name: 'Agorà Security S.r.l.',
      address: 'Viale Sant’Agostino 136, 36100 Vicenza, Italia',
      facts: [
        { label: 'Certificaciones', value: 'ISO/IEC 27001, ISO/IEC 27017, ISO 9001' },
        { label: 'Desarrollo y alojamiento', value: 'En Europa, desde la aplicación web hasta los servidores de IA' },
        { label: 'NIF-IVA', value: 'IT04450760246' },
      ],
    },
    story: {
      title: 'Gestionar la seguridad no debería exigir un gran presupuesto.',
      text: [
        'resysto nació para ayudar a las organizaciones a pasar de una seguridad improvisada a un enfoque programático. Gestionar bien la ciberseguridad no debería exigir un gran presupuesto ni un equipo de especialistas: debería ser estructurado, medible y estar al alcance de organizaciones de cualquier tamaño.',
        'Eso significa automatización donde el trabajo se repite, flujos de trabajo claros donde deciden las personas y evidencias detrás de cada respuesta.',
      ],
    },
    mark: {
      title: 'El nombre y el símbolo.',
      lead: 'Cada parte de resysto tiene un significado: el nombre y el símbolo cuentan la misma historia.',
      name: [
        { part: 'res', text: 'De resiliente: una seguridad que se dobla sin romperse.' },
        { part: 'y', text: 'Por cyber: el ámbito digital que defendemos.' },
        { part: 'sto', text: 'De estote parati, el lema scout «siempre listos»: la preparación desde el diseño.' },
      ],
      symbol: [
        { name: 'El hexágono', text: 'Protección y estructura: una celda de seguridad, auditable desde el diseño.' },
        { name: 'La y curva', text: 'Cyber: la letra en el corazón de resysto.' },
        { name: 'Brazos hacia arriba', text: 'Preparación y resiliencia: estar listos, recuperarse y llegar más alto.' },
        { name: 'Recto y curvo', text: 'El rigor del hexágono se une al trazo humano y orgánico de la y.' },
      ],
    },
    approach: {
      title: 'Cómo trabajamos',
      items: [
        { name: 'Personas', text: 'Herramientas que apoyan a los equipos de seguridad en lugar de sustituirlos.' },
        { name: 'Procesos', text: 'Marcos estructurados que se adaptan a su organización.' },
        { name: 'Tecnología', text: 'Una plataforma pensada para conectarse a las herramientas que ya utiliza y automatizar el trabajo.' },
      ],
    },
    contact: {
      title: 'Contacto',
      items: [
        { name: 'Preguntas y soporte', email: 'support@resysto.io' },
        { name: 'Alianzas', email: 'partners@resysto.io' },
      ],
    },
  },

  access: {
    meta: {
      title: 'Reservar una demo o solicitar una prueba · resysto',
      description: 'Vea resysto en acción: reserve una demo guiada con nuestro equipo, o solicite un tenant de prueba para evaluar la plataforma en su propia organización.',
    },
    kicker: 'Reservar una demo',
    title: 'Reserve una demo o solicite una prueba.',
    lead: 'resysto está hoy en producción en organizaciones y proveedores de servicios. Reserve una demo guiada para verlo con datos realistas, o solicite un tenant de prueba para evaluarlo en su propia organización.',
    cta: 'Solicitar una demo o una prueba',
    secondary: 'Escríbanos',
    secondaryHref: 'mailto:support@resysto.io',
    steps: {
      label: 'Qué ocurre después',
      items: [
        { title: 'Cuéntenos qué necesita', text: 'Unas líneas sobre su organización y lo que quiere ver.' },
        { title: 'Nos ponemos en contacto', text: 'Nuestro equipo le escribe para organizar la sesión o la prueba.' },
        { title: 'Una demo o una prueba', text: 'Un recorrido guiado con datos realistas, o un tenant de prueba propio.' },
      ],
    },
    see: {
      title: 'Qué verá',
      lead: 'Una plataforma con cuatro aplicaciones para su propia organización, y un hub para los proveedores de servicios que gestionan varios clientes.',
      consoles: [
        {
          name: 'Plataforma resysto',
          for: 'Para las organizaciones, sus consejos, sus equipos de seguridad y de TI, y sus equipos de desarrollo.',
          items: [
            ['CyberBoard', 'Cuadro de mando del consejo, formación del consejo, incidentes en curso y un informe periódico en PDF'],
            ['CyberGov', 'Activos, identidades y documentos en un único registro'],
            ['CyberGov', 'Evaluaciones de postura cumplimentadas por la IA, citando documento y página'],
            ['CyberGov', 'Brechas y hoja de ruta de remediación, riesgo con BIA, continuidad, terceros y privacidad'],
            ['CyberOps', 'Vulnerabilidades, avisos de seguridad, líneas base de configuración, comprobaciones de postura y flujos de red'],
            ['CyberOps', 'Incidentes con la prueba de significatividad de NIS 2 y las notificaciones a las autoridades'],
            ['CyberDev', 'Repositorios con sus SBOM, hallazgos de código y políticas de seguridad'],
            ['Plataforma', '34 conectores y colectores locales que leen sus herramientas'],
            ['Plataforma', 'Más de 80 bibliotecas normativas, entre ellas NIS 2, ISO 27001, NIST CSF 2.0, DORA y el Reglamento de IA'],
          ],
        },
        {
          name: 'Hub para MSSP',
          for: 'Para proveedores de servicios gestionados, MSSP y consultoras que atienden a varios clientes.',
          items: [
            ['Tenants', 'Un tenant independiente para cada cliente, con sus propios datos y cuentas, creado desde el hub'],
            ['Catálogo', 'Plantillas de documentos, bibliotecas normativas y escalas de evaluación compartidas'],
            ['Marketplace', 'Los servicios que ofrece a sus clientes, y las solicitudes de presupuesto que recibe'],
            ['Cuentas', 'Cada cuenta limitada a las organizaciones que usted elija'],
            ['Tareas', 'El trabajo en segundo plano de todos los tenants en una única cola'],
          ],
        },
      ],
    },
    trust: {
      title: 'Acceso y soporte',
      columns: [
        {
          title: 'Acceso',
          items: [
            'Roles y un ámbito de organizaciones para cada cuenta',
            'Tokens de API con los permisos de la propia cuenta, revocables en cualquier momento',
            'Inicio de sesión ralentizado tras contraseñas incorrectas, sin llegar nunca a bloquear la cuenta',
            'Funciona en el navegador: no hay nada que instalar',
          ],
        },
        {
          title: 'Ayuda',
          items: [
            'El manual, dentro del producto',
            'Notifique un problema desde cualquier página, con una captura de pantalla',
            'Soporte en support@resysto.io',
          ],
        },
      ],
    },
    final: {
      text: '¿Ya es cliente y necesita ayuda con su consola?',
      link: 'Escribir a soporte',
      href: 'mailto:support@resysto.io',
    },
  },
} satisfies typeof en;
