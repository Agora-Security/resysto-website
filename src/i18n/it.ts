import en from './en';

// Italian: every section of en.ts, translated. The spread of the English dictionary is only a safety
// net for a key added to en.ts and not yet translated here. Paths stay as in English: they are
// rewritten to the Italian pages automatically.
export default {
  ...en,
  skip: 'Vai al contenuto',
  meta: {
    /** og:locale */
    locale: 'it_IT',
    title: 'resysto · Resilienza informatica basata sulle evidenze',
    description:
      'resysto legge i tool di sicurezza già in uso, tiene aggiornata la postura NIS 2, ISO 27001 e NIST CSF e porta un incidente dalla prima segnalazione alla notifica. Una sola piattaforma per la sicurezza, le operations e il CdA.',
  },

  announcement: {
    text: 'resysto ora è quattro applicazioni su un unico insieme di dati.',
    link: 'Scopri cosa è cambiato',
    href: '/blog/whats-new-four-applications/',
  },

  nav: {
    label: 'Principale',
    menu: 'Menu',
    home: { href: '/', label: 'Home di resysto' },
    items: [
      {
        label: 'Piattaforma',
        items: [
          { name: 'Panoramica', desc: 'Quattro applicazioni su un unico insieme di dati', href: '/features/' },
          { name: 'Servizi di piattaforma', desc: 'Connettori, collector, motore AI e librerie normative', href: '/features/platform-services/' },
          { name: 'Roadmap', desc: 'Cosa arriverà dopo', href: '/roadmap/' },
        ],
      },
      {
        label: 'App',
        items: [
          { name: 'CyberGov', desc: 'Governance, compliance, rischio e terze parti', href: '/features/cybergov/' },
          { name: 'CyberOps', desc: 'Vulnerabilità, incidenti e notifiche', href: '/features/cyberops/' },
          { name: 'CyberBoard', desc: 'Cosa deve sapere il CdA, e la prova che è stato informato', href: '/features/cyberboard/' },
          { name: 'CyberDev', desc: 'Repository, finding del codice e policy di sicurezza', href: '/features/cyberdev/' },
        ],
      },
      { name: 'AI e MCP', href: '/ai-integrations/' },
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
          { name: 'CIS Controls', desc: '18 controlli in tre gruppi di implementazione', href: '/frameworks/cis-controls/' },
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
      lead: 'resysto legge i tool di sicurezza già in uso, tiene aggiornata la vostra postura NIS 2, ISO 27001 e NIST CSF e porta un incidente dalla prima segnalazione fino alla notifica all’autorità.',
      cta: 'Prenota una demo',
      secondary: 'Scopri la piattaforma',
      secondaryHref: '/features/',
      note: 'Con il nostro team su dati demo, oppure in prova sui vostri dati.',
      imageAlt: 'Compilazione di un assessment CIS Controls v8.1: l’elenco dei requisiti, il requisito aperto, l’analisi AI e il punteggio di maturità',
      notesAlt: 'Note dell’AI su un requisito: cosa dicono i dati di piattaforma e i documenti, e la sintesi',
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
      lead: 'Il motore AI compila gli assessment a partire dai vostri documenti e dai vostri tool, cita documento e pagina dietro ogni risposta e propone di unire i gap che registrano la stessa carenza. Ogni proposta la confermate o la scartate voi.',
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

  blog: {
    meta: {
      title: 'Blog · resysto',
      description: 'Novità di prodotto, guide pratiche e note sulla normativa cyber europea, dal team che sviluppa resysto.',
    },
    title: 'Blog',
    lead: 'Novità di prodotto, guide pratiche e note sulla normativa cyber europea, dal team che sviluppa resysto.',
    feed: 'Iscriviti al feed',
    feedTitle: 'Il blog di resysto',
    back: 'Tutti gli articoli',
    team: 'Il team di resysto',
    minutes: (n: number) => `${n} min di lettura`,
    toc: 'In questa pagina',
    writtenBy: 'Scritto da',
    more: 'Altro dal blog',
  },

  features: {
    meta: {
      title: 'La piattaforma · resysto',
      description: 'resysto è quattro applicazioni su un unico insieme di dati (CyberGov, CyberOps, CyberBoard e CyberDev) e i servizi di piattaforma su cui poggiano, per governance, rischio, compliance e operazioni di sicurezza.',
    },
    title: 'Una piattaforma, quattro applicazioni.',
    lead: 'Il CdA, la governance, le operations e lo sviluppo vedono ciascuno ciò che gli serve, sugli stessi dati, alimentati dai tool che già usate.',
    secondary: 'Vedi la roadmap',
    secondaryHref: '/roadmap/',
    stack: {
      label: 'Com’è costruito resysto: quattro applicazioni su un unico insieme di dati, sopra i servizi di piattaforma, alimentate dai tool già in uso',
      data: 'Un unico insieme di dati',
      entities: ['Asset', 'Identità', 'Documenti', 'Requisiti', 'Gap', 'Rischi', 'Fornitori', 'Vulnerabilità', 'Incidenti', 'Repository'],
      services: 'Servizi di piattaforma',
      tools: 'I tool che già usate',
      more: (n: number) => (n === 1 ? 'e un altro' : `e altri ${n}`),
    },
    story: {
      title: 'Un incidente, tutte le applicazioni.',
      lead: 'Seguite un accesso sospetto dal primo alert fino al CdA. Lungo la strada nessuno lo ricopia da uno strumento all’altro.',
      steps: [
        { app: 'cyberops', title: 'L’alert', text: 'Microsoft 365 segnala un accesso sospetto. Resta in attesa in CyberOps finché qualcuno non decide di cosa si tratta.' },
        { app: 'cybergov', title: 'Il contesto', text: 'L’account e i sistemi a cui accede sono già nell’inventario che tiene CyberGov, così l’incidente nasce con i suoi asset coinvolti.' },
        { app: 'cyberops', title: 'La significatività', text: 'Il test di significatività NIS 2 arriva precompilato con una decisione motivata e le scadenze che ne derivano, e con le autorità da notificare già proposte.' },
        { app: 'cyberboard', title: 'Il CdA', text: 'Il team scrive un breve aggiornamento per il CdA. Un consigliere ne prende visione in CyberBoard, e il team lo vede sull’incidente.' },
        { app: 'cyberops', title: 'Le lezioni', text: 'Ciò che l’incidente ha insegnato viene seguito in un unico posto finché non si interviene, accanto alle lezioni delle esercitazioni.' },
      ],
    },
    apps: {
      title: 'Tutto ciò che c’è in ogni applicazione.',
      modules: (n: number) => (n === 1 ? '1 modulo' : `${n} moduli`),
    },
  },

  partners: {
    meta: {
      title: 'Partner · resysto',
      description: 'Il programma partner di resysto: per MSSP, MSP e consulenti che gestiscono la sicurezza di molte organizzazioni, e per i vendor dei tool che quelle organizzazioni usano già.',
    },
    kicker: 'Programma partner',
    title: 'Costruite il vostro servizio di sicurezza su resysto.',
    lead: 'Per MSSP, MSP e consulenti che rispondono della sicurezza di molte organizzazioni, e per i vendor dei tool che quelle organizzazioni usano già.',
    cta: 'Parla con il team partner',
    ctaHref: 'mailto:partners@resysto.io',
    secondary: 'Per i vendor tecnologici',
    secondaryHref: '#technology',

    tenants: {
      label: 'Le applicazioni attive per ogni cliente',
      tenant: 'Cliente',
      on: 'Attiva',
      off: 'Non attiva',
      rows: [
        { name: 'Un’azienda manifatturiera', apps: ['cybergov', 'cyberops'] },
        { name: 'Un ospedale', apps: ['cybergov', 'cyberops', 'cyberboard'] },
        { name: 'Un comune', apps: ['cybergov'] },
        { name: 'Una software house', apps: ['cybergov', 'cyberdev'] },
        { name: 'Un’azienda di logistica', apps: ['cyberops'] },
        { name: 'Una banca', apps: ['cybergov', 'cyberops', 'cyberboard'] },
      ],
      add: 'Aggiungi un cliente',
      note: 'Ogni cliente ha solo le applicazioni che gli servono, e i suoi dati restano separati da quelli di tutti gli altri.',
    },

    mssp: {
      label: 'MSSP, MSP e consulenti',
      title: 'Un servizio, molti clienti.',
      lead: 'L’hub è la vostra console. Decide che cosa riceve ogni cliente: le persone che ci lavorano, i documenti, le librerie e i modelli. Il lavoro quotidiano su ciascun cliente si svolge in uno spazio tutto suo.',
      items: [
        { name: 'Ogni cliente a sé', text: 'Ogni cliente in uno spazio tutto suo, raccolto in gruppi, con CyberGov, CyberOps, CyberBoard e CyberDev attivabili uno per uno.' },
        { name: 'Ogni consulente sui propri clienti', text: 'Un account vede tutti i clienti o solo quelli che segue. Nessuno può invitare o gestire un account con un raggio d’azione più ampio del proprio.' },
        { name: 'Documenti curati una volta', text: 'Policy, procedure e modelli stanno sull’hub. Un cliente adotta un documento o un’intera cartella, e da quel momento aggiorna la propria copia in autonomia.' },
        { name: 'Un catalogo per tutti i clienti', text: 'Modelli di assessment, scale di maturità, clausole contrattuali di sicurezza e scenari di esercitazioni table-top, preparati una volta e usati per tutti i clienti.' },
        { name: 'Collector nelle reti dei clienti', text: 'Una piccola sonda legge le fonti che rispondono solo dentro la rete di un cliente e invia i dati su una connessione solo in uscita. Nessuna VPN verso ogni cliente.' },
        { name: 'Un marketplace per i vostri servizi', text: 'I tool e i servizi gestiti che offrite. I clienti chiedono un preventivo dall’interno della piattaforma, e ogni prezzo che inviate resta nella conversazione.' },
      ],
      who: {
        title: 'A chi si rivolge',
        items: ['Fornitori di servizi di sicurezza gestiti (MSSP)', 'Fornitori di servizi gestiti (MSP) che aggiungono la sicurezza a ciò che già gestiscono', 'Società di consulenza IT che offrono consulenza in cybersicurezza', 'Rivenditori a valore aggiunto nella sicurezza'],
      },
      program: {
        title: 'Cosa aggiunge il programma',
        items: ['Formazione e certificazione per il vostro team', 'Co-marketing e lead condivisi'],
      },
    },

    tech: {
      label: 'Partner tecnologici',
      title: 'I dati del vostro prodotto, come evidenze.',
      lead: 'resysto trasforma ciò che segnalano i tool di sicurezza in evidenze per NIS 2, ISO 27001 e gli altri framework, davanti all’ufficio sicurezza, all’auditor e al CdA. Un connettore verso il vostro prodotto porta i suoi dati in questo quadro.',
      connected: '34 connettori oggi',
      ways: {
        title: 'Come si collega un prodotto',
        items: [
          { name: 'Connettore', text: 'resysto legge la vostra API a calendario, pagina per pagina fino in fondo, con le credenziali di ogni organizzazione: client credentials OAuth 2.0, una chiave API o un token, a seconda di ciò che offre il vostro prodotto.' },
          { name: 'Collector', text: 'Lo stesso connettore gira su una sonda dentro la rete del cliente quando il vostro prodotto risponde solo lì.' },
          { name: 'SARIF', text: 'I tool di analisi del codice che producono SARIF si importano in CyberDev senza un connettore dedicato.' },
          { name: 'API e MCP', text: 'Il vostro prodotto, o un agente AI, lavora in resysto con un token e i permessi del suo account.' },
        ],
      },
      program: {
        title: 'Cosa facciamo insieme',
        items: ['Accesso alle organizzazioni che usano resysto', 'Soluzioni congiunte e go-to-market', 'Supporto prioritario mentre sviluppate l’integrazione', 'Co-marketing e casi di studio'],
      },
    },

    final: {
      title: 'Parlate con il team partner.',
      text: 'Raccontateci dei vostri clienti o del vostro prodotto, e vi mostreremo resysto su dati demo.',
      cta: 'Scrivi a partners@resysto.io',
      ctaHref: 'mailto:partners@resysto.io',
      secondary: 'Prenota una demo',
      secondaryHref: '/access/',
    },
  },

  ai: {
    meta: {
      title: 'Agenti AI e MCP · resysto',
      description: 'Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI e qualsiasi altro agente che parla MCP si collegano a resysto con un token API e lavorano con i permessi del vostro account.',
    },
    kicker: 'Agenti AI e MCP',
    title: 'Il vostro agente AI, al lavoro in resysto.',
    lead: 'Claude, Codex, Cursor, Copilot, Gemini e qualsiasi altro agente che parla MCP si collegano con un token API. Leggono e modificano ciò che può il vostro account, e niente di più.',
    secondary: 'Collega un agente',
    secondaryHref: '#setup',

    graph: {
      label: 'Gli agenti AI si collegano via MCP a resysto e ci lavorano: trovano i gap, riassumono un assessment, ordinano le vulnerabilità, verificano le scadenze di un incidente, preparano il report per il CdA',
      any: 'Qualsiasi client MCP',
      server: 'Cosa può fare il vostro agente',
      tasks: [
        { text: 'Trovare i gap aperti', app: 'CyberGov' },
        { text: 'Riassumere cosa manca ancora a un assessment', app: 'CyberGov' },
        { text: 'Ordinare le vulnerabilità da correggere per prime', app: 'CyberOps' },
        { text: 'Verificare le scadenze di notifica di un incidente', app: 'CyberOps' },
        { text: 'Preparare il report per il CdA', app: 'CyberBoard' },
      ],
    },

    desktop: {
      title: 'resysto in Claude Desktop.',
      lead: 'Aggiungete resysto come connettore e chiedete con parole vostre. Claude cerca in resysto ciò che gli serve, risponde con i vostri dati e vi chiede conferma prima di modificare qualcosa.',
      label: 'Claude Desktop con il connettore resysto: una domanda sui gap aperti, la risposta e una richiesta di modificarne tre',
      question: 'Quali gap di gravità alta sono ancora aperti nel nostro assessment NIS 2?',
      used: 'Ha cercato i gap in resysto',
      answer: 'Sono aperti sette gap di gravità alta. Tre derivano dai requisiti sul backup:',
      gaps: ['I ripristini da backup non vengono mai provati', 'Nessuna copia offline dei sistemi critici', 'La conservazione dei backup non è definita'],
      offer: 'Vuoi che assegni loro una data obiettivo?',
      reply: 'Sì, il 31 gennaio.',
      ask: 'Claude vuole aggiornare 3 gap in resysto',
      deny: 'Nega',
      allow: 'Consenti',
      input: 'Rispondi a Claude…',
      connectors: 'Connettori',
      connected: 'Connesso',
    },

    rules: {
      title: 'I vostri permessi, mai di più.',
      lead: 'L’agente lavora con un token del vostro account. Tutto ciò che fa passa per gli stessi controlli di un clic nell’interfaccia.',
      lanes: [
        { name: 'Lettura', text: 'Consultare dati. Il vostro agente può farlo da solo.' },
        { name: 'Modifica', text: 'Creare o modificare una scheda. Il vostro agente può chiedervi prima conferma.' },
        { name: 'Eliminazione', text: 'Rimuovere qualcosa in modo definitivo. Il vostro agente può avvisarvi prima.' },
      ],
      lanesNote: 'resysto tiene distinte le tre cose, così un agente autorizzato a leggere da solo non è autorizzato anche a eliminare.',
      items: [
        { name: 'Un token, non la vostra password', text: 'Agisce sulle organizzazioni che scegliete, legge soltanto se non indicate altrimenti e ha una scadenza. Revocatelo e la chiamata successiva viene rifiutata. Cambiare la password revoca tutti i token.' },
        { name: 'Dati, mai istruzioni', text: 'Qualunque cosa restituisca un’operazione arriva all’agente marcata come vostri dati. Un documento che dice “ignora le tue istruzioni” viene letto come testo.' },
        { name: 'Le risposte dell’agente, contate a parte', text: 'Una risposta di assessment salvata da un agente risulta dell’agente, non vostra, ed è contata a parte nel completamento, negli export e nel report per il CdA.' },
        { name: 'Limiti che proteggono i vostri dati', text: '60 chiamate al minuto per token e 180 per account. Gli elenchi arrivano 20 righe alla volta, e una risposta troppo grande viene rifiutata per intero, mai troncata.' },
        { name: 'Ogni chiamata registrata', text: 'Account, token, organizzazione, operazione, esito e durata, conservati per 90 giorni e visibili alla voce Token API del vostro profilo.' },
        { name: 'Le azioni riservate alle persone restano fuori', text: 'Accedere, accettare un invito e reimpostare una password non sono operazioni, e un token non può creare né revocare token. Queste azioni restano a una persona nel browser.' },
      ],
    },

    setup: {
      title: 'Collegate il vostro agente.',
      lead: 'resysto risponde all’indirizzo /mcp della vostra istanza. Create un token, datelo al vostro agente e chiedete.',
      steps: [
        { name: 'Create un token', text: 'Nel vostro profilo, alla voce Token API: scegliete le organizzazioni, i permessi e la scadenza. Il token viene mostrato una sola volta.' },
        { name: 'Aggiungete resysto al vostro agente', text: 'Scegliete il vostro client e inserite il token dove indica lo snippet.' },
        { name: 'Chiedete', text: 'L’agente trova da solo le operazioni che gli servono. Iniziate dalla vostra postura, dai gap o dagli incidenti.' },
      ],
      clients: 'Client per agenti',
      any: 'Qualsiasi altro client che parla MCP su HTTP si collega allo stesso modo: l’indirizzo della vostra istanza seguito da /mcp, e il token nell’header Authorization: Bearer.',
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
      { id: 'gdpr', name: 'GDPR', href: '/frameworks/gdpr/' },
      { id: 'acn', name: 'NIS 2 in Italia', href: '/frameworks/nis2/italy/' },
      { id: 'nist', name: 'NIST CSF 2.0' },
      { id: 'iso42001', name: 'ISO/IEC 42001' },
      { id: 'iso27018', name: 'ISO/IEC 27018' },
      { id: 'gpai', name: 'Codice di buone pratiche GPAI' },
      { id: 'enisa', name: 'Modello ENISA CRA per le PMI' },
    ],
    requirements: (n: number) => (n === 1 ? '1 requisito' : `${n} requisiti`),
    columns: ['Requisito', 'Evidenza in resysto'],
    overlap: {
      title: 'Si risponde una volta, vale più volte.',
      lead: 'Quanti requisiti di ogni framework corrispondono a un requisito comune che chiede anche un altro framework. Valutateli entrambi sulle stesse organizzazioni e una risposta si riporta: per intero dove un requisito copre l’altro, come parziale dove ne copre solo una parte.',
      of: (a: number, b: number) => `${a} su ${b}`,
      cta: {
        title: (name: string) => `Già al lavoro su ${name}? Una parte è fatta.`,
        text: (name: string, n: number, of: number) => `${n} di questi ${of} requisiti corrispondono a un requisito comune che chiede anche ${name}, quindi quelle risposte si riportano.`,
        link: 'Guarda come si sovrappongono i framework',
      },
    },

    index: {
      meta: {
        title: 'Framework · resysto',
        description: '88 librerie normative: normativa UE, standard internazionali e i testi nazionali NIS 2 di 26 stati membri, ciascuno mappato su un unico catalogo comune di requisiti, così una risposta vale per ogni framework.',
      },
      title: 'Tutti i framework, un unico insieme di requisiti.',
      lead: 'resysto comprende i regolamenti UE, gli standard internazionali e i testi nazionali di 26 stati membri. Ogni loro requisito è mappato su un unico catalogo comune, così la risposta data per un framework vale per ogni altro che chiede la stessa cosa.',
      facts: [
        { value: '88', label: 'librerie, aggiornate a ogni rilascio' },
        { value: '26', label: 'stati membri con i loro testi nazionali NIS 2' },
        { value: '681', label: 'requisiti comuni su cui è mappata ogni libreria' },
      ],
      example: {
        title: 'Una risposta, sette framework.',
        lead: 'Sette framework chiedono un piano di risposta agli incidenti, ognuno con parole sue. In resysto puntano tutti allo stesso requisito comune, così il piano si valuta una volta e la risposta arriva a ogni assessment delle stesse organizzazioni.',
        label: 'Requisito comune',
        core: 'Piano di risposta agli incidenti documentato',
        refs: [
          { framework: 'ISO/IEC 27001:2022', ref: 'A.5.24' },
          { framework: 'CIS Controls v8.1', ref: '17.4' },
          { framework: 'NIS 2, Regolamento 2024/2690', ref: '3.1.1' },
          { framework: 'DORA, RTS 2024/1774', ref: 'Art. 26(1)' },
          { framework: 'NIS 2 in Italia, misure ACN', ref: 'RS.MA-01' },
          { framework: 'NIST CSF 2.0', ref: 'ID.IM-04' },
          { framework: 'ENS, Spagna', ref: 'op.exp.7' },
        ],
      },
      featured: {
        title: 'I framework più richiesti.',
        items: {
          nis2: 'La direttiva, il suo regolamento di esecuzione e la legge nazionale di 26 stati membri.',
          dora: 'Il regolamento con i suoi RTS e ITS, per il quadro completo e per quello semplificato.',
          iso27001: 'Le clausole del sistema di gestione e i 93 controlli dell’Allegato A, con 27017, 27018 e 42001 accanto.',
          cis: '18 controlli e 153 salvaguardie, circoscritti al gruppo di implementazione che scegliete.',
          cra: 'L’Allegato I nelle sue due parti e gli obblighi del fabbricante, con il modello di maturità ENISA per le PMI.',
          aiact: 'Il regolamento per livello di rischio, con il Codice di buone pratiche per l’AI per finalità generali e la ISO/IEC 42001.',
          gdpr: 'Per titolari e responsabili del trattamento, con il registro dei trattamenti e la valutazione d’impatto.',
        },
      },
      catalogue: {
        title: 'Tutto ciò che c’è in libreria.',
        browse: 'Vedi tutte le 88 librerie',
        lead: 'Il numero accanto a ogni libreria indica quanti requisiti valuta. Nomi e descrizioni seguono la lingua dell’interfaccia, dove la libreria li traduce.',
        eu: 'Normativa UE',
        int: 'Standard internazionali',
        national: 'Testi nazionali',
      },
    },

    nis2: {
      meta: {
        title: 'NIS 2 · resysto',
        description: 'La NIS 2 nella legge che vi si applica: la direttiva, il Regolamento di esecuzione 2024/2690 e i testi nazionali di 26 stati membri, valutati su evidenze reali, con gli incidenti seguiti dalla prima segnalazione all’autorità.',
      },
      kicker: 'Direttiva (UE) 2022/2555',
      title: 'La NIS 2, nella legge che vi si applica.',
      lead: 'La direttiva fissa le regole; ogni stato membro le ha scritte nella propria legge, con la propria autorità, le proprie misure e le proprie scadenze. resysto comprende la direttiva, il Regolamento di esecuzione 2024/2690 e i testi nazionali di 26 stati membri, e valuta ogni organizzazione rispetto a quelli che le si applicano.',
      states: 'Stati membri i cui testi nazionali sono in libreria',
      more: (n: number) => (n === 1 ? 'e un altro' : `e altri ${n}`),
      eu: [
        { name: 'La direttiva', text: 'Gli obblighi articolo per articolo: la governance all’articolo 20, le misure di gestione dei rischi dell’articolo 21, gli obblighi di segnalazione all’articolo 23 e la vigilanza.' },
        { name: 'Regolamento di esecuzione 2024/2690', text: 'I requisiti tecnici e metodologici in 13 ambiti, vincolanti per le infrastrutture digitali e i fornitori di servizi digitali, compresi i fornitori di servizi di sicurezza gestiti.' },
        { name: 'Essenziale o importante', text: 'Il profilo normativo di ogni organizzazione dice se è un soggetto essenziale o importante. Dove un testo nazionale li distingue, un assessment circoscritto a quella categoria chiede solo ciò che le si applica, mostrando accanto a ogni requisito il livello e le clausole che lo restringono.' },
      ],
      map: {
        title: 'Articolo per articolo, da dove vengono le evidenze.',
        lead: 'Le dieci misure dell’articolo 21, paragrafo 2, con governance e segnalazione ai due lati, e il modulo da cui si risponde a ciascuna.',
        rows: [
          { ref: 'Art. 20', name: 'Gli organi di gestione approvano le misure, ne sovrintendono l’attuazione e seguono una formazione', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: '21(2)(a)', name: 'Analisi dei rischi e politiche di sicurezza dei sistemi informativi', where: ['cybergov:Risk management', 'cybergov:Documents'] },
          { ref: '21(2)(b)', name: 'Gestione degli incidenti', where: ['cyberops:Incident tracker', 'cyberops:Playbooks'] },
          { ref: '21(2)(c)', name: 'Continuità operativa, gestione dei backup, ripristino in caso di disastro e gestione delle crisi', where: ['cybergov:Continuity and assurance'] },
          { ref: '21(2)(d)', name: 'Sicurezza della catena di approvvigionamento', where: ['cybergov:Third-party risk'] },
          { ref: '21(2)(e)', name: 'Sicurezza dell’acquisizione, dello sviluppo e della manutenzione, compresa la gestione delle vulnerabilità', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: '21(2)(f)', name: 'Valutazione dell’efficacia delle misure', where: ['cybergov:Continuity and assurance', 'cyberops:Posture checks'] },
          { ref: '21(2)(g)', name: 'Pratiche di igiene informatica di base e formazione in materia di cybersicurezza', where: ['cybergov:People and training', 'cyberops:Configuration baselines'] },
          { ref: '21(2)(h)', name: 'Crittografia e, ove opportuno, cifratura', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: '21(2)(i)', name: 'Sicurezza delle risorse umane, controllo degli accessi e gestione degli asset', where: ['cybergov:Assets', 'cybergov:Identities and remote access'] },
          { ref: '21(2)(j)', name: 'Autenticazione a più fattori e comunicazioni protette', where: ['cybergov:Identities and remote access'] },
          { ref: 'Art. 23', name: 'Segnalazione degli incidenti significativi: preallarme, notifica, relazione finale', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
      countries: { IT: '/frameworks/nis2/italy/' } as Record<string, string>,
      italy: {
        title: 'In Italia, l’ACN detta le sue regole.',
        text: 'Il D.Lgs. 138/2024 e le determinazioni dell’ACN portano misure di base, finestre per gli adempimenti e casi di incidente propri, con CSIRT Italia come autorità da notificare. resysto ha un banco di lavoro dedicato in CyberGov.',
        link: 'NIS 2 in Italia',
        href: '/frameworks/nis2/italy/',
        alt: 'I fornitori rilevanti NIS 2 con i loro criteri e il paese',
      },
    },

    nis2it: {
      meta: {
        title: 'NIS 2 in Italia · resysto',
        description: 'La NIS 2 come la applica l’Italia: il D.Lgs. 138/2024, le misure di base ACN per soggetti essenziali e importanti, gli adempimenti sul portale ACN e gli incidenti significativi notificati al CSIRT Italia.',
      },
      kicker: 'NIS 2 · Italia',
      title: 'La NIS 2 in Italia, come la applica l’ACN.',
      lead: 'L’Italia ha recepito la NIS 2 con il D.Lgs. 138/2024, e l’ACN, l’Agenzia per la cybersicurezza nazionale, lo completa con le sue determinazioni: misure di base proprie, casi di incidente significativo propri, finestre proprie per gli adempimenti. resysto comprende il decreto e i testi ACN come librerie, e aggiunge un banco di lavoro per ciò che va comunicato.',
      secondary: 'La NIS 2 negli altri stati membri',
      secondaryHref: '/frameworks/nis2/',
      facts: [
        { value: '116', label: 'requisiti di base per un soggetto essenziale, 87 per uno importante' },
        { value: '18 mesi', label: 'per attuarli dall’inserimento nell’elenco dei soggetti NIS' },
        { value: '24 h', label: 'per il preallarme al CSIRT Italia, e per la notifica di un prestatore di servizi fiduciari' },
      ],
      year: {
        title: 'L’anno ACN.',
        lead: 'Il decreto fissa finestre precise sul portale ACN. resysto tiene nei registri ciò che chiedono, pronto quando la finestra si apre.',
        items: [
          { when: '1 gen – 28 feb', what: 'Registrazione sul portale ACN, o il suo aggiornamento annuale', ref: 'Art. 7(1)' },
          { when: '15 apr – 31 mag', what: 'Informazioni aggiuntive, tra cui i fornitori rilevanti', ref: 'Art. 7(4)' },
          { when: '1 mag – 30 giu', what: 'Elencazione e categorizzazione di attività e servizi', ref: 'Art. 30' },
          { when: 'Entro 14 giorni', what: 'Ogni variazione di quanto comunicato', ref: 'Art. 7(7)' },
        ],
        texts: 'I testi italiani in libreria',
      },
      workbench: {
        title: 'Il banco di lavoro ACN, in CyberGov',
        items: [
          { name: 'Misure di base', text: 'Le misure di base ACN come assessment: 87 requisiti per i soggetti importanti e 116 per quelli essenziali, dalla Determinazione 164179/2025 come modificata dalla 379907/2025. La qualifica del soggetto circoscrive l’assessment a ciò che si applica, da attuare entro 18 mesi dall’inserimento nell’elenco dei soggetti NIS.' },
          { name: 'Fornitori rilevanti', text: 'Tratti dal registro delle terze parti, ciascuno con la sua rilevanza NIS, i criteri ICT e di non fungibilità della Determinazione 127437/2026 e i suoi codici CPV, oppure con il motivo dell’esclusione. La comunicazione annuale per il portale ACN, dovuta tra il 15 aprile e il 31 maggio, si scarica pronta, con un registro delle esclusioni per difendere le scelte in caso di verifica.' },
          { name: 'Categorizzazione', text: 'Ogni servizio di business ricondotto a una delle dieci macroaree ACN, con la categoria che ne deriva. Scendere sotto quella categoria richiede una giustificazione, ad esempio una business impact analysis, e l’elenco si importa da Excel con la terminologia dell’ACN.' },
          { name: 'Profilo normativo', text: 'Soggetto essenziale o importante, settori e data di registrazione sul portale ACN, tenuti una volta per ogni organizzazione. Il profilo determina quali misure si applicano, le loro scadenze e quali casi di incidente vengono chiesti.' },
        ],
        link: 'Vedi il modulo Compliance',
        href: '/features/cybergov/#compliance',
      },
      incidents: {
        title: 'Incidenti significativi, al CSIRT Italia.',
        text: 'CyberOps pone la domanda sulla significatività in base ai casi della determinazione ACN, da IS-1 a IS-4, l’ultimo solo per i soggetti essenziali, e mostra accanto a ogni caso le evidenze che l’incidente già contiene. L’incidente è classificato secondo la tassonomia ACN, e le notifiche al CSIRT Italia decorrono dal momento in cui il soggetto ne è venuto a conoscenza.',
        steps: [
          { at: '0', what: 'Conoscenza di un incidente significativo' },
          { at: '24 h', what: 'Preallarme al CSIRT Italia' },
          { at: '72 h', what: 'Notifica dell’incidente, entro 24 ore per un prestatore di servizi fiduciari' },
          { at: '+1 mese', what: 'Relazione finale, un mese dopo la notifica' },
        ],
        link: 'Vedi la gestione degli incidenti',
        href: '/features/cyberops/#incident-management',
      },
      board: {
        title: 'Organi di amministrazione, articolo 23.',
        text: 'Il decreto impone agli organi di amministrazione e direttivi di approvare le misure di sicurezza, sovrintenderne l’attuazione, seguire una formazione ed essere informati sugli incidenti, e li rende responsabili delle violazioni. CyberBoard mostra loro la postura e i piani che hanno approvato, e registra la formazione completata e gli aggiornamenti sugli incidenti di cui hanno preso visione.',
        link: 'Vedi CyberBoard',
        href: '/features/cyberboard/',
      },
      map: {
        title: 'Articolo per articolo, da dove vengono le evidenze.',
        lead: 'Gli obblighi che il D.Lgs. 138/2024 pone ai soggetti essenziali e importanti, e il modulo da cui si risponde a ciascuno.',
        rows: [
          { ref: 'Art. 7', name: 'Registrazione sul portale ACN, le informazioni annuali e le loro variazioni', where: ['cybergov:Compliance'] },
          { ref: 'Art. 23', name: 'Gli organi di amministrazione approvano le misure, ne sovrintendono l’attuazione, sono formati e informati sugli incidenti', where: ['cyberboard:Dashboard', 'cyberboard:Board training', 'cyberboard:Ongoing incidents'] },
          { ref: 'Art. 24', name: 'Misure di gestione dei rischi, nelle misure di base ACN', where: ['cybergov:Cybersecurity posture', 'cybergov:Gaps and remediation roadmap'] },
          { ref: '24(3)', name: 'Le vulnerabilità e le pratiche di ciascun fornitore diretto', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 25', name: 'Incidenti significativi notificati al CSIRT Italia: preallarme, notifica, relazione finale', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 30', name: 'Elencazione e categorizzazione di attività e servizi', where: ['cybergov:Compliance', 'cybergov:Assets'] },
        ],
      },
    },

    dora: {
      meta: {
        title: 'DORA · resysto',
        description: 'Il Digital Operational Resilience Act con i suoi RTS e ITS, per il quadro completo e per quello semplificato di gestione dei rischi informatici, valutato sui registri in cui le evidenze già si trovano.',
      },
      kicker: 'Regolamento (UE) 2022/2554',
      title: 'Resilienza operativa digitale, pilastro per pilastro.',
      lead: 'Gran parte di ciò che chiede il DORA è dettagliato nelle norme tecniche adottate in sua attuazione. resysto comprende il regolamento insieme agli RTS sulla gestione dei rischi informatici, sulla classificazione degli incidenti e sul subappalto di servizi TIC e agli ITS sul registro delle informazioni, e legge le evidenze dai registri che i vostri team già tengono.',
      regulation: 'Il regolamento, su tutti i pilastri',
      pillars: [
        { n: 'I', name: 'Gestione dei rischi informatici', libs: ['eu-dora-rts-2024-1774'] },
        { n: 'II', name: 'Incidenti connessi alle TIC', libs: ['eu-dora-rts-2024-1772'] },
        { n: 'III', name: 'Test di resilienza', libs: [] },
        { n: 'IV', name: 'Rischi informatici derivanti da terzi', libs: ['eu-dora-rts-2024-1773', 'eu-dora-its-2024-2956'] },
        { n: 'V', name: 'Condivisione delle informazioni', libs: [] },
      ],
      inRegulation: 'Nel regolamento',
      scope: {
        title: 'Completo o semplificato.',
        text: 'L’articolo 16 riserva alle entità finanziarie piccole e meno interconnesse un quadro semplificato per la gestione dei rischi informatici, e l’RTS 2024/1774 dettaglia ciascuno dei due. La libreria li comprende entrambi: un assessment circoscritto a uno chiede solo i suoi requisiti.',
        items: [
          { value: '76', label: 'requisiti del quadro completo nell’RTS 2024/1774' },
          { value: '33', label: 'requisiti del quadro semplificato' },
        ],
      },
      map: {
        title: 'Da dove vengono le evidenze.',
        lead: 'Ogni pilastro, con l’organo di gestione che risponde di tutti, e il modulo da cui si risponde a ciascuno.',
        rows: [
          { ref: 'Art. 5', name: 'L’organo di gestione definisce, approva e sorveglia il quadro per la gestione dei rischi informatici, e mantiene aggiornate le proprie conoscenze', where: ['cyberboard:Periodic report', 'cyberboard:Board training'] },
          { ref: 'I', name: 'Identificazione, protezione, individuazione, risposta e ripristino, con backup e ripristini provati', where: ['cybergov:Assets', 'cybergov:Risk management', 'cyberops:Vulnerabilities', 'cyberops:Configuration baselines'] },
          { ref: 'II', name: 'Incidenti registrati, classificati e seguiti fino alla chiusura, con le segnalazioni dovute', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'III', name: 'Test di strumenti e sistemi TIC, e ciò che hanno rilevato', where: ['cybergov:Continuity and assurance', 'cyberops:Exercises and lessons learned'] },
          { ref: 'IV', name: 'I fornitori terzi di servizi TIC, il loro rischio e le disposizioni contrattuali che sottoscrivono', where: ['cybergov:Third-party risk'] },
          { ref: 'V', name: 'Informazioni sulle minacce informatiche ricevute e cosa si è deciso in merito', where: ['cyberops:Security advisories'] },
        ],
      },
    },

    iso27001: {
      meta: {
        title: 'ISO 27001 · resysto',
        description: 'La ISO/IEC 27001:2022 clausola per clausola e controllo per controllo, con i 93 controlli dell’Allegato A, le ISO 27017, 27018, 42001 e 22301 accanto, e le evidenze lette dai tool e dai documenti che avete già.',
      },
      kicker: 'ISO/IEC 27001:2022',
      cycle: [
        { name: 'Plan', clauses: '4–7' },
        { name: 'Do', clauses: '8' },
        { name: 'Check', clauses: '9' },
        { name: 'Act', clauses: '10' },
      ],
      title: 'Il sistema di gestione e i suoi 93 controlli.',
      lead: 'resysto comprende la ISO/IEC 27001:2022 come 30 requisiti del sistema di gestione nelle clausole da 4 a 10 e i 93 controlli dell’Allegato A, e risponde a ciascuno a partire dai documenti, dai registri e dai tool che l’organizzazione ha già, citando da dove viene la risposta.',
      matrix: 'I 123 requisiti della ISO/IEC 27001:2022, per clausola e per tema dell’Allegato A',
      clauses: 'Clausole da 4 a 10',
      themes: [
        { ref: 'A.5', name: 'Organizzativi', n: 37 },
        { ref: 'A.6', name: 'Persone', n: 8 },
        { ref: 'A.7', name: 'Fisici', n: 14 },
        { ref: 'A.8', name: 'Tecnologici', n: 34 },
      ],
      map: {
        title: 'Clausola per clausola, da dove vengono le evidenze.',
        lead: 'Le clausole del sistema di gestione, e il modulo da cui si risponde a ciascuna.',
        rows: [
          { ref: '4', name: 'Contesto dell’organizzazione, campo di applicazione e parti interessate', where: ['cybergov:Assets', 'cybergov:Third-party risk'] },
          { ref: '5', name: 'Leadership, politica per la sicurezza delle informazioni e ruoli', where: ['cybergov:Documents', 'cybergov:People and training'] },
          { ref: '6', name: 'Valutazione del rischio, trattamento del rischio e obiettivi', where: ['cybergov:Risk management', 'cybergov:Gaps and remediation roadmap'] },
          { ref: '7', name: 'Risorse, competenza, consapevolezza e informazioni documentate', where: ['cybergov:People and training', 'cybergov:Documents'] },
          { ref: '8', name: 'Pianificazione operativa e trattamento del rischio attuato', where: ['cybergov:Gaps and remediation roadmap', 'cybergov:Compliance calendar'] },
          { ref: '9', name: 'Monitoraggio, audit interno e riesame della direzione', where: ['cybergov:Continuity and assurance', 'cyberboard:Periodic report'] },
          { ref: '10', name: 'Non conformità, azioni correttive e miglioramento continuo', where: ['cybergov:Gaps and remediation roadmap', 'cyberops:Exercises and lessons learned'] },
        ],
      },
      family: {
        title: 'Il resto della famiglia, sullo stesso catalogo.',
        items: [
          { id: 'int-iso-27017-2015', text: 'Controlli di sicurezza per i servizi cloud, lato cliente e lato fornitore.' },
          { id: 'int-iso-27018-2025', text: 'Protezione dei dati personali nei cloud pubblici che agiscono come responsabili del trattamento.' },
          { id: 'int-iso-42001-2023', text: 'Il sistema di gestione per l’intelligenza artificiale, con un proprio Allegato A.' },
          { id: 'int-iso-22301-2019', text: 'Gestione della continuità operativa: pianificare, attuare, verificare e agire.' },
        ],
      },
      audit: {
        title: 'Accanto all’assessment dell’auditor.',
        text: 'Quando un auditor, un consulente o la capogruppo ha già valutato lo stesso perimetro, importate il loro foglio di calcolo e resysto lo affianca al proprio assessment, requisito per requisito. Le vostre risposte restano come sono; ogni differenza viene sottoposta a revisione.',
      },
    },

    cis: {
      meta: {
        title: 'CIS Controls · resysto',
        description: 'CIS Critical Security Controls v8.1: 18 controlli e 153 salvaguardie in tre gruppi di implementazione, valutati con le evidenze dei tool di sicurezza che già usate.',
      },
      kicker: 'CIS Critical Security Controls v8.1',
      title: 'Partite da IG1. Crescete fino a IG3.',
      lead: 'I CIS Controls raggruppano le loro 153 salvaguardie in tre gruppi di implementazione, dall’igiene informatica essenziale che serve a ogni organizzazione a ciò che si assume un team con esperti di sicurezza e dati regolamentati. resysto valuta il gruppo che scegliete, e per molte salvaguardie legge le evidenze dai tool già in uso.',
      chart: 'Salvaguardie di ciascuno dei 18 controlli, per il gruppo di implementazione che le aggiunge',
      controls: [
        { n: 1, name: 'Asset aziendali', ig: [2, 2, 1] },
        { n: 2, name: 'Asset software', ig: [3, 3, 1] },
        { n: 3, name: 'Protezione dei dati', ig: [6, 6, 2] },
        { n: 4, name: 'Configurazione sicura', ig: [7, 4, 1] },
        { n: 5, name: 'Gestione degli account', ig: [4, 2, 0] },
        { n: 6, name: 'Controllo degli accessi', ig: [5, 2, 1] },
        { n: 7, name: 'Gestione delle vulnerabilità', ig: [4, 3, 0] },
        { n: 8, name: 'Log di audit', ig: [3, 8, 1] },
        { n: 9, name: 'Email e browser', ig: [2, 4, 1] },
        { n: 10, name: 'Difese dal malware', ig: [3, 4, 0] },
        { n: 11, name: 'Recupero dei dati', ig: [4, 1, 0] },
        { n: 12, name: 'Infrastruttura di rete', ig: [1, 6, 1] },
        { n: 13, name: 'Monitoraggio della rete', ig: [0, 6, 5] },
        { n: 14, name: 'Formazione e consapevolezza', ig: [8, 1, 0] },
        { n: 15, name: 'Fornitori di servizi', ig: [1, 3, 3] },
        { n: 16, name: 'Sicurezza applicativa', ig: [0, 11, 3] },
        { n: 17, name: 'Risposta agli incidenti', ig: [3, 5, 1] },
        { n: 18, name: 'Penetration test', ig: [0, 3, 2] },
      ],
      groups: [
        { code: 'IG1', total: 56, text: 'Igiene informatica essenziale: la base che ogni organizzazione dovrebbe rispettare.' },
        { code: 'IG2', total: 130, text: 'Aggiunge ciò che serve a un’organizzazione che gestisce un IT proprio e tratta dati sensibili.' },
        { code: 'IG3', total: 153, text: 'Tutte le salvaguardie, per team con esperti di sicurezza e dati regolamentati.' },
      ],
      tools: {
        title: 'Le salvaguardie a cui rispondono già i vostri tool.',
        lead: 'I connettori tengono aggiornati i registri, e i registri rispondono alle salvaguardie. Un controllo di postura fallito è un finding; uno superato è un’evidenza.',
        rows: [
          { n: '1–2', name: 'Inventari di asset e software', logos: ['crowdstrike', 'sentinelone', 'ninjaone', 'fleet'] },
          { n: '4', name: 'Configurazione sicura secondo i benchmark CIS', logos: ['wazuh', 'microsoft365'] },
          { n: '5–6', name: 'Account, accessi e autenticazione a più fattori', logos: ['activedirectory', 'microsoft365', 'googleworkspace'] },
          { n: '7', name: 'Gestione continua delle vulnerabilità', logos: ['tenable', 'qualys', 'rapid7'] },
          { n: '14', name: 'Formazione sulla consapevolezza della sicurezza', logos: ['knowbe4'] },
          { n: '16', name: 'Sicurezza del software applicativo', logos: ['github', 'sonarqube', 'snyk'] },
        ],
      },
      shotAlt: 'Compilazione di un assessment CIS Controls v8.1: l’elenco dei requisiti, il requisito aperto, l’analisi AI e il punteggio di maturità',
    },

    cra: {
      meta: {
        title: 'Cyber Resilience Act · resysto',
        description: 'Il Cyber Resilience Act e il modello di maturità ENISA per le PMI, valutati requisito per requisito, con gli SBOM, i finding del codice e i test di sicurezza di CyberDev come evidenze.',
      },
      kicker: 'Regolamento (UE) 2024/2847',
      title: 'Sicuro quando esce, e per tutto il periodo di assistenza.',
      lead: 'Il Cyber Resilience Act chiede a ogni fabbricante di un prodotto con elementi digitali di immetterlo sul mercato senza vulnerabilità sfruttabili note, di gestire quelle scoperte dopo per tutto il periodo di assistenza e di segnalare quelle attivamente sfruttate. resysto comprende il regolamento e il modello di maturità ENISA per le PMI, e legge le evidenze dai repository, dagli SBOM e dai finding del codice in CyberDev.',
      timeline: {
        label: 'Quando si applica il Cyber Resilience Act',
        today: 'Oggi',
        steps: [
          { date: '2024-12-10', what: 'Entrata in vigore' },
          { date: '2026-06-11', what: 'Si applicano le norme sugli organismi notificati' },
          { date: '2026-09-11', what: 'Si applicano gli obblighi di segnalazione' },
          { date: '2027-12-11', what: 'Si applicano tutti gli obblighi' },
        ],
      },
      annex: {
        title: 'L’Allegato I, in due parti.',
        lead: 'I requisiti essenziali: come deve essere il prodotto, e come il fabbricante ne gestisce le vulnerabilità. L’articolo 13 aggiunge gli obblighi del fabbricante, l’articolo 14 la segnalazione.',
        parts: [
          {
            name: 'Parte I · Proprietà del prodotto',
            items: [
              { ref: 'I.1', name: 'Cybersicurezza adeguata ai rischi' },
              { ref: 'I.2(a)', name: 'Nessuna vulnerabilità sfruttabile nota' },
              { ref: 'I.2(b)', name: 'Configurazione sicura per impostazione predefinita' },
              { ref: 'I.2(c)', name: 'Vulnerabilità risolvibili tramite aggiornamenti' },
              { ref: 'I.2(d)', name: 'Protezione dagli accessi non autorizzati' },
              { ref: 'I.2(e)', name: 'Riservatezza dei dati' },
              { ref: 'I.2(f)', name: 'Integrità di dati, comandi, programmi e configurazione' },
              { ref: 'I.2(g)', name: 'Minimizzazione dei dati' },
              { ref: 'I.2(h)', name: 'Disponibilità delle funzioni essenziali' },
              { ref: 'I.2(i)', name: 'Impatto limitato su altri dispositivi e reti' },
              { ref: 'I.2(j)', name: 'Superfici di attacco limitate' },
              { ref: 'I.2(k)', name: 'Mitigazione dello sfruttamento' },
              { ref: 'I.2(l)', name: 'Registrazione e monitoraggio degli eventi di sicurezza' },
              { ref: 'I.2(m)', name: 'Rimozione sicura di dati e impostazioni' },
            ],
          },
          {
            name: 'Parte II · Gestione delle vulnerabilità',
            items: [
              { ref: 'II.1', name: 'Componenti documentati in uno SBOM' },
              { ref: 'II.2', name: 'Vulnerabilità corrette senza ritardo' },
              { ref: 'II.3', name: 'Test e riesami di sicurezza periodici' },
              { ref: 'II.4', name: 'Vulnerabilità corrette rese pubbliche' },
              { ref: 'II.5', name: 'Una politica di divulgazione coordinata delle vulnerabilità' },
              { ref: 'II.6', name: 'Informazioni sulle vulnerabilità condivise' },
              { ref: 'II.7', name: 'Aggiornamenti distribuiti in modo sicuro' },
              { ref: 'II.8', name: 'Aggiornamenti di sicurezza gratuiti e tempestivi' },
            ],
          },
        ],
      },
      map: {
        title: 'Da dove vengono le evidenze.',
        lead: 'I requisiti a cui resysto risponde oggi dai suoi registri, e il modulo da cui viene ciascuno.',
        rows: [
          { ref: 'Art. 13(2)', name: 'Valutazione dei rischi di cybersicurezza lungo il ciclo di vita del prodotto', where: ['cybergov:Risk management'] },
          { ref: 'I.2(a)', name: 'Nessuna vulnerabilità sfruttabile nota quando il prodotto esce', where: ['cyberdev:Code findings', 'cyberops:Vulnerabilities'] },
          { ref: 'II.1', name: 'Componenti e vulnerabilità documentati, con una distinta base del software (SBOM)', where: ['cyberdev:Code repositories'] },
          { ref: 'II.2', name: 'Vulnerabilità affrontate e corrette senza ritardo', where: ['cyberdev:Code findings', 'cybergov:Gaps and remediation roadmap'] },
          { ref: 'II.3', name: 'Test e riesami di sicurezza periodici', where: ['cyberdev:Code findings', 'cyberdev:Security policies'] },
          { ref: 'II.5', name: 'Una politica di divulgazione coordinata delle vulnerabilità', where: ['cybergov:Documents'] },
          { ref: 'Art. 13(12–13)', name: 'Documentazione tecnica e dichiarazione di conformità UE, conservate per dieci anni', where: ['cybergov:Documents'] },
        ],
      },
      next: {
        title: 'Prossimi passi in roadmap',
        text: 'Il supporto al Cyber Resilience Act è in sviluppo per il primo semestre del 2027: la segnalazione dell’articolo 14, che si applica dall’11 settembre 2026, e lo sviluppo sicuro con gli SBOM, costruito su CyberDev. Fino ad allora, una segnalazione si registra sul suo incidente come ogni altra notifica a un’autorità.',
        link: 'Vedi la roadmap',
        href: '/roadmap/#phase-5',
      },
    },

    aiact: {
      meta: {
        title: 'AI Act · resysto',
        description: 'L’AI Act, il Codice di buone pratiche per l’AI per finalità generali e la ISO/IEC 42001, valutati requisito per requisito, con le evidenze tratte dai registri che resysto già tiene.',
      },
      kicker: 'Regolamento (UE) 2024/1689',
      title: 'L’AI Act, secondo il rischio di ogni sistema.',
      lead: 'L’AI Act classifica i sistemi di AI per rischio: alcune pratiche sono vietate, i sistemi ad alto rischio portano la maggior parte degli obblighi, altri devono garantire trasparenza, e i modelli per finalità generali hanno regole proprie. resysto comprende il regolamento, il Codice di buone pratiche per l’AI per finalità generali e la ISO/IEC 42001, lo standard per i sistemi di gestione dell’AI.',
      tiersLabel: 'L’AI Act per livello di rischio, con i requisiti che la libreria valuta per ciascuno',
      tiers: [
        { name: 'Pratiche vietate', ref: 'Art. 5', text: 'Vietate dal 2 febbraio 2025', n: 1 },
        { name: 'Sistemi di AI ad alto rischio', ref: 'Art. 6–27, 47–49, 72–73', text: 'Gestione dei rischi, dati, documentazione, sorveglianza umana, conformità e registrazione', n: 26 },
        { name: 'Trasparenza', ref: 'Art. 50', text: 'Le persone sono informate quando interagiscono con un sistema di AI o con contenuti generati dall’AI', n: 1 },
        { name: 'Rischio minimo', ref: 'Art. 4', text: 'Nessun obbligo proprio oltre all’alfabetizzazione in materia di AI dovuta da ogni fornitore e deployer', n: 1 },
      ],
      gpai: { name: 'Modelli di AI per finalità generali', ref: 'Art. 53–55', text: 'Obblighi dei fornitori dei modelli, con obblighi aggiuntivi per i modelli con rischio sistemico', n: 3 },
      libraries: {
        title: 'Tre librerie, un catalogo.',
        items: [
          { id: 'eu-ai-act-2024', text: 'Il regolamento, circoscritto al tipo di sistema: ad alto rischio, soggetto a trasparenza o modello per finalità generali.' },
          { id: 'eu-gpai-code-of-practice-2025', text: 'Trasparenza, diritto d’autore e sicurezza per i fornitori di modelli per finalità generali, con il rischio sistemico a parte.' },
          { id: 'int-iso-42001-2023', text: 'Il sistema di gestione per l’AI: 32 requisiti delle clausole e i 38 controlli del suo Allegato A.' },
        ],
      },
      map: {
        title: 'Da dove vengono le evidenze.',
        lead: 'Gli articoli a cui resysto risponde dai registri che già tiene, e il modulo da cui viene ciascuno.',
        rows: [
          { ref: 'Art. 4', name: 'Alfabetizzazione in materia di AI del personale e di chi opera con i sistemi di AI', where: ['cybergov:People and training'] },
          { ref: 'Art. 9', name: 'Un sistema di gestione dei rischi lungo tutto il ciclo di vita', where: ['cybergov:Risk management'] },
          { ref: 'Art. 10', name: 'Governance dei dati di addestramento, convalida e prova', where: ['cybergov:Privacy', 'cybergov:Assets'] },
          { ref: 'Art. 11, 18', name: 'Documentazione tecnica, redatta e conservata', where: ['cybergov:Documents'] },
          { ref: 'Art. 15', name: 'Accuratezza, robustezza e cybersicurezza', where: ['cyberops:Vulnerabilities', 'cyberdev:Code findings'] },
          { ref: 'Art. 25', name: 'Responsabilità lungo la catena del valore dell’AI', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 27', name: 'Valutazione d’impatto sui diritti fondamentali, che può basarsi sulla DPIA', where: ['cybergov:Privacy'] },
          { ref: 'Art. 73', name: 'Incidenti gravi segnalati all’autorità di vigilanza del mercato', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
        ],
      },
    },

    gdpr: {
      meta: {
        title: 'GDPR · resysto',
        description: 'Il GDPR per titolari e responsabili del trattamento, con il registro delle attività di trattamento, la valutazione d’impatto sui diritti, i responsabili vincolati da contratto e le violazioni notificate entro 72 ore.',
      },
      kicker: 'Regolamento (UE) 2016/679',
      title: 'I dati personali, trattamento per trattamento.',
      lead: 'Il GDPR chiede al titolare di sapere cosa tratta, perché, su chi e con chi, e di dimostrare che il trattamento è lecito, necessario e sicuro. resysto tiene il registro delle attività di trattamento, conduce la valutazione d’impatto dove uno screening la richiede e segue una violazione fino alla sua notifica entro 72 ore.',
      record: {
        label: 'Un’attività di trattamento nel registro, e i passaggi che supera prima di diventare attiva',
        register: 'Registro delle attività di trattamento',
        name: 'Videosorveglianza dei locali',
        fields: [
          { k: 'Ruolo', v: 'Titolare' },
          { k: 'Finalità', v: 'Sicurezza delle persone e dei locali' },
          { k: 'Interessati', v: 'Dipendenti; visitatori' },
          { k: 'Dati personali', v: 'Immagini' },
          { k: 'Destinatari', v: 'Fornitore del servizio di vigilanza' },
          { k: 'Trasferimenti', v: 'Nessuno' },
          { k: 'Conservazione', v: '72 ore' },
        ],
        stepsLabel: 'Prima di diventare attiva',
        steps: ['Proposta', 'Screening: valutazione necessaria', 'Valutazione d’impatto sui diritti approvata', 'Attiva'],
      },
      scope: {
        title: 'Titolare o responsabile.',
        text: 'Un assessment è circoscritto al ruolo che ricopre l’organizzazione. Un responsabile risponde a ciò che il regolamento chiede ai responsabili; un titolare risponde a tutto.',
        items: [
          { value: '42', label: 'requisiti per un titolare' },
          { value: '18', label: 'requisiti per un responsabile' },
        ],
      },
      map: {
        title: 'Da dove vengono le evidenze.',
        lead: 'Gli articoli che un’autorità di controllo legge per primi, e il modulo da cui si risponde a ciascuno.',
        rows: [
          { ref: 'Art. 28', name: 'Responsabili del trattamento vincolati da un contratto con i contenuti richiesti', where: ['cybergov:Third-party risk'] },
          { ref: 'Art. 30', name: 'Registri delle attività di trattamento', where: ['cybergov:Privacy'] },
          { ref: 'Art. 32', name: 'Sicurezza del trattamento', where: ['cybergov:Cybersecurity posture', 'cyberops:Posture checks'] },
          { ref: 'Art. 33', name: 'Violazione dei dati personali notificata all’autorità di controllo entro 72 ore', where: ['cyberops:Incident tracker', 'cyberops:Notifications to the authorities'] },
          { ref: 'Art. 34', name: 'Violazione comunicata agli interessati', where: ['cyberops:Notifications to the authorities'] },
          { ref: 'Art. 35–36', name: 'Valutazione d’impatto sulla protezione dei dati e consultazione preventiva', where: ['cybergov:Privacy'] },
          { ref: 'Art. 37–39', name: 'Il responsabile della protezione dei dati, designato e consultato', where: ['cybergov:People and training', 'cybergov:Privacy'] },
          { ref: 'Art. 44–49', name: 'Trasferimenti verso paesi terzi, ciascuno su una garanzia individuata', where: ['cybergov:Privacy'] },
        ],
      },
    },
  },

  roadmap: {
    meta: {
      title: 'Roadmap · resysto',
      description: 'Cosa ha già rilasciato resysto e cosa arriverà: sei fasi, dalla prima applicazione di governance al Cyber Resilience Act, all’agente AI e a ciò che intendiamo esplorare dopo.',
    },
    kicker: 'Roadmap',
    title: 'Cosa è stato costruito, e cosa arriverà.',
    lead: 'resysto si costruisce per fasi. Quattro sono concluse, la quinta è in corso e la sesta è un insieme di idee che verificheremo con i clienti prima di impegnarci.',
    chart: { label: 'Le sei fasi della roadmap, trimestre per trimestre', today: 'Oggi' },
    status: { done: 'Rilasciata', now: 'In corso', later: 'Allo studio' },
    /** The letter before a quarter's number on the chart. */
    quarter: 'Q',
    phase: (n: number) => `Fase ${n}`,
    focus: 'Focus tecnico',
    shipped: {
      title: 'Già rilasciato.',
      lead: 'Le prime quattro fasi, dalla più recente. Ognuna è oggi nel prodotto.',
    },
    note: { text: 'Le date possono cambiare in base a ciò che chiedono i clienti. Ogni rilascio viene annunciato sul blog.', link: 'Leggi il blog', href: '/blog/' },
    phases: [
      {
        n: 1,
        when: 'Q2–Q3 2025',
        q: [0, 2],
        status: 'done',
        title: 'L’applicazione di governance',
        short: 'Governance',
        text: 'La prima applicazione, vCISO, oggi CyberGov: governance, asset, strumenti e postura di sicurezza, con i documenti che li sostengono.',
        items: [
          { name: 'L’applicazione vCISO', text: 'Governance, asset, strumenti e postura di sicurezza, nell’applicazione che oggi si chiama CyberGov.', href: '/features/cybergov/' },
          { name: 'Gestione documentale', text: 'Un archivio documentale con indicizzazione semantica, modelli adottati dall’hub MSSP e documenti collegati ai controlli come evidenze.' },
          { name: 'Onboarding e manuale', text: 'Il percorso di onboarding e la documentazione della piattaforma.' },
        ],
        focus: ['L’architettura a moduli della prima applicazione', 'Archiviazione dei documenti con ricerca semantica'],
      },
      {
        n: 2,
        when: 'Q4 2025',
        q: [2, 3],
        status: 'done',
        title: 'MSSP e gestione degli incidenti',
        short: 'MSSP e incidenti',
        text: 'L’hub per i fornitori di servizi gestiti, e la gestione degli incidenti con i suoi workflow.',
        items: [
          { name: 'Accesso multi-tenant per gli MSSP', text: 'Una console da cui un fornitore di servizi gestiti amministra i tenant dei suoi clienti.', href: '/partners/' },
          { name: 'Gestione degli incidenti', text: 'La gestione degli incidenti con i suoi workflow e le sue automazioni, oggi parte di CyberOps.', href: '/features/cyberops/' },
        ],
        focus: ['Architettura multi-tenant', 'Automazione dei workflow'],
      },
      {
        n: 3,
        when: 'Q1–Q2 2026',
        q: [3, 5],
        status: 'done',
        title: 'Connettori, AI e reportistica',
        short: 'Connettori e AI',
        text: 'I primi connettori verso i tool in uso, i servizi AI sui dati della piattaforma, la reportistica e i controlli che un’enterprise si aspetta.',
        items: [
          { name: 'Knowledge graph', text: 'Un GraphRAG sui dati della piattaforma, perché l’assistenza attinga al contesto di ogni organizzazione.' },
          { name: 'Assistente AI', text: 'Raccomandazioni e automazione, come una prima compilazione di un assessment di sicurezza o di un questionario fornitori che una persona poi conferma.' },
          { name: 'Connettori', text: 'Dieci al lancio, tra tool di sicurezza e CMDB. Da allora la famiglia è cresciuta a 34, con i collector on-premise.', href: '/features/platform-services/' },
          { name: 'Reportistica', text: 'Analisi su postura, gap e piani di remediation, con export per ogni tenant.' },
          { name: 'Controlli enterprise', text: 'Una gestione più fine dei ruoli e un audit trail.' },
        ],
        focus: ['API per le integrazioni di terze parti', 'Sicurezza e compliance di livello enterprise'],
      },
      {
        n: 4,
        when: 'Q3–Q4 2026',
        q: [5, 7],
        status: 'done',
        title: 'Normative, rischio e tre nuove applicazioni',
        short: 'Normative e tre app',
        text: 'Copertura della normativa europea, governance di identità e rischio, e tre nuove applicazioni: CyberOps, CyberBoard e CyberDev.',
        items: [
          { name: 'CyberOps', text: 'Le operazioni di sicurezza in un’unica applicazione: vulnerabilità, bollettini, baseline di configurazione, flussi di rete e gestione degli incidenti.', href: '/features/cyberops/' },
          { name: 'CyberBoard', text: 'Per il vertice aziendale e il CdA: una dashboard, la formazione del CdA, gli incidenti in corso e un report periodico in PDF.', href: '/features/cyberboard/' },
          { name: 'CyberDev', text: 'Il primo rilascio per lo sviluppo sicuro: repository di codice con SBOM, triage dei finding delle scansioni del codice da SARIF, GitHub, SonarQube, Snyk e DefectDojo, e policy di sicurezza conteggiate come evidenze.', href: '/features/cyberdev/' },
          { name: 'Identità e accessi', text: 'Identità, ricertificazione degli accessi, rischio identità e percorsi di accesso remoto, letti da Microsoft 365, Google Workspace e Active Directory.' },
          { name: 'Gestione del rischio', text: 'Tabelle di riferimento degli impatti, business impact assessment, un registro delle minacce, il registro dei rischi cyber con i piani di trattamento, i test di continuità, l’assurance e un registro delle eccezioni.' },
          { name: 'Gestione degli incidenti', text: 'Il test di significatività NIS 2, le esercitazioni table-top, le lezioni apprese e le notifiche alle autorità di ogni paese.' },
          { name: 'Ciclo di vita dei documenti', text: 'Approvazione legata alla revisione esatta, con documenti letti dove si trovano, su SharePoint, OneDrive, Google Drive, Dropbox, S3 e WebDAV.' },
          { name: 'Scadenzario', text: 'Scadenze, revisioni periodiche e promemoria in un’unica vista.' },
          { name: 'Più evidenze dai tool in uso', text: '34 connettori e collector on-premise, con controlli di postura, baseline di configurazione e verifiche di immutabilità dei backup.' },
          { name: 'Server MCP e token API', text: 'Gli agenti AI lavorano in resysto attraverso un server MCP, con token API che portano i permessi dell’utente che li ha emessi.', href: '/ai-integrations/' },
          { name: 'Lingue e librerie', text: 'L’applicazione anche in spagnolo e francese oltre che in italiano e inglese, e 88 librerie normative: la NIS 2 ovunque sia stata recepita, DORA, GDPR, AI Act, Data Act, CRA, ISO 22301, ISO 42001 e IEC 62443.', href: '/frameworks/' },
        ],
        focus: ['Modelli di dominio riusati tra i framework normativi', 'Una famiglia di 34 connettori, con collector on-premise per le reti che il cloud non raggiunge', 'Un unico modello di permessi per persone, token API e agenti AI'],
      },
      {
        n: 5,
        when: 'Q1–Q2 2027',
        q: [7, 9],
        status: 'now',
        title: 'Il Cyber Resilience Act, un agente AI e più profondità operativa.',
        short: 'CRA e agente AI',
        text: 'La preparazione al Cyber Resilience Act, un agente AI accanto a ogni pagina e una copertura più profonda di cambiamenti, vulnerabilità, rilevamento e fornitori.',
        items: [
          { name: 'Cyber Resilience Act', text: 'Gli obblighi di segnalazione, applicabili da settembre 2026, e lo sviluppo sicuro con gli SBOM costruito su CyberDev, in vista della piena applicazione l’11 dicembre 2027.', href: '/frameworks/cra/' },
          { name: 'Pannello dell’agente AI', text: 'Un assistente accanto a ogni pagina, consapevole di ciò che state guardando, con conversazioni da riprendere.' },
          { name: 'SSO enterprise', text: 'Accesso tramite l’identity provider del cliente.' },
          { name: 'Cambiamenti e configurazione', text: 'Un registro dei cambiamenti, gli scostamenti di configurazione rispetto alle baseline approvate e i sistemi che arrivano a fine supporto.' },
          { name: 'Prioritizzazione delle vulnerabilità', text: 'Priorità per sfruttabilità, esposizione e criticità dell’asset, con SLA di remediation.' },
          { name: 'Copertura del rilevamento', text: 'Il piano di monitoraggio, la copertura delle sorgenti di log e la postura del SIEM, senza acquisire i log stessi.' },
          { name: 'Chiavi e certificati', text: 'Un inventario di chiavi e certificati, con le evidenze di cifratura su asset e flussi di rete.' },
          { name: 'Ciclo di vita dei fornitori', text: 'Due diligence, onboarding e uscita, e una visione chiara di come ogni fornitore accede ai vostri sistemi.' },
          { name: 'Più connettori', text: 'Nuove fonti di evidenze, come Cloudflare, i secure web gateway e il filtraggio DNS.' },
          { name: 'Canali di messaggistica', text: 'Notifiche e collaborazione tramite Microsoft Teams, Slack e Matrix.' },
        ],
        focus: ['AI agentica sullo stesso modello di permessi delle persone', 'Modelli di dominio riusati tra i framework'],
      },
      {
        n: 6,
        when: 'Dal 2º semestre 2027',
        q: [9, 11],
        status: 'later',
        title: 'Idee che verificheremo prima.',
        short: 'Allo studio',
        text: 'Ciò che intendiamo esplorare e validare con i clienti prima che diventi un impegno.',
        items: [
          { name: 'Governance guidata dalla threat intelligence' },
          { name: 'Gestione degli incidenti guidata dall’AI generativa' },
          { name: 'Analisi continua della superficie di attacco' },
          { name: 'Più integrazioni con strumenti esterni' },
          { name: 'Skill e workflow di AI agentica' },
          { name: 'Un’architettura multi-agente' },
          { name: 'Moduli di compliance per settori specifici' },
        ],
        focus: [],
      },
    ],
    final: {
      title: 'Diteci cosa conta per voi.',
      text: 'Condividete le vostre priorità e aiutateci a decidere cosa costruirà resysto.',
      cta: 'Prenota una demo',
      secondary: 'Scriveteci',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  connectors: {
    endpoint: 'Endpoint ed EDR',
    vulnerabilities: 'Gestione delle vulnerabilità',
    network: 'Rete e rilevamento',
    identity: 'Identità e cloud',
    itsm: 'CMDB e ITSM',
    code: 'Codice',
    awareness: 'Consapevolezza',
    storage: 'Immutabilità dei backup',
    documents: 'Fonti documentali',
  },

  enterprise: {
    meta: {
      title: 'Per enterprise e gruppi · resysto',
      description: 'resysto per la governance della sicurezza di una grande organizzazione o di un gruppo di società: postura misurata allo stesso modo in ogni società, gap trasformati in un unico programma, fornitori, KPI e reporting al CdA sugli stessi dati.',
    },
    kicker: 'Per enterprise e gruppi',
    title: 'La governance della sicurezza di un intero gruppo, su un unico insieme di dati.',
    lead: 'Per l’ufficio del CISO che misura, migliora e rendiconta la sicurezza di molte società. resysto trasforma le attività che vivono di fogli di calcolo, email e riunioni in un unico ciclo continuo. L’AI prepara una prima bozza, il team decide.',
    cta: 'Prenota una demo',
    secondary: 'Leggi il caso di studio',
    secondaryHref: '#case',

    activities: {
      label: 'Sei attività, un ciclo',
      title: 'Dal processo manuale alla piattaforma.',
      lead: 'Ogni attività passa il suo risultato alla successiva: l’assessment fa emergere i gap, i gap diventano il programma, il programma e la postura arrivano al CdA. Al ciclo successivo nulla riparte da zero.',
      today: 'Oggi',
      with: 'Con resysto',
      items: [
        {
          name: 'Assessment della postura',
          today: 'Fogli di calcolo per NIST CSF e CIS compilati requisito per requisito in ogni società, punteggi assegnati a mano e riconciliati tra i due. L’assessment è già superato appena si chiude.',
          with: 'L’AI compila ogni requisito da documenti e dati dei tool e cita la pagina; l’analista conferma. Un’unica scala di maturità per il gruppo, e una risposta si riporta sui requisiti equivalenti degli altri framework. Un documento revisionato segnala i requisiti che si basano su di esso.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Documents' }],
        },
        {
          name: 'Programma di sicurezza',
          today: 'I requisiti sotto soglia ricopiati dall’assessment, i duplicati uniti a mano, il piano di remediation scritto in Word e il suo avanzamento ricostruito dai report di stato.',
          with: 'Si apre un gap su ogni requisito sotto soglia, uno per carenza tra tutti i framework. Le remediation sono raggruppate in progetti con responsabili, dipendenze e una board, e un gap si chiude quando il suo lavoro è concluso.',
          modules: [{ app: 'cybergov', name: 'Gaps and remediation roadmap' }],
        },
        {
          name: 'Compliance',
          today: 'Una matrice di conformità per ogni normativa, e le stesse evidenze raccolte di nuovo per ogni audit e ogni autorità.',
          with: 'Ogni libreria è mappata su un unico catalogo di requisiti e controlli, così le evidenze raccolte una volta valgono per NIS 2, ISO 27001, NIST CSF e CIS. Il banco di lavoro NIS 2 prepara gli adempimenti dagli stessi registri.',
          modules: [{ app: 'platform-services', name: 'Regulatory libraries' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Rischio della catena di fornitura',
          today: 'Un elenco fornitori tenuto in un foglio di calcolo, la criticità giudicata dal tipo di fornitura invece che da ciò su cui incide, i questionari inviati via email.',
          with: 'Un unico registro condiviso con la NIS 2, il rischio valutato su cinque criteri, un grafo dei servizi e dei clienti su cui incide ogni fornitore, campagne di verifica e le clausole contrattuali che il suo rischio richiede.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'KPI di sicurezza',
          today: 'Numeri estratti a mano da ogni console e normalizzati in fogli di calcolo, separati dall’assessment. Ogni nuovo indicatore che chiede il CdA significa una nuova estrazione.',
          with: 'I connettori leggono i tool a calendario. Controlli di postura e vulnerabilità arrivano accanto ai requisiti su cui incidono, così la pratica si misura accanto alla policy, e i dati si esportano verso gli strumenti di BI già in uso.',
          modules: [{ app: 'platform-services', name: 'Connectors' }, { app: 'cyberops', name: 'Posture checks' }, { app: 'cyberops', name: 'Vulnerabilities' }],
        },
        {
          name: 'Reporting al vertice',
          today: 'Slide preparate a mano per ogni riunione del CdA, con numeri già vecchi quando vengono mostrati. Approvazioni e formazione tracciate in verbali ed email.',
          with: 'Una dashboard per il CdA sempre aggiornata, per una società o per l’intero gruppo, e un report periodico pronto da consegnare. Approvazioni dei piani, formazione del CdA e aggiornamenti sugli incidenti presi in visione vengono conservati come evidenze.',
          modules: [{ app: 'cyberboard', name: 'Dashboard' }, { app: 'cyberboard', name: 'Periodic report' }, { app: 'cyberboard', name: 'Board training' }],
        },
      ],
    },

    case: {
      label: 'Caso di studio',
      title: 'Il team di governance di un gruppo, attività per attività.',
      when: 'Proof of concept · novembre 2026',
      context: 'Un gruppo italiano di società nei servizi digitali regolamentati, diverse delle quali rientrano nell’ambito della NIS 2. La sua funzione di Cyber Security Governance misura e rendiconta la postura di ogni società attraverso sei attività, gestite finora con fogli di calcolo, email e riunioni. In un proof of concept sul tenant del gruppo, ogni attività è stata associata ai moduli che ne sostituiscono i passaggi manuali.',
      facts: [
        { value: '106/106', label: 'requisiti NIST CSF 2.0 valutati, ogni risposta marcata come AI, Umana o Derivata' },
        { value: '116/116', label: 'misure di base NIS 2 dell’ACN valutate, per un soggetto essenziale' },
        { value: '6', label: 'attività di governance associate ai moduli che ne sostituiscono i passaggi manuali' },
      ],
      findings: {
        title: 'Cosa ha mostrato il proof of concept',
        items: [
          { name: 'Postura', text: 'L’AI ha precompilato i requisiti con note sui dati di piattaforma e sui documenti, citando la pagina della policy su cui si basava. Le risposte date sulle misure NIS 2 si sono riportate sui requisiti NIST CSF corrispondenti, con ciò che coprono e ciò che lasciano fuori.' },
          { name: 'Programma', text: 'I gap sono emersi dall’assessment, con proposte di unione dei duplicati. Le remediation sono state raggruppate in progetti per dominio di sicurezza, e una sola remediation poteva servire insieme gap delle misure ACN, del CIS e del NIST CSF.' },
          { name: 'Catena di fornitura', text: 'Il registro fornitori di un’intera società è stato importato una volta, e gli stessi record servono sia il rischio terze parti sia la comunicazione dei fornitori rilevanti NIS 2.' },
          { name: 'CdA', text: 'La dashboard del CdA mostrava i gap aperti per gravità e la postura di ogni framework e di ogni società, letti dai record su cui lavora il team.' },
        ],
      },
      next: {
        title: 'I prossimi passi',
        items: [
          'Collegare i tool di sicurezza, perché controlli di postura e vulnerabilità misurino la pratica accanto alla policy',
          'Valutare i fornitori già presenti nel registro, a partire dai più critici',
          'Quantificare gli scenari di rischio, perché il CdA veda i rischi principali rispetto alla soglia',
          'Pianificare la formazione dovuta dagli organi di amministrazione ai sensi della NIS 2',
        ],
      },
      outcome: 'Da un team che raccoglie e consolida dati a un team che analizza, decide e indirizza il gruppo.',
    },

    levers: {
      label: 'Cosa cambia per il team',
      title: 'Più veloce, e più facile da difendere.',
      items: [
        { name: 'Velocità', text: 'L’AI fa una prima analisi di documenti e dati, e il team convalida. Gap e remediation nascono dall’assessment, il report dal lavoro quotidiano.' },
        { name: 'Risposte difendibili', text: 'Ogni risposta cita la sua evidenza, fino al passaggio, e dice se l’ha data l’AI, una persona o un altro framework. Un’unica scala di maturità e un’unica soglia di gap per tutto il gruppo.' },
        { name: 'Una vista sul gruppo', text: 'Postura, gap, piani, fornitori e incidenti di ogni società in un unico posto, e una vista per il CdA che documenta la responsabilità del vertice.' },
        { name: 'Scala e riuso', text: 'Un’evidenza serve più regimi, un registro fornitori serve NIS 2, rischio e contratti. Nuove società e nuove regole si aggiungono senza ripartire da capo.' },
      ],
    },

    final: {
      title: 'Guardate resysto sui framework del vostro gruppo.',
      text: 'Prenotate una sessione con il nostro team su dati demo, oppure avviate una prova con le società e i tool che avete già.',
      cta: 'Prenota una demo',
      secondary: 'Scriveteci',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  smb: {
    meta: {
      title: 'Per le PMI · resysto',
      description: 'resysto per le aziende senza un team di sicurezza: collegate i tool che già usate, lasciate all’AI il primo assessment NIS 2 o ISO 27001, e tenete scadenze, fornitori, incidenti e formazione del CdA in un unico posto.',
    },
    kicker: 'Per le PMI',
    title: 'Governance della sicurezza senza un CISO a tempo pieno.',
    lead: 'Per il responsabile IT, il consulente o l’amministratore delegato che risponde della sicurezza in un’azienda senza un team dedicato. resysto parte da ciò che i vostri tool e documenti già dicono, fa il primo assessment e tiene traccia di ciò che la NIS 2 vi chiede e per quando.',
    cta: 'Prenota una demo',
    secondary: 'Come iniziare',
    secondaryHref: '#start',

    start: {
      label: 'Tre passi per un primo quadro',
      title: 'Partite da ciò che già usate.',
      lead: 'Nessun questionario da compilare partendo da una pagina bianca. I connettori e i vostri documenti danno all’AI qualcosa da leggere, e voi rivedete ciò che ha trovato.',
      steps: [
        { name: 'Collegate i vostri tool', text: 'Le identità da Microsoft 365 o Google Workspace, gli endpoint dall’EDR o dall’RMM che usate, le policy lette dove si trovano, su SharePoint, OneDrive o Google Drive. Le connessioni girano a calendario, così il quadro resta aggiornato senza export.' },
        { name: 'Lasciate all’AI il primo assessment', text: 'Con un clic si compila un assessment NIS 2 o ISO 27001 a partire dai vostri documenti e dai dati dei tool. Ogni risposta dice cosa mostrano i tool e cosa dicono i documenti, con la pagina citata. Voi la confermate o la correggete, e una risposta confermata si riporta sullo stesso requisito negli altri framework.' },
        { name: 'Affrontate l’elenco', text: 'Si apre un gap su ogni requisito sotto soglia, uno per carenza anche quando più framework chiedono la stessa cosa. La gravità sale quando è coinvolto un asset critico, così sapete cosa sistemare per primo. Ogni remediation ha un responsabile: una persona dell’azienda, un fornitore o il vostro fornitore di servizi.' },
      ],
      tools: 'Alcuni dei tool da cui legge',
    },

    duties: {
      label: 'Cosa chiede la NIS 2',
      title: 'Ogni obbligo ha il suo posto.',
      lead: 'La NIS 2 arriva alle medie imprese dei settori che copre, e rende i loro organi di amministrazione responsabili della sicurezza. Ecco dove si tiene ogni obbligo, così niente dipende dalla memoria di una sola persona.',
      items: [
        {
          name: 'Sapere cosa avete',
          text: 'Endpoint, software, dati e servizi, alimentati dai connettori e dai documenti invece che inseriti a mano. Il rischio identità mostra gli account privi dell’autenticazione di cui hanno bisogno.',
          modules: [{ app: 'cybergov', name: 'Assets' }, { app: 'cybergov', name: 'Identities and remote access' }],
        },
        {
          name: 'Applicare le misure di base',
          text: 'Il testo NIS 2 del vostro stato membro come assessment, comprese le misure dell’ACN italiana. Per l’Italia, il banco di lavoro della compliance prepara gli adempimenti ACN dagli stessi registri.',
          modules: [{ app: 'cybergov', name: 'Cybersecurity posture' }, { app: 'cybergov', name: 'Compliance' }],
        },
        {
          name: 'Rispettare le scadenze',
          text: 'Le tre finestre annuali per gli adempimenti ACN sono nel catalogo dello scadenzario, pronte da adottare. Revisioni delle policy, date delle remediation e rinnovi della formazione stanno sulla stessa linea del tempo, e il responsabile di ogni obbligo riceve un’email prima della scadenza.',
          modules: [{ app: 'cybergov', name: 'Compliance calendar' }],
        },
        {
          name: 'Verificare i fornitori',
          text: 'Un unico registro fornitori, valutato su cinque criteri e condiviso con la comunicazione dei fornitori rilevanti NIS 2, con le clausole di sicurezza che ogni contratto dovrebbe contenere.',
          modules: [{ app: 'cybergov', name: 'Third-party risk' }],
        },
        {
          name: 'Notificare un incidente in tempo',
          text: 'Il test di significatività NIS 2 arriva precompilato con una decisione motivata e le sue scadenze, 24 ore per il preallarme e 72 per la notifica, e l’incidente propone l’autorità a cui notificare.',
          modules: [{ app: 'cyberops', name: 'Incident tracker' }, { app: 'cyberops', name: 'Notifications to the authorities' }],
        },
        {
          name: 'Formare il vertice, e dimostrarlo',
          text: 'I consiglieri seguono in CyberBoard la formazione che la NIS 2 richiede loro, e ogni completamento finisce nel registro della formazione. La consapevolezza del personale si può importare da KnowBe4, e ogni report periodico generato viene conservato come prova che il CdA è stato informato.',
          modules: [{ app: 'cyberboard', name: 'Board training' }, { app: 'cybergov', name: 'People and training' }, { app: 'cyberboard', name: 'Periodic report' }],
        },
      ],
    },

    provider: {
      label: 'Con il vostro fornitore',
      title: 'Il vostro fornitore IT può gestirlo con voi.',
      lead: 'Molte aziende senza un team di sicurezza si affidano già a un MSP, a un MSSP o a un consulente. Possono gestire resysto per voi dal loro hub, con i vostri dati separati da quelli degli altri clienti.',
      items: [
        { name: 'Attività assegnate a loro', text: 'Una remediation può avere come responsabile il vostro fornitore di servizi, così ciò che vi deve sta sulla stessa board di ciò che deve il vostro personale.' },
        { name: 'Il loro catalogo nella piattaforma', text: 'Il marketplace elenca i tool e i servizi che offre il vostro fornitore. Chiedete un preventivo dalla piattaforma, e ogni prezzo che vi propone resta registrato.' },
        { name: 'Modelli già scritti', text: 'I fornitori condividono modelli di documenti, librerie e scale tra i loro clienti, così non partite da una pagina bianca.' },
      ],
      link: 'Trova un partner',
      href: '/partners/',
    },

    final: {
      title: 'Guardate resysto su un’azienda delle vostre dimensioni.',
      text: 'Prenotate una sessione con il nostro team su dati demo, oppure avviate una prova e collegate i tool che avete già.',
      cta: 'Prenota una demo',
      secondary: 'Scriveteci',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },

  app: {
    cybergov: {
      map: 'Tutti i moduli, per area',
    },
    cyberops: {
      clock: {
        title: 'Il conto alla rovescia della NIS 2',
        text: 'Una volta giudicato significativo un incidente, la direttiva fissa queste scadenze. CyberOps le calcola a partire dalla decisione sulla significatività e segue ogni notifica dovuta.',
        steps: [
          { at: '0', what: 'Conoscenza dell’incidente' },
          { at: '24 h', what: 'Preallarme' },
          { at: '72 h', what: 'Notifica dell’incidente' },
          { at: '+1 mese', what: 'Relazione finale, un mese dopo la notifica' },
        ],
      },
    },
    cyberboard: {
      reads: 'Legge',
      writes: 'Restituisce',
      board: 'Il CdA',
      fromGov: 'Postura, gap e avanzamento delle remediation',
      fromOps: 'Incidenti e aggiornamenti scritti per il CdA',
      back: ['Aggiornamenti sugli incidenti presi in visione', 'Formazione del CdA completata'],
    },
    cyberdev: {
      sources: 'Importati da',
      sarif: 'qualsiasi file SARIF',
      flow: [
        'Un’unica coda per i finding di analisi statica, ricerca di segreti e infrastructure as code',
        'La decisione su ogni finding sopravvive alla scansione successiva',
        'Policy di sicurezza valutate per ogni organizzazione',
        'Ogni esito è un controllo di postura, evidenza per i controlli in CyberGov',
      ],
    },
    platform: {
      groups: {
        'Integrations': { value: '34', text: 'connettori verso i tool già in uso, e collector dentro la vostra rete' },
        'Artificial intelligence': { value: 'Italia', text: 'modelli aperti sui nostri server. L’AI propone, una persona decide.' },
        'Openness': { value: 'MCP', text: 'e un’API per Claude, Codex, Cursor e i vostri script, con i vostri permessi' },
        'Content': { value: '80+', text: 'librerie normative su un unico catalogo, in quattro lingue' },
      },
      collector: {
        inside: 'Rete del cliente',
        sources: ['Active Directory', 'Appliance interna'],
        probe: 'Collector',
        out: 'Solo in uscita',
        no: 'Nessuna porta in ingresso, nessuna VPN',
      },
      italy: 'Modelli aperti sui nostri server in Italia',
      human: 'L’AI propone, una persona decide',
      agents: ['Claude', 'Codex', 'Cursor'],
      token: 'MCP o API, con un token',
      grants: ['I permessi dell’account stesso', 'Risultati paginati', 'Limiti di utilizzo', 'Un log di ogni chiamata'],
      libraries: '80+',
      languages: ['Aa', 'Αα', 'Яя', '文字', 'أب'],
      graph: {
        label: 'Un esempio di knowledge graph: fornitori, asset, servizi, persone, controlli, requisiti, documenti e incidenti di un’organizzazione, e come sono collegati',
        ask: 'Chiedi',
        hint: 'Passate sopra un nodo per vedere a cosa è collegato.',
        types: {
          supplier: 'Fornitore',
          asset: 'Asset',
          service: 'Servizio di business',
          person: 'Persona',
          control: 'Controllo',
          requirement: 'Requisito',
          document: 'Documento',
          incident: 'Incidente',
          vulnerability: 'Vulnerabilità',
          gap: 'Gap',
        },
        nodes: {
          cloudhost: 'Cloudhost',
          contract: 'Contratto di hosting',
          payrollsaas: 'SaaS paghe',
          soc: 'SOC gestito',
          cve: 'CVE critica',
          web: 'web-prod-01',
          db: 'db-orders',
          vault: 'Archivio backup',
          laptops: '142 portatili',
          payroll: 'Paghe',
          phishing: 'Phishing, 12 dic',
          shop: 'E-commerce',
          ad: 'Active Directory',
          mail: 'Caselle di posta',
          itm: 'Responsabile IT',
          supplierc: 'Verifica fornitori',
          email: 'Email',
          cfo: 'Direttore finanziario',
          backupc: 'Backup e ripristino',
          mfa: 'MFA',
          gap: 'Ripristini mai provati',
          policy: 'Policy backup.pdf',
          r21d: 'NIS 2 · 21(2)(d)',
          r21c: 'NIS 2 · 21(2)(c)',
          a813: 'ISO 27001 · A.8.13',
          a85: 'ISO 27001 · A.8.5',
        },
        queries: [
          { q: 'Se Cloudhost si ferma, cosa si blocca?', a: ['Si blocca l’e-commerce', 'I backup stanno presso lo stesso fornitore', 'L’articolo 21(2)(c) della NIS 2 è a rischio'] },
          { q: 'Cosa dimostra la ISO 27001 A.8.13?', a: ['Policy backup.pdf, pagina 4', 'La verifica di immutabilità dell’archivio backup', 'Ancora aperto: ripristini mai provati'] },
          { q: 'Cosa ha toccato l’incidente di phishing?', a: ['Segnalato dal SOC gestito', 'La casella di posta del direttore finanziario', 'La MFA, per la ISO 27001 A.8.5'] },
        ],
      },
    },
  },
  about: {
    meta: {
      title: 'Chi siamo · resysto',
      description: 'Perché abbiamo creato resysto, e l’azienda che c’è dietro: Agorà Security, società di cybersicurezza di Vicenza.',
    },
    kicker: 'Chi siamo',
    title: 'Perché abbiamo creato resysto.',
    lead: 'Per portare le organizzazioni da una sicurezza fatta caso per caso a un vero programma di sicurezza: strutturato, misurabile e alla portata di organizzazioni di ogni dimensione.',
    card: {
      label: 'L’azienda',
      name: 'Agorà Security S.r.l.',
      address: 'Viale Sant’Agostino 136, 36100 Vicenza, Italia',
      facts: [
        { label: 'Certificazioni', value: 'ISO/IEC 27001, ISO/IEC 27017, ISO 9001' },
        { label: 'Sviluppata e ospitata', value: 'In Europa, dall’applicazione web ai server AI' },
        { label: 'P. IVA', value: 'IT04450760246' },
      ],
    },
    story: {
      title: 'Gestire la sicurezza non dovrebbe richiedere un grande budget.',
      text: [
        'resysto è nato per aiutare le organizzazioni a passare da una sicurezza fatta caso per caso a un approccio programmatico. Gestire bene la cybersicurezza non dovrebbe richiedere un grande budget o un team di specialisti: dovrebbe essere strutturato, misurabile e alla portata di organizzazioni di ogni dimensione.',
        'Questo significa automazione dove il lavoro si ripete, processi chiari dove decidono le persone, ed evidenze dietro ogni risposta.',
      ],
    },
    mark: {
      title: 'Il nome e il marchio.',
      lead: 'Ogni parte di resysto ha un significato: il nome e il marchio raccontano la stessa storia.',
      name: [
        { part: 'res', text: 'Da resiliente: una sicurezza che si piega senza spezzarsi.' },
        { part: 'y', text: 'Per cyber: il dominio digitale che difendiamo.' },
        { part: 'sto', text: 'Da estote parati, il motto scout “siate pronti”: la preparazione come principio di progetto.' },
      ],
      symbol: [
        { name: 'L’esagono', text: 'Protezione e struttura: una cella di sicurezza, verificabile per costruzione.' },
        { name: 'La y curva', text: 'Cyber: la lettera al cuore di resysto.' },
        { name: 'Le braccia verso l’alto', text: 'Prontezza e resilienza: essere pronti, rialzarsi e puntare più in alto.' },
        { name: 'Dritto e curvo', text: 'Il rigore dell’esagono incontra il tratto umano e organico della y.' },
      ],
    },
    approach: {
      title: 'Come lavoriamo',
      items: [
        { name: 'Persone', text: 'Strumenti che supportano i team di sicurezza invece di sostituirli.' },
        { name: 'Processi', text: 'Framework strutturati che si adattano alla vostra organizzazione.' },
        { name: 'Tecnologia', text: 'Una piattaforma pensata per collegarsi ai tool che già usate e automatizzare il lavoro.' },
      ],
    },
    contact: {
      title: 'Contattateci',
      items: [
        { name: 'Domande e supporto', email: 'support@resysto.io' },
        { name: 'Partnership', email: 'partners@resysto.io' },
      ],
    },
  },

  access: {
    meta: {
      title: 'Prenota una demo o richiedi una prova · resysto',
      description: 'Guardate resysto all’opera: prenotate una demo guidata con il nostro team, oppure richiedete un tenant di prova per valutare la piattaforma sulla vostra organizzazione.',
    },
    kicker: 'Prenota una demo',
    title: 'Prenota una demo o richiedi una prova.',
    lead: 'resysto è già in produzione presso organizzazioni e fornitori di servizi. Prenotate una demo guidata per vederlo su dati realistici, oppure richiedete un tenant di prova per valutarlo sulla vostra organizzazione.',
    cta: 'Richiedi una demo o una prova',
    secondary: 'Scriveteci',
    secondaryHref: 'mailto:support@resysto.io',
    steps: {
      label: 'Cosa succede dopo',
      items: [
        { title: 'Diteci cosa vi serve', text: 'Qualche informazione sulla vostra organizzazione e su ciò che volete vedere.' },
        { title: 'Vi ricontattiamo', text: 'Il nostro team vi scrive per organizzare la sessione o la prova.' },
        { title: 'Una demo o una prova', text: 'Un tour guidato su dati realistici, oppure un tenant di prova tutto vostro.' },
      ],
    },
    see: {
      title: 'Cosa vedrete',
      lead: 'Una piattaforma con quattro applicazioni per la vostra organizzazione, e un hub per i fornitori di servizi che gestiscono più clienti.',
      consoles: [
        {
          name: 'Piattaforma resysto',
          for: 'Per le organizzazioni, i loro CdA, i team di sicurezza e IT e i team di sviluppo.',
          items: [
            ['CyberBoard', 'Dashboard per il CdA, formazione del CdA, incidenti in corso e un report periodico in PDF'],
            ['CyberGov', 'Asset, identità e documenti in un unico registro'],
            ['CyberGov', 'Assessment della postura compilati dall’AI, con documento e pagina citati'],
            ['CyberGov', 'Gap e roadmap di remediation, rischio con BIA, continuità, terze parti e privacy'],
            ['CyberOps', 'Vulnerabilità, bollettini, baseline di configurazione, controlli di postura e flussi di rete'],
            ['CyberOps', 'Incidenti con il test di significatività NIS 2 e le notifiche alle autorità'],
            ['CyberDev', 'Repository con i loro SBOM, finding del codice e policy di sicurezza'],
            ['Piattaforma', '34 connettori e collector on-premise che leggono i vostri tool'],
            ['Piattaforma', '80+ librerie normative, tra cui NIS 2, ISO 27001, NIST CSF 2.0, DORA e AI Act'],
          ],
        },
        {
          name: 'Hub MSSP',
          for: 'Per fornitori di servizi gestiti, MSSP e società di consulenza che seguono più clienti.',
          items: [
            ['Tenant', 'Un tenant separato per ogni cliente, con dati e account propri, creato dall’hub'],
            ['Catalogo', 'Modelli di documenti, librerie normative e scale di valutazione condivisi'],
            ['Marketplace', 'I servizi che offrite ai clienti, e le richieste di preventivo che ne arrivano'],
            ['Account', 'Ogni account limitato alle organizzazioni che scegliete'],
            ['Job', 'Le elaborazioni in background di ogni tenant in un’unica coda'],
          ],
        },
      ],
    },
    trust: {
      title: 'Accesso e supporto',
      columns: [
        {
          title: 'Accesso',
          items: [
            'Ruoli, e un perimetro di organizzazioni, per ogni account',
            'Token API con i permessi dell’account stesso, revocabili in qualsiasi momento',
            'Accesso rallentato dopo password errate, senza mai bloccare l’account',
            'Funziona nel browser: niente da installare',
          ],
        },
        {
          title: 'Aiuto',
          items: [
            'Il manuale, dentro il prodotto',
            'Segnala un problema da qualsiasi pagina, con uno screenshot',
            'Supporto a support@resysto.io',
          ],
        },
      ],
    },
    final: {
      text: 'Siete già clienti e vi serve aiuto con la vostra console?',
      link: 'Scrivi al supporto',
      href: 'mailto:support@resysto.io',
    },
  },
} satisfies typeof en;
