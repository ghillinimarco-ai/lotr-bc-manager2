
# LOTR Battle Company Roster — Security

## 1. Introduzione

Questo documento descrive le misure di sicurezza
implementate in LOTR Battle Company Roster
e le procedure raccomandate per la loro manutenzione.

Gli obiettivi principali sono:

- Protezione dei dati degli utenti.
- Prevenzione della perdita delle armate.
- Validazione dei dati importati.
- Gestione sicura delle fotografie.
- Controllo delle dipendenze.
- Protezione della chiave di firma Android.
- Verifica dell'identità e dell'integrità degli APK.
- Controllo delle procedure di pubblicazione.
- Prevenzione delle regressioni di sicurezza.

Il documento non costituisce una certificazione
formale della sicurezza dell'applicazione.

## 2. Modello di sicurezza

L'applicazione utilizza un'architettura
prevalentemente locale.

I principali componenti da proteggere sono:

| Componente | Rischio principale |
|---|---|
| Armate | Perdita o alterazione dei dati |
| Fotografie | Perdita, corruzione o divulgazione |
| Backup JSON | Importazione di dati non validi |
| localStorage | Cancellazione o corruzione |
| IndexedDB | Perdita delle risorse archiviate |
| Dipendenze npm | Vulnerabilità della supply chain |
| Keystore | Perdita o compromissione della chiave |
| APK | Alterazione o sostituzione |
| GitHub Actions | Esecuzione di codice non autorizzato |
| PWA | Pubblicazione o aggiornamento non controllato |

La sicurezza deve essere valutata
considerando tutti questi componenti.

## 3. Conservazione locale dei dati

L'applicazione conserva i dati principalmente
mediante localStorage e IndexedDB.

Non è richiesto un backend applicativo
per la gestione ordinaria delle armate.

Questo non implica che tutti i dati siano cifrati.

La configurazione attuale non deve essere
considerata un sistema di archiviazione cifrata
a livello applicativo.

La protezione dei dati dipende anche da:

- Sicurezza del dispositivo.
- Sicurezza del sistema operativo.
- Protezione del browser.
- Accesso fisico al dispositivo.
- Gestione dei backup.
- Autorizzazioni delle applicazioni installate.

Non utilizzare l'applicazione per conservare
password, credenziali o altri segreti.

## 4. Protezione della persistenza

I principali file coinvolti sono:

- www/js/state-storage.js
- www/js/image-storage.js
- www/js/storage-bootstrap.js
- www/js/storage-ui.js

Le chiavi localStorage da preservare sono:

| Chiave | Funzione |
|---|---|
| lotr_bc_v1 | Formato storico |
| lotr_bc_v2 | Archivio precedente |
| lotr_bc_v3 | Archivio compatto |
| lotr_bc_v3_active | Flag di attivazione |

Le modifiche alla persistenza devono preservare
la compatibilità con i formati precedenti.

Non utilizzare la cancellazione dei dati
come procedura ordinaria di risoluzione dei problemi.

## 5. Validazione degli archivi

state-storage.js contiene funzioni dedicate
alla validazione degli archivi.

Tra le principali:

- validateStoredArmy()
- validateStoredDB()
- readStoredJSON()

I controlli comprendono:

- Validità della struttura generale.
- Presenza delle collezioni previste.
- Validità delle strutture delle unità.
- Presenza di identificatori validi.
- Rilevazione degli identificatori duplicati.
- Validità dei nomi delle armate.

Questi controlli contribuiscono a prevenire
l'utilizzo di strutture incompatibili o corrotte.

Non costituiscono una validazione completa
di tutte le possibili condizioni applicative.

## 6. Sicurezza dell'importazione JSON

L'importazione è gestita principalmente da:

www/js/state-storage.js

Funzione di riferimento:

importText()

Il codice contiene controlli relativi a:

- File vuoti.
- Dimensione massima del contenuto.
- Sintassi JSON.
- Complessità della struttura.
- Valori numerici non validi.
- Strutture delle armate.
- Identificatore dell'applicazione.
- Versione del formato di backup.
- Compatibilità con formati precedenti.
- Validità delle immagini importate.

La profondità massima ammessa
dal controllo ricorsivo è pari a 64.

Il limite dimensionale è definito
mediante BC_IMPORT_MAX_BYTES.

Consultare il sorgente aggiornato
prima di modificare tali limiti.

Non rimuovere i controlli per consentire
l'importazione di un file incompatibile.

## 7. Protezione da Prototype Pollution

La validazione ricorsiva dei dati importati
rifiuta le seguenti proprietà:

- __proto__
- prototype
- constructor

Queste proprietà possono essere coinvolte
in alterazioni indesiderate degli oggetti JavaScript.

Il controllo è implementato
all'interno della procedura di importazione.

Non rimuovere questa protezione
durante la normalizzazione dei backup.

