(()=>{const sub=get('sub',0),page=location.pathname.split('/').pop();
if(!sub&&document.body.classList.contains('post'))return location.replace('subscribe.html');
const P={rocket:'M5 15c-2 1-2 5-2 6 1 0 5 0 6-2M9 15l-1-4c3-6 8-9 13-8 1 5-2 10-8 13zM15 7a2 2 0 100 4 2 2 0 000-4z',pin:'M12 22s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 7a3 3 0 100 6 3 3 0 000-6z',list:'M4 6h16M4 12h16M4 18h10',flag:'M5 21V4h13l-3 4 3 4H5',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'};
const svg=k=>`<svg class=ic viewBox="0 0 24 24"><path d="${P[k]}"/></svg>`;
const row=(i,a,b,on)=>`<button type=button class="row18 ${on?'on':''}">${svg(i)}<span><b>${a}</b><small>${b}</small></span></button>`;
if(!sub)document.querySelectorAll('nav a[href="post.html"]').forEach(a=>{a.href='subscribe.html';a.className='rocket';a.ariaLabel='Subscribe to post';a.innerHTML=svg('rocket')});

/* campus picker */
UNIS.includes('Oduduwa University')||UNIS.push('Oduduwa University');
const C={'Obafemi Awolowo University':'Ile-Ife campus','University of Lagos':'Akoka campus','University of Ibadan':'Ibadan campus','University of Nigeria, Nsukka':'Nsukka campus','Ahmadu Bello University':'Samaru campus, Zaria','University of Benin':'Ugbowo campus','University of Ilorin':'Ilorin campus','LAUTECH':'Ogbomoso campus','FUTA':'Akure campus','FUTO':'Owerri campus','Covenant University':'Ota campus','Lagos State University':'Ojo campus','University of Port Harcourt':'Choba campus','Bayero University Kano':'Kano campus','Nnamdi Azikiwe University':'Awka campus','Oduduwa University':'Ipetumodu campus'};
const old=choose;choose=(btn,title,list,done)=>{if(list!==UNIS)return old(btn,title,list,done);
const d=sheet(`<h2>${title}</h2><input type=search placeholder="Search campus or university">`+UNIS.map(u=>row('pin',C[u]||'Main campus',u,u==btn.textContent)).join(''));
const r=[...d.querySelectorAll('.row18')];d.querySelector('input').oninput=e=>r.forEach(b=>b.style.display=b.textContent.toLowerCase().includes(e.target.value.toLowerCase())?'':'none');
r.forEach((b,i)=>b.onclick=()=>{btn.textContent=UNIS[i];d.shut();done&&done(UNIS[i])})};

/* bottom sheets: profile and report */
const editSheet=()=>{const d=sheet(`<h2>Edit profile</h2><input id=en placeholder=Name value="${esc(me.name)}"><input id=el placeholder="WhatsApp or Telegram link" value="${esc(me.link)}"><button class=pick id=eu>${esc(me.campus)}</button><button class=k id=es>Save changes</button>`);let c=me.campus;
d.querySelector('#eu').onclick=e=>choose(e.target,'Campus',UNIS,v=>c=v);
d.querySelector('#es').onclick=()=>{const l=d.querySelector('#el').value.trim();if(l&&!contact(l))return toast('Enter a valid number or link.');Object.assign(me,{name:d.querySelector('#en').value.trim(),link:l,campus:c});set('me',me);location.reload()}};
const report=()=>{const d=sheet('<h2>Report a problem</h2><button class=pick id=rr>Choose a reason</button><textarea placeholder="What happened?"></textarea><button class=k id=rs>Send report</button>');
d.querySelector('#rr').onclick=e=>choose(e.target,'Reason',['Scam or fraud','Prohibited item','Fake photos','Harassment','App problem']);
d.querySelector('#rs').onclick=()=>{if(d.querySelector('#rr').textContent=='Choose a reason'||!d.querySelector('textarea').value.trim())return toast('Choose a reason and describe it.');d.shut();toast('Report saved.')}};
addEventListener('click',e=>{const a=e.target.closest('a[href^="edit.html"],a[href^="report.html"]');if(a){e.preventDefault();a.getAttribute('href')[0]=='e'?editSheet():report()}},true);
if(page=='help.html'){const T=[['flag','Report a problem','Tell us what went wrong'],['shield','Stay safe','Meet in a busy place and check the item before paying.'],['list','Account under review','We are checking your account. Some actions may be limited.'],['list','Suspended account','Posting is paused for a while. You can appeal.'],['list','Banned account','The account can no longer post. You can appeal.'],['list','Appeal a decision','Use Report a problem and explain why we should look again.']];
$('main').innerHTML=T.map(t=>row(t[0],t[1],'')).join('');document.querySelectorAll('.row18').forEach((b,i)=>b.onclick=()=>i?sheet(`<h2>${T[i][1]}</h2><p>${T[i][2]}</p>`):report())}
if(page=='me.html'&&sub)$('#n').insertAdjacentHTML('beforeend',' '+tick({v:1}));

const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('media',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>ok(r.result);r.onerror=no});
if(page=='listing.html'){const l=get('posts',[]).find(p=>p.id==new URLSearchParams(location.search).get('id'));if(l?.media)db().then(x=>x.transaction('m').objectStore('m').get(l.media).onsuccess=e=>{const{video,doc}=e.target.result||{},box=$('main')||$('#app');
if(video){const v=document.createElement('video');v.controls=true;v.src=URL.createObjectURL(video);box.append(v)}
if(doc){const a=document.createElement('a');a.className='row18';a.href=URL.createObjectURL(doc);a.download=doc.name;a.textContent='Download '+doc.name;box.append(a)}})}

/* upload form */
if(document.body.classList.contains('post')){const files={},help={Photos:'Clear, bright photos sell faster. Add a short video too.',Basics:'A specific name and a fair price.',Details:'Tap a choice to open its options.','Description and contact':'Say the condition, pickup spot and how to reach you.',Preview:'How buyers will see it.'};
document.querySelectorAll('#m>section').forEach((s,i)=>{const h=s.querySelector('h2'),n=h.textContent,d=document.createElement('details');d.open=i<2;h.remove();d.innerHTML=`<summary>${n}<button type=button aria-label="Help with ${n}">?</button></summary>`;d.append(...s.childNodes);s.replaceWith(d);d.querySelector('summary button').onclick=e=>{e.preventDefault();sheet(`<h2>${n}</h2><p>${help[n]||'Optional. Add a row per choice, each with its price.'}</p>`)}});
document.querySelectorAll('fieldset[data-t=one]').forEach(f=>{const o=[...f.querySelectorAll('button')],b=document.createElement('button'),n=f.querySelector('legend').textContent;b.type='button';b.className='row18';b.innerHTML=svg('list')+'<span>Choose</span>';o.forEach(x=>x.hidden=true);f.append(b);
b.onclick=ev=>{ev.stopPropagation();const d=sheet(`<h2>${n}</h2>`+o.map(x=>row('list',x.textContent,'')).join(''));d.querySelectorAll('.row18').forEach((r,i)=>r.onclick=()=>{if(o[i].getAttribute('aria-pressed')!='true')o[i].click();b.lastChild.textContent=o[i].textContent;d.shut()})}});
const pick=(key,label,accept,max)=>{const w=document.createElement('label');w.innerHTML=`${label}<input type=file accept="${accept}">`;w.lastChild.onchange=e=>{const f=e.target.files[0];if(f&&f.size>max*1e6){e.target.value='';delete files[key];return toast(`Keep it under ${max} MB.`)}files[key]=f};$('#ph').parentNode.append(w);return w};
pick('video','Video (optional)','video/*',30);
const doc=k=='resource'?pick('doc','Document buyers download (required when free)','.pdf,.doc,.docx,.ppt,.pptx,.txt,.zip',20):null;
const chips=document.createElement('div');chips.className='chips';['Pickup on campus.','Price is negotiable.','Available now.','Message me before coming.'].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{$('#d').value=($('#d').value+' '+t).trim();$('#d').dispatchEvent(new Event('input',{bubbles:true}))};chips.append(b)});$('#d').after(chips);
$('#m').insertAdjacentHTML('afterbegin','<small>Listing strength</small><meter id=st max=4 value=0></meter>');
const key='draft_'+k,ids=['t','p','d'];const saved_=get(key,{});ids.forEach(i=>saved_[i]&&($('#'+i).value=saved_[i]));
const upd=()=>{set(key,Object.fromEntries(ids.map(i=>[i,$('#'+i).value])));$('#st').value=!!$('#ph figure')+!!$('#t').value+(price()>0||k=='resource')+($('#d').value.length>20)};
$('#m').addEventListener('input',upd);new MutationObserver(upd).observe($('#ph'),{childList:true});paint();upd();
const publish=$('#ok').onclick;$('#ok').onclick=async()=>{if(doc&&price()==0&&$('#p').value!==''&&!files.doc){doc.closest('details').open=true;return fail('Free resources need a document to download.',doc.lastChild)}
let m;if(files.video||files.doc&&price()==0){m='m'+Date.now();try{const x=await db();await new Promise((ok,no)=>{const t=x.transaction('m','readwrite');t.objectStore('m').put({video:files.video,doc:price()==0?files.doc:null},m);t.oncomplete=ok;t.onabort=no})}catch{return toast('Could not save the file. Free some space.')}}
const n=get('posts',[]).length;publish();const p=get('posts',[]);if(p.length>n){localStorage.removeItem(key);if(m){p[0].media=m;set('posts',p)}}else document.querySelector('.bad')?.closest('details')?.setAttribute('open','')}}
})();
