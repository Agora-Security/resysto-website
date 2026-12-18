+++
title = "Platform Services - Resysto"
description = "The services that power every resysto application: 34 connectors and on-premises collectors, an AI engine that cites its evidence, API and MCP access for AI agents, more than 80 regulatory libraries and a multi-tenant hub for service providers."
template = "application.html"

[extra]
name = "Platform Services"
status = "implemented"
status_label = "Online"
color = "purple"
description = "What every application stands on: the integrations that bring real data in, an AI that proposes and cites while a person decides, open access for scripts and AI agents, and the libraries and multi-tenant hub that let a provider serve many organizations the same way."

[[extra.modules]]
name = "Connectors"
group = "Integrations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/pl-connectors/available-connectors.webp",
    "/images/features/screens/en/pl-connectors/connections.webp",
    "/images/features/screens/en/pl-connectors/last-import.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>'
description = "34 connectors to the tools organizations already run: endpoint and EDR (CrowdStrike, SentinelOne, Microsoft Defender for Endpoint, Bitdefender, Sophos, Huntress, Fleet, NinjaOne, Wazuh), vulnerability management (Tenable, Qualys, Rapid7, Wiz), network and detection (Palo Alto Networks, Darktrace, Forescout, QRadar), identity and cloud (Active Directory, Microsoft 365, Azure, Google Workspace), CMDB and ITSM (ServiceNow, CMDBuild, GLPI), code (GitHub, SonarQube, Snyk, DefectDojo), awareness (KnowBe4) and backup immutability on S3 object storage. Each connection belongs to one organization, reads its source page by page to the end and shows its progress live."

[[extra.modules]]
name = "On-premises collectors"
group = "Integrations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/pl-collectors/list.webp",
    "/images/features/screens/en/pl-collectors/detail.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "A small probe installed inside the customer's network for the sources that answer only there, such as Active Directory or an internal appliance. It runs the same connectors and sends what it reads over an outbound-only connection: nothing is opened towards the customer's network and no VPN is needed."

[[extra.modules]]
name = "Document sources"
group = "Integrations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/pl-connectors/webdav-form-scope.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>'
description = "Documents on SharePoint, OneDrive, Google Drive, Dropbox, S3 and WebDAV are indexed and searched where they are, without copying them into resysto. When a document changes at the source, the findings that cite it are flagged for a new look."

[[extra.modules]]
name = "AI engine"
group = "Artificial intelligence"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-posture/analyze-many.webp",
    "/images/features/screens/en/vciso-posture/notes.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>'
description = "The AI fills in assessments, extracts records from documents and spreadsheets, proposes gaps and remediations without duplicating them and explains each maturity level, citing document and page every time. It runs on open models on our own servers in Italy, and it only proposes: a person confirms or corrects."

[[extra.modules]]
name = "Knowledge graph"
group = "Artificial intelligence"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-tprm/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "Everything the platform tracks, not only documents, is linked into a graph of how the organization is actually made. Answers take the relations between assets, services, people, suppliers and controls into account, not just the words."

[[extra.modules]]
name = "AI quality"
group = "Artificial intelligence"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/pl-ai-quality/verdicts.webp",
    "/images/features/screens/en/pl-ai-quality/extractions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
description = "How often people confirmed or corrected what the AI proposed over the last twelve months, for assessment verdicts and for records extracted from documents. The AI's original proposal stays next to the human decision."

[[extra.modules]]
name = "API and MCP for AI agents"
group = "Openness"
status = "implemented"
status_label = "Online"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>'
description = "Every account can create API tokens that let scripts and AI agents work in resysto with its own permissions. Assistants that support MCP, such as Claude, Codex or Cursor, connect with a token and use the platform's functions directly, with paged results, usage limits and a log of every call."

[[extra.modules]]
name = "Regulatory libraries"
group = "Content"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/hub-libraries/list.webp",
    "/images/features/screens/en/hub-libraries/framework.webp",
]
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/></svg>'
description = "More than 80 libraries ready to assess against: NIS 2 for the member states that have transposed it, ISO 27001, 22301 and 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, GDPR, the AI Act, the Cyber Resilience Act, the Data Act and national schemes such as Spain's ENS and Italy's AgID minimum measures. Each one is mapped to a common catalogue of requirements and controls, so evidence gathered once serves every framework."

[[extra.modules]]
name = "Multi-tenant hub"
group = "Content"
status = "implemented"
status_label = "Online"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "The console for service providers and groups: one tenant per client, shared document templates, libraries and scoring scales, the marketplace of services, and accounts that can be restricted to some organizations. Each client's data stays in its own tenant."

[[extra.modules]]
name = "Four languages"
group = "Content"
status = "implemented"
status_label = "Online"
icon = '<svg class="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'
description = "Interface, handbook, emails and library content in English, Italian, Spanish and French. The AI writes an assessment in the language you choose, and dates, times and amounts follow the reader's language and time zone."
+++
