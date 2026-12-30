(f=>document.readyState=='loading'?addEventListener('DOMContentLoaded',f):f())(()=>{
/* resource card style */
const mark=()=>{if(typeof get!='function')return;const p=get('posts',[]);document.querySelectorAll('a.tile:not(.res)').forEach(a=>{if(p.some(l=>l.c=='Resources'&&a.getAttribute('href')=='listing.html?id='+l.id))a.classList.add('res')})};
mark();new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});
/* campus ad: signed-in and browse-only users, once per visit */
if(!/\/(home|browse|feed)(\.html)?$/.test(location.pathname)||sessionStorage.getItem('ad'))return;
const img=new Image();img.alt='Wisp. Campus deals only on Wisp. Buy. Sell. Connect.';img.style.cssText='display:block;max-width:min(88vw,390px);max-height:82dvh;border-radius:24px';
img.onload=()=>{const d=document.createElement('dialog'),x=document.createElement('button');
d.style.cssText='margin:auto;padding:0;border:0;background:none;overflow:visible;box-shadow:none';
x.textContent='✕';x.setAttribute('aria-label','Close ad');x.style.cssText='position:absolute;top:10px;right:10px;width:40px;height:40px;border:0;border-radius:50%;background:#ffffffcc;color:#111';
x.onclick=()=>d.close();d.onclose=()=>d.remove();d.append(img,x);document.body.append(d);d.showModal();sessionStorage.setItem('ad','1')};
img.src='img/campus-ad.jpg';
});
