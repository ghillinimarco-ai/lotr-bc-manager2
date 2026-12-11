/* Tutorial sandbox: never persist the demonstration database. */
(function(){
 'use strict';
 function createSandbox(adapter){
  let original=null;
  return Object.freeze({
   get active(){return original!==null},
   enter(data){
    if(original!==null)return false;
    if(!adapter.save())return false;
    const demo=adapter.make(data);
    original=adapter.capture();
    try{adapter.install(demo);return true}catch(e){const old=original;adapter.restore(old);original=null;throw e}
   },
   exit(){
    if(original===null)return false;
    const old=original;adapter.restore(old);original=null;return true;
   }
  });
 }
 window.BCTutorialSandboxFactory=createSandbox;
 window.BCTutorialSandbox=createSandbox({
  save:()=>save(),
  make:data=>{const id='tutorial-'+uid();return {cur:id,list:[{id,name:'Armata dimostrativa',data:data?JSON.parse(JSON.stringify(data)):fresh()}]}},
  capture:()=>({DB,S,tab,pend,mo,mc,mb,op:{...OP}}),
  install:demo=>{DB=demo;S=army().data;tab='sum';pend='';mo=false;mc=false;mb=false;Object.keys(OP).forEach(k=>delete OP[k])},
  restore:old=>{DB=old.DB;S=old.S;tab=old.tab;pend=old.pend;mo=old.mo;mc=old.mc;mb=old.mb;Object.keys(OP).forEach(k=>delete OP[k]);Object.assign(OP,old.op)}
 });
})();
