/* ==========================================================
   NATIVE FILE EXPORT
   Android JSON and PDF support
   Phase 10 - Step 10.3E
   ========================================================== */

(function(){

    'use strict';

    let exporting=false;

    function isNative(){

        const cap=window.Capacitor;

        return !!(
            cap&&
            typeof cap.isNativePlatform==='function'&&
            cap.isNativePlatform()
        );
    }

    function isBusy(){

        return exporting;
    }

    function binaryToBase64(bytes){

        return new Promise(function(resolve,reject){

            const reader=new FileReader();

            reader.onload=function(){

                const result=String(reader.result);

                const index=result.indexOf(',');

                if(index<0){

                    reject(new Error(
                        'Conversione file non riuscita'
                    ));

                    return;
                }

                resolve(result.slice(index+1));
            };

            reader.onerror=function(){

                reject(
                    reader.error||
                    new Error('Lettura file non riuscita')
                );
            };

            reader.onabort=function(){

                reject(new Error(
                    'Conversione annullata'
                ));
            };

            reader.readAsDataURL(
                new Blob([bytes])
            );
        });
    }

    function validateFilename(filename){

        if(typeof filename!=='string'||
           !filename||
           /[\\/\x00-\x1f]/.test(filename)||
           !/\.(json|pdf)$/i.test(filename)){

            throw new Error(
                'Nome file non valido'
            );
        }
    }

    function uniqueShareName(filename){

        const extension=filename.slice(
            filename.lastIndexOf('.')
        );

        const base=filename.slice(
            0,filename.lastIndexOf('.')
        );

        const suffix=Date.now().toString(36)+
            '-'+Math.random().toString(36).slice(2,8);

        return base+'-'+suffix+extension;
    }

    async function removeTemporary(fs,path){

        if(!fs||!path)return;

        try{

            await fs.deleteFile({

                path:path,
                directory:'CACHE'

            });

        }catch(err){

            console.warn(
                '[EXPORT-CACHE-CLEANUP]',err
            );
        }
    }

    async function save(filename,data){

        if(exporting){

            toast(
                'Esportazione già in corso'
            );

            return {
                ok:false,
                busy:true
            };
        }

        exporting=true;

        let fs=null;
        let temporaryPath=null;
        let keepTemporary=false;

        try{

            validateFilename(filename);

            const cap=window.Capacitor;

            if(!isNative()){

                throw new Error(
                    'Piattaforma non nativa'
                );
            }

            if(!cap.isPluginAvailable('Filesystem')||
               !cap.isPluginAvailable('Share')||
               !cap.isPluginAvailable('SaveDocument')){

                throw new Error(
                    'Plugin di esportazione non disponibili'
                );
            }

            fs=cap.Plugins.Filesystem;

            const share=cap.Plugins.Share;

            const saver=cap.Plugins.SaveDocument;

            const choice=await saver.choose();

            if(choice.action==='cancel'){

                return {
                    ok:false,
                    cancelled:true
                };
            }

            if(choice.action!=='save'&&
               choice.action!=='share'){

                throw new Error(
                    'Operazione di esportazione non valida'
                );
            }

            temporaryPath=choice.action==='share'?

                uniqueShareName(filename):

                filename;

            const options={

                path:temporaryPath,
                directory:'CACHE'
            };

            if(typeof data==='string'){

                if(!data.length){

                    throw new Error(
                        'Documento vuoto'
                    );
                }

                options.data=data;

                options.encoding='utf8';

            }else{

                options.data=
                    await binaryToBase64(data);

                if(!options.data){

                    throw new Error(
                        'Documento vuoto'
                    );
                }
            }

            const file=await fs.writeFile(options);

            if(!file||!file.uri){

                throw new Error(
                    'File temporaneo non disponibile'
                );
            }

            if(choice.action==='save'){

                const result=await saver.saveFile({

                    filename:temporaryPath,

                    mimeType:/\.pdf$/i.test(filename)?

                        'application/pdf':

                        'application/json'
                });

                if(result.saved){

                    toast(
                        'File salvato: '+filename
                    );

                    return {

                        ok:true,
                        saved:true

                    };
                }

                toast('Salvataggio annullato');

                return {

                    ok:false,
                    cancelled:true

                };
            }

            // Keep shared files available for receiving apps.

            keepTemporary=true;

            await share.share({

                title:filename,

                files:[file.uri],

                dialogTitle:'Esporta '+filename

            });

            return {

                ok:true,
                shareCompleted:true

            };

        }finally{

            try{

                if(temporaryPath&&!keepTemporary){

                    await removeTemporary(
                        fs,temporaryPath
                    );
                }

            }finally{

                exporting=false;
            }
        }
    }

    window.BCNativeExport=Object.freeze({

        isNative:isNative,

        isBusy:isBusy,

        save:save

    });

})();
