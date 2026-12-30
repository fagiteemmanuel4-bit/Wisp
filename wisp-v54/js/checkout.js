/* Demo checkout: card details are never stored or sent. Replace with a payment provider before going live. */
function checkout(amount,paid,done){
const d=document.createElement('dialog'),N='₦'+amount.toLocaleString();d.className='pay';let busy=false;
d.innerHTML=`<button type=button class=x aria-label="Close">×</button><small>Promotion</small><h2>${N}</h2>
<label>Card number<input id=cn inputmode=numeric autocomplete=cc-number placeholder="0000 0000 0000 0000" maxlength=23></label>
<div><label>Expiry<input id=ce inputmode=numeric autocomplete=cc-exp placeholder="MM/YY" maxlength=5></label><label>CVV<input id=cv type=password inputmode=numeric autocomplete=cc-csc placeholder="123" maxlength=4></label></div>
<p role=alert></p><button type=button class=k id=pay>Pay ${N}</button><small></small>`;
document.body.append(d);d.showModal();
const q=s=>d.querySelector(s),close=()=>{d.close();d.remove()};
q('.x').onclick=close;d.oncancel=e=>{e.preventDefault();if(!busy)close()};
q('#cn').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'').replace(/(.{4})(?=.)/g,'$1 ');
q('#ce').oninput=e=>{const v=e.target.value.replace(/\D/g,'');e.target.value=v.length>2?v.slice(0,2)+'/'+v.slice(2,4):v};
q('#pay').onclick=()=>{const num=q('#cn').value.replace(/\s/g,''),[m,y]=q('#ce').value.split('/').map(Number),err=t=>q('p').textContent=t;
if(num.length<13)return err('Enter the full card number.');
if(!(m>=1&&m<=12&&y>=0)||new Date(2000+y,m)<=new Date())return err('Enter a valid expiry date.');
if(!/^\d{3,4}$/.test(q('#cv').value))return err('Enter the 3 or 4 digit CVV.');
busy=true;d.innerHTML='<div class=state role=status><i class=spin></i><h2>Processing</h2><p>Please wait.</p></div>';
setTimeout(()=>{try{paid()}catch{busy=false;d.innerHTML='<div class=state><h2>Payment not completed</h2><p>Storage is full.</p><button class=k>Close</button></div>';q('button').onclick=close;return}
d.innerHTML=`<div class=state role=status><i class=ok>✓</i><h2>Payment successful</h2><p>${N}</p><button class=k>Done</button></div>`;q('button').onclick=()=>{close();done()}},1800)}}
