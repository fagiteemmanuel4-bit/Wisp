(()=>{const dress=()=>document.querySelectorAll('a.rocket').forEach(a=>a.innerHTML='<img src="img/rocket.png" alt="">');dress();
addEventListener('click',e=>e.target.closest('a.rocket')?.querySelector('img')?.animate([{translate:'0 0'},{translate:'0 6px',offset:.3},{translate:'0 -60px'}],{duration:420,easing:'ease-in',fill:'forwards'}),true);
addEventListener('pageshow',e=>{if(e.persisted)dress()})})();
