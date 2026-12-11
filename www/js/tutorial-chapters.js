/* Chapter catalogue. Individual lessons become available as they are migrated. */
(function(){
 const chapters=[
 ['company','Crea la tua compagnia','Creazione, panoramica, rating e gerarchia'],
 ['characters','Gestisci i personaggi','Eroi, truppe, equipaggiamento e caratteristiche'],
 ['battle','La tua prima battaglia','Scenari, vantaggi, cronometro e punti vittoria'],
 ['aftermath','Il dopobattaglia','Ferite, cure, ricompense e influenza'],
 ['advancement','Esperienza e avanzamenti','Dadi virtuali, promozioni e Path'],
 ['recruitment','Recluta nuovi guerrieri','Reinforcement Chart, Special Chart e limiti'],
 ['campaign','La tua campagna','Storico, statistiche, salvataggi e backup']
 ].map(([id,title,description],i)=>Object.freeze({id,title,description,number:i+1,version:1,ready:i<2}));
 const modal=(title,body)=>({mode:'modal',title,body});
 const spot=(title,body,sel,tab)=>({mode:'spot',advance:'next',title,body,sel,autoTab:tab,scroll:'center',gap:12});
 const dialogControls={faction:'.bcui-dialog button,.mdl [data-q]',command:'#bcCommandModal select,#bcCommandModal [data-command-action]'};
 const task=(title,body,sel,check,tab)=>({...spot(title,body,sel,tab),advance:'action',task:check,dialogAllow:dialogControls[check]||null});
 const lessons={
 company:[
 modal('Crea la tua compagnia','Questa è una nuova armata dimostrativa. Puoi scegliere liberamente una fazione: i tuoi dati reali non cambieranno.'),
 task('Scegli una compagnia','Seleziona una fazione dal menu e conferma la composizione iniziale.','.bcui-btn','faction'),
 spot('Rating totale','Il rating misura il valore della compagnia. Cambia quando recluti, acquisti equipaggiamento o migliori i personaggi.','.tile.big','panoramica'),
 task('Fondazione della compagnia','Tocca Scegli Leader e Sergenti iniziali. Scegli tre personaggi diversi e i loro Path, poi conferma. Se la fazione ha requisiti particolari, rispettali.','[data-command-open="found"]','command','panoramica'),
 spot('Compagnia fondata!','Il Leader e i due Sergenti guidano la compagnia. La panoramica mostra i loro nomi; una perdita definitiva può richiedere una successione.','.bc-summary-tile .bc-rank-names','panoramica'),
 spot('Influenza','I punti influenza si guadagnano durante la campagna e si spendono per reclutare, acquistare equipaggiamento e curare i feriti.','input[data-p="infl"]','panoramica'),
 {mode:'spot',advance:'next',title:'Limiti della compagnia',body:'Controlla i posti occupati, le armi da tiro, la cavalleria e le eventuali eccezioni della fazione.',titles:['LIMITI DELLA COMPAGNIA'],sel:'.card',match:'contains',first:true,scroll:'center',gap:12,autoTab:'panoramica'},
 modal('Capitolo completato','Hai creato e organizzato la tua prima compagnia. Puoi ripetere questo capitolo quando vuoi.')
 ],
 characters:[
 modal('Gestisci i personaggi','Partiamo da una compagnia dimostrativa di Minas Tirith con tre eroi e tre truppe già pronti.'),
 {mode:'spot',advance:'next',title:'Profilo della truppa',body:'Il profilo base contiene caratteristiche, nome, foto e rating. Modifica i dati solo quando previsto dalle regole.',titles:['PROFILO BASE'],sel:'.card',match:'contains',first:true,autoTab:'truppe',half:'top',scroll:'center',gap:12},
 task('Personalizza una truppa','Cambia il nome della prima truppa dimostrativa: scegli un nome a piacere.','[data-p="t.0.name"]','rename','truppe'),
 {mode:'spot',advance:'next',title:'Wargear ed equipaggiamento',body:'Il wargear di base dipende dal modello. Puoi aggiungere equipaggiamento compatibile; verifica costi e limiti della compagnia.',titles:['PROFILO BASE'],sel:'.card',match:'contains',first:true,autoTab:'truppe',half:'bottom',scroll:'center',gap:12},
 {mode:'spot',advance:'next',title:'Eroi e modificatori',body:'Le schede degli eroi includono modificatori delle caratteristiche, Path e regole speciali. Gli avanzamenti automatici li aggiorneranno quando previsto.',find:'modifiers',autoTab:'eroi',scroll:'center',gap:12},
 {mode:'spot',advance:'next',title:'Might, Will e Fate',body:'I valori permanenti si trovano nella scheda dell’eroe. Durante la battaglia si utilizzano i contatori temporanei.',find:'mwf',autoTab:'eroi',scroll:'center',gap:12},
 {mode:'spot',advance:'next',title:'Salta la prossima partita',body:'Questa opzione esclude il personaggio dalla prossima battaglia. Alcuni esiti delle ferite la applicano automaticamente.',find:'skipbox',autoTab:'eroi',scroll:'center',gap:12},
 modal('Capitolo completato','Ora sai leggere e personalizzare le schede di eroi e truppe. Gli avanzamenti e il reclutamento saranno trattati nei capitoli dedicati.')
 ]};
 window.BCTutorialLessons=Object.freeze(lessons);
 window.BCTutorialChapters=Object.freeze(chapters);
})();
