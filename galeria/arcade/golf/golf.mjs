import {newBall,hit,step,classify,clamp,limit} from './motor.mjs'
import {selectRound} from './campos.mjs'
import {quantize,packShots} from './repeticion.mjs'
import {createGolfAudio} from './audio.mjs'
import {themes,paintTerrain,paintMotion} from './paisaje.mjs'
const $=id=>document.getElementById(id), canvas=$('field'),g=canvas.getContext('2d'),q=new URLSearchParams(location.hash.slice(1))
const tiers={consuelo:['Consuelo',5000],cobre:['Cobre',25000],plata:['Plata',100000],oro:['Oro',250000],perfecto:['Perfecto',500000]}
let index=0, ball, rows=[], drag=null, mode='select', particles=[], time=0,acc=0,last=0,noticeTimer,emotionTimer
const audio=createGolfAudio();let terrain=null,courses=[],roundCounter=0,shots=[];const real=q.get('real')==='1',deadline=Number(q.get('vence')||0);const seed=new URLSearchParams(location.search||'').get('evento')||String(Math.random())
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
const selected={name:'Alexia'},sprite=new Image();let spriteReady=false,swingUntil=0
sprite.onload=()=>{spriteReady=true};sprite.src='alexia.png'
function portrait(node,p,emotion='base'){
 node.replaceChildren();node.style.backgroundImage='url("alexia.png")';node.style.backgroundSize='600% 100%';node.style.backgroundPosition=((emotion==='happy'?2:emotion==='sad'?4:0)/5*100)+'% 0';node.setAttribute('aria-label','Alexia')
}
portrait($('startPic'),selected);$('startName').textContent='Alexia';$('startPlayer').textContent='MSA Arcade';$('clock').hidden=!real
function emotion(kind,txt,ms=1600){clearTimeout(emotionTimer);const e=$('emotion');e.hidden=true;e.className=kind;portrait($('emotionPic'),selected,kind);$('emotionText').textContent=txt;void e.offsetWidth;e.hidden=false;emotionTimer=setTimeout(()=>{e.hidden=true},ms)}
function soundLabel(){ $('sound').textContent=audio.enabled?'♫ ON':'♫ OFF';$('sound').setAttribute('aria-pressed',String(audio.enabled)) }
soundLabel()
$('sound').onclick=async()=>{await audio.setEnabled(!audio.enabled);soundLabel()}
function showNotice(s){clearTimeout(noticeTimer);$('notice').hidden=false;$('notice').firstElementChild.textContent=s;noticeTimer=setTimeout(()=>{$('notice').hidden=true},2000)}
function hud(){const c=courses[index];$('hole').textContent=(index+1)+'/10';$('strokes').textContent=ball.strokes+' / '+c.par+' / '+limit(c);$('points').textContent=classify(rows).points;$('courseName').textContent='Nivel '+c.tier+' · '+c.name;$('starCount').textContent='★ '+ball.collected.length+'/2'}
function enter(){const c=courses[index];ball=newBall(c);drag=null;particles=[];terrain=document.createElement('canvas');terrain.width=360;terrain.height=520;paintTerrain(terrain.getContext('2d'),c,index);const t=themes[c.theme];document.getElementById('board').style.borderColor=t.rim;clearTimeout(emotionTimer);$('emotion').hidden=true;$('next').hidden=true;$('notice').hidden=true;hud();mode='play';$('help').textContent='Desliza hacia atrás desde cualquier punto y suelta.'}
$('start').onclick=()=>{if(!selected)return;if(real&&Date.now()>=deadline){$('start').textContent='Partida vencida';$('start').disabled=true;return}courses=selectRound(seed+':'+(real?0:roundCounter++),real?[]:courses);index=0;rows=[];shots=[];portrait($('playerPic'),selected);$('playerName').textContent=selected.name;$('select').hidden=true;$('finish').hidden=true;$('game').hidden=false;enter();void audio.start()}
function complete(done){const c=courses[index];rows.push({id:c.id,par:c.par,strokes:ball.strokes,stars:done?ball.collected.length:0,done});mode='hole';drag=null;hud();$('next').hidden=false;$('next').textContent=index===courses.length-1?'Ver resultados':'Siguiente hoyo';$('help').textContent=done?'¡Hoyo completado!':'Límite de '+limit(c)+' golpes. Continúa al siguiente hoyo.';showNotice(done?(ball.strokes===1?'¡Hoyo en uno!':ball.strokes<c.par?'¡Birdie!':ball.strokes===c.par?'¡Par!':'¡Dentro!'):'Sin completar');emotion(done?'happy':'sad',done?'¡Bien hecho!':'¡Ánimo!',2200);if(done){for(let i=0;i<42;i++)particles.push({x:ball.x,y:ball.y,vx:(Math.random()-.5)*4,vy:-Math.random()*4,life:55+Math.random()*20});audio.sfx('hole')}else audio.sfx('fail')}
$('next').onclick=()=>{if(mode!=='hole')return;if(index<courses.length-1){index++;enter()}else end()}
function end(){mode='end';$('game').hidden=true;$('finish').hidden=false;const r=classify(rows),[label,reward]=tiers[r.tier];$('rank').textContent='Clasificación '+label;$('summary').textContent='Alexia · 10 hoyos';$('endPoints').textContent=r.points;$('endStroke').textContent=r.strokes;$('endHoles').textContent=r.holes+'/10';$('endStars').textContent=r.stars+'/20';const tbody=$('results').tBodies[0];tbody.replaceChildren();rows.forEach((row,i)=>{const tr=tbody.insertRow();for(const text of [i+1,row.par,row.strokes,row.stars,row.done?'✓':'—'])tr.insertCell().textContent=text});
 $('reward').textContent='+'+reward.toLocaleString('es-PE')+' AlexaCoins'+(real?'':' · Simulación');
 const code=q.get('codigo')||'',valid=/^[A-HJ-NP-Z2-9]{5}(?:-[A-HJ-NP-Z2-9]{5}){2}$/.test(code),expires=Number(q.get('vence')),prefix=q.get('prefijo')||'#'
 const claim=real&&valid&&expires>Date.now()&&prefix.length<=12&&!/\s/.test(prefix)?prefix+'canjear '+code+'.'+btoa(String.fromCharCode(...packShots(shots))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''):''
 $('code').textContent=real?(claim?code:'Partida vencida'):'DEMO-'+r.tier.toUpperCase()+'-'+r.points
 $('copy').hidden=real&&!claim;$('copy').textContent=real?'Copiar canje':'Copiar resultado';$('again').hidden=real;$('claimText').hidden=true
 $('copy').onclick=async()=>{if(real&&Date.now()>=expires){$('copy').textContent='Partida vencida';$('copy').disabled=true;return}const command=real?claim:$('code').textContent;try{await navigator.clipboard.writeText(command);$('copy').textContent='¡Copiado! Vuelve al chat'}catch{const field=$('claimText');field.hidden=false;field.value=command;field.focus();field.select();try{if(document.execCommand('copy')){$('copy').textContent='¡Copiado! Vuelve al chat';return}}catch{}$('copy').textContent='Selecciona y copia el comando'}}
}

