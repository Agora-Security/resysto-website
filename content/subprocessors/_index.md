+++
title = "Subprocessors"
description = "List of subprocessors engaged by Agorà Security S.r.l. to provide the Resysto platform (the Service), pursuant to Article 28 GDPR."
template = "page.html"
weight = 102
+++

Last updated: 16 December 2026.

This page lists the third-party subprocessors engaged by **Agorà Security S.r.l.** to provide the **Resysto platform** (the "Service"), the processing they perform on Customer Data, where that data is located and the safeguards applied. It is referenced by the Resysto **Terms of Service** and forms part of the Data Processing Agreement (DPA) concluded pursuant to Article 28 GDPR.

> This list concerns the **Resysto application/platform**. Processing carried out through the **resysto.ai marketing website** (static hosting, CDN, fonts) is described separately in the [Privacy Policy](/privacy/).

## Personal data processed

The Service processes limited personal data: **first name, surname, email address and telephone number**. No special categories of personal data (Article 9 GDPR) are processed.

## Subprocessors

| Subprocessor | Processing activity | Location (data residency) | Safeguards |
|---|---|---|---|
| **Contabo GmbH** (Munich, Germany) | Cloud compute and application hosting (virtual private servers) | Germany (EU) | Processing within the EU; Art. 28 data-processing agreement |
| **Wasabi Technologies, Inc.** (USA, with EU storage regions) | S3-compatible object storage and backups of Customer Data | Italy (Milan) (EU) | Data stored in EU regions; Standard Contractual Clauses / transfer-impact assessment for the US parent; Art. 28 data-processing agreement |
| **Cloudflare, Inc.** (USA) | Authoritative DNS, CDN and reverse-proxy / edge security (WAF, bot management) for the Resysto tenant domains (`*.resysto.io`) | Global edge network (US company) | Cloudflare GDPR data-processing terms; EU-US Data Privacy Framework; Standard Contractual Clauses |
| **Proton AG** (Geneva, Switzerland) | Transactional email delivery (account invitations, notifications, password resets) via Proton Mail SMTP. Personal data: name and email address of recipients | Switzerland | European Commission adequacy decision for Switzerland; Art. 28 data-processing agreement |

Customer Data is **stored and processed at rest within the EU/EEA** (Contabo, Germany; Wasabi, Italy (Milan); on-premises AI, Italy). Transactional email is delivered by **Proton AG** from Switzerland, a country covered by a European Commission adequacy decision. Inbound traffic to the tenant domains is routed through **Cloudflare's global CDN / reverse-proxy** (Cloudflare, Inc., USA) under its GDPR data-processing terms, the EU-US Data Privacy Framework and Standard Contractual Clauses.

## Agorà Security processing locations (not subprocessors)

The following processing is performed on Agorà Security's own infrastructure and does not involve a third-party subprocessor:

- **On-premises AI server** (Resysto AI Assistant / GraphRAG) — Italy (EU). The AI models are open-weight models run on this server; no Customer Data is sent to third-party AI providers. Limited personal data (name, surname, email, telephone) may be processed to provide AI features.
- **Application error tracking** (self-hosted), on Agorà Security's own hosting. No third party is involved.
- **Background job engine** (self-hosted), on Agorà Security's own hosting. No third party is involved.

## Services configured by the customer

Connectors and document sources that a customer configures (for example its Microsoft 365 or Google Workspace tenant, or its EDR consoles) are the customer's own services, accessed on the customer's instruction; their providers are not subprocessors of Agorà Security. When an administrator enables the optional Microsoft documentation lookup for the AI Assistant, search queries are sent to Microsoft Learn's public documentation service.

## Changes to this list

Agorà Security will inform customers of any intended addition or replacement of a subprocessor in accordance with **Article 28(2) GDPR**, giving customers the opportunity to object. Substantial changes will be communicated through this page and/or by notice to customers.

## References

- [Privacy Policy](/privacy/)
- [Cookie Policy](/cookie/)
