/* offline, loading, error states and account controls */
(()=>{const add=h=>document.body.insertAdjacentHTML('beforeend',h),page=location.pathname.split('/').pop();
add('<div id=net role=status hidden></div><div id=bar></div>');
const N=$('#net'),net=()=>{const off=!navigator.onLine;N.hidden=!off;N.textContent='You’re offline. Showing what’s saved on this phone.'};
addEventListener('online',net);addEventListener('offline',net);net();
const busy=v=>$('#bar').classList.toggle('on',v);
addEventListener('click',e=>{const a=e.target.closest('a[href*=".html"]');if(a&&!e.defaultPrevented&&!e.target.closest('button'))busy(true)});addEventListener('pageshow',()=>busy(false));
const img=i=>{if(i.complete)return;i.classList.add('skel');i.addEventListener('load',()=>i.classList.remove('skel'),{once:true})};
document.querySelectorAll('img').forEach(img);
new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType!=1)return;if(n.tagName=='IMG')img(n);n.querySelectorAll('img').forEach(img)}))).observe(document.body,{childList:true,subtree:true});
addEventListener('error',e=>{if(e.target.tagName=='IMG'){e.target.classList.remove('skel');e.target.classList.add('broken')}else if(e.message&&!$('#oops'))add('<div id=oops role=alert>Something went wrong.<button type=button onclick="location.reload()">Reload</button></div>')},true);
/* guests: no saving, contacting, booking, blocking or reporting */
if(isGuest()&&/^(listing|home)\.html$/.test(page)){document.querySelectorAll('a[href="feed.html"]').forEach(a=>a.href='browse.html');
 addEventListener('click',e=>{const t=e.target.closest('#go,#call,#book,#fav,#cmp,button.heart,button.chat,.buy button,.block,a[href^="report"]');if(t){e.preventDefault();e.stopImmediatePropagation();location.href='welcome.html#email'}},true)}
/* backend hand-off: load($('#g'),()=>api.listings(),rows=>...) */
window.load=async(box,get,draw)=>{box.innerHTML='<div class="skel row"></div>'.repeat(4);try{draw(await get())}catch{box.innerHTML='<div class=empty><h2>Couldn’t load this</h2><p>Check your connection and try again.</p><button type=button class=k>Try again</button></div>';box.querySelector('button').onclick=()=>load(box,get,draw)}};

const confirmIt=(title,text,label,yes)=>{const d=document.createElement('dialog');d.className='ask';d.innerHTML=`<h2>${title}</h2><p>${text}</p><button type=button class="k danger">${label}</button><button type=button>Cancel</button>`;const[a,b]=d.querySelectorAll('button');a.onclick=()=>{d.remove();yes()};b.onclick=()=>d.remove();d.oncancel=()=>d.remove();add('');document.body.append(d);d.showModal()};window.confirmIt=confirmIt;
if(page=='listing.html'){const l=all().find(x=>x.id==new URLSearchParams(location.search).get('id'));
 if(l&&!isGuest()&&!get('posts',[]).some(p=>p.id==l.id)){const box=$('#d');
  if(get('sold',[]).includes(l.id))box.insertAdjacentHTML('afterbegin','<p class=soldtag>This item has been sold</p>');
  const b=document.createElement('button');b.type='button';b.className='block';
  const off=()=>get('blocked',[]).includes(l.by),label=()=>b.textContent=(off()?'Unblock ':'Block ')+l.by;label();
  const safe=box.querySelector('a[href="report.html"]').closest('section');
  b.onclick=()=>{if(off()){set('blocked',get('blocked',[]).filter(x=>x!=l.by));return label()}confirmIt(`Block ${esc(l.by)}?`,'You won’t see their listings any more.','Block',()=>{set('blocked',[...get('blocked',[]),l.by]);location.href='feed.html'})};safe.append(b)}}
if(page=='me.html'){const m=document.createElement('div');m.className='menu acct';
 const draw=()=>{m.innerHTML=`<button type=button class=sw role=switch aria-checked=${theme.dark()}><svg viewBox="0 0 24 24"><path d="M20 14A8 8 0 019.500 4 8 8 0 1020 14z"/></svg>Dark mode<i></i></button>`+get('blocked',[]).map(n=>`<button type=button data-u="${esc(n)}">Unblock ${esc(n)}</button>`).join('')+'<button type=button class=del>Delete account</button>'};draw();
 m.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('sw')){theme.set(!theme.dark());return b.setAttribute('aria-checked',theme.dark())}if(b.dataset.u){set('blocked',get('blocked',[]).filter(x=>x!=b.dataset.u));return draw()}
  confirmIt('Delete your account?','Your profile, listings and saved items on this phone will be erased. This can’t be undone.','Delete account',()=>{/* TODO backend: delete server account first, clear only on success */const t=localStorage.getItem('theme');localStorage.clear();sessionStorage.clear();if(t)localStorage.setItem('theme',t);location.replace('welcome.html')})};
 $('main').append(m)}
})();