Non presumere che tale controllo
elimini ogni possibile vulnerabilità
legata alla manipolazione degli oggetti.

## 8. Compatibilità dei backup

Il formato di backup strutturato
utilizza l'identificatore:

lotr-bc-roster

La versione attualmente gestita
per il formato strutturato è:

1

Il codice mantiene inoltre
la compatibilità con determinati formati precedenti.

Un backup appartenente a un'altra applicazione
o con una versione non supportata
deve essere rifiutato quando rilevabile
attraverso i metadati previsti.

Non modificare l'identificatore del formato
senza una strategia di migrazione dedicata.

## 9. Validazione delle immagini

La funzione isSafeImageData()
controlla la struttura degli URL immagine
utilizzati nei dati applicativi.

I formati Base64 ammessi dal controllo sono:

- JPEG.
- JPG.
- PNG.
- WebP.
- GIF.

La funzione verifica:

- Tipo della variabile.
- Prefisso Data URL.
- Formato immagine dichiarato.
- Caratteri Base64.
- Lunghezza compatibile con Base64.

Questa validazione non verifica completamente
il contenuto binario del file immagine.

Non deve essere interpretata
come un sistema antivirus.

Gli SVG e altri formati non previsti
non sono accettati da questa funzione.

Le risorse SVG statiche del progetto
costituiscono un caso distinto.

## 10. Sicurezza dei temi grafici

Il codice contiene funzioni per limitare
i valori utilizzati nei temi personalizzati.

Funzioni di riferimento:

- safeThemeColor()
- safeThemeNumber()

safeThemeColor() accetta colori esadecimali
nel formato a sei cifre previsto dal codice.

safeThemeNumber() verifica
che i valori siano numericamente validi
e li limita all'intervallo consentito.

Mantenere questi controlli
quando vengono introdotte nuove opzioni grafiche.

Non inserire direttamente valori CSS arbitrari
provenienti da backup non verificati.

## 11. Prevenzione delle iniezioni HTML

L'applicazione genera dinamicamente
parti dell'interfaccia HTML.

Durante la manutenzione:

- Distinguere testo e codice HTML.
- Utilizzare textContent per il testo semplice.
- Applicare escaping contestuale
  ai valori inseriti nei template.
- Validare gli URL delle immagini.
- Validare i valori CSS.
- Non interpretare dati importati
  come codice JavaScript.
- Evitare l'introduzione di eval()
  per elaborare dati degli utenti.

Le funzioni di escaping esistenti
devono essere preservate nei relativi contesti.

La presenza di singoli controlli
non garantisce l'assenza di vulnerabilità XSS.

Eventuali modifiche al rendering dinamico
richiedono una verifica dedicata.

## 12. Protezione delle fotografie

Le fotografie possono essere archiviate
mediante IndexedDB.

Configurazione:

| Parametro | Valore |
|---|---|
| Database | lotr-bc-images |
| Versione | 1 |
| Object Store | images |

File principale:

www/js/image-storage.js

L'archiviazione separata delle fotografie
riduce la dimensione degli snapshot JSON
nel formato compatto.

Non costituisce cifratura delle immagini.

La manutenzione deve preservare:

- Riferimenti alle immagini.
- Integrità delle risorse.
- Ricostruzione delle fotografie.
- Compatibilità dei backup.
- Visualizzazione dopo il riavvio.

## 13. Attivazione del formato compatto

Il formato compatto utilizza un'attivazione esplicita.

La procedura è gestita
da storage-bootstrap.js.

Prima dell'attivazione:

1. Viene preparato il formato compatto.
2. Viene eseguita una verifica.
3. Viene controllata la corrispondenza
   con i dati correnti.
4. Viene verificata la presenza
   dell'archivio precedente.
5. Viene impostato il flag di attivazione.
6. L'applicazione viene ricaricata.

Il flag utilizzato è:

lotr_bc_v3_active

Non impostare manualmente il flag
per aggirare le verifiche.

Non attivare il formato compatto
quando la verifica segnala errori.

## 14. Gestione degli errori di avvio

Il bootstrap tenta di ricostruire
il database compatto, quando attivo.

In caso di errore viene mostrato
un messaggio diagnostico.

Il messaggio invita a ricaricare la pagina
senza cancellare i dati del browser.

Non introdurre procedure automatiche
che sostituiscano un archivio non leggibile
con un archivio vuoto.

Prima di qualsiasi ripristino:

- Conservare i dati esistenti.
- Identificare la causa.
- Verificare i backup.
- Utilizzare una procedura controllata.

## 15. Portabilità delle esportazioni

I backup destinati all'importazione
devono contenere dati utilizzabili
indipendentemente dall'archivio IndexedDB originale.

Il codice controlla la presenza
di riferimenti immagine non ricostruiti.

Tra i riferimenti da gestire:

