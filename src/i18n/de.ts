import en from './en';

// German. Translated: the layout and the homepage. Every other section is the English one until
// it is translated here; the links point to the English pages that exist. German writes NIS-2.
export default {
  ...en,
  skip: 'Zum Inhalt springen',
  meta: {
    title: 'resysto · Cyberresilienz auf Basis von Nachweisen',
    description:
      'resysto liest die Sicherheitstools, die Sie bereits einsetzen, hält Ihren Status bei NIS-2, ISO 27001 und NIST CSF aktuell und begleitet einen Vorfall vom ersten Hinweis bis zur Meldung an die Behörde. Eine Plattform für Sicherheit, Betrieb und Geschäftsleitung.',
  },

  announcement: {
    text: 'resysto besteht jetzt aus vier Anwendungen auf einer gemeinsamen Datenbasis.',
    link: 'Was sich geändert hat',
    href: '/blog/whats-new-four-applications/',
  },

  nav: {
    label: 'Hauptmenü',
    menu: 'Menü',
    home: { href: '/de/', label: 'resysto Startseite' },
    items: [
      {
        label: 'Plattform',
        items: [
          { name: 'Überblick', desc: 'Vier Anwendungen auf einer gemeinsamen Datenbasis', href: '/features/' },
          { name: 'Plattformdienste', desc: 'Konnektoren, Collector, KI-Engine und Regelwerksbibliotheken', href: '/features/platform-services/' },
          { name: 'Roadmap', desc: 'Woran wir als Nächstes arbeiten', href: '/roadmap/' },
        ],
      },
      {
        label: 'Apps',
        items: [
          { name: 'CyberGov', desc: 'Governance, Compliance, Risiko und Dritte', href: '/features/cybergov/' },
          { name: 'CyberOps', desc: 'Schwachstellen, Vorfälle und Meldungen', href: '/features/cyberops/' },
          { name: 'CyberBoard', desc: 'Was die Geschäftsleitung wissen muss, und der Nachweis, dass sie es weiß', href: '/features/cyberboard/' },
          { name: 'CyberDev', desc: 'Repositories, Code-Befunde und Sicherheitsrichtlinien', href: '/features/cyberdev/' },
        ],
      },
      { name: 'KI & MCP', href: '/ai-integrations/' },
      {
        label: 'Frameworks',
        items: [
          { name: 'Katalog', desc: 'Alle 88 Bibliotheken: EU-Recht, Standards und nationale Texte', href: '/frameworks/' },
          { name: 'NIS-2', desc: 'In jedem Mitgliedstaat, der sie umgesetzt hat', href: '/frameworks/nis2/' },
          { name: 'NIS-2 in Italien', desc: 'ACN-Basismaßnahmen, Meldepflichten und CSIRT Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', desc: 'Die Verordnung mit ihren RTS und ITS', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', desc: 'Sichere Entwicklung für Produkte mit digitalen Elementen', href: '/frameworks/cra/' },
          { name: 'KI-Verordnung', desc: 'Nach Risikoklasse, mit ISO/IEC 42001 daneben', href: '/frameworks/ai-act/' },
          { name: 'DSGVO', desc: 'Für Verantwortliche und Auftragsverarbeiter', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', desc: 'Und die weiteren ISO- und NIST-Standards', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', desc: 'Achtzehn Controls in drei Implementation Groups', href: '/frameworks/cis-controls/' },
        ],
      },
      {
        label: 'Lösungen',
        items: [
          { name: 'KMU', desc: 'Sicherheits-Governance ohne Vollzeit-CISO', href: '/solutions/smb/' },
          { name: 'Enterprise', desc: 'Eine zentrale Datenbasis für Sicherheitsteams', href: '/solutions/enterprise/' },
          { name: 'Partnerprogramm', desc: 'Für MSSPs und Berater', href: '/partners/' },
        ],
      },
      { name: 'Blog', href: '/blog/' },
    ],
    cta: { name: 'Demo buchen', href: '/access/' },
  },

  footer: {
    tagline: 'Die Plattform für Cyberresilienz nach europäischem Recht. Made in Italy von Agorà Security.',
    columns: [
      {
        title: 'Plattform',
        links: [
          { name: 'Überblick', href: '/features/' },
          { name: 'Plattformdienste', href: '/features/platform-services/' },
          { name: 'KI-Agenten und MCP', href: '/ai-integrations/' },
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
          { name: 'NIS-2', href: '/frameworks/nis2/' },
          { name: 'NIS-2 in Italien', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', href: '/frameworks/cra/' },
          { name: 'KI-Verordnung', href: '/frameworks/ai-act/' },
          { name: 'DSGVO', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', href: '/frameworks/cis-controls/' },
          { name: 'Alle Bibliotheken', href: '/frameworks/' },
        ],
      },
      {
        title: 'Lösungen',
        links: [
          { name: 'KMU', href: '/solutions/smb/' },
          { name: 'Enterprise', href: '/solutions/enterprise/' },
          { name: 'Partnerprogramm', href: '/partners/' },
        ],
      },
      {
        title: 'Ressourcen',
        links: [
          { name: 'Blog', href: '/blog/' },
          { name: 'Roadmap', href: '/roadmap/' },
        ],
      },
      {
        title: 'Unternehmen',
        footerOnly: true,
        links: [
          { name: 'Über uns', href: '/about/' },
          { name: 'Demo buchen', href: '/access/' },
          { name: 'support@resysto.io', href: 'mailto:support@resysto.io' },
        ],
      },
      {
        title: 'Rechtliches',
        footerOnly: true,
        links: [
          { name: 'Datenschutzerklärung', href: '/privacy/' },
          { name: 'Cookie-Richtlinie', href: '/cookie/' },
          { name: 'Unterauftragsverarbeiter', href: '/subprocessors/' },
        ],
      },
    ],
    legal: '© 2026 Agorà Security S.r.l. · USt-IdNr. IT04450760246',
    languages: 'Sprache',
  },

  home: {
    latest: { title: 'Aus dem Blog', all: 'Alle Beiträge' },

    hero: {
      title: 'Cyberresilienz auf Basis von Nachweisen, nicht von Fragebögen.',
      lead: 'resysto liest die Sicherheitstools, die Sie bereits einsetzen, hält Ihren Status bei NIS-2, ISO 27001 und NIST CSF aktuell und begleitet einen Vorfall vom ersten Hinweis bis zur Meldung an die Behörde.',
      cta: 'Demo buchen',
      secondary: 'Plattform entdecken',
      secondaryHref: '/features/',
      note: 'Mit unserem Team auf Demodaten oder als Test mit Ihren eigenen Daten.',
      imageAlt: 'Ein Assessment nach CIS Controls v8.1: die Liste der Anforderungen, die geöffnete Anforderung, die KI-Analyse und der Reifegrad',
      notesAlt: 'KI-Notizen zu einer Anforderung: was die Plattformdaten und die Dokumente sagen, und die Zusammenfassung',
    },

    proof: {
      facts: [
        { value: '80+', label: 'Regelwerksbibliotheken, darunter NIS-2 in jedem Mitgliedstaat, der sie umgesetzt hat' },
        { value: '34', label: 'Konnektoren und On-Premises-Collector für die Tools, die schon im Einsatz sind' },
        { value: '4', label: 'Anwendungen auf einer gemeinsamen Datenbasis, vom Betrieb bis zur Geschäftsleitung' },
      ],
      connectorsLabel: 'Woraus resysto liest',
    },

    platform: {
      title: 'Vier Anwendungen. Eine Datenbasis.',
      lead: 'Ein in CyberGov erfasstes Asset ist dasselbe, auf das eine Schwachstelle in CyberOps verweist. Ein in CyberOps bearbeiteter Vorfall ist derselbe, den die Geschäftsleitung in CyberBoard verfolgt. Niemand kopiert Informationen von einem Tool ins andere.',
      more: 'Mehr zu',
      apps: [
        {
          name: 'CyberGov',
          title: 'Governance auf echten Nachweisen',
          text: 'Ihr Status bei NIS-2, ISO 27001 oder NIST CSF, von der KI aus Ihren Dokumenten und Tools ausgefüllt, mit genau einer Lücke pro Mangel über alle Frameworks hinweg.',
          href: '/features/cybergov/',
        },
        {
          name: 'CyberOps',
          title: 'Von der ersten Meldung bis zur Behörde',
          text: 'Schwachstellen, Posture-Checks und Vorfälle, mit vorausgefülltem NIS-2-Erheblichkeitstest und der passenden Behörde als Vorschlag.',
          href: '/features/cyberops/',
        },
        {
          name: 'CyberBoard',
          title: 'Was die Geschäftsleitung wissen muss',
          text: 'Status, Lücken und Vorfälle in klarer Sprache, ein periodischer Bericht zum Übergeben und der Nachweis, dass die Leitung informiert und geschult wurde.',
          href: '/features/cyberboard/',
        },
        {
          name: 'CyberDev',
          title: 'Sichere Entwicklung',
          text: 'Repositories mit ihren SBOMs und eine gemeinsame Warteschlange für Code-Befunde, mit Sicherheitsrichtlinien, deren Ergebnisse als Nachweis zählen.',
          href: '/features/cyberdev/',
          tag: 'In Arbeit',
        },
      ],
    },

    ai: {
      title: 'KI, die ihre Quellen zeigt.',
      lead: 'Die KI-Engine füllt Assessments aus Ihren Dokumenten und Tools aus, nennt zu jeder Antwort Dokument und Seite und schlägt vor, Lücken zusammenzuführen, die denselben Mangel erfassen. Jeden Vorschlag bestätigen oder verwerfen Sie.',
      imageAlt: 'Vorschläge zum Zusammenführen von Lücken: zwei offene Lücken, die laut KI denselben Mangel erfassen',
      services: [
        { name: 'Konnektoren und Collector', text: 'EDR, Scanner, Identität, Cloud, ITSM und Code, nach Zeitplan gelesen. Collector erreichen Quellen im internen Netz ohne VPN.' },
        { name: 'Belegte Antworten', text: 'Jede Antwort nennt Dokument und Seite, auf die sie sich stützt, damit ein Auditor sie prüfen kann.' },
        { name: 'Knowledge Graph', text: 'Dokumente, Assets und Anforderungen verknüpft, damit eine Frage alles findet, was dazugehört.' },
        { name: 'API und MCP', text: 'API-Tokens und MCP-Zugang für Ihre eigenen Agenten, mit denselben Berechtigungen wie in der Oberfläche.' },
        { name: 'Regelwerksbibliotheken', text: 'Mehr als 80, abgebildet auf einen gemeinsamen Satz von Anforderungen und Kontrollen, damit Nachweise über Frameworks hinweg wiederverwendet werden.' },
        { name: 'Ein Hub für viele Kunden', text: 'Jeder Kunde getrennt, mit gemeinsamen Vorlagen, Bibliotheken und Skalen, verwaltet über einen zentralen Hub.' },
      ],
    },

    frameworks: {
      title: 'NIS-2, wie jedes Land sie geschrieben hat.',
      lead: 'NIS-2 ist eine Richtlinie: Jeder Mitgliedstaat hat sie in eigenes Recht umgesetzt, mit eigener Behörde und eigenen Fristen. resysto führt die nationalen Texte neben den EU-Verordnungen und den Standards, nach denen Ihre Auditoren fragen.',
      mapLabel: 'Mitgliedstaaten, deren nationaler NIS-2-Text in der Bibliothek ist',
      columns: [
        { title: 'EU-Recht', items: ['NIS-2-Richtlinie', 'DORA, mit RTS und ITS', 'Cyber Resilience Act', 'KI-Verordnung', 'DSGVO', 'Data Act', 'Maschinenverordnung'] },
        { title: 'Standards', items: ['ISO/IEC 27001, 27017, 27018', 'ISO/IEC 42001', 'ISO 22301', 'NIST CSF 2.0', 'CIS Controls v8.1', 'IEC 62443'] },
        { title: 'National', items: ['Italien: NIS-2 (ACN), Gesetz 90/2024, AgID-Mindestmaßnahmen', 'Spanien: ENS', 'Deutschland: BSIG', 'Die NIS-2-Umsetzung jedes Mitgliedstaats'] },
      ],
      more: 'Alle Bibliotheken ansehen',
      moreHref: '/frameworks/',
    },

    audiences: {
      title: 'Für alle, die für Sicherheit geradestehen.',
      items: [
        { name: 'KMU ohne Sicherheitsteam', text: 'Governance auf Konzernniveau, ohne einen Vollzeit-CISO einzustellen. Sie starten mit dem, was Ihre Tools und Dokumente schon sagen.', link: 'Für KMU', href: '/solutions/smb/' },
        { name: 'CISOs in Großunternehmen', text: 'Eine zentrale Datenbasis für Governance und Betrieb, einheitliche Abläufe über Teams hinweg und Berichte für die Geschäftsleitung direkt aus den Registern.', link: 'Für Großunternehmen', href: '/solutions/enterprise/' },
        { name: 'MSSPs und Berater', text: 'Derselbe Sicherheitsservice für viele Organisationen: jeder Kunde getrennt, gemeinsame Vorlagen und Collector im Kundennetz.', link: 'Partnerprogramm', href: '/partners/' },
      ],
    },

    final: {
      title: 'resysto mit Demodaten erleben.',
      text: 'Buchen Sie eine Session mit unserem Team, oder fordern Sie einen Test an und verbinden Sie die Tools, die Sie bereits nutzen.',
      cta: 'Demo buchen',
      secondary: 'Schreiben Sie uns',
      secondaryHref: 'mailto:support@resysto.io',
    },
  },
} satisfies typeof en;