$('again').onclick=()=>{$('finish').hidden=true;$('select').hidden=false;mode='select'}
function pos(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*520/r.height]}
canvas.addEventListener('pointerdown',e=>{if(mode!=='play'||ball.moving||drag)return;const [x,y]=pos(e);canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x,y,sx:x,sy:y};e.preventDefault()})
canvas.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;[drag.x,drag.y]=pos(e);e.preventDefault()})
function clearDrag(e,fire){if(drag?.id!==e.pointerId)return;const p=pos(e),dx=drag.sx-p[0],dy=drag.sy-p[1];drag=null;$('meter').firstElementChild.style.width='0%';const shot=quantize(dx,dy);if(fire&&shot&&hit(ball,...shot)){shots.push(shot);swingUntil=performance.now()+450;audio.sfx('hit');hud();$('help').textContent='La pelota está en movimiento…'}}
canvas.addEventListener('pointerup',e=>clearDrag(e,true));canvas.addEventListener('pointercancel',e=>clearDrag(e,false));canvas.addEventListener('lostpointercapture',()=>{drag=null;$('meter').firstElementChild.style.width='0%'})
function render(){const c=courses[index];if(terrain)g.drawImage(terrain,0,0);paintMotion(g,c,index,time,ball.collected);
 if(drag&&mode==='play'){let dx=drag.sx-drag.x,dy=drag.sy-drag.y,d=Math.hypot(dx,dy),power=clamp(d/100,0,1);$('meter').firstElementChild.style.width=power*100+'%';if(d>1){dx/=d;dy/=d;const preview={...ball,origin:[...ball.origin]};const shot=quantize(dx*power*100,dy*power*100);if(shot&&hit(preview,...shot))for(let k=0;k<80&&preview.moving;k++){step(preview,c);if(k%7===0)circle(preview.x,preview.y,2,'#fff3b3')};g.strokeStyle='#fce3aa';g.lineWidth=2;g.beginPath();g.moveTo(ball.x,ball.y);g.lineTo(ball.x-dx*power*70,ball.y-dy*power*70);g.stroke()}}
 if(ball.moving){const speed=Math.hypot(ball.vx,ball.vy);if(speed>1.4)for(let i=3;i>=1;i--){g.globalAlpha=.12*(4-i);circle(ball.x-ball.vx*i*.75,ball.y-ball.vy*i*.75,2.5+i*.2,'#fff9df')}g.globalAlpha=1}
 if(ball.result!=='hole'){circle(ball.x+2,ball.y+3,6,'#3b7151');circle(ball.x,ball.y,5,'#fff7df');rect(Math.floor(ball.x)-2,Math.floor(ball.y)-3,2,2,'#fff');rect(Math.floor(ball.x)+1,Math.floor(ball.y)+1,2,2,'#bab9a3')}
 // Alexia's own sprite atlas, cropped into six small frames at export.
 if(mode==='play'&&(!ball.moving||time<swingUntil)){
  const bx=ball.moving?ball.origin[0]:ball.x,by=ball.moving?ball.origin[1]:ball.y
  const x=clamp(bx-17,28,332),y=clamp(by+15,40,490),slot=time<swingUntil?5:drag?1:0
  if(spriteReady){g.imageSmoothingEnabled=false;g.drawImage(sprite,slot*64,0,64,64,x-17,y-30,34,34)}
  else{rect(x-4,y-11,9,6,'#4e719e');rect(x-3,y-5,7,6,'#ebc3a2');rect(x-4,y+1,9,7,'#f5c985');rect(x-4,y+8,3,3,'#283f59');rect(x+2,y+8,3,3,'#283f59')}
  g.strokeStyle='#decc9f';g.lineWidth=2;g.beginPath();g.moveTo(x+5,y-2);g.lineTo(clamp(bx+4,20,340),clamp(by+6,20,500));g.stroke()
 }

 for(const p of particles){rect(p.x,p.y,3,3,p.life%2>1?'#ffeaa2':'#f9a6b9')}
}
function clock(){
 if(!real)return true
 const sec=Math.max(0,Math.ceil((deadline-Date.now())/1000))
 $('clock').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
 $('clock').className=sec<=30?'urgent':''
 if(sec===0){if(mode==='play'||mode==='hole'){end();$('rank').textContent='Tiempo agotado';$('reward').textContent='Partida vencida';$('copy').hidden=true}else if(mode==='select'){$('start').disabled=true;$('start').textContent='Partida vencida'}return false}
 return true
}
function frame(t){time=t;if(!clock()){requestAnimationFrame(frame);last=t;return}const delta=Math.min(80,t-last||0);last=t;if(mode==='play'||mode==='hole'){acc+=delta;while(acc>=1000/120){acc-=1000/120;if(mode==='play'&&ball.moving){const vx=ball.vx,vy=ball.vy,preStars=ball.collected.length;const ev=step(ball,courses[index]);if(ball.collected.length>preStars){hud();audio.sfx('star');showNotice('★ +10 al completar el hoyo');for(let j=0;j<12;j++)particles.push({x:ball.x,y:ball.y,vx:(Math.random()-.5)*3,vy:(Math.random()-.7)*3,life:34+Math.random()*15})}if(!ev&&Math.hypot(vx,vy)>1.1&&(vx*ball.vx+vy*ball.vy)<0)audio.sfx('bounce');if(ev==='hole'||ev==='limit')complete(ev==='hole');else if(ev==='water'){hud();audio.sfx('water');showNotice('Agua · +1 golpe');emotion('sad','¡Cuidado con el agua!');$('help').textContent='Apunta de nuevo.'}else if(ev==='stop')$('help').textContent='Arrastra y suelta para el siguiente golpe.'}for(const p of particles){p.x+=p.vx*.5;p.y+=p.vy*.5;p.vy+=.045;p.life-=.5}particles=particles.filter(p=>p.life>0)}render()}else acc=0;requestAnimationFrame(frame)}
requestAnimationFrame(frame)
