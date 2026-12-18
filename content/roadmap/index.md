+++
title = "Roadmap - Resysto | Product Development Plan"
description = "See what's built, what's next, and where resysto is going. Our development roadmap organized into phases."
template = "roadmap.html"

[extra]
# Hero Section
hero_title = "Product <span class=\"text-accent-blue\">Roadmap</span>"
hero_subtitle = "See what's built and what's next."

# Introduction
intro_text = "The development roadmap is organized into the following phases, focusing on core functionality, integrations, and intelligent automation."

# Labels
completed_label = "Completed"
in_progress_label = "In Progress"
deliverables_label = "Key Deliverables"
technical_focus_label = "Technical Focus"
looking_ahead_label = "Looking Ahead"

# Disclaimer
disclaimer_text = "Timeline is subject to change based on user feedback and market demands."
disclaimer_updates_text = "For the latest updates, follow our"
disclaimer_blog_link = "blog"
disclaimer_blog_url = "/blog"
disclaimer_contact_text = "or contact us at"
disclaimer_email = "support@resysto.io"

# CTA Section
cta_title = "Your feedback is valuable"
cta_description = "Share your priorities and help shape the future of resysto."
cta_primary_text = "Book a demo"
cta_primary_url = "/access"
cta_secondary_text = "Contact Us"
cta_secondary_url = "/about#contact"

# Phases
[[extra.phases]]
name = "Phase 1<br>virtual-CISO (vCISO) App Foundation"
timeline = "Q2–Q3 2025"
description = "Core launch scope for the virtual-CISO application and foundational app modules."
status = "completed"
status_label = "Completed"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🛡️", title = "vCISO Application", description = "Virtual-CISO application (now CyberGov) with core modules for governance, assets, tools and security posture" },
    { icon = "📄", title = "Documents Manager", description = "Document repository with MSSP hub template adoption, semantic indexing of content, and documents linkable as control evidence" },
    { icon = "🚀", title = "Onboarding & Documentation", description = "User onboarding journey and complete platform documentation" }
]
technical_focus = [
    "Core module architecture of the vCISO application",
    "Document management service with storage and semantic search"
]

[[extra.phases]]
name = "Phase 2<br>MSSP Integration & Incident Management application"
timeline = "Q4 2025"
description = "Focus on MSSP enablement and Incident Management automation."
status = "completed"
status_label = "Completed"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🌐", title = "MSSP Multi-tenant Access", description = "Dedicated console for managed service providers" },
    { icon = "🚨", title = "Incident Management", description = "Enhance the platform with an Incident Management solution, for incident handling workflows and automation" }
]
technical_focus = [
    "Multi-tenant architecture implementation",
    "Incident Management workflows and automation",
    "Advanced workflow automation"
]

[[extra.phases]]
name = "Phase 3<br>Tools integrations, AI services and advanced reporting"
timeline = "Q1–Q2 2026"
description = "Focus on tech tools integrations, AI services, reporting, and enterprise controls."
status = "completed"
status_label = "Completed"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🧠", title = "GraphRAG Knowledge System", description = "A GraphRAG for contextual and automated security assistance" },
    { icon = "🤖", title = "AI Assistant", description = "An intelligent AI agent for security recommendations and automations (e.g. security assessment auto-completion, or third party surveys auto-completion)" },
    { icon = "🔗", title = "External Tool Integration", description = "Ten first-party connectors at launch across security tools and CMDBs; the family has since grown to 34, plus on-premises collectors" },
    { icon = "📊", title = "Enhanced Reporting", description = "Posture, gap and remediation-plan analytics, with per-tenant exports" },
    { icon = "🔐", title = "Enterprise Features", description = "Advanced role management and audit capabilities" }
]
technical_focus = [
    "API development for third‑party integrations",
    "Enterprise‑grade security and compliance"
]

