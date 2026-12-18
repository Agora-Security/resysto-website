+++
title = "From vCISO to four applications: what changed in resysto"
description = "resysto is now four applications on one set of data: CyberBoard for the board, CyberGov for governance, CyberOps for operations and CyberDev for secure development. Here is what each one does and what comes next."
date = 2026-12-16
template = "blog_page.html"

[extra]
author_id = "matteo-brunati"
article_type = "informative"  # Options: "informative" or "technical"
tags = ["NIS2", "GRC", "Cyber Resilience"]
cover = "/images/features/screens/en/board-dashboard/summary.webp"
cover_alt = "The CyberBoard dashboard: open gaps, incidents in progress and overdue corrective actions"
+++

When we introduced resysto, it was a single virtual CISO workspace: one place to assess your security posture, track assets and plan the next steps.

Since then, resysto has gone into production with organizations and service providers. Working alongside them taught us something simple:

> The board, the security office, the operations team and the developers all need **the same facts**, but not the same screen.

So resysto is now organized into **four applications**: CyberBoard, CyberGov, CyberOps and CyberDev. They are not four separate products. They share one set of data:

- an asset registered in CyberGov is the same asset a vulnerability points to in CyberOps;
- an incident handled in CyberOps is the same one the board sees in CyberBoard;
- nobody copies information from one tool to another.

## CyberBoard: what the board needs to know

NIS 2 makes management bodies accountable for cybersecurity. They need to oversee it without becoming specialists. [CyberBoard](/features/cyberboard/) gives them:

- a **dashboard** of posture, open gaps, remediation progress and incidents, in plain terms;
- the **incidents in progress**, with an update written for them by the team handling each one;
- a **periodic PDF report** ready to take into a board meeting;
- **board training**, completed and recorded in the same place they follow the results.

![The incidents in progress as CyberBoard shows them to the board](/images/features/screens/en/board-incidents/incidents.webp)
*Ongoing incidents in CyberBoard, read from the same register the security team works in.*

## CyberGov: governance built on evidence

[CyberGov](/features/cybergov/) is where the earlier vCISO workspace grew up. It holds the registers of assets, identities and documents, and measures your cybersecurity posture against the frameworks that apply to you.

The assessment can be filled in **with AI assistance**. The system reads your policies and procedures and proposes an answer for each requirement, citing the document and the page it relied on. The reviewer checks the source before accepting it.

![A requirement of a posture assessment, with its maturity level and the evidence behind it](/images/features/screens/en/vciso-posture/requirement-panel.webp)
*A posture assessment requirement by requirement: every answer shows its maturity level and where it comes from.*

From the assessment come the **gaps** and a **remediation roadmap**. Around them sit the other governance disciplines:

- risk management, including the business impact analysis;
- business continuity and assurance;
- third-party risk;
- privacy.

## CyberOps: day-to-day security operations

[CyberOps](/features/cyberops/) brings together vulnerabilities, security advisories, configuration baselines, posture checks and network flows. The operations team works from current data rather than periodic exports.

**Incident management** now lives here too, absorbing what used to be a separate application. When an incident occurs, CyberOps guides the team through the NIS 2 significance test and the notifications due to the authorities, with the timeline kept in one record.

![The NIS 2 significance test on an incident, with its reasoned decision](/images/features/screens/en/inc-tracker/significance-decision.webp)
*The NIS 2 significance test comes prefilled, with a reasoned decision and the deadlines it sets.*

## CyberDev: security in the code you ship

[CyberDev](/features/cyberdev/) extends resysto to the software an organization develops. It:

- connects to your code repositories and keeps the **SBOM** of each one;
- gathers code findings from your scanners into **one queue** to triage;
- checks the **security policies** development follows, and counts each verdict as compliance evidence.

For any company that builds software, this is where secure development becomes visible to governance.


![The code findings queue in CyberDev, gathered from several scanners](/images/features/screens/en/dev-findings/findings.webp)
*One queue for the findings of every scanner, with severity, repository and due date.*

## One platform underneath

The four applications rest on the same [platform services](/features/platform-services/).

**Real data instead of questionnaires.** 34 connectors read the tools you already use, from identity and cloud platforms to endpoint protection and code hosting. Where a system cannot be reached from the cloud, an on-premises collector runs inside your network and sends back only the results.

![The connector catalogue, grouped by type](/images/features/screens/en/pl-connectors/available-connectors.webp)
*The connector catalogue: each connection belongs to one organization and reads its source to the end.*

**AI that proposes, a person who decides.** The AI runs on open models on our own servers in Italy. It proposes answers, summaries and classifications, always citing its sources, and a person reviews them. Your documents are not sent to third-party AI providers.

**Open to your AI agents.** With API tokens and the Model Context Protocol (MCP), agents such as Claude, Codex or Cursor can work in resysto with the same permissions as the account that issued the token. Administrators can revoke a token at any time.

**Regulations across Europe.** More than 80 regulatory libraries are included: NIS 2 as transposed by the member states, ISO 27001, 22301 and 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, GDPR, the AI Act, the Cyber Resilience Act and the Data Act. They are mapped to a common set of requirements and controls, so evidence collected once counts for every framework that asks for it.

**Built for service providers.** A multi-tenant hub lets MSSPs and consultancies run one tenant per client while sharing document templates, libraries and assessment scales.

**Four languages.** English, Italian, Spanish and French, for the interface, the handbook and the library content.

## What comes next

Three areas lead our roadmap:

1. **Cyber Resilience Act.** Manufacturers of products with digital elements will have to manage vulnerabilities and document security across the product lifecycle. CyberDev is the foundation we are building that support on.
2. **An AI agent panel** inside the product, so people can delegate multi-step work to an assistant and follow what it does.
3. **Enterprise single sign-on**, so organizations manage access to resysto through their own identity provider.

## See it on your own organization

The quickest way to understand resysto is to see it working on data that looks like yours. [Book a demo](/access/) with our team, or ask for a trial and evaluate the platform on your own organization.
