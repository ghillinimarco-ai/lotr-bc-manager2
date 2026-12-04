
# LOTR Battle Company Roster — Architecture

## 1. Introduzione

LOTR Battle Company Roster è un'applicazione basata su HTML,
CSS e JavaScript, distribuita attraverso due piattaforme:

- Android, tramite Capacitor.
- Web / PWA, tramite GitHub Pages.

Entrambe utilizzano i medesimi sorgenti applicativi
contenuti nella directory www/.

L'applicazione non richiede un backend applicativo
per la gestione ordinaria delle armate.

I dati sono conservati localmente.

## 2. Principi architetturali

- Condivisione dei sorgenti tra Android e Web.
- Separazione delle responsabilità applicative.
- Modularizzazione progressiva del codice.
- Conservazione della compatibilità con i dati precedenti.
- Persistenza locale delle armate.
- Archiviazione delle fotografie tramite IndexedDB.
- Esportazione portabile dei dati.
- Compilazione automatizzata tramite GitHub Actions.
- Firma permanente degli APK Android.

La modularizzazione attuale utilizza script JavaScript
classici con simboli condivisi.

Non si tratta ancora di un'architettura basata interamente
su moduli ES6, import ed export.

L'ordine di caricamento costituisce quindi
una dipendenza architetturale da preservare.

## 3. Struttura generale

