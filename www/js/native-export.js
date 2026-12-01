/* ==========================================================
   NATIVE FILE EXPORT
   Android JSON and PDF support
   ========================================================== */

(function(){

    'use strict';

    function isNative(){

        const cap=window.Capacitor;

        return !!(
            cap&&
            typeof cap.isNativePlatform==='function'&&
            cap.isNativePlatform()
        );
    }

    function binaryToBase64(bytes){

        return new Promise(function(resolve,reject){

            const reader=new FileReader();

            reader.onload=function(){

                resolve(
                    String(reader.result).split(',')[1]
                );
            };

            reader.onerror=function(){
                reject(reader.error);
            };

            reader.onabort=function(){
                reject(new Error('Conversione annullata'));
            };

            reader.readAsDataURL(
                new Blob([bytes])
            );
        });
    }

let exporting=false;

async function save(filename,data){

    if(exporting)return;

    exporting=true;

    try{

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

        const fs=cap.Plugins.Filesystem;
        const share=cap.Plugins.Share;
        const saver=cap.Plugins.SaveDocument;

        const choice=await saver.choose();

        if(choice.action==='cancel')return;

        const options={

            path:filename,

            directory:'CACHE'
        };

        if(typeof data==='string'){

            options.data=data;
            options.encoding='utf8';

        }else{

            options.data=await binaryToBase64(data);
        }

        const file=await fs.writeFile(options);

        if(!file.uri){

            throw new Error(
                'File temporaneo non disponibile'
            );
        }

        if(choice.action==='save'){

            const result=await saver.saveFile({

                filename:filename,

                mimeType:filename.endsWith('.pdf')?

                    'application/pdf':

                    'application/json'
            });

            if(result.saved){

                toast('File salvato: '+filename);

            }else{

                toast('Salvataggio annullato');
            }

        }else if(choice.action==='share'){

            await share.share({

                title:filename,

                files:[file.uri],

                dialogTitle:'Esporta '+filename
            });
        }

    }finally{

        exporting=false;
    }
}

    window.BCNativeExport=Object.freeze({

        isNative:isNative,

        save:save
    });

})();
