import en from './en';

// Spanish. Translated: the layout and the homepage. Every other section is the English one until
// it is translated here; the links point to the English pages that exist.
export default {
  ...en,
  skip: 'Ir al contenido',
  meta: {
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
    home: { href: '/es/', label: 'Inicio de resysto' },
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
          { name: 'CIS Controls', desc: 'Dieciocho controles en tres grupos de implementación', href: '/frameworks/cis-controls/' },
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
    legal: '© 2026 Agorà Security S.r.l. · IVA IT04450760246',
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
} satisfies typeof en;
