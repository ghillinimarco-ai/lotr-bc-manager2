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
/* ==========================================================
   VERIFIED IMAGE MIGRATION
   Phase 9 - Step 10B
   ========================================================== */

(function(){

    'use strict';

    let running=null;

    // Collect images from every army.
    function collectImages(){

        const images=[];

        function add(owner,key,path){

            if(!owner)return;

            const value=owner[key];

            if(typeof value==='string'&&value){

                images.push({
                    path:path,
                    source:value
                });
            }
        }

        DB.list.forEach(function(army,index){

            const d=army.data;

            if(!d)return;

            const root='army['+index+']';

            add(d,'logo',root+'.logo');
            add(d,'bg',root+'.bg');

            (d.h||[]).forEach(function(h,i){
                add(h,'img',root+'.h['+i+'].img');
            });

            (d.t||[]).forEach(function(t,i){
                add(t,'img',root+'.t['+i+'].img');
            });

            Object.entries(d.ex||{}).forEach(
                function(entry){

                    add(
                        entry[1],
                        'img',
                        root+'.ex.'+entry[0]+'.img'
                    );
                }
            );
        });

        return images;
    }

    // Convert Base64 without changing image quality.
    function decodeImage(source){

        const match=/^data:(image\/[a-z0-9.+-]+);base64,([\s\S]+)$/i
            .exec(source);

        if(!match){
            throw new Error('Formato immagine non supportato');
        }

        const mime=match[1].toLowerCase();
        const raw=atob(match[2]);
        const bytes=new Uint8Array(raw.length);

        for(let i=0;i<raw.length;i++){
            bytes[i]=raw.charCodeAt(i);
        }

        if(!bytes.length){
            throw new Error('Immagine vuota');
        }

        return new Blob([bytes],{type:mime});
    }

    // Identical content receives the same ID.
    async function imageId(blob){

        if(!window.crypto||!crypto.subtle){
            throw new Error('SHA-256 non disponibile');
        }

        const hash=await crypto.subtle.digest(
            'SHA-256',
            await blob.arrayBuffer()
        );

        const hex=Array.from(
            new Uint8Array(hash),
            function(b){
                return b.toString(16).padStart(2,'0');
            }
        ).join('');

        return 'img:'+blob.type+':'+hex;
    }

    // Verify size, MIME type and every byte.
    async function equalImages(a,b){

        if(!(a instanceof Blob)||
           !(b instanceof Blob)){
            return false;
        }

        if(a.size!==b.size||a.type!==b.type){
            return false;
        }

        const x=new Uint8Array(
            await a.arrayBuffer()
        );

        const y=new Uint8Array(
            await b.arrayBuffer()
        );

        for(let i=0;i<x.length;i++){

            if(x[i]!==y[i])return false;
        }

        return true;
    }

    async function migrate(){

        const storage=window.BCImageStorage;

        if(!storage){
            throw new Error('Image Storage Engine assente');
        }

        const images=collectImages();

        const report={
            ok:false,
            found:images.length,
            copied:0,
            reused:0,
            verified:0,
            failed:0,
            bytes:0,
            errors:[]
        };

        // Open the database before processing images.
        await storage.open();

        // Process sequentially to limit temporary memory.
        for(const item of images){

            try{

                const blob=decodeImage(item.source);
                const id=await imageId(blob);

                const existing=await storage.get(id);

                if(existing!==undefined){

                    if(!await equalImages(blob,existing)){
                        throw new Error(
                            'Immagine archiviata non corrispondente'
                        );
                    }

                    report.reused++;

                }else{

                    await storage.put(id,blob);

                    const saved=await storage.get(id);

                    if(!await equalImages(blob,saved)){
                        throw new Error(
                            'Verifica della copia fallita'
                        );
                    }

                    report.copied++;
                    report.bytes+=blob.size;
                }

                report.verified++;

            }catch(err){

                report.failed++;

                report.errors.push({
                    path:item.path,
                    message:String(
                        err&&err.message||err
                    )
                });
            }
        }

        report.ok=
            report.failed===0&&
            report.verified===report.found;

        console.info('[IMAGE-MIGRATION]',report);

        return report;
    }

    function run(){

        if(running)return running;

        running=migrate().finally(function(){
            running=null;
        });

        return running;
    }

    window.BCImageMigration=Object.freeze({
        run:run,

        inventory:function(){
            return collectImages().map(function(item){
                return {path:item.path};
            });
        }
    });

})();
