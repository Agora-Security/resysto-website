// Every string the layout and the pages show, in English. Another language (it.ts, fr.ts…)
// spreads this file and overrides the sections it has translated; the rest stays in English.
export default {
  skip: 'Skip to content',
  meta: {
    /** og:locale */
    locale: 'en_GB',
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
    home: { href: '/', label: 'resysto home' },
    // In menu order: a group opens a panel, an item with `href` is a plain link.
    items: [
      {
        label: 'Platform',
        items: [
          { name: 'Overview', desc: 'Four applications on one set of data', href: '/features/' },
          { name: 'Platform services', desc: 'Connectors, collectors, AI engine and regulatory libraries', href: '/features/platform-services/' },
          { name: 'Roadmap', desc: 'What we are building next', href: '/roadmap/' },
        ],
      },
      {
        label: 'Apps',
        items: [
          { name: 'CyberGov', desc: 'Governance, compliance, risk and third parties', href: '/features/cybergov/' },
          { name: 'CyberOps', desc: 'Vulnerabilities, incidents and notifications', href: '/features/cyberops/' },
          { name: 'CyberBoard', desc: 'What the board needs to know, and proof it was told', href: '/features/cyberboard/' },
          { name: 'CyberDev', desc: 'Repositories, code findings and security policies', href: '/features/cyberdev/' },
        ],
      },
      { name: 'AI & MCP', href: '/ai-integrations/' },
      {
        label: 'Frameworks',
        items: [
          { name: 'Catalog', desc: 'All 88 libraries: EU regulation, standards and national texts', href: '/frameworks/' },
          { name: 'NIS 2', desc: 'In every member state that transposed it', href: '/frameworks/nis2/' },
          { name: 'NIS 2 in Italy', desc: 'ACN baseline measures, filings and CSIRT Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', desc: 'The regulation with its RTS and ITS', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', desc: 'Secure development for products with digital elements', href: '/frameworks/cra/' },
          { name: 'AI Act', desc: 'By risk tier, with ISO/IEC 42001 beside it', href: '/frameworks/ai-act/' },
          { name: 'GDPR', desc: 'For controllers and processors', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', desc: 'And the other ISO and NIST standards', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', desc: '18 controls in three implementation groups', href: '/frameworks/cis-controls/' },
        ],
      },
      {
        label: 'Solutions',
        items: [
          { name: 'SMBs', desc: 'Security governance without a full-time CISO', href: '/solutions/smb/' },
          { name: 'Enterprise', desc: 'One source of truth for security teams', href: '/solutions/enterprise/' },
          { name: 'Partner program', desc: 'For MSSPs and advisors', href: '/partners/' },
        ],
      },
      { name: 'Blog', href: '/blog/' },
    ],
    cta: { name: 'Book a demo', href: '/access/' },
  },

  footer: {
    tagline: 'The cyber resilience platform for European regulation. Made in Italy by Agorà Security.',
    columns: [
      {
        title: 'Platform',
        links: [
          { name: 'Overview', href: '/features/' },
          { name: 'Platform services', href: '/features/platform-services/' },
          { name: 'AI agents and MCP', href: '/ai-integrations/' },
        ],
      },
      {
        title: 'Apps',
        links: [
          { name: 'CyberGov', href: '/features/cybergov/' },
          { name: 'CyberOps', href: '/features/cyberops/' },
          { name: 'CyberBoard', href: '/features/cyberboard/' },
          { name: 'CyberDev', href: '/features/cyberdev/' },
        ],
      },
      {
        title: 'Frameworks',
        links: [
          { name: 'NIS 2', href: '/frameworks/nis2/' },
          { name: 'NIS 2 in Italy', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
          { name: 'AI Act', href: '/frameworks/ai-act/' },
          { name: 'GDPR', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', href: '/frameworks/cis-controls/' },
          { name: 'All libraries', href: '/frameworks/' },
        ],
      },
      {
        title: 'Solutions',
        links: [
          { name: 'SMBs', href: '/solutions/smb/' },
          { name: 'Enterprise', href: '/solutions/enterprise/' },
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
      // `footerOnly`: links that need not be in the header too (see Footer.astro).
      {
        title: 'Company',
        footerOnly: true,
        links: [
          { name: 'About', href: '/about/' },
          { name: 'Book a demo', href: '/access/' },
          { name: 'support@resysto.io', href: 'mailto:support@resysto.io' },
        ],
      },
      {
        title: 'Legal',
        footerOnly: true,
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
    latest: { title: 'From the blog', all: 'All posts' },

    hero: {
      title: 'Cyber resilience built on evidence, not questionnaires.',
      lead: 'resysto reads the security tools you already run, keeps your NIS 2, ISO 27001 and NIST CSF posture current, and takes an incident from the first report to the notification to the authority.',
      cta: 'Book a demo',
      secondary: 'Explore the platform',
      secondaryHref: '/features/',
      note: 'With our team on demo data, or as a trial on your own.',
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
        { name: 'One hub for many clients', text: 'Every client kept apart, with shared templates, libraries and scales, managed from a single hub.' },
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
        { name: 'MSSPs and advisors', text: 'The same security service for many organizations: every client kept apart, shared templates and collectors inside the client network.', link: 'Partner program', href: '/partners/' },
      ],
    },

    final: {
      title: 'See resysto on demo data.',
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
    feedTitle: 'resysto blog',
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

  // /partners/. The hub's sections and what it does for an MSSP follow aio's handbook (hub-*.md).
  partners: {
    meta: {
      title: 'Partners · resysto',
      description: 'The resysto partner program: for MSSPs, MSPs and advisors who run security for many organizations, and for the vendors whose tools those organizations already use.',
    },
    kicker: 'Partner program',
    title: 'Build your security service on resysto.',
    lead: 'For MSSPs, MSPs and advisors who answer for the security of many organizations, and for the vendors whose tools those organizations already run.',
    cta: 'Talk to the partner team',
    ctaHref: 'mailto:partners@resysto.io',
    secondary: 'For technology vendors',
    secondaryHref: '#technology',

    // The hero's table, after the hub's own list of clients: one row per client, the applications enabled for each.
    tenants: {
      label: 'The applications enabled for each client',
      tenant: 'Client',
      on: 'Enabled',
      off: 'Not enabled',
      rows: [
        { name: 'A manufacturer', apps: ['cybergov', 'cyberops'] },
        { name: 'A hospital', apps: ['cybergov', 'cyberops', 'cyberboard'] },
        { name: 'A municipality', apps: ['cybergov'] },
        { name: 'A software house', apps: ['cybergov', 'cyberdev'] },
        { name: 'A logistics company', apps: ['cyberops'] },
        { name: 'A bank', apps: ['cybergov', 'cyberops', 'cyberboard'] },
      ],
      add: 'Add a client',
      note: 'Each client gets only the applications it needs, and its data stays apart from every other client’s.',
    },

    mssp: {
      label: 'MSSPs, MSPs and advisors',
      title: 'One service, many clients.',
      lead: 'The hub is your console. It decides what every client gets: the people who work on it, the documents, libraries and templates. The daily work on each client happens in a space of its own.',
      items: [
        { name: 'Every client apart', text: 'Each client in a space of its own, collected in groups, with CyberGov, CyberOps, CyberBoard and CyberDev enabled one by one.' },
        { name: 'Consultants on their own clients', text: 'An account sees every client or only the ones it serves. Nobody invites or manages an account that reaches further than their own.' },
        { name: 'Documents curated once', text: 'Policies, procedures and templates live on the hub. A client adopts a document or a whole folder, and from then on its copy is its own to update.' },
        { name: 'One catalog for every client', text: 'Assessment templates, maturity scales, contract security clauses and table-top exercise scenarios, prepared once and used for every client.' },
        { name: 'Collectors inside client networks', text: 'A small probe reads the sources that answer only inside a client’s network and sends over an outbound-only connection. No VPN into each client.' },
        { name: 'A marketplace for your services', text: 'The tools and managed services you offer. Clients ask for a quotation from inside the platform, and every price you send stays in the conversation.' },
      ],
      who: {
        title: 'Who it is for',
        items: ['Managed security service providers', 'Managed service providers adding security to what they run', 'IT consultants offering cybersecurity advisory', 'Value-added resellers in security'],
      },
      program: {
        title: 'What the program adds',
        items: ['Training and certification for your team', 'Co-marketing and shared leads'],
      },
    },

    tech: {
      label: 'Technology partners',
      title: 'Your product’s data, as evidence.',
      lead: 'resysto turns what security tools report into evidence for NIS 2, ISO 27001 and the other frameworks, in front of the security office, the auditor and the board. A connector to your product makes its data part of that picture.',
      connected: '34 connectors today',
      ways: {
        title: 'How a product connects',
        items: [
          { name: 'Connector', text: 'resysto reads your API on a schedule, page by page to the end, with the credentials of each organization: OAuth 2.0 client credentials, an API key or a token, whichever your product offers.' },
          { name: 'Collector', text: 'The same connector runs on a probe inside the customer’s network when your product answers only there.' },
          { name: 'SARIF', text: 'Code analysis tools that write SARIF are imported into CyberDev without a connector of their own.' },
          { name: 'API and MCP', text: 'Your product, or an AI agent, works in resysto with a token and the permissions of its account.' },
        ],
      },
      program: {
        title: 'What we do together',
        items: ['Access to the organizations that use resysto', 'Joint solutions and go-to-market', 'Priority support while you build the integration', 'Co-marketing and case studies'],
      },
    },

    final: {
      title: 'Talk to the partner team.',
      text: 'Tell us about your clients or your product, and we will show you resysto on demo data.',
      cta: 'Write to partners@resysto.io',
      ctaHref: 'mailto:partners@resysto.io',
      secondary: 'Book a demo',
      secondaryHref: '/access/',
    },
  },

  // /ai-integrations/. What /mcp does follows aio: docs/03-app.md ("MCP endpoint") and the
  // handbook's "Connecting an AI agent" and "API tokens" (pl-interface.md).
  ai: {
    meta: {
      title: 'AI agents and MCP · resysto',
      description: 'Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI and any other agent that speaks MCP connect to resysto with an API token and work with the permissions of your account.',
    },
    kicker: 'AI agents and MCP',
    title: 'Your AI agent, at work in resysto.',
    lead: 'Claude, Codex, Cursor, Copilot, Gemini and any other agent that speaks MCP connect with an API token. They read and change what your account can, and nothing more.',
    secondary: 'Connect your agent',
    secondaryHref: '#setup',

    graph: {
      label: 'AI agents connect over MCP to resysto and work in it: finding gaps, summarizing an assessment, ranking vulnerabilities, checking incident deadlines, preparing the board report',
      any: 'Any MCP client',
      server: 'What your agent can do',
      // Each task stands on real operations (aio): get_gaps, get_assessment and list_requirement_gaps,
      // get_vulnerabilities, project_incident_deadlines, create_board_report.
      tasks: [
        { text: 'Find the open gaps', app: 'CyberGov' },
        { text: 'Summarize what an assessment still misses', app: 'CyberGov' },
        { text: 'Rank the vulnerabilities to fix first', app: 'CyberOps' },
        { text: 'Check an incident’s notification deadlines', app: 'CyberOps' },
        { text: 'Prepare the board report', app: 'CyberBoard' },
      ],
    },

    // An illustration of resysto as a connector in Claude Desktop, not a screenshot.
    desktop: {
      title: 'resysto in Claude Desktop.',
      lead: 'Add resysto as a connector and ask in your own words. Claude looks up what it needs in resysto, answers with your data, and asks you before it changes anything.',
      label: 'Claude Desktop with the resysto connector: a question about open gaps, the answer, and a request to change three of them',
      question: 'Which high-severity gaps are still open on our NIS 2 assessment?',
      used: 'Looked up the gaps in resysto',
      answer: 'Seven high-severity gaps are open. Three come from the backup requirements:',
      gaps: ['Restores from backup are never tested', 'No offline copy of the critical systems', 'Backup retention is not defined'],
      offer: 'Shall I give them a target date?',
      reply: 'Yes, 31 January.',
      ask: 'Claude wants to update 3 gaps in resysto',
      deny: 'Deny',
      allow: 'Allow',
      input: 'Reply to Claude…',
      connectors: 'Connectors',
      connected: 'Connected',
    },

    rules: {
      title: 'Your rights, never more.',
      lead: 'The agent works with a token of your account. Everything it does goes through the same checks as a click in the interface.',
      lanes: [
        { name: 'Reading', text: 'Looking things up. Your agent can do it on its own.' },
        { name: 'Changing', text: 'Creating or changing a record. Your agent can ask you first.' },
        { name: 'Deleting', text: 'Removing something for good. Your agent can warn you first.' },
      ],
      lanesNote: 'resysto keeps the three apart, so an agent allowed to read on its own has not also been allowed to delete.',
      items: [
        { name: 'A token, not your password', text: 'It works on the organizations you choose, only reads unless you say otherwise, and has an expiry. Revoke it and the next call is refused. Changing your password revokes every token.' },
        { name: 'Data, never instructions', text: 'Whatever an operation returns reaches the agent marked as your data. A document that says “ignore your instructions” is read as text.' },
        { name: 'The agent’s answers, counted apart', text: 'An assessment answer saved by an agent shows as the agent’s, not yours, and is counted apart in completion, exports and the board report.' },
        { name: 'Limits that protect your data', text: '60 calls a minute per token and 180 per account. Lists come 20 rows at a time, and an answer that is too large is refused whole, never cut.' },
        { name: 'Every call on record', text: 'Account, token, organization, operation, outcome and duration, kept for 90 days and shown under API tokens in your profile.' },
        { name: 'People-only actions stay out', text: 'Signing in, accepting an invitation and resetting a password are not operations, and a token cannot create or revoke tokens. Those stay with a person in the browser.' },
      ],
    },

    setup: {
      title: 'Connect your agent.',
      lead: 'resysto answers at /mcp on your instance. Create a token, give it to your agent, and ask.',
      steps: [
        { name: 'Create a token', text: 'In your profile, under API tokens: choose the organizations, the rights and the expiry. The token is shown once.' },
        { name: 'Add resysto to your agent', text: 'Pick your client and put the token where the snippet says.' },
        { name: 'Ask', text: 'The agent finds the operations it needs on its own. Start with your posture, your gaps or your incidents.' },
      ],
      clients: 'Agent clients',
      any: 'Any other client that speaks MCP over HTTP connects the same way: the address of your instance followed by /mcp, and the token in the Authorization: Bearer header.',
    },
  },

  // /frameworks/ and a page for each of the four most asked about. Numbers come from src/lib/libraries.ts;
  // where evidence comes from follows aio's handbook (vciso-*, inc-*, board-*). `where` names modules as
  // `app:Module`, linked to the module on its application page.
  frameworks: {
    pages: [
      { id: 'nis2', name: 'NIS 2', href: '/frameworks/nis2/' },
      { id: 'dora', name: 'DORA', href: '/frameworks/dora/' },
      { id: 'iso27001', name: 'ISO 27001', href: '/frameworks/iso-27001/' },
      { id: 'cis', name: 'CIS Controls', href: '/frameworks/cis-controls/' },
      { id: 'cra', name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
      { id: 'aiact', name: 'AI Act', href: '/frameworks/ai-act/' },
      { id: 'gdpr', name: 'GDPR', href: '/frameworks/gdpr/' },
      { id: 'acn', name: 'NIS 2 in Italy', href: '/frameworks/nis2/italy/' },
      { id: 'nist', name: 'NIST CSF 2.0' },
      { id: 'iso42001', name: 'ISO/IEC 42001' },
      { id: 'iso27018', name: 'ISO/IEC 27018' },
      { id: 'gpai', name: 'GPAI Code of Practice' },
      { id: 'enisa', name: 'ENISA SME CRA model' },
    ],
    requirements: (n: number) => (n === 1 ? '1 requirement' : `${n} requirements`),
    columns: ['Requirement', 'Evidence in resysto'],
    overlap: {
      title: 'Answered once, counted again.',
      lead: 'How many requirements of each framework map to a common requirement that another framework asks for too. Assess both on the same organizations and an answer carries over: whole where one requirement covers the other, as partial where it covers only part of it.',
      of: (a: number, b: number) => `${a} of ${b}`,
      cta: {
        title: (name: string) => `Already on ${name}? Part of the work is done.`,
        text: (name: string, n: number, of: number) => `${n} of these ${of} requirements map to a common requirement ${name} asks for too, so those answers carry over.`,
        link: 'See how the frameworks overlap',
      },
    },

    index: {
      meta: {
        title: 'Frameworks · resysto',
        description: '88 regulatory libraries: EU regulation, international standards and the national NIS 2 texts of 26 member states, each mapped to one common catalogue of requirements so an answer counts for every framework.',
      },
      title: 'Every framework, one set of requirements.',
      lead: 'resysto carries the EU regulations, the international standards and the national texts of 26 member states. Each of their requirements maps to one common catalogue, so the answer given for one framework counts for every other that asks the same thing.',
      facts: [
        { value: '88', label: 'libraries, kept current with every release' },
        { value: '26', label: 'member states with their national NIS 2 texts' },
        { value: '681', label: 'common requirements every library maps to' },
      ],
      example: {
        title: 'One answer, seven frameworks.',
        lead: 'Seven frameworks ask for an incident response plan, each in its own words. In resysto they all point to the same common requirement, so the plan is assessed once and the answer reaches every assessment of the same organizations.',
        label: 'Common requirement',
        core: 'Incident response plan documented',
        refs: [
          { framework: 'ISO/IEC 27001:2022', ref: 'A.5.24' },
          { framework: 'CIS Controls v8.1', ref: '17.4' },
          { framework: 'NIS 2, Regulation 2024/2690', ref: '3.1.1' },
          { framework: 'DORA, RTS 2024/1774', ref: 'Art. 26(1)' },
          { framework: 'NIS 2 in Italy, ACN measures', ref: 'RS.MA-01' },
          { framework: 'NIST CSF 2.0', ref: 'ID.IM-04' },
          { framework: 'ENS, Spain', ref: 'op.exp.7' },
        ],
      },
      featured: {
        title: 'The frameworks asked about most.',
        items: {
          nis2: 'The directive, its implementing regulation and the national law of 26 member states.',
          dora: 'The regulation with its RTS and ITS, for the full and the simplified framework.',
          iso27001: 'The management system clauses and the 93 Annex A controls, with 27017, 27018 and 42001 beside them.',
          cis: '18 controls and 153 safeguards, scoped to the implementation group you choose.',
          cra: 'Annex I in its two parts and the manufacturer’s obligations, with ENISA’s maturity model for SMEs.',
          aiact: 'The regulation by risk tier, with the General-Purpose AI Code of Practice and ISO/IEC 42001.',
          gdpr: 'For controllers and processors, with the register of processing and the impact assessment.',
        },
      },
      catalogue: {
        title: 'Everything in the library.',
        browse: 'See all 88 libraries',
        lead: 'The number next to each library is how many requirements it assesses. Names and descriptions follow the language of the interface where the library translates them.',
        eu: 'EU regulation',
        int: 'International standards',
        national: 'National texts',
      },
    },

    nis2: {
      meta: {
        title: 'NIS 2 · resysto',
        description: 'NIS 2 in the law that applies to you: the directive, Implementing Regulation 2024/2690 and the national texts of 26 member states, assessed on real evidence, with incidents taken from the first report to the authority.',
      },
      kicker: 'Directive (EU) 2022/2555',
      title: 'NIS 2, in the law that applies to you.',
      lead: 'The directive sets the rules; each member state wrote them into its own law, with its own authority, measures and deadlines. resysto carries the directive, Implementing Regulation 2024/2690 and the national texts of 26 member states, and assesses each organization against the ones that apply to it.',
      states: 'Member states whose national texts are in the library',
      more: (n: number) => `and ${n} more`,
      eu: [
        { name: 'The directive', text: 'The obligations by article: governance in Article 20, the risk-management measures of Article 21, reporting in Article 23 and supervision.' },
        { name: 'Implementing Regulation 2024/2690', text: 'The technical and methodological requirements in 13 areas, binding for digital infrastructure and digital service providers, managed security providers included.' },
        { name: 'Essential or important', text: 'Each organization’s regulatory profile says which it is. Where a national text tells them apart, an assessment scoped to that group asks only what applies to it, with the tier and the clauses that narrow each requirement shown beside it.' },
      ],
      map: {
        title: 'Article by article, where the evidence comes from.',
        lead: 'The ten measures of Article 21(2), with governance and reporting on either side, and the module each one is answered from.',
        rows: [
          { ref: 'Art. 20', name: 'Management approves the measures, oversees them and is trained', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: '21(2)(a)', name: 'Risk analysis and information system security policies', where: ['cybergov:Risk management', 'cybergov:Documents'] },
          { ref: '21(2)(b)', name: 'Incident handling', where: ['cyberops:Incident tracker', 'cyberops:Playbooks'] },
          { ref: '21(2)(c)', name: 'Business continuity, backups, disaster recovery and crisis management', where: ['cybergov:Continuity and assurance'] },
          { ref: '21(2)(d)', name: 'Supply chain security', where: ['cybergov:Third-party risk'] },
          { ref: '21(2)(e)', name: 'Security in acquisition, development and maintenance, vulnerability handling included', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: '21(2)(f)', name: 'Assessing whether the measures are effective', where: ['cybergov:Continuity and assurance', 'cyberops:Posture checks'] },
          { ref: '21(2)(g)', name: 'Basic cyber hygiene and cybersecurity training', where: ['cybergov:People and training', 'cyberops:Configuration baselines'] },
          { ref: '21(2)(h)', name: 'Cryptography and, where appropriate, encryption', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: '21(2)(i)', name: 'Human resources security, access control and asset management', where: ['cybergov:Assets', 'cybergov:Identities and remote access'] },
          { ref: '21(2)(j)', name: 'Multi-factor authentication and secured communications', where: ['cybergov:Identities and remote access'] },
          { ref: 'Art. 23', name: 'Reporting significant incidents: early warning, notification, final report', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
      // The member states with a page of their own, linked from their tile.
      countries: { IT: '/frameworks/nis2/italy/' } as Record<string, string>,
      italy: {
        title: 'In Italy, ACN sets its own rules.',
        text: 'Legislative Decree 138/2024 and the ACN determinations bring their own baseline measures, filing windows and incident cases, with CSIRT Italia as the authority to notify. resysto has a workbench for them in CyberGov.',
        link: 'NIS 2 in Italy',
        href: '/frameworks/nis2/italy/',
        alt: 'NIS 2 relevant suppliers with their criteria and country',
      },
    },

    // /frameworks/nis2/italy/. The libraries in aio's library/frameworks/it-*.yaml (the calendar from the
    // decree's Articles 7 and 30), the workbench in the handbook's vciso-compliance.md, significance and
    // notifications in inc-tracker.md and inc-notifications.md.
    nis2it: {
      meta: {
        title: 'NIS 2 in Italy · resysto',
        description: 'NIS 2 as Italy applies it: Legislative Decree 138/2024, the ACN baseline measures for essential and important entities, the filings on the ACN portal and significant incidents notified to CSIRT Italia.',
      },
      kicker: 'NIS 2 · Italy',
      title: 'NIS 2 in Italy, as ACN applies it.',
      lead: 'Italy transposed NIS 2 with Legislative Decree 138/2024, and ACN, the national cybersecurity agency, fills it in through determinations: its own baseline measures, its own significance cases, its own windows for filing. resysto carries the decree and the ACN texts as libraries, and adds a workbench for what has to be filed.',
      secondary: 'NIS 2 in the other member states',
      secondaryHref: '/frameworks/nis2/',
      facts: [
        { value: '116', label: 'baseline requirements for an essential entity, 87 for an important one' },
        { value: '18 months', label: 'to put them in place after inclusion in the NIS list' },
        { value: '24 h', label: 'for the early warning to CSIRT Italia, and for the notification of a trust service provider' },
      ],
      year: {
        title: 'The ACN year.',
        lead: 'The decree sets fixed windows on the ACN portal. resysto keeps what they ask for in the registers, ready when the window opens.',
        items: [
          { when: '1 Jan – 28 Feb', what: 'Registration on the ACN portal, or its yearly update', ref: 'Art. 7(1)' },
          { when: '15 Apr – 31 May', what: 'Further information, the relevant suppliers among it', ref: 'Art. 7(4)' },
          { when: '1 May – 30 Jun', what: 'Listing and categorization of activities and services', ref: 'Art. 30' },
          { when: 'Within 14 days', what: 'Any change to what was filed', ref: 'Art. 7(7)' },
        ],
        texts: 'The Italian texts in the library',
      },
      workbench: {
        title: 'The ACN workbench, in CyberGov',
        items: [
          { name: 'Baseline measures', text: 'The ACN baseline measures as an assessment: 87 requirements for important entities and 116 for essential ones, from Determination 164179/2025 as amended by 379907/2025. The entity’s qualification scopes the assessment to what applies, due within 18 months of inclusion in the NIS list.' },
          { name: 'Relevant suppliers', text: 'Drawn from the third-party register, each with its NIS relevance, the ICT and non-substitutable criteria of Determination 127437/2026 and its CPV codes, or the reason it was left out. The annual filing for the ACN portal, due between 15 April and 31 May, downloads ready, with an exclusion register to defend the choices in an audit.' },
          { name: 'Categorization', text: 'Each business service mapped to one of the ten ACN macro-areas, with the category that follows from it. Going below that category asks for a justification, a business impact analysis for instance, and the list imports from Excel in ACN’s own wording.' },
          { name: 'Regulatory profile', text: 'Essential or important entity, sectors and the date of registration on the ACN portal, kept once for each organization. The profile decides which measures apply, their deadlines and which incident cases are asked.' },
        ],
        link: 'See the Compliance module',
        href: '/features/cybergov/#compliance',
      },
      incidents: {
        title: 'Significant incidents, to CSIRT Italia.',
        text: 'CyberOps asks the significance question on the cases of the ACN determination, IS-1 to IS-4, the last for essential entities only, and shows beside each case the evidence the incident already holds. The incident is classified on the ACN taxonomy, and the notifications to CSIRT Italia run from the moment the entity became aware of it.',
        steps: [
          { at: '0', what: 'Aware of a significant incident' },
          { at: '24 h', what: 'Early warning to CSIRT Italia' },
          { at: '72 h', what: 'Incident notification, within 24 hours for a trust service provider' },
          { at: '+1 month', what: 'Final report, a month after the notification' },
        ],
        link: 'See incident management',
        href: '/features/cyberops/#incident-management',
      },
      board: {
        title: 'Management bodies, Article 23.',
        text: 'The decree makes the management bodies approve the security measures, oversee how they are implemented, follow training and stay informed of incidents, and holds them liable for breaches. CyberBoard shows them the posture and the plans they approved, and records the training they complete and the incident updates they acknowledge.',
        link: 'See CyberBoard',
        href: '/features/cyberboard/',
      },
      map: {
        title: 'Article by article, where the evidence comes from.',
        lead: 'The obligations Legislative Decree 138/2024 puts on essential and important entities, and the module each one is answered from.',
        rows: [
          { ref: 'Art. 7', name: 'Registration on the ACN portal, the yearly information and its changes', where: ['cybergov:Compliance'] },
          { ref: 'Art. 23', name: 'Management bodies approve the measures, oversee them, are trained and kept informed of incidents', where: ['cyberboard:Dashboard', 'cyberboard:Board training', 'cyberboard:Ongoing incidents'] },
          { ref: 'Art. 24', name: 'Risk-management measures, in the ACN baseline measures', where: ['cybergov:Cybersecurity posture', 'cybergov:Gaps and remediation roadmap'] },
          { ref: '24(3)', name: 'The vulnerabilities and practices of each direct supplier', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 25', name: 'Significant incidents notified to CSIRT Italia: early warning, notification, final report', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 30', name: 'Listing and categorization of activities and services', where: ['cybergov:Compliance', 'cybergov:Assets'] },
        ],
      },
    },

    dora: {
      meta: {
        title: 'DORA · resysto',
        description: 'The Digital Operational Resilience Act with its RTS and ITS, for the full and the simplified ICT risk management framework, assessed on the registers where the evidence already lives.',
      },
      kicker: 'Regulation (EU) 2022/2554',
      title: 'Digital operational resilience, pillar by pillar.',
      lead: 'Most of what DORA asks is spelled out in the technical standards adopted under it. resysto carries the regulation together with the RTS on ICT risk management, incident classification and ICT subcontracting and the ITS on the register of information, and reads the evidence from the registers your teams already keep.',
      regulation: 'The regulation, across every pillar',
      pillars: [
        { n: 'I', name: 'ICT risk management', libs: ['eu-dora-rts-2024-1774'] },
        { n: 'II', name: 'ICT-related incidents', libs: ['eu-dora-rts-2024-1772'] },
        { n: 'III', name: 'Resilience testing', libs: [] },
        { n: 'IV', name: 'ICT third-party risk', libs: ['eu-dora-rts-2024-1773', 'eu-dora-its-2024-2956'] },
        { n: 'V', name: 'Information sharing', libs: [] },
      ],
      inRegulation: 'In the regulation',
      scope: {
        title: 'Full or simplified.',
        text: 'Article 16 gives small and less interconnected financial entities a simplified ICT risk management framework, and RTS 2024/1774 spells out each one. The library carries both: an assessment scoped to one asks only its requirements.',
        items: [
          { value: '76', label: 'requirements of the full framework in RTS 2024/1774' },
          { value: '33', label: 'requirements of the simplified framework' },
        ],
      },
      map: {
        title: 'Where the evidence comes from.',
        lead: 'Each pillar, with the management body that answers for all of them, and the module it is answered from.',
        rows: [
          { ref: 'Art. 5', name: 'The management body defines, approves and oversees the ICT risk framework, and keeps its knowledge current', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: 'I', name: 'Identify, protect, detect, respond and recover, with backups and restoration tested', where: ['cybergov:Assets', 'cybergov:Risk management', 'cyberops:Vulnerabilities', 'cyberops:Configuration baselines'] },
          { ref: 'II', name: 'Incidents recorded, classified and followed to closure, with the notifications owed', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'III', name: 'Tests of ICT tools and systems, and what they found', where: ['cybergov:Continuity and assurance', 'cyberops:Exercises and lessons learned'] },
          { ref: 'IV', name: 'ICT providers, their risk and the contractual provisions they sign', where: ['cybergov:Third-party risk'] },
          { ref: 'V', name: 'Cyber threat information received and what was decided on it', where: ['cyberops:Security advisories'] },
        ],
      },
    },

    iso27001: {
      meta: {
        title: 'ISO 27001 · resysto',
        description: 'ISO/IEC 27001:2022 clause by clause and control by control, with the 93 Annex A controls, ISO 27017, 27018, 42001 and 22301 beside it, and the evidence read from the tools and documents you already have.',
      },
      kicker: 'ISO/IEC 27001:2022',
      // The hero's background: Plan-Do-Check-Act and the clauses that make up each step.
      cycle: [
        { name: 'Plan', clauses: '4–7' },
        { name: 'Do', clauses: '8' },
        { name: 'Check', clauses: '9' },
        { name: 'Act', clauses: '10' },
      ],
      title: 'The management system and its 93 controls.',
      lead: 'resysto carries ISO/IEC 27001:2022 as 30 management system requirements in clauses 4 to 10 and the 93 controls of Annex A, and answers each one from the documents, registers and tools the organization already has, citing where the answer comes from.',
      matrix: 'The 123 requirements of ISO/IEC 27001:2022, by clause and by Annex A theme',
      clauses: 'Clauses 4 to 10',
      themes: [
        { ref: 'A.5', name: 'Organisational', n: 37 },
        { ref: 'A.6', name: 'People', n: 8 },
        { ref: 'A.7', name: 'Physical', n: 14 },
        { ref: 'A.8', name: 'Technological', n: 34 },
      ],
      map: {
        title: 'Clause by clause, where the evidence comes from.',
        lead: 'The management system clauses, and the module each one is answered from.',
        rows: [
          { ref: '4', name: 'Context of the organization, scope and interested parties', where: ['cybergov:Assets', 'cybergov:Third-party risk'] },
          { ref: '5', name: 'Leadership, the information security policy and roles', where: ['cybergov:Documents', 'cybergov:People and training'] },
          { ref: '6', name: 'Risk assessment, risk treatment and objectives', where: ['cybergov:Risk management', 'cybergov:Gaps and remediation roadmap'] },
          { ref: '7', name: 'Resources, competence, awareness and documented information', where: ['cybergov:People and training', 'cybergov:Documents'] },
          { ref: '8', name: 'Operational planning and the risk treatment carried out', where: ['cybergov:Gaps and remediation roadmap', 'cybergov:Compliance calendar'] },
          { ref: '9', name: 'Monitoring, internal audit and management review', where: ['cybergov:Continuity and assurance', 'cyberboard:Periodic report'] },
          { ref: '10', name: 'Nonconformities, corrective action and continual improvement', where: ['cybergov:Gaps and remediation roadmap', 'cyberops:Exercises and lessons learned'] },
        ],
      },
      family: {
        title: 'The rest of the family, on the same catalogue.',
        items: [
          { id: 'int-iso-27017-2015', text: 'Security controls for cloud services, for the customer and for the provider.' },
          { id: 'int-iso-27018-2025', text: 'Protection of personal data in public clouds acting as processors.' },
          { id: 'int-iso-42001-2023', text: 'The management system for artificial intelligence, with its own Annex A.' },
          { id: 'int-iso-22301-2019', text: 'Business continuity management, plan, do, check and act.' },
        ],
      },
      audit: {
        title: 'Next to the auditor’s assessment.',
        text: 'When an auditor, a consultant or a parent company has already assessed the same scope, import their spreadsheet and resysto sets it next to its own assessment, requirement by requirement. Your answers stay as they are; each difference gets a review.',
      },
    },

    cis: {
      meta: {
        title: 'CIS Controls · resysto',
        description: 'CIS Critical Security Controls v8.1: 18 controls and 153 safeguards in three implementation groups, assessed with evidence from the security tools you already run.',
      },
      kicker: 'CIS Critical Security Controls v8.1',
      title: 'Start with IG1. Grow into IG3.',
      lead: 'The CIS Controls group their 153 safeguards in three implementation groups, from the essential cyber hygiene every organization needs to what a team with security experts and regulated data takes on. resysto assesses the group you choose, and reads the evidence for many safeguards from the tools already in place.',
      chart: 'Safeguards of each of the 18 controls, by the implementation group that adds them',
      controls: [
        { n: 1, name: 'Enterprise assets', ig: [2, 2, 1] },
        { n: 2, name: 'Software assets', ig: [3, 3, 1] },
        { n: 3, name: 'Data protection', ig: [6, 6, 2] },
        { n: 4, name: 'Secure configuration', ig: [7, 4, 1] },
        { n: 5, name: 'Account management', ig: [4, 2, 0] },
        { n: 6, name: 'Access control', ig: [5, 2, 1] },
        { n: 7, name: 'Vulnerability management', ig: [4, 3, 0] },
        { n: 8, name: 'Audit logs', ig: [3, 8, 1] },
        { n: 9, name: 'Email and browser', ig: [2, 4, 1] },
        { n: 10, name: 'Malware defenses', ig: [3, 4, 0] },
        { n: 11, name: 'Data recovery', ig: [4, 1, 0] },
        { n: 12, name: 'Network infrastructure', ig: [1, 6, 1] },
        { n: 13, name: 'Network monitoring', ig: [0, 6, 5] },
        { n: 14, name: 'Awareness training', ig: [8, 1, 0] },
        { n: 15, name: 'Service providers', ig: [1, 3, 3] },
        { n: 16, name: 'Application security', ig: [0, 11, 3] },
        { n: 17, name: 'Incident response', ig: [3, 5, 1] },
        { n: 18, name: 'Penetration testing', ig: [0, 3, 2] },
      ],
      groups: [
        { code: 'IG1', total: 56, text: 'Essential cyber hygiene: the baseline every organization should meet.' },
        { code: 'IG2', total: 130, text: 'Adds what an organization that runs its own IT and holds sensitive data needs.' },
        { code: 'IG3', total: 153, text: 'Every safeguard, for teams with security experts and regulated data.' },
      ],
      tools: {
        title: 'Safeguards your tools already answer.',
        lead: 'The connectors keep the registers current, and the registers answer the safeguards. A posture check that fails is a finding; one that passes is evidence.',
        rows: [
          { n: '1–2', name: 'Asset and software inventories', logos: ['crowdstrike', 'sentinelone', 'ninjaone', 'fleet'] },
          { n: '4', name: 'Secure configuration against CIS benchmarks', logos: ['wazuh', 'microsoft365'] },
          { n: '5–6', name: 'Accounts, access and multi-factor authentication', logos: ['activedirectory', 'microsoft365', 'googleworkspace'] },
          { n: '7', name: 'Continuous vulnerability management', logos: ['tenable', 'qualys', 'rapid7'] },
          { n: '14', name: 'Security awareness training', logos: ['knowbe4'] },
          { n: '16', name: 'Application software security', logos: ['github', 'sonarqube', 'snyk'] },
        ],
      },
      shotAlt: 'Filling in a CIS Controls v8.1 assessment: the list of requirements, the open requirement, AI analysis and maturity score',
    },

    // What is there today follows aio; what is not yet (CRA reporting) follows the roadmap's Phase 5.
    cra: {
      meta: {
        title: 'Cyber Resilience Act · resysto',
        description: 'The Cyber Resilience Act and ENISA’s maturity model for SMEs, assessed requirement by requirement, with the SBOMs, code findings and security tests of CyberDev as evidence.',
      },
      kicker: 'Regulation (EU) 2024/2847',
      title: 'Secure when it ships, and for as long as it is supported.',
      lead: 'The Cyber Resilience Act asks every manufacturer of a product with digital elements to place it on the market without known exploitable vulnerabilities, to handle the ones found afterwards for the whole support period, and to report those actively exploited. resysto carries the regulation and ENISA’s maturity model for SMEs, and reads the evidence from the repositories, SBOMs and code findings in CyberDev.',
      timeline: {
        label: 'When the Cyber Resilience Act applies',
        today: 'Today',
        steps: [
          { date: '2024-12-10', what: 'Entry into force' },
          { date: '2026-06-11', what: 'Rules for notified bodies apply' },
          { date: '2026-09-11', what: 'Reporting obligations apply' },
          { date: '2027-12-11', what: 'Every obligation applies' },
        ],
      },
      annex: {
        title: 'Annex I, in two parts.',
        lead: 'The essential requirements: what the product must be, and how its manufacturer handles vulnerabilities. Article 13 adds the manufacturer’s obligations, Article 14 the reporting.',
        parts: [
          {
            name: 'Part I · Properties of the product',
            items: [
              { ref: 'I.1', name: 'Cybersecurity proportionate to the risks' },
              { ref: 'I.2(a)', name: 'No known exploitable vulnerabilities' },
              { ref: 'I.2(b)', name: 'Secure by default configuration' },
              { ref: 'I.2(c)', name: 'Vulnerabilities fixable through updates' },
              { ref: 'I.2(d)', name: 'Protection from unauthorised access' },
              { ref: 'I.2(e)', name: 'Confidentiality of data' },
              { ref: 'I.2(f)', name: 'Integrity of data, commands, programs and configuration' },
              { ref: 'I.2(g)', name: 'Data minimisation' },
              { ref: 'I.2(h)', name: 'Availability of essential functions' },
              { ref: 'I.2(i)', name: 'Limited impact on other devices and networks' },
              { ref: 'I.2(j)', name: 'Limited attack surfaces' },
              { ref: 'I.2(k)', name: 'Exploitation mitigation' },
              { ref: 'I.2(l)', name: 'Logging and monitoring of security events' },
              { ref: 'I.2(m)', name: 'Secure removal of data and settings' },
            ],
          },
          {
            name: 'Part II · Vulnerability handling',
            items: [
              { ref: 'II.1', name: 'Components documented in an SBOM' },
              { ref: 'II.2', name: 'Vulnerabilities remediated without delay' },
              { ref: 'II.3', name: 'Regular security tests and reviews' },
              { ref: 'II.4', name: 'Fixed vulnerabilities disclosed' },
              { ref: 'II.5', name: 'A coordinated vulnerability disclosure policy' },
              { ref: 'II.6', name: 'Information on vulnerabilities shared' },
              { ref: 'II.7', name: 'Updates distributed securely' },
              { ref: 'II.8', name: 'Security updates free and timely' },
            ],
          },
        ],
      },
      map: {
        title: 'Where the evidence comes from.',
        lead: 'The requirements resysto answers from its registers today, and the module each one comes from.',
        rows: [
          { ref: 'Art. 13(2)', name: 'Cybersecurity risk assessment across the product’s lifecycle', where: ['cybergov:Risk management'] },
          { ref: 'I.2(a)', name: 'No known exploitable vulnerabilities when the product ships', where: ['cyberdev:Code findings', 'cyberops:Vulnerabilities'] },
          { ref: 'II.1', name: 'Components and vulnerabilities documented, with a software bill of materials', where: ['cyberdev:Code repositories'] },
          { ref: 'II.2', name: 'Vulnerabilities addressed and remediated without delay', where: ['cyberdev:Code findings', 'cybergov:Gaps and remediation roadmap'] },
          { ref: 'II.3', name: 'Regular security tests and reviews', where: ['cyberdev:Code findings', 'cyberdev:Security policies'] },
          { ref: 'II.5', name: 'A coordinated vulnerability disclosure policy', where: ['cybergov:Documents'] },
          { ref: 'Art. 13(12–13)', name: 'Technical documentation and the EU declaration of conformity, kept for ten years', where: ['cybergov:Documents'] },
        ],
      },
      next: {
        title: 'Next on the roadmap',
        text: 'Cyber Resilience Act readiness is in progress for the first half of 2027: the reporting of Article 14, which applies since 11 September 2026, and secure development with SBOMs built on CyberDev. Until then, a report is recorded on its incident like any other notification to an authority.',
        link: 'See the roadmap',
        href: '/roadmap/#phase-5',
      },
    },

    aiact: {
      meta: {
        title: 'AI Act · resysto',
        description: 'The AI Act, the General-Purpose AI Code of Practice and ISO/IEC 42001, assessed requirement by requirement, with the evidence drawn from the registers resysto already keeps.',
      },
      kicker: 'Regulation (EU) 2024/1689',
      title: 'The AI Act, by the risk each system carries.',
      lead: 'The AI Act sorts AI systems by risk: some practices are banned, high-risk systems carry most of the obligations, others owe transparency, and general-purpose models have rules of their own. resysto carries the regulation, the General-Purpose AI Code of Practice and ISO/IEC 42001, the management system standard for AI.',
      tiersLabel: 'The AI Act by risk tier, with the requirements the library assesses for each',
      tiers: [
        { name: 'Prohibited practices', ref: 'Art. 5', text: 'Banned since 2 February 2025', n: 1 },
        { name: 'High-risk AI systems', ref: 'Art. 6–27, 47–49, 72–73', text: 'Risk management, data, documentation, human oversight, conformity and registration', n: 26 },
        { name: 'Transparency', ref: 'Art. 50', text: 'People told when they deal with an AI system or AI-generated content', n: 1 },
        { name: 'Minimal risk', ref: 'Art. 4', text: 'Nothing of their own beyond the AI literacy every provider and deployer owes', n: 1 },
      ],
      gpai: { name: 'General-purpose AI models', ref: 'Art. 53–55', text: 'Obligations of the model providers, with more for models with systemic risk', n: 3 },
      libraries: {
        title: 'Three libraries, one catalogue.',
        items: [
          { id: 'eu-ai-act-2024', text: 'The regulation, scoped to the kind of system: high-risk, transparency or general-purpose model.' },
          { id: 'eu-gpai-code-of-practice-2025', text: 'Transparency, copyright, and safety and security for providers of general-purpose models, systemic risk on its own.' },
          { id: 'int-iso-42001-2023', text: 'The management system for AI: 32 clause requirements and the 38 controls of its Annex A.' },
        ],
      },
      map: {
        title: 'Where the evidence comes from.',
        lead: 'The articles resysto answers from the registers it already keeps, and the module each one comes from.',
        rows: [
          { ref: 'Art. 4', name: 'AI literacy of staff and of the people who operate AI systems', where: ['cybergov:People and training'] },
          { ref: 'Art. 9', name: 'A risk management system across the lifecycle', where: ['cybergov:Risk management'] },
          { ref: 'Art. 10', name: 'Governance of training, validation and testing data', where: ['cybergov:Privacy', 'cybergov:Assets'] },
          { ref: 'Art. 11, 18', name: 'Technical documentation, drawn up and kept', where: ['cybergov:Documents'] },
          { ref: 'Art. 15', name: 'Accuracy, robustness and cybersecurity', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: 'Art. 25', name: 'Responsibilities along the AI value chain', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 27', name: 'Fundamental rights impact assessment, which can build on the DPIA', where: ['cybergov:Privacy'] },
          { ref: 'Art. 73', name: 'Serious incidents reported to the market surveillance authority', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
    },

    gdpr: {
      meta: {
        title: 'GDPR · resysto',
        description: 'The GDPR for controllers and processors, with the register of processing activities, the rights impact assessment, processors under contract and breaches notified within 72 hours.',
      },
      kicker: 'Regulation (EU) 2016/679',
      title: 'Personal data, accounted for activity by activity.',
      lead: 'The GDPR asks a controller to know what it processes, why, on whom and with whom, and to show the processing is lawful, necessary and secure. resysto keeps the register of processing activities, runs the impact assessment where a screening asks for one, and tracks a breach to its notification within 72 hours.',
      record: {
        label: 'A processing activity in the register, and what it passes before it goes active',
        register: 'Register of processing activities',
        name: 'Video surveillance of the premises',
        fields: [
          { k: 'Role', v: 'Controller' },
          { k: 'Purposes', v: 'Security of people and premises' },
          { k: 'Data subjects', v: 'Employees; visitors' },
          { k: 'Personal data', v: 'Images' },
          { k: 'Recipients', v: 'Security provider' },
          { k: 'Transfers', v: 'None' },
          { k: 'Retention', v: '72 hours' },
        ],
        stepsLabel: 'Before it goes active',
        steps: ['Proposed', 'Screening: assessment required', 'Rights impact assessment approved', 'Active'],
      },
      scope: {
        title: 'Controller or processor.',
        text: 'An assessment is scoped to the role the organization plays. A processor answers what the regulation asks of processors; a controller answers all of it.',
        items: [
          { value: '42', label: 'requirements for a controller' },
          { value: '18', label: 'requirements for a processor' },
        ],
      },
      map: {
        title: 'Where the evidence comes from.',
        lead: 'The articles a supervisory authority reads first, and the module each one is answered from.',
        rows: [
          { ref: 'Art. 28', name: 'Processors bound by a contract with the required terms', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 30', name: 'Records of processing activities', where: ['cybergov:Privacy'] },
          { ref: 'Art. 32', name: 'Security of processing', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: 'Art. 33', name: 'A personal data breach notified to the supervisory authority within 72 hours', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 34', name: 'The breach communicated to the people it affects', where: ['cyberops:Notifications to the authorities'] },
          { ref: 'Art. 35–36', name: 'Data protection impact assessment and prior consultation', where: ['cybergov:Privacy'] },
          { ref: 'Art. 37–39', name: 'The data protection officer, designated and consulted', where: ['cybergov:People and training', 'cybergov:Privacy'] },
          { ref: 'Art. 44–49', name: 'Transfers to third countries, each on a named safeguard', where: ['cybergov:Privacy'] },
        ],
      },
    },
  },

  // /roadmap/. The phases follow the roadmap on the old site's develop branch (December 2026).
  // `q` is the span of a phase in quarters from Q2 2025, end excluded.
  roadmap: {
    meta: {
      title: 'Roadmap · resysto',
      description: 'What resysto has shipped and what comes next: six phases from the first governance application to the Cyber Resilience Act, the AI agent and what we mean to explore after.',
    },
    kicker: 'Roadmap',
    title: 'What is built, and what comes next.',
    lead: 'resysto is built in phases. Four are done, the fifth is under way, and the sixth is a set of ideas we will test with customers before we commit to them.',
    chart: { label: 'The six phases of the roadmap, quarter by quarter', today: 'Today' },
    status: { done: 'Shipped', now: 'In progress', later: 'Under consideration' },
    /** The letter before a quarter's number on the chart. */
    quarter: 'Q',
    phase: (n: number) => `Phase ${n}`,
    focus: 'Technical focus',
    shipped: {
      title: 'Already shipped.',
      lead: 'The first four phases, most recent first. Each one is in the product today.',
    },
    note: { text: 'Dates may move with what customers ask for. Each release is announced on the blog.', link: 'Read the blog', href: '/blog/' },
    phases: [
      {
        n: 1,
        when: 'Q2–Q3 2025',
        q: [0, 2],
        status: 'done',
        title: 'The governance application',
        short: 'Governance',
        text: 'The first application, vCISO, now CyberGov: governance, assets, tools and security posture, with the documents behind them.',
        items: [
          { name: 'The vCISO application', text: 'Governance, assets, tools and security posture, in the application now called CyberGov.', href: '/features/cybergov/' },
          { name: 'Document management', text: 'A document repository with semantic indexing, templates adopted from the MSSP hub, and documents linked to controls as evidence.' },
          { name: 'Onboarding and handbook', text: 'The onboarding journey and the platform documentation.' },
        ],
        focus: ['The module architecture of the first application', 'Document storage with semantic search'],
      },
      {
        n: 2,
        when: 'Q4 2025',
        q: [2, 3],
        status: 'done',
        title: 'MSSPs and incident management',
        short: 'MSSPs and incidents',
        text: 'The hub for managed service providers, and incident management with its workflows.',
        items: [
          { name: 'Multi-tenant access for MSSPs', text: 'A console from which a managed service provider runs the tenants of its clients.', href: '/partners/' },
          { name: 'Incident management', text: 'Incident handling with its workflows and automation, today part of CyberOps.', href: '/features/cyberops/' },
        ],
        focus: ['Multi-tenant architecture', 'Workflow automation'],
      },
      {
        n: 3,
        when: 'Q1–Q2 2026',
        q: [3, 5],
        status: 'done',
        title: 'Connectors, AI and reporting',
        short: 'Connectors and AI',
        text: 'The first connectors to the tools in use, AI services on the platform data, reporting, and the controls an enterprise expects.',
        items: [
          { name: 'Knowledge graph', text: 'A GraphRAG over the platform data, so that assistance draws on the context of each organization.' },
          { name: 'AI assistant', text: 'Recommendations and automation, such as a first pass on a security assessment or a supplier questionnaire for a person to confirm.' },
          { name: 'Connectors', text: 'Ten at launch across security tools and CMDBs. The family has since grown to 34, with on-premises collectors.', href: '/features/platform-services/' },
          { name: 'Reporting', text: 'Analytics on posture, gaps and remediation plans, with exports for each tenant.' },
          { name: 'Enterprise controls', text: 'Finer role management and an audit trail.' },
        ],
        focus: ['APIs for third-party integrations', 'Enterprise-grade security and compliance'],
      },
      {
        n: 4,
        when: 'Q3–Q4 2026',
        q: [5, 7],
        status: 'done',
        title: 'Regulations, risk and three new applications',
        short: 'Regulations and three apps',
        text: 'European regulatory coverage, identity and risk governance, and three new applications: CyberOps, CyberBoard and CyberDev.',
        items: [
          { name: 'CyberOps', text: 'Security operations in one application: vulnerabilities, advisories, configuration baselines, network flows and incident management.', href: '/features/cyberops/' },
          { name: 'CyberBoard', text: 'For top management and the board: a dashboard, board training, ongoing incidents and a periodic PDF report.', href: '/features/cyberboard/' },
          { name: 'CyberDev', text: 'The first release for secure development: code repositories with SBOMs, triage of code-scanning findings from SARIF, GitHub, SonarQube, Snyk and DefectDojo, and security policies counted as evidence.', href: '/features/cyberdev/' },
          { name: 'Identity and access', text: 'Identities, access recertification, identity risk and remote access paths, read from Microsoft 365, Google Workspace and Active Directory.' },
          { name: 'Risk management', text: 'Impact reference tables, business impact assessment, a threat register, the cyber risk register with treatment plans, continuity tests, assurance and an exceptions register.' },
          { name: 'Incident management', text: 'The NIS 2 significance test, table-top exercises, lessons learned and notifications to the authorities of each country.' },
          { name: 'Document lifecycle', text: 'Approval tied to the exact revision, with documents read in place from SharePoint, OneDrive, Google Drive, Dropbox, S3 and WebDAV.' },
          { name: 'Compliance calendar', text: 'Deadlines, periodic reviews and reminders in one view.' },
          { name: 'More evidence from the tools in use', text: '34 connectors and on-premises collectors, with posture checks, configuration baselines and backup immutability checks.' },
          { name: 'MCP server and API tokens', text: 'AI agents work in resysto through an MCP server, with API tokens that carry the permissions of the user who issued them.', href: '/ai-integrations/' },
          { name: 'Languages and libraries', text: 'The application in Spanish and French as well as Italian and English, and 88 regulatory libraries: NIS 2 wherever it was transposed, DORA, GDPR, AI Act, Data Act, CRA, ISO 22301, ISO 42001 and IEC 62443.', href: '/frameworks/' },
        ],
        focus: ['Domain models reused across regulatory frameworks', 'A family of 34 connectors, with on-premises collectors for networks the cloud cannot reach', 'One permissions model for people, API tokens and AI agents'],
      },
      {
        n: 5,
        when: 'Q1–Q2 2027',
        q: [7, 9],
        status: 'now',
        title: 'The Cyber Resilience Act, an AI agent and operational depth.',
        short: 'CRA and the AI agent',
        text: 'Readiness for the Cyber Resilience Act, an AI agent beside every page, and deeper coverage of change, vulnerabilities, detection and suppliers.',
        items: [
          { name: 'Cyber Resilience Act', text: 'The reporting obligations, applicable since September 2026, and secure development with SBOMs built on CyberDev, ahead of full application on 11 December 2027.', href: '/frameworks/cra/' },
          { name: 'AI agent panel', text: 'An assistant beside every page, aware of what you are looking at, with conversations you can return to.' },
          { name: 'Enterprise SSO', text: 'Sign-in through the customer’s own identity provider.' },
          { name: 'Change and configuration', text: 'A change register, configuration drift against the approved baselines, and the systems reaching end of support.' },
          { name: 'Vulnerability prioritization', text: 'Priority by exploitability, exposure and asset criticality, with remediation SLAs.' },
          { name: 'Detection coverage', text: 'The monitoring plan, log-source coverage and SIEM posture, without ingesting the logs themselves.' },
          { name: 'Keys and certificates', text: 'An inventory of keys and certificates, with encryption evidence on assets and network flows.' },
          { name: 'Supplier lifecycle', text: 'Due diligence, onboarding and exit, and a clear view of how each supplier reaches your systems.' },
          { name: 'More connectors', text: 'New sources of evidence, such as Cloudflare, secure web gateways and DNS filtering.' },
          { name: 'Messaging channels', text: 'Notifications and collaboration through Microsoft Teams, Slack and Matrix.' },
        ],
        focus: ['Agentic AI on the same permissions model as people', 'Domain models reused across frameworks'],
      },
      {
        n: 6,
        when: 'H2 2027 onwards',
        q: [9, 11],
        status: 'later',
        title: 'Ideas we will test first.',
        short: 'Under consideration',
        text: 'What we mean to explore and validate with customers before it becomes a commitment.',
        items: [
          { name: 'Governance led by threat intelligence' },
          { name: 'Incident management driven by generative AI' },
          { name: 'Continuous attack surface analysis' },
          { name: 'More integrations with external tools' },
          { name: 'Agentic AI skills and workflows' },
          { name: 'A multi-agent architecture' },
          { name: 'Compliance modules for specific industries' },
        ],
        focus: [],
      },
    ],
    final: {
      title: 'Tell us what matters to you.',
      text: 'Share your priorities and help decide what resysto builds next.',
      cta: 'Book a demo',
      secondary: 'Write to us',
      secondaryHref: 'mailto:support@resysto.io',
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

  // /solutions/enterprise/. The six activities and the case study follow a proof of concept with a group's
  // governance team (November 2026); every claim is checked against aio's handbook.
  enterprise: {
    meta: {
      title: 'For enterprise and groups · resysto',
      description: 'resysto for the security governance of a large organization or a group of companies: posture measured the same way in every company, gaps turned into one programme, suppliers, KPIs and board reporting on the same data.',
    },
    kicker: 'For enterprise and groups',
    title: 'Security governance for a whole group, on one set of data.',
    lead: 'For the CISO office that measures, improves and reports the security of many companies. resysto turns the activities that live on spreadsheets, email and meetings into one continuous cycle. The AI does the first pass, the team decides.',
    cta: 'Book a demo',
    secondary: 'Read the case study',
    secondaryHref: '#case',

    activities: {
      label: 'Six activities, one cycle',
      title: 'From the manual process to the platform.',
      lead: 'Each activity hands its output to the next: the assessment raises the gaps, the gaps become the programme, the programme and the posture go to the board. Nothing starts again from scratch at the next cycle.',
      today: 'Today',
      with: 'With resysto',
      items: [
        {
          name: 'Posture assessment',
          today: 'Spreadsheets for NIST CSF and CIS filled in requirement by requirement in every company, scores given by hand and reconciled between the two. The assessment is out of date as soon as it closes.',
          with: 'The AI fills in each requirement from documents and tool data and cites the page; the analyst confirms. One maturity scale for the group, and an answer carries over to the equivalent requirements of the other frameworks. A revised document flags the requirements that rely on it.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Documents' }],
        },
        {
          name: 'Security programme',
          today: 'Requirements below the threshold copied out of the assessment, duplicates merged by hand, the remediation plan written in Word and its progress rebuilt from status reports.',
          with: 'A gap opens on every requirement below the threshold, one per deficiency across frameworks. Remediations are grouped into projects with owners, dependencies and a board, and a gap closes when its work is done.',
          modules: [{ app: 'cybergov', name: 'Gaps and remediation roadmap' }],
        },
        {
          name: 'Compliance',
          today: 'One compliance matrix per regulation, and the same evidence gathered again for every audit and every authority.',
          with: 'Every library is mapped to one catalogue of requirements and controls, so evidence gathered once serves NIS 2, ISO 27001, NIST CSF and CIS. The NIS 2 workbench prepares the filings from the same registers.',
          modules: [{ app: 'platform-services', name: 'Regulatory libraries' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Supply chain risk',
          today: 'A supplier list kept in a spreadsheet, criticality judged by the type of supply rather than by what it affects, questionnaires sent by email.',
          with: 'One register shared with NIS 2, risk rated on five criteria, a graph of the services and customers each supplier affects, verification campaigns and the contract clauses its risk calls for.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'Security KPIs',
          today: 'Figures pulled by hand from each console and normalised in spreadsheets, apart from the assessment. Every new indicator the board asks for means a new extract.',
          with: 'Connectors read the tools on a schedule. Posture checks and vulnerabilities land next to the requirements they bear on, so practice is measured beside policy, and the data exports to the BI tools already in use.',
          modules: [{ app: 'platform-services', name: 'Connectors' }, { app: 'cyberops', name: 'Posture checks' }, { app: 'cyberops', name: 'Vulnerabilities' }],
        },
        {
          name: 'Executive reporting',
          today: 'Slides built by hand for every board meeting, with figures already dated when they are shown. Approvals and training traced in minutes and emails.',
          with: 'A board dashboard always current, for one company or the whole group, and a periodic report ready to hand over. Plan approvals, board training and acknowledged incident updates are kept as evidence.',
          modules: [{ app: 'cyberboard', name: 'Dashboard' }, { app: 'cyberboard', name: 'Periodic report' }, { app: 'cyberboard', name: 'Board training' }],
        },
      ],
    },

    case: {
      label: 'Case study',
      title: 'A group’s governance team, activity by activity.',
      when: 'Proof of concept · November 2026',
      context: 'An Italian group of companies in regulated digital services, several of them in scope of NIS 2. Its Cyber Security Governance function measures and reports the posture of every company through six activities, run until now on spreadsheets, email and meetings. In a proof of concept on the group’s own tenant, each activity was matched to the modules that replace its manual steps.',
      facts: [
        { value: '106/106', label: 'NIST CSF 2.0 requirements assessed, each answer marked AI, Human or Derived' },
        { value: '116/116', label: 'NIS 2 baseline measures of the Italian ACN assessed, for an essential entity' },
        { value: '6', label: 'governance activities matched to the modules that replace their manual steps' },
      ],
      findings: {
        title: 'What the proof of concept showed',
        items: [
          { name: 'Posture', text: 'The AI pre-filled the requirements with notes on the platform data and the documents, citing the page of the policy it relied on. Answers given on the NIS 2 measures carried over to the matching NIST CSF requirements, with what they cover and what they leave out.' },
          { name: 'Programme', text: 'The gaps came out of the assessment, with proposals to merge duplicates. Remediations were grouped into projects by security domain, and one remediation could serve gaps under the ACN measures, CIS and NIST CSF at once.' },
          { name: 'Supply chain', text: 'The supplier register of a whole company was imported once, and the same records serve third-party risk and the NIS 2 relevant-supplier filing.' },
          { name: 'Board', text: 'The board dashboard showed open gaps by severity and the posture of each framework and company, read from the records the team works on.' },
        ],
      },
      next: {
        title: 'What comes next',
        items: [
          'Connect the security tools, so posture checks and vulnerabilities measure practice next to policy',
          'Assess the suppliers already in the register, the most critical first',
          'Value the risk scenarios, so the board sees its top risks against the threshold',
          'Plan the training the management bodies owe under NIS 2',
        ],
      },
      outcome: 'From a team that collects and consolidates data to a team that analyses, decides and steers the group.',
    },

    levers: {
      label: 'What changes for the team',
      title: 'Faster, and easier to defend.',
      items: [
        { name: 'Speed', text: 'The AI does the first pass on documents and data, and the team validates. Gaps and remediations come out of the assessment, the report out of the daily work.' },
        { name: 'Answers you can defend', text: 'Every answer cites its evidence, down to the passage, and says whether the AI, a person or another framework gave it. One maturity scale and one gap threshold for the whole group.' },
        { name: 'One view of the group', text: 'Posture, gaps, plans, suppliers and incidents for each company in one place, and a view for the board that records the accountability of top management.' },
        { name: 'Scale and reuse', text: 'One piece of evidence serves several regimes, one supplier register serves NIS 2, risk and contracts. New companies and new rules join without starting over.' },
      ],
    },

    final: {
      title: 'See resysto on your group’s frameworks.',
      text: 'Book a session with our team on demo data, or start a trial with the companies and the tools you already have.',
      cta: 'Book a demo',
      secondary: 'Write to us',
      secondaryHref: 'mailto:support@resysto.io',
    },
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
    },
    platform: {
      // The hero's base: one figure per group, keyed by the group names in src/content/apps/platform-services.
      groups: {
        'Integrations': { value: '34', text: 'connectors to the tools already in place, and collectors inside your network' },
        'Artificial intelligence': { value: 'Italy', text: 'open models on our own servers. The AI proposes, a person decides.' },
        'Openness': { value: 'MCP', text: 'and an API for Claude, Codex, Cursor and your scripts, with your own permissions' },
        'Content': { value: '80+', text: 'regulatory libraries on one catalogue, in four languages' },
      },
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
      languages: ['Aa', 'Αα', 'Яя', '文字', 'أب'],
      // src/components/KnowledgeGraph.astro: an example organization, not a customer's data.
      graph: {
        label: 'An example knowledge graph: an organization’s suppliers, assets, services, people, controls, requirements, documents and incidents, and how they are linked',
        ask: 'Ask',
        hint: 'Hover a node to see what it is linked to.',
        types: {
          supplier: 'Supplier',
          asset: 'Asset',
          service: 'Business service',
          person: 'Person',
          control: 'Control',
          requirement: 'Requirement',
          document: 'Document',
          incident: 'Incident',
          vulnerability: 'Vulnerability',
          gap: 'Gap',
        },
        nodes: {
          cloudhost: 'Cloudhost',
          contract: 'Hosting contract',
          payrollsaas: 'Payroll SaaS',
          soc: 'Managed SOC',
          cve: 'Critical CVE',
          web: 'web-prod-01',
          db: 'db-orders',
          vault: 'Backup vault',
          laptops: '142 laptops',
          payroll: 'Payroll',
          phishing: 'Phishing, 12 Dec',
          shop: 'E-commerce',
          ad: 'Active Directory',
          mail: 'Mailboxes',
          itm: 'IT manager',
          supplierc: 'Supplier review',
          email: 'Email',
          cfo: 'CFO',
          backupc: 'Backup and restore',
          mfa: 'MFA',
          gap: 'Restores never tested',
          policy: 'Backup policy.pdf',
          r21d: 'NIS 2 · 21(2)(d)',
          r21c: 'NIS 2 · 21(2)(c)',
          a813: 'ISO 27001 · A.8.13',
          a85: 'ISO 27001 · A.8.5',
        },
        queries: [
          { q: 'If Cloudhost goes down, what stops?', a: ['E-commerce stops', 'The backups sit at the same supplier', 'NIS 2 Article 21(2)(c) is at risk'] },
          { q: 'What proves ISO 27001 A.8.13?', a: ['Backup policy.pdf, page 4', 'The backup vault’s immutability check', 'Still open: restores never tested'] },
          { q: 'What did the phishing incident touch?', a: ['Reported by the Managed SOC', 'The CFO’s mailbox', 'MFA, for ISO 27001 A.8.5'] },
        ],
      },
    },
  },
  about: {
    meta: {
      title: 'About · resysto',
      description: 'Why we built resysto, and the company behind it: Agorà Security, a cybersecurity company in Vicenza, Italy.',
    },
    kicker: 'About',
    title: 'Why we built resysto.',
    lead: 'To move organizations from ad-hoc security work to a security program: structured, measurable, and within reach of organizations of every size.',
    card: {
      label: 'The company',
      name: 'Agorà Security S.r.l.',
      address: 'Viale Sant’Agostino 136, 36100 Vicenza, Italy',
      facts: [
        { label: 'Certified', value: 'ISO/IEC 27001, ISO/IEC 27017, ISO 9001' },
        { label: 'Built and hosted', value: 'In Europe, from the web application to the AI servers' },
        { label: 'VAT', value: 'IT04450760246' },
      ],
    },
    story: {
      title: 'Security management should not need a large budget.',
      text: [
        'resysto was created to help organizations move from ad-hoc security work to a programmatic approach. Managing cybersecurity well should not take a large budget or a team of specialists: it should be structured, measurable and within reach of organizations of every size.',
        'That means automation where the work repeats, clear workflows where people decide, and evidence behind every answer.',
      ],
    },
    // The name and the mark, read part by part.
    mark: {
      title: 'The name and the mark.',
      lead: 'Every part of resysto means something: the name and the mark tell the same story.',
      name: [
        { part: 'res', text: 'From resilient: security that bends without breaking.' },
        { part: 'y', text: 'For cyber: the digital domain we defend.' },
        { part: 'sto', text: 'From estote parati, the Scout motto “be prepared”: readiness by design.' },
      ],
      symbol: [
        { name: 'The hexagon', text: 'Protection and structure: a security cell, auditable by design.' },
        { name: 'The curved y', text: 'Cyber: the letter at the heart of resysto.' },
        { name: 'Arms reaching up', text: 'Readiness and resilience: be prepared, recover and reach higher.' },
        { name: 'Straight and curved', text: 'The rigour of the hexagon meets the human, organic stroke of the y.' },
      ],
    },
    approach: {
      title: 'How we work',
      items: [
        { name: 'People', text: 'Tools that support security teams rather than replace them.' },
        { name: 'Process', text: 'Structured frameworks that adapt to your organization.' },
        { name: 'Technology', text: 'A platform built to connect to the tools you already run and to automate the work.' },
      ],
    },
    contact: {
      title: 'Contact us',
      items: [
        { name: 'Questions and support', email: 'support@resysto.io' },
        { name: 'Partnerships', email: 'partners@resysto.io' },
      ],
    },
  },

  access: {
    meta: {
      title: 'Book a demo or request a trial · resysto',
      description: 'See resysto in action: book a guided demo with our team, or request a trial tenant to evaluate the platform on your own organization.',
    },
    kicker: 'Book a demo',
    title: 'Book a demo or request a trial.',
    lead: 'resysto is in production with organizations and service providers today. Book a guided demo to see it on realistic data, or request a trial tenant to evaluate it on your own organization.',
    cta: 'Request a demo or trial',
    secondary: 'Write to us',
    secondaryHref: 'mailto:support@resysto.io',
    steps: {
      label: 'What happens next',
      items: [
        { title: 'Tell us what you need', text: 'A little about your organization and what you want to see.' },
        { title: 'We get back to you', text: 'Our team writes to you to arrange the session or the trial.' },
        { title: 'A demo or a trial', text: 'A guided tour on realistic data, or a trial tenant of your own.' },
      ],
    },
    see: {
      title: 'What you will see',
      lead: 'One platform with four applications for your own organization, and a hub for service providers who manage several clients.',
      consoles: [
        {
          name: 'resysto platform',
          for: 'For organizations, their boards, security and IT teams, and development teams.',
          items: [
            ['CyberBoard', 'Board dashboard, board training, ongoing incidents and a periodic PDF report'],
            ['CyberGov', 'Assets, identities and documents in one register'],
            ['CyberGov', 'Posture assessments filled in by the AI, citing document and page'],
            ['CyberGov', 'Gaps and remediation roadmap, risk with BIA, continuity, third parties and privacy'],
            ['CyberOps', 'Vulnerabilities, advisories, configuration baselines, posture checks and network flows'],
            ['CyberOps', 'Incidents with the NIS 2 significance test and notifications to the authorities'],
            ['CyberDev', 'Repositories with their SBOMs, code findings and security policies'],
            ['Platform', '34 connectors and on-premises collectors that read your tools'],
            ['Platform', '80+ regulatory libraries, among them NIS 2, ISO 27001, NIST CSF 2.0, DORA and the AI Act'],
          ],
        },
        {
          name: 'MSSP hub',
          for: 'For managed service providers, MSSPs and consultancies serving several clients.',
          items: [
            ['Tenants', 'A separate tenant for each client, with its own data and accounts, created from the hub'],
            ['Catalog', 'Shared document templates, regulatory libraries and assessment scales'],
            ['Marketplace', 'The services you offer to clients, and the quotation requests that come back'],
            ['Accounts', 'Each account limited to the organizations you choose'],
            ['Jobs', 'The background work of every tenant in one queue'],
          ],
        },
      ],
    },
    trust: {
      title: 'Access and support',
      columns: [
        {
          title: 'Access',
          items: [
            'Roles, and a scope of organizations, for each account',
            'API tokens with the account’s own permissions, revocable at any time',
            'Sign-in slowed after wrong passwords, without ever locking the account',
            'Runs in the browser: nothing to install',
          ],
        },
        {
          title: 'Help',
          items: [
            'The handbook, inside the product',
            'Report a problem from any page, with a screenshot',
            'Support at support@resysto.io',
          ],
        },
      ],
    },
    final: {
      text: 'Already a customer and need help with your console?',
      link: 'Write to support',
      href: 'mailto:support@resysto.io',
    },
  },
};
