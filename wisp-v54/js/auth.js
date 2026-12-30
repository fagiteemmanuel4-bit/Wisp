const $=s=>document.querySelector(s),root=$('#a');

const P={mail:'M4 6h16v12H4zM4 7l8 6 8-6',back:'M15 5l-7 7 7 7',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',school:'M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5',check:'M5 12l5 5 9-10',Services:'M14 6a4 4 0 005 5l-9 9-4-4 9-9z',Food:'M5 3v7a3 3 0 006 0V3M8 3v18M17 21V3c-3 2-4 7-2 11h2',Fashion:'M8 4L3 7l2 5 2-1v9h10v-9l2 1 2-5-5-3a4 4 0 01-8 0z',Resources:'M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zM12 6v14',Gadgets:'M7 3h10v18H7zM11 18h2'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden=true><path d="${P[k]}"/></svg>`;
const D=JSON.parse(sessionStorage.getItem('signup')||'{}'),keep=()=>sessionStorage.setItem('signup',JSON.stringify(D));
/* Neon Auth, proxied through /api/auth (see vercel.json). The password stays in memory only. */
let pw='';
const call=async(u,body)=>{const r=await fetch(u,{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(d.message||'That didn’t work. Try again.'),{code:d.code});return d};
const api={
start:async(email,p)=>{await call('/api/auth/sign-up/email',{email,password:p,name:email.split('@')[0]});pw=p},
verify:async(email,otp)=>{await call('/api/auth/email-otp/verify-email',{email,otp});if(pw)await call('/api/auth/sign-in/email',{email,password:pw})},
login:async(email,p)=>{try{await call('/api/auth/sign-in/email',{email,password:p})}catch(x){if(x.code!='EMAIL_NOT_VERIFIED')throw x;await call('/api/auth/email-otp/send-verification-otp',{email,type:'email-verification'});pw=p;go('verify');throw new Error('Enter the code we just emailed you.')}
 const m=await call('/api/me',{});D.name=m.name;D.campus=m.campus;D.interests=m.interests},
reset:async()=>{throw new Error('Password reset isn’t ready yet. Email ayodelee87@gmail.com.')}};
const go=h=>location.hash=h,strong=v=>[v.length>=8,/[A-Z]/.test(v)&&/[a-z]/.test(v),/\d/.test(v),/[^\w\s]/.test(v)].filter(Boolean).length;
const home=async()=>{try{await call('/api/me',{name:D.name,campus:D.campus,interests:D.interests})}catch(x){return alert(x.message)}let m={};try{m=JSON.parse(localStorage.getItem('me'))||{}}catch{}localStorage.setItem('me',JSON.stringify({...m,name:D.name||m.name||'',campus:D.campus||m.campus||UNIS[0],interests:D.interests||m.interests||[],link:m.link||''}));sessionStorage.removeItem('signup');localStorage.removeItem('signedOut');location.href='feed.html'};
const S={
email:{h:'Enter your email address',p:'We’ll send you a verification code',input:'type=email autocomplete=email placeholder="name@example.com"',ok:v=>/^\S+@\S+\.\S+$/.test(v.trim()),save:v=>D.email=v.trim(),next:'password'},
password:{h:'Set password',p:'Use 8 or more characters',pw:1,input:'type=password autocomplete=new-password placeholder="Create a password"',ok:v=>v.length>=8&&strong(v)>=3,run:v=>api.start(D.email,v),next:'verify'},
verify:{h:'Check your email',p:'Enter the 6-digit code we sent you',input:'inputmode=numeric maxlength=6 autocomplete=one-time-code placeholder="6-digit code"',ok:v=>/^\d{6}$/.test(v),run:v=>api.verify(D.email,v),next:'name'},
name:{h:'What’s your name?',p:'Buyers will see this',input:'autocomplete=name placeholder="Full name"',ok:v=>v.trim().length>1,save:v=>D.name=v.trim(),next:'campus'},
campus:{h:'Which campus are you on?',cls:'list',pick:UNIS,next:'interests'},
interests:{h:'What are you into?',p:'Pick any, or skip',cls:'grid',pick:['Services','Food','Fashion','Resources','Gadgets'],many:1,next:'done'},
login:{h:'Welcome back',p:'Sign in with your email',input:'type=email autocomplete=email placeholder="name@example.com"',ok:v=>/^\S+@\S+\.\S+$/.test(v.trim()),save:v=>D.email=v.trim(),next:'secret'},
secret:{h:'Enter your password',pw:2,input:'type=password autocomplete=current-password placeholder="Password"',ok:v=>v.length>0,run:v=>api.login(D.email,v),next:'home'},
forgot:{h:'Reset password',p:'Enter your email and we’ll send a link',input:'type=email autocomplete=email placeholder="name@example.com"',ok:v=>/^\S+@\S+\.\S+$/.test(v.trim()),run:v=>api.reset(v),next:'sent'}};
function draw(){const k=location.hash.slice(1),s=S[k];
 if((k=='password'||k=='verify'||k=='secret')&&!D.email)return go(k=='secret'?'login':'email');
 if(k=='done'||k=='sent'){const done=k=='done';root.innerHTML=`<section class="step end"><h1>${done?'You’re all set':'Check your inbox'}</h1><p>${done?'<b id=n></b>, your campus is ready.':'Demo mode: no email is sent yet.'}</p><button class=cta>${done?'Open my feed':'Back to sign in'}</button></section>`;if(done)$('#n').textContent=D.name||'Student';$('.cta').onclick=done?home:()=>go('login');return}
 if(!s){const col=(ids,n)=>{const c=ids.map(([id,bg])=>`<i style="background:url(https://images.unsplash.com/photo-${id}?w=400&q=70&fit=crop) center/cover,${bg}"></i>`).join('');return `<div class="col c${n}">${c+c}</div>`};
  root.innerHTML=`<section class=hero><div class=wall aria-hidden=true>${col([['1542291026-7eec264c27ff','#5b3a3a'],['1505740420928-5e560c06d30e','#6e6a3b'],['1548036328-c9fa89d128fa','#4a3b2e']],1)}${col([['1546868871-7041f2a55e12','#41594a'],['1568901346375-23c9450c58cd','var(--acc)'],['1517336714731-489689fd1ca8','#3d4658']],2)}${col([['1521572163474-6864f9cf17ab','#56566a'],['1503951914875-452162b0f3f1','#4c3f55'],['1553062407-98eeb64c6a62','#2f4652']],3)}</div><b class=logo>Wisp</b><div class=copy><h1>Your whole campus, one tap away</h1><p>Snacks, sneakers, gadgets, fresh cuts and rooms from students near you.</p></div><div id=acts><button class=white id=start>Get started</button><a class=link href=browse.html>Just browsing</a></div></section>`;
  $('#start').onclick=()=>{$('#acts').innerHTML=`<button class="white pop" id=em>${ic('mail')}Continue with email</button><button class="glass pop" disabled>Continue with Google <small>Coming soon</small></button><button class="link pop" id=in>I already have an account</button>`;$('#em').onclick=()=>go('email');$('#in').onclick=()=>go('login');$('#em').focus()};return}
 root.innerHTML=`<form class="step ${s.cls||''}" novalidate><button type=button class=back aria-label=Back>${ic('back')}</button><h1>${s.h}</h1><p>${s.p||''}</p>${s.pick?`<div class=opts>${s.pick.map(o=>`<button type=button aria-pressed=false data-v="${o}">${ic(P[o]?o:'school')}<span>${o}</span>${ic('check')}</button>`).join('')}</div>`:`<div class=field><input ${s.input} aria-label="${s.h}">${s.pw?`<button type=button class=eye aria-label="Show password">${ic('eye')}</button>`:''}</div>${s.pw==1?'<div class=meter><i></i><i></i><i></i><i></i></div>':''}`}<p class=err role=alert></p>${s.pw==2?'<a href="#forgot">Forgot password?</a>':''}<button class=cta ${s.many?'':'disabled'}>Continue</button></form>`;
 const f=$('form'),i=$('input'),cta=$('.cta'),err=$('.err');$('.back').onclick=()=>history.length>1?history.back():go('');
 if(i){i.value=k=='email'||k=='login'?D.email||'':k=='name'?D.name||'':'';const check=()=>{cta.disabled=!s.ok(i.value);err.textContent='';if(s.pw==1)document.querySelectorAll('.meter i').forEach((m,n)=>m.classList.toggle('on',n<strong(i.value)))};i.oninput=check;check();i.focus();
  i.onblur=()=>{if(i.type=='email'&&i.value&&!s.ok(i.value))err.textContent='Check the email address, for example name@example.com.'}}
 if(s.pw)$('.eye').onclick=e=>{const h=i.type=='password';i.type=h?'text':'password';e.currentTarget.setAttribute('aria-label',h?'Hide password':'Show password');e.currentTarget.classList.toggle('on',h)};
 if(s.pick)$('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!s.many)f.querySelectorAll('[aria-pressed=true]').forEach(x=>x.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');cta.disabled=false};
 f.onsubmit=async e=>{e.preventDefault();if(cta.disabled)return;
  if(s.pick){const v=[...f.querySelectorAll('[aria-pressed=true]')].map(b=>b.dataset.v);D[k]=s.many?v:v[0]}else if(s.save)s.save(i.value);keep();
  if(s.run){if(!navigator.onLine)return err.textContent='You’re offline. Reconnect and try again.';cta.disabled=true;cta.classList.add('busy');
   try{await s.run(i.value)}catch(x){cta.classList.remove('busy');cta.disabled=false;return err.textContent=x.message||'That didn’t work. Try again.'}}
  s.next=='home'?home():go(s.next)}}
addEventListener('hashchange',draw);draw();
