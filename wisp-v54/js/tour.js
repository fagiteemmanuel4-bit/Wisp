(()=>{const page=location.pathname.split('/').pop();
/* transport: coming soon, found through search */
const soon=()=>sheet('<div class=road><i></i><span>🛺</span></div><h2>Transportation is coming soon</h2><p>Book a keke, shuttle or a seat home, and talk to verified ride providers, all inside Campus.</p><button type=button class=k onclick="this.closest(\'dialog\').shut()">Got it</button>');
addEventListener('input',e=>{const q=e.target;if(!q.matches('.sbar input,#q'))return;const grid=q.id=='q'?$('#g'):$('.finder .grid');grid.querySelector('.ride')?.remove();
if(!/^(trans|ride|keke|bus\b|cab|taxi|okada|shuttle)/i.test(q.value.trim()))return;
[...grid.childNodes].forEach(n=>/^No (results|match)/.test(n.textContent)&&n.remove());if(q.id=='q')$('#k').textContent='';
const b=document.createElement('button');b.type='button';b.className='ride';b.innerHTML='<span>🛺</span><div><b>Transportation</b><small>Rides around campus and home</small></div><em>Coming soon</em>';b.onclick=soon;grid.prepend(b)});
/* guided tour: moves a pointer, opens pages and explains them */
if(page=='me.html'){document.querySelector('a[href="sponsored.html"]')?.insertAdjacentHTML('beforebegin','<a href="feed.html?tour=1"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM10 8l6 4-6 4z"/></svg>Take the tour<span>›</span></a>')}
const tab=h=>`nav.tab a[href="${h}"]`;
/* p: page, s: spotlight, h: title, t: text, tap: press it, type: typed text, pull: swipe hint */
const S=[
{p:'feed.html',h:'Welcome to Campus',t:'Buy, sell and find a room on your campus. Sit back while I show you around.'},
{p:'feed.html',s:'#s',h:'Featured offers',t:'Sponsored listings slide here. Tap one to open it.'},
{p:'feed.html',s:'#c [data-c="Food"]',h:'Categories',t:'Watch: I’ll tap Food, and the feed changes to food only.',tap:1},
{p:'feed.html',s:'#g .tile, #g .pc',h:'Listings',t:'Tap the heart to save, the chat bubble to contact the seller, or the card for details.'},
{p:'listing.html?id=1',h:'Inside a listing',t:'Photos, price, description and seller are all on this page. Let’s scroll.',scroll:1},
{p:'search.html',s:'#q',h:'Search',t:'Type what you need. I’ll try “burger”.',type:'burger'},
{p:'search.html',s:'#c',h:'Filter and sort',t:'Narrow by category, or sort by price with the button beside it.'},
{p:'search.html',s:'#g .ride',h:'Transportation',t:'Rides are coming soon. Searching “transport” shows the card.',type:'transport',into:'#q'},
{p:'saved.html',h:'Saved',t:'Everything you heart waits here.'},
{p:'notifications.html',h:'Notifications',t:'Updates about your campus and your listings.'},
{p:'me.html',s:'label[aria-label="Upload profile photo"]',h:'Your profile',t:'Add your photo here. “Edit profile” changes your details.'},
{p:'me.html',s:'.menu',h:'Your things',t:'Your products, services, resources, housing and sponsored listings.'},
{p:'mine.html?t=0',h:'My products',t:'Manage what you’ve posted from here.'},
{p:'sponsored.html',h:'Sponsored',t:'Promote a listing and follow how it performs.'},
{p:'subscribe.html',s:'button.cta',h:'Selling plans',t:'Sellers verify they are students, pick a plan, then post. I won’t charge or submit anything.'},
{p:'help.html',s:'.row18',h:'Help and safety',t:'Report a problem here. Meet in a busy place and check items before paying.'},
{p:'feed.html',s:'a.rocket,'+tab('post.html'),h:'Start selling',t:'When you’re ready, tap here to post.'},
{p:'feed.html',h:'You’re all set',t:'Drag the home screen down to refresh. Replay this tour any time from your profile.',pull:1}];

const KEY='tourAt',ss=sessionStorage;
if(location.search.includes('tour=1')){ss.setItem(KEY,0);ss.removeItem('tourHop');history.replaceState(history.state,'',page)}
else if(ss.getItem(KEY)===null&&page=='feed.html'&&!get('toured',0))ss.setItem(KEY,0);
if(ss.getItem(KEY)===null)return;

let i=+ss.getItem(KEY),timer,run=0,auto=ss.getItem('tourAuto')=='1';
const wait=ms=>new Promise(r=>setTimeout(r,ms)),file=p=>p.split('?')[0];
const d=document.createElement('dialog');d.className='tour';d.setAttribute('aria-label','App tour');
d.innerHTML='<div class=spot></div><div class=hand hidden></div><div class=tip aria-live=polite><div class=finger hidden></div><small></small><h2></h2><p></p><div class=bar><i></i></div><footer><button type=button class=skip>End tour</button><button type=button class=play></button><button type=button class=prev>Back</button><button type=button class="k next">Next</button></footer></div>';
const q=s=>d.querySelector(s),spot=q('.spot'),tip=q('.tip'),hand=q('.hand');
const find=s=>s?[...document.querySelectorAll(s)].find(e=>e.getClientRects().length):null;
const place=()=>{const el=find(S[i].s),H=innerHeight;
 const r=el?el.getBoundingClientRect():null,top=r?Math.max(8,r.top-6):H/2,h=r?Math.min(r.height+12,H*.42):0;
 Object.assign(spot.style,{left:(r?r.left-6:innerWidth/2)+'px',top:top+'px',width:(r?r.width+12:0)+'px',height:h+'px'});
 const th=tip.offsetHeight;tip.style.top=(!r?H-th-24:top+h+14+th<H?top+h+14:Math.max(12,top-th-14))+'px'};
const point=async el=>{const r=el.getBoundingClientRect();hand.hidden=false;
 hand.style.translate=`${r.left+r.width/2}px ${r.top+r.height/2}px`;await wait(650);
 hand.classList.add('press');await wait(280);hand.classList.remove('press')};
const end=()=>{clearTimeout(timer);run++;set('toured',1);ss.removeItem(KEY);ss.removeItem('tourHop');d.close();d.remove();if(page!='feed.html')location.href='feed.html';else scrollTo(0,0)};
const schedule=()=>{clearTimeout(timer);if(auto&&i<S.length-1)timer=setTimeout(()=>move(1),4500)};
const label=()=>{q('.play').textContent=auto?'Pause':'Auto play'};

async function show(){const id=++run,st=S[i];clearTimeout(timer);ss.setItem(KEY,i);
 if(file(st.p)!=page){
  /* a page that redirects away is skipped, so the tour can't loop */
  if(ss.getItem('tourHop')==i){ss.removeItem('tourHop');return move(1)}
  const link=find(`a[href="${st.p}"]`);if(link){await point(link);if(id!=run)return}
  ss.setItem('tourHop',i);location.href=st.p;return}
 ss.removeItem('tourHop');hand.hidden=true;
 q('small').textContent=`${i+1} of ${S.length}`;q('h2').textContent=st.h;q('p').textContent=st.t;
 q('.bar i').style.width=(i+1)/S.length*100+'%';q('.finger').hidden=!st.pull;
 q('.prev').disabled=!i;q('.next').textContent=i==S.length-1?'Get started':'Next';label();
 scrollTo(0,0);
 let el=find(st.s);if(el&&!el.closest('nav'))el.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
 place();
 if(st.type){const box=find(st.into||st.s);if(box){await point(box);
  for(let n=1;n<=st.type.length;n++){if(id!=run)return;box.value=st.type.slice(0,n);box.dispatchEvent(new Event('input',{bubbles:true}));await wait(90)}
  await wait(200);if(id!=run)return;place()}}
 if(st.tap&&el){await point(el);if(id!=run)return;el.click();await wait(300);place()}
 if(st.scroll){await wait(900);if(id!=run)return;scrollTo({top:innerHeight*.6,behavior:'smooth'})}
 if(id==run)schedule()}
function move(n){const next=i+n;if(next>=S.length)return end();i=Math.max(0,next);show()}

q('.skip').onclick=end;q('.next').onclick=()=>move(1);q('.prev').onclick=()=>move(-1);
q('.play').onclick=()=>{auto=!auto;ss.setItem('tourAuto',auto?'1':'0');label();schedule()};
d.oncancel=e=>{e.preventDefault();end()};
addEventListener('resize',()=>d.open&&place());addEventListener('scroll',()=>d.open&&place(),{passive:true});
setTimeout(()=>{document.body.append(d);d.showModal();show()},600)})();
