
# LOTR Battle Company Roster — Backup & Recovery

## 1. Introduzione

Questo documento definisce le procedure
di backup, recupero e ripristino
di LOTR Battle Company Roster.

Gli obiettivi principali sono:

- Prevenire la perdita dei sorgenti.
- Proteggere le armate degli utenti.
- Proteggere le fotografie.
- Preservare la compatibilità Android.
- Conservare la firma permanente.
- Ripristinare versioni funzionanti.
- Gestire errori di compilazione.
- Gestire problemi di persistenza.
- Gestire regressioni applicative.
- Ridurre il rischio delle operazioni di recupero.

Il ripristino deve essere effettuato
mediante procedure controllate.

Non utilizzare operazioni distruttive
come primo tentativo di risoluzione.

## 2. Tipologie di backup

| Backup | Contenuto |
|---|---|
| Git | Sorgenti e configurazioni |
| Branch di backup | Riferimento a una versione funzionante |
| Archivio ZIP | Copia dei sorgenti |
| JSON | Armate esportate |
| Fotografie | Copie delle immagini importanti |
| APK | Versione Android compilata |
| Checksum | Integrità dell'APK |
| Keystore | Materiale di firma permanente |
| Documentazione | Procedure operative |
| Report | Risultati dei collaudi e degli audit |

Questi backup hanno finalità differenti.

Un backup dei sorgenti non contiene
necessariamente i dati degli utenti.

Un APK non costituisce un backup
delle armate presenti sul dispositivo.

Un PDF non costituisce un backup JSON importabile.

## 3. Principi fondamentali

1. Conservare i dati prima di intervenire.
2. Identificare la causa del problema.
3. Separare il recupero dei sorgenti
   dal recupero dei dati.
4. Preservare la firma permanente.
5. Evitare operazioni distruttive.
6. Verificare la leggibilità dei backup.
7. Utilizzare copie di prova.
8. Collaudare ogni ripristino.
9. Documentare le operazioni effettuate.
10. Conservare una possibilità di recupero.

## 4. Elementi da preservare

| Elemento | Criticità |
|---|---|
| Armate | Critica |
| Fotografie | Critica |
| Keystore permanente | Critica |
| Credenziali di firma | Critica |
| Application ID | Critica |
| Archivio IndexedDB | Critica |
| Configurazione Capacitor | Alta |
| Sorgenti applicativi | Alta |
| Workflow GitHub Actions | Alta |
| Lockfile npm | Alta |
| Versionamento Android | Alta |
| Service Worker | Alta |
| Documentazione | Media |
| Report di collaudo | Media |

La perdita della chiave di firma
può impedire la distribuzione
di aggiornamenti Android compatibili.

La perdita dell'archivio locale
può comportare la perdita delle armate
in assenza di backup utilizzabili.

## 5. Backup dei sorgenti GitHub

Il repository costituisce
il riferimento principale dei sorgenti.

Prima di una modifica critica:

- Identificare il branch corrente.
- Identificare il commit funzionante.
- Registrare lo SHA del commit.
- Verificare la disponibilità dei sorgenti.
- Creare un riferimento di ripristino.

Un branch di backup può essere utilizzato
come riferimento alla versione funzionante.

Convenzione suggerita:

backup/descrizione-data

Esempio:

backup/pre-storage-migration-2026-12-03

Il nome è indicativo.

Il branch di backup non deve essere utilizzato
per lo sviluppo ordinario.

## 6. Creazione di un branch di backup

Procedura tramite browser:

1. Aprire il repository GitHub.
2. Selezionare il branch funzionante.
3. Verificare l'ultimo commit.
4. Aprire il selettore dei branch.
5. Inserire il nome del nuovo branch.
6. Creare il branch a partire
   dal riferimento verificato.
7. Controllare lo SHA risultante.

Per mantenere il riferimento stabile,
evitare ulteriori commit sul branch di backup.

Un branch può essere modificato o eliminato.

Non deve essere considerato
una copia immutabile o indipendente.

## 7. Backup ZIP dei sorgenti

È possibile scaricare i sorgenti
direttamente da GitHub.

Procedura:

1. Selezionare il branch o commit desiderato.
2. Premere Code.
3. Selezionare Download ZIP.
4. Conservare il file scaricato.
5. Registrare branch e commit di riferimento.

Convenzione consigliata:

lotr-roster-source-YYYY-MM-DD-SHA.zip

L'archivio ZIP contiene una copia
dei file disponibili nel riferimento selezionato.

Non comprende necessariamente:

- Cronologia Git completa.
- Configurazioni private del repository.
- GitHub Actions Secrets.
- Artifact delle compilazioni.
- Dati presenti sui dispositivi degli utenti.
- Keystore permanente.

Conservare separatamente
questi elementi quando necessario.

## 8. Backup delle armate

Il formato raccomandato
per il recupero delle armate è JSON.

Il codice supporta:

- Esportazione della singola armata.
- Esportazione di tutte le armate.