- img:
- blob:

Gli URL blob sono temporanei
e non costituiscono backup portabili.

La procedura di esportazione
deve verificare la disponibilità
delle immagini necessarie.

Un PDF rappresenta un documento consultabile,
non un backup JSON importabile.

## 16. Sicurezza delle esportazioni native

File principale:

www/js/native-export.js

API interna:

BCNativeExport

Il modulo contiene controlli relativi
all'ambiente di esecuzione e ai nomi dei file.

Le estensioni previste dalla validazione sono:

- .json
- .pdf

La validazione esclude anche
separatori di percorso e caratteri di controllo.

La procedura gestisce file temporanei
utilizzati per il salvataggio e la condivisione.

Preservare la gestione degli errori
e la rimozione controllata dei file temporanei.

La condivisione tramite altre applicazioni
può trasferire i dati al di fuori
dell'ambiente originale.

Condividere soltanto documenti
destinati ai relativi destinatari.

## 17. Sicurezza del plugin SaveDocument

Sorgente:

native-android/SaveDocumentPlugin.java

Nome del plugin:

SaveDocument

Il plugin espone:

- choose()
- saveFile()

Il metodo choose() presenta
le opzioni di salvataggio e condivisione.

Il metodo saveFile() valida
il nome del file ricevuto.

Rifiuta, tra gli altri:

- Nomi vuoti.
- Separatori di percorso.
- Il nome punto.
- Il nome doppio punto.

Il file sorgente viene cercato
nella cache dell'applicazione Android.

Il plugin utilizza:

Intent.ACTION_CREATE_DOCUMENT

La destinazione viene scelta dall'utente
mediante l'interfaccia Android.

Il callback saveResult()
gestisce il risultato dell'operazione.

Il codice utilizza try-with-resources
per gestire i flussi di lettura e scrittura.

Queste protezioni limitano alcuni rischi
relativi ai percorsi e al salvataggio.

Non costituiscono un audit completo
del bridge nativo Capacitor.

## 18. Sicurezza delle dipendenze npm

La configurazione utilizza:

- package.json
- package-lock.json

Le versioni delle dipendenze dirette
sono bloccate esplicitamente.

Configurazione consolidata:

| Dipendenza | Versione |
|---|---|
| @capacitor/core | 8.6.3 |
| @capacitor/android | 8.6.3 |
| @capacitor/cli | 8.6.3 |
| @capacitor/filesystem | 8.1.6 |
| @capacitor/share | 8.0.3 |
| tar | 8.0.2 |

L'installazione ordinaria utilizza:

```bash
npm ci --no-audit --engine-strict
```

Il lockfile riduce le variazioni non controllate
dell'albero delle dipendenze.

Non garantisce automaticamente
che tutte le dipendenze siano sicure.

## 19. Storico delle vulnerabilità npm

Durante lo Step 10.4F
è stata effettuata una migrazione
da Capacitor 6 a Capacitor 8.

Risultati storici del percorso di audit:

| Gravità | Capacitor 6 | Capacitor 8 iniziale | Capacitor 8 con override |
|---|---:|---:|---:|
| Critica | 1 | 0 | 0 |
| Alta | 1 | 1 | 0 |
| Moderata | 3 | 0 | 0 |
| Bassa | 0 | 0 | 0 |
| Totale | 5 | 1 | 0 |

Il risultato finale di zero vulnerabilità
si riferisce agli audit effettuati
durante la migrazione del 3 dicembre 2026.

L'esito non rappresenta una garanzia permanente.

Nuove vulnerabilità possono essere pubblicate
successivamente anche senza modificare il lockfile.


### Verifica della Stable Release v97

In data 4 dicembre 2026 sono stati eseguiti
gli audit della configurazione di produzione.

| Controllo | Risultato |
|---|---|
| Build APK #97 - Audit completo | 0 vulnerabilità |
| Build APK #97 - Audit produzione | 0 vulnerabilità |
| Dependency Audit #4 - Audit completo | 0 vulnerabilità |
| Dependency Audit #4 - Audit produzione | 0 vulnerabilità |
| Integrità dei manifest npm | Verificata |
| Albero delle dipendenze | Valido |

Tutti i controlli obbligatori sono stati superati.

Il risultato si riferisce alla data di esecuzione
e non costituisce una certificazione completa
della sicurezza dell'applicazione.

## 20. Override della dipendenza tar

La vulnerabilità residua rilevata
durante la prima compilazione Capacitor 8
riguardava la dipendenza indiretta tar.

La configurazione finale utilizza:

```json
"overrides": {
  "@capacitor/cli": {
    "tar": "8.0.2"
  }
}
```

L'override è circoscritto
alla dipendenza della CLI Capacitor.

Durante il test sperimentale sono stati verificati:

