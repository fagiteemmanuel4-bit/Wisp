(()=>{const fill=r=>r.style.setProperty('--f',(r.value-r.min)/(r.max-r.min)*100+'%'),all_=()=>document.querySelectorAll('input[type=range]').forEach(fill);
addEventListener('input',e=>e.target.type=='range'&&fill(e.target));new MutationObserver(all_).observe(document.body,{childList:true,subtree:true});all_()})();
