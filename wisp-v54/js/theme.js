(()=>{const h=document.documentElement,q=matchMedia('(prefers-color-scheme:dark)');
window.theme={dark:()=>localStorage.getItem('theme')=='dark',set:d=>{localStorage.setItem('theme',d?'dark':'light');paint()}};
const paint=()=>{const d=theme.dark();h.classList.toggle('dark',d);let m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.append(m)}m.content=d?'#0f0f12':'#ffffff'};paint();addEventListener('pageshow',paint);
/* every page gets the contrast fixes, loaded after all other stylesheets */
addEventListener('DOMContentLoaded',()=>{const f='css/theme-contrast-fixes.css';document.body.append(document.querySelector(`link[href="${f}"]`)||Object.assign(document.createElement('link'),{rel:'stylesheet',href:f}))});
if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});})();

/* guests (no account, or signed out) may only browse and view listings. TODO backend: enforce the same on the server. */
window.isGuest=()=>!localStorage.getItem('me')||localStorage.getItem('signedOut')=='1';
(()=>{const page=location.pathname.split('/').pop()||'index.html';
if(isGuest()&&!/^(index|welcome|browse|listing|home)\.html$/.test(page))location.replace(page=='feed.html'||page=='search.html'?'browse.html':'welcome.html');
addEventListener('click',e=>{if(e.target.closest('a[href="welcome.html"]')){localStorage.setItem('signedOut','1');fetch('/api/auth/sign-out',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',keepalive:true}).catch(()=>{})}},true)})();

addEventListener('DOMContentLoaded',()=>setTimeout(()=>{
document.body.append(Object.assign(document.createElement('link'),{rel:'stylesheet',href:'css/glass.css'}));
for(const src of ['js/ads.js',...(/\/post(\.html)?$/.test(location.pathname)?['js/compose.js']:[])])document.body.append(Object.assign(document.createElement('script'),{src}));
}));
