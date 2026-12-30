/* Pull to refresh: a black pill grows from the top and the page stretches, then snaps back */
(()=>{if(!location.pathname.endsWith('feed.html'))return;let y0=null,d=0,busy=false,pill;
const spring='translate .5s cubic-bezier(.3,1.7,.5,1)',parts=()=>[...document.querySelectorAll('.hdr,.pills,#g>*')];
const stretch=(v,ease)=>parts().forEach((el,i)=>{el.style.transition=ease?spring:'none';el.style.translate=v?`0 ${v*.35+v*Math.min(i,6)*.07}px`:''});
const make=()=>{pill=document.createElement('div');pill.className='isle';pill.setAttribute('role','status');pill.innerHTML='<i></i><span></span>';document.body.append(pill)};
const paint=()=>{const p=Math.min(1,d/110);pill.style.width=44+p*132+'px';pill.style.opacity=Math.min(1,p*2);pill.style.setProperty('--p',p*360+'deg');pill.classList.toggle('ready',p==1);pill.lastChild.textContent=p<.6?'':p<1?'Pull':'Release'};
addEventListener('touchstart',e=>{y0=!busy&&scrollY<=0&&!document.querySelector('dialog[open],.finder.open')?e.touches[0].clientY:null},{passive:true});
addEventListener('touchmove',e=>{if(y0==null)return;const dy=e.touches[0].clientY-y0;if(dy<12)return;e.preventDefault();pill||make();const was=d>=110;d=150*(1-Math.exp(-dy/170));if(!was&&d>=110)navigator.vibrate?.(10);stretch(d);paint()},{passive:false});
const done=()=>{pill?.remove();pill=null;busy=false};
const end=()=>{y0=null;if(!pill||busy)return;const go_=d>=110;d=0;stretch(0,true);if(!go_)return done();
busy=true;pill.classList.add('spin');pill.lastChild.textContent='Refreshing';
setTimeout(()=>{show();pill.classList.remove('spin');pill.lastChild.textContent='Updated';
document.querySelectorAll('#g>*').forEach((el,i)=>i<8&&el.animate([{opacity:0,transform:'translateY(18px) scale(.96)'},{opacity:1,transform:'none'}],{duration:350,delay:i*45,fill:'backwards',easing:'ease-out'}));setTimeout(done,700)},800)};
addEventListener('touchend',end);addEventListener('touchcancel',end)})();
