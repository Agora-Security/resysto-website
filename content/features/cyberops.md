+++
title = "CyberOps - Resysto Application"
description = "CyberOps is the security operations application of resysto: vulnerabilities, advisories, configuration baselines, posture checks, network flows and the full incident management cycle, NIS 2 notifications included."
template = "application.html"
aliases = ["/features/incident-management/"]

[extra]
name = "Application: CyberOps"
status = "implemented"
status_label = "Online"
color = "blue"
description = "Day-to-day security operations, fed by the tools already in place. CyberOps keeps the weaknesses, the advisories, the configurations and the network flows that the connectors bring in, and runs incidents from the first report to the notification to the authority and the lessons learned. It includes the former Incident Management application."

[[extra.modules]]
name = "Vulnerabilities"
group = "Security operations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-vulnerabilities/findings.webp",
    "/images/features/screens/en/vciso-vulnerabilities/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "One register for every known weakness: findings pulled by the scanners and endpoint tools, findings from security tests, findings entered by hand. Targets are picked from the inventory, and an open finding can be promoted to a risk scenario in CyberGov in one step."

[[extra.modules]]
name = "Security advisories"
group = "Security operations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-advisories/advisories.webp",
    "/images/features/screens/en/vciso-advisories/advisory.webp",
    "/images/features/screens/en/vciso-advisories/triage.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/></svg>'
description = "The CSIRT, CERT and vendor feeds you follow, each advisory matched against the software inventory and the vulnerability register. The reasoned decision on every advisory is kept, and it is the evidence that the channels are monitored."

[[extra.modules]]
name = "Configuration baselines"
group = "Security operations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-configuration-baselines/baselines.webp",
    "/images/features/screens/en/vciso-configuration-baselines/non-conforming.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>'
description = "The hardened reference each kind of system is held to, a CIS benchmark or your own, and the endpoints that drift from it or were never assessed. A baseline can also be measured by missing security patches, with a threshold in days."

[[extra.modules]]
name = "Posture checks"
group = "Security operations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/vciso-posture-checks/list.webp",
    "/images/features/screens/en/vciso-posture-checks/check-wazuh.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
description = "The latest verdict of every check your security tools run on themselves (Microsoft Secure Score, Defender for Cloud, Wazuh CIS benchmarks, Active Directory checks from a collector) linked to the controls it bears on. A failing check is a finding, a passing one is evidence."

[[extra.modules]]
name = "Network flows"
group = "Security operations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/ops-network-flows/flows.webp",
    "/images/features/screens/en/ops-network-flows/matrix.webp",
    "/images/features/screens/en/ops-network-flows/graph.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>'
description = "The inventory of which system talks to which, over which protocol and port, with approval, a flow matrix and a graph. Flows can be imported from Wazuh."

[[extra.modules]]
name = "Alerts"
group = "Security operations"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/inc-alerts/alerts.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.411 13.956 18 12.5 18 8a6 6 0 0 0-4.084-5.686"/><path d="M17.5 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0"/></svg>'
description = "The security alerts raised by connected sources, such as suspicious sign-ins, leaked passwords, phishing and compromised devices, waiting for someone to decide what they are."

[[extra.modules]]
name = "Incident tracker"
group = "Incident management"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/inc-tracker/tracker.webp",
    "/images/features/screens/en/inc-tracker/overview.webp",
    "/images/features/screens/en/inc-tracker/significance-decision.webp",
    "/images/features/screens/en/inc-tracker/timeline.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/></svg>'
description = "Incidents opened, classified and followed to closure, with timeline, affected assets and forensic evidence. The NIS 2 significance test comes prefilled with a reasoned decision and the resulting deadlines, and a short update for the board appears in CyberBoard."

[[extra.modules]]
name = "Playbooks"
group = "Incident management"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/inc-playbooks/playbooks.webp",
    "/images/features/screens/en/inc-playbooks/editor.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/></svg>'
description = "Standard operating procedures written once and reused on every incident of the same kind, so every incident is handled with the same steps."

[[extra.modules]]
name = "Notifications to the authorities"
group = "Incident management"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/inc-notifications/notifications.webp",
    "/images/features/screens/en/inc-notifications/incident-tab.webp",
    "/images/features/screens/en/inc-authorities/authorities.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></svg>'
description = "The state of every mandatory notification across incidents, with the authorities of the countries your organizations operate in already proposed on each incident."

[[extra.modules]]
name = "Exercises and lessons learned"
group = "Incident management"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/inc-exercises/run.webp",
    "/images/features/screens/en/inc-exercises/debrief.webp",
    "/images/features/screens/en/inc-lessons/lessons.webp",
]
icon = '<svg class="w-6 h-6 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/></svg>'
description = "Table-top exercises that rehearse incident handling on a scenario, with debrief and report, and the lessons of real incidents and exercises tracked in one place until they are acted on."
+++
