// Original MSA Fishing simulation: fixed ticks, reproducible seed, no DOM dependencies.
export const HZ=20,TICKS=6000,W=360,H=580,SURFACE=220,MAX_CASTS=12,MIN_FISH=4
export const tiers=['Común','Poco común','Raro','Épico','Legendario']
export const colors=['#bacbd3','#8fe78e','#80c9ff','#d9a0f7','#ffd779']
export const species=[
 ['Sardina',0,'#a9c6ce',12,0],['Carpa',0,'#bbab75',19,1],['Perca',0,'#9cb56e',18,1],['Guppy',0,'#ffae74',11,0],['Tilapia',0,'#8eaac2',16,1],
 ['Trucha',1,'#df9e9d',22,1],['Pez luna',1,'#f0c15f',20,0],['Bagre',1,'#8e9aa6',24,2],['Lubina',1,'#76b5a3',25,1],['Koi',1,'#f6a283',21,0],
 ['Salmón',2,'#ff967f',24,1],['Pez ángel',2,'#c9a7df',24,1],['Lucio',2,'#a2c37e',29,2],['Pez globo',2,'#edc787',22,1],['Pez cristal',2,'#91e8ef',22,2],
 ['Pez cereza',3,'#fb9dc1',25,1],['Tiburón jade',3,'#6bd3ba',34,2],['Koi lunar',3,'#c4c7fc',29,2],['Pez volcán',3,'#ff8973',30,2],['Dragón marino',3,'#ba91ed',33,2],
 ['Carpa dorada',4,'#ffdc67',33,1],['Pez aurora',4,'#a0efe4',33,2],['Fénix acuático',4,'#ffad6f',35,2],['Estrella abisal',4,'#dfb8ff',32,2],['Cometa azul',4,'#77a9ff',36,2],['Cofre hundido',3,'#d5ac68',24,2]
]
export const themes=[
 ['Lago del bosque','#8acbd4','#dbedc0','#527d73','#315c55','#3a827d','#174e61','#153442','#87b66d','trees'],
 ['Río de otoño','#e3b18a','#ffe4ad','#b87864','#865f4a','#638c84','#315c68','#284451','#d5a45d','autumn'],
 ['Costa coral','#87d4ed','#f7ddaf','#9bbaae','#5d8c82','#3bb4be','#1a6f94','#103e65','#e4bd9a','palm'],
 ['Lago helado','#a7cce9','#e9f5f7','#8ca9c2','#607e9a','#6baebf','#325d86','#273f63','#c2e2e9','snow'],
 ['Lago encantado','#b9a7e2','#e9ccf7','#8272ad','#554776','#7778b9','#484c91','#2f2e68','#c5a2df','magic'],
 ['Pantano de miel','#b9bb91','#e8d9a2','#82936a','#546d47','#78936a','#3d665d','#293f3f','#a8ad65','reeds'],
 ['Montaña azul','#82b3e0','#e2edf3','#789ab0','#4f7891','#64b0c7','#326987','#23475c','#9ac2af','mountain'],
 ['Lago Sakura','#e6bbd4','#fff0cb','#b693ad','#8d7b91','#93b9bb','#527d95','#393e68','#efafbd','sakura'],
 ['Costa de lluvia','#8199b8','#c8d0d8','#657b95','#45566d','#567b9c','#304d71','#24334d','#779da7','rain'],
 ['Costa lunar','#444971','#a6a6c9','#65648a','#414369','#527ba1','#304c7a','#1e3158','#9eaad0','night']
]
export function rngFor(seed){let a=2166136261;for(const c of String(seed)){a=Math.imul(a^c.charCodeAt(0),16777619)>>>0}return ()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const rand=(s,a,b)=>a+s.rand()*(b-a)
const base=[25,60,120,250,500]
function spawn(s,i){
 const depth=i%3, r=s.rand(),tier=r<.02?4:r<.08?3:r<.24?2:r<.55?1:0
 let choices=species.map((v,i)=>({v,i})).filter(o=>o.i!==25&&o.v[1]===tier&&(o.v[4]===depth||s.rand()<.25))
 if(!choices.length)choices=species.map((v,i)=>({v,i})).filter(o=>o.i!==25&&o.v[1]===tier)
 const id=depth===2&&s.rand()<.025?25:choices[Math.floor(s.rand()*choices.length)].i,v=species[id],size=Math.round(rand(s,72,135))
 const home=rand(s,255+depth*100,305+depth*100)
 return {id,x:rand(s,45,325),y:home,home,dir:s.rand()<.5?-1:1,phase:rand(s,0,6.28),size,kg:id===25?0:Math.round(v[3]*size*(tier+1)/55),speed:rand(s,.3,.86)*(1+tier*.12),slot:i}
}
export const profiles=['Tranquilo','Velocista','Buceador','Zigzag','Luchador','Tesoro']
export function profileOf(id){return id===25?5:[0,0,1,1,0,1,0,2,1,0,1,3,1,4,2,3,4,2,4,3,4,3,4,2,1][id]}
const patterns=[
 [['normal',58],['rest',35],['dive',30]],
 [['normal',30],['run',56],['rest',36],['run',47],['normal',32]],
 [['normal',36],['dive',60],['rest',40],['dive',44]],
 [['run',40],['run',42],['rest',34],['run',45],['run',39]],
 [['normal',30],['dive',47],['run',48],['rest',40],['run',50],['dive',37]],
 [['normal',65],['rest',35]]
]
export function phaseOf(s){const f=s.fish[s.fishSlot];if(!f)return {kind:'normal',side:0,remaining:1};const phases=patterns[profileOf(f.id)],total=phases.reduce((v,p)=>v+p[1],0);let t=Math.max(0,s.tick-s.fightTick)%total,cycle=Math.floor(Math.max(0,s.tick-s.fightTick)/total);for(let i=0;i<phases.length;i++){const [kind,n]=phases[i];if(t<n)return {kind,side:kind==='run'?((i+cycle)%2===0?1:-1)*f.dir:0,remaining:n-t};t-=n}return {kind:'normal',side:0,remaining:1}}
export function fresh(seed){
 const s={seed,rand:rngFor(seed),tick:0,theme:0,variant:0,weather:0,fish:[],mode:'ready',hx:185,hy:290,tx:185,ty:290,castTick:0,fishSlot:-1,biteUntil:0,tension:40,progress:0,hold:false,stress:0,rod:0,fightTick:0,attract:-1,attractTicks:0,jigUntil:0,lastJig:-1000,waitTick:0,phase:'normal',side:0,combo:0,bestCombo:0,score:0,count:0,weight:0,rare:0,legend:0,treasures:0,miss:0,casts:0,notice:'',noticeTick:0,last:null,seq:0,event:'',ended:false}
 s.theme=Math.floor(s.rand()*themes.length);s.variant=Math.floor(s.rand()*10);s.weather=Math.floor(s.rand()*3)
 for(let i=0;i<15;i++)s.fish.push(spawn(s,i))
 return s
}
function notify(s,event,msg){s.event=event;s.notice=msg;s.noticeTick=s.tick;s.seq++}
function reset(s,lost,msg){if(lost){s.miss++;s.combo=0;notify(s,'miss',msg)}else if(msg)notify(s,'tap',msg);s.mode='ready';s.hold=false;s.fishSlot=-1;s.stress=0;s.rod=0;s.attract=-1;s.attractTicks=0}
export function act(s,type,x=0,y=0){
 if(s.ended)return false
 if(type===0){if(s.mode!=='ready'||s.casts>=MAX_CASTS||!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>255||y<0||y>255)return false;s.tx=115+x*215/255;s.ty=246+y*304/255;s.hx=103;s.hy=SURFACE;s.castTick=s.tick;s.mode='cast';s.casts++;s.attract=-1;s.attractTicks=0;notify(s,'cast','');return true}
 if(type===1){
  if(s.mode==='sink'){s.ty=s.hy;s.mode='wait';s.waitTick=s.tick;notify(s,'tap','Profundidad fijada');return true}
  if(s.mode==='bite'){s.mode='fight';s.tension=43;s.progress=0;s.stress=0;s.hold=false;s.rod=0;s.fightTick=s.tick;s.phase='normal';s.side=0;notify(s,'strike','¡Enganchado!');return true}
  if(s.mode==='wait'&&s.tick-s.lastJig>=24){s.jigUntil=s.tick+20;s.lastJig=s.tick;notify(s,'tap','Señuelo en movimiento');return true}
  return false
 }
 if(type===2||type===3){if(s.mode!=='fight'||s.hold===(type===2))return false;s.hold=type===2;return true}
 if(type===4){if(!['sink','wait','bite'].includes(s.mode))return false;reset(s,false,'Señuelo recuperado');return true}
 if(type>=5&&type<=7){const rod=type===5?-1:type===6?1:0;if(s.mode!=='fight'||s.rod===rod)return false;s.rod=rod;return true}
 return false
}
export function step(s){
 if(s.ended)return
 s.tick++
 if(s.tick>=TICKS||s.casts>=MAX_CASTS&&s.mode==='ready'){s.ended=true;return}
 for(const f of s.fish){
  if((s.mode==='bite'||s.mode==='fight')&&f.slot===s.fishSlot)continue
  const p=profileOf(f.id);if(p===5){f.y=540;continue}
  let pace=f.speed*(p===1?1.1+.65*Math.sin(s.tick*.09+f.phase):1)
  const wave=p===2?20*Math.sin(s.tick*.029+f.phase):p===3?12*Math.sin(s.tick*.10+f.phase):5*Math.sin(s.tick*.04+f.phase)
  f.x+=pace*f.dir;if(f.x<25||f.x>335){f.dir*=-1;f.x=clamp(f.x,25,335)}
  f.y+=(clamp(f.home+wave,247,549)-f.y)*.06
 }
 if(s.mode==='cast'){
  const a=clamp((s.tick-s.castTick)/Math.round(13+(s.tx-115)/22),0,1);s.hx=103+(s.tx-103)*a;s.hy=SURFACE-Math.sin(a*Math.PI)*(35+(s.tx-115)*.22)
  if(a===1){s.mode='sink';s.hy=SURFACE;notify(s,'splash','Fija la profundidad')}
 }else if(s.mode==='sink'){
  s.hy=Math.min(s.ty,s.hy+2.35)
  if(s.hy>=s.ty){s.mode='wait';s.waitTick=s.tick;notify(s,'tap','Mueve el señuelo o espera')}
 }else if(s.mode==='wait'){
  const jig=s.tick<s.jigUntil,zone=jig?57:31
  const nearby=s.fish.filter(f=>Math.abs(f.y-s.hy)<zone&&Math.hypot(f.x-s.hx,f.y-s.hy)<zone+10).sort((a,b)=>Math.hypot(a.x-s.hx,a.y-s.hy)-Math.hypot(b.x-s.hx,b.y-s.hy))
  const f=nearby[0]
  if(f&&s.tick-s.waitTick>8){
   if(s.attract!==f.slot){s.attract=f.slot;s.attractTicks=0}
   const dx=s.hx-f.x,dy=s.hy-f.y;f.x+=dx*(jig?.13:.07);f.y+=dy*(jig?.14:.10);s.attractTicks++
   if(Math.hypot(dx,dy)<(jig?18:12)&&s.attractTicks>=9){s.fishSlot=f.slot;s.mode='bite';s.biteUntil=s.tick+Math.max(14,34-species[f.id][1]*4);notify(s,'bite','¡PICA! Toca ahora')}
  }else{s.attract=-1;s.attractTicks=0}
  if(s.mode==='wait'&&s.tick-s.waitTick>320)reset(s,false,'No picó · cambia de zona')
 }else if(s.mode==='bite'){
  const f=s.fish[s.fishSlot];f.x+=(s.hx-f.x)*.2;f.y+=(s.hy-f.y)*.2
  if(s.tick>s.biteUntil)reset(s,true,'¡Se escapó!')
 }else if(s.mode==='fight'){
  const f=s.fish[s.fishSlot],tier=species[f.id][1],p=phaseOf(s),wave=Math.sin(s.tick*.11+f.phase)
  s.phase=p.kind;s.side=p.side
  const correct=p.kind!=='run'||s.rod===-p.side
  let delta=s.hold?1.05+tier*.13:-1.25
  if(p.kind==='dive')delta+=s.hold?1.65:.70
  if(p.kind==='run')delta+=correct?(s.hold?.15:-.08):(s.hold?1.95:.73)
  if(p.kind==='rest')delta-=s.hold?.45:.34
  s.tension=clamp(s.tension+delta+wave*.13,0,100)
  const optimal=s.tension>=23&&s.tension<=79
  s.stress=s.tension>=94||s.tension<=7?s.stress+1:Math.max(0,s.stress-2)
  if(s.stress>=15){reset(s,true,s.tension>=94?'¡Sedal roto!':'¡Pez escapó!');return}
  if(p.kind==='dive'){if(s.hold)s.progress=Math.max(0,s.progress-.24)}
  else if(p.kind==='run'&&!correct){s.progress=Math.max(0,s.progress-.19)}
  else if(optimal&&s.hold)s.progress+=(p.kind==='rest'?2.15:1.28)/(1+tier*.23)
  else if(!optimal)s.progress=Math.max(0,s.progress-.12)
  f.x=clamp(s.tx+(p.kind==='run'?p.side*(22+tier*5):0)+Math.sin(s.tick*.16+f.phase)*9,20,340)
  f.y=clamp(s.ty-(s.ty-244)*Math.min(1,s.progress/100)+(p.kind==='dive'?24:0)+wave*6,241,557);s.hx=f.x;s.hy=f.y
  if(s.progress>=100){
   s.combo++;s.bestCombo=Math.max(s.bestCombo,s.combo)
   const points=f.id===25?180:Math.round(base[tier]*f.size/100+Math.min(5,s.combo-1)*8)
   s.score+=points;if(f.id===25)s.treasures++;else{s.count++;s.weight+=f.kg;s.rare+=tier>=2?1:0;s.legend+=tier===4?1:0}
   s.last={id:f.id,size:f.size,kg:f.kg,points,tick:s.tick};notify(s,'catch','+'+points+' · '+species[f.id][0]);s.fish[f.slot]=spawn(s,f.slot);reset(s,false,'')
  }
 }
}
export function result(s){const rank=s.count<MIN_FISH?-1:s.score>=2000?4:s.score>=1000?3:s.score>=500?2:s.score>=200?1:0;return {score:s.score,casts:s.casts,count:s.count,weight:s.weight,rare:s.rare,legend:s.legend,treasures:s.treasures,combo:s.bestCombo,miss:s.miss,rank,coins:rank<0?0:[5000,25000,100000,250000,500000][rank]}}
