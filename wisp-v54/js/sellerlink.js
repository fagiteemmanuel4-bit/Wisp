/* tap the seller box on a listing to open their profile */
(()=>{const l=all().find(x=>x.id==new URLSearchParams(location.search).get('id')),s=document.querySelector('section.seller');if(!l||!s)return;
s.style.cursor='pointer';s.setAttribute('role','link');s.tabIndex=0;s.insertAdjacentHTML('beforeend','<span style="margin-left:auto;font-weight:700">View profile ›</span>');
const go=e=>{if(e.target.closest('a,button'))return;location.href='seller.html?u='+encodeURIComponent(l.by)+'&c='+encodeURIComponent(l.u)};s.onclick=go;s.onkeydown=e=>e.key=='Enter'&&go(e)})();
