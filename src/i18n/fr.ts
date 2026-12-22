import en from './en';

// French (France). Every section of en.ts is translated here; the spread of the English dictionary
// stays only as a safety net for a key added to en.ts and not yet translated. Paths stay as in
// English (they are rewritten to /fr/ automatically), and so do identifiers and the English module
// names used as lookup keys. French typography: a no-break space (U+00A0) before : ; ? ! and inside
// « », and the typographic apostrophe ’.
export default {
  ...en,
  skip: 'Aller au contenu',
  meta: {
    /** og:locale */
    locale: 'fr_FR',
    title: 'resysto · La cyber-résilience fondée sur les preuves',
    description:
      'resysto lit les outils de sécurité que vous utilisez déjà, maintient à jour votre posture NIS 2, ISO 27001 et NIST CSF et mène un incident du premier signalement à la notification. Une seule plateforme pour la sécurité, les opérations et le conseil d’administration.',
  },

  announcement: {
    text: 'resysto, ce sont désormais quatre applications sur un même socle de données.',
    link: 'Ce qui a changé',
    href: '/blog/whats-new-four-applications/',
  },

  nav: {
    label: 'Principal',
    menu: 'Menu',
    home: { href: '/', label: 'Accueil resysto' },
    items: [
      {
        label: 'Plateforme',
        items: [
          { name: 'Vue d’ensemble', desc: 'Quatre applications sur un même socle de données', href: '/features/' },
          { name: 'Services de la plateforme', desc: 'Connecteurs, collecteurs, moteur d’IA et bibliothèques réglementaires', href: '/features/platform-services/' },
          { name: 'Feuille de route', desc: 'Ce que nous construisons ensuite', href: '/roadmap/' },
        ],
      },
      {
        label: 'Applications',
        items: [
          { name: 'CyberGov', desc: 'Gouvernance, conformité, risques et tiers', href: '/features/cybergov/' },
          { name: 'CyberOps', desc: 'Vulnérabilités, incidents et notifications', href: '/features/cyberops/' },
          { name: 'CyberBoard', desc: 'Ce que le conseil doit savoir, et la preuve qu’il le sait', href: '/features/cyberboard/' },
          { name: 'CyberDev', desc: 'Dépôts, constats sur le code et politiques de sécurité', href: '/features/cyberdev/' },
        ],
      },
      { name: 'IA & MCP', href: '/ai-integrations/' },
      {
        label: 'Référentiels',
        items: [
          { name: 'Catalogue', desc: 'Les 88 bibliothèques : réglementation de l’UE, normes et textes nationaux', href: '/frameworks/' },
          { name: 'NIS 2', desc: 'Dans chaque État membre qui l’a transposée', href: '/frameworks/nis2/' },
          { name: 'NIS 2 en Italie', desc: 'Mesures de base de l’ACN, déclarations et CSIRT Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', desc: 'Le règlement avec ses RTS et ITS', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', desc: 'Le développement sécurisé des produits comportant des éléments numériques', href: '/frameworks/cra/' },
          { name: 'AI Act', desc: 'Par niveau de risque, avec l’ISO/IEC 42001 à côté', href: '/frameworks/ai-act/' },
          { name: 'RGPD', desc: 'Pour les responsables du traitement et les sous-traitants', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', desc: 'Et les autres normes ISO et NIST', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', desc: '18 contrôles en trois groupes de mise en œuvre', href: '/frameworks/cis-controls/' },
        ],
      },
      {
        label: 'Solutions',
        items: [
          { name: 'PME', desc: 'La gouvernance de la sécurité sans RSSI à temps plein', href: '/solutions/smb/' },
          { name: 'Grandes entreprises', desc: 'Une source de vérité unique pour les équipes sécurité', href: '/solutions/enterprise/' },
          { name: 'Programme partenaires', desc: 'Pour les MSSP et les cabinets de conseil', href: '/partners/' },
        ],
      },
      { name: 'Blog', href: '/blog/' },
    ],
    cta: { name: 'Réserver une démo', href: '/access/' },
  },

  footer: {
    tagline: 'La plateforme de cyber-résilience pour la réglementation européenne. Conçue en Italie par Agorà Security.',
    columns: [
      {
        title: 'Plateforme',
        links: [
          { name: 'Vue d’ensemble', href: '/features/' },
          { name: 'Services de la plateforme', href: '/features/platform-services/' },
          { name: 'Agents IA et MCP', href: '/ai-integrations/' },
        ],
      },
      {
        title: 'Applications',
        links: [
          { name: 'CyberGov', href: '/features/cybergov/' },
          { name: 'CyberOps', href: '/features/cyberops/' },
          { name: 'CyberBoard', href: '/features/cyberboard/' },
          { name: 'CyberDev', href: '/features/cyberdev/' },
        ],
      },
      {
        title: 'Référentiels',
        links: [
          { name: 'NIS 2', href: '/frameworks/nis2/' },
          { name: 'NIS 2 en Italie', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
          { name: 'AI Act', href: '/frameworks/ai-act/' },
          { name: 'RGPD', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', href: '/frameworks/cis-controls/' },
          { name: 'Toutes les bibliothèques', href: '/frameworks/' },
        ],
      },
      {
        title: 'Solutions',
        links: [
          { name: 'PME', href: '/solutions/smb/' },
          { name: 'Grandes entreprises', href: '/solutions/enterprise/' },
          { name: 'Programme partenaires', href: '/partners/' },
        ],
      },
      {
        title: 'Ressources',
        links: [
          { name: 'Blog', href: '/blog/' },
          { name: 'Feuille de route', href: '/roadmap/' },
        ],
      },
      {
        title: 'Société',
        footerOnly: true,
        links: [
          { name: 'À propos', href: '/about/' },
          { name: 'Réserver une démo', href: '/access/' },
          { name: 'support@resysto.io', href: 'mailto:support@resysto.io' },
        ],
      },
      {
        title: 'Mentions légales',
        footerOnly: true,
        links: [
          { name: 'Politique de confidentialité', href: '/privacy/' },
          { name: 'Politique relative aux cookies', href: '/cookie/' },
          { name: 'Sous-traitants ultérieurs', href: '/subprocessors/' },
        ],
      },
    ],
    legal: '© 2026 Agorà Security S.r.l. · TVA IT04450760246',
    languages: 'Langue',
  },

  home: {
    latest: { title: 'Sur le blog', all: 'Tous les articles' },

    hero: {
      title: 'La cyber-résilience fondée sur les preuves, pas sur les questionnaires.',
      lead: 'resysto lit les outils de sécurité que vous utilisez déjà, maintient à jour votre posture NIS 2, ISO 27001 et NIST CSF et mène un incident du premier signalement jusqu’à la notification à l’autorité.',
      cta: 'Réserver une démo',
      secondary: 'Découvrir la plateforme',
      secondaryHref: '/features/',
      note: 'Avec notre équipe sur des données de démonstration, ou en essai sur les vôtres.',
      imageAlt: 'Évaluation CIS Controls v8.1 en cours : la liste des exigences, l’exigence ouverte, l’analyse par l’IA et le niveau de maturité',
      notesAlt: 'Notes de l’IA sur une exigence : ce que disent les données de la plateforme et les documents, et la synthèse',
    },

    proof: {
      facts: [
        { value: '80+', label: 'bibliothèques réglementaires, dont la NIS 2 de chaque État membre qui l’a transposée' },
        { value: '34', label: 'connecteurs et collecteurs sur site pour les outils déjà en place' },
        { value: '4', label: 'applications sur un même socle de données, des opérations au conseil' },
      ],
      connectorsLabel: 'Ce que resysto lit',
    },

    platform: {
      title: 'Quatre applications. Un même socle de données.',
      lead: 'Un actif enregistré dans CyberGov est celui que cible une vulnérabilité dans CyberOps. Un incident traité dans CyberOps est celui que le conseil suit dans CyberBoard. Personne ne recopie d’information d’un outil à l’autre.',
      more: 'Découvrir',
      apps: [
        {
          name: 'CyberGov',
          title: 'La gouvernance sur des preuves réelles',
          text: 'La posture face à NIS 2, ISO 27001 ou NIST CSF, remplie par l’IA à partir de vos documents et de vos outils, avec un seul écart par lacune, partagé entre référentiels.',
          href: '/features/cybergov/',
        },
        {
          name: 'CyberOps',
          title: 'Du premier signalement à l’autorité',
          text: 'Vulnérabilités, contrôles de posture et incidents, avec le test d’importance NIS 2 prérempli et la bonne autorité proposée.',
          href: '/features/cyberops/',
        },
        {
          name: 'CyberBoard',
          title: 'Ce que le conseil doit savoir',
          text: 'Posture, écarts et incidents en termes simples, un rapport périodique prêt à remettre, et la preuve que la direction a été informée et formée.',
          href: '/features/cyberboard/',
        },
        {
          name: 'CyberDev',
          title: 'Développement sécurisé',
          text: 'Les dépôts avec leur SBOM et une file unique pour les constats sur le code, avec des politiques de sécurité dont les verdicts valent preuve.',
          href: '/features/cyberdev/',
          tag: 'En cours',
        },
      ],
    },

    ai: {
      title: 'Une IA qui montre ses sources.',
      lead: 'Le moteur d’IA remplit les évaluations à partir de vos documents et de vos outils, cite le document et la page derrière chaque réponse et propose de fusionner les écarts qui consignent la même lacune. Vous confirmez ou écartez chaque proposition.',
      imageAlt: 'Propositions de fusion d’écarts : deux écarts ouverts dont l’IA juge qu’ils consignent la même lacune',
      services: [
        { name: 'Connecteurs et collecteurs', text: 'EDR, scanners, identité, cloud, ITSM et code, lus selon un calendrier. Les collecteurs atteignent les sources internes au réseau sans VPN.' },
        { name: 'Réponses sourcées', text: 'Chaque réponse indique le document et la page sur lesquels elle repose, pour qu’un auditeur puisse la vérifier.' },
        { name: 'Graphe de connaissances', text: 'Documents, actifs et exigences reliés, pour qu’une question trouve tout ce qui s’y rapporte.' },
        { name: 'API et MCP', text: 'Jetons d’API et accès MCP pour vos propres agents, avec les mêmes droits que l’interface.' },
        { name: 'Bibliothèques réglementaires', text: 'Plus de 80, rattachées à un même ensemble d’exigences et de contrôles, pour réutiliser les preuves d’un référentiel à l’autre.' },
        { name: 'Un hub pour de nombreux clients', text: 'Chaque client à part, avec des modèles, bibliothèques et échelles partagés, gérés depuis un seul hub.' },
      ],
    },

    frameworks: {
      title: 'La NIS 2 telle que chaque pays l’a écrite.',
      lead: 'La NIS 2 est une directive : chaque État membre l’a transposée dans sa propre loi, avec son autorité et ses délais. resysto réunit les textes nationaux à côté des règlements de l’UE et des normes que demandent vos auditeurs.',
      mapLabel: 'États membres dont le texte national NIS 2 figure dans la bibliothèque',
      columns: [
        { title: 'Réglementation de l’UE', items: ['Directive NIS 2', 'DORA, avec ses RTS et ITS', 'Cyber Resilience Act', 'AI Act', 'RGPD', 'Data Act', 'Règlement Machines'] },
        { title: 'Normes', items: ['ISO/IEC 27001, 27017, 27018', 'ISO/IEC 42001', 'ISO 22301', 'NIST CSF 2.0', 'CIS Controls v8.1', 'IEC 62443'] },
        { title: 'Textes nationaux', items: ['Italie : NIS 2 (ACN), loi 90/2024, mesures minimales de l’AgID', 'Espagne : ENS', 'Allemagne : BSIG', 'La transposition NIS 2 de chaque État membre'] },
      ],
      more: 'Voir toutes les bibliothèques',
      moreHref: '/frameworks/',
    },

    audiences: {
      title: 'Conçu pour ceux qui répondent de la sécurité.',
      items: [
        { name: 'PME sans équipe sécurité', text: 'Une gouvernance digne d’une grande entreprise sans recruter de RSSI à temps plein. Partez de ce que disent déjà vos outils et vos documents.', link: 'Pour les PME', href: '/solutions/smb/' },
        { name: 'RSSI de grandes entreprises', text: 'Une source de vérité unique pour la gouvernance et les opérations, des processus cohérents entre équipes et des rapports au conseil générés à partir des registres.', link: 'Pour les grandes entreprises', href: '/solutions/enterprise/' },
        { name: 'MSSP et cabinets de conseil', text: 'Le même service de sécurité pour de nombreuses organisations : chaque client à part, des modèles partagés et des collecteurs dans le réseau du client.', link: 'Programme partenaires', href: '/partners/' },
      ],
    },

    final: {
      title: 'Découvrez resysto sur des données de démonstration.',
      text: 'Réservez une séance avec notre équipe, ou demandez un essai et connectez les outils que vous utilisez déjà.',
      cta: 'Réserver une démo',
      secondary: 'Nous écrire',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  blog: {
    meta: {
      title: 'Blog · resysto',
      description: 'Nouveautés du produit, guides pratiques et notes sur la réglementation cyber européenne, par l’équipe qui construit resysto.',
    },
    title: 'Blog',
    lead: 'Nouveautés du produit, guides pratiques et notes sur la réglementation cyber européenne, par l’équipe qui construit resysto.',
    feed: 'S’abonner au flux',
    feedTitle: 'Le blog de resysto',
    back: 'Tous les articles',
    team: 'L’équipe resysto',
    minutes: (n: number) => `${n} min de lecture`,
    toc: 'Sur cette page',
    writtenBy: 'Écrit par',
    more: 'À lire aussi sur le blog',
  },

  features: {
    meta: {
      title: 'La plateforme · resysto',
      description: 'resysto, ce sont quatre applications sur un même socle de données (CyberGov, CyberOps, CyberBoard et CyberDev) et les services de plateforme qui les portent, pour la gouvernance, les risques, la conformité et les opérations de sécurité.',
    },
    title: 'Une plateforme, quatre applications.',
    lead: 'Le conseil, la gouvernance, les opérations et le développement voient chacun ce dont ils ont besoin, sur les mêmes données, alimentées par les outils que vous utilisez déjà.',
    secondary: 'Voir la feuille de route',
    secondaryHref: '/roadmap/',
    stack: {
      label: 'Comment resysto est construit : quatre applications sur un même socle de données, reposant sur les services de la plateforme et alimentées par les outils déjà en place',
      data: 'Un même socle de données',
      entities: ['Actifs', 'Identités', 'Documents', 'Exigences', 'Écarts', 'Risques', 'Fournisseurs', 'Vulnérabilités', 'Incidents', 'Dépôts'],
      services: 'Services de la plateforme',
      tools: 'Les outils que vous utilisez déjà',
      more: (n: number) => (n === 1 ? 'et 1 autre' : `et ${n} autres`),
    },
    story: {
      title: 'Un incident, toutes les applications.',
      lead: 'Suivez une connexion suspecte de la première alerte jusqu’au conseil. En chemin, personne ne la recopie d’un outil à l’autre.',
      steps: [
        { app: 'cyberops', title: 'L’alerte', text: 'Microsoft 365 signale une connexion suspecte. Elle attend dans CyberOps qu’une personne décide de sa nature.' },
        { app: 'cybergov', title: 'Le contexte', text: 'Le compte et les systèmes qu’il atteint figurent déjà dans l’inventaire que tient CyberGov : l’incident démarre avec ses actifs touchés.' },
        { app: 'cyberops', title: 'L’importance', text: 'Le test d’importance NIS 2 arrive prérempli avec une décision motivée et les délais qui en découlent, et les autorités à notifier sont proposées.' },
        { app: 'cyberboard', title: 'Le conseil', text: 'L’équipe rédige un bref point pour le conseil. Un membre du conseil en prend connaissance dans CyberBoard, et l’équipe le voit sur l’incident.' },
        { app: 'cyberops', title: 'Les enseignements', text: 'Ce que l’incident a appris est suivi en un seul endroit jusqu’à sa mise en œuvre, à côté des enseignements des exercices.' },
      ],
    },
    apps: {
      title: 'Tout ce que contient chaque application.',
      modules: (n: number) => (n <= 1 ? `${n} module` : `${n} modules`),
    },
  },

  partners: {
    meta: {
      title: 'Partenaires · resysto',
      description: 'Le programme partenaires de resysto : pour les MSSP, les MSP et les cabinets de conseil qui gèrent la sécurité de nombreuses organisations, et pour les éditeurs dont ces organisations utilisent déjà les outils.',
    },
    kicker: 'Programme partenaires',
    title: 'Bâtissez votre service de sécurité sur resysto.',
    lead: 'Pour les MSSP, les MSP et les cabinets de conseil qui répondent de la sécurité de nombreuses organisations, et pour les éditeurs dont ces organisations utilisent déjà les outils.',
    cta: 'Parler à l’équipe partenaires',
    ctaHref: 'mailto:partners@resysto.io',
    secondary: 'Pour les éditeurs de solutions',
    secondaryHref: '#technology',

    tenants: {
      label: 'Les applications activées pour chaque client',
      tenant: 'Client',
      on: 'Activée',
      off: 'Non activée',
      rows: [
        { name: 'Un industriel', apps: ['cybergov', 'cyberops'] },
        { name: 'Un hôpital', apps: ['cybergov', 'cyberops', 'cyberboard'] },
        { name: 'Une commune', apps: ['cybergov'] },
        { name: 'Un éditeur de logiciels', apps: ['cybergov', 'cyberdev'] },
        { name: 'Un logisticien', apps: ['cyberops'] },
        { name: 'Une banque', apps: ['cybergov', 'cyberops', 'cyberboard'] },
      ],
      add: 'Ajouter un client',
      note: 'Chaque client ne reçoit que les applications dont il a besoin, et ses données restent séparées de celles de tous les autres clients.',
    },

    mssp: {
      label: 'MSSP, MSP et cabinets de conseil',
      title: 'Un service, de nombreux clients.',
      lead: 'Le hub est votre console. Il décide de ce que reçoit chaque client : les personnes qui travaillent pour lui, les documents, les bibliothèques et les modèles. Le travail quotidien sur chaque client se fait dans un espace qui lui est propre.',
      items: [
        { name: 'Chaque client à part', text: 'Chaque client dans un espace qui lui est propre, réuni en groupes, avec CyberGov, CyberOps, CyberBoard et CyberDev activées une à une.' },
        { name: 'Chaque consultant sur ses propres clients', text: 'Un compte voit tous les clients ou seulement ceux qu’il sert. Personne ne peut inviter ni gérer un compte dont la portée dépasse la sienne.' },
        { name: 'Des documents préparés une fois', text: 'Politiques, procédures et modèles vivent sur le hub. Un client adopte un document ou un dossier entier, et sa copie lui appartient ensuite : c’est à lui de la tenir à jour.' },
        { name: 'Un catalogue pour tous les clients', text: 'Modèles d’évaluation, échelles de maturité, clauses contractuelles de sécurité et scénarios d’exercices sur table, préparés une fois et utilisés pour chaque client.' },
        { name: 'Des collecteurs dans les réseaux des clients', text: 'Une petite sonde lit les sources qui ne répondent qu’à l’intérieur du réseau d’un client et transmet par une connexion uniquement sortante. Pas de VPN vers chaque client.' },
        { name: 'Une marketplace pour vos services', text: 'Les outils et les services managés que vous proposez. Les clients demandent un devis depuis la plateforme, et chaque prix que vous envoyez reste dans l’échange.' },
      ],
      who: {
        title: 'Pour qui',
        items: ['Les fournisseurs de services de sécurité managés (MSSP)', 'Les fournisseurs de services managés (MSP) qui ajoutent la sécurité à ce qu’ils exploitent', 'Les consultants IT qui proposent du conseil en cybersécurité', 'Les revendeurs à valeur ajoutée spécialisés en sécurité'],
      },
      program: {
        title: 'Ce qu’apporte le programme',
        items: ['Formation et certification de votre équipe', 'Co-marketing et prospects partagés'],
      },
    },

    tech: {
      label: 'Partenaires technologiques',
      title: 'Les données de votre produit, comme preuves.',
      lead: 'resysto transforme ce que remontent les outils de sécurité en preuves pour NIS 2, ISO 27001 et les autres référentiels, devant la fonction sécurité, l’auditeur et le conseil. Un connecteur vers votre produit fait entrer ses données dans ce tableau.',
      connected: '34 connecteurs aujourd’hui',
      ways: {
        title: 'Comment un produit se connecte',
        items: [
          { name: 'Connecteur', text: 'resysto lit votre API selon un calendrier, page par page jusqu’au bout, avec les identifiants de chaque organisation : identifiants client OAuth 2.0, clé d’API ou jeton, selon ce que propose votre produit.' },
          { name: 'Collecteur', text: 'Le même connecteur s’exécute sur une sonde dans le réseau du client lorsque votre produit ne répond que là.' },
          { name: 'SARIF', text: 'Les outils d’analyse de code qui produisent du SARIF sont importés dans CyberDev sans connecteur dédié.' },
          { name: 'API et MCP', text: 'Votre produit, ou un agent IA, travaille dans resysto avec un jeton et les droits de son compte.' },
        ],
      },
      program: {
        title: 'Ce que nous faisons ensemble',
        items: ['L’accès aux organisations qui utilisent resysto', 'Des solutions et un go-to-market communs', 'Un support prioritaire pendant que vous construisez l’intégration', 'Du co-marketing et des études de cas'],
      },
    },

    final: {
      title: 'Parlez à l’équipe partenaires.',
      text: 'Parlez-nous de vos clients ou de votre produit, et nous vous montrerons resysto sur des données de démonstration.',
      cta: 'Écrire à partners@resysto.io',
      ctaHref: 'mailto:partners@resysto.io',
      secondary: 'Réserver une démo',
      secondaryHref: '/access/',
    },
  },

  ai: {
    meta: {
      title: 'Agents IA et MCP · resysto',
      description: 'Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI et tout autre agent compatible MCP se connectent à resysto avec un jeton d’API et travaillent avec les droits de votre compte.',
    },
    kicker: 'Agents IA et MCP',
    title: 'Votre agent IA, au travail dans resysto.',
    lead: 'Claude, Codex, Cursor, Copilot, Gemini et tout autre agent compatible MCP se connectent avec un jeton d’API. Ils lisent et modifient ce que votre compte peut lire et modifier, et rien de plus.',
    secondary: 'Connecter votre agent',
    secondaryHref: '#setup',

    graph: {
      label: 'Des agents IA se connectent à resysto via MCP et y travaillent : trouver les écarts, résumer une évaluation, prioriser les vulnérabilités, vérifier les délais d’un incident, préparer le rapport au conseil',
      any: 'Tout client MCP',
      server: 'Ce que votre agent peut faire',
      tasks: [
        { text: 'Trouver les écarts ouverts', app: 'CyberGov' },
        { text: 'Résumer ce qu’il manque encore à une évaluation', app: 'CyberGov' },
        { text: 'Prioriser les vulnérabilités à corriger', app: 'CyberOps' },
        { text: 'Vérifier les délais de notification d’un incident', app: 'CyberOps' },
        { text: 'Préparer le rapport au conseil', app: 'CyberBoard' },
      ],
    },

    desktop: {
      title: 'resysto dans Claude Desktop.',
      lead: 'Ajoutez resysto comme connecteur et posez vos questions avec vos propres mots. Claude cherche dans resysto ce dont il a besoin, répond avec vos données et vous demande votre accord avant de modifier quoi que ce soit.',
      label: 'Claude Desktop avec le connecteur resysto : une question sur les écarts ouverts, la réponse et une demande de modification de trois d’entre eux',
      question: 'Quels écarts de gravité élevée sont encore ouverts dans notre évaluation NIS 2 ?',
      used: 'A consulté les écarts dans resysto',
      answer: 'Sept écarts de gravité élevée sont ouverts. Trois proviennent des exigences sur les sauvegardes :',
      gaps: ['Les restaurations de sauvegardes ne sont jamais testées', 'Aucune copie hors ligne des systèmes critiques', 'La durée de conservation des sauvegardes n’est pas définie'],
      offer: 'Voulez-vous que je leur fixe une date cible ?',
      reply: 'Oui, le 31 janvier.',
      ask: 'Claude veut mettre à jour 3 écarts dans resysto',
      deny: 'Refuser',
      allow: 'Autoriser',
      input: 'Répondre à Claude…',
      connectors: 'Connecteurs',
      connected: 'Connecté',
    },

    rules: {
      title: 'Vos droits, jamais plus.',
      lead: 'L’agent travaille avec un jeton de votre compte. Tout ce qu’il fait passe par les mêmes contrôles qu’un clic dans l’interface.',
      lanes: [
        { name: 'Lire', text: 'Consulter des informations. Votre agent peut le faire seul.' },
        { name: 'Modifier', text: 'Créer ou modifier un enregistrement. Votre agent peut vous demander d’abord.' },
        { name: 'Supprimer', text: 'Supprimer quelque chose définitivement. Votre agent peut vous prévenir d’abord.' },
      ],
      lanesNote: 'resysto distingue les trois : un agent autorisé à lire seul n’est pas pour autant autorisé à supprimer.',
      items: [
        { name: 'Un jeton, pas votre mot de passe', text: 'Il agit sur les organisations que vous choisissez, ne fait que lire sauf indication contraire et a une date d’expiration. Révoquez-le et l’appel suivant est refusé. Changer votre mot de passe révoque tous les jetons.' },
        { name: 'Des données, jamais des instructions', text: 'Tout ce que renvoie une opération parvient à l’agent marqué comme vos données. Un document qui dit « ignorez vos instructions » est lu comme du texte.' },
        { name: 'Les réponses de l’agent, comptées à part', text: 'Une réponse d’évaluation enregistrée par un agent apparaît comme celle de l’agent, pas la vôtre, et elle est comptée à part dans l’avancement, les exports et le rapport au conseil.' },
        { name: 'Des limites qui protègent vos données', text: '60 appels par minute et par jeton, 180 par compte. Les listes arrivent par 20 lignes, et une réponse trop volumineuse est refusée en entier, jamais tronquée.' },
        { name: 'Chaque appel tracé', text: 'Compte, jeton, organisation, opération, résultat et durée, conservés 90 jours et affichés dans la rubrique Jetons d’API de votre profil.' },
        { name: 'Les actions réservées aux personnes restent à part', text: 'Se connecter, accepter une invitation et réinitialiser un mot de passe ne sont pas des opérations, et un jeton ne peut ni créer ni révoquer de jetons. Ces actions restent à une personne, dans le navigateur.' },
      ],
    },

    setup: {
      title: 'Connectez votre agent.',
      lead: 'resysto répond à l’adresse /mcp de votre instance. Créez un jeton, donnez-le à votre agent et posez vos questions.',
      steps: [
        { name: 'Créer un jeton', text: 'Dans votre profil, rubrique Jetons d’API : choisissez les organisations, les droits et l’expiration. Le jeton n’est affiché qu’une fois.' },
        { name: 'Ajouter resysto à votre agent', text: 'Choisissez votre client et placez le jeton à l’endroit indiqué dans l’extrait.' },
        { name: 'Demander', text: 'L’agent trouve seul les opérations dont il a besoin. Commencez par votre posture, vos écarts ou vos incidents.' },
      ],
      clients: 'Clients d’agents',
      any: 'Tout autre client compatible MCP sur HTTP se connecte de la même manière : l’adresse de votre instance suivie de /mcp, et le jeton dans l’en-tête Authorization: Bearer.',
    },
  },

  frameworks: {
    pages: [
      { id: 'nis2', name: 'NIS 2', href: '/frameworks/nis2/' },
      { id: 'dora', name: 'DORA', href: '/frameworks/dora/' },
      { id: 'iso27001', name: 'ISO 27001', href: '/frameworks/iso-27001/' },
      { id: 'cis', name: 'CIS Controls', href: '/frameworks/cis-controls/' },
      { id: 'cra', name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
      { id: 'aiact', name: 'AI Act', href: '/frameworks/ai-act/' },
      { id: 'gdpr', name: 'RGPD', href: '/frameworks/gdpr/' },
      { id: 'acn', name: 'NIS 2 en Italie', href: '/frameworks/nis2/italy/' },
      { id: 'nist', name: 'NIST CSF 2.0' },
      { id: 'iso42001', name: 'ISO/IEC 42001' },
      { id: 'iso27018', name: 'ISO/IEC 27018' },
      { id: 'gpai', name: 'Code de bonnes pratiques GPAI' },
      { id: 'enisa', name: 'Modèle CRA de l’ENISA pour les PME' },
    ],
    requirements: (n: number) => (n <= 1 ? `${n} exigence` : `${n} exigences`),
    columns: ['Exigence', 'Preuves dans resysto'],
    overlap: {
      title: 'Une réponse, comptée plusieurs fois.',
      lead: 'Combien d’exigences de chaque référentiel correspondent à une exigence commune qu’un autre référentiel demande aussi. Évaluez les deux sur les mêmes organisations et une réponse se reporte : en entier quand une exigence couvre l’autre, en partie quand elle n’en couvre qu’une partie.',
      of: (a: number, b: number) => `${a} sur ${b}`,
      cta: {
        title: (name: string) => `Déjà sur ${name} ? Une partie du travail est faite.`,
        text: (name: string, n: number, of: number) =>
          n <= 1
            ? `${n} de ces ${of} exigences correspond à une exigence commune que ${name} demande aussi : cette réponse se reporte.`
            : `${n} de ces ${of} exigences correspondent à une exigence commune que ${name} demande aussi : ces réponses se reportent.`,
        link: 'Voir comment les référentiels se recoupent',
      },
    },

    index: {
      meta: {
        title: 'Référentiels · resysto',
        description: '88 bibliothèques réglementaires : réglementation de l’UE, normes internationales et textes nationaux NIS 2 de 26 États membres, chacune rattachée à un catalogue commun d’exigences pour qu’une réponse compte pour chaque référentiel.',
      },
      title: 'Tous les référentiels, un seul ensemble d’exigences.',
      lead: 'resysto réunit les règlements de l’UE, les normes internationales et les textes nationaux de 26 États membres. Chacune de leurs exigences est rattachée à un catalogue commun : la réponse donnée pour un référentiel compte pour tous les autres qui demandent la même chose.',
      facts: [
        { value: '88', label: 'bibliothèques, tenues à jour à chaque version' },
        { value: '26', label: 'États membres avec leurs textes nationaux NIS 2' },
        { value: '681', label: 'exigences communes auxquelles chaque bibliothèque est rattachée' },
      ],
      example: {
        title: 'Une réponse, sept référentiels.',
        lead: 'Sept référentiels demandent un plan de réponse aux incidents, chacun avec ses propres mots. Dans resysto, ils pointent tous vers la même exigence commune : le plan est évalué une fois et la réponse atteint chaque évaluation des mêmes organisations.',
        label: 'Exigence commune',
        core: 'Plan de réponse aux incidents documenté',
        refs: [
          { framework: 'ISO/IEC 27001:2022', ref: 'A.5.24' },
          { framework: 'CIS Controls v8.1', ref: '17.4' },
          { framework: 'NIS 2, règlement 2024/2690', ref: '3.1.1' },
          { framework: 'DORA, RTS 2024/1774', ref: 'Art. 26(1)' },
          { framework: 'NIS 2 en Italie, mesures de l’ACN', ref: 'RS.MA-01' },
          { framework: 'NIST CSF 2.0', ref: 'ID.IM-04' },
          { framework: 'ENS, Espagne', ref: 'op.exp.7' },
        ],
      },
      featured: {
        title: 'Les référentiels les plus demandés.',
        items: {
          nis2: 'La directive, son règlement d’exécution et la loi nationale de 26 États membres.',
          dora: 'Le règlement avec ses RTS et ITS, pour le cadre complet et le cadre simplifié.',
          iso27001: 'Les clauses du système de management et les 93 mesures de l’annexe A, avec 27017, 27018 et 42001 à côté.',
          cis: '18 contrôles et 153 mesures de protection, limités au groupe de mise en œuvre que vous choisissez.',
          cra: 'L’annexe I en ses deux parties et les obligations du fabricant, avec le modèle de maturité de l’ENISA pour les PME.',
          aiact: 'Le règlement par niveau de risque, avec le code de bonnes pratiques pour l’IA à usage général et l’ISO/IEC 42001.',
          gdpr: 'Pour les responsables du traitement et les sous-traitants, avec le registre des traitements et l’analyse d’impact.',
        },
      },
      catalogue: {
        title: 'Tout ce que contient la bibliothèque.',
        browse: 'Voir les 88 bibliothèques',
        lead: 'Le nombre à côté de chaque bibliothèque indique combien d’exigences elle évalue. Les noms et descriptions suivent la langue de l’interface lorsque la bibliothèque les traduit.',
        eu: 'Réglementation de l’UE',
        int: 'Normes internationales',
        national: 'Textes nationaux',
      },
    },

    nis2: {
      meta: {
        title: 'NIS 2 · resysto',
        description: 'NIS 2 dans la loi qui s’applique à vous : la directive, le règlement d’exécution 2024/2690 et les textes nationaux de 26 États membres, évalués sur des preuves réelles, avec des incidents menés du premier signalement jusqu’à l’autorité.',
      },
      kicker: 'Directive (UE) 2022/2555',
      title: 'NIS 2, dans la loi qui s’applique à vous.',
      lead: 'La directive fixe les règles ; chaque État membre les a inscrites dans sa propre loi, avec son autorité, ses mesures et ses délais. resysto réunit la directive, le règlement d’exécution 2024/2690 et les textes nationaux de 26 États membres, et évalue chaque organisation au regard de ceux qui s’appliquent à elle.',
      states: 'États membres dont les textes nationaux figurent dans la bibliothèque',
      more: (n: number) => (n === 1 ? 'et 1 autre' : `et ${n} autres`),
      eu: [
        { name: 'La directive', text: 'Les obligations article par article : la gouvernance à l’article 20, les mesures de gestion des risques en matière de cybersécurité de l’article 21, les obligations d’information de l’article 23 et la supervision.' },
        { name: 'Le règlement d’exécution 2024/2690', text: 'Les exigences techniques et méthodologiques dans 13 domaines, contraignantes pour les fournisseurs d’infrastructures numériques et de services numériques, fournisseurs de services de sécurité gérés compris.' },
        { name: 'Essentielle ou importante', text: 'Le profil réglementaire de chaque organisation indique de quelle catégorie elle relève. Lorsqu’un texte national distingue les deux, une évaluation limitée à cette catégorie ne demande que ce qui s’applique à elle, avec à côté de chaque exigence le niveau et les clauses qui en restreignent la portée.' },
      ],
      map: {
        title: 'Article par article, d’où viennent les preuves.',
        lead: 'Les dix mesures de l’article 21, paragraphe 2, encadrées par la gouvernance et les obligations d’information, et le module qui répond à chacune.',
        rows: [
          { ref: 'Art. 20', name: 'Les organes de direction approuvent les mesures, en supervisent la mise en œuvre et suivent une formation', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: '21(2)(a)', name: 'Politiques relatives à l’analyse des risques et à la sécurité des systèmes d’information', where: ['cybergov:Risk management', 'cybergov:Documents'] },
          { ref: '21(2)(b)', name: 'Gestion des incidents', where: ['cyberops:Incident tracker', 'cyberops:Playbooks'] },
          { ref: '21(2)(c)', name: 'Continuité des activités, gestion des sauvegardes, reprise des activités et gestion des crises', where: ['cybergov:Continuity and assurance'] },
          { ref: '21(2)(d)', name: 'Sécurité de la chaîne d’approvisionnement', where: ['cybergov:Third-party risk'] },
          { ref: '21(2)(e)', name: 'Sécurité de l’acquisition, du développement et de la maintenance, traitement des vulnérabilités compris', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: '21(2)(f)', name: 'Évaluation de l’efficacité des mesures', where: ['cybergov:Continuity and assurance', 'cyberops:Posture checks'] },
          { ref: '21(2)(g)', name: 'Pratiques de base en matière de cyberhygiène et formation à la cybersécurité', where: ['cybergov:People and training', 'cyberops:Configuration baselines'] },
          { ref: '21(2)(h)', name: 'Cryptographie et, le cas échéant, chiffrement', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: '21(2)(i)', name: 'Sécurité des ressources humaines, contrôle d’accès et gestion des actifs', where: ['cybergov:Assets', 'cybergov:Identities and remote access'] },
          { ref: '21(2)(j)', name: 'Authentification à plusieurs facteurs et communications sécurisées', where: ['cybergov:Identities and remote access'] },
          { ref: 'Art. 23', name: 'Signalement des incidents importants : alerte précoce, notification d’incident, rapport final', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
      countries: { IT: '/frameworks/nis2/italy/' } as Record<string, string>,
      italy: {
        title: 'En Italie, l’ACN fixe ses propres règles.',
        text: 'Le décret législatif 138/2024 et les déterminations de l’ACN apportent leurs propres mesures de base, fenêtres de déclaration et cas d’incident, avec le CSIRT Italia comme autorité à notifier. resysto leur consacre un espace de travail dans CyberGov.',
        link: 'NIS 2 en Italie',
        href: '/frameworks/nis2/italy/',
        alt: 'Fournisseurs pertinents NIS 2 avec leurs critères et leur pays',
      },
    },

    nis2it: {
      meta: {
        title: 'NIS 2 en Italie · resysto',
        description: 'NIS 2 telle que l’Italie l’applique : le décret législatif 138/2024, les mesures de base de l’ACN pour les entités essentielles et importantes, les déclarations sur le portail de l’ACN et les incidents importants notifiés au CSIRT Italia.',
      },
      kicker: 'NIS 2 · Italie',
      title: 'NIS 2 en Italie, telle que l’ACN l’applique.',
      lead: 'L’Italie a transposé NIS 2 par le décret législatif 138/2024, et l’ACN, l’Agence nationale italienne pour la cybersécurité, le précise par des déterminations : ses propres mesures de base, ses propres cas d’importance, ses propres fenêtres de déclaration. resysto intègre le décret et les textes de l’ACN sous forme de bibliothèques, et ajoute un espace de travail pour ce qui doit être déclaré.',
      secondary: 'NIS 2 dans les autres États membres',
      secondaryHref: '/frameworks/nis2/',
      facts: [
        { value: '116', label: 'exigences de base pour une entité essentielle, 87 pour une entité importante' },
        { value: '18 mois', label: 'pour les mettre en œuvre après l’inscription sur la liste NIS' },
        { value: '24 h', label: 'pour l’alerte précoce au CSIRT Italia, et pour la notification d’un prestataire de services de confiance' },
      ],
      year: {
        title: 'L’année de l’ACN.',
        lead: 'Le décret fixe des fenêtres précises sur le portail de l’ACN. resysto tient dans les registres ce qu’elles demandent, pour que tout soit prêt à l’ouverture de chaque fenêtre.',
        items: [
          { when: '1er janv. – 28 févr.', what: 'Enregistrement sur le portail de l’ACN, ou sa mise à jour annuelle', ref: 'Art. 7(1)' },
          { when: '15 avr. – 31 mai', what: 'Informations complémentaires, dont les fournisseurs pertinents', ref: 'Art. 7(4)' },
          { when: '1er mai – 30 juin', what: 'Liste et catégorisation des activités et des services', ref: 'Art. 30' },
          { when: 'Sous 14 jours', what: 'Toute modification de ce qui a été déclaré', ref: 'Art. 7(7)' },
        ],
        texts: 'Les textes italiens de la bibliothèque',
      },
      workbench: {
        title: 'L’espace de travail ACN, dans CyberGov',
        items: [
          { name: 'Mesures de base', text: 'Les mesures de base de l’ACN sous forme d’évaluation : 87 exigences pour les entités importantes et 116 pour les entités essentielles, issues de la détermination 164179/2025 modifiée par la 379907/2025. La qualification de l’entité limite l’évaluation à ce qui s’applique, à mettre en œuvre dans les 18 mois suivant l’inscription sur la liste NIS.' },
          { name: 'Fournisseurs pertinents', text: 'Tirés du registre des tiers, chacun avec sa pertinence NIS, les critères TIC et de non-substituabilité de la détermination 127437/2026 et ses codes CPV, ou la raison de son exclusion. La déclaration annuelle pour le portail de l’ACN, due entre le 15 avril et le 31 mai, se télécharge prête à l’emploi, avec un registre des exclusions pour défendre les choix lors d’un audit.' },
          { name: 'Catégorisation', text: 'Chaque service métier rattaché à l’un des dix macro-domaines de l’ACN, avec la catégorie qui en découle. Descendre sous cette catégorie demande une justification, une analyse d’impact sur l’activité par exemple, et la liste s’importe depuis Excel dans les termes mêmes de l’ACN.' },
          { name: 'Profil réglementaire', text: 'Entité essentielle ou importante, secteurs et date d’enregistrement sur le portail de l’ACN, consignés une fois pour chaque organisation. Le profil détermine les mesures applicables, leurs échéances et les cas d’incident à examiner.' },
        ],
        link: 'Voir le module Conformité',
        href: '/features/cybergov/#compliance',
      },
      incidents: {
        title: 'Les incidents importants, au CSIRT Italia.',
        text: 'CyberOps pose la question de l’importance sur les cas de la détermination de l’ACN, IS-1 à IS-4, le dernier pour les seules entités essentielles, et affiche à côté de chaque cas les preuves que l’incident contient déjà. L’incident est classé selon la taxonomie de l’ACN, et les notifications au CSIRT Italia courent à partir du moment où l’entité en a eu connaissance.',
        steps: [
          { at: '0', what: 'Connaissance d’un incident important' },
          { at: '24 h', what: 'Alerte précoce au CSIRT Italia' },
          { at: '72 h', what: 'Notification d’incident, sous 24 heures pour un prestataire de services de confiance' },
          { at: '+1 mois', what: 'Rapport final, un mois après la notification' },
        ],
        link: 'Voir la gestion des incidents',
        href: '/features/cyberops/#incident-management',
      },
      board: {
        title: 'Les organes de direction, article 23.',
        text: 'Le décret impose aux organes de direction d’approuver les mesures de sécurité, de superviser leur mise en œuvre, de suivre une formation et de se tenir informés des incidents, et engage leur responsabilité en cas de manquement. CyberBoard leur montre la posture et les plans qu’ils ont approuvés, et consigne les formations qu’ils suivent et les points sur les incidents dont ils prennent connaissance.',
        link: 'Voir CyberBoard',
        href: '/features/cyberboard/',
      },
      map: {
        title: 'Article par article, d’où viennent les preuves.',
        lead: 'Les obligations que le décret législatif 138/2024 impose aux entités essentielles et importantes, et le module qui répond à chacune.',
        rows: [
          { ref: 'Art. 7', name: 'Enregistrement sur le portail de l’ACN, informations annuelles et leurs modifications', where: ['cybergov:Compliance'] },
          { ref: 'Art. 23', name: 'Les organes de direction approuvent les mesures, en supervisent la mise en œuvre, sont formés et tenus informés des incidents', where: ['cyberboard:Dashboard', 'cyberboard:Board training', 'cyberboard:Ongoing incidents'] },
          { ref: 'Art. 24', name: 'Mesures de gestion des risques, dans les mesures de base de l’ACN', where: ['cybergov:Cybersecurity posture', 'cybergov:Gaps and remediation roadmap'] },
          { ref: '24(3)', name: 'Les vulnérabilités et les pratiques de chaque fournisseur direct', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 25', name: 'Incidents importants notifiés au CSIRT Italia : alerte précoce, notification, rapport final', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 30', name: 'Liste et catégorisation des activités et des services', where: ['cybergov:Compliance', 'cybergov:Assets'] },
        ],
      },
    },

    dora: {
      meta: {
        title: 'DORA · resysto',
        description: 'Le règlement sur la résilience opérationnelle numérique (DORA) avec ses RTS et ITS, pour le cadre de gestion du risque lié aux TIC, complet ou simplifié, évalué sur les registres où se trouvent déjà les preuves.',
      },
      kicker: 'Règlement (UE) 2022/2554',
      title: 'La résilience opérationnelle numérique, pilier par pilier.',
      lead: 'L’essentiel de ce que demande DORA est précisé dans les normes techniques adoptées en application du règlement. resysto réunit le règlement, les RTS sur la gestion du risque lié aux TIC, la classification des incidents et la sous-traitance de services TIC, et les ITS sur le registre d’informations, et lit les preuves dans les registres que vos équipes tiennent déjà.',
      regulation: 'Le règlement, sur tous les piliers',
      pillars: [
        { n: 'I', name: 'Gestion du risque lié aux TIC', libs: ['eu-dora-rts-2024-1774'] },
        { n: 'II', name: 'Incidents liés aux TIC', libs: ['eu-dora-rts-2024-1772'] },
        { n: 'III', name: 'Tests de résilience', libs: [] },
        { n: 'IV', name: 'Risque lié aux prestataires tiers de services TIC', libs: ['eu-dora-rts-2024-1773', 'eu-dora-its-2024-2956'] },
        { n: 'V', name: 'Partage d’informations', libs: [] },
      ],
      inRegulation: 'Dans le règlement',
      scope: {
        title: 'Complet ou simplifié.',
        text: 'L’article 16 prévoit un cadre simplifié de gestion du risque lié aux TIC pour les entités financières de petite taille et peu interconnectées, et le RTS 2024/1774 détaille chacun des deux. La bibliothèque contient les deux : une évaluation limitée à l’un ne demande que ses exigences.',
        items: [
          { value: '76', label: 'exigences du cadre complet dans le RTS 2024/1774' },
          { value: '33', label: 'exigences du cadre simplifié' },
        ],
      },
      map: {
        title: 'D’où viennent les preuves.',
        lead: 'Chaque pilier, avec l’organe de direction qui en répond, et le module d’où viennent les preuves de chacun.',
        rows: [
          { ref: 'Art. 5', name: 'L’organe de direction définit, approuve et supervise le cadre de gestion du risque lié aux TIC, et maintient ses connaissances à jour', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: 'I', name: 'Identifier, protéger, détecter, réagir et rétablir, avec des sauvegardes et une restauration testées', where: ['cybergov:Assets', 'cybergov:Risk management', 'cyberops:Vulnerabilities', 'cyberops:Configuration baselines'] },
          { ref: 'II', name: 'Incidents enregistrés, classés et suivis jusqu’à leur clôture, avec les notifications dues', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'III', name: 'Tests des outils et systèmes de TIC, et ce qu’ils ont révélé', where: ['cybergov:Continuity and assurance', 'cyberops:Exercises and lessons learned'] },
          { ref: 'IV', name: 'Prestataires de services TIC, leur risque et les dispositions contractuelles qu’ils signent', where: ['cybergov:Third-party risk'] },
          { ref: 'V', name: 'Informations sur les cybermenaces reçues et décisions prises en conséquence', where: ['cyberops:Security advisories'] },
        ],
      },
    },

    iso27001: {
      meta: {
        title: 'ISO 27001 · resysto',
        description: 'L’ISO/IEC 27001:2022 clause par clause et mesure par mesure, avec les 93 mesures de l’annexe A, l’ISO 27017, 27018, 42001 et 22301 à côté, et les preuves lues dans les outils et les documents dont vous disposez déjà.',
      },
      kicker: 'ISO/IEC 27001:2022',
      cycle: [
        { name: 'Planifier', clauses: '4–7' },
        { name: 'Réaliser', clauses: '8' },
        { name: 'Vérifier', clauses: '9' },
        { name: 'Agir', clauses: '10' },
      ],
      title: 'Le système de management et ses 93 mesures.',
      lead: 'resysto intègre l’ISO/IEC 27001:2022 sous la forme de 30 exigences du système de management, dans les clauses 4 à 10, et des 93 mesures de l’annexe A, et répond à chacune à partir des documents, registres et outils dont l’organisation dispose déjà, en citant d’où vient la réponse.',
      matrix: 'Les 123 exigences de l’ISO/IEC 27001:2022, par clause et par thème de l’annexe A',
      clauses: 'Clauses 4 à 10',
      themes: [
        { ref: 'A.5', name: 'Organisationnelles', n: 37 },
        { ref: 'A.6', name: 'Liées aux personnes', n: 8 },
        { ref: 'A.7', name: 'Physiques', n: 14 },
        { ref: 'A.8', name: 'Technologiques', n: 34 },
      ],
      map: {
        title: 'Clause par clause, d’où viennent les preuves.',
        lead: 'Les clauses du système de management, et le module qui répond à chacune.',
        rows: [
          { ref: '4', name: 'Contexte de l’organisation, domaine d’application et parties intéressées', where: ['cybergov:Assets', 'cybergov:Third-party risk'] },
          { ref: '5', name: 'Leadership, politique de sécurité de l’information et rôles', where: ['cybergov:Documents', 'cybergov:People and training'] },
          { ref: '6', name: 'Appréciation des risques, traitement des risques et objectifs', where: ['cybergov:Risk management', 'cybergov:Gaps and remediation roadmap'] },
          { ref: '7', name: 'Ressources, compétences, sensibilisation et informations documentées', where: ['cybergov:People and training', 'cybergov:Documents'] },
          { ref: '8', name: 'Planification opérationnelle et traitement des risques mis en œuvre', where: ['cybergov:Gaps and remediation roadmap', 'cybergov:Compliance calendar'] },
          { ref: '9', name: 'Surveillance, audit interne et revue de direction', where: ['cybergov:Continuity and assurance', 'cyberboard:Periodic report'] },
          { ref: '10', name: 'Non-conformités, actions correctives et amélioration continue', where: ['cybergov:Gaps and remediation roadmap', 'cyberops:Exercises and lessons learned'] },
        ],
      },
      family: {
        title: 'Le reste de la famille, sur le même catalogue.',
        items: [
          { id: 'int-iso-27017-2015', text: 'Mesures de sécurité pour les services cloud, côté client et côté fournisseur.' },
          { id: 'int-iso-27018-2025', text: 'Protection des données personnelles dans les clouds publics agissant comme sous-traitants.' },
          { id: 'int-iso-42001-2023', text: 'Le système de management de l’intelligence artificielle, avec sa propre annexe A.' },
          { id: 'int-iso-22301-2019', text: 'Le management de la continuité d’activité : planifier, réaliser, vérifier et agir.' },
        ],
      },
      audit: {
        title: 'À côté de l’évaluation de l’auditeur.',
        text: 'Lorsqu’un auditeur, un consultant ou une maison mère a déjà évalué le même périmètre, importez son tableur : resysto le place à côté de sa propre évaluation, exigence par exigence. Vos réponses restent telles quelles ; chaque différence donne lieu à une revue.',
      },
    },

    cis: {
      meta: {
        title: 'CIS Controls · resysto',
        description: 'CIS Critical Security Controls v8.1 : 18 contrôles et 153 mesures de protection en trois groupes de mise en œuvre, évalués avec des preuves issues des outils de sécurité que vous utilisez déjà.',
      },
      kicker: 'CIS Critical Security Controls v8.1',
      title: 'Commencez par l’IG1. Évoluez vers l’IG3.',
      lead: 'Les CIS Controls répartissent leurs 153 mesures de protection en trois groupes de mise en œuvre, de la cyberhygiène essentielle dont toute organisation a besoin à ce que prend en charge une équipe dotée d’experts en sécurité et de données réglementées. resysto évalue le groupe que vous choisissez, et lit les preuves de nombreuses mesures dans les outils déjà en place.',
      chart: 'Mesures de protection de chacun des 18 contrôles, par groupe de mise en œuvre qui les ajoute',
      controls: [
        { n: 1, name: 'Actifs de l’entreprise', ig: [2, 2, 1] },
        { n: 2, name: 'Actifs logiciels', ig: [3, 3, 1] },
        { n: 3, name: 'Protection des données', ig: [6, 6, 2] },
        { n: 4, name: 'Configuration sécurisée', ig: [7, 4, 1] },
        { n: 5, name: 'Gestion des comptes', ig: [4, 2, 0] },
        { n: 6, name: 'Contrôle d’accès', ig: [5, 2, 1] },
        { n: 7, name: 'Gestion des vulnérabilités', ig: [4, 3, 0] },
        { n: 8, name: 'Journaux d’audit', ig: [3, 8, 1] },
        { n: 9, name: 'Messagerie et navigateur', ig: [2, 4, 1] },
        { n: 10, name: 'Défenses contre les malwares', ig: [3, 4, 0] },
        { n: 11, name: 'Récupération des données', ig: [4, 1, 0] },
        { n: 12, name: 'Infrastructure réseau', ig: [1, 6, 1] },
        { n: 13, name: 'Surveillance du réseau', ig: [0, 6, 5] },
        { n: 14, name: 'Sensibilisation', ig: [8, 1, 0] },
        { n: 15, name: 'Prestataires de services', ig: [1, 3, 3] },
        { n: 16, name: 'Sécurité des applications', ig: [0, 11, 3] },
        { n: 17, name: 'Réponse aux incidents', ig: [3, 5, 1] },
        { n: 18, name: 'Tests d’intrusion', ig: [0, 3, 2] },
      ],
      groups: [
        { code: 'IG1', total: 56, text: 'La cyberhygiène essentielle : le socle que toute organisation devrait atteindre.' },
        { code: 'IG2', total: 130, text: 'Ajoute ce dont a besoin une organisation qui gère son propre SI et détient des données sensibles.' },
        { code: 'IG3', total: 153, text: 'Toutes les mesures de protection, pour les équipes dotées d’experts en sécurité et de données réglementées.' },
      ],
      tools: {
        title: 'Les mesures auxquelles vos outils répondent déjà.',
        lead: 'Les connecteurs tiennent les registres à jour, et les registres répondent aux mesures de protection. Un contrôle de posture en échec est un constat ; un contrôle réussi est une preuve.',
        rows: [
          { n: '1–2', name: 'Inventaires des actifs et des logiciels', logos: ['crowdstrike', 'sentinelone', 'ninjaone', 'fleet'] },
          { n: '4', name: 'Configuration sécurisée au regard des benchmarks CIS', logos: ['wazuh', 'microsoft365'] },
          { n: '5–6', name: 'Comptes, accès et authentification à plusieurs facteurs', logos: ['activedirectory', 'microsoft365', 'googleworkspace'] },
          { n: '7', name: 'Gestion continue des vulnérabilités', logos: ['tenable', 'qualys', 'rapid7'] },
          { n: '14', name: 'Formation de sensibilisation à la sécurité', logos: ['knowbe4'] },
          { n: '16', name: 'Sécurité des logiciels applicatifs', logos: ['github', 'sonarqube', 'snyk'] },
        ],
      },
      shotAlt: 'Évaluation CIS Controls v8.1 en cours : la liste des exigences, l’exigence ouverte, l’analyse par l’IA et le niveau de maturité',
    },

    cra: {
      meta: {
        title: 'Cyber Resilience Act · resysto',
        description: 'Le Cyber Resilience Act et le modèle de maturité de l’ENISA pour les PME, évalués exigence par exigence, avec les SBOM, les constats sur le code et les tests de sécurité de CyberDev comme preuves.',
      },
      kicker: 'Règlement (UE) 2024/2847',
      title: 'Sûr à la mise sur le marché, et pendant toute la période d’assistance.',
      lead: 'Le Cyber Resilience Act impose à tout fabricant d’un produit comportant des éléments numériques de le mettre sur le marché sans vulnérabilité exploitable connue, de traiter celles découvertes ensuite pendant toute la période d’assistance et de signaler celles qui sont activement exploitées. resysto intègre le règlement et le modèle de maturité de l’ENISA pour les PME, et lit les preuves dans les dépôts, les SBOM et les constats sur le code de CyberDev.',
      timeline: {
        label: 'Quand le Cyber Resilience Act s’applique',
        today: 'Aujourd’hui',
        steps: [
          { date: '2024-12-10', what: 'Entrée en vigueur' },
          { date: '2026-06-11', what: 'Application des règles sur les organismes notifiés' },
          { date: '2026-09-11', what: 'Application des obligations de signalement' },
          { date: '2027-12-11', what: 'Application de toutes les obligations' },
        ],
      },
      annex: {
        title: 'L’annexe I, en deux parties.',
        lead: 'Les exigences essentielles : ce que doit être le produit, et comment son fabricant traite les vulnérabilités. L’article 13 ajoute les obligations du fabricant, l’article 14 le signalement.',
        parts: [
          {
            name: 'Partie I · Propriétés du produit',
            items: [
              { ref: 'I.1', name: 'Une cybersécurité proportionnée aux risques' },
              { ref: 'I.2(a)', name: 'Aucune vulnérabilité exploitable connue' },
              { ref: 'I.2(b)', name: 'Une configuration sécurisée par défaut' },
              { ref: 'I.2(c)', name: 'Des vulnérabilités corrigeables par des mises à jour' },
              { ref: 'I.2(d)', name: 'Une protection contre l’accès non autorisé' },
              { ref: 'I.2(e)', name: 'La confidentialité des données' },
              { ref: 'I.2(f)', name: 'L’intégrité des données, des commandes, des programmes et de la configuration' },
              { ref: 'I.2(g)', name: 'La minimisation des données' },
              { ref: 'I.2(h)', name: 'La disponibilité des fonctions essentielles' },
              { ref: 'I.2(i)', name: 'Un impact limité sur les autres appareils et réseaux' },
              { ref: 'I.2(j)', name: 'Des surfaces d’attaque limitées' },
              { ref: 'I.2(k)', name: 'L’atténuation de l’exploitation' },
              { ref: 'I.2(l)', name: 'L’enregistrement et la surveillance des événements de sécurité' },
              { ref: 'I.2(m)', name: 'La suppression sécurisée des données et des paramètres' },
            ],
          },
          {
            name: 'Partie II · Gestion des vulnérabilités',
            items: [
              { ref: 'II.1', name: 'Composants documentés dans un SBOM' },
              { ref: 'II.2', name: 'Vulnérabilités corrigées sans délai' },
              { ref: 'II.3', name: 'Tests et examens de sécurité réguliers' },
              { ref: 'II.4', name: 'Vulnérabilités corrigées divulguées' },
              { ref: 'II.5', name: 'Une politique de divulgation coordonnée des vulnérabilités' },
              { ref: 'II.6', name: 'Informations sur les vulnérabilités partagées' },
              { ref: 'II.7', name: 'Mises à jour distribuées de manière sécurisée' },
              { ref: 'II.8', name: 'Mises à jour de sécurité gratuites et diffusées sans tarder' },
            ],
          },
        ],
      },
      map: {
        title: 'D’où viennent les preuves.',
        lead: 'Les exigences auxquelles resysto répond aujourd’hui à partir de ses registres, et le module dont chacune provient.',
        rows: [
          { ref: 'Art. 13(2)', name: 'Évaluation des risques de cybersécurité sur tout le cycle de vie du produit', where: ['cybergov:Risk management'] },
          { ref: 'I.2(a)', name: 'Aucune vulnérabilité exploitable connue à la mise sur le marché', where: ['cyberdev:Code findings', 'cyberops:Vulnerabilities'] },
          { ref: 'II.1', name: 'Composants et vulnérabilités documentés, avec une nomenclature logicielle (SBOM)', where: ['cyberdev:Code repositories'] },
          { ref: 'II.2', name: 'Vulnérabilités traitées et corrigées sans délai', where: ['cyberdev:Code findings', 'cybergov:Gaps and remediation roadmap'] },
          { ref: 'II.3', name: 'Tests et examens de sécurité réguliers', where: ['cyberdev:Code findings', 'cyberdev:Security policies'] },
          { ref: 'II.5', name: 'Une politique de divulgation coordonnée des vulnérabilités', where: ['cybergov:Documents'] },
          { ref: 'Art. 13(12–13)', name: 'Documentation technique et déclaration UE de conformité, conservées dix ans', where: ['cybergov:Documents'] },
        ],
      },
      next: {
        title: 'Prochaine étape de la feuille de route',
        text: 'La préparation au Cyber Resilience Act est en cours pour le premier semestre 2027 : le signalement prévu à l’article 14, applicable depuis le 11 septembre 2026, et le développement sécurisé avec des SBOM, construit sur CyberDev. D’ici là, un signalement est consigné sur son incident comme toute autre notification à une autorité.',
        link: 'Voir la feuille de route',
        href: '/roadmap/#phase-5',
      },
    },

    aiact: {
      meta: {
        title: 'AI Act · resysto',
        description: 'L’AI Act, le code de bonnes pratiques pour l’IA à usage général et l’ISO/IEC 42001, évalués exigence par exigence, avec les preuves tirées des registres que resysto tient déjà.',
      },
      kicker: 'Règlement (UE) 2024/1689',
      title: 'L’AI Act, selon le risque que porte chaque système.',
      lead: 'L’AI Act classe les systèmes d’IA par niveau de risque : certaines pratiques sont interdites, les systèmes à haut risque portent l’essentiel des obligations, d’autres sont soumis à des obligations de transparence, et les modèles à usage général ont leurs propres règles. resysto intègre le règlement, le code de bonnes pratiques pour l’IA à usage général et l’ISO/IEC 42001, la norme de système de management de l’IA.',
      tiersLabel: 'L’AI Act par niveau de risque, avec les exigences que la bibliothèque évalue pour chacun',
      tiers: [
        { name: 'Pratiques interdites', ref: 'Art. 5', text: 'Interdites depuis le 2 février 2025', n: 1 },
        { name: 'Systèmes d’IA à haut risque', ref: 'Art. 6–27, 47–49, 72–73', text: 'Gestion des risques, données, documentation, contrôle humain, conformité et enregistrement', n: 26 },
        { name: 'Transparence', ref: 'Art. 50', text: 'Les personnes sont informées lorsqu’elles interagissent avec un système d’IA ou un contenu généré par l’IA', n: 1 },
        { name: 'Risque minimal', ref: 'Art. 4', text: 'Aucune obligation propre au-delà de la maîtrise de l’IA que doivent tous les fournisseurs et déployeurs', n: 1 },
      ],
      gpai: { name: 'Modèles d’IA à usage général', ref: 'Art. 53–55', text: 'Obligations des fournisseurs de modèles, renforcées pour les modèles présentant un risque systémique', n: 3 },
      libraries: {
        title: 'Trois bibliothèques, un seul catalogue.',
        items: [
          { id: 'eu-ai-act-2024', text: 'Le règlement, limité au type de système : haut risque, transparence ou modèle à usage général.' },
          { id: 'eu-gpai-code-of-practice-2025', text: 'Transparence, droit d’auteur, et sûreté et sécurité pour les fournisseurs de modèles à usage général, le risque systémique à part.' },
          { id: 'int-iso-42001-2023', text: 'Le système de management de l’IA : 32 exigences des clauses et les 38 mesures de son annexe A.' },
        ],
      },
      map: {
        title: 'D’où viennent les preuves.',
        lead: 'Les articles auxquels resysto répond à partir des registres qu’il tient déjà, et le module dont chacun provient.',
        rows: [
          { ref: 'Art. 4', name: 'Maîtrise de l’IA du personnel et des personnes qui utilisent des systèmes d’IA', where: ['cybergov:People and training'] },
          { ref: 'Art. 9', name: 'Un système de gestion des risques sur tout le cycle de vie', where: ['cybergov:Risk management'] },
          { ref: 'Art. 10', name: 'Gouvernance des données d’entraînement, de validation et de test', where: ['cybergov:Privacy', 'cybergov:Assets'] },
          { ref: 'Art. 11, 18', name: 'Documentation technique, établie et conservée', where: ['cybergov:Documents'] },
          { ref: 'Art. 15', name: 'Exactitude, robustesse et cybersécurité', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: 'Art. 25', name: 'Responsabilités tout au long de la chaîne de valeur de l’IA', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 27', name: 'Analyse d’impact sur les droits fondamentaux, qui peut s’appuyer sur l’AIPD', where: ['cybergov:Privacy'] },
          { ref: 'Art. 73', name: 'Incidents graves signalés à l’autorité de surveillance du marché', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
    },

    gdpr: {
      meta: {
        title: 'RGPD · resysto',
        description: 'Le RGPD pour les responsables du traitement et les sous-traitants, avec le registre des activités de traitement, l’analyse d’impact sur les droits, les sous-traitants sous contrat et les violations notifiées dans les 72 heures.',
      },
      kicker: 'Règlement (UE) 2016/679',
      title: 'Les données personnelles, activité par activité.',
      lead: 'Le RGPD demande à un responsable du traitement de savoir ce qu’il traite, pourquoi, sur qui et avec qui, et de démontrer que le traitement est licite, nécessaire et sécurisé. resysto tient le registre des activités de traitement, mène l’analyse d’impact lorsqu’un examen préalable l’exige, et suit une violation jusqu’à sa notification dans les 72 heures.',
      record: {
        label: 'Une activité de traitement du registre, et les étapes qu’elle franchit avant d’être active',
        register: 'Registre des activités de traitement',
        name: 'Vidéosurveillance des locaux',
        fields: [
          { k: 'Rôle', v: 'Responsable du traitement' },
          { k: 'Finalités', v: 'Sécurité des personnes et des locaux' },
          { k: 'Personnes concernées', v: 'Salariés ; visiteurs' },
          { k: 'Données personnelles', v: 'Images' },
          { k: 'Destinataires', v: 'Prestataire de sécurité' },
          { k: 'Transferts', v: 'Aucun' },
          { k: 'Conservation', v: '72 heures' },
        ],
        stepsLabel: 'Avant d’être active',
        steps: ['Proposée', 'Examen préalable : analyse requise', 'Analyse d’impact sur les droits approuvée', 'Active'],
      },
      scope: {
        title: 'Responsable du traitement ou sous-traitant.',
        text: 'Une évaluation est limitée au rôle que joue l’organisation. Un sous-traitant répond à ce que le règlement demande aux sous-traitants ; un responsable du traitement répond à tout.',
        items: [
          { value: '42', label: 'exigences pour un responsable du traitement' },
          { value: '18', label: 'exigences pour un sous-traitant' },
        ],
      },
      map: {
        title: 'D’où viennent les preuves.',
        lead: 'Les articles qu’une autorité de contrôle lit en premier, et le module qui répond à chacun.',
        rows: [
          { ref: 'Art. 28', name: 'Sous-traitants liés par un contrat comportant les clauses requises', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 30', name: 'Registre des activités de traitement', where: ['cybergov:Privacy'] },
          { ref: 'Art. 32', name: 'Sécurité du traitement', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: 'Art. 33', name: 'Une violation de données à caractère personnel notifiée à l’autorité de contrôle dans les 72 heures', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 34', name: 'La violation communiquée aux personnes concernées', where: ['cyberops:Notifications to the authorities'] },
          { ref: 'Art. 35–36', name: 'Analyse d’impact relative à la protection des données et consultation préalable', where: ['cybergov:Privacy'] },
          { ref: 'Art. 37–39', name: 'Le délégué à la protection des données, désigné et consulté', where: ['cybergov:People and training', 'cybergov:Privacy'] },
          { ref: 'Art. 44–49', name: 'Transferts vers des pays tiers, chacun fondé sur une garantie identifiée', where: ['cybergov:Privacy'] },
        ],
      },
    },
  },

  roadmap: {
    meta: {
      title: 'Feuille de route · resysto',
      description: 'Ce que resysto a livré et ce qui vient ensuite : six phases, de la première application de gouvernance au Cyber Resilience Act, à l’agent IA et à ce que nous comptons explorer ensuite.',
    },
    kicker: 'Feuille de route',
    title: 'Ce qui est construit, et ce qui vient ensuite.',
    lead: 'resysto se construit par phases. Quatre sont terminées, la cinquième est en cours, et la sixième est un ensemble d’idées que nous testerons avec nos clients avant de nous engager.',
    chart: { label: 'Les six phases de la feuille de route, trimestre par trimestre', today: 'Aujourd’hui' },
    status: { done: 'Livrée', now: 'En cours', later: 'À l’étude' },
    /** The letter before a quarter's number on the chart. */
    quarter: 'T',
    phase: (n: number) => `Phase ${n}`,
    focus: 'Axes techniques',
    shipped: {
      title: 'Déjà livré.',
      lead: 'Les quatre premières phases, de la plus récente à la plus ancienne. Chacune est dans le produit aujourd’hui.',
    },
    note: { text: 'Les dates peuvent évoluer selon les demandes des clients. Chaque version est annoncée sur le blog.', link: 'Lire le blog', href: '/blog/' },
    phases: [
      {
        n: 1,
        when: 'T2–T3 2025',
        q: [0, 2],
        status: 'done',
        title: 'L’application de gouvernance',
        short: 'Gouvernance',
        text: 'La première application, vCISO, aujourd’hui CyberGov : gouvernance, actifs, outils et posture de sécurité, avec les documents qui les étayent.',
        items: [
          { name: 'L’application vCISO', text: 'Gouvernance, actifs, outils et posture de sécurité, dans l’application aujourd’hui appelée CyberGov.', href: '/features/cybergov/' },
          { name: 'Gestion documentaire', text: 'Un référentiel documentaire avec indexation sémantique, des modèles adoptés depuis le hub MSSP et des documents liés aux contrôles comme preuves.' },
          { name: 'Prise en main et manuel', text: 'Le parcours de prise en main et la documentation de la plateforme.' },
        ],
        focus: ['L’architecture modulaire de la première application', 'Un stockage documentaire avec recherche sémantique'],
      },
      {
        n: 2,
        when: 'T4 2025',
        q: [2, 3],
        status: 'done',
        title: 'MSSP et gestion des incidents',
        short: 'MSSP et incidents',
        text: 'Le hub pour les fournisseurs de services managés, et la gestion des incidents avec ses workflows.',
        items: [
          { name: 'Accès multi-tenant pour les MSSP', text: 'Une console depuis laquelle un fournisseur de services managés gère les tenants de ses clients.', href: '/partners/' },
          { name: 'Gestion des incidents', text: 'Le traitement des incidents avec ses workflows et son automatisation, aujourd’hui intégré à CyberOps.', href: '/features/cyberops/' },
        ],
        focus: ['Architecture multi-tenant', 'Automatisation des workflows'],
      },
      {
        n: 3,
        when: 'T1–T2 2026',
        q: [3, 5],
        status: 'done',
        title: 'Connecteurs, IA et reporting',
        short: 'Connecteurs et IA',
        text: 'Les premiers connecteurs vers les outils en place, des services d’IA sur les données de la plateforme, le reporting et les contrôles qu’attend une grande entreprise.',
        items: [
          { name: 'Graphe de connaissances', text: 'Un GraphRAG sur les données de la plateforme, pour que l’assistance s’appuie sur le contexte de chaque organisation.' },
          { name: 'Assistant IA', text: 'Recommandations et automatisation, comme une première passe sur une évaluation de sécurité ou un questionnaire fournisseur, qu’une personne confirme.' },
          { name: 'Connecteurs', text: 'Dix au lancement, entre outils de sécurité et CMDB. La famille compte depuis 34 connecteurs, avec des collecteurs sur site.', href: '/features/platform-services/' },
          { name: 'Reporting', text: 'Des analyses de la posture, des écarts et des plans de remédiation, avec des exports pour chaque tenant.' },
          { name: 'Contrôles pour les grandes entreprises', text: 'Une gestion des rôles plus fine et une piste d’audit.' },
        ],
        focus: ['Des API pour les intégrations tierces', 'Sécurité et conformité au niveau des grandes entreprises'],
      },
      {
        n: 4,
        when: 'T3–T4 2026',
        q: [5, 7],
        status: 'done',
        title: 'Réglementations, risques et trois nouvelles applications',
        short: 'Réglementations et trois applications',
        text: 'La couverture réglementaire européenne, la gouvernance des identités et des risques, et trois nouvelles applications : CyberOps, CyberBoard et CyberDev.',
        items: [
          { name: 'CyberOps', text: 'Les opérations de sécurité dans une seule application : vulnérabilités, bulletins de sécurité, configurations de référence, flux réseau et gestion des incidents.', href: '/features/cyberops/' },
          { name: 'CyberBoard', text: 'Pour la direction générale et le conseil : un tableau de bord, la formation du conseil, les incidents en cours et un rapport périodique en PDF.', href: '/features/cyberboard/' },
          { name: 'CyberDev', text: 'La première version pour le développement sécurisé : dépôts de code avec SBOM, tri des constats d’analyse du code issus de SARIF, GitHub, SonarQube, Snyk et DefectDojo, et politiques de sécurité comptées comme preuves.', href: '/features/cyberdev/' },
          { name: 'Identités et accès', text: 'Identités, recertification des accès, risque lié aux identités et chemins d’accès distant, lus depuis Microsoft 365, Google Workspace et Active Directory.' },
          { name: 'Gestion des risques', text: 'Tables de référence d’impact, analyse d’impact sur l’activité, registre des menaces, registre des risques cyber avec plans de traitement, tests de continuité, assurance et registre des exceptions.' },
          { name: 'Gestion des incidents', text: 'Le test d’importance NIS 2, les exercices sur table, les retours d’expérience et les notifications aux autorités de chaque pays.' },
          { name: 'Cycle de vie documentaire', text: 'Une approbation liée à la révision exacte, avec des documents lus sur place depuis SharePoint, OneDrive, Google Drive, Dropbox, S3 et WebDAV.' },
          { name: 'Calendrier de conformité', text: 'Échéances, revues périodiques et rappels dans une seule vue.' },
          { name: 'Davantage de preuves issues des outils en place', text: '34 connecteurs et collecteurs sur site, avec contrôles de posture, configurations de référence et contrôles d’immuabilité des sauvegardes.' },
          { name: 'Serveur MCP et jetons d’API', text: 'Les agents IA travaillent dans resysto via un serveur MCP, avec des jetons d’API qui portent les droits de l’utilisateur qui les a émis.', href: '/ai-integrations/' },
          { name: 'Langues et bibliothèques', text: 'L’application en espagnol et en français en plus de l’italien et de l’anglais, et 88 bibliothèques réglementaires : NIS 2 partout où elle a été transposée, DORA, RGPD, AI Act, Data Act, CRA, ISO 22301, ISO 42001 et IEC 62443.', href: '/frameworks/' },
        ],
        focus: ['Des modèles métier réutilisés d’un référentiel réglementaire à l’autre', 'Une famille de 34 connecteurs, avec des collecteurs sur site pour les réseaux que le cloud ne peut pas atteindre', 'Un seul modèle de droits pour les personnes, les jetons d’API et les agents IA'],
      },
      {
        n: 5,
        when: 'T1–T2 2027',
        q: [7, 9],
        status: 'now',
        title: 'Le Cyber Resilience Act, un agent IA et davantage de profondeur opérationnelle.',
        short: 'CRA et agent IA',
        text: 'La préparation au Cyber Resilience Act, un agent IA à côté de chaque page, et une couverture plus approfondie des changements, des vulnérabilités, de la détection et des fournisseurs.',
        items: [
          { name: 'Cyber Resilience Act', text: 'Les obligations de signalement, applicables depuis septembre 2026, et le développement sécurisé avec des SBOM, construit sur CyberDev, avant la pleine application le 11 décembre 2027.', href: '/frameworks/cra/' },
          { name: 'Panneau d’agent IA', text: 'Un assistant à côté de chaque page, qui sait ce que vous regardez, avec des conversations que vous pouvez reprendre.' },
          { name: 'SSO d’entreprise', text: 'La connexion via le fournisseur d’identité du client.' },
          { name: 'Changements et configuration', text: 'Un registre des changements, les dérives de configuration par rapport aux configurations de référence approuvées, et les systèmes en fin de support.' },
          { name: 'Priorisation des vulnérabilités', text: 'Une priorité fondée sur l’exploitabilité, l’exposition et la criticité des actifs, avec des SLA de remédiation.' },
          { name: 'Couverture de détection', text: 'Le plan de surveillance, la couverture des sources de journaux et la posture du SIEM, sans ingérer les journaux eux-mêmes.' },
          { name: 'Clés et certificats', text: 'Un inventaire des clés et des certificats, avec des preuves de chiffrement sur les actifs et les flux réseau.' },
          { name: 'Cycle de vie des fournisseurs', text: 'Due diligence, intégration et sortie, et une vue claire de la manière dont chaque fournisseur accède à vos systèmes.' },
          { name: 'Davantage de connecteurs', text: 'De nouvelles sources de preuves, comme Cloudflare, les passerelles web sécurisées et le filtrage DNS.' },
          { name: 'Canaux de messagerie', text: 'Notifications et collaboration via Microsoft Teams, Slack et Matrix.' },
        ],
        focus: ['Une IA agentique sur le même modèle de droits que les personnes', 'Des modèles métier réutilisés d’un référentiel à l’autre'],
      },
      {
        n: 6,
        when: 'À partir du S2 2027',
        q: [9, 11],
        status: 'later',
        title: 'Des idées que nous testerons d’abord.',
        short: 'À l’étude',
        text: 'Ce que nous comptons explorer et valider avec nos clients avant d’en faire un engagement.',
        items: [
          { name: 'Une gouvernance guidée par la threat intelligence' },
          { name: 'Une gestion des incidents pilotée par l’IA générative' },
          { name: 'Une analyse continue de la surface d’attaque' },
          { name: 'Davantage d’intégrations avec des outils externes' },
          { name: 'Des compétences et des workflows d’IA agentique' },
          { name: 'Une architecture multi-agents' },
          { name: 'Des modules de conformité pour des secteurs spécifiques' },
        ],
        focus: [],
      },
    ],
    final: {
      title: 'Dites-nous ce qui compte pour vous.',
      text: 'Partagez vos priorités et aidez-nous à décider de ce que resysto construira ensuite.',
      cta: 'Réserver une démo',
      secondary: 'Nous écrire',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  connectors: {
    endpoint: 'Postes de travail et EDR',
    vulnerabilities: 'Gestion des vulnérabilités',
    network: 'Réseau et détection',
    identity: 'Identité et cloud',
    itsm: 'CMDB et ITSM',
    code: 'Code',
    awareness: 'Sensibilisation',
    storage: 'Immuabilité des sauvegardes',
    documents: 'Sources documentaires',
  },

  enterprise: {
    meta: {
      title: 'Pour les grandes entreprises et les groupes · resysto',
      description: 'resysto pour la gouvernance de la sécurité d’une grande organisation ou d’un groupe de sociétés : une posture mesurée de la même façon dans chaque société, des écarts transformés en un seul programme, et les fournisseurs, les KPI et le reporting au conseil sur les mêmes données.',
    },
    kicker: 'Pour les grandes entreprises et les groupes',
    title: 'La gouvernance de la sécurité de tout un groupe, sur un même socle de données.',
    lead: 'Pour le bureau du RSSI qui mesure, améliore et rend compte de la sécurité de nombreuses sociétés. resysto transforme les activités qui vivent dans des tableurs, des e-mails et des réunions en un seul cycle continu. L’IA fait la première passe, l’équipe décide.',
    cta: 'Réserver une démo',
    secondary: 'Lire l’étude de cas',
    secondaryHref: '#case',

    activities: {
      label: 'Six activités, un seul cycle',
      title: 'Du processus manuel à la plateforme.',
      lead: 'Chaque activité transmet son résultat à la suivante : l’évaluation fait apparaître les écarts, les écarts deviennent le programme, le programme et la posture remontent au conseil. Rien ne repart de zéro au cycle suivant.',
      today: 'Aujourd’hui',
      with: 'Avec resysto',
      items: [
        {
          name: 'Évaluation de la posture',
          today: 'Des tableurs NIST CSF et CIS remplis exigence par exigence dans chaque société, des notes attribuées à la main puis réconciliées entre les deux. L’évaluation est dépassée dès sa clôture.',
          with: 'L’IA renseigne chaque exigence à partir des documents et des données des outils, en citant la page ; l’analyste confirme. Une seule échelle de maturité pour le groupe, et une réponse se reporte sur les exigences équivalentes des autres référentiels. Un document révisé signale les exigences qui s’appuient sur lui.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Documents' }],
        },
        {
          name: 'Programme de sécurité',
          today: 'Les exigences sous le seuil recopiées depuis l’évaluation, les doublons fusionnés à la main, le plan de remédiation rédigé sous Word et son avancement reconstitué à partir des comptes rendus.',
          with: 'Un écart s’ouvre sur chaque exigence sous le seuil, un seul par lacune quel que soit le nombre de référentiels. Les remédiations sont regroupées en projets avec responsables, dépendances et tableau de suivi, et un écart se clôt quand son travail est terminé.',
          modules: [{ app: 'cybergov', name: 'Gaps and remediation roadmap' }],
        },
        {
          name: 'Conformité',
          today: 'Une matrice de conformité par réglementation, et les mêmes preuves rassemblées à nouveau pour chaque audit et chaque autorité.',
          with: 'Chaque bibliothèque est rattachée à un seul catalogue d’exigences et de contrôles : une preuve recueillie une fois sert à NIS 2, ISO 27001, NIST CSF et CIS. L’espace de travail NIS 2 prépare les déclarations à partir des mêmes registres.',
          modules: [{ app: 'platform-services', name: 'Regulatory libraries' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Risque de la chaîne d’approvisionnement',
          today: 'Une liste de fournisseurs tenue dans un tableur, une criticité jugée selon le type de fourniture plutôt que selon ce qu’elle touche, des questionnaires envoyés par e-mail.',
          with: 'Un seul registre partagé avec NIS 2, un risque noté sur cinq critères, un graphe des services et des clients que touche chaque fournisseur, des campagnes de vérification et les clauses contractuelles qu’appelle son risque.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'KPI de sécurité',
          today: 'Des chiffres extraits à la main de chaque console et normalisés dans des tableurs, à part de l’évaluation. Chaque nouvel indicateur demandé par le conseil implique une nouvelle extraction.',
          with: 'Les connecteurs lisent les outils selon un calendrier. Contrôles de posture et vulnérabilités se placent à côté des exigences qu’ils concernent : la pratique se mesure à côté de la politique, et les données s’exportent vers les outils de BI déjà en place.',
          modules: [{ app: 'platform-services', name: 'Connectors' }, { app: 'cyberops', name: 'Posture checks' }, { app: 'cyberops', name: 'Vulnerabilities' }],
        },
        {
          name: 'Reporting à la direction',
          today: 'Des slides construites à la main pour chaque conseil, avec des chiffres déjà dépassés au moment où ils sont présentés. Approbations et formations tracées dans des procès-verbaux et des e-mails.',
          with: 'Un tableau de bord du conseil toujours à jour, pour une société ou tout le groupe, et un rapport périodique prêt à remettre. Approbations des plans, formation du conseil et points sur les incidents dont il a pris connaissance sont conservés comme preuves.',
          modules: [{ app: 'cyberboard', name: 'Dashboard' }, { app: 'cyberboard', name: 'Periodic report' }, { app: 'cyberboard', name: 'Board training' }],
        },
      ],
    },

    case: {
      label: 'Étude de cas',
      title: 'L’équipe de gouvernance d’un groupe, activité par activité.',
      when: 'Preuve de concept · novembre 2026',
      context: 'Un groupe italien de sociétés de services numériques réglementés, dont plusieurs entrent dans le champ de NIS 2. Sa fonction Cyber Security Governance mesure et rend compte de la posture de chaque société à travers six activités, menées jusqu’ici avec des tableurs, des e-mails et des réunions. Lors d’une preuve de concept sur le tenant du groupe, chaque activité a été mise en regard des modules qui remplacent ses étapes manuelles.',
      facts: [
        { value: '106/106', label: 'exigences NIST CSF 2.0 évaluées, chaque réponse marquée IA, Humain ou Dérivée' },
        { value: '116/116', label: 'mesures de base NIS 2 de l’ACN italienne évaluées, pour une entité essentielle' },
        { value: '6', label: 'activités de gouvernance mises en regard des modules qui remplacent leurs étapes manuelles' },
      ],
      findings: {
        title: 'Ce qu’a montré la preuve de concept',
        items: [
          { name: 'Posture', text: 'L’IA a prérempli les exigences avec des notes sur les données de la plateforme et les documents, en citant la page de la politique sur laquelle elle s’appuyait. Les réponses données sur les mesures NIS 2 se sont reportées sur les exigences NIST CSF correspondantes, avec ce qu’elles couvrent et ce qu’elles laissent de côté.' },
          { name: 'Programme', text: 'Les écarts sont issus de l’évaluation, avec des propositions de fusion des doublons. Les remédiations ont été regroupées en projets par domaine de sécurité, et une même remédiation pouvait servir à la fois des écarts relevant des mesures de l’ACN, de CIS et du NIST CSF.' },
          { name: 'Chaîne d’approvisionnement', text: 'Le registre des fournisseurs d’une société entière a été importé une fois, et les mêmes enregistrements servent aux risques tiers et à la déclaration des fournisseurs pertinents NIS 2.' },
          { name: 'Conseil', text: 'Le tableau de bord du conseil a montré les écarts ouverts par gravité et la posture de chaque référentiel et de chaque société, lus dans les enregistrements sur lesquels travaille l’équipe.' },
        ],
      },
      next: {
        title: 'La suite',
        items: [
          'Connecter les outils de sécurité, pour que contrôles de posture et vulnérabilités mesurent la pratique à côté de la politique',
          'Évaluer les fournisseurs déjà présents dans le registre, les plus critiques en premier',
          'Valoriser les scénarios de risque, pour que le conseil voie ses principaux risques au regard du seuil',
          'Planifier la formation que les organes de direction doivent suivre au titre de NIS 2',
        ],
      },
      outcome: 'D’une équipe qui collecte et consolide des données à une équipe qui analyse, décide et pilote le groupe.',
    },

    levers: {
      label: 'Ce qui change pour l’équipe',
      title: 'Plus rapide, et plus facile à défendre.',
      items: [
        { name: 'Rapidité', text: 'L’IA fait la première passe sur les documents et les données, et l’équipe valide. Écarts et remédiations sortent de l’évaluation, le rapport du travail quotidien.' },
        { name: 'Des réponses défendables', text: 'Chaque réponse cite sa preuve, jusqu’au passage, et indique si elle vient de l’IA, d’une personne ou d’un autre référentiel. Une seule échelle de maturité et un seul seuil d’écart pour tout le groupe.' },
        { name: 'Une vue unique du groupe', text: 'Posture, écarts, plans, fournisseurs et incidents de chaque société au même endroit, et une vue pour le conseil qui consigne la responsabilité de la direction générale.' },
        { name: 'Passage à l’échelle et réutilisation', text: 'Une même preuve sert plusieurs régimes, un seul registre des fournisseurs sert NIS 2, les risques et les contrats. Nouvelles sociétés et nouvelles règles s’ajoutent sans tout recommencer.' },
      ],
    },

    final: {
      title: 'Découvrez resysto sur les référentiels de votre groupe.',
      text: 'Réservez une séance avec notre équipe sur des données de démonstration, ou lancez un essai avec les sociétés et les outils dont vous disposez déjà.',
      cta: 'Réserver une démo',
      secondary: 'Nous écrire',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  smb: {
    meta: {
      title: 'Pour les PME · resysto',
      description: 'resysto pour les entreprises sans équipe sécurité : connectez les outils que vous utilisez déjà, laissez l’IA faire la première évaluation NIS 2 ou ISO 27001, et gardez échéances, fournisseurs, incidents et formation du conseil au même endroit.',
    },
    kicker: 'Pour les PME',
    title: 'La gouvernance de la sécurité sans RSSI à temps plein.',
    lead: 'Pour le responsable informatique, le consultant ou le dirigeant qui répond de la sécurité dans une entreprise sans équipe sécurité. resysto part de ce que disent déjà vos outils et vos documents, réalise la première évaluation et suit ce que NIS 2 vous demande et pour quand.',
    cta: 'Réserver une démo',
    secondary: 'Comment démarrer',
    secondaryHref: '#start',

    start: {
      label: 'Trois étapes vers un premier état des lieux',
      title: 'Partez de ce que vous utilisez déjà.',
      lead: 'Pas de questionnaire à remplir à partir d’une page blanche. Les connecteurs et vos documents donnent à l’IA de quoi lire, et vous vérifiez ce qu’elle a trouvé.',
      steps: [
        { name: 'Connectez vos outils', text: 'Les identités depuis Microsoft 365 ou Google Workspace, les postes depuis l’EDR ou le RMM que vous utilisez, les politiques lues sur place dans SharePoint, OneDrive ou Google Drive. Les connexions s’exécutent selon un calendrier : l’état des lieux reste à jour sans exports.' },
        { name: 'Laissez l’IA faire la première évaluation', text: 'Un clic remplit une évaluation NIS 2 ou ISO 27001 à partir de vos documents et des données de vos outils. Chaque réponse dit ce que montrent les outils et ce que disent les documents, page citée. Vous la confirmez ou la corrigez, et une réponse confirmée se reporte sur la même exigence dans les autres référentiels.' },
        { name: 'Traitez la liste', text: 'Un écart s’ouvre sur chaque exigence sous le seuil, un seul par lacune même quand plusieurs référentiels demandent la même chose. La gravité augmente quand un actif critique est concerné : vous savez quoi corriger en premier. Chaque remédiation a un responsable : une personne de l’entreprise, un fournisseur ou votre prestataire.' },
      ],
      tools: 'Quelques-uns des outils qu’il lit',
    },

    duties: {
      label: 'Ce que demande NIS 2',
      title: 'Chaque obligation a sa place.',
      lead: 'NIS 2 concerne les entreprises de taille moyenne des secteurs qu’elle couvre, et rend leur direction responsable de la sécurité. Voici où chaque obligation est tenue, pour que rien ne dépende de la mémoire d’une seule personne.',
      items: [
        {
          name: 'Savoir ce que vous avez',
          text: 'Postes, logiciels, données et services, renseignés par les connecteurs et les documents plutôt que saisis à la main. Le risque lié aux identités montre les comptes qui n’ont pas l’authentification dont ils ont besoin.',
          modules: [{ app: 'cybergov', name: 'Assets' }, { app: 'cybergov', name: 'Identities and remote access' }],
        },
        {
          name: 'Appliquer les mesures de base',
          text: 'Le texte NIS 2 de votre État membre sous forme d’évaluation, mesures de l’ACN italienne comprises. Pour l’Italie, l’espace de travail Conformité prépare les déclarations à l’ACN à partir des mêmes registres.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Tenir les échéances',
          text: 'Les trois fenêtres annuelles de déclaration à l’ACN figurent dans le catalogue du calendrier, prêtes à être adoptées. Revues des politiques, dates de remédiation et renouvellements de formation se placent sur le même axe temporel, et le responsable de chaque obligation reçoit un e-mail avant l’échéance.',
          modules: [{ app: 'cybergov', name: 'Compliance calendar' }],
        },
        {
          name: 'Contrôler vos fournisseurs',
          text: 'Un seul registre des fournisseurs, noté sur cinq critères et partagé avec la déclaration des fournisseurs pertinents NIS 2, avec les clauses de sécurité que chaque contrat devrait contenir.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'Signaler un incident à temps',
          text: 'Le test d’importance NIS 2 arrive prérempli avec une décision motivée et ses délais, 24 heures pour l’alerte précoce et 72 pour la notification, et l’incident propose l’autorité à notifier.',
          modules: [{ app: 'cyberops', name: 'Incident tracker' }, { app: 'cyberops', name: 'Notifications to the authorities' }],
        },
        {
          name: 'Former la direction, et le prouver',
          text: 'Les membres du conseil suivent dans CyberBoard la formation que NIS 2 leur impose, et chaque réalisation est versée au registre des formations. La sensibilisation du personnel peut être importée depuis KnowBe4, et chaque rapport périodique généré est conservé comme preuve que le conseil a été informé.',
          modules: [{ app: 'cyberboard', name: 'Board training' }, { app: 'cybergov', name: 'People and training' }, { app: 'cyberboard', name: 'Periodic report' }],
        },
      ],
    },

    provider: {
      label: 'Avec votre prestataire',
      title: 'Votre prestataire informatique peut l’exploiter avec vous.',
      lead: 'Beaucoup d’entreprises sans équipe sécurité s’appuient déjà sur un MSP, un MSSP ou un consultant. Ils peuvent exploiter resysto pour vous depuis leur hub, avec vos données séparées de celles de leurs autres clients.',
      items: [
        { name: 'Du travail qui leur est confié', text: 'Une remédiation peut être confiée à votre prestataire : ce qu’il vous doit figure sur le même tableau que ce que doivent vos équipes.' },
        { name: 'Leur catalogue dans la plateforme', text: 'La marketplace présente les outils et les services que propose votre prestataire. Vous demandez un devis depuis la plateforme, et chaque prix proposé reste consigné.' },
        { name: 'Des modèles déjà rédigés', text: 'Les prestataires partagent modèles de documents, bibliothèques et échelles entre leurs clients : vous ne partez pas d’une page blanche.' },
      ],
      link: 'Trouver un partenaire',
      href: '/partners/',
    },

    final: {
      title: 'Découvrez resysto sur une entreprise de votre taille.',
      text: 'Réservez une séance avec notre équipe sur des données de démonstration, ou lancez un essai et connectez les outils dont vous disposez déjà.',
      cta: 'Réserver une démo',
      secondary: 'Nous écrire',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  app: {
    cybergov: {
      map: 'Tous les modules, par domaine',
    },
    cyberops: {
      clock: {
        title: 'Le compte à rebours que déclenche NIS 2',
        text: 'Dès qu’un incident est jugé important, la directive fixe ces délais. CyberOps les calcule à partir de la décision sur l’importance et suit chaque notification due.',
        steps: [
          { at: '0', what: 'Connaissance de l’incident' },
          { at: '24 h', what: 'Alerte précoce' },
          { at: '72 h', what: 'Notification d’incident' },
          { at: '+1 mois', what: 'Rapport final, un mois après la notification' },
        ],
      },
    },
    cyberboard: {
      reads: 'Lit',
      writes: 'Renvoie',
      board: 'Le conseil',
      fromGov: 'Posture, écarts et avancement de la remédiation',
      fromOps: 'Les incidents et les points rédigés pour le conseil',
      back: ['Points sur les incidents pris en compte', 'Formations du conseil suivies'],
    },
    cyberdev: {
      sources: 'Importé depuis',
      sarif: 'tout fichier SARIF',
      flow: [
        'Une seule file pour les constats d’analyse statique, de détection de secrets et d’infrastructure as code',
        'La décision prise sur chaque constat survit à l’analyse suivante',
        'Des politiques de sécurité évaluées pour chaque organisation',
        'Chaque verdict est un contrôle de posture, preuve pour les mesures de sécurité dans CyberGov',
      ],
    },
    platform: {
      groups: {
        'Integrations': { value: '34', text: 'connecteurs vers les outils déjà en place, et des collecteurs dans votre réseau' },
        'Artificial intelligence': { value: 'Italie', text: 'des modèles ouverts sur nos propres serveurs. L’IA propose, une personne décide.' },
        'Openness': { value: 'MCP', text: 'et une API pour Claude, Codex, Cursor et vos scripts, avec vos propres droits' },
        'Content': { value: '80+', text: 'bibliothèques réglementaires sur un seul catalogue, en quatre langues' },
      },
      collector: {
        inside: 'Réseau du client',
        sources: ['Active Directory', 'Équipement interne'],
        probe: 'Collecteur',
        out: 'Sortant uniquement',
        no: 'Aucun port entrant, aucun VPN',
      },
      italy: 'Des modèles ouverts sur nos propres serveurs en Italie',
      human: 'L’IA propose, une personne décide',
      agents: ['Claude', 'Codex', 'Cursor'],
      token: 'MCP ou API, avec un jeton',
      grants: ['Les droits propres du compte', 'Des résultats paginés', 'Des limites d’utilisation', 'Un journal de chaque appel'],
      libraries: '80+',
      languages: ['Aa', 'Αα', 'Яя', '文字', 'أب'],
      graph: {
        label: 'Un exemple de graphe de connaissances : les fournisseurs, actifs, services, personnes, contrôles, exigences, documents et incidents d’une organisation, et leurs liens',
        ask: 'Demander',
        hint: 'Survolez un nœud pour voir à quoi il est relié.',
        types: {
          supplier: 'Fournisseur',
          asset: 'Actif',
          service: 'Service métier',
          person: 'Personne',
          control: 'Contrôle',
          requirement: 'Exigence',
          document: 'Document',
          incident: 'Incident',
          vulnerability: 'Vulnérabilité',
          gap: 'Écart',
        },
        nodes: {
          cloudhost: 'Cloudhost',
          contract: 'Contrat d’hébergement',
          payrollsaas: 'SaaS de paie',
          soc: 'SOC managé',
          cve: 'CVE critique',
          web: 'web-prod-01',
          db: 'db-orders',
          vault: 'Coffre de sauvegarde',
          laptops: '142 portables',
          payroll: 'Paie',
          phishing: 'Phishing, 12 déc.',
          shop: 'Boutique en ligne',
          ad: 'Active Directory',
          mail: 'Boîtes mail',
          itm: 'Responsable informatique',
          supplierc: 'Revue des fournisseurs',
          email: 'Messagerie',
          cfo: 'DAF',
          backupc: 'Sauvegarde et restauration',
          mfa: 'MFA',
          gap: 'Restaurations jamais testées',
          policy: 'Politique de sauvegarde.pdf',
          r21d: 'NIS 2 · 21(2)(d)',
          r21c: 'NIS 2 · 21(2)(c)',
          a813: 'ISO 27001 · A.8.13',
          a85: 'ISO 27001 · A.8.5',
        },
        queries: [
          { q: 'Si Cloudhost tombe, qu’est-ce qui s’arrête ?', a: ['La boutique en ligne s’arrête', 'Les sauvegardes sont chez le même fournisseur', 'L’article 21(2)(c) de NIS 2 est menacé'] },
          { q: 'Qu’est-ce qui prouve l’ISO 27001 A.8.13 ?', a: ['Politique de sauvegarde.pdf, page 4', 'Le contrôle d’immuabilité du coffre de sauvegarde', 'Encore ouvert : restaurations jamais testées'] },
          { q: 'Qu’a touché l’incident de phishing ?', a: ['Signalé par le SOC managé', 'La boîte mail du DAF', 'La MFA, pour l’ISO 27001 A.8.5'] },
        ],
      },
    },
  },
  about: {
    meta: {
      title: 'À propos · resysto',
      description: 'Pourquoi nous avons créé resysto, et l’entreprise qui le porte : Agorà Security, société de cybersécurité basée à Vicence, en Italie.',
    },
    kicker: 'À propos',
    title: 'Pourquoi nous avons créé resysto.',
    lead: 'Pour faire passer les organisations d’une sécurité au coup par coup à un véritable programme de sécurité : structuré, mesurable et à la portée des organisations de toutes tailles.',
    card: {
      label: 'L’entreprise',
      name: 'Agorà Security S.r.l.',
      address: 'Viale Sant’Agostino 136, 36100 Vicenza, Italie',
      facts: [
        { label: 'Certifications', value: 'ISO/IEC 27001, ISO/IEC 27017, ISO 9001' },
        { label: 'Conçu et hébergé', value: 'En Europe, de l’application web aux serveurs d’IA' },
        { label: 'TVA', value: 'IT04450760246' },
      ],
    },
    story: {
      title: 'Gérer la sécurité ne devrait pas exiger un gros budget.',
      text: [
        'resysto est né pour aider les organisations à passer d’une sécurité au coup par coup à une approche programmatique. Bien gérer la cybersécurité ne devrait exiger ni un gros budget ni une équipe de spécialistes : cela devrait être structuré, mesurable et à la portée des organisations de toutes tailles.',
        'Cela veut dire de l’automatisation là où le travail se répète, des processus clairs là où les personnes décident, et des preuves derrière chaque réponse.',
      ],
    },
    mark: {
      title: 'Le nom et le logo.',
      lead: 'Chaque partie de resysto a un sens : le nom et le logo racontent la même histoire.',
      name: [
        { part: 'res', text: 'De resilient (résilient) : une sécurité qui plie sans rompre.' },
        { part: 'y', text: 'Pour cyber : le domaine numérique que nous défendons.' },
        { part: 'sto', text: 'De estote parati, la devise scoute « soyez prêts » : la préparation dès la conception.' },
      ],
      symbol: [
        { name: 'L’hexagone', text: 'Protection et structure : une cellule de sécurité, auditable par conception.' },
        { name: 'Le y courbe', text: 'Le cyber : la lettre au cœur de resysto.' },
        { name: 'Des bras levés', text: 'Préparation et résilience : être prêt, se relever et viser plus haut.' },
        { name: 'Droit et courbe', text: 'La rigueur de l’hexagone rencontre le trait humain et organique du y.' },
      ],
    },
    approach: {
      title: 'Notre façon de travailler',
      items: [
        { name: 'Les personnes', text: 'Des outils qui épaulent les équipes sécurité plutôt que de les remplacer.' },
        { name: 'Les processus', text: 'Des cadres structurés qui s’adaptent à votre organisation.' },
        { name: 'La technologie', text: 'Une plateforme conçue pour se connecter aux outils que vous utilisez déjà et pour automatiser le travail.' },
      ],
    },
    contact: {
      title: 'Nous contacter',
      items: [
        { name: 'Questions et assistance', email: 'support@resysto.io' },
        { name: 'Partenariats', email: 'partners@resysto.io' },
      ],
    },
  },

  access: {
    meta: {
      title: 'Réserver une démo ou demander un essai · resysto',
      description: 'Découvrez resysto en action : réservez une démo guidée avec notre équipe, ou demandez un tenant d’essai pour évaluer la plateforme sur votre propre organisation.',
    },
    kicker: 'Réserver une démo',
    title: 'Réservez une démo ou demandez un essai.',
    lead: 'resysto est aujourd’hui en production chez des organisations et des prestataires de services. Réservez une démo guidée pour le voir sur des données réalistes, ou demandez un tenant d’essai pour l’évaluer sur votre propre organisation.',
    cta: 'Demander une démo ou un essai',
    secondary: 'Nous écrire',
    secondaryHref: 'mailto:support@resysto.io',
    steps: {
      label: 'La suite',
      items: [
        { title: 'Dites-nous ce dont vous avez besoin', text: 'Quelques mots sur votre organisation et ce que vous souhaitez voir.' },
        { title: 'Nous revenons vers vous', text: 'Notre équipe vous écrit pour organiser la séance ou l’essai.' },
        { title: 'Une démo ou un essai', text: 'Une visite guidée sur des données réalistes, ou un tenant d’essai rien qu’à vous.' },
      ],
    },
    see: {
      title: 'Ce que vous verrez',
      lead: 'Une plateforme avec quatre applications pour votre propre organisation, et un hub pour les prestataires de services qui gèrent plusieurs clients.',
      consoles: [
        {
          name: 'Plateforme resysto',
          for: 'Pour les organisations, leur conseil, leurs équipes sécurité et informatique, et leurs équipes de développement.',
          items: [
            ['CyberBoard', 'Tableau de bord du conseil, formation du conseil, incidents en cours et rapport périodique en PDF'],
            ['CyberGov', 'Actifs, identités et documents dans un seul registre'],
            ['CyberGov', 'Évaluations de posture remplies par l’IA, avec document et page cités'],
            ['CyberGov', 'Écarts et feuille de route de remédiation, risques avec BIA, continuité, tiers et protection des données'],
            ['CyberOps', 'Vulnérabilités, bulletins de sécurité, configurations de référence, contrôles de posture et flux réseau'],
            ['CyberOps', 'Incidents avec le test d’importance NIS 2 et les notifications aux autorités'],
            ['CyberDev', 'Dépôts avec leur SBOM, constats sur le code et politiques de sécurité'],
            ['Plateforme', '34 connecteurs et collecteurs sur site qui lisent vos outils'],
            ['Plateforme', 'Plus de 80 bibliothèques réglementaires, dont NIS 2, ISO 27001, NIST CSF 2.0, DORA et l’AI Act'],
          ],
        },
        {
          name: 'Hub MSSP',
          for: 'Pour les fournisseurs de services managés, les MSSP et les cabinets de conseil qui servent plusieurs clients.',
          items: [
            ['Tenants', 'Un tenant distinct pour chaque client, avec ses propres données et comptes, créé depuis le hub'],
            ['Catalogue', 'Modèles de documents, bibliothèques réglementaires et échelles d’évaluation partagés'],
            ['Marketplace', 'Les services que vous proposez à vos clients, et les demandes de devis qui en reviennent'],
            ['Comptes', 'Chaque compte limité aux organisations que vous choisissez'],
            ['Tâches', 'Les traitements en arrière-plan de tous les tenants dans une seule file'],
          ],
        },
      ],
    },
    trust: {
      title: 'Accès et assistance',
      columns: [
        {
          title: 'Accès',
          items: [
            'Des rôles, et un périmètre d’organisations, pour chaque compte',
            'Des jetons d’API avec les droits propres du compte, révocables à tout moment',
            'Connexion ralentie après des mots de passe erronés, sans jamais verrouiller le compte',
            'Fonctionne dans le navigateur : rien à installer',
          ],
        },
        {
          title: 'Aide',
          items: [
            'Le manuel, intégré au produit',
            'Signaler un problème depuis n’importe quelle page, avec une capture d’écran',
            'Assistance à support@resysto.io',
          ],
        },
      ],
    },
    final: {
      text: 'Déjà client et besoin d’aide avec votre console ?',
      link: 'Écrire au support',
      href: 'mailto:support@resysto.io',
    },
  },
} satisfies typeof en;
