+++
title = "CyberDev - Resysto Application"
description = "CyberDev is the resysto application for the security of software development: code repositories with their SBOMs, triage of code scanning findings and security policies that count as compliance evidence."
template = "application.html"

[extra]
name = "Application: CyberDev"
status = "progress"
status_label = "Developing"
color = "green"
description = "Secure development, governed rather than run. CyberDev sits on top of the repositories, pipelines and scanners a development team already uses, and gives the security function one place to see what is built, what the tools find and whether the agreed rules are followed. It is the base for the Cyber Resilience Act work on the roadmap."

[[extra.modules]]
name = "Code repositories"
group = "Secure development"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/dev-repositories/repositories.webp",
    "/images/features/screens/en/dev-repositories/repository-sbom.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>'
description = "The register of what the organization builds: each repository, where it is hosted, the business service it serves, whether it faces the internet, which engines scan it, and its SBOM. Repositories arrive from GitHub and from the scanners' own inventories."

[[extra.modules]]
name = "Code findings"
group = "Secure development"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/dev-findings/findings.webp",
    "/images/features/screens/en/dev-findings/finding.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
description = "One queue of what static analysis, secret scanning and infrastructure-as-code scanning report, imported from GitHub, SonarQube, Snyk, DefectDojo or any SARIF file. The decision taken on each finding survives the next scan."

[[extra.modules]]
name = "Security policies"
group = "Secure development"
status = "implemented"
status_label = "Online"
images = [
    "/images/features/screens/en/dev-policies/policies.webp",
]
icon = '<svg class="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
description = "The rules every repository is held to, judged per organization from what CyberDev already knows. Each verdict is written as a posture check, so it counts as evidence for the controls it bears on."
+++
