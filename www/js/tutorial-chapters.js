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
 ].map(([id,title,description],i)=>Object.freeze({id,title,description,number:i+1,version:1,ready:false}));
 window.BCTutorialChapters=Object.freeze(chapters);
})();
