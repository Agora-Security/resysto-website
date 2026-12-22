import en from './en';

// Italian. Translated: the layout and the homepage. Every other section is the English one until
// it is translated here; the links point to the English pages that exist.
export default {
  ...en,
  skip: 'Vai al contenuto',
  meta: {
    title: 'resysto · Resilienza informatica basata sulle evidenze',
    description:
      'resysto legge i tool di sicurezza già in uso, tiene aggiornata la postura NIS 2, ISO 27001 e NIST CSF e porta un incidente dalla prima segnalazione alla notifica. Una piattaforma per la sicurezza, le operations e il CdA.',
  },

  announcement: {
    text: 'resysto ora è quattro applicazioni su un unico insieme di dati.',
    link: 'Scopri cosa è cambiato',
    href: '/blog/whats-new-four-applications/',
  },

  nav: {
    label: 'Principale',
    menu: 'Menu',
    home: { href: '/it/', label: 'Home di resysto' },
    items: [
      {
        label: 'Piattaforma',
        items: [
          { name: 'Panoramica', desc: 'Quattro applicazioni su un unico insieme di dati', href: '/features/' },
          { name: 'Servizi di piattaforma', desc: 'Connettori, collector, motore AI e librerie normative', href: '/features/platform-services/' },
          { name: 'Roadmap', desc: 'Cosa stiamo costruendo', href: '/roadmap/' },
        ],
      },
      {
        label: 'App',
        items: [
          { name: 'CyberGov', desc: 'Governance, compliance, rischio e terze parti', href: '/features/cybergov/' },
          { name: 'CyberOps', desc: 'Vulnerabilità, incidenti e notifiche', href: '/features/cyberops/' },
          { name: 'CyberBoard', desc: 'Cosa deve sapere il CdA, e la prova che lo sa', href: '/features/cyberboard/' },
          { name: 'CyberDev', desc: 'Repository, finding del codice e policy di sicurezza', href: '/features/cyberdev/' },
        ],
      },
      { name: 'AI & MCP', href: '/ai-integrations/' },
      {
        label: 'Framework',
        items: [
          { name: 'Catalogo', desc: 'Tutte le 88 librerie: normativa UE, standard e testi nazionali', href: '/frameworks/' },
          { name: 'NIS 2', desc: 'In ogni stato membro che l’ha recepita', href: '/frameworks/nis2/' },
          { name: 'NIS 2 in Italia', desc: 'Misure di base ACN, adempimenti e CSIRT Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', desc: 'Il regolamento con i suoi RTS e ITS', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', desc: 'Sviluppo sicuro per i prodotti con elementi digitali', href: '/frameworks/cra/' },
          { name: 'AI Act', desc: 'Per livello di rischio, con la ISO/IEC 42001 accanto', href: '/frameworks/ai-act/' },
          { name: 'GDPR', desc: 'Per titolari e responsabili del trattamento', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', desc: 'E gli altri standard ISO e NIST', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', desc: 'Diciotto controlli in tre gruppi di implementazione', href: '/frameworks/cis-controls/' },
        ],
      },
      {
        label: 'Soluzioni',
        items: [
          { name: 'PMI', desc: 'Governance della sicurezza senza un CISO a tempo pieno', href: '/solutions/smb/' },
          { name: 'Enterprise', desc: 'Un’unica fonte di verità per i team di sicurezza', href: '/solutions/enterprise/' },
          { name: 'Programma partner', desc: 'Per MSSP e consulenti', href: '/partners/' },
        ],
      },
      { name: 'Blog', href: '/blog/' },
    ],
    cta: { name: 'Prenota una demo', href: '/access/' },
  },

  footer: {
    tagline: 'La piattaforma di resilienza informatica per la normativa europea. Made in Italy da Agorà Security.',
    columns: [
      {
        title: 'Piattaforma',
        links: [
          { name: 'Panoramica', href: '/features/' },
          { name: 'Servizi di piattaforma', href: '/features/platform-services/' },
          { name: 'Agenti AI e MCP', href: '/ai-integrations/' },
        ],
      },
      {
        title: 'App',
        links: [
          { name: 'CyberGov', href: '/features/cybergov/' },
          { name: 'CyberOps', href: '/features/cyberops/' },
          { name: 'CyberBoard', href: '/features/cyberboard/' },
          { name: 'CyberDev', href: '/features/cyberdev/' },
        ],
      },
      {
        title: 'Framework',
        links: [
          { name: 'NIS 2', href: '/frameworks/nis2/' },
          { name: 'NIS 2 in Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
          { name: 'AI Act', href: '/frameworks/ai-act/' },
          { name: 'GDPR', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', href: '/frameworks/cis-controls/' },
          { name: 'Tutte le librerie', href: '/frameworks/' },
        ],
      },
      {
        title: 'Soluzioni',
        links: [
          { name: 'PMI', href: '/solutions/smb/' },
          { name: 'Enterprise', href: '/solutions/enterprise/' },
          { name: 'Programma partner', href: '/partners/' },
        ],
      },
      {
        title: 'Risorse',
        links: [
          { name: 'Blog', href: '/blog/' },
          { name: 'Roadmap', href: '/roadmap/' },
        ],
      },
      {
        title: 'Azienda',
        footerOnly: true,
        links: [
          { name: 'Chi siamo', href: '/about/' },
          { name: 'Prenota una demo', href: '/access/' },
          { name: 'support@resysto.io', href: 'mailto:support@resysto.io' },
        ],
      },
      {
        title: 'Note legali',
        footerOnly: true,
        links: [
          { name: 'Informativa privacy', href: '/privacy/' },
          { name: 'Cookie policy', href: '/cookie/' },
          { name: 'Sub-responsabili', href: '/subprocessors/' },
        ],
      },
    ],
    legal: '© 2026 Agorà Security S.r.l. · P. IVA IT04450760246',
    languages: 'Lingua',
  },

  home: {
    latest: { title: 'Dal blog', all: 'Tutti gli articoli' },

    hero: {
      title: 'Resilienza informatica basata sulle evidenze, non sui questionari.',
      lead: 'resysto legge i tool di sicurezza già in uso, tiene aggiornata la postura NIS 2, ISO 27001 e NIST CSF e porta un incidente dalla prima segnalazione fino alla notifica all’autorità.',
      cta: 'Prenota una demo',
      secondary: 'Scopri la piattaforma',
      secondaryHref: '/features/',
      note: 'Con il nostro team su dati demo, oppure in prova sui vostri.',
      imageAlt: 'Compilazione di un assessment CIS Controls v8.1: l’elenco dei requisiti, il requisito aperto, l’analisi AI e il punteggio di maturità',
      notesAlt: 'Note AI su un requisito: cosa dicono i dati di piattaforma e i documenti, e la sintesi',
    },

    proof: {
      facts: [
        { value: '80+', label: 'librerie normative, con la NIS 2 di ogni stato membro che l’ha recepita' },
        { value: '34', label: 'connettori e collector on-premise per i tool già in uso' },
        { value: '4', label: 'applicazioni su un unico insieme di dati, dalle operations al CdA' },
      ],
      connectorsLabel: 'Da dove legge resysto',
    },

    platform: {
      title: 'Quattro applicazioni. Un unico insieme di dati.',
      lead: 'Un asset registrato in CyberGov è lo stesso a cui punta una vulnerabilità in CyberOps. Un incidente gestito in CyberOps è quello che il CdA segue in CyberBoard. Nessuno copia informazioni da uno strumento all’altro.',
      more: 'Scopri',
      apps: [
        {
          name: 'CyberGov',
          title: 'Governance su evidenze reali',
          text: 'Postura rispetto a NIS 2, ISO 27001 o NIST CSF, compilata dall’AI a partire da documenti e tool, con un solo gap per ogni carenza, condiviso tra i framework.',
          href: '/features/cybergov/',
        },
        {
          name: 'CyberOps',
          title: 'Dalla prima segnalazione all’autorità',
          text: 'Vulnerabilità, controlli di postura e incidenti, con il test di significatività NIS 2 precompilato e l’autorità giusta già proposta.',
          href: '/features/cyberops/',
        },
        {
          name: 'CyberBoard',
          title: 'Cosa deve sapere il CdA',
          text: 'Postura, gap e incidenti in parole semplici, un report periodico pronto da consegnare e la prova che il vertice è stato informato e formato.',
          href: '/features/cyberboard/',
        },
        {
          name: 'CyberDev',
          title: 'Sviluppo sicuro',
          text: 'Repository con i loro SBOM e un’unica coda per i finding del codice, con policy di sicurezza i cui esiti valgono come evidenza.',
          href: '/features/cyberdev/',
          tag: 'In sviluppo',
        },
      ],
    },

    ai: {
      title: 'Un’AI che mostra le sue fonti.',
      lead: 'Il motore AI compila gli assessment a partire da documenti e tool, cita documento e pagina dietro ogni risposta e propone di unire i gap che registrano la stessa carenza. Ogni proposta la confermate o la scartate voi.',
      imageAlt: 'Proposte di unione dei gap: due gap aperti che per l’AI registrano la stessa carenza',
      services: [
        { name: 'Connettori e collector', text: 'EDR, scanner, identità, cloud, ITSM e codice, letti a calendario. I collector raggiungono le fonti interne alla rete senza VPN.' },
        { name: 'Risposte citate', text: 'Ogni risposta indica il documento e la pagina su cui si basa, così un auditor può verificarla.' },
        { name: 'Knowledge graph', text: 'Documenti, asset e requisiti collegati, così una domanda trova tutto ciò che la riguarda.' },
        { name: 'API e MCP', text: 'Token API e accesso MCP per i vostri agenti, con gli stessi permessi dell’interfaccia.' },
        { name: 'Librerie normative', text: 'Più di 80, mappate su un unico insieme di requisiti e controlli, così le evidenze si riusano tra i framework.' },
        { name: 'Un hub per molti clienti', text: 'Ogni cliente separato dagli altri, con modelli, librerie e scale condivisi, gestiti da un unico hub.' },
      ],
    },

    frameworks: {
      title: 'La NIS 2 come l’ha scritta ogni paese.',
      lead: 'La NIS 2 è una direttiva: ogni stato membro l’ha recepita nella propria legge, con la propria autorità e le proprie scadenze. resysto affianca i testi nazionali ai regolamenti UE e agli standard che chiedono gli auditor.',
      mapLabel: 'Stati membri il cui testo nazionale NIS 2 è in libreria',
      columns: [
        { title: 'Normativa UE', items: ['Direttiva NIS 2', 'DORA, con i suoi RTS e ITS', 'Cyber Resilience Act', 'AI Act', 'GDPR', 'Data Act', 'Regolamento macchine'] },
        { title: 'Standard', items: ['ISO/IEC 27001, 27017, 27018', 'ISO/IEC 42001', 'ISO 22301', 'NIST CSF 2.0', 'CIS Controls v8.1', 'IEC 62443'] },
        { title: 'Nazionali', items: ['Italia: NIS 2 (ACN), Legge 90/2024, misure minime AgID', 'Spagna: ENS', 'Germania: BSIG', 'Il recepimento NIS 2 di ogni stato membro'] },
      ],
      more: 'Vedi tutte le librerie',
      moreHref: '/frameworks/',
    },

    audiences: {
      title: 'Pensata per chi risponde della sicurezza.',
      items: [
        { name: 'PMI senza un team di sicurezza', text: 'Una governance da grande azienda senza assumere un CISO a tempo pieno. Si parte da ciò che tool e documenti già dicono.', link: 'Per le PMI', href: '/solutions/smb/' },
        { name: 'CISO di grandi aziende', text: 'Un’unica fonte di verità per governance e operations, processi coerenti tra i team e report per il CdA generati dai registri.', link: 'Per le enterprise', href: '/solutions/enterprise/' },
        { name: 'MSSP e consulenti', text: 'Lo stesso servizio di sicurezza per molte organizzazioni: ogni cliente separato, modelli condivisi e collector nella rete del cliente.', link: 'Programma partner', href: '/partners/' },
      ],
    },

    final: {
      title: 'Guardate resysto su dati demo.',
      text: 'Prenotate una sessione con il nostro team, oppure chiedete una prova e collegate i tool che già usate.',
      cta: 'Prenota una demo',
      secondary: 'Scriveteci',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },
} satisfies typeof en;
