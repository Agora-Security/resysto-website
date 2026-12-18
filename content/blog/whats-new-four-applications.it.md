+++
title = "Da vCISO a quattro applicazioni: cosa è cambiato in resysto"
description = "resysto ora è fatto di quattro applicazioni sugli stessi dati: CyberBoard per il board, CyberGov per la governance, CyberOps per le operazioni e CyberDev per lo sviluppo sicuro. Ecco cosa fa ciascuna e cosa arriva dopo."
date = 2026-12-16
template = "blog_page.html"

[extra]
author_id = "matteo-brunati"
article_type = "informative"  # Options: "informative" or "technical"
tags = ["NIS2", "GRC", "Cyber Resilience"]
cover = "/images/features/screens/it/board-dashboard/summary.webp"
cover_alt = "La dashboard di CyberBoard: gap aperti, incidenti in corso e azioni correttive scadute"
+++

Quando abbiamo presentato resysto era un unico spazio di lavoro da CISO virtuale: un posto dove valutare la postura di sicurezza, tenere traccia degli asset e pianificare i passi successivi.

Da allora resysto è andato in produzione presso organizzazioni e fornitori di servizi. Lavorare con loro ci ha insegnato una cosa semplice:

> Il board, l'ufficio sicurezza, il team operativo e gli sviluppatori hanno bisogno **degli stessi fatti**, ma non della stessa schermata.

Per questo resysto ora è organizzato in **quattro applicazioni**: CyberBoard, CyberGov, CyberOps e CyberDev. Non sono quattro prodotti separati, perché condividono gli stessi dati:

- un asset registrato in CyberGov è lo stesso a cui punta una vulnerabilità in CyberOps;
- un incidente gestito in CyberOps è lo stesso che il board vede in CyberBoard;
- nessuno copia informazioni da uno strumento all'altro.

## CyberBoard: ciò che il board deve sapere

La NIS 2 rende gli organi di gestione responsabili della cybersicurezza. Devono vigilare senza diventare specialisti. [CyberBoard](/it/features/cyberboard/) mette a loro disposizione:

- una **dashboard** di postura, gap aperti, avanzamento delle remediation e incidenti, in parole semplici;
- gli **incidenti in corso**, con un aggiornamento scritto per loro dal team che gestisce ciascun incidente;
- un **report PDF periodico**, pronto da portare in consiglio;
- la **formazione del board**, svolta e registrata nello stesso posto in cui si seguono i risultati.

![Gli incidenti in corso come CyberBoard li mostra al board](/images/features/screens/it/board-incidents/incidents.webp)
*Gli incidenti in corso in CyberBoard, letti dallo stesso registro in cui lavora il team di sicurezza.*

## CyberGov: una governance fondata sulle evidenze

[CyberGov](/it/features/cybergov/) è l'evoluzione dello spazio di lavoro vCISO. Raccoglie i registri di asset, identità e documenti e misura la postura di sicurezza rispetto ai framework che vi riguardano.

L'assessment si può compilare **con l'aiuto dell'AI**. Il sistema legge policy e procedure e propone una risposta per ogni requisito, indicando il documento e la pagina su cui si basa. Chi revisiona controlla la fonte prima di accettarla.