- Risoluzione delle dipendenze.
- Compatibilità con Node.js 22.
- Installazione della versione prevista.
- Audit completo.
- Audit produzione.
- Generazione del progetto Android.
- Compilazione APK.

L'override non deve essere mantenuto
indefinitamente senza rivalutazione.

In occasione di un aggiornamento della CLI,
verificare se l'override sia ancora necessario.

## 21. Audit npm bloccanti

Il workflow Build APK esegue:

```bash
npm audit --audit-level=info
```

e:

```bash
npm audit --omit=dev --audit-level=info
```

Entrambi i controlli sono bloccanti.

Una vulnerabilità rilevata
impedisce il completamento della compilazione
e la successiva pubblicazione dell'APK.

Anche errori del registro npm
possono provocare il fallimento del workflow.

Non disabilitare i controlli
per aggirare una vulnerabilità.


## 22. Audit diagnostico indipendente

Il workflow:

.github/workflows/dependency-audit.yml

consente un'analisi indipendente
delle dipendenze npm.

L'esecuzione è attualmente autorizzata
sui branch main e refactor/js-modularization-step1.

È inoltre prevista un'esecuzione automatica
settimanale sul branch predefinito.

Il workflow produce:

- audit-full.json
- audit-production.json
- dependency-tree.json
- environment.txt
- manifest-sha256.txt
- Report stderr.
- Report dei codici di uscita.

Il workflow dispone esclusivamente
di permessi di lettura sul repository.

L'installazione diagnostica utilizza:

```bash
npm ci --ignore-scripts --no-audit --no-fund --engine-strict
```

Il workflow verifica:

- Integrità dei manifest npm.
- Validità dei report JSON.
- Validità dei codici di uscita.
- Assenza di vulnerabilità rilevate.
- Validità dell'albero delle dipendenze.

I controlli sono bloccanti.

Un audit con vulnerabilità rilevate,
un report non valido o un codice di uscita
non conforme determina il fallimento del job.

Il risultato atteso è:

```text
=== DEPENDENCY AUDIT PASSED ===
```

La simulazione npm audit fix --dry-run
è stata rimossa dal workflow.

I report diagnostici vengono conservati
come artifact per sette giorni.

L'audit autonomo non sostituisce
gli audit obbligatori del workflow Build APK.



## 23. Gestione di una nuova vulnerabilità

Quando viene rilevata una vulnerabilità:

1. Identificare il pacchetto.
2. Identificare la versione installata.
3. Verificare la gravità.
4. Individuare la dipendenza principale.
5. Consultare gli avvisi di sicurezza.
6. Verificare le versioni correttive.
7. Analizzare la compatibilità.
8. Creare un branch sperimentale.
9. Aggiornare manifest e lockfile.
10. Ripetere gli audit.
11. Compilare l'applicazione.
12. Collaudare Android e Web.
13. Documentare la modifica.

Non applicare indiscriminatamente:

```bash
npm audit fix --force
```

Le correzioni automatiche possono introdurre
modifiche incompatibili.

## 24. Limiti dell'audit npm

npm audit verifica le vulnerabilità note
delle dipendenze per cui dispone
di informazioni nel registro.

Non costituisce una verifica completa di:

- Codice applicativo JavaScript.
- Codice Java personalizzato.
- Configurazione Android.
- WebView.
- Dipendenze Gradle.
- GitHub Actions.
- Sistema operativo.
- Gestione dei dati.
- Sicurezza del dispositivo.
- Configurazione del repository.

La sicurezza del progetto richiede
anche revisioni del codice
e collaudi funzionali.

## 25. Identità Android

L'Application ID permanente è:

com.tuonome.lotrroster

L'identità dell'applicazione deve essere
preservata nelle compilazioni successive.

Per mantenere la compatibilità
degli aggiornamenti Android
occorre preservare:

- Application ID.
- Certificato di firma.
- Strategia di versionamento.
- Compatibilità dei dati applicativi.

La modifica dell'Application ID
può determinare una nuova installazione
separata da quella precedente.

## 26. Firma digitale permanente

L'APK Android viene firmato
mediante una chiave permanente.

Il formato del Keystore utilizzato è:

PKCS12

La firma consente ad Android
di verificare l'identità del firmatario
e la compatibilità degli aggiornamenti.

Il Keystore non deve essere:

- Pubblicato nel repository.
- Allegato alle release.
- Incluso negli artifact.
- Inserito nella directory www.
- Condiviso tramite chat.
- Inviato tramite canali non protetti.

La perdita o compromissione della chiave
rappresenta un evento critico.

## 27. GitHub Actions Secrets

I Secrets utilizzati dal workflow sono:

| Secret | Responsabilità |
|---|---|
| ANDROID_KEYSTORE_BASE64 | Keystore codificato Base64 |
| ANDROID_KEYSTORE_PASSWORD | Password del Keystore |
| ANDROID_KEY_ALIAS | Alias della chiave |
| ANDROID_KEY_PASSWORD | Password della chiave |

