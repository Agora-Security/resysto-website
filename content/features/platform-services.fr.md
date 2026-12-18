+++
title = "Services de la plateforme - Resysto"
description = "Les services qui animent chaque application resysto : 34 connecteurs et collecteurs sur site, un moteur d'IA qui cite ses preuves, un accès API et MCP pour les agents IA, plus de 80 bibliothèques réglementaires et un hub multi-tenant pour les prestataires de services."
template = "application.html"

[extra]
name = "Services de la plateforme"
status = "implemented"
status_label = "En ligne"
color = "purple"
description = "Ce sur quoi repose chaque application : les intégrations qui importent des données réelles, une IA qui propose et cite pendant qu'une personne décide, un accès ouvert pour les scripts et les agents IA, ainsi que les bibliothèques et le hub multi-tenant qui permettent à un prestataire de servir de nombreuses organisations de la même manière."

[[extra.modules]]
name = "Connecteurs"
group = "Intégrations"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/pl-connectors/available-connectors.webp",
    "/images/features/screens/en/pl-connectors/connections.webp",
    "/images/features/screens/en/pl-connectors/last-import.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>'
description = "34 connecteurs vers les outils que les organisations utilisent déjà : postes de travail et EDR (CrowdStrike, SentinelOne, Microsoft Defender for Endpoint, Bitdefender, Sophos, Huntress, Fleet, NinjaOne, Wazuh), gestion des vulnérabilités (Tenable, Qualys, Rapid7, Wiz), réseau et détection (Palo Alto Networks, Darktrace, Forescout, QRadar), identité et cloud (Active Directory, Microsoft 365, Azure, Google Workspace), CMDB et ITSM (ServiceNow, CMDBuild, GLPI), code (GitHub, SonarQube, Snyk, DefectDojo), sensibilisation (KnowBe4) et immuabilité des sauvegardes sur stockage objet S3. Chaque connexion appartient à une seule organisation, lit sa source page par page jusqu'au bout et affiche sa progression en direct."

[[extra.modules]]
name = "Collecteurs sur site"
group = "Intégrations"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/pl-collectors/list.webp",
    "/images/features/screens/en/pl-collectors/detail.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "Une petite sonde installée dans le réseau du client pour les sources qui ne répondent que de l'intérieur, comme Active Directory ou un équipement interne. Elle exécute les mêmes connecteurs et envoie ce qu'elle lit par une connexion uniquement sortante : rien n'est ouvert vers le réseau du client et aucun VPN n'est nécessaire."

[[extra.modules]]
name = "Sources documentaires"
group = "Intégrations"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/pl-connectors/webdav-form-scope.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>'
description = "Les documents sur SharePoint, OneDrive, Google Drive, Dropbox, S3 et WebDAV sont indexés et consultés là où ils se trouvent, sans être copiés dans resysto. Lorsqu'un document change à la source, les constats qui le citent sont signalés pour être réexaminés."

[[extra.modules]]
name = "Moteur d'IA"
group = "Intelligence artificielle"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-posture/analyze-many.webp",
    "/images/features/screens/en/vciso-posture/notes.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>'
description = "L'IA renseigne les évaluations, extrait des enregistrements des documents et des tableurs, propose des écarts et des remédiations sans les dupliquer et justifie chaque niveau de maturité, en citant à chaque fois le document et la page. Elle fonctionne sur des modèles ouverts, sur nos propres serveurs en Italie, et elle ne fait que proposer : une personne confirme ou corrige."

[[extra.modules]]
name = "Graphe de connaissances"
group = "Intelligence artificielle"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/vciso-tprm/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "Tout ce que la plateforme suit, et pas seulement les documents, est relié dans un graphe qui reflète la façon dont l'organisation est réellement constituée. Les réponses tiennent compte des relations entre actifs, services, personnes, fournisseurs et contrôles, et pas seulement des mots."

[[extra.modules]]
name = "Qualité de l'IA"
group = "Intelligence artificielle"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/pl-ai-quality/verdicts.webp",
    "/images/features/screens/en/pl-ai-quality/extractions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "La fréquence à laquelle les utilisateurs ont confirmé ou corrigé les propositions de l'IA au cours des douze derniers mois, pour les verdicts d'évaluation et pour les enregistrements extraits des documents. La proposition initiale de l'IA reste visible à côté de la décision humaine."

[[extra.modules]]
name = "API et MCP pour les agents IA"
group = "Ouverture"
status = "implemented"
status_label = "En ligne"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>'
description = "Chaque compte peut créer des jetons API qui permettent à des scripts et à des agents IA de travailler dans resysto avec ses propres permissions. Les assistants compatibles MCP, comme Claude, Codex ou Cursor, se connectent avec un jeton et utilisent directement les fonctions de la plateforme, avec des résultats paginés, des limites d'utilisation et un journal de chaque appel."

[[extra.modules]]
name = "Bibliothèques réglementaires"
group = "Contenus"
status = "implemented"
status_label = "En ligne"
images = [
    "/images/features/screens/en/hub-libraries/list.webp",
    "/images/features/screens/en/hub-libraries/framework.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/></svg>'
description = "Plus de 80 bibliothèques prêtes pour l'évaluation : NIS 2 pour les États membres qui l'ont transposée, ISO 27001, 22301 et 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, le RGPD, l'AI Act, le Cyber Resilience Act, le Data Act et des dispositifs nationaux comme l'ENS espagnol et les mesures minimales de l'AgID italienne. Chacune est rattachée à un catalogue commun d'exigences et de contrôles : une preuve recueillie une fois sert à tous les référentiels."

[[extra.modules]]
name = "Hub multi-tenant"
group = "Contenus"
status = "implemented"
status_label = "En ligne"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "La console des prestataires de services et des groupes : un tenant par client, des modèles de documents, des bibliothèques et des échelles de notation partagés, la marketplace de services et des comptes pouvant être limités à certaines organisations. Les données de chaque client restent dans son propre tenant."

[[extra.modules]]
name = "Quatre langues"
group = "Contenus"
status = "implemented"
status_label = "En ligne"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'
description = "Interface, manuel, e-mails et contenu des bibliothèques en anglais, italien, espagnol et français. L'IA rédige une évaluation dans la langue de votre choix, et les dates, heures et montants suivent la langue et le fuseau horaire du lecteur."
+++
