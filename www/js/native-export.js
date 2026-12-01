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

    async function save(filename,data){

        const cap=window.Capacitor;

        if(!isNative()){
            throw new Error('Piattaforma non nativa');
        }

        if(!cap.isPluginAvailable('Filesystem')||
           !cap.isPluginAvailable('Share')){

            throw new Error(
                'Plugin di esportazione non installati'
            );
        }

        const fs=cap.Plugins.Filesystem;
        const share=cap.Plugins.Share;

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
                'File nativo non disponibile'
            );
        }

        await share.share({

            title:filename,

            files:[file.uri],

            dialogTitle:'Esporta '+filename
        });
    }

    window.BCNativeExport=Object.freeze({

        isNative:isNative,

        save:save
    });

})();