Il valore Base64 rappresenta
una codifica del file.

Non costituisce una cifratura.

I Secrets devono essere configurati
mediante le impostazioni GitHub Actions.

Non inserire i loro valori
nei workflow, negli script,
nei documenti o nei messaggi di commit.

## 28. Certificato SHA-256 atteso

La variabile GitHub Actions utilizzata è:

ANDROID_CERT_SHA256

Contiene l'impronta SHA-256
del certificato permanente atteso.

Il workflow confronta tale impronta
con quella del certificato dell'APK generato.

L'impronta del certificato
non coincide con la chiave privata.

Non aggiornare la variabile
soltanto per far superare
una verifica del certificato fallita.

Una mancata corrispondenza
deve essere analizzata prima di procedere.

## 29. Gestione temporanea del Keystore

Durante la compilazione
il Keystore viene ricostruito
in una directory temporanea del runner.

Il percorso utilizzato è:

$RUNNER_TEMP/lotr-roster.p12

Lo script utilizza:

- set -euo pipefail
- umask 077
- trap per la rimozione del file temporaneo

Le password vengono fornite ad apksigner
mediante variabili di ambiente.

Queste misure riducono
l'esposizione accidentale delle credenziali.

Non costituiscono una garanzia
contro codice malevolo eseguito sul runner.

Non abilitare indiscriminatamente
la stampa dei comandi e delle variabili
nello step di firma.

## 30. Verifica automatica dell'APK

Il workflow controlla:

- Presenza dell'APK.
- Dimensione non nulla.
- Allineamento.
- Validità della firma.
- Numero dei firmatari.
- Impronta SHA-256 del certificato.
- Application ID.
- Version Code.
- Version Name.
- Checksum SHA-256 dell'APK.

Il numero di firmatari previsto è:

1

Il risultato finale atteso è:

```text
=== APK VALIDATION PASSED ===
```

Il fallimento di un controllo
interrompe il workflow
prima della pubblicazione.

## 31. Certificato e checksum

Il progetto utilizza due verifiche SHA-256
con finalità differenti.

| Verifica | Finalità |
|---|---|
| SHA-256 certificato | Identità del firmatario |
| SHA-256 APK | Integrità del file distribuito |

I due valori non devono essere confusi.

Il checksum dell'APK cambia
quando cambia il contenuto del file.

L'impronta del certificato permanente
deve invece rimanere coerente
tra gli aggiornamenti compatibili.

## 32. Verifica locale dell'integrità

L'artifact Android contiene:

- LOTR-Roster.apk
- LOTR-Roster.apk.sha256

Per verificare il checksum su Windows
utilizzare PowerShell:

```powershell
Get-FileHash .\LOTR-Roster.apk -Algorithm SHA256
```

Per visualizzare il valore atteso:

```powershell
Get-Content .\LOTR-Roster.apk.sha256
```

I due valori devono coincidere.

Il checksum permette di rilevare
modifiche o corruzioni del file.

Non autentica autonomamente la provenienza
se APK e checksum vengono entrambi sostituiti.

Scaricare i file dagli artifact
o dalle release ufficiali del progetto.

## 33. Versionamento e aggiornamenti

Il Version Code viene generato
utilizzando GITHUB_RUN_NUMBER.

Prima di installare un aggiornamento:

- Verificare Application ID.
- Verificare la firma permanente.
- Verificare il checksum.
- Verificare il Version Code.
- Effettuare un backup.

Non disinstallare l'applicazione precedente
per aggirare un errore di aggiornamento.

Un ripristino dei sorgenti può richiedere
la generazione di un nuovo APK
con Version Code superiore.


## 34. Permessi dei workflow

La configurazione applica il principio
del privilegio minimo.

| Workflow | Job | Permessi |
|---|---|---|
| Build APK | Build and Sign APK | contents: read |
| Build APK | Publish Stable Release | contents: write |
| Dependency Audit | Audit Dependencies | contents: read |
| Deploy PWA | Build PWA | contents: read |
| Deploy PWA | Deploy GitHub Pages | contents: read, pages: write, id-token: write |

Il job di compilazione Android
non dispone dei permessi di scrittura
necessari alla pubblicazione delle release.

Il permesso contents: write è assegnato
esclusivamente al job Publish Stable Release.

Il job di compilazione PWA
non dispone dei permessi di deployment.

I permessi pages: write e id-token: write
sono assegnati esclusivamente
al job Deploy GitHub Pages.

Entrambi i job di pubblicazione
sono autorizzati soltanto sul branch main.

Il workflow Dependency Audit
non richiede permessi di scrittura.

La configurazione è stata verificata
durante la pubblicazione della Stable Release v97.

Non ampliare i permessi senza una necessità verificata.

