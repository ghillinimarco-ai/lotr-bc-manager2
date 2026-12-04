
# LOTR Battle Company Roster — Build & Deployment

## 1. Introduzione

Questo documento descrive le procedure di compilazione,
validazione, firma e distribuzione dell'applicazione
LOTR Battle Company Roster.

Il progetto supporta due modalità di distribuzione:

- APK Android tramite Capacitor.
- Progressive Web App tramite GitHub Pages.

Entrambe utilizzano i sorgenti contenuti in www/.

Le procedure di compilazione sono automatizzate
tramite GitHub Actions.

## 2. Ambiente di sviluppo

Non è necessario installare sul computer locale:

- Node.js.
- npm.
- Java.
- Android Studio.
- Gradle.
- GitHub CLI.
- Visual Studio Code.

Le operazioni ordinarie possono essere effettuate
mediante il browser e GitHub.

PowerShell può essere utilizzato per verifiche locali
e operazioni sui file scaricati.

Gli strumenti di compilazione vengono predisposti
automaticamente dai runner GitHub Actions.

## 3. Configurazione tecnica

| Componente | Versione |
|---|---|
| Runner | ubuntu-latest |
| Node.js | 22 |
| Java | 21 - Eclipse Temurin |
| Capacitor Core | 8.6.3 |
| Capacitor Android | 8.6.3 |
| Capacitor CLI | 8.6.3 |
| Capacitor Filesystem | 8.1.6 |
| Capacitor Share | 8.0.3 |
| Gradle | 8.14.3 |
| Android Gradle Plugin | 8.13.0 |
| Android Compile SDK | 36 |
| Android Target SDK | 36 |
| Android Minimum SDK | 24 |
| tar | 8.0.2 |

Le versioni Gradle e Android Gradle Plugin indicate
corrispondono alla configurazione collaudata
durante la migrazione a Capacitor 8.

Node.js e Java sono configurati tramite le rispettive
versioni principali nei workflow.

Le versioni effettive possono variare
in seguito agli aggiornamenti dei runner.

## 4. File di configurazione

| File | Responsabilità |
|---|---|
| package.json | Dipendenze applicative |
| package-lock.json | Albero delle dipendenze bloccato |
| capacitor.config.json | Configurazione Capacitor |
| icon-only.png | Immagine sorgente delle icone |
| scripts/validate-code.cjs | Validazione automatica |
| native-android/MainActivity.java | Registrazione plugin nativo |
| native-android/SaveDocumentPlugin.java | Salvataggio documenti |
| .github/workflows/build-apk.yml | Compilazione Android |
| .github/workflows/pages.yml | Pubblicazione PWA |
| .github/workflows/dependency-audit.yml | Audit diagnostico npm |

## 5. Workflow GitHub Actions

| Nome | File |
|---|---|
| Build APK | build-apk.yml |
| Deploy PWA | pages.yml |
| Dependency Audit | dependency-audit.yml |

I workflow sono contenuti nella directory
.github/workflows/.

Pagina GitHub Actions:

https://github.com/ghillinimarco-ai/lotr-bc-manager2/actions


## 6. Strategia dei branch

