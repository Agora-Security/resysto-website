+++
title = "Sub-responsabili"
description = "Elenco dei sub-responsabili di cui Agorà Security S.r.l. si avvale per fornire la piattaforma Resysto (il Servizio), ai sensi dell'articolo 28 del GDPR."
template = "page.html"
weight = 102
+++

Ultimo aggiornamento: 16 dicembre 2026.

Questa pagina elenca i sub-responsabili terzi di cui **Agorà Security S.r.l.** si avvale per fornire la **piattaforma Resysto** (il "Servizio"), il trattamento che essi effettuano sui Dati del Cliente, l'ubicazione di tali dati e le garanzie applicate. È richiamata dai **Termini del Servizio** di Resysto e costituisce parte dell'Accordo di Trattamento Dati (DPA) concluso ai sensi dell'articolo 28 del GDPR.

> Questo elenco riguarda l'**applicazione/piattaforma Resysto**. Il trattamento effettuato tramite il **sito web di marketing resysto.ai** (hosting statico, CDN, font) è descritto separatamente nell'[Informativa sulla Privacy](/it/privacy/).

## Dati personali trattati

Il Servizio tratta dati personali limitati: **nome, cognome, indirizzo email e numero di telefono**. Non sono trattate categorie particolari di dati personali (art. 9 GDPR).

## Sub-responsabili

| Sub-responsabile | Attività di trattamento | Ubicazione (localizzazione dei dati) | Garanzie |
|---|---|---|---|
| **Contabo GmbH** (Monaco di Baviera, Germania) | Calcolo cloud e hosting applicativo (server virtuali) | Germania (UE) | Trattamento nell'UE; accordo di trattamento ex art. 28 |
| **Wasabi Technologies, Inc.** (USA, con regioni di storage nell'UE) | Object storage compatibile S3 e backup dei Dati del Cliente | Italia (Milano) (UE) | Dati archiviati in regioni UE; Clausole Contrattuali Tipo / valutazione d'impatto sul trasferimento per la capogruppo statunitense; accordo di trattamento ex art. 28 |
| **Cloudflare, Inc.** (USA) | DNS autoritativo, CDN e reverse-proxy / edge security (WAF, bot management) per i domini dei tenant Resysto (`*.resysto.io`) | Rete edge globale (società USA) | Termini di trattamento dati conformi al GDPR di Cloudflare; Data Privacy Framework UE-USA; Clausole Contrattuali Tipo |
| **Proton AG** (Ginevra, Svizzera) | Invio delle email transazionali (inviti agli account, notifiche, reimpostazione della password) tramite SMTP di Proton Mail. Dati personali: nome e indirizzo email dei destinatari | Svizzera | Decisione di adeguatezza della Commissione europea per la Svizzera; accordo di trattamento ex art. 28 |

I Dati del Cliente sono **archiviati e trattati a riposo all'interno dell'UE/SEE** (Contabo, Germania; Wasabi, Italia (Milano); AI on-premise, Italia). Le email transazionali sono inviate da **Proton AG** dalla Svizzera, paese coperto da una decisione di adeguatezza della Commissione europea. Il traffico in ingresso verso i domini dei tenant è instradato attraverso la **rete CDN / reverse-proxy globale di Cloudflare** (Cloudflare, Inc., USA) ai sensi dei suoi termini di trattamento dati conformi al GDPR, del Data Privacy Framework UE-USA e delle Clausole Contrattuali Tipo.

## Luoghi di trattamento di Agorà Security (non sub-responsabili)

Il seguente trattamento è effettuato sull'infrastruttura propria di Agorà Security e non coinvolge un sub-responsabile terzo:

- **Server AI on-premise** (Assistente AI / GraphRAG di Resysto) — Italia (UE). I modelli di AI sono modelli a pesi aperti eseguiti su questo server; nessun Dato del Cliente è inviato a fornitori terzi di servizi di AI. Possono essere trattati dati personali limitati (nome, cognome, email, telefono) per fornire le funzionalità AI.
- **Tracciamento degli errori applicativi** (self-hosted), sull'hosting proprio di Agorà Security. Non è coinvolto alcun terzo.
- **Motore dei processi in background** (self-hosted), sull'hosting proprio di Agorà Security. Non è coinvolto alcun terzo.

## Servizi configurati dal cliente

I connettori e le fonti documentali configurati dal cliente (ad esempio il suo tenant Microsoft 365 o Google Workspace, o le sue console EDR) sono servizi propri del cliente, a cui la piattaforma accede su sua istruzione; i relativi fornitori non sono sub-responsabili di Agorà Security. Quando un amministratore attiva la consultazione facoltativa della documentazione Microsoft per l'Assistente AI, le query di ricerca sono inviate al servizio pubblico di documentazione Microsoft Learn.

## Modifiche a questo elenco

Agorà Security informerà i clienti di qualsiasi intenzione di aggiungere o sostituire un sub-responsabile ai sensi dell'**art. 28(2) del GDPR**, dando ai clienti la possibilità di opporsi. Le modifiche sostanziali saranno comunicate tramite questa pagina e/o mediante avviso ai clienti.

## Riferimenti

- [Informativa sulla Privacy](/it/privacy/)
- [Cookie Policy](/it/cookie/)
