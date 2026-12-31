import {fresh,act,step,result,TICKS,HZ,themes,species,colors,MAX_CASTS,MIN_FISH,profiles,profileOf,phaseOf} from './motor.mjs'
import {makePainter} from './paisaje.mjs'
import {fishingAudio} from './audio.mjs'
import {pack} from './repeticion.mjs'
const $=id=>document.getElementById(id),q=new URLSearchParams(location.search),info=new URLSearchParams(location.hash.slice(1)),rawCode=info.get('codigo'),pref=info.get('prefijo')||'#',deadline=Number(info.get('vence')||0),seed=q.get('evento')||String(Date.now()),code=info.get('real')==='1'&&/^[A-Z2-9-]{17}$/.test(rawCode||'')&&Number.isFinite(deadline)&&deadline>0?rawCode:null
let s=fresh(seed),events=[],started=0,running=false,finished=false,aim=null,seq=-1,held=false,drag=false,pressId=null,claimLocked=false
const cutoff=code?deadline-15000:Infinity,lockKey=code?'msaFishingClaim:'+seed+':'+code:null
const canvas=$('game'),atlas=new Image(),fishArt=new Image(),dayArt=new Image(),nightArt=new Image();atlas.src='alexia-fishing.png';fishArt.src='peces.png';const hour=new Date().getHours(),night=hour<6||hour>=18;if(night)nightArt.src='lago-noche.webp';else dayArt.src='lago-dia.webp';const paint=makePainter(canvas,atlas,seed,{fish:fishArt,dia:dayArt,noche:nightArt,night}),audio=fishingAudio()
// No selectable text nodes inside any gameplay button. Text rasterized to canvas.
const buttonState=new Map()
function drawButton(id,label,ink='#edf6e9'){
 const button=$(id),c=button.firstElementChild;if(!c||typeof c.getContext!=='function')return
 const w=id==='action'?320:['left','right'].includes(id)?84:144,h=80,key=label+'|'+ink
 if(buttonState.get(id)===key)return;buttonState.set(id,key)
 c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.clearRect(0,0,w,h)
 ctx.fillStyle=ink;ctx.font='800 '+(id==='action'?31:['left','right'].includes(id)?45:25)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,w/2,h/2,w-10)
 button.setAttribute('aria-label',label)
}
drawButton('left','←');drawButton('right','→');drawButton('abort','Retirar');drawButton('finish','Terminar');drawButton('action','Lanzar','#173b3c')
const requiredArt=[atlas,fishArt,night?nightArt:dayArt];let artFailed=false;for(const im of requiredArt)im.onerror=()=>{artFailed=true};const artReady=()=>requiredArt.every(im=>im.complete&&im.naturalWidth>0)
function resize(){const r=$('scene').getBoundingClientRect(),k=Math.min(r.width/360,r.height/580);if(k>0){canvas.style.width=Math.floor(360*k)+'px';canvas.style.height=Math.floor(580*k)+'px'}}
new ResizeObserver(resize).observe($('scene'));resize()
function target(e){const r=canvas.getBoundingClientRect();return {x:Math.max(115,Math.min(330,(e.clientX-r.left)*360/r.width)),y:Math.max(246,Math.min(550,(e.clientY-r.top)*580/r.height))}}
function apply(type,x=0,y=0){if(!running||finished||events.length>=800||events.slice(-4).filter(e=>e[0]===s.tick).length>=4)return false;if(!act(s,type,x,y))return false;events.push([s.tick,type,x,y]);return true}
function cast(p){apply(0,Math.round((p.x-115)*255/215),Math.round((p.y-246)*255/304));aim=null}
function controlDown(e){if(!running)return;e?.preventDefault();if(s.mode==='ready')cast(aim||{x:193,y:360});else if(['bite','wait','sink'].includes(s.mode)){apply(1)}else if(s.mode==='fight'){held=apply(2);if(e?.pointerId!=null)try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}}
function release(){if(held){apply(3);held=false}}
function steer(n){if(s.mode==='fight')apply(n===0?7:n===-1?5:6)}
for(const [id,n] of [['left',-1],['right',1]])$(id).addEventListener('pointerdown',e=>{e.preventDefault();steer(s.rod===n?0:n)})
$('abort').addEventListener('pointerdown',e=>{e.preventDefault();apply(4)})
$('action').addEventListener('pointermove',e=>{if(held&&s.mode==='fight'){const r=$('action').getBoundingClientRect(),x=e.clientX-r.left;if(x<r.width*.25)steer(-1);else if(x>r.width*.75)steer(1)}})
document.addEventListener('contextmenu',e=>{if(e.target.id!=='copytext')e.preventDefault()});document.addEventListener('selectstart',e=>{if(e.target.id!=='copytext')e.preventDefault()});$('controls').addEventListener('dragstart',e=>e.preventDefault());$('controls').addEventListener('touchstart',e=>{if(e.target.closest?.('#action,#left,#right,#abort'))e.preventDefault()},{passive:false})
canvas.addEventListener('pointerdown',e=>{if(!running)return;e.preventDefault();if(s.mode==='ready'){drag=true;pressId=e.pointerId;aim=target(e);canvas.setPointerCapture(e.pointerId)}else controlDown(e)})
canvas.addEventListener('pointermove',e=>{if(drag&&e.pointerId===pressId)aim=target(e)})
canvas.addEventListener('pointerup',e=>{if(drag&&e.pointerId===pressId){cast(aim||target(e));drag=false;pressId=null}release()})
canvas.addEventListener('pointercancel',()=>{drag=false;aim=null;release()})
$('action').addEventListener('pointerdown',controlDown);for(const n of ['pointerup','pointercancel','lostpointercapture'])$('action').addEventListener(n,release)
window.addEventListener('pointerup',release);window.addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(document.hidden)release()})
$('sound').onclick=()=>{$('sound').textContent=audio.toggle()?'♪':'×'}
function saveLock(r,proof){
 if(!lockKey)return;const data=JSON.stringify({r,proof,deadline})
 for(const storage of ['localStorage','sessionStorage'])try{window[storage].setItem(lockKey,data)}catch{}
}
function readLock(){
 if(!lockKey)return null
 for(const storage of ['localStorage','sessionStorage'])try{const x=JSON.parse(window[storage].getItem(lockKey)||'null');if(x&&x.deadline===deadline&&Date.now()<deadline&&x.r?.count>=MIN_FISH&&x.r?.coins>0&&/^[A-Za-z0-9_-]{3,3200}$/.test(x.proof))return x}catch{}
 return null
}
function begin(){
 if(claimLocked||finished&&readLock())return
 if(code&&Date.now()>=cutoff){end(Date.now()>=deadline);return}
 s=fresh(seed);events=[];seq=-1;aim=null;drag=false;held=false;pressId=null;started=performance.now();running=true;finished=false;$('overlay').hidden=true;void audio.start()
}
$('start').onclick=()=>{if(artFailed){location.reload();return}if(!artReady())return;begin()}
$('finish').onclick=()=>{if(running&&s.mode==='ready'){step(s);end(false)}}
function b64(bytes){let st='';for(const n of bytes)st+=String.fromCharCode(n);return btoa(st).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function showResult(r,proof,expired=false,alreadyLocked=false){
 finished=true;running=false;held=false;claimLocked=claimLocked||alreadyLocked;audio.intensity(false);const panel=$('panel');$('overlay').hidden=false
 panel.innerHTML='<div class="logo">MSA ARCADE</div><h1>Fishing</h1><div class="score" id="res"></div><div class="stats"><div><small>Peces</small><b id="rCount"></b></div><div><small>Peso</small><b id="rWeight"></b></div><div><small>Legend.</small><b id="rLegend"></b></div></div><p id="award"></p><div id="claim"></div><div id="retry"></div>'
 $('res').textContent=r.score+' pts';$('rCount').textContent=r.count;$('rWeight').textContent=(r.weight/10).toFixed(1)+' kg';$('rLegend').textContent=r.legend
 $('award').textContent=expired?'Sesión vencida':!r.coins?'Sin premio · '+r.count+'/'+MIN_FISH+' peces necesarios':('+'+r.coins.toLocaleString('es-PE')+' AlexaCoins'+(r.treasures?' · '+r.treasures+' tesoro(s)':''))
 if(!expired&&code&&r.coins>0&&proof){
  const command=pref+'canjear '+code+'.'+proof
  const claim=$('claim'),label=document.createElement('code');label.id='code';label.textContent=code;claim.append(label)
  const btn=document.createElement('button');btn.textContent=alreadyLocked?'Copiar canje':'Canjear';claim.append(btn)
  const area=document.createElement('textarea');area.id='copytext';area.readOnly=true;area.value=command;area.hidden=true;claim.append(area)
  btn.onclick=async()=>{
   if(Date.now()>=deadline){btn.textContent='Sesión vencida';return}
   claimLocked=true;saveLock(r,proof);$('retry').replaceChildren();try{await navigator.clipboard.writeText(command);btn.textContent='¡Copiado!'}catch{area.hidden=false;area.select();try{document.execCommand('copy')}catch{}btn.textContent='Copia el comando'}
  }
 }
 if(!expired&&!claimLocked&&Date.now()<cutoff){
  const retry=document.createElement('button');retry.className='secondary';retry.textContent='Reintentar';retry.onclick=()=>{if(claimLocked||Date.now()>=cutoff||readLock())return;begin()};$('retry').append(retry)
 }
}
function end(expired=false){
 if(finished)return
 const r=result(s),proof=code&&r.coins>0&&s.tick>=100?b64(pack(events.filter(e=>e[0]<s.tick),s.tick)):null
 showResult(r,proof,expired)
}
const saved=readLock();if(saved)showResult(saved.r,saved.proof,false,true)
window.addEventListener('storage',e=>{if(e.key===lockKey){const x=readLock();if(x&&!claimLocked)showResult(x.r,x.proof,false,true)}})
function frame(now){
 if(!running&&!finished){const ok=artReady();$('start').disabled=!ok&&!artFailed;$('start').textContent=ok?'Jugar':artFailed?'Recargar gráficos':'Cargando gráficos…'}
 if(running){const over=code&&Date.now()>=cutoff,desired=Math.min(TICKS,Math.max(0,Math.floor((now-started-(over?Math.max(0,Date.now()-cutoff):0))/50)));while(s.tick<desired&&!s.ended)step(s);if(code&&Date.now()>=deadline)end(true);else if(s.ended||over)end(false)}
 if(finished&&code&&Date.now()>=cutoff)$('retry').replaceChildren()
 paint.draw(s,now/1000,aim)
 $('place').textContent='Lago MSA · '+(night?'Noche':'Día')+(s.weather===2?' · Lluvia':'')
 const sec=code?Math.max(0,Math.ceil((deadline-Date.now())/1000)):Math.ceil((TICKS-s.tick)/HZ);$('time').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');$('points').textContent=s.score;$('count').textContent=s.count;$('combo').textContent=s.combo;$('casts').textContent=MAX_CASTS-s.casts
 const mode=s.mode;$('fight').classList.toggle('idle',mode!=='fight');$('needle').style.left='calc('+(mode==='fight'?s.tension:50)+'% - 2px)';$('progress').firstElementChild.style.width=(mode==='fight'?s.progress:0)+'%';$('finish').disabled=!running||s.mode!=='ready'
 const labels={ready:'Lanzar',cast:'Lanzando…',sink:'Fijar profundidad',wait:'Mover señuelo',bite:'¡PICA! Toca',fight:'Recoger'}
 const fight=mode==='fight',p=phaseOf(s);audio.intensity(running&&fight);$('left').disabled=$('right').disabled=!fight;const canAbort=['sink','wait','bite'].includes(mode);$('abort').disabled=!canAbort;$('abort').classList.toggle('parked',!canAbort);$('finish').classList.toggle('parked',canAbort);$('finish').disabled=!running||mode!=='ready';
 for(const [id,n] of [['left',-1],['right',1]]){$(id).classList.toggle('active',s.rod===n);$(id).classList.toggle('cue',fight&&p.kind==='run'&&n===-p.side);drawButton(id,n===-1?'←':'→',s.rod===n?'#473829':'#edf6e9')}
 if(fight){const name=profiles[profileOf(s.fish[s.fishSlot].id)],hint=p.kind==='dive'?'¡Se sumerge! Suelta':p.kind==='run'?(p.side>0?'Tira hacia ←':'Tira hacia →'):p.kind==='rest'?'¡Cansado! Recoge':'Controla la tensión';$('pattern').textContent=name+' · '+hint}
 if(!fight)$('pattern').textContent='Tensión · '+(s.count<MIN_FISH?s.count+'/'+MIN_FISH+' peces para premio':'Premio disponible');drawButton('action',labels[mode],mode==='bite'?'#593b2c':'#173b3c');$('action').classList.toggle('bite',mode==='bite')
 $('hint').textContent=mode==='fight'?'Desliza al recoger o toca las flechas.':mode==='ready'?'Arrastra para elegir distancia y profundidad.':mode==='sink'?'El anzuelo baja: '+Math.round((s.hy-220)/12)+' m':mode==='wait'?'Profundidad '+Math.round((s.hy-220)/12)+' m · mueve el señuelo':mode==='bite'?'¡Engancha antes de que se escape!':'Observa el anzuelo.'
 if(seq!==s.seq){seq=s.seq;audio.fx(s.event);$('toast').textContent=s.notice;$('toast').classList.toggle('visible',!!s.notice)}
 if(s.tick-s.noticeTick>60&&mode!=='bite')$('toast').classList.remove('visible')
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