| Branch | Funzione |
|---|---|
| main | Produzione e versioni ufficiali |
| feature/* | Nuove funzionalità |
| fix/* | Correzione delle anomalie |
| refactor/* | Riorganizzazione del codice |
| docs/* | Aggiornamenti documentali |
| experiment/* | Sperimentazioni tecniche |
| backup/* | Punti di ripristino |

Ogni nuovo branch di sviluppo deve partire
dalla configurazione aggiornata di main.

Le modifiche devono essere sviluppate e collaudate
prima dell'integrazione nel branch main.

Il branch refactor/js-modularization-step1
rappresenta il riferimento storico del refactoring
concluso con la Stable Release v97.

Non utilizzare main come ambiente sperimentale.

L'integrazione in main deve avvenire
mediante Pull Request autorizzata.


## 7. Validazione automatica del codice

La validazione viene eseguita tramite:

```bash
node scripts/validate-code.cjs
```

Il controllo comprende:

- Sintassi dei file JavaScript contenuti in www/.
- Sintassi degli script JavaScript inline di index.html.
- Sintassi JSON di package.json.
- Sintassi JSON di capacitor.config.json.
- Sintassi JSON di manifest.webmanifest.

Il workflow Android verifica inoltre separatamente
la presenza e la validità sintattica di package-lock.json.

In caso di errore, la compilazione viene interrotta.

Messaggio atteso:

```text
ALL CODE VALIDATION CHECKS PASSED
```

La validazione sintattica non garantisce
l'assenza di errori durante l'esecuzione.

Il collaudo funzionale rimane obbligatorio.

## 8. Gestione delle dipendenze npm

Le dipendenze dirette sono definite in package.json.

Le versioni risolte sono conservate in package-lock.json.

L'installazione durante la compilazione Android
viene effettuata mediante:

```bash
npm ci --no-audit --engine-strict
```

Questo comando consente di utilizzare il lockfile
e verificare i requisiti dell'ambiente Node.js.

L'opzione --no-audit disabilita l'audit automatico
durante l'installazione.

L'audit viene eseguito successivamente
in step separati e bloccanti.

Non sostituire npm ci con npm install
nel workflow ordinario senza una motivazione verificata.

Non modificare manualmente package-lock.json
per aggiornare singole dipendenze.

Il manifest e il lockfile devono rimanere coerenti.

## 9. Override della dipendenza tar

La configurazione attuale contiene un override npm
mirato alla CLI di Capacitor:

```json
"overrides": {
  "@capacitor/cli": {
    "tar": "8.0.2"
  }
}
```

L'override è stato introdotto durante
la migrazione a Capacitor 8.

La configurazione sperimentale ha superato:

- Installazione delle dipendenze.
- Audit npm completo.
- Audit delle dipendenze di produzione.
- Generazione del progetto Android.
- Compilazione Gradle.
- Generazione APK.

L'override deve essere rivalutato in occasione
dei futuri aggiornamenti della CLI.

Non utilizzare automaticamente:

```bash
npm audit fix --force
```

Questo comando può introdurre aggiornamenti
incompatibili tra versioni principali.

## 10. Workflow Build APK

File:

.github/workflows/build-apk.yml


Il workflow viene avviato:

- Automaticamente in seguito a push su main,
  salvo modifiche esclusivamente documentali.
- Manualmente tramite workflow_dispatch.

Sono esclusi dal trigger push:

- docs/**
- README.md
- CHANGELOG.md

La compilazione utilizza un runner ubuntu-latest.

Il workflow è suddiviso in due job:

| Job | Permessi | Funzione |
|---|---|---|
| Build and Sign APK | contents: read | Compilazione, firma e validazione |
| Publish Stable Release | contents: write | Pubblicazione della release |

Il secondo job dipende dal completamento del primo
ed è consentito esclusivamente sul branch main.

La concorrenza è gestita separatamente per branch.

Le compilazioni già avviate non vengono
automaticamente annullate da una nuova esecuzione.


### 10.1 Sequenza di compilazione

1. Checkout del repository.
2. Configurazione Node.js 22.
3. Configurazione cache npm.
4. Configurazione Java 21.
5. Validazione del codice applicativo.
6. Verifica package-lock.json.
7. Installazione delle dipendenze bloccate.
8. Verifica delle dipendenze installate.
9. Audit npm completo.
10. Audit npm di produzione.
11. Verifica disponibilità Android SDK 36.
12. Generazione del progetto Android.
13. Integrazione dei sorgenti Java personalizzati.
14. Generazione delle icone.
15. Sincronizzazione Capacitor.
16. Configurazione cache Gradle.
17. Configurazione automatica della versione.
18. Compilazione APK Release.
19. Firma permanente.
20. Verifica integrità APK.
21. Caricamento artifact.
22. Recupero dell'artifact nel job di pubblicazione.
23. Nuova verifica del checksum SHA-256.
24. Pubblicazione release, esclusivamente su main.

## 11. Avvio manuale di una compilazione Android

Procedura:

1. Aprire il repository GitHub.
2. Selezionare Actions.
3. Selezionare Build APK.
4. Premere Run workflow.
5. Selezionare il branch da compilare.
6. Premere nuovamente Run workflow.
7. Aprire la nuova esecuzione.
8. Verificare il risultato del job build.

Per le compilazioni di prova utilizzare
il branch dedicato alla modifica in corso.

Esempi:

- feature/nuova-funzionalita
- fix/correzione-anomalia
- refactor/ottimizzazione-modulo

Le compilazioni eseguite su questi branch
producono artifact di collaudo.

Il job Publish Stable Release viene saltato.

Non utilizzare main per effettuare esperimenti.
Un avvio manuale di Build APK su main
può generare una nuova release ufficiale.


Una nuova esecuzione tramite Run workflow
assegna un nuovo numero di esecuzione.

La ripetizione della stessa esecuzione tramite Re-run jobs
mantiene invece il numero originale.

## 12. Audit npm durante la compilazione

Il workflow esegue due controlli:

### Audit completo

```bash
npm audit --audit-level=info
```

### Audit produzione

```bash
npm audit --omit=dev --audit-level=info
```

Entrambi sono bloccanti.

Il risultato atteso è:

```text
found 0 vulnerabilities
```

Se viene rilevata una vulnerabilità,
la compilazione viene interrotta prima della firma APK.

Anche problemi di comunicazione con il registro npm
possono causare il fallimento dell'audit.

In caso di errore:

- Analizzare i log.
- Identificare le dipendenze coinvolte.
- Distinguere dipendenze dirette e indirette.
- Verificare le versioni correttive.
- Valutare la compatibilità.
- Effettuare eventuali prove su un branch separato.

Non disabilitare l'audit soltanto per ottenere
una compilazione con esito positivo.

## 13. Generazione del progetto Android

Il progetto Android viene generato dinamicamente
nel runner mediante:

```bash
npx --no-install cap add android
```

L'opzione --no-install evita l'installazione
automatica di una CLI non prevista dal lockfile.

La configurazione Capacitor è:

| Parametro | Valore |
|---|---|
| Application ID | com.tuonome.lotrroster |
| App Name | LOTR Roster |
| Web Directory | www |

Il progetto Android generato è temporaneo.

Non affidarsi a modifiche manuali dei file
generati durante una precedente compilazione.

Le personalizzazioni permanenti devono essere
conservate nel repository o nel workflow.

## 14. Integrazione dei plugin Java

I sorgenti personalizzati sono:

- native-android/MainActivity.java
- native-android/SaveDocumentPlugin.java

Durante la compilazione vengono copiati nella directory:

```text
android/app/src/main/java/com/tuonome/lotrroster/
```

MainActivity registra il plugin SaveDocument.

SaveDocumentPlugin gestisce il salvataggio
nativo dei documenti Android.

Eventuali aggiornamenti dei plugin devono essere
collaudati sia durante la compilazione
sia durante l'esecuzione sul dispositivo.

## 15. Generazione delle icone Android

L'immagine sorgente è:

icon-only.png

Il workflow utilizza ImageMagick
per generare le risorse Android.

| Densità | Launcher | Foreground |
|---|---:|---:|
| mdpi | 48 px | 108 px |
| hdpi | 72 px | 162 px |
| xhdpi | 96 px | 216 px |
| xxhdpi | 144 px | 324 px |
| xxxhdpi | 192 px | 432 px |

Per ogni densità vengono generate:

- ic_launcher.png
- ic_launcher_round.png
- ic_launcher_foreground.png

Il colore di sfondo configurato è:

#0d1620

Dopo la preparazione delle risorse viene eseguito:

```bash
npx --no-install cap sync android
```

## 16. Cache npm

La cache npm è configurata mediante:

```yaml
- uses: actions/setup-node@v5
  with:
    node-version: 22
    cache: npm
    cache-dependency-path: package-lock.json
```

La cache permette di riutilizzare
le risorse scaricate dal registro npm.

Non sostituisce npm ci.

La presenza di una cache non elimina
la necessità di verificare le dipendenze.

## 17. Cache Gradle

La cache Gradle utilizza:

```yaml
- name: Configura cache Gradle
  uses: gradle/actions/setup-gradle@v6
  with:
    cache-provider: basic
    cache-read-only: false
```

La configurazione consente il salvataggio della cache
anche dai branch di sviluppo.

La cache viene configurata dopo la generazione
del progetto Android.

Per verificare il recupero della cache:

1. Aprire il riepilogo della compilazione.
2. Individuare Gradle State Caching - Basic.
3. Espandere i dettagli delle cache.
4. Verificare le chiavi richieste e recuperate.

Messaggio indicativo di recupero riuscito:

```text
Entry restored: exact match found
```

Un risultato di 1 restored e 0 saved
può essere normale se la cache esiste già.

La mancata corrispondenza della cache
non implica necessariamente un errore di compilazione.

## 18. Versionamento automatico Android

Il versionamento utilizza GITHUB_RUN_NUMBER.

La configurazione è:

```bash
VERSION_CODE=$GITHUB_RUN_NUMBER
VERSION_NAME="1.0.$GITHUB_RUN_NUMBER"
```

I valori vengono applicati al file:

android/app/build.gradle

Esempio per una ipotetica esecuzione numero 100:

| Parametro | Valore |
|---|---|
| Version Code | 100 |
| Version Name | 1.0.100 |
| Tag release, se pubblicata | v100 |

Version Code identifica la versione Android
utilizzata per verificare gli aggiornamenti.

Version Name è la versione leggibile dall'utente.

Il numero di esecuzione è associato al workflow.

Non sostituire o ricreare il workflow
senza considerare le conseguenze sul versionamento.

Prima dell'installazione verificare che il nuovo APK
abbia un Version Code superiore a quello installato.

## 19. Compilazione Gradle

La compilazione viene eseguita nella directory android:

```bash
chmod +x gradlew
./gradlew assembleRelease
```

Il risultato iniziale è un APK Release non firmato:

```text
android/app/build/outputs/apk/release/
app-release-unsigned.apk
```

Questo file non costituisce l'APK definitivo
da distribuire agli utenti.

La firma permanente viene applicata
nel passaggio successivo.

## 20. Firma digitale permanente

La firma utilizza un Keystore PKCS12.

I dati necessari sono configurati
come GitHub Actions Secrets.

| Nome del Secret | Funzione |
|---|---|
| ANDROID_KEYSTORE_BASE64 | Keystore codificato Base64 |
| ANDROID_KEYSTORE_PASSWORD | Password del Keystore |
| ANDROID_KEY_ALIAS | Alias della chiave |
| ANDROID_KEY_PASSWORD | Password della chiave |

Il valore Base64 non costituisce una cifratura.

Non pubblicare i valori dei Secrets.

Il certificato atteso è configurato mediante
la variabile GitHub Actions:

ANDROID_CERT_SHA256

La configurazione si trova nelle impostazioni
Secrets and variables > Actions del repository.

### 20.1 Procedura di firma

Il workflow:

1. Verifica la presenza dei Secrets necessari.
2. Ricostruisce temporaneamente il Keystore.
3. Applica permessi restrittivi al file.
4. Individua gli strumenti Android Build Tools.
5. Allinea l'APK mediante zipalign.
6. Firma l'APK mediante apksigner.
7. Verifica la firma.
8. Rimuove il Keystore temporaneo al termine dello script.

Il risultato finale è:

dist/LOTR-Roster.apk

Non modificare o ricreare la chiave permanente
per risolvere un errore di compilazione.

La perdita della chiave può impedire
gli aggiornamenti compatibili delle installazioni esistenti.

## 21. Verifica dell'integrità APK

Lo step Verifica integrita APK finale
controlla:

- Presenza dell'APK.
- Dimensione non nulla.
- Allineamento.
- Validità della firma digitale.
- Presenza di un unico firmatario.
- Impronta SHA-256 del certificato.
- Corrispondenza con il certificato permanente.
- Application ID.
- Version Code.
- Version Name.
- Checksum SHA-256 del file APK.

La verifica utilizza:

- zipalign.
- apksigner.
- aapt.
- sha256sum.

Il parsing dell'output di apksigner supporta
anche il formato V3.0 Signer.

Non sostituire il parsing senza verificare
i formati restituiti dagli Android Build Tools.

Messaggi attesi:

```text
[OK] Firmatario unico verificato
[OK] Certificato permanente verificato
[OK] Application ID verificato
[OK] Version Code verificato
[OK] Version Name verificato

=== APK VALIDATION PASSED ===
```

Qualunque mancata corrispondenza
interrompe la compilazione prima della pubblicazione.

## 22. Checksum SHA-256

Il workflow genera due file:

```text
dist/LOTR-Roster.apk
dist/LOTR-Roster.apk.sha256
```

Il checksum viene generato e verificato
mediante sha256sum.

Su Windows è possibile effettuare una verifica
utilizzando PowerShell.

Aprire PowerShell nella cartella
contenente l'APK e il relativo checksum.

```powershell
Get-FileHash .\LOTR-Roster.apk -Algorithm SHA256
```

Per visualizzare il checksum atteso:

```powershell
Get-Content .\LOTR-Roster.apk.sha256
```

I due valori SHA-256 devono coincidere.

Il confronto è indipendente
dalle maiuscole e dalle minuscole.

Il checksum verifica l'integrità del file.

Non sostituisce la verifica della firma digitale
e non autentica autonomamente la provenienza dell'APK.

## 23. Recupero dell'APK

Al termine della compilazione riuscita,
aprire il riepilogo del workflow Build APK.

Nella sezione Artifacts scaricare:

LOTR-Roster-APK

L'archivio contiene:

- LOTR-Roster.apk
- LOTR-Roster.apk.sha256

Estrarre i file prima dell'utilizzo.

Per i collaudi utilizzare l'artifact
relativo alla compilazione appena completata.

Non scaricare per errore un APK
proveniente da una compilazione precedente.

## 24. Installazione e aggiornamento Android

Prima di installare un nuovo APK:

1. Esportare un backup delle armate.
2. Conservare separatamente le fotografie importanti.
3. Verificare l'esito della compilazione.
4. Verificare il certificato permanente.
5. Verificare l'Application ID.
6. Verificare il Version Code.
7. Verificare il checksum.
8. Installare l'APK senza disinstallare il precedente.
9. Verificare la conservazione dei dati.
10. Eseguire il collaudo funzionale.

Se Android rifiuta l'aggiornamento,
non disinstallare automaticamente l'applicazione.

Verificare prima:

- Firma.
- Application ID.
- Version Code.
- Compatibilità della versione Android.
- Integrità del file.


## 25. Pubblicazione delle release APK

La pubblicazione viene gestita da un job separato
denominato Publish Stable Release.

Configurazione di sicurezza:

```yaml
release:
  name: Publish Stable Release
  needs: build
  if: github.ref == 'refs/heads/main'
  runs-on: ubuntu-latest

  permissions:
    contents: write
```

Il job di pubblicazione:

1. Recupera l'artifact LOTR-Roster-APK.
2. Verifica la presenza dei file richiesti.
3. Verifica nuovamente il checksum SHA-256.
4. Pubblica l'APK e il relativo checksum.

La pubblicazione utilizza:

softprops/action-gh-release@v3

La configurazione prevede:

- Tag: v seguito da GITHUB_RUN_NUMBER.
- Nome: LOTR Roster v seguito dal numero di esecuzione.
- Allegato LOTR-Roster.apk.
- Allegato LOTR-Roster.apk.sha256.

Messaggio atteso prima della pubblicazione:

```text
=== RELEASE VALIDATION PASSED ===
```

Le release ufficiali sono disponibili all'indirizzo:

https://github.com/ghillinimarco-ai/lotr-bc-manager2/releases

Ultima release disponibile:

https://github.com/ghillinimarco-ai/lotr-bc-manager2/releases/latest

Le compilazioni sui branch di sviluppo
non pubblicano release.

Il workflow di produzione è stato verificato
con successo il 4 dicembre 2026,
durante la pubblicazione della Stable Release v97.

Non integrare modifiche in main
prima del completamento dei collaudi.



## 26. Workflow Deploy PWA

File:

.github/workflows/pages.yml

Il workflow viene avviato:

- Automaticamente in seguito a push su main,
  salvo modifiche esclusivamente documentali.
- Manualmente tramite workflow_dispatch.

È suddiviso in due job:

- Build PWA.
- Deploy GitHub Pages.

Il secondo job dipende dal completamento del primo.

La pubblicazione effettiva è protetta
dalla seguente configurazione:

```yaml
deploy:
  name: Deploy GitHub Pages
  needs: build
  if: github.ref == 'refs/heads/main'
  runs-on: ubuntu-latest

  permissions:
    contents: read
    pages: write
    id-token: write

  environment:
    name: github-pages
```

Le compilazioni eseguite sui branch di sviluppo
producono l'artifact github-pages.

Il job Deploy GitHub Pages viene saltato.

L'ambiente github-pages è configurato
per autorizzare il branch main.

Un avvio manuale del workflow su main
può aggiornare il sito ufficiale.

Il comportamento è stato verificato
durante le compilazioni di sviluppo
e la pubblicazione della Stable Release v97.


## 27. Preparazione della PWA

Il workflow:


1. Esegue il checkout del repository.
2. Configura Node.js 22.
3. Valida il codice applicativo.
4. Installa ImageMagick.
5. Crea la directory site.
6. Copia i contenuti di www in site.
7. Verifica il segnaposto del Service Worker.
8. Sostituisce la versione del Service Worker.
9. Genera le icone PWA.
10. Verifica le risorse obbligatorie.
11. Verifica la sintassi del Service Worker generato.
12. Configura GitHub Pages, esclusivamente su main.
13. Carica l'artifact Web.
14. Pubblica il sito, esclusivamente su main.

Messaggio atteso al termine della validazione:

```text
=== PWA BUILD VALIDATION PASSED ===
```

La directory site è generata temporaneamente.

Non è necessario conservarla nel repository.

Il workflow PWA non genera il progetto Android
e non richiede la firma APK.

## 28. Versionamento Service Worker

Il file sorgente è:

www/sw.js

Contiene il segnaposto:

__BUILD_VERSION__

Durante il deploy il workflow esegue:

```bash
sed -i "s/__BUILD_VERSION__/${GITHUB_SHA}/g" site/sw.js
```

La versione pubblicata del Service Worker
utilizza quindi lo SHA del commit.

Questo meccanismo permette di distinguere
le cache delle diverse versioni pubblicate.

La sostituzione avviene sulla copia del sito.

Il segnaposto deve rimanere presente
nel file sorgente del repository.

La cache PWA è indipendente
dalla cache npm e dalla cache Gradle.

## 29. Generazione delle icone PWA

L'immagine sorgente è:

icon-only.png

Il workflow genera:

| File | Dimensione |
|---|---:|
| icon-180.png | 180 x 180 px |
| icon-192.png | 192 x 192 px |
| icon-512.png | 512 x 512 px |

Le immagini vengono preparate tramite ImageMagick.

Il workflow applica uno sfondo nero
e rimuove il canale alpha.

## 30. Pubblicazione GitHub Pages

Le action utilizzate sono:

| Action | Funzione |
|---|---|
| actions/configure-pages@v6 | Configurazione Pages |
| actions/upload-pages-artifact@v5 | Caricamento sito |
| actions/deploy-pages@v5 | Pubblicazione sito |

L'artifact Web è denominato:

github-pages

L'ambiente di pubblicazione è:

github-pages

La configurazione del workflow prevede
la cancellazione delle esecuzioni Pages precedenti
ancora in corso quando ne viene avviata una nuova.

L'indirizzo previsto del sito è:

https://ghillinimarco-ai.github.io/lotr-bc-manager2/

Verificare l'URL effettivo riportato
dall'esecuzione di deploy.

## 31. Aggiornamento della PWA

Dopo una pubblicazione:

1. Aprire la versione Web.
2. Verificare il caricamento.
3. Controllare la disponibilità dell'aggiornamento.
4. Chiudere eventuali altre schede dell'applicazione.
5. Utilizzare il PWA Update Manager.
6. Verificare il caricamento della nuova versione.
7. Controllare le armate e le fotografie.
8. Verificare il funzionamento offline.

Non cancellare indiscriminatamente
i dati del sito dal browser.

La cancellazione dei dati del sito può eliminare
localStorage e IndexedDB.


## 32. Workflow Dependency Audit

File:

.github/workflows/dependency-audit.yml

Il workflow è indipendente dai workflow
Android e PWA.

L'esecuzione del job Audit Dependencies
è attualmente autorizzata sui branch:

- main
- refactor/js-modularization-step1

Il workflow si avvia automaticamente
in seguito a modifiche dei seguenti file
sui branch autorizzati:

- .github/workflows/dependency-audit.yml
- package.json
- package-lock.json

Supporta inoltre workflow_dispatch.

Per i nuovi branch feature/* e fix/*
gli audit npm vengono comunque eseguiti
dal workflow Build APK.

È prevista un'esecuzione automatica settimanale
sul branch predefinito.

```yaml
schedule:
  - cron: '30 5 * * 1'
```

L'esecuzione è programmata ogni lunedì
alle ore 05:30 UTC.

Il workflow:

- Non compila APK.
- Non firma APK.
- Non pubblica release.
- Non modifica le dipendenze.
- Utilizza permessi di lettura sul repository.

## 33. Report diagnostici npm

L'installazione delle dipendenze avviene mediante:

```bash
npm ci --ignore-scripts --no-audit --no-fund --engine-strict
```

I controlli eseguiti sono:

```bash
npm audit --json
npm audit --omit=dev --json
npm ls --all --json
```

L'artifact generato è:

dependency-audit-reports

I file principali sono:

| File | Contenuto |
|---|---|
| audit-full.json | Audit completo |
| audit-production.json | Audit produzione |
| dependency-tree.json | Albero delle dipendenze |
| environment.txt | Ambiente e codici di uscita |
| manifest-sha256.txt | Checksum dei manifest npm |

Per ogni comando diagnostico vengono inoltre
conservati i file stderr.txt ed exit-code.txt.

Il workflow verifica:

- Integrità di package.json.
- Integrità di package-lock.json.
- Validità dei report JSON.
- Validità dei codici di uscita.
- Assenza di vulnerabilità rilevate.
- Validità dell'albero delle dipendenze.

I controlli sono bloccanti.

Messaggio atteso:

```text
=== DEPENDENCY AUDIT PASSED ===
```

In caso di errore:

```text
=== DEPENDENCY AUDIT FAILED ===
```

Il caricamento dei report diagnostici
viene tentato anche in caso di fallimento.

La conservazione dell'artifact
è configurata per sette giorni.

La simulazione npm audit fix --dry-run
non fa più parte del workflow.

Il primo audit automatico di produzione,
eseguito il 4 dicembre 2026,
ha restituito zero vulnerabilità
sia nell'analisi completa
sia nell'analisi di produzione.

Il risultato non costituisce una garanzia
permanente di assenza di vulnerabilità.


## 34. Risoluzione dei problemi

| Problema | Controllo prioritario |
|---|---|
| Validazione codice fallita | Log validate-code.cjs |
| npm ci fallito | Coerenza manifest e lockfile |
| Errore engine-strict | Versione Node.js |
| Audit npm fallito | Vulnerabilità o risposta del registro |
| SDK Android non disponibile | Step verifica SDK 36 |
| cap add android fallito | CLI e dipendenze |
| Plugin Java non compilato | Compatibilità API Capacitor |
| Gradle fallito | Log assembleRelease |
| Keystore non disponibile | GitHub Actions Secrets |
| Certificato differente | Configurazione firma permanente |
| Version Code errato | GITHUB_RUN_NUMBER e build.gradle |
| Checksum differente | Integrità APK scaricato |
| Release assente sul branch di sviluppo | Comportamento previsto |
| PWA non aggiornata | Service Worker e Update Manager |
| PWA non disponibile offline | Elenco SHELL e installazione cache |
| Deploy Pages fallito | Permessi e ambiente github-pages |

Non intervenire contemporaneamente
su più componenti senza aver identificato
la causa del problema.

## 35. Regole operative di manutenzione

- Controllare i sorgenti GitHub aggiornati.
- Lavorare su un branch dedicato.
- Applicare una modifica alla volta.
- Utilizzare file YAML completi e validati.
- Conservare la coerenza del lockfile.
- Non modificare Application ID senza una migrazione dedicata.
- Preservare il Keystore permanente.
- Non pubblicare build sperimentali.
- Non disabilitare i controlli di sicurezza.
- Verificare l'integrità degli artifact.
- Effettuare collaudi Android e Web.
- Documentare le modifiche significative.
- Integrare in main soltanto dopo il collaudo finale.

## 36. Checklist compilazione Android

- [ ] Branch corretto selezionato.
- [ ] Validazione codice superata.
- [ ] Installazione npm riuscita.
- [ ] Audit npm completo superato.
- [ ] Audit npm produzione superato.
- [ ] Generazione Android riuscita.
- [ ] Compilazione Gradle riuscita.
- [ ] Firma permanente verificata.
- [ ] Application ID verificato.
- [ ] Version Code verificato.
- [ ] Version Name verificato.
- [ ] Checksum SHA-256 verificato.
- [ ] APK scaricato.
- [ ] Backup effettuato.
- [ ] Aggiornamento senza disinstallazione.
- [ ] Dati precedenti conservati.
- [ ] Collaudo funzionale superato.

## 37. Checklist pubblicazione PWA

- [ ] Branch di pubblicazione autorizzato.
- [ ] Validazione codice superata.
- [ ] Build PWA riuscita.
- [ ] Deploy GitHub Pages riuscito.
- [ ] URL pubblicato raggiungibile.
- [ ] Aggiornamento PWA disponibile, quando previsto.
- [ ] Aggiornamento completato.
- [ ] Dati precedenti conservati.
- [ ] Funzionamento offline verificato.

## 38. Riferimenti

- [README](../README.md)
- [Architecture](ARCHITECTURE.md)
- [Workflow Android](../.github/workflows/build-apk.yml)
- [Workflow PWA](../.github/workflows/pages.yml)
- [Workflow Dependency Audit](../.github/workflows/dependency-audit.yml)
- [Manifest npm](../package.json)
- [Lockfile npm](../package-lock.json)
- [Configurazione Capacitor](../capacitor.config.json)



## 39. Stato del documento

Configurazione documentata:

main

Versione di riferimento: Stable Release v97 (1.0.97).

Data di riferimento: 4 dicembre 2026.

Commit di produzione:

592bddf7afa3e4187b0f8aecb32c138a26b47c9c

Evidenze di validazione:

- Build APK #97: Success.
- Deploy PWA #63: Success.
- Dependency Audit #4: Success.

Il documento deve essere aggiornato
in occasione di modifiche significative
all'infrastruttura di compilazione,
al versionamento, alla firma
o alle procedure di pubblicazione.

---

[Indice del progetto](../README.md)

