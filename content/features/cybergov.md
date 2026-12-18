+++
title = "CyberGov - Resysto Application"
description = "CyberGov is the governance, risk and compliance application of resysto: assets, identities, documents, cybersecurity posture, gaps and roadmap, risk management, third parties and privacy, in one place."
template = "application.html"
aliases = ["/features/vciso/"]

[extra]
name = "Application: CyberGov"
status = "implemented"
status_label = "Online"
color = "green"
description = "Governance, risk and compliance on real data. CyberGov holds what the organization owns, who can reach it, the documents it is governed by and the frameworks it answers to, then measures the posture requirement by requirement and turns every shortfall into planned work. It was called vCISO until October 2026."

[[extra.modules]]
name = "People and training"
group = "Governance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-people/persons.webp",
    "/images/features/screens/en/vciso-people/raci.webp",
    "/images/features/screens/en/vciso-training/courses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>'
description = "The organization chart with people, teams and organizational roles such as CISO and DPO, the RACI matrix and competences. The training register tracks courses, completions and renewal dates, with attendance importable from KnowBe4."

[[extra.modules]]
name = "Documents"
group = "Governance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-documents/isms-folder.webp",
    "/images/features/screens/en/vciso-documents/approval.webp",
    "/images/features/screens/en/vciso-documents/version-history.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>'
description = "Policies, procedures and evidence in one archive, uploaded or read in place from SharePoint, OneDrive, Google Drive, Dropbox, S3 and WebDAV. The AI reads every document and proposes the people, assets, suppliers and services it mentions, for you to confirm. Approval is tied to the revision it was given on, so a changed file shows it needs approving again."

[[extra.modules]]
name = "Compliance calendar"
group = "Governance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-calendar/month.webp",
    "/images/features/screens/en/vciso-calendar/agenda.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>'
description = "Every deadline the organization carries on one time axis: periodic reviews, remediation target dates, training renewals and register expiries, with what is late at the top. Each owner has a page of the gaps and remediations assigned to them."

[[extra.modules]]
name = "Assets"
group = "Assets and identities"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-assets-inventory/endpoints.webp",
    "/images/features/screens/en/vciso-assets-inventory/endpoint-protection.webp",
    "/images/features/screens/en/vciso-assets-inventory/it-services.webp",
    "/images/features/screens/en/vciso-assets-inventory/software.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
description = "The inventory of data, endpoints, software, business services and the systems behind them, filled by the connectors and by the documents rather than typed in. Each endpoint shows its protection state and maintenance history, each asset its criticality and the source it came from, and a relation graph shows what depends on what."

[[extra.modules]]
name = "Identities and remote access"
group = "Assets and identities"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-identities/identities.webp",
    "/images/features/screens/en/vciso-identity-risk/gaps.webp",
    "/images/features/screens/en/vciso-remote-connections/paths.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>'
description = "Accounts, remote access paths and access recertifications, imported from Microsoft 365, Google Workspace and Active Directory. Identity risk compares the authentication each identity needs with the one it actually has; every remote access path is ranked by the risk it carries, with no manual scoring."

[[extra.modules]]
name = "Security tools"
group = "Assets and identities"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-tools/tools.webp",
    "/images/features/screens/en/vciso-tools/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M8 21a2 2 0 0 0 2-2v-8a4 4 0 0 0-8 0v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8a4 4 0 0 0-4-4H6"/><path d="M2 13h20"/><path d="M14 15v-4"/><path d="M18 15v-4"/></svg>'
description = "The inventory of the security tools in use (SIEM, EDR, firewalls and the rest), linked to the software that implements them and to the connectors that read from them."

[[extra.modules]]
name = "Cybersecurity posture"
group = "Posture and compliance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-posture/framework-assessments.webp",
    "/images/features/screens/en/vciso-posture/requirement-panel.webp",
    "/images/features/screens/en/vciso-posture/notes.webp",
    "/images/features/screens/en/vciso-posture-comparison/summary.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "The posture measured requirement by requirement against the frameworks that apply: NIS 2 in every member state that has transposed it, ISO 27001, NIST CSF 2.0, CIS Controls, DORA, GDPR, the AI Act and the Cyber Resilience Act among others. One click lets the AI fill in an assessment from documents and platform data, citing document and page and explaining each maturity level. You can also compare it with an external assessment."

[[extra.modules]]
name = "Gaps and remediation roadmap"
group = "Posture and compliance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-gaps/gaps.webp",
    "/images/features/screens/en/vciso-roadmap/projects.webp",
    "/images/features/screens/en/vciso-roadmap/review.webp",
    "/images/features/screens/en/vciso-gaps/merge.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>'
description = "One gap per deficiency, shared across frameworks and assessments, that closes when its requirements are met and reopens if they fail again. Remediations are grouped into projects with owners and target dates. Resysto proposes merging duplicates, and a dependency graph shows the chain of work that decides when the plan ends."

[[extra.modules]]
name = "Compliance"
group = "Posture and compliance"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-compliance/categorization.webp",
    "/images/features/screens/en/vciso-compliance/suppliers.webp",
    "/images/features/screens/en/vciso-compliance/nis-data.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>'
description = "The regulatory workbench for NIS 2 as Italy's ACN applies it: entity categorization, relevant suppliers, the significance of systems and services, and the regulatory exports. Workbenches for other national regimes can be requested and prioritized on demand."

[[extra.modules]]
name = "Risk management"
group = "Risk and resilience"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-bia/round.webp",
    "/images/features/screens/en/vciso-risk-assessment/scenarios.webp",
    "/images/features/screens/en/vciso-risk-assessment/scenario.webp",
    "/images/features/screens/en/vciso-threats/register.webp",
    "/images/features/screens/en/vciso-birt/dimensions.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "One path from impact to treatment: impact reference tables, a business impact assessment that derives recovery objectives from the impact curve, the threat register and a continuous cyber risk register. Risk scenarios are scoped on the inventory and linked to vulnerabilities, identities and remote access, and any open vulnerability finding can be promoted to a scenario."

[[extra.modules]]
name = "Continuity and assurance"
group = "Risk and resilience"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-continuity/register.webp",
    "/images/features/screens/en/vciso-assurance/programmes.webp",
    "/images/features/screens/en/vciso-exceptions/register.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "What was actually tested: backup restores, failovers, drills and table-top exercises with measured recovery times against the objectives. Assurance programmes record who verified the measures and what happened to the findings, and the exceptions register keeps every derogation with its compensating measures and expiry."

[[extra.modules]]
name = "Third-party risk"
group = "Third parties"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-tprm/table.webp",
    "/images/features/screens/en/vciso-tprm/risk-assessment.webp",
    "/images/features/screens/en/vciso-tprm/graph.webp",
    "/images/features/screens/en/vciso-tprm/contract-clauses.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>'
description = "Suppliers and customers with the assets they touch, risk scored on five criteria, periodic verification campaigns and a library of contractual security clauses suggested by the supplier's risk."

[[extra.modules]]
name = "Privacy"
group = "Privacy"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-processing-activities/list.webp",
    "/images/features/screens/en/vciso-processing-activities/screening.webp",
    "/images/features/screens/en/vciso-rights-assessment/view.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
description = "The register of processing activities and the rights impact assessment that runs on the activities a screening flags: necessity, proportionality, rationales and consulted parties, recorded the way a supervisory authority would read them."

[[extra.modules]]
name = "Marketplace"
group = "Third parties"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-marketplace/catalog.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>'
description = "The catalogue of tools and managed services your provider offers, with quotation requests sent straight from the platform."
+++
