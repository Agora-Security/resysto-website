import en from './en';

// French. Translated: the layout and the homepage. Every other section is the English one until
// it is translated here; the links point to the English pages that exist. A no-break space
// (U+00A0) goes before the colon, as French typography wants.
export default {
  ...en,
  skip: 'Aller au contenu',
  meta: {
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
    home: { href: '/fr/', label: 'Accueil resysto' },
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
          { name: 'CyberDev', desc: 'Dépôts, résultats d’analyse du code et politiques de sécurité', href: '/features/cyberdev/' },
        ],
      },
      { name: 'IA & MCP', href: '/ai-integrations/' },
      {
        label: 'Référentiels',
        items: [
          { name: 'Catalogue', desc: 'Les 88 bibliothèques : réglementation de l’UE, normes et textes nationaux', href: '/frameworks/' },
          { name: 'NIS 2', desc: 'Dans chaque État membre qui l’a transposée', href: '/frameworks/nis2/' },
          { name: 'NIS 2 en Italie', desc: 'Mesures de base de l’ACN, déclarations et CSIRT Italia', href: '/frameworks/nis2/italy/' },
          { name: 'DORA', desc: 'Le règlement avec ses RTS et ITS', href: '/frameworks/dora/' },
          { name: 'Cyber Resilience Act', desc: 'Le développement sécurisé des produits comportant des éléments numériques', href: '/frameworks/cra/' },
          { name: 'AI Act', desc: 'Par niveau de risque, avec l’ISO/IEC 42001 à côté', href: '/frameworks/ai-act/' },
          { name: 'RGPD', desc: 'Pour les responsables de traitement et les sous-traitants', href: '/frameworks/gdpr/' },
          { name: 'ISO 27001', desc: 'Et les autres normes ISO et NIST', href: '/frameworks/iso-27001/' },
          { name: 'CIS Controls', desc: 'Dix-huit contrôles en trois groupes de mise en œuvre', href: '/frameworks/cis-controls/' },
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
          { name: 'Politique de cookies', href: '/cookie/' },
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
      imageAlt: 'Évaluation CIS Controls v8.1 en cours : la liste des exigences, l’exigence ouverte, l’analyse par l’IA et le niveau de maturité',
      notesAlt: 'Notes de l’IA sur une exigence : ce que disent les données de la plateforme et les documents, et la synthèse',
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
          text: 'Vulnérabilités, contrôles de posture et incidents, avec le test de significativité NIS 2 prérempli et la bonne autorité proposée.',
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
          text: 'Les dépôts avec leur SBOM et une file unique pour les résultats d’analyse du code, avec des politiques de sécurité dont les verdicts valent preuve.',
          href: '/features/cyberdev/',
          tag: 'En cours',
        },
      ],
    },

    ai: {
      title: 'Une IA qui montre ses sources.',
      lead: 'Le moteur d’IA remplit les évaluations à partir de vos documents et de vos outils, cite le document et la page derrière chaque réponse et propose de fusionner les écarts qui consignent la même lacune. Vous confirmez ou écartez chaque proposition.',
      imageAlt: 'Propositions de fusion d’écarts : deux écarts ouverts que l’IA juge identiques',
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
      lead: 'La NIS 2 est une directive : chaque État membre l’a transposée dans sa propre loi, avec son autorité et ses délais. resysto réunit les textes nationaux à côté des règlements de l’UE et des normes que demandent vos auditeurs.',
      mapLabel: 'États membres dont le texte national NIS 2 figure dans la bibliothèque',
      columns: [
        { title: 'Réglementation de l’UE', items: ['Directive NIS 2', 'DORA, avec ses RTS et ITS', 'Cyber Resilience Act', 'AI Act', 'RGPD', 'Data Act', 'Règlement Machines'] },
        { title: 'Normes', items: ['ISO/IEC 27001, 27017, 27018', 'ISO/IEC 42001', 'ISO 22301', 'NIST CSF 2.0', 'CIS Controls v8.1', 'IEC 62443'] },
        { title: 'Textes nationaux', items: ['Italie : NIS 2 (ACN), loi 90/2024, mesures minimales AgID', 'Espagne : ENS', 'Allemagne : BSIG', 'La transposition NIS 2 de chaque État membre'] },
      ],
      more: 'Voir toutes les bibliothèques',
      moreHref: '/frameworks/',
    },

    audiences: {
      title: 'Conçu pour ceux qui répondent de la sécurité.',
      items: [
        { name: 'PME sans équipe sécurité', text: 'Une gouvernance digne d’une grande entreprise sans recruter de RSSI à temps plein. Partez de ce que disent déjà vos outils et vos documents.', link: 'Pour les PME', href: '/solutions/smb/' },
        { name: 'RSSI de grandes entreprises', text: 'Une source de vérité unique pour la gouvernance et les opérations, des processus cohérents entre équipes et des rapports au conseil générés à partir des registres.', link: 'Pour les grandes entreprises', href: '/solutions/enterprise/' },
        { name: 'MSSP et cabinets de conseil', text: 'Le même service de sécurité pour de nombreuses organisations : chaque client à part, des modèles partagés et des collecteurs dans le réseau du client.', link: 'Programme partenaires', href: '/partners/' },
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
} satisfies typeof en;