Per un backup generale
utilizzare l'esportazione completa.

Prima di interventi critici,
verificare che tutte le armate
siano presenti nell'esportazione.

Non limitarsi alla generazione del file.

Verificare che il file sia disponibile,
leggibile e utilizzabile.

## 9. Formato dei backup JSON

La funzione buildPortableExport()
è implementata in:

www/js/state-storage.js

Il formato strutturato comprende:

| Campo | Funzione |
|---|---|
| app | Identificatore applicazione |
| version | Versione formato backup |
| dataVersion | Versione dati applicativi |
| exportedAt | Data esportazione |
| armies | Collezione delle armate |

Identificatore dell'applicazione:

lotr-bc-roster

Versione del formato:

1

Esempio schematico:

```json
{
  "app": "lotr-bc-roster",
  "version": 1,
  "dataVersion": "VERSIONE_DATI",
  "exportedAt": "2026-12-03T00:00:00.000Z",
  "armies": [
    {
      "name": "Nome armata",
      "data": {}
    }
  ]
}
```

L'esempio rappresenta soltanto
la struttura generale del formato.

Non costituisce un backup valido
da importare direttamente.

## 10. Nomi dei file di esportazione

L'esportazione completa utilizza
la seguente convenzione:

lotr-armate-YYYY-MM-DD.json

L'esportazione singola utilizza:

armata-NOME.json

Il nome viene generato
dalla procedura di esportazione.

Quando si conservano più backup
effettuati nella stessa giornata,
assegnare nomi distinti alle copie archiviate.

Esempio:

lotr-armate-2026-12-03-pre-update.json

Non modificare il contenuto JSON
soltanto per cambiare il nome del backup.

## 11. Procedura di backup ordinario

1. Aprire l'applicazione.
2. Verificare la presenza delle armate.
3. Verificare le fotografie.
4. Completare eventuali salvataggi.
5. Esportare tutte le armate.
6. Salvare il file JSON.
7. Verificare la presenza del file.
8. Controllarne la leggibilità.
9. Conservare una copia separata.
10. Registrare la data del backup.

Ripetere il backup prima di:

- Aggiornamenti Android.
- Aggiornamenti PWA significativi.
- Migrazioni della persistenza.
- Pulizia dell'archivio.
- Modifiche alle procedure di importazione.
- Interventi sulle fotografie.
- Ripristini applicativi.
- Modifiche critiche del dispositivo.

## 12. Verifica del backup tramite PowerShell

Su Windows è possibile verificare
la presenza e la leggibilità del backup.

Aprire PowerShell nella cartella
contenente il file JSON.

Per visualizzare le informazioni del file:

```powershell
Get-Item .\lotr-armate-2026-12-03.json |
    Select-Object Name, Length, LastWriteTime
```

Per verificare la sintassi JSON:

```powershell
$backup = Get-Content `
    .\lotr-armate-2026-12-03.json `
    -Raw -Encoding UTF8 |
    ConvertFrom-Json
```

Per visualizzare i metadati:

```powershell
$backup |
    Select-Object app, version, dataVersion, exportedAt
```

Per contare le armate:

```powershell
@($backup.armies).Count
```

Per visualizzare soltanto i nomi:

```powershell
$backup.armies |
    Select-Object name
```

Utilizzare il nome effettivo del file.

Questi controlli sono di sola lettura.

La validità sintattica del JSON
non garantisce che l'importazione
applicativa possa essere completata.

## 13. Checksum dei backup

È possibile generare un checksum
per verificare successivamente
l'integrità di un backup.

Esempio PowerShell:

```powershell
Get-FileHash `
    .\lotr-armate-2026-12-03.json `
    -Algorithm SHA256
```

Per conservare il valore in un file:

```powershell
(Get-FileHash `
    .\lotr-armate-2026-12-03.json `
    -Algorithm SHA256).Hash |
    Set-Content `
    .\lotr-armate-2026-12-03.json.sha256
