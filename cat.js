// The laptop scene: send the cat, wipe the keys, or press the big key.
{
const $=(i)=>document.getElementById(i),stage=$('stage'),still=matchMedia('(prefers-reduced-motion: reduce)');
$('mp').outerHTML=PAW;
$('pl').innerHTML=['1234567890-=','QWERTYUIOP[]',"ASDFGHJKL;'↩"].map(r=>`<div class="rw">${[...r].map(k=>`<i>${k}</i>`).join('')}</div>`).join('')+'<div class="rw"><i>⌃</i><i>⌥</i><i>⌘</i><i class="sp"></i><i>⌘</i><i>⌥</i><i>←</i><i>→</i></div>';
const fit=()=>stage.style.setProperty('--s',Math.max(.66,Math.min(1,stage.clientWidth/1100,(innerHeight-410)/690)));fit();addEventListener('resize',fit);
let job=0;const keys=[...document.querySelectorAll('.rw i')],wait=(ms)=>new Promise(r=>setTimeout(r,ms));
const card=Card($('app'),(m)=>{const was=m.s;clear();if(was==='rest'){set('you');say('Locked. Press it again to unlock.')}else{set('rest');say('Unlocked. Your keyboard is back.');if(was==='paw')leave()}});
const set=(s,o)=>{card.set(s,o);stage.dataset.s=s},say=(t)=>$('say').textContent=t;
const clear=()=>{job++;for(const i of['walk','sit','cloth'])$(i).classList.remove('on');for(const a of stage.getAnimations({subtree:true}))if(!a.animationName&&!a.transitionProperty)a.cancel();keys.forEach(k=>k.classList.remove('d'))};
const move=(el,a,b,ms,flip)=>{el.classList.add('on');const f=flip?' scaleX(-1)':'';return el.animate([{transform:`translateX(${a}px)${f}`},{transform:`translateX(${b}px)${f}`}],{duration:still.matches?1:ms,fill:'forwards'}).finished.catch(()=>{})};
const leave=async()=>{const me=job;await move($('walk'),innerWidth>760?170:235,-320,1900,true);if(me===job)$('walk').classList.remove('on')};
const send=async()=>{clear();const me=job;set('rest');$('typed').textContent='';say('Here it comes…');
 const go=move($('walk'),-300,innerWidth>760?165:235,2900);
 for(const[ms,k,x]of[[1750,24,'aaa'],[300,25,'ssss'],[300,13,'wwww'],[300,26,'ddd;;']]){await wait(still.matches?10:ms);if(me!==job)return;keys[k].classList.add('d');$('typed').textContent+=x}
 set('paw',{n:4});say('Caught. The rest never gets typed.');await go;if(me!==job)return;$('walk').classList.remove('on');$('sit').classList.add('on');
 for(let n=9;n<64;n+=9){await wait(260);if(me!==job)return;set('paw',{n})}keys.forEach(k=>k.classList.remove('d'));say('Press Unlock to move the cat along.')};
const wipe=async()=>{clear();const me=job;$('typed').textContent='';set('you',{left:'2:00'});say('Locked for 2 minutes. Wipe away.');const c=$('cloth');
 for(let i=0;i<4;i++){const go=move(c,i%2?780:150,i%2?150:780,1300);for(let j=1;j<5;j++){await wait(still.matches?5:300);if(me!==job)return;set('you',{n:i*22+j*5,left:'1:'+(59-i*2)})}await go;if(me!==job)return}
 c.classList.remove('on');set('rest');say('Clean, and not one typo.')};
$('send').onclick=send;$('wipe').onclick=wipe;
const io=new IntersectionObserver((es)=>{if(es.some(e=>e.isIntersecting)){io.disconnect();if(!still.matches)setTimeout(()=>{if(!job)send()},900)}},{threshold:.4});io.observe(stage);
}