[[extra.phases]]
name = "Phase 4<br>Regulatory coverage and operational capabilities"
timeline = "Q3–Q4 2026"
description = "European regulatory coverage, identity and risk governance, and three new applications: CyberOps, CyberBoard and CyberDev."
status = "completed"
status_label = "Completed"
status_icon = "✅"
color = "green"
deliverables = [
    { icon = "🪪", title = "Identity and access", description = "Identities, access recertification, identity risk and remote access paths, read from Microsoft 365, Google Workspace and Active Directory" },
    { icon = "🎯", title = "Risk management", description = "Impact reference tables, business impact assessment, threat register, cyber risk register with treatment plans, continuity tests, assurance and an exceptions register" },
    { icon = "✍️", title = "Document lifecycle", description = "Approval tied to the exact revision, with documents read in place from SharePoint, OneDrive, Google Drive, Dropbox, S3 and WebDAV" },
    { icon = "🗓️", title = "Compliance calendar", description = "Deadlines, periodic reviews and reminders in a single view" },
    { icon = "🔗", title = "More evidence from the tools in use", description = "34 connectors and on-premises collectors, with posture checks, configuration baselines and backup immutability checks" },
    { icon = "⚙️", title = "CyberOps application", description = "Security operations in one application: vulnerabilities, advisories, configuration baselines, network flows and incident management" },
    { icon = "🚨", title = "Incident management", description = "NIS 2 significance test, table-top exercises, lessons learned and authority notifications by country" },
    { icon = "📈", title = "CyberBoard application", description = "For top management and the board: dashboard, board training, ongoing incidents and a periodic PDF report" },
    { icon = "💻", title = "CyberDev application", description = "First release for secure development: code repositories with SBOMs, triage of code-scanning findings from SARIF, GitHub, SonarQube, Snyk and DefectDojo, and security policies counted as compliance evidence" },
    { icon = "🔌", title = "MCP server and API tokens", description = "AI agents work in resysto through an MCP server, with API tokens that carry the same permissions as the user who issued them" },
    { icon = "🌍", title = "Languages and regulatory libraries", description = "Spanish and French alongside Italian and English, and more than 80 libraries: NIS 2 for the member states that transposed it, DORA, GDPR, AI Act, Data Act, CRA, ISO 22301, ISO 42001 and IEC 62443" }
]
technical_focus = [
    "Domain models reusable across multiple regulatory frameworks",
    "A connector family of 34, with on-premises collectors for networks the cloud cannot reach",
    "One permissions model for people, API tokens and AI agents"
]

[[extra.phases]]
name = "Phase 5<br>Cyber Resilience Act, AI agent and operational depth"
timeline = "Q1–Q2 2027"
description = "Cyber Resilience Act readiness, an AI agent beside every page, and deeper coverage of change, vulnerabilities, detection and suppliers."
status = "in-progress"
status_label = "In Progress"
status_icon = "🔄"
color = "purple"
deliverables = [
    { icon = "🛡️", title = "Cyber Resilience Act", description = "Reporting obligations, applicable from September 2026, and secure development with SBOMs built on CyberDev, ahead of full application on 11 December 2027" },
    { icon = "🤖", title = "AI agent panel", description = "An always-on assistant beside every page, aware of what you are looking at, with conversations you can return to" },
    { icon = "🔑", title = "Enterprise SSO", description = "Sign-in through the customer's own identity provider" },
    { icon = "🔄", title = "Change and configuration management", description = "A change register, configuration drift against approved baselines and tracking of systems reaching end of support" },
    { icon = "🎯", title = "Vulnerability prioritization", description = "Priority by exploitability, exposure and asset criticality, with remediation SLAs" },
    { icon = "📡", title = "Detection coverage", description = "Monitoring plan, log-source coverage and SIEM posture, without ingesting the logs themselves" },
    { icon = "🔐", title = "Keys and certificates", description = "An inventory of keys and certificates, with encryption evidence on assets and network flows" },
    { icon = "🤝", title = "Supplier lifecycle", description = "Due diligence, onboarding and exit, and a clear view of how each supplier reaches your systems" },
    { icon = "🔗", title = "More connectors", description = "New sources of evidence, such as Cloudflare, secure web gateways and DNS filtering" },
    { icon = "💬", title = "External communication channels", description = "Notifications and collaboration through Microsoft Teams, Slack and Matrix" }
]
technical_focus = [
    "Agentic AI on the same permissions model as people",
    "Domain models reusable across frameworks"
]

[[extra.phases]]
name = "Phase 6<br>Future Considerations"
timeline = "H2 2027 onwards"
description = "Ideas we intend to explore and validate with users."
status = "future"
status_label = "Future"
status_icon = "👀"
color = "blue"
looking_ahead = [
    "Threat-intelligence-led GRC and governance",
    "GenAI-driven incident management",
    "Continuous attack surface analysis",
    "More external tools integrations",
    "Agentic AI skills and workflows",
    "Multi-agent architecture",
    "Industry-specific compliance modules"
]
+++