```

Il checksum permette di verificare
che il contenuto non sia cambiato.

Non costituisce una cifratura
e non sostituisce il collaudo di importazione.

## 14. Backup delle fotografie

Le fotografie possono essere conservate
nel database IndexedDB dell'applicazione.

Il backup JSON portabile
deve utilizzare immagini ricostruite
e non riferimenti temporanei.

La procedura checkPortableImages()
verifica la presenza di riferimenti
non ancora ricostruiti.

Tra i riferimenti controllati:

- img:
- blob:

Se le immagini necessarie
non sono disponibili,
l'esportazione può essere interrotta.

Non ignorare questi errori.

Conservare separatamente
le fotografie originali importanti,
quando disponibili.

## 15. Verifica della portabilità delle immagini

La verifica più affidabile
consiste nell'importare un backup
in un ambiente indipendente.

Procedura:

1. Esportare un'armata di prova
   contenente fotografie.
2. Conservare il file JSON.
3. Aprire un ambiente di prova separato.
4. Importare il backup.
5. Verificare le fotografie degli eroi.
6. Verificare le fotografie dei guerrieri.
7. Verificare il logo.
8. Verificare lo sfondo.
9. Chiudere e riaprire l'applicazione.
10. Verificare nuovamente le immagini.

L'ambiente di prova non deve dipendere
dall'IndexedDB dell'installazione originale.

Il successo dell'importazione
sullo stesso dispositivo
non costituisce da solo
una verifica completa della portabilità.

## 16. Conservazione dei backup

Per i backup importanti
adottare, quando possibile,
il principio 3-2-1:

- Tre copie complessive dei dati.
- Due supporti o ambienti distinti.
- Una copia separata
  dal dispositivo principale.

Esempi di destinazioni:

- Computer personale.
- Supporto esterno.
- Archivio cloud privato autorizzato.

I backup possono contenere
fotografie e informazioni personali.

Non pubblicare i backup
nel repository GitHub.

Non conservare copie personali
nella directory www/.

## 17. Frequenza dei backup

| Evento | Backup raccomandato |
|---|---|
| Prima di una battaglia importante | Armate interessate |
| Dopo modifiche significative | Backup JSON |
| Prima di aggiornamento Android | Backup completo |
| Prima di aggiornamento PWA | Backup completo |
| Prima di migrazione archivio | Backup completo |
| Prima di pulizia IndexedDB | Backup completo |
| Prima di cambio dispositivo | Backup completo |
| Prima di aggiornamento dipendenze | Sorgenti e dati |
| Prima di una release | Sorgenti, APK e report |
| Prima di modifiche alla firma | Materiale di firma verificato |

La frequenza ordinaria deve essere
proporzionata all'utilizzo dell'applicazione.

## 18. Importazione di un backup

L'importazione è gestita principalmente da:

www/js/state-storage.js

Funzione di riferimento:

importText()

La procedura:

1. Legge il contenuto.
2. Verifica la sintassi JSON.
3. Valida la struttura.
4. Verifica i metadati, quando presenti.
5. Verifica le armate.
6. Normalizza i dati.
7. Verifica le immagini.
8. Prepara le nuove armate.
9. Genera identificatori distinti.
10. Aggiunge le armate validate.

La preparazione delle armate
avviene prima della loro aggiunta
al database corrente.

La persistenza successiva deve essere
verificata mediante il normale
flusso applicativo.

## 19. Comportamento delle importazioni duplicate

L'importazione JSON non sostituisce
automaticamente tutte le armate esistenti.

Le armate importate vengono aggiunte
all'archivio corrente.

Quando un nome è già utilizzato,
il codice genera un nome distinto.

Esempi indicativi:

- Gondor
- Gondor (importata)
- Gondor (importata 2)

Gli identificatori vengono generati
evitando quelli già utilizzati.

L'ultima armata importata
viene selezionata come armata attiva.

Questo comportamento permette
di verificare una copia importata
senza sostituire automaticamente
l'armata originale.

## 20. Procedura di recupero di un'armata

1. Identificare il backup corretto.
2. Conservare una copia del backup.
3. Aprire l'applicazione.
4. Importare il file JSON.
5. Verificare l'armata importata.
6. Confrontare eroi e guerrieri.
7. Confrontare esperienza e rating.
8. Verificare gli equipaggiamenti.
9. Verificare le fotografie.
10. Chiudere e riaprire l'applicazione.
11. Verificare la persistenza.

Non eliminare l'armata originale
prima di aver verificato
la copia recuperata.

## 21. Ripristino completo delle armate

Per recuperare tutte le armate:

1. Identificare un backup completo.
2. Verificare il contenuto.
3. Utilizzare un ambiente di prova,
   quando possibile.
4. Importare tutte le armate.
5. Controllarne il numero.
6. Verificare nomi e contenuti.
7. Verificare le fotografie.
8. Verificare il rating.
9. Verificare la persistenza.
10. Esportare un nuovo backup verificato.

L'importazione non costituisce
un ripristino identico dell'intero localStorage.

Impostazioni generali,
identificatori interni e altri metadati
potrebbero non essere ripristinati
dal solo backup delle armate.

Non presumere che tutti i dati
del dispositivo siano contenuti nel JSON.

## 22. Trasferimento su un nuovo dispositivo

Procedura raccomandata:

1. Esportare tutte le armate
   dal dispositivo precedente.
2. Verificare il backup.
3. Conservare le fotografie importanti.
4. Installare una versione compatibile
   sul nuovo dispositivo.
5. Avviare l'applicazione.
6. Importare il backup JSON.
7. Verificare le armate.
8. Verificare le immagini.
9. Configurare le impostazioni necessarie.
10. Riavviare l'applicazione.
11. Verificare la persistenza.
12. Conservare il dispositivo precedente
    fino al completamento del collaudo.

Non cancellare i dati
del dispositivo precedente
prima di aver completato il trasferimento.

## 23. Architettura della persistenza

Le principali chiavi localStorage sono:

| Chiave | Funzione |
|---|---|
| lotr_bc_v1 | Formato storico |
| lotr_bc_v2 | Archivio tradizionale |
| lotr_bc_v3 | Archivio compatto |
| lotr_bc_v3_active | Flag di attivazione |

Database IndexedDB delle fotografie:

lotr-bc-images

Versione dello schema:

1

Object Store:

images

Il formato compatto separa
parte delle risorse immagine
dalla struttura JSON persistente.

Il recupero può quindi richiedere
la disponibilità sia dello snapshot
sia delle risorse IndexedDB associate.

## 24. Archivio precedente e archivio compatto

Il formato compatto
prevede un'attivazione esplicita.

Prima dell'attivazione vengono eseguite
operazioni di preparazione e verifica.

Il codice controlla anche
la presenza dell'archivio precedente.

Dopo l'attivazione,
il normale salvataggio utilizza
la persistenza compatta.

L'archivio lotr_bc_v2
non deve essere considerato
una copia necessariamente sincronizzata
con le modifiche successive.

Il suo ripristino indiscriminato
può comportare la perdita
degli aggiornamenti più recenti.

Non modificare manualmente
il flag lotr_bc_v3_active
come procedura ordinaria di recupero.

## 25. Diagnostica della persistenza

Quando sono disponibili
gli strumenti di sviluppo del browser,
utilizzare inizialmente controlli di sola lettura.

Per verificare lo stato del runtime:

```javascript
window.BCStorageRuntime?.status()
```

Per verificare la presenza
dell'archivio tradizionale:

```javascript
localStorage.getItem('lotr_bc_v2') !== null
```

Per verificare la presenza
dell'archivio compatto:

```javascript
localStorage.getItem('lotr_bc_v3') !== null
```

Per verificare il flag di attivazione:

```javascript
localStorage.getItem('lotr_bc_v3_active')
```

Per consultare lo stato del bootstrap:

```javascript
window.BCBootReady
```

Non eseguire comandi di modifica
dell'archivio senza una procedura dedicata.

## 26. Interpretazione dello stato runtime

| Campo | Significato |
|---|---|
| active | Formato compatto attivo |
| compactChars | Dimensione indicativa snapshot compatto |
| legacyChars | Dimensione indicativa archivio precedente |
| pending | Risorse in attesa di archiviazione |
| failed | Risorse con archiviazione fallita |
| worker | Attività di archiviazione in corso |
| saveError | Informazioni sull'errore di salvataggio |
| saveFailed | Indicatore di salvataggio fallito |

Prima di un intervento critico,
verificare che le operazioni pendenti
siano state completate.

Un errore di archiviazione
richiede un'analisi dedicata.

Non cancellare automaticamente
le risorse che presentano errori.

## 27. Errore di salvataggio

Se l'applicazione segnala
un errore di persistenza:

1. Evitare ulteriori modifiche.
2. Non chiudere immediatamente l'app,
   se i dati sono ancora disponibili.
3. Non cancellare l'archivio.
4. Consultare lo stato della persistenza.
5. Identificare eventuali operazioni pendenti.
6. Tentare un'esportazione portabile,
   se l'applicazione lo consente.
7. Conservare il backup ottenuto.
8. Registrare il messaggio di errore.
9. Analizzare la causa.
10. Eseguire il recupero controllato.

Un salvataggio fallito può lasciare
dati recenti disponibili soltanto in memoria.

Non ricaricare indiscriminatamente
prima di aver valutato questa possibilità.

## 28. Errore di avvio

In caso di errore durante il bootstrap:

- Registrare il messaggio visualizzato.
- Identificare la versione applicativa.
- Verificare eventuali aggiornamenti recenti.
- Verificare la disponibilità dei sorgenti.
- Verificare la presenza degli archivi.
- Consultare i log disponibili.
- Conservare le copie esistenti.

Il bootstrap contiene una protezione
che segnala il mancato avvio
senza procedere automaticamente
alla sostituzione dei dati con un archivio vuoto.

Non introdurre procedure
che eliminino automaticamente
gli archivi in caso di errore.

## 29. Fotografie non disponibili

In caso di fotografie mancanti:

1. Verificare se il problema
   riguarda tutte le immagini
   oppure soltanto alcune.
2. Verificare lo stato dell'archivio.
3. Verificare eventuali errori di ricostruzione.
4. Verificare le operazioni pendenti.
5. Consultare Gestione archivio,
   quando disponibile.
6. Verificare i backup JSON.
7. Verificare le fotografie originali.
8. Individuare il riferimento mancante.

Non cancellare IndexedDB
per tentare di ripristinare le immagini.

Non eseguire la pulizia delle risorse
quando l'integrità dell'archivio
non è stata verificata.

## 30. Gestione delle risorse inutilizzate

Le operazioni di pulizia
devono essere considerate delicate.

Prima della pulizia:

- Esportare tutte le armate.
- Verificare la portabilità del backup.
- Verificare lo stato dell'archivio.
- Attendere le operazioni pendenti.
- Verificare la disponibilità delle immagini.

Utilizzare le procedure applicative previste.

Non eliminare manualmente
record IndexedDB basandosi
soltanto sul nome o sull'identificatore.

Una risorsa apparentemente inutilizzata
potrebbe essere necessaria
per un riferimento ancora presente.

## 31. Operazioni da evitare

Non utilizzare come rimedio ordinario:

```javascript
localStorage.clear()
```

Non eliminare indiscriminatamente:

- lotr_bc_v1
- lotr_bc_v2
- lotr_bc_v3
- lotr_bc_v3_active
- Database lotr-bc-images
- Dati del sito Web
- Dati dell'applicazione Android

Non disinstallare l'applicazione
per correggere un errore di aggiornamento.

Non importare file modificati manualmente
senza verificare la compatibilità.

Non sovrascrivere l'unica copia
di un backup funzionante.

## 32. Backup delle versioni Android

Per ogni versione stabile conservare:

- APK firmato.
- Checksum SHA-256.
- Version Code.
- Version Name.
- Commit SHA.
- Numero del workflow.
- Risultati dei collaudi.
- Impronta del certificato atteso.

I file principali sono:

- LOTR-Roster.apk
- LOTR-Roster.apk.sha256

Gli artifact GitHub Actions
possono avere una durata limitata.

Scaricare e conservare separatamente
le versioni importanti.

## 33. Verifica dell'APK archiviato

Utilizzare PowerShell:

```powershell
Get-FileHash `
    .\LOTR-Roster.apk `
    -Algorithm SHA256
