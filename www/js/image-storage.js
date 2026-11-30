/* ==========================================================
   IMAGE STORAGE ENGINE
   Phase 9 - Step 10A
   ========================================================== */

(function(){

    'use strict';

    const DB_NAME='lotr-bc-images';
    const DB_VERSION=1;
    const STORE='images';

    let opening=null;

    function open(){

        if(opening)return opening;

        opening=new Promise(function(resolve,reject){

            if(!window.indexedDB){
                reject(new Error('IndexedDB non disponibile'));
                return;
            }

            const req=indexedDB.open(DB_NAME,DB_VERSION);

            req.onupgradeneeded=function(){

                const db=req.result;

                if(!db.objectStoreNames.contains(STORE)){
                    db.createObjectStore(STORE);
                }
            };

            req.onsuccess=function(){

                const db=req.result;

                db.onversionchange=function(){
                    db.close();
                    opening=null;
                };

                resolve(db);
            };

            req.onerror=function(){
                reject(req.error);
            };

            req.onblocked=function(){
                console.warn('[IMAGE-STORAGE] Database bloccato');
            };
        });

        opening=opening.catch(function(err){
            opening=null;
            throw err;
        });

        return opening;
    }

    async function transaction(mode,operation){

        const db=await open();

        return new Promise(function(resolve,reject){

            let result;
            let tx;

            try{

                tx=db.transaction(STORE,mode);

                const store=tx.objectStore(STORE);
                const req=operation(store);

                req.onsuccess=function(){
                    result=req.result;
                };

                tx.oncomplete=function(){
                    resolve(result);
                };

                tx.onerror=function(){
                    reject(tx.error||req.error);
                };

                tx.onabort=function(){
                    reject(tx.error||
                        new Error('Transazione annullata'));
                };

            }catch(err){
                reject(err);
            }
        });
    }

    async function put(id,blob){

        if(typeof id!=='string'||!id){
            throw new Error('ID immagine non valido');
        }

        if(!(blob instanceof Blob)||
           !/^image\//i.test(blob.type)){

            throw new Error('Immagine non valida');
        }

        await transaction('readwrite',function(store){
            return store.put(blob,id);
        });

        return id;
    }

    async function get(id){

        return transaction('readonly',function(store){
            return store.get(id);
        });
    }

    async function remove(id){

        await transaction('readwrite',function(store){
            return store.delete(id);
        });
    }

    async function keys(){

        return transaction('readonly',function(store){
            return store.getAllKeys();
        });
    }

    async function count(){

        return transaction('readonly',function(store){
            return store.count();
        });
    }

    async function close(){

        const pending=opening;

        if(!pending)return;

        try{

            const db=await pending;
            db.close();

        }finally{
            if(opening===pending)opening=null;
        }
    }

    async function selfTest(){

        const id='test-'+Date.now()+'-'+
            Math.random().toString(36).slice(2);

        const png=
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwC'+
            'AAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=';

        const bytes=Uint8Array.from(
            atob(png),
            function(c){return c.charCodeAt(0);}
        );

        const original=new Blob(
            [bytes],
            {type:'image/png'}
        );

        try{

            await put(id,original);

            const saved=await get(id);

            if(!(saved instanceof Blob)||
               saved.size!==original.size||
               saved.type!==original.type){

                throw new Error('Verifica immagine fallita');
            }

            const data=new Uint8Array(
                await saved.arrayBuffer()
            );

            if(!bytes.every(function(v,i){
                return v===data[i];
            })){
                throw new Error('Contenuto immagine differente');
            }

            await remove(id);

            if(await get(id)!==undefined){
                throw new Error('Eliminazione non riuscita');
            }

            return {
                ok:true,
                database:DB_NAME,
                store:STORE,
                message:'Image storage test superato'
            };

        }finally{
            try{await remove(id);}catch(e){}
        }
    }

    window.BCImageStorage=Object.freeze({
        open:open,
        put:put,
        get:get,
        remove:remove,
        keys:keys,
        count:count,
        close:close,
        selfTest:selfTest
    });

})();
