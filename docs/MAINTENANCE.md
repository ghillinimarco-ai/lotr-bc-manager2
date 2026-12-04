
# LOTR Battle Company Roster — Maintenance

## 1. Introduzione

Questo documento definisce le procedure operative
per la manutenzione, l'evoluzione e il refactoring
di LOTR Battle Company Roster.

Gli obiettivi principali sono:

- Mantenere la stabilità dell'applicazione.
- Prevenire regressioni.
- Preservare i dati degli utenti.
- Garantire la compatibilità Android e Web.
- Facilitare l'introduzione di nuove funzionalità.
- Rendere ogni modifica verificabile e reversibile.
- Conservare la continuità dello sviluppo nel tempo.

## 2. Ambiente operativo

La manutenzione ordinaria può essere effettuata
utilizzando:

- Browser Web.
- Interfaccia GitHub.
- PowerShell.
- GitHub Actions.
- Smartphone Android per il collaudo.
- Strumenti di sviluppo del browser, se disponibili.

Non è necessario installare localmente:

- Visual Studio Code.
- Node.js.
- npm.
- GitHub CLI.
- Java.
- Android Studio.
- Gradle.

Le compilazioni vengono effettuate
mediante i runner GitHub Actions.

Non aggirare eventuali restrizioni amministrative
del computer utilizzato.

## 3. Documentazione di riferimento

Prima di intervenire sul progetto, consultare:

| Documento | Responsabilità |
|---|---|
| README.md | Presentazione generale |
| docs/ARCHITECTURE.md | Architettura applicativa |
| docs/BUILD.md | Compilazione e pubblicazione |
| docs/MAINTENANCE.md | Procedure di manutenzione |
| docs/SECURITY.md | Sicurezza e dipendenze |
| docs/TESTING.md | Procedure di collaudo |
| docs/RECOVERY.md | Backup e ripristino |
| CHANGELOG.md | Storico delle modifiche |

La documentazione tecnica di riferimento
è stata predisposta durante il refactoring
e consolidata in occasione della Stable Release v97.

In caso di differenze tra documentazione e codice,
verificare i sorgenti effettivi e aggiornare
la documentazione quando necessario.


## 4. Strategia dei branch