```

Confrontare il risultato
con il contenuto di:

```powershell
Get-Content .\LOTR-Roster.apk.sha256
```

Il checksum deve coincidere.

Il controllo dell'integrità
non sostituisce la verifica
del certificato di firma.

Conservare gli APK ottenuti
da fonti ufficiali del progetto.

## 34. Rollback dei sorgenti

Quando una modifica introduce una regressione:

1. Identificare il commit problematico.
2. Identificare l'ultimo commit funzionante.
3. Conservare lo stato corrente.
4. Confrontare i file interessati.
5. Individuare la modifica da annullare.
6. Preparare una correzione
   oppure un commit di ripristino.
7. Validare il codice.
8. Ricompilare.
9. Eseguire il collaudo.
10. Registrare l'intervento.

Preferire un ripristino tracciabile
che conservi la cronologia Git.

Non riscrivere indiscriminatamente
la cronologia del branch main.

### Punto di riferimento della prima Stable Release

La prima versione stabile del refactoring
è stata pubblicata il 4 dicembre 2026.

| Riferimento | Valore |
|---|---|
| Release GitHub | v97 |
| Version Code | 97 |
| Version Name | 1.0.97 |
| Branch | main |

Commit di produzione:

592bddf7afa3e4187b0f8aecb32c138a26b47c9c

Release ufficiale:

https://github.com/ghillinimarco-ai/lotr-bc-manager2/releases/tag/v97

Questo riferimento costituisce
un punto storico di ripristino dei sorgenti.

Per eventuali regressioni future
individuare sempre l'ultima versione
effettivamente funzionante.

Non ripristinare automaticamente la v97
se sono disponibili versioni successive
correttamente collaudate.

Un ripristino dei sorgenti non equivale
a un ripristino dei dati degli utenti.

Non tentare di installare un APK
con Version Code inferiore
per aggirare un problema di aggiornamento.

Quando necessario, compilare i sorgenti
ripristinati con un nuovo Version Code,
preservando Application ID e firma permanente.

Il ripristino su main può attivare
una nuova pubblicazione Android e PWA.

Utilizzare una Pull Request dedicata
e completare i collaudi prima del merge.

## 35. Rollback tramite GitHub

Quando disponibile,
utilizzare la funzione Revert
della Pull Request interessata.

Prima di integrare il ripristino:

- Verificare il branch di destinazione.
- Controllare i file modificati.
- Verificare eventuali conflitti.
- Conservare le modifiche successive valide.
- Eseguire il collaudo.

Per ripristini circoscritti
è possibile recuperare manualmente
una versione precedente del file
dalla cronologia GitHub.

Creare un nuovo commit
contenente il ripristino verificato.

Non utilizzare operazioni distruttive
sul branch principale.

## 36. Rollback Android

Il rollback dei sorgenti
non equivale al downgrade dell'APK.

Android normalmente impedisce
l'installazione di un aggiornamento
con Version Code inferiore
a quello già installato.

Procedura raccomandata:

1. Identificare i sorgenti funzionanti.
2. Verificare la compatibilità
   con i dati già presenti.
3. Creare un branch di recupero.
4. Ripristinare le modifiche necessarie.
5. Compilare mediante Build APK.
6. Utilizzare la firma permanente.
7. Generare un Version Code superiore.
8. Verificare l'APK.
9. Effettuare un backup dei dati.
10. Installare senza disinstallare.
11. Collaudare il recupero.

Un codice applicativo precedente
può non essere compatibile
con un archivio già migrato.

La compatibilità della persistenza
deve essere verificata
prima del rollback Android.

## 37. Invarianti Android

Durante il recupero preservare:

| Elemento | Valore / requisito |
|---|---|
| Application ID | com.tuonome.lotrroster |
| App Name | LOTR Roster |
| Web Directory | www |
| Certificato | Certificato permanente atteso |
| Version Code | Superiore alla versione installata |
| Origine WebView | Compatibile con i dati precedenti |

Non generare una nuova chiave
per aggirare un errore di aggiornamento.

Non modificare Application ID
come procedura di rollback.

## 38. Aggiornamento Android non riuscito

Se Android rifiuta l'installazione:

1. Non disinstallare la versione precedente.
2. Verificare il checksum.
3. Verificare la firma.
4. Verificare il certificato.
5. Verificare Application ID.
6. Verificare Version Code.
7. Verificare la versione Android.
8. Verificare lo spazio disponibile.
9. Consultare i log della compilazione.
10. Identificare la causa.

Conservare l'applicazione funzionante
fino alla disponibilità
di un aggiornamento compatibile.

## 39. Recupero della PWA

La PWA utilizza:

- Service Worker.
- Cache versionate.
- localStorage.
- IndexedDB.
- PWA Update Manager.

Questi componenti
hanno responsabilità differenti.

La cache contiene risorse applicative.

localStorage e IndexedDB
contengono dati persistenti.

La cancellazione dei dati del sito
non costituisce un semplice
aggiornamento della cache.

Può comportare la perdita delle armate.

## 40. Aggiornamento PWA non riuscito

Il PWA Update Manager
verifica lo stato dell'archivio
prima dell'attivazione.

Tra i controlli implementati:

- Completamento del bootstrap.
- Salvataggio dello stato.
- Operazioni pendenti.
- Errori di archiviazione.
- Integrità dell'archivio compatto.
- Coerenza dell'archivio tradizionale.

Il Service Worker verifica anche
la presenza di altre finestre applicative.

Se l'aggiornamento viene bloccato:

1. Consultare il messaggio.
2. Verificare Gestione archivio.
3. Attendere le operazioni pendenti.
4. Verificare il salvataggio.
5. Conservare un backup.
6. Chiudere le altre schede.
7. Ripetere l'aggiornamento
   quando il problema è risolto.

Non aggirare i controlli
imponendo l'attivazione manuale
del Service Worker.

## 41. Rollback della PWA

Per recuperare una versione funzionante:

1. Identificare il commit funzionante.
2. Verificare la compatibilità
   con i dati attualmente presenti.
3. Preparare il ripristino dei sorgenti.
4. Validare il codice.
5. Autorizzare il deploy.
6. Pubblicare una nuova versione.
7. Verificare il Service Worker.
8. Completare l'aggiornamento controllato.
9. Verificare armate e fotografie.
10. Verificare il funzionamento offline.

Il workflow Pages utilizza
lo SHA del commit
per versionare il Service Worker.

Un nuovo commit di ripristino
consente di generare
una nuova versione della cache.

Non cancellare i dati persistenti
per forzare l'aggiornamento.

## 42. Recupero dopo cancellazione dei dati

Se localStorage o IndexedDB
sono stati eliminati,
il recupero dipende principalmente
dai backup disponibili.

Procedura:

1. Sospendere ulteriori cancellazioni.
2. Identificare i backup disponibili.
3. Verificare le fotografie originali.
4. Identificare una versione compatibile.
5. Importare il backup verificato.
6. Controllare le armate.
7. Controllare le fotografie.
8. Ripristinare le impostazioni necessarie.
9. Verificare la persistenza.
10. Creare un nuovo backup.

In assenza di copie utilizzabili,
il recupero dei dati eliminati
potrebbe non essere possibile.

Non promettere il recupero
di dati non più disponibili.

## 43. Backup del Keystore

Il Keystore permanente
è essenziale per mantenere
la compatibilità degli aggiornamenti Android.

Formato utilizzato:

PKCS12

Conservare almeno una copia verificata
in una posizione sicura
separata dal repository.

Proteggere:

- File Keystore.
- Password del Keystore.
- Alias della chiave.
- Password della chiave.
- Impronta del certificato.

Non includere il Keystore:

- Nei sorgenti.
- Negli artifact.
- Nelle release.
- Nei backup pubblici.
- Nella directory www.
- Nei documenti tecnici.

## 44. Recupero della configurazione di firma

Il workflow utilizza
i seguenti GitHub Actions Secrets:

| Nome | Contenuto |
|---|---|
| ANDROID_KEYSTORE_BASE64 | Keystore codificato Base64 |
| ANDROID_KEYSTORE_PASSWORD | Password Keystore |
| ANDROID_KEY_ALIAS | Alias |
| ANDROID_KEY_PASSWORD | Password chiave |

Utilizza inoltre la variabile:

ANDROID_CERT_SHA256

Se la configurazione viene persa:

1. Recuperare il Keystore originale.
2. Recuperare le credenziali autorizzate.
3. Verificare il certificato.
4. Ripristinare i Secrets necessari.
5. Ripristinare la variabile del certificato.
6. Eseguire una compilazione di prova.
7. Verificare la firma permanente.
8. Verificare l'aggiornamento Android.

Non pubblicare i valori
dei Secrets durante la diagnostica.

## 45. Perdita del Keystore

La perdita della chiave permanente
rappresenta un evento critico.

Prima di qualsiasi intervento:

- Verificare tutte le copie disponibili.
- Verificare eventuali archivi protetti.
- Verificare le configurazioni autorizzate.
- Verificare la possibilità
  di utilizzare ancora la firma esistente.

I Secrets GitHub
non devono essere considerati
un normale sistema di backup esportabile.

Non tentare di estrarre credenziali
attraverso i log dei workflow.

La creazione di una nuova chiave
non ripristina automaticamente
la compatibilità con gli APK precedenti.

In assenza della chiave originale
potrebbe essere necessaria
una nuova strategia di distribuzione
e migrazione dei dati.

## 46. Recupero dei workflow GitHub Actions

In caso di workflow danneggiato:

1. Identificare l'ultima versione funzionante.
2. Recuperare il file dalla cronologia Git.
3. Confrontare le differenze.
4. Verificare la configurazione YAML.
5. Verificare gli script incorporati.
6. Verificare i trigger.
7. Verificare i permessi.
8. Verificare la gestione dei Secrets.
9. Ripristinare il file necessario.
10. Eseguire una compilazione di prova.

File principali:

- .github/workflows/build-apk.yml
- .github/workflows/pages.yml
- .github/workflows/dependency-audit.yml

Non eliminare controlli di sicurezza
durante il recupero.

## 47. Recupero delle dipendenze npm

In caso di aggiornamento incompatibile:

1. Identificare il commit funzionante.
2. Recuperare package.json.
3. Recuperare package-lock.json.
4. Verificare che appartengano
   alla stessa configurazione.
5. Eseguire npm ci sul runner.
6. Ripetere gli audit.
7. Compilare l'applicazione.
8. Collaudare Android e Web.

Non ripristinare soltanto il manifest
lasciando un lockfile incompatibile.

Non eliminare package-lock.json
come soluzione ordinaria.

Se la configurazione precedente
presenta vulnerabilità note,
non distribuirla senza una valutazione.

## 48. Recupero del repository

In caso di perdita o danneggiamento
del repository principale:

- Verificare le copie Git disponibili.
- Verificare i branch di backup.
- Verificare gli archivi ZIP.
- Verificare la documentazione.
- Recuperare i sorgenti.
- Recuperare i workflow.
- Recuperare manifest e lockfile.
- Ripristinare le configurazioni autorizzate.
- Ripristinare i Secrets separatamente.
- Verificare la firma permanente.
- Collaudare le compilazioni.

Il ripristino in un nuovo repository
può modificare:

- URL GitHub Pages.
- Origine dei dati Web.
- Configurazione delle Actions.
- Numero delle esecuzioni.
- Strategia di versionamento Android.

Non presumere che i dati locali
della PWA siano automaticamente disponibili
su un nuovo dominio o percorso.

Verificare il Version Code
prima di distribuire APK generati
da un workflow ricreato.

## 49. Matrice di recupero

| Problema | Azione iniziale |
|---|---|
| Errore JavaScript | Identificare commit e file |
| Errore compilazione | Analizzare i log |
| Errore npm | Verificare manifest e lockfile |
| Errore firma | Verificare configurazione permanente |
| APK danneggiato | Verificare checksum |
| Aggiornamento Android rifiutato | Verificare firma e versione |
| Armata mancante | Verificare backup JSON |
| Fotografia mancante | Verificare archivio immagini |
| Salvataggio fallito | Preservare dati ancora disponibili |
| Bootstrap fallito | Non cancellare l'archivio |
| Importazione fallita | Analizzare il file |
| PWA non aggiornata | Verificare Update Manager |
| PWA non funzionante offline | Verificare Service Worker |
| Keystore perso | Recuperare copie protette |
| Repository danneggiato | Recuperare riferimenti Git |

La matrice identifica
la prima azione raccomandata.

Non sostituisce l'analisi
della causa effettiva.

## 50. Procedura generale di emergenza

In presenza di un problema critico:

1. Sospendere ulteriori modifiche.
2. Non cancellare dati.
3. Non disinstallare l'applicazione.
4. Non modificare la firma.
5. Conservare i backup disponibili.
6. Identificare la versione interessata.
7. Registrare i messaggi di errore.
8. Identificare l'ultimo stato funzionante.
9. Preparare un intervento circoscritto.
10. Utilizzare un ambiente di prova.
11. Verificare il recupero.
12. Applicare la correzione autorizzata.
13. Verificare la persistenza.
14. Registrare il risultato.

## 51. Modello di registro dei backup

```text
BACKUP RECORD

