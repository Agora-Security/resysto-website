// Every string the layout and the homepage show, in English. A new language is
// a copy of this file, translated, typed `satisfies typeof en`.
export default {
  meta: {
    title: 'resysto · Cyber resilience built on evidence',
    description:
      'resysto reads the security tools you already run, keeps NIS 2, ISO 27001 and NIST CSF posture current, and takes incidents from first report to notification. One platform for security, operations and the board.',
  },

  announcement: {
    text: 'resysto is now four applications on one set of data.',
    link: 'Read what changed',
    href: '/blog/whats-new-four-applications/',
  },

  nav: {
    label: 'Main',
    menu: 'Menu',
    groups: [
      {
        label: 'Platform',
        items: [
          { name: 'CyberGov', desc: 'Governance, compliance, risk and third parties', href: '/features/cybergov/' },
          { name: 'CyberOps', desc: 'Vulnerabilities, incidents and notifications', href: '/features/cyberops/' },
          { name: 'CyberBoard', desc: 'What the board needs to know, and proof it was told', href: '/features/cyberboard/' },
          { name: 'CyberDev', desc: 'Repositories, code findings and security policies', href: '/features/cyberdev/' },
          { name: 'Platform services', desc: 'Connectors, AI engine, API and MCP', href: '/features/platform-services/' },
        ],
      },
      {
        label: 'Solutions',
        items: [
          { name: 'SMBs', desc: 'Security governance without a full-time CISO', href: '/solutions/smb/' },
          { name: 'Enterprise', desc: 'One source of truth for security teams', href: '/solutions/enterprise/' },
          { name: 'MSSPs and advisors', desc: 'One service for many clients, from a single hub', href: '/solutions/mssp/' },
        ],
      },
      {
        label: 'Frameworks',
        items: [
          { name: 'NIS 2', desc: 'In every member state that transposed it', href: '/frameworks/nis2/' },
          { name: 'DORA', desc: 'The regulation with its RTS and ITS', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', desc: 'Secure development for products with digital elements', href: '/frameworks/cra/' },
          { name: 'ISO 27001', desc: 'And the other ISO and NIST standards', href: '/frameworks/iso-27001/' },
          { name: 'All libraries', desc: 'More than 80 regulatory libraries', href: '/frameworks/' },
        ],
      },
    ],
    links: [
      { name: 'Partners', href: '/partners/' },
      { name: 'Blog', href: '/blog/' },
    ],
    login: { name: 'Log in', href: '/access/' },
    cta: { name: 'Book a demo', href: '/access/' },
  },

  footer: {
    tagline: 'The cyber resilience platform for European regulation. Made in Italy by Agorà Security.',
    columns: [
      {
        title: 'Platform',
        links: [
          { name: 'CyberGov', href: '/features/cybergov/' },
          { name: 'CyberOps', href: '/features/cyberops/' },
          { name: 'CyberBoard', href: '/features/cyberboard/' },
          { name: 'CyberDev', href: '/features/cyberdev/' },
          { name: 'Platform services', href: '/features/platform-services/' },
        ],
      },
      {
        title: 'Frameworks',
        links: [
          { name: 'NIS 2', href: '/frameworks/nis2/' },
          { name: 'DORA', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
          { name: 'AI Act', href: '/frameworks/ai-act/' },
          { name: 'GDPR', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', href: '/frameworks/iso-27001/' },
          { name: 'All libraries', href: '/frameworks/' },
        ],
      },
      {
        title: 'Solutions',
        links: [
          { name: 'SMBs', href: '/solutions/smb/' },
          { name: 'Enterprise', href: '/solutions/enterprise/' },
          { name: 'MSSPs and advisors', href: '/solutions/mssp/' },
          { name: 'Partner program', href: '/partners/' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { name: 'Blog', href: '/blog/' },
          { name: 'Roadmap', href: '/roadmap/' },
        ],
      },
      {
        title: 'Company',
        links: [
          { name: 'About', href: '/about/' },
          { name: 'Book a demo', href: '/access/' },
          { name: 'support@resysto.io', href: 'mailto:support@resysto.io' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { name: 'Privacy policy', href: '/privacy/' },
          { name: 'Cookie policy', href: '/cookie/' },
          { name: 'Subprocessors', href: '/subprocessors/' },
        ],
      },
    ],
    legal: '© 2026 Agorà Security S.r.l. · VAT IT04450760246',
    languages: 'Language',
  },

  home: {
    hero: {
      title: 'Cyber resilience built on evidence, not questionnaires.',
      lead: 'resysto reads the security tools you already run, keeps your NIS 2, ISO 27001 and NIST CSF posture current, and takes an incident from the first report to the notification to the authority.',
      cta: 'Book a demo',
      secondary: 'Explore the platform',
      secondaryHref: '/features/',
      note: 'On a demo tenant with our team, or as a trial on your own data.',
      imageAlt: 'Filling in a CIS Controls v8.1 assessment: the list of requirements, the open requirement, AI analysis and maturity score',
      notesAlt: 'AI-assisted notes on a requirement: what the platform data and the documents say, and the synthesis',
    },

    proof: {
      facts: [
        { value: '80+', label: 'regulatory libraries, NIS 2 in every member state that transposed it' },
        { value: '34', label: 'connectors and on-premises collectors for the tools already in place' },
        { value: '4', label: 'applications on one set of data, from operations to the board' },
      ],
      connectorsLabel: 'What resysto reads from',
    },

    platform: {
      title: 'Four applications. One set of data.',
      lead: 'An asset registered in CyberGov is the same asset a vulnerability points to in CyberOps. An incident handled in CyberOps is the one the board follows in CyberBoard. Nobody copies information from one tool to another.',
      more: 'Explore',
      apps: [
        {
          name: 'CyberGov',
          title: 'Governance on real evidence',
          text: 'Posture against NIS 2, ISO 27001 or NIST CSF, filled in by the AI from your documents and tools, with one gap per deficiency shared across frameworks.',
          href: '/features/cybergov/',
        },
        {
          name: 'CyberOps',
          title: 'From first report to the authority',
          text: 'Vulnerabilities, posture checks and incidents, with the NIS 2 significance test prefilled and the right authority proposed.',
          href: '/features/cyberops/',
        },
        {
          name: 'CyberBoard',
          title: 'What the board needs to know',
          text: 'Posture, gaps and incidents in plain terms, a periodic report ready to hand over, and proof that management was told and trained.',
          href: '/features/cyberboard/',
        },
        {
          name: 'CyberDev',
          title: 'Secure development',
          text: 'Repositories with their SBOMs and one queue for code findings, with security policies whose verdicts count as evidence.',
          href: '/features/cyberdev/',
          tag: 'In progress',
        },
      ],
    },

    ai: {
      title: 'AI that shows its sources.',
      lead: 'The AI engine fills in assessments from your documents and your tools, cites the document and page behind each answer, and proposes merging gaps that record the same shortfall. You confirm or dismiss every proposal.',
      imageAlt: 'Gap merge proposals: two open gaps the AI judges to record the same shortfall',
      services: [
        { name: 'Connectors and collectors', text: 'EDR, scanners, identity, cloud, ITSM and code, read on a schedule. Collectors reach sources inside the network without a VPN.' },
        { name: 'Cited answers', text: 'Every answer comes with the document and page it rests on, so an auditor can check it.' },
        { name: 'Knowledge graph', text: 'Documents, assets and requirements linked, so a question finds everything that relates to it.' },
        { name: 'API and MCP', text: 'API tokens and MCP access for your own agents, with the same permissions as the interface.' },
        { name: 'Regulatory libraries', text: 'More than 80, mapped to one set of requirements and controls, so evidence is reused across frameworks.' },
        { name: 'Multi-tenant hub', text: 'One tenant per client, shared templates, libraries and scales, managed from a single hub.' },
      ],
    },

    frameworks: {
      title: 'NIS 2 as each country wrote it.',
      lead: 'NIS 2 is a directive: every member state transposed it into its own law, with its own authority and deadlines. resysto carries the national texts next to the EU regulations and the standards your auditors ask for.',
      mapLabel: 'Member states whose national NIS 2 text is in the library',
      columns: [
        { title: 'EU regulation', items: ['NIS 2 directive', 'DORA, with its RTS and ITS', 'Cyber Resilience Act', 'AI Act', 'GDPR', 'Data Act', 'Machinery Regulation'] },
        { title: 'Standards', items: ['ISO/IEC 27001, 27017, 27018', 'ISO/IEC 42001', 'ISO 22301', 'NIST CSF 2.0', 'CIS Controls v8.1', 'IEC 62443'] },
        { title: 'National', items: ['Italy: NIS 2 (ACN), Law 90/2024, AgID minimum measures', 'Spain: ENS', 'Germany: BSIG', 'The NIS 2 transposition of each member state'] },
      ],
      more: 'See all libraries',
      moreHref: '/frameworks/',
    },

    audiences: {
      title: 'Built for the people who answer for security.',
      items: [
        { name: 'SMBs without a security team', text: 'Enterprise-grade governance without hiring a full-time CISO. Start from what your tools and documents already say.', link: 'For SMBs', href: '/solutions/smb/' },
        { name: 'Enterprise CISOs', text: 'One source of truth for governance and operations, consistent workflows across teams, and board reports generated from the records.', link: 'For enterprise', href: '/solutions/enterprise/' },
        { name: 'MSSPs and advisors', text: 'The same security service for many organizations: one tenant per client, shared templates and collectors inside the client network.', link: 'Partner program', href: '/partners/' },
      ],
    },

    final: {
      title: 'See resysto on a demo tenant.',
      text: 'Book a session with our team, or ask for a trial and connect the tools you already use.',
      cta: 'Book a demo',
      secondary: 'Write to us',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  blog: {
    meta: {
      title: 'Blog · resysto',
      description: 'Product updates, how-tos and notes on European cyber regulation from the team that builds resysto.',
    },
    title: 'Blog',
    lead: 'Product updates, how-tos and notes on European cyber regulation from the team that builds resysto.',
    feed: 'Subscribe to the feed',
    back: 'All posts',
    team: 'The resysto team',
    minutes: (n: number) => `${n} min read`,
    toc: 'On this page',
    writtenBy: 'Written by',
    more: 'More from the blog',
  },

  features: {
    meta: {
      title: 'The platform · resysto',
      description: 'resysto is four applications on one set of data (CyberGov, CyberOps, CyberBoard and CyberDev) and the platform services behind them, for governance, risk, compliance and security operations.',
    },
    title: 'One platform, four applications.',
    lead: 'The board, governance, operations and development each see what they need, on the same data, fed by the tools you already run.',
    secondary: 'See the roadmap',
    secondaryHref: '/roadmap/',
    stack: {
      label: 'How resysto is built: four applications on one set of data, on the platform services, fed by the tools already in place',
      data: 'One set of data',
      entities: ['Assets', 'Identities', 'Documents', 'Requirements', 'Gaps', 'Risks', 'Suppliers', 'Vulnerabilities', 'Incidents', 'Repositories'],
      services: 'Platform services',
      tools: 'The tools you already run',
      more: (n: number) => `and ${n} more`,
    },
    story: {
      title: 'One incident, every application.',
      lead: 'Follow a suspicious sign-in from the first alert to the board. Nobody copies it from one tool to another along the way.',
      steps: [
        { app: 'cyberops', title: 'The alert', text: 'Microsoft 365 reports a suspicious sign-in. It waits in CyberOps for someone to decide what it is.' },
        { app: 'cybergov', title: 'The context', text: 'The account and the systems it reaches are already in the inventory CyberGov keeps, so the incident starts with its affected assets.' },
        { app: 'cyberops', title: 'The significance', text: 'The NIS 2 significance test comes prefilled with a reasoned decision and the deadlines that follow, with the authorities to notify proposed.' },
        { app: 'cyberboard', title: 'The board', text: 'The team writes a short update for the board. A board member acknowledges it in CyberBoard, and the team sees that on the incident.' },
        { app: 'cyberops', title: 'The lessons', text: 'What the incident taught is tracked in one place until it is acted on, next to the lessons of the exercises.' },
      ],
    },
    apps: {
      title: 'Everything in each application.',
      modules: (n: number) => `${n} modules`,
    },
  },

  // The groups of connectors, by `kind` in src/lib/connectors.ts.
  connectors: {
    endpoint: 'Endpoint and EDR',
    vulnerabilities: 'Vulnerability management',
    network: 'Network and detection',
    identity: 'Identity and cloud',
    itsm: 'CMDB and ITSM',
    code: 'Code',
    awareness: 'Awareness',
    storage: 'Backup immutability',
    documents: 'Document sources',
  },

  // /solutions/smb/. Every claim is checked against aio's handbook; the module names must match src/content/apps.
  smb: {
    meta: {
      title: 'For SMBs · resysto',
      description: 'resysto for companies without a security team: connect the tools you already run, let the AI do the first NIS 2 or ISO 27001 assessment, and keep deadlines, suppliers, incidents and board training in one place.',
    },
    kicker: 'For SMBs',
    title: 'Security governance without a full-time CISO.',
    lead: 'For the IT manager, the consultant or the managing director who answers for security in a company without a security team. resysto starts from what your tools and documents already say, does the first assessment, and keeps track of what NIS 2 asks of you and by when.',
    cta: 'Book a demo',
    secondary: 'How to start',
    secondaryHref: '#start',

    start: {
      label: 'Three steps to a first picture',
      title: 'Start from what you already run.',
      lead: 'No questionnaire to fill in from a blank page. The connectors and your documents give the AI something to read, and you review what it found.',
      steps: [
        { name: 'Connect your tools', text: 'Identities from Microsoft 365 or Google Workspace, endpoints from the EDR or RMM you use, policies read in place from SharePoint, OneDrive or Google Drive. Connections run on a schedule, so the picture stays current without exports.' },
        { name: 'Let the AI do the first assessment', text: 'One click fills in a NIS 2 or ISO 27001 assessment from your documents and tool data. Each answer says what the tools show and what the documents say, with the page cited. You confirm or correct it, and a confirmed answer carries over to the same requirement in the other frameworks.' },
        { name: 'Work the list', text: 'A gap opens on every requirement below the threshold, one per shortfall even when several frameworks ask for the same thing. Severity goes up when a critical asset is involved, so you know what to fix first. Each remediation has an owner: someone in the company, a supplier or your service provider.' },
      ],
      tools: 'Some of the tools it reads from',
    },

    duties: {
      label: 'What NIS 2 asks',
      title: 'Every obligation has a place to live.',
      lead: 'NIS 2 reaches medium-sized companies in the sectors it covers, and makes their management answer for security. This is where each obligation is kept, so none of it depends on one person remembering.',
      items: [
        {
          name: 'Know what you have',
          text: 'Endpoints, software, data and services, filled in by the connectors and the documents rather than typed in. Identity risk shows the accounts that lack the authentication they need.',
          modules: [{ app: 'cybergov', name: 'Assets' }, { app: 'cybergov', name: 'Identities and remote access' }],
        },
        {
          name: 'Apply the baseline measures',
          text: 'The NIS 2 text of your member state as an assessment, the measures of Italy’s ACN included. For Italy, the compliance workbench prepares the ACN filings from the same registers.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Meet the deadlines',
          text: 'The three annual ACN filing windows are in the calendar’s catalogue, ready to adopt. Policy reviews, remediation dates and training renewals sit on the same time axis, and the owner of each obligation gets an email before it falls due.',
          modules: [{ app: 'cybergov', name: 'Compliance calendar' }],
        },
        {
          name: 'Check your suppliers',
          text: 'One supplier register, rated on five criteria and shared with the NIS 2 relevant-supplier filing, with the security clauses each contract should carry.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'Report an incident in time',
          text: 'The NIS 2 significance test comes prefilled with a reasoned decision and its deadlines, 24 hours for the early warning and 72 for the notification, and the incident proposes the authority to notify.',
          modules: [{ app: 'cyberops', name: 'Incident tracker' }, { app: 'cyberops', name: 'Notifications to the authorities' }],
        },
        {
          name: 'Train management, and prove it',
          text: 'Board members take the training NIS 2 requires of them in CyberBoard, and each completion lands in the training register. Staff awareness can be imported from KnowBe4, and every periodic report generated is kept as proof the board was informed.',
          modules: [{ app: 'cyberboard', name: 'Board training' }, { app: 'cybergov', name: 'People and training' }, { app: 'cyberboard', name: 'Periodic report' }],
        },
      ],
    },

    provider: {
      label: 'With your provider',
      title: 'Your IT provider can run it with you.',
      lead: 'Many companies without a security team already rely on an MSP, an MSSP or a consultant. They can run resysto for you from their hub, with your data kept apart from their other clients.',
      items: [
        { name: 'Work assigned to them', text: 'A remediation can be owned by your service provider, so what they owe you sits on the same board as what your staff owe.' },
        { name: 'Their catalogue in the platform', text: 'The marketplace lists the tools and services your provider offers. You ask for a quotation from the platform, and every price they quote stays on record.' },
        { name: 'Templates already written', text: 'Providers share document templates, libraries and scales across their clients, so you do not start from a blank page.' },
      ],
      link: 'Find a partner',
      href: '/partners/',
    },

    final: {
      title: 'See resysto on a company your size.',
      text: 'Book a session with our team on demo data, or start a trial and connect the tools you already have.',
      cta: 'Book a demo',
      secondary: 'Write to us',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  // What each application page adds to its copy in src/content/apps.
  app: {
    cybergov: {
      map: 'Every module, by area',
    },
    cyberops: {
      clock: {
        title: 'The clock NIS 2 starts',
        text: 'Once an incident is judged significant, the directive sets these deadlines. CyberOps works them out from the significance decision and tracks every notification due.',
        steps: [
          { at: '0', what: 'Aware of the incident' },
          { at: '24 h', what: 'Early warning' },
          { at: '72 h', what: 'Incident notification' },
          { at: '+1 month', what: 'Final report, a month after the notification' },
        ],
      },
    },
    cyberboard: {
      reads: 'Reads',
      writes: 'Writes back',
      board: 'The board',
      fromGov: 'Posture, gaps and remediation progress',
      fromOps: 'Incidents and the updates written for the board',
      back: ['Acknowledged incident updates', 'Completed board training'],
    },
    cyberdev: {
      sources: 'Imported from',
      sarif: 'any SARIF file',
      flow: [
        'One queue for static analysis, secret scanning and infrastructure-as-code findings',
        'The decision on each finding survives the next scan',
        'Security policies judged for each organization',
        'Each verdict is a posture check, evidence for the controls in CyberGov',
      ],
      next: {
        title: 'Next: the Cyber Resilience Act',
        text: 'CyberDev is the base for the Cyber Resilience Act work on the roadmap: secure development for products with digital elements.',
        link: 'See the roadmap',
        href: '/roadmap/',
      },
    },
    platform: {
      apps: 'The applications',
      tools: (n: number) => `${n} connectors to the tools already in place`,
      collector: {
        inside: 'Customer network',
        sources: ['Active Directory', 'Internal appliance'],
        probe: 'Collector',
        out: 'Outbound only',
        no: 'No inbound ports, no VPN',
      },
      italy: 'Open models on our own servers in Italy',
      human: 'The AI proposes, a person decides',
      agents: ['Claude', 'Codex', 'Cursor'],
      token: 'MCP or API, with a token',
      grants: ['The account’s own permissions', 'Paged results', 'Usage limits', 'A log of every call'],
      libraries: '80+',
      languages: ['EN', 'IT', 'ES', 'FR'],
    },
  },
};
