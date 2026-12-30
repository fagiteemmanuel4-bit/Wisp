/* Sends new posts to the server, then loads everyone's listings. */
(async()=>{
const read=()=>{try{return JSON.parse(localStorage.getItem('posts'))||[]}catch{return[]}};
const before=localStorage.getItem('posts')||'[]',pending=read().filter(p=>!p.sid&&p.id>1798600000000);
try{
  const failed=[];
  for(const p of pending.reverse()){
    const r=await fetch('/api/listings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)});
    if(!r.ok){failed.unshift(p);if(!sessionStorage.getItem('warned')){sessionStorage.setItem('warned',1);alert('Your post is saved on this phone but not online yet.')}}
  }
  const r=await fetch('/api/listings');if(!r.ok)return;
  const next=JSON.stringify([...failed,...await r.json()]);
  if(next!==before){localStorage.setItem('posts',next);if(/(feed|browse|search|listing)/.test(location.pathname))location.reload()}
}catch{}
})();