```text
lotr-bc-manager2/
|
|-- .github/workflows/
|   |-- build-apk.yml
|   |-- pages.yml
|   `-- dependency-audit.yml
|
|-- native-android/
|   |-- MainActivity.java
|   `-- SaveDocumentPlugin.java
|
|-- scripts/
|   `-- validate-code.cjs
|
|-- www/
|   |-- assets/
|   |-- css/
|   |-- js/
|   |-- index.html
|   |-- styles.css
|   |-- manifest.webmanifest
|   `-- sw.js
|
|-- docs/
|-- capacitor.config.json
|-- package.json
|-- package-lock.json
`-- README.md
```

La struttura riportata rappresenta i principali componenti
architetturali e non l'inventario completo dei file.

## 4. Inizializzazione dell'applicazione

Il punto di ingresso è www/index.html.

Il documento contiene:

- Configurazione del viewport.
- Collegamento al manifest PWA.
- Caricamento dei fogli di stile.
- Interfaccia iniziale.
- Video introduttivo.
- Contenitori di navigazione e rendering.
- Caricamento degli script fondamentali.
- Gestione della musica di sottofondo.

I contenitori principali sono:

| Identificatore | Funzione |
|---|---|
| app | Contenitore applicativo principale |
| nav | Navigazione |
| tot | Visualizzazione del totale |
| ar | Area gestione armate |
| intro | Schermata introduttiva |

Il file pwa-update.js viene caricato con defer.

Gli script fondamentali vengono caricati
nella seguente sequenza:

1. images-bene.js
2. images-male.js
3. images-lupo.js
4. database.js
5. native-export.js
6. pdf.js
7. image-storage.js
8. storage-bootstrap.js

storage-bootstrap.js gestisce il caricamento sequenziale
dei moduli applicativi.

L'inizializzazione asincrona è rappresentata dalla Promise:

window.BCBootReady

Le funzionalità che richiedono l'applicazione inizializzata
devono rispettare il completamento del bootstrap.

In caso di errore durante l'inizializzazione,
il bootstrap visualizza un messaggio diagnostico.

Non cancellare automaticamente i dati persistenti
in caso di errore di avvio.

## 5. Moduli JavaScript fondamentali

I file JavaScript sono contenuti nella directory www/js/.

| File | Responsabilità |
|---|---|
| images-bene.js | Risorse grafiche associate al Bene |
| images-male.js | Risorse grafiche associate al Male |
| images-lupo.js | Risorsa grafica del lupo |
| database.js | Database applicativo e dati di riferimento |
| native-export.js | Esportazione nativa Android |
| pdf.js | Generazione documenti PDF |
| image-storage.js | Gestione IndexedDB e immagini |
| storage-bootstrap.js | Bootstrap e persistenza compatta |
| pwa-update.js | Gestione degli aggiornamenti PWA |

## 6. Moduli applicativi

La seguente tabella rispetta l'ordine di caricamento
definito in storage-bootstrap.js.

| Ordine | File | Responsabilità principale |
|---:|---|---|
| 1 | state-storage.js | Stato applicativo, persistenza, importazione ed esportazione |
| 2 | rating.js | Calcolo caratteristiche e rating |
| 3 | cards.js | Generazione schede eroi e guerrieri |
| 4 | battle.js | Gestione battaglia, timer e progressione |
| 5 | render.js | Rendering principale, riepilogo, temi e interfaccia |
| 6 | app.js | Eventi applicativi e aggiornamenti dell'interfaccia |
| 7 | company-init.js | Inizializzazione compagnie e configurazioni predefinite |
| 8 | roster-extensions.js | Estensioni delle armate, equipaggiamento e acquisti |
| 9 | battle-extensions.js | Estensioni della gestione battaglia |
| 10 | navigation.js | Navigazione e menu applicativi |
| 11 | save-local.js | Salvataggio locale dei documenti |
| 12 | photo.js | Acquisizione, ridimensionamento e gestione fotografie |
| 13 | graphics-effects.js | Animazioni ed effetti grafici |
| 14 | mfw-ui.js | Aggiornamenti dell'interfaccia Might, Will e Fate |
| 15 | faction-icons.js | Personalizzazione delle icone |
| 16 | tutorial.js | Tutorial interattivo |
| 17 | interface-guards.js | Gestione audio e protezioni dell'interfaccia |
| 18 | post-battle.js | Funzionalità e vantaggi relativi alla battaglia |
| 19 | storage-ui.js | Interfaccia di gestione dell'archivio |

Non modificare l'ordine di caricamento senza verificare
le dipendenze tra i moduli.

Alcuni moduli estendono funzioni definite in precedenza,
anche mediante wrapper di window.render.

La sostituzione di tali wrapper deve preservare
la catena delle chiamate precedenti.

## 7. Stato applicativo

I principali elementi condivisi sono:

| Simbolo | Responsabilità |
|---|---|
| D | Dati applicativi di riferimento |
| DB | Database delle armate |
| S | Stato dell'armata attiva |
| tab | Scheda attualmente selezionata |
| save() | Persistenza dello stato |
| render() | Aggiornamento dell'interfaccia |

Il codice utilizza strutture condivise tra più moduli.

Tra i principali elementi dell'armata figurano:

- Compagnia selezionata.
- Influenza e altre risorse.
- Eroi.
- Guerrieri.
- Equipaggiamento.
- Esperienza.
- Fotografie.
- Personalizzazioni grafiche.
- Informazioni relative alla battaglia.

La definizione effettiva delle strutture è contenuta
principalmente in state-storage.js.

Le modifiche allo schema devono preservare
la compatibilità con i dati precedentemente salvati.

## 8. Rendering e aggiornamenti incrementali

Il rendering principale è gestito da render.js.

Tra le sue responsabilità:

- Applicazione del tema.
- Applicazione dello sfondo.
- Riepilogo dell'armata.
- Navigazione.
- Rendering delle schermate.
- Messaggi e finestre di conferma.

cards.js gestisce la generazione delle schede delle unità.

rating.js contiene le funzioni di calcolo delle caratteristiche
e del rating, comprese hero() e troop().

app.js e altri moduli implementano aggiornamenti incrementali
per limitare i rendering completi quando possibile.

Gli aggiornamenti incrementali devono mantenere coerenti:

- Stato applicativo.
- Valori mostrati.
- Rating complessivo.
- Persistenza dei dati.
- Effetti grafici associati.

Quando un aggiornamento incrementale non è applicabile,
deve essere preservato il comportamento di fallback previsto
dal codice esistente.

## 9. Architettura della persistenza

L'applicazione utilizza localStorage e IndexedDB.

### 9.1 Chiavi localStorage

| Chiave | Funzione |
|---|---|
| lotr_bc_v1 | Formato storico |
| lotr_bc_v2 | Archivio precedente al formato compatto |
| lotr_bc_v3 | Archivio compatto |
| lotr_bc_v3_active | Flag di attivazione del formato compatto |

Il formato compatto prevede un'attivazione esplicita.

Non presumere che tutti gli utenti utilizzino
necessariamente lo stesso formato di persistenza.

La gestione dei formati precedenti deve essere preservata
durante gli aggiornamenti.

### 9.2 IndexedDB delle fotografie

Configurazione:

| Parametro | Valore |
|---|---|
| Database | lotr-bc-images |
| Versione schema | 1 |
| Object Store | images |

Il motore IndexedDB è implementato in image-storage.js.

Le fotografie possono essere archiviate separatamente
dalla struttura JSON delle armate.

Il formato compatto consente di sostituire i dati immagine
con riferimenti alle risorse archiviate.

### 9.3 API interne di archiviazione

| API | Responsabilità |
|---|---|
| BCImageStorage | Operazioni sull'archivio IndexedDB |
| BCImageMigration | Migrazione delle fotografie |
| BCImageURLs | Gestione URL delle immagini |
| BCImageDisplay | Risoluzione e visualizzazione delle immagini |
| BCNewImages | Archiviazione delle nuove immagini |
| BCCompactDB | Compattazione e ricostruzione del database |
| BCCompactPersistence | Preparazione e verifica del formato compatto |
| BCStorageRuntime | Gestione della persistenza durante l'esecuzione |
| BCStorageUI | Interfaccia di gestione dell'archivio |

Queste API sono interfacce interne dell'applicazione.

Prima di modificarle, verificare tutti i relativi chiamanti.

### 9.4 Flusso di avvio

1. Verifica del flag di attivazione.
2. Lettura dell'archivio compatto, se attivo.
3. Validazione della struttura.
4. Ricostruzione delle immagini tramite IndexedDB.
5. Validazione del database ricostruito.
6. Caricamento dei moduli applicativi.
7. Completamento del bootstrap.

### 9.5 Flusso di salvataggio compatto

Il runtime mantiene uno snapshot persistente
della struttura delle armate.

L'archiviazione delle nuove immagini può avvenire
asincronicamente.

Quando l'immagine viene archiviata correttamente,
il riferimento può essere utilizzato negli snapshot successivi.

Gli errori di archiviazione non devono causare
la perdita silenziosa della fotografia originale.

### 9.6 Gestione dell'archivio

storage-ui.js fornisce un'interfaccia per:

- Consultazione dello stato dell'archivio.
- Verifica delle informazioni di persistenza.
- Gestione degli errori.
- Nuovi tentativi di archiviazione.
- Pulizia controllata delle risorse.

Le operazioni di pulizia devono preservare
le immagini ancora referenziate.

## 10. Gestione delle fotografie

photo.js gestisce l'acquisizione delle fotografie
e la loro preparazione prima della memorizzazione.

La configurazione rilevata nei sorgenti comprende:

- Dimensione massima di riferimento: 700 pixel.
- Obiettivo dimensione file: 400 KiB.
- Qualità iniziale di compressione: 0.82.

Questi parametri non costituiscono necessariamente
una garanzia assoluta sulla dimensione finale.

Il flusso coinvolge:

1. Selezione o acquisizione dell'immagine.
2. Ridimensionamento e compressione.
3. Aggiornamento dell'armata.
4. Persistenza.
5. Archiviazione IndexedDB, quando applicabile.
6. Visualizzazione.

Non salvare URL blob temporanei come riferimenti
persistenti senza un meccanismo di ricostruzione.

## 11. Importazione ed esportazione

### 11.1 JSON

state-storage.js contiene le principali funzioni
relative alla validazione e alla portabilità dei dati.

Tra le funzioni rilevanti:

- validateStoredArmy()
- validateStoredDB()
- buildPortableExport()
- doExport()
- importText()

L'importazione deve validare i dati ricevuti
prima di sostituire lo stato applicativo.

L'esportazione portabile deve gestire correttamente
anche le immagini archiviate nel formato compatto.

### 11.2 PDF

pdf.js gestisce la generazione dei documenti PDF.

L'esportazione deve rimanere compatibile
con l'esecuzione Web e Android.

### 11.3 Salvataggio Web

save-local.js gestisce il salvataggio locale,
con meccanismi dipendenti dalle API disponibili
nel browser e procedure di fallback.

Utilizza inoltre un database IndexedDB separato:

| Parametro | Valore |
|---|---|
| Database | roster-fs |
| Versione | 1 |
| Object Store | h |

Questo archivio riguarda la gestione dei riferimenti
alle destinazioni di salvataggio.

Non deve essere confuso con il database delle fotografie.

## 12. Integrazione Android

L'applicazione Android utilizza Capacitor.

Configurazione consolidata:

| Parametro | Valore |
|---|---|
| Application ID | com.tuonome.lotrroster |
| App Name | LOTR Roster |
| Web Directory | www |
| Capacitor Core | 8.6.3 |
| Capacitor Android | 8.6.3 |
| Capacitor CLI | 8.6.3 |
| Capacitor Filesystem | 8.1.6 |
| Capacitor Share | 8.0.3 |
| Java | 21 |
| Target SDK | 36 |
| Minimum SDK | 24 |

Le configurazioni principali sono contenute
in capacitor.config.json e package.json.

### 12.1 Plugin nativo personalizzato

I sorgenti Java personalizzati sono contenuti
in native-android/.

| File | Responsabilità |
|---|---|
| MainActivity.java | Registrazione del plugin personalizzato |
| SaveDocumentPlugin.java | Salvataggio nativo dei documenti |

MainActivity estende BridgeActivity.

SaveDocumentPlugin è registrato
con il nome SaveDocument.

Espone i metodi nativi:

- choose()
- saveFile()

Il metodo choose() presenta le opzioni di esportazione.

Il metodo saveFile() utilizza ACTION_CREATE_DOCUMENT
per consentire la scelta della destinazione.

Il risultato dell'attività Android viene gestito
mediante il callback saveResult().

### 12.2 Bridge JavaScript

native-export.js espone BCNativeExport.

Il modulo verifica l'esecuzione su piattaforma nativa
e gestisce l'integrazione con i plugin Capacitor.

Le funzionalità coinvolgono:

- Filesystem.
- Share.
- SaveDocument.
- Creazione dei file temporanei.
- Salvataggio dei documenti.
- Condivisione.
- Gestione degli errori.
- Pulizia dei file temporanei.

### 12.3 Generazione del progetto Android

Il progetto Android viene generato durante
l'esecuzione del workflow build-apk.yml.

La procedura comprende:

1. Installazione delle dipendenze npm.
2. Generazione del progetto Capacitor Android.
3. Copia dei sorgenti Java personalizzati.
4. Generazione delle icone.
5. Sincronizzazione delle risorse.
6. Compilazione Gradle.
7. Firma permanente.
8. Validazione dell'APK.

Le modifiche native che devono sopravvivere
alle compilazioni successive devono essere conservate
nei sorgenti o integrate nel workflow di generazione.

Non affidarsi a modifiche manuali della directory Android
generata temporaneamente dal runner.

## 13. Architettura CSS

I fogli di stile sono caricati nell'ordine
definito da www/index.html.

| Ordine | File | Area di competenza |
|---:|---|---|
| 1 | styles.css | Stili generali |
| 2 | css/navigation.css | Navigazione |
| 3 | css/effects.css | Animazioni ed effetti |
| 4 | css/tutorial.css | Tutorial |
| 5 | css/audio.css | Interfaccia audio |
| 6 | css/company.css | Interfaccia compagnie |
| 7 | css/tablet.css | Adattamenti tablet |

L'ordine dei fogli di stile deve essere preservato,
poiché può influenzare la cascata CSS.

La modularizzazione non esclude la presenza
di stili inline e stili generati dinamicamente
da alcuni moduli JavaScript.

Prima di modificare un selettore, verificare:

- Tutti i fogli di stile.
- Gli elementi generati dinamicamente.
- Le media query.
- Gli eventuali stili inline.
- Le dipendenze con animazioni e tutorial.

## 14. Architettura PWA

I principali componenti sono:

| File | Responsabilità |
|---|---|
| manifest.webmanifest | Configurazione PWA |
| sw.js | Service Worker |
| js/pwa-update.js | Gestione aggiornamenti |
| pages.yml | Preparazione e pubblicazione Web |

La preparazione e la pubblicazione della PWA
sono gestite da due job separati:

- Build PWA.
- Deploy GitHub Pages.

Il primo job prepara e valida il sito Web.

Il secondo job pubblica l'artifact validato
esclusivamente dal branch main.

Le compilazioni dei branch di sviluppo
producono artifact di collaudo
senza aggiornare il sito ufficiale.

L'ambiente github-pages è riservato
alla pubblicazione di produzione.

### 14.1 Service Worker

La cache dell'applicazione utilizza il prefisso:

lotr-bc-manager2-shell-

La versione della cache deriva dal segnaposto:

__BUILD_VERSION__

Durante il deploy PWA, il workflow sostituisce
il segnaposto con lo SHA del commit GitHub.

Il Service Worker contiene l'elenco SHELL
delle risorse necessarie all'applicazione offline.

Durante l'installazione:

- Viene creata la cache della versione.
- Vengono caricate le risorse elencate in SHELL.

Durante l'attivazione:

- Vengono rimosse le cache applicative obsolete.
- Il Service Worker assume il controllo dei client.

Le navigazioni utilizzano index.html
presente nella cache, quando disponibile.

Le risorse statiche previste utilizzano
la cache versionata con fallback alla rete.

### 14.2 Limitazioni offline

I file MP3, MP4 e le richieste HTTP Range
sono esclusi dalla gestione offline del Service Worker.

Il supporto offline riguarda quindi principalmente
l'interfaccia e le risorse incluse in SHELL.

Non equivale alla disponibilità offline garantita
di tutti i contenuti multimediali.

### 14.3 PWA Update Manager

pwa-update.js gestisce la disponibilità
di nuove versioni del Service Worker.

Il modulo contiene controlli relativi
alla disponibilità dell'API Service Worker
e all'hostname GitHub Pages.

L'attivazione esplicita della nuova versione
utilizza il messaggio:

BC_ACTIVATE_UPDATE

Il Service Worker verifica anche la presenza
di altre finestre o schede dell'applicazione.

La procedura di aggiornamento deve preservare
i dati locali dell'utente.

Non confondere la cancellazione delle cache obsolete
con la cancellazione di localStorage o IndexedDB.

## 15. Validazione automatica

Il file scripts/validate-code.cjs esegue:

- Validazione sintattica dei file JavaScript in www/.
- Validazione degli script inline di index.html.
- Validazione JSON di package.json.
- Validazione JSON di capacitor.config.json.
- Validazione di manifest.webmanifest.

La sintassi JavaScript viene verificata tramite vm.Script.

Il workflow Android verifica separatamente
anche package-lock.json.

Questi controlli non sostituiscono:

- Il collaudo funzionale.
- La verifica delle API durante l'esecuzione.
- La validazione completa della struttura HTML.
- Il collaudo CSS.
- Il collaudo sul dispositivo Android.
- La verifica della compatibilità dei dati.

## 16. Infrastruttura di compilazione

| Componente | Configurazione |
|---|---|
| Node.js | 22 |
| Java | 21 |
| Gradle | 8.14.3 nella configurazione collaudata |
| Android SDK | 36 |
| Dipendenze npm | Bloccate tramite package-lock.json |
| Installazione | npm ci |
| Cache npm | Attiva |
| Cache Gradle | Attiva |
| Audit npm | Completo e di produzione |
| Firma APK | Keystore permanente |
| Hosting PWA | GitHub Pages |

La dipendenza tar è bloccata alla versione 8.0.2
mediante un override npm applicato alla CLI di Capacitor.

L'override deve essere rivalutato in occasione
dei futuri aggiornamenti della CLI.

## 17. Vincoli per il refactoring futuro

Le seguenti modifiche richiedono particolare attenzione:

- Ordine di caricamento degli script.
- Variabili e funzioni condivise.
- Wrapper di render().
- Struttura del database delle armate.
- Chiavi localStorage.
- Schema IndexedDB.
- Riferimenti delle fotografie.
- Formato dei backup JSON.
- API di esportazione.
- Application ID.
- Origine della WebView Android.
- Certificato permanente.
- Version Code.
- Elenco SHELL del Service Worker.
- Ordine dei fogli di stile.

Ogni modifica deve essere isolata,
validata e collaudata prima della successiva.

## 18. Guida rapida alla manutenzione

| Funzionalità da modificare | File da esaminare per primi |
|---|---|
| Profili e dati delle compagnie | database.js |
| Calcolo rating | rating.js |
| Schede eroi e guerrieri | cards.js |
| Rendering generale | render.js |
| Eventi e interazioni | app.js |
| Creazione compagnie | company-init.js |
| Equipaggiamento | roster-extensions.js |
| Battaglie | battle.js, battle-extensions.js |
| Vantaggi di battaglia | post-battle.js |
| Tutorial | tutorial.js, css/tutorial.css |
| Fotografie | photo.js, image-storage.js |
| Persistenza | state-storage.js, storage-bootstrap.js |
| Gestione archivio | storage-ui.js |
| Esportazione JSON | state-storage.js, save-local.js |
| Esportazione PDF | pdf.js |
| Esportazione Android | native-export.js, SaveDocumentPlugin.java |
| Navigazione | navigation.js, css/navigation.css |
| Audio | interface-guards.js, index.html, css/audio.css |
| Animazioni | graphics-effects.js, css/effects.css |
| Aggiornamenti PWA | pwa-update.js, sw.js |
| Supporto offline | sw.js |
| Compilazione Android | build-apk.yml |
| Pubblicazione Web | pages.yml |

La tabella indica i punti di ingresso per l'analisi,
non necessariamente tutti i file coinvolti.


## 19. Stato dell'architettura

La configurazione documentata corrisponde
al branch main, dopo il completamento
del progetto di refactoring.

Versione di riferimento:

Stable Release v97 (1.0.97).

Data di riferimento: 4 dicembre 2026.

Commit di produzione:

592bddf7afa3e4187b0f8aecb32c138a26b47c9c

L'architettura modulare è stata consolidata
e distribuita sulle piattaforme Android e Web.

La documentazione deve essere aggiornata
in occasione di modifiche architetturali significative.

---

[Indice del progetto](../README.md)

