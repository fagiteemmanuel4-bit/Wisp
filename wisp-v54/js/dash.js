function dash(onlyAds){
const G=[['Food','Fashion','Gadgets'],['Services'],['Resources'],['Housing']],tab=+new URLSearchParams(location.search).get('t')||0,add=['item','service','resource','house'][tab];
const draw=()=>{const ids=get('posts',[]).map(p=>p.id),v=get('views',{}),camp=get('campaigns',{});
const list=all().filter(l=>ids.includes(l.id)&&(onlyAds?l.ad:G[tab].includes(l.c))).sort((a,b)=>(v[b.id]||0)-(v[a.id]||0));
$('#dash').innerHTML=list.map(l=>`<article><a href="listing.html?id=${l.id}"><img src="${esc(l.img)}" alt=""><span><b>${esc(l.t)}</b><small>₦${(+l.p).toLocaleString()} · ${v[l.id]||0} clicks</small>${onlyAds&&camp[l.id]?`<small>Reach ${camp[l.id].reach.toLocaleString()}, ${camp[l.id].unis.length} campus(es)</small>`:''}</span></a><footer><span class="${l.ad?'live-ad':''}">${l.ad?'Sponsored':'Not sponsored'}</span>${l.ad?`<button data-stop=${l.id}>Stop</button>`:`<a href="promote.html?id=${l.id}">Sponsor</a>`}<button data-sold=${l.id}>${get('sold',[]).includes(l.id)?'Sold · undo':'Mark as sold'}</button><button data-del=${l.id}>Delete</button></footer></article>`).join('')||`<div class=empty><p>${onlyAds?'Nothing is sponsored yet.':'Nothing here yet.'}</p><a href="${onlyAds?'promote.html':(add=='house'?'house.html':'post.html?t='+add)}">${onlyAds?'Promote a listing':'Add one'}</a></div>`};
$('#dash').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.stop){set('boost',get('boost',[]).filter(x=>x!=d.stop));toast('Sponsorship stopped.')}
if(d.sold){const s=get('sold',[]),i=+d.sold;set('sold',s.includes(i)?s.filter(x=>x!=i):[...s,i])}
if(d.del){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='Tap again to delete';return}set('posts',get('posts',[]).filter(x=>x.id!=d.del));toast('Listing deleted.')}
draw()};
addEventListener('pageshow',draw);draw()}
