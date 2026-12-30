(()=>{if(!isGuest())return location.replace('feed.html');
const root=document.querySelector('#g'),items=all(),money=v=>'₦'+(+v).toLocaleString(),U=id=>`https://images.unsplash.com/photo-${id}?w=800&q=70&fit=crop`;
const I={search:'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4',heart:'M12 20l-7-7.500c-2-2-1.800-5 0-7a4.600 4.600 0 017 .7 4.600 4.600 0 017-.7c1.800 2 2 5 0 7z',x:'M6 6l12 12M18 6L6 18'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden=true><path d="${I[k]}"/></svg>`;
/* TODO backend: serve these from your ads table */
const ADS={sell:{tag:'Start selling',h:'Turn your room into a shop',p:'Create a free account to get started.',cta:'Create account',go:'welcome.html#email',img:'1553062407-98eeb64c6a62'},
deal:{tag:'Discounts',h:'This week’s price drops',p:'Grab them before they go.',cta:'See deals',filter:'Deals',img:'1542291026-7eec264c27ff'},
pro:{tag:'Premium',h:'Get seen first',p:'Sell more from ₦500 a week.',cta:'Join to upgrade',go:'welcome.html#email',img:'1505740420928-5e560c06d30e'},
partner:{tag:'Partnership',h:'Your brand on campus',p:'Space reserved for our partners.',cta:'Become a partner',note:'Partner sign-up opens soon.',img:'1522202176988-66273c2fd55f'}};
const ad=(k,cls='')=>{const a=ADS[k];return `<button type=button class="ad ${cls}" data-ad=${k} style="background-image:linear-gradient(#0002,#000d),url('${U(a.img)}')"><em>${a.tag}</em><b>${a.h}</b><span>${a.p}</span><u>${a.cta}</u></button>`};
const card=l=>`<article><a href="listing.html?id=${+l.id}"><figure><img src="${esc(l.img)}" alt="" loading=lazy>${l.ad?'<em>Sponsored</em>':''}</figure><b>${esc(l.t)}</b><strong>${money(l.p)}</strong><small>${esc(l.at||l.by)}</small></a><button type=button class=like aria-label="Save ${esc(l.t)}">${ic('heart')}</button></article>`;
root.innerHTML=`<header><div><h1>Wisp</h1><a class=join href=welcome.html#email>Sign up</a></div><label class=search>${ic('search')}<input type=search id=q placeholder="Search food, sneakers, haircuts" aria-label=Search></label><nav id=c>${['All','Deals',...CATS,...Object.keys(SUB)].map((c,i)=>`<button type=button aria-pressed=${!i}>${c}</button>`).join('')}</nav></header>
<section id=top><div class=slider>${['sell','deal','pro','partner'].map(k=>ad(k)).join('')}</div><div class=dots>${'<i></i>'.repeat(4)}</div></section><p id=count role=status></p><main></main>`;
const q=root.querySelector('#q'),main=root.querySelector('main'),top=root.querySelector('#top'),sl=root.querySelector('.slider');
let cat='All',shown=12;
const list=()=>{const t=q.value.trim().toLowerCase();return items.filter(l=>(cat=='All'||(cat=='Deals'?l.was:inCat(l,cat)))&&(l.t+' '+l.c+' '+l.by).toLowerCase().includes(t))};
const draw=()=>{const r=list(),plain=cat=='All'&&!q.value.trim(),between=['deal','pro','sell','partner'];top.hidden=!plain;
 root.querySelector('#count').textContent=plain?'':r.length+(r.length==1?' result':' results');
 let h='';r.slice(0,shown).forEach((l,i)=>{h+=card(l);if(plain&&i%6==5)h+=ad(between[(i/6|0)%4],'wide')});
 main.innerHTML=h||'<div class=empty><h2>Nothing found</h2><p>Try another word or category.</p></div>'};
const sheet=(h,p,cta,go)=>{const d=document.createElement('dialog');d.className='sheet';d.innerHTML=`<button type=button class=close aria-label=Close>${ic('x')}</button><h2>${h}</h2><p>${p}</p>${go?`<a href="${go}">${cta}</a>`:''}`;document.body.append(d);d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>e.target==d&&d.close();d.onclose=()=>d.remove();d.showModal()};
q.oninput=()=>{shown=12;draw()};
root.onclick=e=>{const c=e.target.closest('#c button'),a=e.target.closest('[data-ad]');
 if(c){root.querySelectorAll('#c button').forEach(b=>b.setAttribute('aria-pressed',b==c));cat=c.textContent;shown=12;draw();return scrollTo(0,0)}
 if(a){const x=ADS[a.dataset.ad];if(x.go)return location.href=x.go;if(x.filter)return[...root.querySelectorAll('#c button')].find(b=>b.textContent==x.filter).click();return sheet(x.h,x.note)}
 if(e.target.closest('.like'))sheet('Save it for later','Create a free account to keep the things you like.','Create account','welcome.html#email')};
draw();
new IntersectionObserver(([e])=>{if(e.isIntersecting&&shown<list().length){shown+=12;draw()}},{rootMargin:'400px'}).observe(document.body.appendChild(document.createElement('div')));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let touched=0;
const dots=()=>{const n=Math.round(sl.scrollLeft/(sl.firstElementChild.offsetWidth+12));root.querySelectorAll('.dots i').forEach((d,i)=>d.classList.toggle('on',i==n))};
sl.onscroll=dots;sl.onpointerdown=()=>touched=Date.now();dots();
if(!still)setInterval(()=>{if(Date.now()-touched<8000||top.hidden||document.hidden)return;const end=sl.scrollLeft+sl.clientWidth>=sl.scrollWidth-8;sl.scrollTo({left:end?0:sl.scrollLeft+sl.firstElementChild.offsetWidth+12,behavior:'smooth'})},4500);
/* centred poster pop-up: once per visit, a different design each time, never while typing */
const P=[{k:'sell',small:'Got things you don’t use?',big:'Sell them',p:'Open your campus shop with a free account.',cta:'Start selling',go:'welcome.html#email',pics:['1542291026-7eec264c27ff','1505740420928-5e560c06d30e','1548036328-c9fa89d128fa']},
{k:'deal',small:'Price drops up to',big:Math.max(0,...items.filter(l=>l.was).map(off))+'% off',p:'Fresh discounts from students near you.',cta:'Shop the deals',pics:items.filter(l=>l.was).slice(0,3).map(l=>l.img)},
{k:'pro',small:'Premium',big:'Be seen first',p:'Put your listing on top from ₦500 a week.',cta:'Join to upgrade',go:'welcome.html#email',pics:['1546868871-7041f2a55e12','1517336714731-489689fd1ca8','1521572163474-6864f9cf17ab']}];
const poster=()=>{if(sessionStorage.getItem('popped'))return;if(document.hidden||document.activeElement==q||document.querySelector('dialog[open]'))return setTimeout(poster,4000);
 sessionStorage.setItem('popped',1);const n=+localStorage.getItem('poster')||0;localStorage.setItem('poster',n+1);
 let a=P[n%P.length];if(a.k=='deal'&&!a.pics.length)a=P[0];
 const d=document.createElement('dialog');d.className='poster '+a.k;d.setAttribute('aria-label',a.big);
 d.innerHTML=`<div class=art><div class=shots>${a.pics.map(x=>`<i style="background-image:url('${esc(x.startsWith('http')||x.includes('/')||x.startsWith('data:')?x:U(x))}')"></i>`).join('')}</div><small>${a.small}</small><h2>${a.big}</h2><p>${a.p}</p><button type=button class=act>${a.cta}</button></div><button type=button class=shut aria-label="Close ad">${ic('x')}</button>`;
 document.body.append(d);const shut=()=>{d.close();d.remove()};d.querySelector('.shut').onclick=shut;d.onclick=e=>e.target==d&&shut();d.oncancel=shut;
 d.querySelector('.act').onclick=()=>{if(a.go)return location.href=a.go;shut();[...root.querySelectorAll('#c button')].find(b=>b.textContent=='Deals').click()};d.showModal()};
setTimeout(poster,6000);
})();
