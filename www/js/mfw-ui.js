try{

    document.addEventListener('click',function(e){

        var t=e.target&&e.target.closest?
            e.target.closest('[data-mfw]'):null;

        if(!t)return;

        var p=t.getAttribute('data-mfw').split('.');
        var h=S.h[+p[0]];

        if(!h)return;

        var j=+p[1];
        var previous=h.mfw[j];

        var next=Math.max(
            0,
            (+previous||0)+(+p[2])
        );

        // Skip operations when the stored value is unchanged.
        if(!window.__tutOpen&&
           Number.isFinite(next)&&
           previous===next){
            return;
        }

        h.mfw[j]=next;

        // render() already saves the database.
        render();

    });

}catch(e){
    console.error('[MFW-UI]',e);
}