Le autorizzazioni devono essere rivalutate
periodicamente secondo il principio
del privilegio minimo.



## 35. Protezione della fase di checkout

Tutti e tre i workflow utilizzano
la seguente configurazione
negli step di checkout:

```yaml
persist-credentials: false
```

Workflow interessati:

- Build APK.
- Deploy PWA.
- Dependency Audit.

Questa configurazione evita
la persistenza ordinaria delle credenziali
Git durante il checkout.

La protezione riduce il rischio
di utilizzo accidentale delle credenziali
nelle successive operazioni Git.

Non elimina tutti i rischi associati
all'esecuzione di codice non fidato sul runner.


## 36. Sicurezza delle GitHub Actions

I workflow utilizzano action esterne
identificate tramite versioni principali.

Tra queste:

- actions/checkout
- actions/setup-node
- actions/setup-java
- actions/upload-artifact
- gradle/actions/setup-gradle
- softprops/action-gh-release
- actions/configure-pages
- actions/upload-pages-artifact
- actions/deploy-pages

Le versioni principali non costituiscono
riferimenti immutabili ai sorgenti delle action.

Come miglioramento futuro,
valutare il pinning delle action
a SHA completi verificati.

Prima di aggiornare una action:

- Consultare il repository ufficiale.
- Verificare le note di rilascio.
- Verificare i requisiti.
- Analizzare i permessi.
- Collaudare il workflow.

Non introdurre action di provenienza incerta.


## 37. Protezione del repository

Durante il Security & Integration Review
sono state configurate protezioni
per il branch di produzione main.

Configurazione confermata dal responsabile
del repository:

- Integrazione mediante Pull Request.
- Protezione dalla cancellazione del branch main.
- Blocco dei force push su main.
- Limitazione dei merge non verificati
  mediante procedura operativa.
- Permessi predefiniti GitHub Actions di lettura.
- Ambiente github-pages riservato a main.

I workflow di compilazione e pubblicazione
dispongono di autorizzazioni separate.

La protezione del branch non sostituisce
la revisione del codice e dei workflow.

Attualmente i controlli di compilazione
non sono configurati come status check
obbligatori delle Pull Request.

Il collaudo prima del merge
rimane quindi una responsabilità operativa.

Misure da mantenere e verificare periodicamente:

- Autenticazione a due fattori.
- Protezione dell'account GitHub.
- Revisione degli accessi al repository.
- Limitazione degli accessi di scrittura.
- Revisione delle Pull Request.
- Verifica dei controlli automatici.
- Revisione delle applicazioni GitHub autorizzate.

L'effettiva configurazione delle protezioni
deve essere verificata nelle impostazioni GitHub.


## 38. Protezione della firma nei branch

Il workflow Build APK può essere eseguito
manualmente da branch differenti da main.

La pubblicazione delle release è limitata
esplicitamente a main.

Tuttavia, la firma permanente
viene eseguita anche nelle compilazioni di prova,
se i Secrets necessari sono disponibili.

La limitazione della pubblicazione
non costituisce quindi
una limitazione dell'accesso alla firma.

Eseguire compilazioni firmate
soltanto da branch fidati e verificati.

Non eseguire workflow modificati
da soggetti non autorizzati.

Come miglioramento futuro,
valutare protezioni dedicate
per l'utilizzo delle credenziali di firma.


## 39. Sicurezza della pubblicazione APK

La pubblicazione delle release è gestita
dal job separato Publish Stable Release.

Il job utilizza:

```yaml
needs: build
if: github.ref == 'refs/heads/main'
```

La pubblicazione richiede:

- Compilazione riuscita.
- Firma permanente verificata.
- Identità applicativa verificata.
- Versionamento verificato.
- Artifact Android disponibile.
- Nuova verifica del checksum SHA-256.

Il job di pubblicazione recupera
esclusivamente l'artifact validato
della medesima esecuzione.

Messaggio atteso:

```text
=== RELEASE VALIDATION PASSED ===
```

Le compilazioni degli altri branch
non pubblicano release.

Possono comunque produrre APK firmati
come artifact GitHub Actions.

La disponibilità degli artifact
dipende dalle impostazioni e dalla visibilità
del repository.

Non considerare automaticamente
un artifact sperimentale come privato.

La pubblicazione è stata verificata
con successo durante la Stable Release v97.

Non integrare modifiche non collaudate
nel branch main.



## 40. Sicurezza della pubblicazione PWA

Il workflow Deploy PWA viene avviato
automaticamente da main,
salvo modifiche esclusivamente documentali.

Supporta anche l'avvio manuale.

La pubblicazione effettiva è gestita
dal job Deploy GitHub Pages.

Il job contiene il controllo:

```yaml
needs: build
if: github.ref == 'refs/heads/main'
```

I branch di sviluppo possono generare
l'artifact Web senza pubblicare il sito.

