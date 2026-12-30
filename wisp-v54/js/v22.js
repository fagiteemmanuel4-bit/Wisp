/* Public key only. Never put the secret key in this app. */
const FLW_KEY='FLWPUBK_TEST-886c1d089ef237886fc89bf1bfaa2e4d-X',PRICE={Weekly:500,Monthly:1500,Yearly:15000};
const loader=on=>{$('.load22')?.remove();if(on)document.body.insertAdjacentHTML('beforeend','<div class=load22 role=status aria-label=Loading><i></i></div>')};
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
const withEmail=next=>{if(me.email)return next();const d=sheet('<h2>Your email</h2><input type=email id=em placeholder="you@example.com"><button class=k id=go22>Continue</button>');d.querySelector('#go22').onclick=()=>{const v=d.querySelector('#em').value.trim();if(!/^\S+@\S+\.\S+$/.test(v))return toast('Enter a valid email.');me.email=v;set('me',me);d.shut();next()}};
async function pay(amount,done,plan){loader(1);try{if(!window.FlutterwaveCheckout)await script('https://checkout.flutterwave.com/v3.js')}catch{loader();return toast('No connection. Try again.')}
loader();withEmail(()=>{const ref='cm-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),m=window.FlutterwaveCheckout({public_key:FLW_KEY,tx_ref:ref,amount,currency:'NGN',payment_options:'card',customer:{email:me.email,name:me.name||'Student'},customizations:{title:'Campus'},
callback:r=>{m?.close();loader();['successful','completed'].includes(r.status)&&r.tx_ref==ref&&r.amount>=amount?done():toast('Payment was not completed.')},onclose:()=>loader()})})}
const win=plan=>{set('sub',plan);document.body.insertAdjacentHTML('beforeend',`<div class=win><svg viewBox="0 0 64 64" fill=none><circle cx=32 cy=32 r=30 fill="#16a34a"/><path d="M18 33l10 10 19-21" stroke="#fff" stroke-width=6 stroke-linecap=round /></svg><h2>You’re subscribed</h2><p>${esc(plan)} plan is active. Your green check is on.</p><button class=k onclick="go('feed')">Start posting</button></div>`)};
const checkoutPlan=p=>pay(PRICE[p],()=>win(p),p);
function subscribe(p){get('verified',0)?checkoutPlan(p):location.href='pass.html?plan='+p}
(async()=>{const page=location.pathname.split('/').pop(),q=new URLSearchParams(location.search),c=get('check',0);
if(page=='subscribe.html'&&PRICE[q.get('plan')]&&!get('sub',0)){history.replaceState(0,'','subscribe.html');subscribe(q.get('plan'))}
checkout=(amount,paid,done)=>pay(amount,()=>{paid();done()});
if(page=='payment.html')$('#ok').onclick=()=>pay(+get('plan','').split('₦')[1]?.replace(/\D/g,''),()=>{const b=get('promo',0);if(b){set('boost',[...new Set([...get('boost',[]),b])]);localStorage.removeItem('promo')}go('success')});
addEventListener('click',e=>{const a=e.target.closest('a.rocket');if(!a)return;e.preventDefault();const r=a.getBoundingClientRect(),at=`at ${r.x+32}px ${r.y+32}px`,w=document.createElement('div');w.className='wipe';document.body.append(w);w.animate([{clipPath:`circle(30px ${at})`},{clipPath:`circle(150% ${at})`}],{duration:450,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).onfinish=()=>location.href='subscribe.html'},true);
addEventListener('pageshow',()=>{$('.wipe')?.remove();loader()});
/* upload form: three steps */
if(!document.body.classList.contains('post')||!$('#m details'))return;const D=[...document.querySelectorAll('#m details')],n=D.length,group=i=>i<2?0:i>=n-2?2:1;let step=0;
const nav=document.createElement('div');nav.className='steps';nav.innerHTML='<i></i><i></i><i></i>';$('#m').prepend(nav);
const bar=document.createElement('div');bar.className='bar22';bar.innerHTML='<button type=button id=bk>Back</button><button type=button class=k id=nx>Continue</button>';$('#app').append(bar);bar.append($('#ok'));
const show22=s=>{step=s;D.forEach((d,i)=>{d.open=true;d.classList.toggle('off',group(i)!=s)});[...nav.children].forEach((x,i)=>x.classList.toggle('on',i<=s));$('#bk').hidden=!s;$('#nx').hidden=s==2;$('#ok').classList.toggle('off',s!=2);scrollTo(0,0)};
$('#bk').onclick=()=>show22(step-1);$('#nx').onclick=()=>{if(!step){if(!$('#ph figure'))return toast('Add at least one photo.');if(!$('#t').value.trim())return toast('Add a name.');if(!$('#pl').hidden&&$('#p').value==='')return toast('Add a price.')}show22(step+1)};
$('#ok').addEventListener('click',()=>setTimeout(()=>{const i=D.indexOf($('#m .bad')?.closest('details'));if(i>=0)show22(group(i))},400));show22(0)})();
