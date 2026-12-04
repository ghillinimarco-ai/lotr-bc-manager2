
# ⚔️ LOTR Battle Company Roster

![Capacitor](https://img.shields.io/badge/Capacitor-8.6.3-blue)
![Node.js](https://img.shields.io/badge/Node.js-22-green)
![Java](https://img.shields.io/badge/Java-21-orange)
![Android SDK](https://img.shields.io/badge/Android%20SDK-36-green)
![PWA](https://img.shields.io/badge/PWA-Offline-purple)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Web-blue)

Applicazione non ufficiale per la gestione delle compagnie di battaglia
di Middle-earth Strategy Battle Game.

Il progetto permette di creare, gestire e conservare le proprie armate,
sia attraverso un'applicazione Android sia mediante una Progressive
Web App (PWA).

## Accesso all'applicazione

- [Versione Web / PWA](https://ghillinimarco-ai.github.io/lotr-bc-manager2/)
- [Download APK Android](https://github.com/ghillinimarco-ai/lotr-bc-manager2/releases)
- [Repository GitHub](https://github.com/ghillinimarco-ai/lotr-bc-manager2)
- [GitHub Actions](https://github.com/ghillinimarco-ai/lotr-bc-manager2/actions)

La disponibilità delle versioni pubblicate dipende dalle release
e dai deployment completati.

## Funzionalità principali

- Creazione e gestione di più compagnie di battaglia.
- Gestione dei membri delle compagnie.
- Gestione delle ferite e della progressione.
- Duplicazione delle armate.
- Importazione ed esportazione JSON.
- Esportazione di documenti PDF.
- Gestione delle fotografie.
- Persistenza locale dei dati.
- Archiviazione delle fotografie tramite IndexedDB.
- Salvataggio e condivisione nativa su Android.
- Tutorial integrato.
- Funzionamento offline.
- Gestione degli aggiornamenti della PWA.

## Piattaforme supportate

### Android

L'applicazione Android viene generata tramite Capacitor
e compilata automaticamente mediante GitHub Actions.

Configurazione tecnica del branch di sviluppo:

- Capacitor 8.
- Android SDK 36.
- Versione minima Android 7.0 (API 24).
- Firma digitale permanente.
- Versionamento automatico.
- Verifica del certificato SHA-256.
- Verifica dell'Application ID.
- Generazione checksum SHA-256 dell'APK.

Gli aggiornamenti devono essere installati senza disinstallare
la versione precedente, utilizzando APK con lo stesso Application ID,
lo stesso certificato e un versionamento compatibile.

### Web / PWA

La versione web viene pubblicata tramite GitHub Pages.

Funzionalità:

- Installazione come Progressive Web App.
- Service Worker versionato.
- Supporto offline dopo il caricamento iniziale.
- Persistenza locale.
- Gestione degli aggiornamenti.

## Stack tecnologico

| Componente | Versione / Tecnologia |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Persistenza | localStorage e IndexedDB |
| Capacitor Core | 8.6.3 |
| Capacitor Android | 8.6.3 |
| Capacitor CLI | 8.6.3 |
| Capacitor Filesystem | 8.1.6 |
| Capacitor Share | 8.0.3 |
| Node.js | 22 |
| Java | 21 |
| Gradle | 8.14.3 |
| Android SDK | 36 |
| CI/CD | GitHub Actions |
| Hosting Web | GitHub Pages |

Le dipendenze npm sono bloccate tramite package-lock.json.

La dipendenza indiretta tar utilizza un override alla versione
8.0.2, verificato durante la migrazione a Capacitor 8.

## Struttura del repository

```text
lotr-bc-manager2/
|
|-- .github/
|   `-- workflows/
|       |-- build-apk.yml
|       |-- pages.yml
|       `-- dependency-audit.yml
|
|-- native-android/
|   |-- MainActivity.java
|   `-- SaveDocumentPlugin.java
|
|-- scripts/
|   `-- validate-code.cjs
|
|-- www/
|   |-- css/
|   |-- js/
|   |-- index.html
|   |-- styles.css
|   |-- manifest.webmanifest
|   `-- sw.js
|
|-- capacitor.config.json
|-- icon-only.png
|-- package.json
|-- package-lock.json
|-- docs/
|   |-- ANALISI-TECNICA.md
|   |-- PIANO-RIORGANIZZAZIONE.md
|   |-- ARCHITECTURE.md
|   |-- BUILD.md
|   |-- MAINTENANCE.md
|   |-- SECURITY.md
|   |-- TESTING.md
|   `-- RECOVERY.md
|-- CHANGELOG.md
`-- README.md
```

Il progetto Android viene generato dinamicamente durante
l'esecuzione del workflow di compilazione.

## Compilazione automatica

La compilazione viene gestita tramite GitHub Actions.

Workflow principali:

| Workflow | Funzione |
|---|---|
| Build APK | Compilazione, firma e verifica APK |
| Deploy PWA | Preparazione e pubblicazione GitHub Pages |
| Dependency Audit | Analisi diagnostica delle dipendenze npm |

Il workflow Android utilizza:

- Installazione riproducibile con npm ci.
- Cache npm.
- Cache Gradle.
- Validazione del codice applicativo.
- Audit npm completo e di produzione.
- Firma mediante Keystore permanente.
- Controlli automatici di integrità.

La pubblicazione delle release APK è consentita soltanto
dal branch main nella configurazione consolidata.

## Sicurezza

La firma permanente dell'APK permette di distribuire aggiornamenti
compatibili con le installazioni Android precedenti.

Il Keystore e le relative credenziali non devono essere
inseriti nei sorgenti del repository.

La migrazione sperimentale a Capacitor 8 e l'override di tar
hanno permesso di ottenere zero vulnerabilità rilevate
dall'audit npm del 3 dicembre 2026.

L'audit npm viene ripetuto durante le compilazioni e il suo esito
può variare nel tempo.

## Conservazione dei dati

I dati vengono conservati localmente sul dispositivo
o nel browser utilizzato.

Si raccomanda di:

- Esportare periodicamente le armate in formato JSON.
- Conservare separatamente i backup e le fotografie importanti.
- Non cancellare i dati dell'applicazione senza un backup.
- Non disinstallare l'applicazione per effettuare un aggiornamento.
- Non modificare Application ID e certificato di firma.
- Verificare sempre la compatibilità dei backup prima del ripristino.

## Strategia di sviluppo

| Branch | Funzione |
|---|---|
| main | Branch destinato alle versioni pubblicate |
| refactor/js-modularization-step1 | Branch di sviluppo e consolidamento |
| experiment/capacitor-8 | Branch storico della migrazione Capacitor 8 |
| backup/* | Punti di ripristino |

Le modifiche devono essere sviluppate e collaudate
prima dell'integrazione nel branch main.

## Documentazione tecnica

| Documento | Descrizione |
|---|---|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architettura e organizzazione dei moduli |
| [BUILD.md](docs/BUILD.md) | Compilazione APK e pubblicazione PWA |
| [MAINTENANCE.md](docs/MAINTENANCE.md) | Manuale operativo di manutenzione |
| [SECURITY.md](docs/SECURITY.md) | Sicurezza, dipendenze e firma permanente |
| [TESTING.md](docs/TESTING.md) | Protocollo di collaudo e regressione |
| [RECOVERY.md](docs/RECOVERY.md) | Backup, recupero e ripristino |
| [CHANGELOG.md](CHANGELOG.md) | Storico delle modifiche |

### Documentazione storica

- [Analisi tecnica iniziale](docs/ANALISI-TECNICA.md)
- [Piano di riorganizzazione](docs/PIANO-RIORGANIZZAZIONE.md)

## Roadmap

- [x] Modularizzazione JavaScript.
- [x] Modularizzazione CSS.
- [x] Ottimizzazione della persistenza.
- [x] Gestione fotografie IndexedDB.
- [x] Esportazioni native Android.
- [x] Firma permanente APK.
- [x] PWA offline.
- [x] PWA Update Manager.
- [x] Validazione automatica del codice.
- [x] Cache npm e Gradle.
- [x] Migrazione Capacitor 8.
- [x] Aggiornamento Java 21.
- [x] Correzione delle vulnerabilità npm rilevate.
- [x] Documentazione tecnica.
- [ ] Regression Testing.
- [ ] Merge to Main.
- [ ] Stable Release.

## Disclaimer

Questo progetto è uno strumento amatoriale non ufficiale.

Non è affiliato, approvato o sponsorizzato da Games Workshop
o dai titolari dei diritti relativi a The Lord of the Rings
e Middle-earth.

I marchi, i nomi e i contenuti appartenenti a terzi
rimangono di proprietà dei rispettivi titolari.