| Branch | Responsabilità |
|---|---|
| main | Produzione e versioni ufficiali |
| feature/* | Nuove funzionalità |
| fix/* | Correzione bug |
| refactor/* | Riorganizzazione del codice |
| docs/* | Aggiornamenti documentali |
| experiment/* | Esperimenti tecnici |
| backup/* | Punti di ripristino |

I prefissi rappresentano convenzioni operative
e non implicano necessariamente l'esistenza
di tutti questi branch nel repository.

Il branch refactor/js-modularization-step1
rappresenta il riferimento storico
del refactoring concluso il 4 dicembre 2026.

Per ogni nuova modifica creare un branch dedicato
a partire dalla configurazione aggiornata di main.

Esempi:

- feature/new-company
- feature/battle-report
- fix/pdf-export
- fix/photo-storage
- experiment/capacitor-upgrade
- docs/update-maintenance

Non riutilizzare automaticamente
i vecchi branch di sviluppo.

Non utilizzare main come ambiente sperimentale.

L'integrazione in main deve avvenire
mediante Pull Request autorizzata.

Conservare i branch di backup
e i riferimenti alle versioni stabili
necessari per eventuali ripristini.


## 5. Ciclo di manutenzione

Ogni intervento deve seguire questa sequenza:

1. Definizione dell'obiettivo.
2. Analisi dei sorgenti aggiornati.
3. Identificazione dei file coinvolti.
4. Valutazione delle dipendenze.
5. Individuazione dei rischi.
6. Creazione di un punto di ripristino, se necessario.
7. Applicazione della modifica.
8. Validazione automatica.
9. Collaudo funzionale.
10. Aggiornamento della documentazione.
11. Integrazione nel branch di destinazione.

Non procedere alla modifica successiva
prima di aver verificato quella precedente.

Quando più file devono essere aggiornati insieme,
completare l'intero gruppo coerente di modifiche
prima di avviare il collaudo.

## 6. Analisi preliminare dei sorgenti

Prima di qualsiasi modifica:

- Identificare il branch effettivamente utilizzato.
- Verificare l'ultimo commit.
- Recuperare il contenuto aggiornato dei file.
- Identificare le funzioni coinvolte.
- Controllare i riferimenti tra moduli.
- Verificare eventuali wrapper delle funzioni.
- Controllare le dipendenze HTML e CSS.
- Valutare gli effetti sulla persistenza.
- Valutare gli effetti sul Service Worker.
- Valutare la compatibilità Android.

Non basare una modifica esclusivamente
su una precedente copia del codice.

Il repository GitHub costituisce il riferimento
per lo stato corrente dei sorgenti.

## 7. Standard per le istruzioni di modifica

Ogni intervento dovrebbe specificare:

| Informazione | Contenuto |
|---|---|
| Obiettivo | Risultato previsto |
| Branch | Branch da modificare |
| File | Percorso completo |
| Righe | Posizione indicativa |
| Riferimento | Funzione o blocco da individuare |
| Codice precedente | Sezione da sostituire |
| Nuovo codice | Sezione completa aggiornata |
| Dipendenze | Eventuali altri file coinvolti |
| Commit | Messaggio consigliato |
| Test | Procedura di verifica |

I numeri di riga possono cambiare
dopo ogni modifica.

Utilizzare quindi anche il nome delle funzioni
o un riferimento testuale univoco.

## 8. Regole per le modifiche JavaScript

L'applicazione utilizza script classici
con simboli e funzioni condivisi.

Prestare particolare attenzione a:

- Variabili globali.
- Funzioni condivise.
- Ordine di caricamento.
- Scope delle variabili.
- Listener degli eventi.
- Wrapper delle funzioni.
- Timer.
- MutationObserver.
- Promise.
- Operazioni asincrone.

Non introdurre automaticamente import ed export
nei moduli esistenti.

Una migrazione verso moduli ES6 richiede
una progettazione dedicata.

Quando una modifica interessa una riga JavaScript
molto lunga, preferire la sostituzione
dell'intera riga o funzione interessata.

Evitare numerose sostituzioni parziali
difficili da verificare manualmente.

## 9. Modifiche alle funzioni condivise

Tra i principali simboli applicativi:

- D
- DB
- S
- tab
- save()
- render()

Prima di modificare uno di questi elementi,
individuare tutti i moduli che lo utilizzano.

Alcuni moduli estendono render()
mediante wrapper successivi.

Non eliminare tali wrapper senza verificare
le funzionalità che implementano.

Preservare:

- Argomenti delle funzioni.
- Contesto this, quando utilizzato.
- Valori restituiti.
- Ordine delle chiamate.
- Comportamenti di fallback.
- Gestione degli errori.

## 10. Creazione di nuovi moduli JavaScript

Prima di creare un nuovo file JavaScript,
verificare se la funzionalità appartiene già
a un modulo esistente.

Quando è opportuno creare un nuovo modulo:

1. Definire una responsabilità precisa.
2. Identificare le dipendenze.
3. Creare il file nella directory www/js/.
4. Stabilire l'ordine di caricamento.
5. Aggiornare index.html oppure storage-bootstrap.js.
6. Aggiornare l'elenco SHELL in www/sw.js.
7. Validare il codice.
8. Verificare l'avvio dell'applicazione.
9. Verificare il funzionamento offline.
10. Aggiornare ARCHITECTURE.md.

Non caricare lo stesso script
con due meccanismi differenti.

Non aggiungere automaticamente tutti i file
a index.html.

I moduli applicativi ordinari vengono caricati
sequenzialmente da storage-bootstrap.js.

## 11. Modifiche al bootstrap

File principale:

www/js/storage-bootstrap.js

Il bootstrap gestisce:

- Inizializzazione della persistenza.
- Ricostruzione delle immagini.
- Caricamento sequenziale dei moduli.
- Verifica dello stato applicativo.
- Segnalazione degli errori di avvio.

La Promise window.BCBootReady rappresenta
il completamento dell'inizializzazione.

Qualunque modifica al bootstrap deve essere
considerata ad alto impatto.

Verificare almeno:

- Avvio con archivio tradizionale.
- Avvio con archivio compatto.
- Avvio con fotografie archiviate.
- Gestione degli errori di caricamento.
- Conservazione dei dati.
- Compatibilità Android.
- Compatibilità PWA.

Non introdurre inizializzazioni concorrenti
che possano anticipare il caricamento
delle dipendenze necessarie.

## 12. Modifiche CSS

I fogli di stile sono organizzati in:

- www/styles.css
- www/css/navigation.css
- www/css/effects.css
- www/css/tutorial.css
- www/css/audio.css
- www/css/company.css
- www/css/tablet.css

Prima di aggiungere una nuova regola CSS:

1. Individuare il selettore esistente.
2. Verificare eventuali regole duplicate.
3. Controllare la specificità.
4. Controllare l'ordine di caricamento.
5. Verificare le media query.
6. Controllare eventuali stili inline.
7. Verificare gli stili generati da JavaScript.

Evitare l'utilizzo sistematico di !important
per correggere conflitti non analizzati.

Collaudare le modifiche grafiche su:

- Smartphone.
- Tablet, se disponibile.
- Browser desktop.
- Orientamento verticale.
- Orientamento orizzontale, quando supportato.

Verificare inoltre la compatibilità
con le barre di sistema Android.

## 13. Modifiche al database di gioco

File principale:

www/js/database.js

Prima di modificare profili, equipaggiamenti,
compagnie o regole:

- Verificare le strutture dati utilizzate.
- Individuare i riferimenti ai valori esistenti.
- Verificare i calcoli del rating.
- Verificare i preset delle compagnie.
- Verificare le armate già salvate.
- Verificare importazione ed esportazione.

Non rinominare identificatori utilizzati
nei salvataggi senza valutare la compatibilità.

Quando è necessario modificare un identificatore,
prevedere una procedura di normalizzazione
o migrazione dei dati precedenti.

La modifica dei dati di gioco non deve provocare
la cancellazione silenziosa degli elementi
presenti nelle armate esistenti.

## 14. Modifiche al rating

File da esaminare:

- www/js/rating.js
- www/js/cards.js
- www/js/render.js
- www/js/app.js
- www/js/roster-extensions.js
- www/js/post-battle.js

Verificare:

- Caratteristiche base.
- Modificatori.
- Equipaggiamenti.
- Eroi.
- Guerrieri.
- Creature.
- Rating delle singole unità.
- Rating complessivo.
- Esclusioni previste dalle regole.

Confrontare i risultati prima e dopo la modifica
utilizzando armate di riferimento.

Il collaudo deve includere anche gli aggiornamenti
incrementali dell'interfaccia.

## 15. Modifiche alle battaglie

File da esaminare:

- www/js/battle.js
- www/js/battle-extensions.js
- www/js/post-battle.js
- www/js/app.js

Verificare:

- Avvio della battaglia.
- Timer.
- Selezione delle unità.
- Registrazione degli eventi.
- Esperienza.
- Progressione.
- Punteggio.
- Conclusione della battaglia.
- Vantaggi relativi al rating.
- Persistenza dei risultati.

Non modificare la conclusione della battaglia
senza verificare l'assegnazione dell'esperienza
e la conservazione dei risultati.

## 16. Modifiche alla persistenza

La persistenza rappresenta una delle aree
a maggiore criticità del progetto.

File principali:

- www/js/state-storage.js
- www/js/image-storage.js
- www/js/storage-bootstrap.js
- www/js/storage-ui.js

Le modifiche devono preservare:

- Armate esistenti.
- Fotografie.
- Personalizzazioni.
- Impostazioni.
- Compatibilità dei backup.
- Formati precedenti.

Chiavi localStorage rilevanti:

- lotr_bc_v1
- lotr_bc_v2
- lotr_bc_v3
- lotr_bc_v3_active

Database IndexedDB delle fotografie:

lotr-bc-images

Object Store:

images

Non modificare tali identificatori
senza una strategia di migrazione dedicata.

## 17. Regole di sicurezza per la persistenza

Non utilizzare come correzione ordinaria:

- localStorage.clear().
- Eliminazione completa di IndexedDB.
- Cancellazione dei dati del sito.
- Reset indiscriminato dell'archivio.
- Disinstallazione dell'app Android.

Queste operazioni possono provocare
la perdita dei dati degli utenti.

Non attivare automaticamente il formato compatto
senza rispettare le verifiche previste.

Il formato compatto utilizza un flag esplicito
di attivazione.

Le operazioni di migrazione devono essere:

- Verificabili.
- Compatibili con i dati precedenti.
- Accompagnate da backup.
- Collaudate con dati rappresentativi.
- Progettate per gestire eventuali errori.

Non presumere che tutti gli utenti dispongano
dello stesso formato di archiviazione.

## 18. Manutenzione delle fotografie

File principali:

- www/js/photo.js
- www/js/image-storage.js
- www/js/storage-bootstrap.js

Verificare:

- Acquisizione delle fotografie.
- Ridimensionamento.
- Compressione.
- Archiviazione.
- Visualizzazione.
- Sostituzione.
- Eliminazione.
- Esportazione portabile.
- Ricostruzione dopo il riavvio.

Gli URL blob sono temporanei.

Non utilizzarli come riferimenti persistenti
senza un meccanismo appropriato di ricostruzione.

Le operazioni di pulizia dell'archivio
devono preservare le fotografie ancora utilizzate.

## 19. Importazione ed esportazione

File principali:

- www/js/state-storage.js
- www/js/save-local.js
- www/js/native-export.js
- www/js/pdf.js

Ogni modifica deve essere collaudata
sia su Web sia su Android.

Verificare:

- Esportazione della singola armata.
- Esportazione completa, dove prevista.
- Importazione di backup validi.
- Rifiuto di file non validi.
- Conservazione delle immagini.
- Compatibilità dei backup precedenti.
- Salvataggio locale.
- Condivisione nativa.
- Annullamento delle operazioni.

L'esportazione JSON deve essere portabile.

Non considerare il PDF un sostituto
del backup JSON importabile.

## 20. Manutenzione del codice nativo Android

I sorgenti Java personalizzati sono:

- native-android/MainActivity.java
- native-android/SaveDocumentPlugin.java

Il progetto Android viene generato
durante GitHub Actions.

Le modifiche permanenti devono essere conservate
nei sorgenti o integrate nel workflow.

Non modificare esclusivamente i file generati
nella directory temporanea android/.

Per ogni modifica nativa verificare:

- Compatibilità della versione Capacitor.
- Compilazione Java.
- Registrazione del plugin.
- Funzionamento delle chiamate JavaScript.
- Gestione dei risultati Android.
- Gestione degli errori.
- Salvataggio e condivisione dei documenti.

La compilazione riuscita non garantisce
il funzionamento delle funzionalità native.

È necessario il collaudo sul dispositivo.

## 21. Identità e firma dell'app Android

Configurazione da preservare:

Application ID:

com.tuonome.lotrroster

Nome applicazione:

LOTR Roster

Directory Web:

www

Il certificato permanente deve essere conservato.

Non modificare senza una procedura dedicata:

- Application ID.
- Origine dei dati nella WebView.
- Keystore.
- Alias della chiave.
- Certificato permanente.
- Strategia di versionamento.

L'aggiornamento dell'applicazione deve avvenire
senza disinstallare la versione precedente.

Prima di installare una nuova versione,
verificare anche la compatibilità
del Version Code.

## 22. Manutenzione delle dipendenze npm

File coinvolti:

- package.json
- package-lock.json

La configurazione attuale utilizza
versioni esatte delle dipendenze Capacitor.

La dipendenza tar è bloccata alla versione 8.0.2
mediante un override della CLI di Capacitor.

Per aggiornare le dipendenze:

1. Analizzare le versioni attualmente utilizzate.
2. Consultare gli avvisi di sicurezza.
3. Verificare le note di rilascio.
4. Verificare i requisiti Node.js e Java.
5. Verificare la compatibilità Android.
6. Creare un branch sperimentale.
7. Generare un nuovo lockfile tramite npm sul runner.
8. Eseguire npm ci.
9. Eseguire gli audit npm.
10. Compilare l'APK.
11. Collaudare le funzionalità native.
12. Consolidare le modifiche.

Non aggiornare tutte le dipendenze
indiscriminatamente.

Non utilizzare npm audit fix --force
senza una verifica specifica.

Rivalutare l'override tar durante
gli aggiornamenti della CLI Capacitor.

## 23. Manutenzione dei workflow GitHub Actions

File principali:

- .github/workflows/build-apk.yml
- .github/workflows/pages.yml
- .github/workflows/dependency-audit.yml

Per ogni modifica:

- Recuperare il workflow aggiornato.
- Verificare i trigger.
- Verificare i branch interessati.
- Verificare i permessi.
- Verificare le versioni delle action.
- Verificare la sintassi YAML.
- Verificare gli script Bash incorporati.
- Verificare la gestione degli errori.
- Verificare la conservazione degli artifact.
- Verificare la gestione dei Secrets.
- Verificare gli effetti sulla pubblicazione.

Preferire la consegna del file YAML completo
rispetto a numerose modifiche parziali.

Non sostituire un workflow funzionante
con una versione semplificata che elimini
controlli di sicurezza già presenti.

### Protezioni da preservare

Durante la manutenzione dei workflow
devono essere mantenute le seguenti protezioni:

- Separazione tra compilazione e pubblicazione.
- Permessi minimi per ciascun job.
- Pubblicazione APK limitata a main.
- Pubblicazione PWA limitata a main.
- Verifica del certificato permanente.
- Verifica dell'identità applicativa Android.
- Verifica del checksum prima della pubblicazione.
- Audit npm bloccanti.
- Validazione delle risorse PWA.
- Versionamento del Service Worker.
- Protezione delle credenziali durante il checkout.
- Gestione della concorrenza per branch.
- Esclusione delle modifiche esclusivamente
  documentali dai trigger di pubblicazione.

Non eliminare o ricreare il workflow Build APK
senza analizzare le conseguenze
sul versionamento automatico Android.

La separazione dei job di pubblicazione
non costituisce un isolamento completo
delle credenziali di firma.

Eseguire compilazioni firmate
soltanto da branch fidati e verificati.

## 24. Manutenzione della PWA

File principali:

- www/manifest.webmanifest
- www/sw.js
- www/js/pwa-update.js
- .github/workflows/pages.yml

Quando viene aggiunta o rinominata
una risorsa necessaria offline:

- Aggiornare i riferimenti applicativi.
- Aggiornare l'elenco SHELL.
- Verificare l'esistenza del file.
- Verificare la corretta installazione della cache.
- Verificare il caricamento offline.

L'elenco SHELL deve essere coerente
con i file effettivamente pubblicati.

Una risorsa mancante può compromettere
l'installazione della cache applicativa.

I file multimediali MP3 e MP4
non fanno parte della gestione offline
del Service Worker attuale.

## 25. Aggiornamento del Service Worker

Il file sorgente www/sw.js contiene:

__BUILD_VERSION__

Il workflow Pages sostituisce questo valore
con lo SHA del commit durante il deploy.

Non sostituire manualmente il segnaposto
con una versione fissa nel sorgente.

Verificare:

- Installazione del nuovo Service Worker.
- Disponibilità dell'aggiornamento.
- Attivazione controllata.
- Gestione delle altre schede aperte.
- Rimozione delle cache obsolete.
- Conservazione di localStorage.
- Conservazione di IndexedDB.
- Funzionamento offline.

Non confondere l'aggiornamento della cache
con la cancellazione dei dati applicativi.

## 26. Validazione automatica

Il controllo principale è:

```bash
node scripts/validate-code.cjs
```

La validazione verifica la sintassi JavaScript,
gli script inline e alcuni file JSON.

Il risultato atteso è:

```text
ALL CODE VALIDATION CHECKS PASSED
```

In caso di errore:

1. Individuare il file segnalato.
2. Individuare la posizione dell'errore.
3. Recuperare il sorgente aggiornato.
4. Correggere il problema.
5. Ripetere la validazione.

Non disabilitare il controllo
per consentire una compilazione.

La validazione sintattica non sostituisce
il collaudo funzionale.

## 27. Classificazione del rischio delle modifiche

| Modifica | Rischio indicativo |
|---|---|
| Documentazione | Basso |
| Testi dell'interfaccia | Basso |
| Stili CSS circoscritti | Basso / Medio |
| Animazioni | Medio |
| Tutorial | Medio |
| Regole di gioco | Medio / Alto |
| Rating | Alto |
| Rendering principale | Alto |
| Eventi applicativi | Alto |
| Esportazione e importazione | Alto |
| Persistenza | Critico |
| Migrazione IndexedDB | Critico |
| Bootstrap | Critico |
| Plugin Java | Alto |
| Service Worker | Alto |
| Dipendenze Capacitor | Alto |
| Application ID | Critico |
| Keystore e firma | Critico |
| Workflow di pubblicazione | Alto |

La classificazione è indicativa.

Il rischio effettivo dipende
dall'estensione e dalle conseguenze
della modifica.

Gli interventi ad alto rischio o critici
richiedono backup e collaudi dedicati.

## 28. Gestione delle anomalie

In caso di bug registrare:

- Data della rilevazione.
- Branch utilizzato.
- SHA del commit, se disponibile.
- Versione dell'applicazione.
- Piattaforma.
- Dispositivo o browser.
- Procedura per riprodurre il problema.
- Risultato atteso.
- Risultato effettivo.
- Screenshot.
- Messaggi di errore.
- Frequenza del problema.
- Ultima versione funzionante conosciuta.

Non includere credenziali, chiavi private
o dati personali non necessari.

## 29. Modello di segnalazione bug

```text
Titolo:
Data:
Branch:
Commit SHA:
Versione APK:
Piattaforma:
Dispositivo / Browser:

Procedura per riprodurre il problema:
1.
2.
3.

Risultato atteso:

Risultato effettivo:

Messaggi di errore:

Ultima versione funzionante:

Impatto sui dati:

Screenshot o log:
```

La compilazione di questo modello
facilita l'identificazione della causa.

## 30. Diagnostica tramite browser

Quando il browser lo consente,
utilizzare gli strumenti di sviluppo.

Aree principali:

- Console.
- Network.
- Application.
- Local Storage.
- IndexedDB.
- Service Workers.
- Cache Storage.

Utilizzare inizialmente operazioni
di sola lettura.

Non eseguire comandi che modifichino
l'archivio senza averne valutato gli effetti.

Per consultare lo stato del runtime compatto,
quando disponibile, è possibile utilizzare:

```javascript
window.BCStorageRuntime?.status()
```

Per verificare se il formato compatto è attivo:

```javascript
localStorage.getItem('lotr_bc_v3_active')
```

Per verificare la disponibilità
del database compatto senza mostrarne il contenuto:

```javascript
localStorage.getItem('lotr_bc_v3') !== null
```

Per consultare lo stato del bootstrap:

```javascript
window.BCBootReady
```

Queste espressioni sono diagnostiche.

Non pubblicare integralmente il contenuto
degli archivi delle armate.

## 31. Gestione dei commit

Ogni commit dovrebbe rappresentare
una modifica coerente.

Convenzioni consigliate:

| Prefisso | Funzione |
|---|---|
| feat: | Nuova funzionalità |
| fix: | Correzione bug |
| refactor: | Riorganizzazione del codice |
| perf: | Ottimizzazione prestazioni |
| style: | Modifica grafica |
| docs: | Documentazione |
| test: | Collaudi |
| ci: | GitHub Actions |
| build: | Dipendenze e compilazione |
| chore: | Manutenzione generale |
| revert: | Ripristino di una modifica |

Esempi:

```text
feat: add new company configuration
fix: preserve images during JSON export
refactor: isolate battle score rendering
perf: optimize roster updates
docs: update architecture documentation
ci: improve APK build validation
build: update Capacitor dependencies
```

Evitare messaggi generici come:

- update
- changes
- fix
- test

Il messaggio deve permettere
di identificare lo scopo dell'intervento.

## 32. Utilizzo delle Pull Request

Prima di integrare un branch:

1. Verificare il branch di origine.
2. Verificare il branch di destinazione.
3. Controllare tutti i file modificati.
4. Controllare le differenze.
5. Verificare eventuali conflitti.
6. Verificare i risultati dei collaudi.
7. Verificare i controlli automatici.
8. Documentare le modifiche.
9. Completare il merge.

Prestare attenzione alla distinzione tra:

base: branch di destinazione

compare: branch di origine

Non effettuare il merge su main
prima del collaudo finale.


## 33. Compilazioni di prova

Per le compilazioni Android sperimentali
utilizzare Build APK sul branch di sviluppo.

Il workflow genera un APK firmato
e un checksum SHA-256.

Il job Build and Sign APK
deve terminare correttamente.

Il job Publish Stable Release
deve risultare Skipped.

Per le verifiche Web utilizzare
Deploy PWA sul branch di sviluppo.

Il job Build PWA deve terminare correttamente.

Il job Deploy GitHub Pages
deve risultare Skipped.

| Workflow | Artifact |
|---|---|
| Build APK | LOTR-Roster-APK |
| Deploy PWA | github-pages |
| Dependency Audit | dependency-audit-reports |

Il workflow Dependency Audit autonomo
è attualmente autorizzato sui branch
main e refactor/js-modularization-step1.

Gli audit npm obbligatori sono comunque
eseguiti durante Build APK.

La compilazione PWA di un branch di sviluppo
non equivale a una pubblicazione online.

Per collaudare un aggiornamento PWA
prima del rilascio utilizzare
un ambiente Web di prova separato.

Non utilizzare dati personali reali
negli ambienti sperimentali.

Quando gli ambienti Web condividono la stessa origine,
utilizzare profili browser separati
per evitare interferenze tra gli archivi locali.

Non avviare manualmente Build APK
o Deploy PWA su main per effettuare esperimenti.


## 34. Manutenzione della versione stabile

La prima Stable Release del refactoring
è stata pubblicata il 4 dicembre 2026.

Versione di riferimento:

- Version Code: 97.
- Version Name: 1.0.97.
- Release GitHub: v97.
- Branch di produzione: main.

Per ogni intervento successivo:

1. Identificare la versione stabile corrente.
2. Verificare i sorgenti aggiornati di main.
3. Creare un branch dedicato.
4. Analizzare i componenti coinvolti.
5. Applicare modifiche circoscritte.
6. Eseguire i workflow di validazione.
7. Collaudare gli artifact.
8. Verificare la conservazione dei dati.
9. Aggiornare la documentazione.
10. Creare una Pull Request.
11. Verificare le differenze.
12. Autorizzare il merge.
13. Integrare le modifiche in main.
14. Verificare la nuova pubblicazione.
15. Eseguire lo Smoke Test in produzione.

Il branch main deve rappresentare
una configurazione destinata agli utenti.

Un push su main può attivare automaticamente
la pubblicazione APK e PWA.

La preparazione della release deve quindi
avvenire prima del merge.

Le modifiche esclusivamente documentali
contenute nei percorsi:

- docs/**
- README.md
- CHANGELOG.md

non attivano automaticamente
i workflow di pubblicazione Android e PWA.

I controlli delle Pull Request
non sono ancora configurati
come status check obbligatori.

La verifica dei collaudi prima del merge
rimane una responsabilità operativa.


## 35. Gestione delle regressioni

Quando una modifica provoca un nuovo problema:

1. Sospendere ulteriori modifiche.
2. Identificare l'ultimo commit funzionante.
3. Confrontare i sorgenti.
4. Individuare i file coinvolti.
5. Verificare la riproducibilità.
6. Correggere la causa oppure annullare la modifica.
7. Ripetere il collaudo.

Preferire interventi circoscritti
rispetto alla riscrittura di componenti funzionanti.

Non effettuare ripristini indiscriminati
che possano eliminare modifiche successive valide.

Se una versione problematica è già installata
su Android, il ripristino dei sorgenti deve essere
distinto dal ripristino dell'APK.

Può essere necessario ricompilare i sorgenti
funzionanti con lo stesso certificato
e un nuovo Version Code superiore.

## 36. Backup prima degli interventi critici

Prima di modificare persistenza, fotografie,
importazione, firma o infrastruttura:

- Identificare il commit funzionante.
- Conservare un riferimento Git ripristinabile.
- Esportare un backup delle armate.
- Verificare la leggibilità del backup.
- Conservare separatamente le fotografie importanti.
- Conservare un APK stabile, quando disponibile.
- Verificare la disponibilità del Keystore.
- Conservare i log delle compilazioni rilevanti.

Non archiviare il Keystore o le password
nel repository GitHub.

La presenza di un backup deve essere verificata,
non semplicemente presunta.

## 37. Aggiornamento della documentazione

Aggiornare i documenti quando una modifica
interessa le relative responsabilità.

| Modifica | Documento da aggiornare |
|---|---|
| Nuovo modulo | ARCHITECTURE.md |
| Modifica bootstrap | ARCHITECTURE.md |
| Modifica workflow | BUILD.md |
| Modifica dipendenze | BUILD.md, SECURITY.md |
| Modifica procedura operativa | MAINTENANCE.md |
| Nuovo controllo di sicurezza | SECURITY.md |
| Nuova funzionalità | TESTING.md |
| Modifica backup | RECOVERY.md |
| Nuova versione | CHANGELOG.md |
| Modifica significativa del progetto | README.md |

La documentazione deve descrivere
il comportamento effettivamente implementato.

Distinguere le funzionalità esistenti
da quelle pianificate.

## 38. Utilizzo di ChatGPT per lo sviluppo

ChatGPT può essere utilizzato per:

- Analizzare i sorgenti.
- Individuare anomalie.
- Progettare nuove funzionalità.
- Proporre modifiche circoscritte.
- Verificare dipendenze.
- Preparare file completi.
- Analizzare log GitHub Actions.
- Preparare procedure di collaudo.
- Aggiornare la documentazione.

Prima di proporre modifiche,
recuperare i sorgenti GitHub aggiornati,
quando l'accesso è disponibile.

Se l'accesso al repository non è disponibile,
fornire i file interessati o il loro contenuto.

Non presumere che una nuova conversazione
conosca automaticamente tutti i dettagli
delle conversazioni precedenti.

Non condividere:

- Password.
- Token di accesso.
- Chiavi private.
- Keystore.
- Valori dei GitHub Secrets.

## 39. Modello per iniziare una nuova chat

Utilizzare il seguente testo come riferimento
quando si riprende lo sviluppo in una nuova chat.

```text
Sto sviluppando LOTR Battle Company Roster.

Repository GitHub:
https://github.com/ghillinimarco-ai/lotr-bc-manager2


Il progetto di refactoring è stato completato
il 4 dicembre 2026 con la Stable Release v97 (1.0.97).

La versione ufficiale è disponibile nel branch main.

PWA ufficiale:
https://ghillinimarco-ai.github.io/lotr-bc-manager2/

Ultima release Android:
https://github.com/ghillinimarco-ai/lotr-bc-manager2/releases/latest

Il branch refactor/js-modularization-step1
è un riferimento storico e non deve essere
utilizzato automaticamente per nuove modifiche.

Prima di iniziare un nuovo intervento,
verifica lo stato attuale del repository
e identifica la versione stabile più recente.

Crea o proponi un branch dedicato
a partire da main.

Il merge in main può avviare automaticamente
la pubblicazione Android e PWA.

Non effettuare il merge
prima del collaudo e della mia autorizzazione.

L'applicazione utilizza HTML, CSS e JavaScript
ed è distribuita tramite Capacitor Android
e GitHub Pages come PWA.

Consulta la documentazione aggiornata:

- README.md
- docs/ARCHITECTURE.md
- docs/BUILD.md
- docs/MAINTENANCE.md
- docs/SECURITY.md
- docs/TESTING.md
- docs/RECOVERY.md
- CHANGELOG.md

Prima di proporre modifiche:

1. Verifica il branch di lavoro attuale.
2. Recupera i sorgenti GitHub aggiornati.
3. Analizza le dipendenze coinvolte.
4. Proponi un intervento alla volta.
5. Indica percorso e righe indicative.
6. Fornisci le righe o funzioni complete da sostituire.
7. Per i workflow fornisci il file YAML completo.
8. Verifica la sintassi quando possibile.
9. Indica una procedura di collaudo.
10. Attendi la verifica del risultato
    prima dell'intervento successivo.

Vincoli operativi:

- Utilizzo GitHub tramite browser.
- Posso utilizzare PowerShell.
- Non posso installare Node.js, npm o GitHub CLI.
- Non utilizzo Visual Studio Code.
- Le compilazioni avvengono tramite GitHub Actions.
- Application ID e firma permanente devono essere
  preservati.
- Armate e fotografie devono essere preservate.
- Non effettuare merge su main senza autorizzazione.
- Non modificare direttamente il repository
  senza una richiesta esplicita.

Branch di lavoro:
[INDICARE BRANCH]

Ultimo step completato:
[INDICARE STEP]

Obiettivo della nuova sessione:
[DESCRIVERE OBIETTIVO]
```

Aggiornare i campi finali
in occasione di ogni nuova sessione.

## 40. Checklist prima di una modifica

- [ ] Obiettivo definito.
- [ ] Branch verificato.
- [ ] Sorgenti aggiornati recuperati.
- [ ] File coinvolti identificati.
- [ ] Dipendenze analizzate.
- [ ] Rischi valutati.
- [ ] Punto di ripristino disponibile.
- [ ] Backup dati effettuato, quando necessario.
- [ ] Procedura di collaudo definita.

## 41. Checklist dopo una modifica

- [ ] Codice aggiornato.
- [ ] File modificati verificati.
- [ ] Commit coerente.
- [ ] Sintassi validata.
- [ ] Applicazione avviata correttamente.
- [ ] Funzionalità modificata verificata.
- [ ] Funzionalità correlate verificate.
- [ ] Dati precedenti conservati.
- [ ] Compatibilità Android verificata, se pertinente.
- [ ] Compatibilità Web verificata, se pertinente.
- [ ] Funzionamento offline verificato, se pertinente.
- [ ] Documentazione aggiornata.

## 42. Checklist periodica di manutenzione

La frequenza deve essere proporzionata
all'utilizzo e all'evoluzione del progetto.

- [ ] Verifica delle dipendenze npm.
- [ ] Verifica dell'esito del Dependency Audit settimanale.
- [ ] Analisi degli eventuali report diagnostici falliti.
- [ ] Verifica dell'override della dipendenza tar.
- [ ] Verifica delle protezioni del branch main.
- [ ] Verifica delle restrizioni dell'ambiente github-pages.
- [ ] Verifica della disponibilità del backup del Keystore.
- [ ] Verifica degli avvisi di sicurezza.
- [ ] Verifica delle versioni GitHub Actions.
- [ ] Verifica della compilazione Android.
- [ ] Verifica della firma permanente.
- [ ] Verifica del deploy PWA.
- [ ] Verifica della disponibilità dei backup.
- [ ] Verifica della compatibilità Android.
- [ ] Verifica delle funzionalità principali.
- [ ] Aggiornamento della documentazione.
- [ ] Revisione dei branch sperimentali.
- [ ] Revisione delle anomalie aperte.

## 43. Regole fondamentali

1. Prima analizzare, poi modificare.
2. Utilizzare sempre i sorgenti aggiornati.
3. Procedere per interventi circoscritti.
4. Conservare la compatibilità dei dati.
5. Preservare la firma permanente.
6. Non disabilitare i controlli di sicurezza.
7. Non cancellare dati per risolvere errori.
8. Non pubblicare modifiche non collaudate.
9. Documentare le decisioni significative.
10. Conservare una possibilità di ripristino.

## 44. Stato del documento


Configurazione documentata:

main

Versione di riferimento: Stable Release v97 (1.0.97).

Data di riferimento: 4 dicembre 2026.

Commit di produzione:

592bddf7afa3e4187b0f8aecb32c138a26b47c9c

Il progetto di refactoring è stato completato.

Le procedure contenute in questo documento
costituiscono il riferimento operativo
per la manutenzione e lo sviluppo futuro.


Il presente documento definisce le procedure
di manutenzione raccomandate per il progetto.

Deve essere aggiornato quando cambiano
l'architettura, gli strumenti disponibili
o la strategia di sviluppo.

---

[Indice del progetto](../README.md)