L'ambiente github-pages è configurato
per autorizzare il branch main.

La protezione della pubblicazione
è quindi applicata attraverso:

- Condizione esplicita nel workflow.
- Restrizione del branch di deployment.
- Separazione dei permessi.
- Validazione preventiva delle risorse PWA.
- Verifica della versione del Service Worker.

Il comportamento è stato collaudato
sia sul branch di sviluppo
sia durante la pubblicazione di produzione.

L'applicazione pubblicata tramite GitHub Pages
deve essere considerata distribuibile
ai visitatori autorizzati a raggiungere il sito.

Non includere credenziali,
backup personali o fotografie private
nella directory www.


## 41. Sicurezza degli aggiornamenti PWA

I componenti principali sono:

- www/sw.js
- www/js/pwa-update.js

Il Service Worker utilizza
cache versionate.

Il PWA Update Manager contiene
controlli relativi allo stato applicativo
prima dell'attivazione dell'aggiornamento.

Il messaggio di attivazione utilizzato è:

BC_ACTIVATE_UPDATE

Il Service Worker verifica anche
la presenza di altre finestre applicative.

Le cache obsolete possono essere eliminate
durante l'attivazione.

La cancellazione delle cache
deve rimanere distinta
dalla cancellazione dei dati applicativi.

## 42. Backup dei dati degli utenti

Prima di interventi critici:

- Esportare le armate in JSON.
- Verificare la leggibilità dei backup.
- Conservare copie separate.
- Verificare la disponibilità delle fotografie.
- Conservare i backup in una posizione protetta.

I backup possono contenere dati personali
e fotografie.

Non pubblicarli in repository,
issue, Pull Request o artifact pubblici.

Non condividere integralmente
un backup per segnalare un problema
quando è sufficiente un esempio anonimizzato.

## 43. Backup del Keystore

Conservare una copia verificata
del Keystore permanente.

La copia deve essere:

- Protetta da accessi non autorizzati.
- Conservata separatamente dal repository.
- Disponibile in caso di perdita
  delle configurazioni GitHub.
- Accompagnata da una gestione sicura
  delle credenziali necessarie.

Non conservare tutte le copie
esclusivamente sul medesimo dispositivo.

GitHub Actions Secrets
non devono essere considerati
l'unico backup della chiave.

Verificare periodicamente
che sia possibile recuperare
il materiale di firma autorizzato.

## 44. Gestione degli incidenti

### 44.1 Vulnerabilità nelle dipendenze

- Sospendere la pubblicazione.
- Conservare i report.
- Identificare le versioni coinvolte.
- Preparare una correzione sperimentale.
- Ripetere audit e collaudi.

### 44.2 Certificato APK differente

- Non distribuire l'APK.
- Verificare la configurazione dei Secrets.
- Verificare il Keystore utilizzato.
- Verificare il certificato atteso.
- Individuare la causa della differenza.

Non sostituire automaticamente
ANDROID_CERT_SHA256.

### 44.3 Compromissione delle credenziali

- Limitare gli accessi interessati.
- Revocare i token compromessi.
- Ruotare le credenziali sostituibili.
- Analizzare commit e workflow.
- Verificare gli artifact e le release.
- Informare gli utenti coinvolti,
  quando necessario.

La compromissione della chiave privata Android
richiede una valutazione dedicata.

Cambiare soltanto la password del Keystore
non rende inutilizzabile
una chiave privata già sottratta.

Non generare una nuova chiave
senza analizzare le conseguenze
sugli aggiornamenti esistenti.

### 44.4 Perdita dei dati applicativi

- Sospendere operazioni distruttive.
- Non cancellare altri archivi.
- Conservare le copie disponibili.
- Identificare la versione applicativa.
- Verificare i backup.
- Applicare una procedura di ripristino.

## 45. Segnalazione delle vulnerabilità

Le segnalazioni dovrebbero includere:

- Versione dell'applicazione.
- Commit interessato, se disponibile.
- Piattaforma.
- Descrizione del problema.
- Condizioni necessarie.
- Impatto potenziale.
- Procedura di riproduzione.
- Eventuali log anonimizzati.

Non pubblicare credenziali,
backup personali o informazioni
che possano compromettere gli utenti.

Per problemi sensibili,
utilizzare un canale privato
con il responsabile del progetto.

Un eventuale canale dedicato
alle segnalazioni di sicurezza
dovrà essere configurato separatamente.


## 46. Miglioramenti di sicurezza da valutare

Durante il percorso di Security Hardening
sono state completate:

- Separazione dei job di compilazione e pubblicazione.
- Riduzione dei permessi dei workflow.
- Protezione del branch main.
- Limitazione esplicita del deploy PWA.
- Protezione del checkout.
- Introduzione degli audit diagnostici bloccanti.
- Introduzione dell'audit automatico settimanale.