Data:
Tipo backup:
Nome file:
Branch:
Commit SHA:
Versione APK:
Version Code:

Numero armate:
Fotografie verificate:

Posizione copia principale:
Posizione copia separata:

Checksum:
Verifica leggibilità:
Verifica importazione:

Note:
```

Non includere password
o chiavi private nel registro.

## 52. Modello di registro del recupero

```text
RECOVERY REPORT

Data:
Problema rilevato:
Versione interessata:
Branch:
Commit SHA:

Ultima versione funzionante:
Backup disponibili:

Dati interessati:
Fotografie interessate:

Procedura applicata:
File modificati:
Nuovo commit:
Nuovo Version Code:

Verifica firma:
Verifica checksum:
Verifica armate:
Verifica fotografie:
Verifica persistenza:

Esito:
SUCCESS / PARTIAL / FAILED

Problemi residui:

Note:
```

## 53. Checklist backup prima di un aggiornamento

- [ ] Versione corrente identificata.
- [ ] Commit funzionante registrato.
- [ ] Backup completo JSON effettuato.
- [ ] File JSON leggibile.
- [ ] Numero armate verificato.
- [ ] Fotografie importanti conservate.
- [ ] Backup separato disponibile.
- [ ] APK funzionante conservato.
- [ ] Firma permanente disponibile.
- [ ] Version Code nuovo verificato.
- [ ] Procedura di recupero disponibile.

## 54. Checklist dopo un ripristino

- [ ] Applicazione avviata.
- [ ] Armate disponibili.
- [ ] Eroi conservati.
- [ ] Guerrieri conservati.
- [ ] Equipaggiamenti conservati.
- [ ] Esperienza conservata.
- [ ] Rating coerente.
- [ ] Fotografie disponibili.
- [ ] Logo e sfondo disponibili.
- [ ] Importazione funzionante.
- [ ] Esportazione funzionante.
- [ ] Persistenza dopo riavvio.
- [ ] Firma Android verificata, se applicabile.
- [ ] PWA aggiornata, se applicabile.
- [ ] Funzionamento offline verificato.
- [ ] Nuovo backup effettuato.
- [ ] Risultato documentato.

## 55. Checklist periodica di recuperabilità

- [ ] Backup recenti disponibili.
- [ ] Backup JSON leggibili.
- [ ] Importazione di prova riuscita.
- [ ] Fotografie portabili.
- [ ] Copie separate disponibili.
- [ ] Sorgenti GitHub recuperabili.
- [ ] APK stabili archiviati.
- [ ] Checksum disponibili.
- [ ] Keystore protetto.
- [ ] Credenziali recuperabili.
- [ ] Documentazione aggiornata.
- [ ] Procedure di ripristino verificate.

## 56. Regole fondamentali

1. Il backup deve precedere
   le operazioni critiche.
2. Un backup non verificato
   non garantisce il recupero.
3. Un APK non contiene
   le armate del dispositivo.
4. Un PDF non sostituisce il JSON.
5. Non cancellare dati per risolvere bug.
6. Non disinstallare per forzare
   un aggiornamento Android.
7. Non cambiare la firma permanente
   per aggirare un errore.
8. Non ripristinare un archivio precedente
   senza verificarne l'attualità.
9. Non confondere cache e dati persistenti.
10. Ogni recupero deve essere collaudato.

## 57. Riferimenti

- [README](../README.md)
- [Architecture](ARCHITECTURE.md)
- [Build & Deployment](BUILD.md)
- [Maintenance](MAINTENANCE.md)
- [Security](SECURITY.md)
- [Testing](TESTING.md)
- [State Storage](../www/js/state-storage.js)
- [Image Storage](../www/js/image-storage.js)
- [Storage Bootstrap](../www/js/storage-bootstrap.js)
- [Storage UI](../www/js/storage-ui.js)
- [PWA Update Manager](../www/js/pwa-update.js)
- [Service Worker](../www/sw.js)
- [Workflow Android](../.github/workflows/build-apk.yml)
- [Workflow PWA](../.github/workflows/pages.yml)

## 58. Stato del documento


Configurazione documentata:

main

Versione di riferimento: Stable Release v97 (1.0.97).

Data di riferimento: 4 dicembre 2026.

Commit di produzione:

592bddf7afa3e4187b0f8aecb32c138a26b47c9c

Il documento descrive le procedure
di backup e recupero raccomandate
per LOTR Battle Company Roster.

La possibilità effettiva di recupero
dipende dalla disponibilità,
integrità e compatibilità dei backup.

Aggiornare questo documento
quando cambiano la persistenza,
il formato delle esportazioni,
la firma permanente
o le procedure di distribuzione.

---

[Indice del progetto](../README.md)