![Un requisito di un assessment di postura, con il livello di maturità e l'evidenza su cui si basa](/images/features/screens/it/vciso-posture/requirement-panel.webp)
*Un assessment di postura requisito per requisito: ogni risposta mostra il livello di maturità e da dove arriva.*

Dall'assessment nascono i **gap** e una **roadmap di remediation**. Intorno ci sono le altre discipline della governance:

- la gestione del rischio, compresa la business impact analysis;
- la continuità operativa e l'assurance;
- il rischio delle terze parti;
- la privacy.

## CyberOps: le operazioni di sicurezza di ogni giorno

[CyberOps](/it/features/cyberops/) riunisce vulnerabilità, advisory di sicurezza, baseline di configurazione, controlli di postura e flussi di rete. Il team operativo lavora su dati aggiornati, non su esportazioni periodiche.

Qui confluisce anche la **gestione degli incidenti**, che prima era un'applicazione separata. Quando si verifica un incidente, CyberOps accompagna il team nel test di significatività NIS 2 e nelle notifiche dovute alle autorità, con la timeline conservata in un unico registro.

![Il test di significatività NIS 2 su un incidente, con la decisione motivata](/images/features/screens/it/inc-tracker/significance-decision.webp)
*Il test di significatività NIS 2 arriva precompilato, con una decisione motivata e le scadenze che ne derivano.*

## CyberDev: la sicurezza nel codice che rilasciate

[CyberDev](/it/features/cyberdev/) estende resysto al software che un'organizzazione sviluppa:

- si collega ai repository di codice e conserva lo **SBOM** di ciascuno;
- raccoglie i rilievi dei vostri scanner in **un'unica coda** da valutare;
- verifica le **policy di sicurezza** seguite nello sviluppo e conta ogni esito come evidenza di conformità.

Per chi sviluppa software, è qui che lo sviluppo sicuro diventa visibile alla governance.


![La coda dei rilievi sul codice in CyberDev, raccolti da più scanner](/images/features/screens/it/dev-findings/findings.webp)
*Un'unica coda per i rilievi di tutti gli scanner, con gravità, repository e scadenza.*

## Un'unica piattaforma sotto

Le quattro applicazioni poggiano sugli stessi [servizi di piattaforma](/it/features/platform-services/).

**Dati reali invece di questionari.** 34 connettori leggono gli strumenti che usate già, dalle piattaforme di identità e cloud alla protezione degli endpoint e all'hosting del codice. Dove un sistema non è raggiungibile dal cloud, un collector on-premise gira nella vostra rete e invia solo i risultati.

![Il catalogo dei connettori, raggruppato per tipo](/images/features/screens/it/pl-connectors/available-connectors.webp)
*Il catalogo dei connettori: ogni connessione appartiene a una sola organizzazione e legge la fonte fino in fondo.*

**L'AI propone, una persona decide.** L'AI gira su modelli aperti, sui nostri server in Italia. Propone risposte, sintesi e classificazioni citando sempre le fonti, e una persona le rivede. I vostri documenti non vengono inviati a fornitori di AI terzi.

**Aperto ai vostri agenti AI.** Con i token API e il Model Context Protocol (MCP), agenti come Claude, Codex o Cursor possono lavorare in resysto con gli stessi permessi dell'account che ha emesso il token. Gli amministratori possono revocare un token in qualsiasi momento.

**Le normative di tutta Europa.** Sono incluse oltre 80 librerie normative: la NIS 2 come recepita dagli Stati membri, ISO 27001, 22301 e 42001, NIST CSF 2.0, CIS Controls, IEC 62443, DORA, GDPR, AI Act, Cyber Resilience Act e Data Act. Sono mappate su un insieme comune di requisiti e controlli, così un'evidenza raccolta una volta vale per tutti i framework che la chiedono.

**Pensato per i fornitori di servizi.** Un hub multi-tenant permette a MSSP e società di consulenza di gestire un tenant per cliente, condividendo modelli di documenti, librerie e scale di valutazione.

**Quattro lingue.** Italiano, inglese, spagnolo e francese, per l'interfaccia, il manuale e i contenuti delle librerie.

## Cosa arriva dopo

Tre aree guidano la nostra roadmap:

1. **Cyber Resilience Act.** I fabbricanti di prodotti con elementi digitali dovranno gestire le vulnerabilità e documentare la sicurezza lungo tutto il ciclo di vita del prodotto. CyberDev è la base su cui costruiamo questo supporto.
2. **Un pannello per l'agente AI** dentro il prodotto, per affidare a un assistente lavori in più passaggi e seguire cosa fa.
3. **Single sign-on aziendale**, perché le organizzazioni gestiscano l'accesso a resysto con il proprio identity provider.

## Guardatelo sulla vostra organizzazione

Il modo più rapido per capire resysto è vederlo all'opera su dati simili ai vostri. [Prenotate una demo](/it/access/) con il nostro team, oppure chiedete una prova e valutate la piattaforma sulla vostra organizzazione.