Rimangono da valutare i seguenti miglioramenti:

- Pinning delle GitHub Actions a SHA completi.
- Protezioni dedicate per l'accesso alla firma permanente.
- Introduzione di un ambiente GitHub dedicato alla firma.
- Separazione delle eventuali chiavi di test.
- Controlli automatici obbligatori nelle Pull Request.
- Analisi automatica delle dipendenze Gradle.
- Revisione del rendering HTML dinamico.
- Automazione dei test di sicurezza.
- Verifica delle autorizzazioni Android.
- Valutazione di una Content Security Policy.
- Revisione periodica delle dipendenze.
- Configurazione di un canale privato
  per le segnalazioni di sicurezza.

La limitazione della pubblicazione a main
non impedisce di per sé l'utilizzo
dei Secrets di firma nei branch di sviluppo.

Questa limitazione deve essere considerata
durante la manutenzione futura.

Ogni intervento deve essere valutato
in relazione alla compatibilità applicativa.

Non introdurre simultaneamente
modifiche di sicurezza ad alto impatto
senza collaudi intermedi.

## 47. Checklist prima di una release

- [ ] Sorgenti e branch verificati.
- [ ] Dipendenze bloccate.
- [ ] Manifest e lockfile coerenti.
- [ ] Audit npm completo superato.
- [ ] Audit npm produzione superato.
- [ ] Validazione codice superata.
- [ ] APK compilato correttamente.
- [ ] Firma permanente verificata.
- [ ] Firmatario unico verificato.
- [ ] Application ID verificato.
- [ ] Version Code verificato.
- [ ] Version Name verificato.
- [ ] Checksum SHA-256 verificato.
- [ ] Nessun Secret incluso nei file distribuiti.
- [ ] Nessun backup personale incluso.
- [ ] Conservazione delle armate verificata.
- [ ] Conservazione delle fotografie verificata.
- [ ] Importazione JSON verificata.
- [ ] Esportazioni native verificate.
- [ ] Aggiornamento PWA verificato.
- [ ] Destinazione della pubblicazione verificata.

## 48. Checklist periodica di sicurezza

- [ ] Revisione degli avvisi npm.
- [ ] Revisione delle dipendenze Capacitor.
- [ ] Rivalutazione dell'override tar.
- [ ] Revisione delle GitHub Actions.
- [ ] Verifica dei permessi dei workflow.
- [ ] Revisione degli accessi GitHub.
- [ ] Verifica del backup del Keystore.
- [ ] Verifica dei backup delle armate.
- [ ] Controllo dell'integrità degli APK.
- [ ] Verifica delle protezioni di main.
- [ ] Revisione delle procedure di ripristino.
- [ ] Aggiornamento della documentazione.

## 49. Regole fondamentali

1. Non pubblicare credenziali.
2. Non perdere la chiave permanente.
3. Non disabilitare gli audit per aggirare errori.
4. Non modificare Application ID senza pianificazione.
5. Non cancellare i dati per risolvere bug.
6. Non importare dati senza validazione.
7. Non distribuire APK non verificati.
8. Non eseguire workflow non fidati con Secrets.
9. Non pubblicare branch sperimentali.
10. Non considerare zero vulnerabilità npm
    come garanzia assoluta di sicurezza.

## 50. Riferimenti

- [README](../README.md)
- [Architecture](ARCHITECTURE.md)
- [Build & Deployment](BUILD.md)
- [Maintenance](MAINTENANCE.md)
- [Workflow Android](../.github/workflows/build-apk.yml)
- [Workflow PWA](../.github/workflows/pages.yml)
- [Dependency Audit](../.github/workflows/dependency-audit.yml)
- [Manifest npm](../package.json)
- [Lockfile npm](../package-lock.json)
- [Persistenza](../www/js/state-storage.js)
- [Bootstrap](../www/js/storage-bootstrap.js)
- [Image Storage](../www/js/image-storage.js)
- [Native Export](../www/js/native-export.js)
- [SaveDocument](../native-android/SaveDocumentPlugin.java)

## 51. Stato del documento


Configurazione documentata:

main

Versione di riferimento: Stable Release v97 (1.0.97).

Data di riferimento: 4 dicembre 2026.

Commit di produzione:

592bddf7afa3e4187b0f8aecb32c138a26b47c9c

Security & Integration Review completato.

Audit npm di produzione superati
con zero vulnerabilità rilevate.

Pubblicazione Android e PWA verificata.

Il documento descrive le misure rilevate
nei sorgenti e le procedure raccomandate
per la sicurezza del progetto.

Le raccomandazioni future devono essere
valutate e collaudate separatamente.

Aggiornare il documento in occasione
di modifiche significative relative
a dipendenze, persistenza, firma,
pubblicazione o gestione delle vulnerabilità.

---

[Indice del progetto](../README.md)
