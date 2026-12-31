import {species,colors,rngFor,W,H,SURFACE} from './motor.mjs'
export function makePainter(canvas,atlas,seed,art={}){
 const g=canvas.getContext('2d'),r=rngFor(seed+':motion'),particles=[],decor=Array.from({length:10},(_,i)=>({x:i<5?5+r()*42:314+r()*40,y:550+r()*27,h:16+r()*39,phase:r()*6.28}))
 let lastSeq=-1
 const night=!!art.night
 const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
 const ellipse=(c,x,y,rx,ry,col)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
 const line=(c,pts,col,width=1)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 const ready=im=>im?.complete&&im.naturalWidth>0
 function fish(f,t,selected=false){
  const [name,tier,col,length]=species[f.id],l=Math.max(21,length*f.size/100*1.9),w=l,h=l*64/72,x=f.x,y=f.y+(!selected?Math.sin(t*1.9+f.phase)*1.5:0),dir=selected?(x>103?-1:1):f.dir
  if(f.id===25){rect(g,x-11,y-7,22,14,'#654630');rect(g,x-12,y-9,24,7,'#b88945');rect(g,x-9,y-9,3,16,'#e4be70');rect(g,x+6,y-9,3,16,'#e4be70');rect(g,x-2,y-3,4,5,'#ffeaaa');return}
  if(ready(art.fish)){
   g.save();g.translate(x,y);g.scale(dir,1);g.imageSmoothingEnabled=true
   const sx=(f.id%5)*72,sy=Math.floor(f.id/5)*64,wave=Math.sin(t*(7+tier)+f.phase),tail=18/72*w
   // Tilt and flutter the tail segment; body remains sharp and anchored.
   g.drawImage(art.fish,sx,sy,18,64,-w/2+wave*1.4,-h/2+wave*1.5,tail-wave*1.4,h)
   g.drawImage(art.fish,sx+18,sy,54,64,-w/2+tail,-h/2,w-tail,h)
   g.restore()
  }else{ellipse(g,x,y,l*.45,l*.22,col)}
  if(tier>=3){g.strokeStyle=tier===4?'#ffdc7760':'#d1adf046';g.beginPath();g.ellipse(x,y,w*.48,h*.32,0,0,Math.PI*2);g.stroke()}
  if(selected){g.strokeStyle='#fff6bbdd';g.setLineDash([3,4]);g.strokeRect(x-w*.51,y-h*.45,w*1.02,h*.90);g.setLineDash([])}
 }
 function alexia(s,t){
  // Eight generated, illustrated RGBA poses, sliced and anchored at the same seat point.
  const x=71,y=106,k=1
  let frame=0
  if(s.mode==='cast')frame=s.tick-s.castTick<6?1:2
  else if(s.mode==='fight'){frame=s.rod<0?4:s.rod>0?5:s.hold?(Math.floor(t*3)%2?3:4):3}
  else if(s.mode==='bite')frame=4
  else if(s.last&&s.tick-s.last.tick<43)frame=6
  else if(s.event==='miss'&&s.tick-s.noticeTick<43)frame=7
  const hands=[[63,52],[28,29],[76,33],[60,44],[58,36],[73,37],[44,38],[61,58]]
  const tips=[[101,23],[-8,2],[113,4],[98,26],[86,0],[113,13],[95,50],[103,64]]
  const h=hands[frame],p=tips[frame],hand=[x+h[0]*k,y+h[1]*k],tip=[x+p[0]*k,y+p[1]*k],bend=[(hand[0]+tip[0])/2+2,(hand[1]+tip[1])/2-5+(s.mode==='fight'?s.tension*.05:0)]
  // draw the rod before the body, so grip is integrated with the artwork.
  g.beginPath();g.moveTo(...hand);g.quadraticCurveTo(...bend,...tip);g.strokeStyle='#483c3b';g.lineWidth=2.8;g.stroke()
  g.beginPath();g.moveTo(...hand);g.quadraticCurveTo(...bend,...tip);g.strokeStyle='#e6c48d';g.lineWidth=1;g.stroke()
  ellipse(g,hand[0]-2,hand[1]+3,3.6,3.6,'#465a6f');ellipse(g,hand[0]-2,hand[1]+3,1.8,1.8,'#c1cdd1')
  g.imageSmoothingEnabled=false
  if(atlas?.complete&&atlas.naturalWidth>=896)g.drawImage(atlas,frame*112,0,112,112,x,y,112*k,112*k)
  return tip
 }
 function draw(s,t,aim=null){
  const bg=night?art.noche:art.dia
  if(ready(bg)){g.drawImage(bg,0,0,W,H)
   // Animate only the surface-reflection region, never the dock or the whole viewport.
   g.save();g.beginPath();g.rect(139,176,221,44);g.clip()
   for(let i=0;i<9;i++){const yy=176+i*5,dx=Math.sin(t*2.2+i*.9)*1.5;g.drawImage(bg,138,yy,222,5,138+dx,yy,222,5)}
   g.restore()
  }
  else{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,night?'#222d56':'#8ec5d7');gr.addColorStop(.38,'#478c9d');gr.addColorStop(1,'#173b52');g.fillStyle=gr;g.fillRect(0,0,W,H)}
  // Moving waterfall, lake reflections and refracted shafts without moving the actual backdrop.
  for(let i=0;i<12;i++){const x=286+(i%6)*3,y=129+((t*35+i*7)%43);rect(g,x,y,1,3+i%3,night?'#b9e9ff70':'#e6faff88')}
  for(let i=0;i<32;i++){const x=(i*57+t*(4+i%3))%385-15,y=177+(i*13)%45+Math.sin(t*2+i)*1.4; if(x<138&&y<200)continue;line(g,[[x,y],[x+5+i%9,y],[x+13+i%11,y+1]],night?'#95d8ff42':'#e1ffed53',1)}
  g.save();g.globalAlpha=night?.075:.09
  for(let i=0;i<7;i++){const x=154+i*22+Math.sin(t*.37+i)*12,y=220;g.fillStyle='#d8ffe4';g.beginPath();g.moveTo(x,y);g.lineTo(x+5,y);g.lineTo(x-80,540);g.lineTo(x-102,540);g.closePath();g.fill()}
  g.restore()
  for(let i=0;i<24;i++){const x=(i*53+Math.sin(t+i)*11)%360,y=555-((t*(6+i%5)+i*31)%329);g.strokeStyle='#d4ffff55';g.beginPath();g.arc(x,y,1+i%3,0,Math.PI*2);g.stroke()}
  for(const p of decor){const w=Math.sin(t*1.45+p.phase)*7;g.beginPath();g.moveTo(p.x,p.y);g.quadraticCurveTo(p.x+w,p.y-p.h*.5,p.x+w*1.4,p.y-p.h);g.lineWidth=1.5;g.strokeStyle=night?'#52a9a8a0':'#9cca7da0';g.stroke()}
  for(let i=0;i<12;i++){const x=8+i*11+Math.sin(t*.55+i)*6,y=21+i*7+Math.cos(t*.8+i)*3;rect(g,x,y,2,1,night?'#86c8b527':'#d7f5b839')}
  if(night){for(let i=0;i<15;i++){const x=12+(i*61)%340+Math.sin(t+i)*7,y=98+(i*29)%71+Math.cos(t*.9+i)*4;const a=(Math.sin(t*2+i)+1)/2;g.globalAlpha=a*.55;ellipse(g,x,y,2.4,2.4,'#fff8b1');g.globalAlpha=a;ellipse(g,x,y,.85,.85,'#fff9d4')}g.globalAlpha=1}
  if(s.weather===2){for(let i=0;i<45;i++){const x=(i*37+t*11)%370,y=(i*23+t*75)%220;line(g,[[x,y],[x-3,y+7]],'#dbf0ff42',1)}}
  for(const f of s.fish)fish(f,t,f.slot===s.fishSlot)
  const rodTip=alexia(s,t)
  if(s.mode!=='ready'){
   const rod=rodTip,hx=s.hx,hy=s.hy;g.beginPath();g.moveTo(...rod);g.quadraticCurveTo((rod[0]+hx)/2,Math.min(hy,220)-10,hx,hy);g.strokeStyle='#f2f3cfdd';g.lineWidth=1;g.stroke();ellipse(g,hx,Math.min(220,hy),4.5,2.5,'#e88c72');rect(g,hx-1,Math.min(220,hy)-6,2,7,'#fff0d5');ellipse(g,hx,hy,1.7,1.7,'#f7e7aa')
   if(s.mode==='bite'){ellipse(g,hx,hy-21,9,10,'#fff2b8');g.fillStyle='#8d523b';g.font='bold 13px sans-serif';g.textAlign='center';g.fillText('!',hx,hy-17)}
  }
  if(aim){g.setLineDash([4,5]);g.beginPath();g.moveTo(...rodTip);g.quadraticCurveTo((rodTip[0]+aim.x)/2,105,aim.x,220);g.strokeStyle='#fff6c6';g.stroke();line(g,[[aim.x,220],[aim.x,aim.y]],'#fff6c6',1);g.setLineDash([]);g.strokeStyle='#fff1b4';g.beginPath();g.arc(aim.x,aim.y,13,0,Math.PI*2);g.stroke();g.fillStyle='#fff1b4';g.font='10px sans-serif';g.textAlign='center';g.fillText(Math.round((aim.y-220)/12)+'m',aim.x,aim.y-20)}
  for(let m=5;m<=25;m+=5){const y=220+m*12;line(g,[[346,y],[355,y]],'#e4ffed80',1);g.font='9px sans-serif';g.fillStyle='#e4ffede0';g.textAlign='right';g.fillText(m+'m',341,y+3)}
  if(s.mode==='sink'||s.mode==='wait'){g.font='10px sans-serif';g.fillStyle='#eff9d8';g.textAlign='left';g.fillText(Math.round((s.hy-220)/12)+'m',Math.min(318,s.hx+7),s.hy-6)}
  if(s.mode==='wait'||s.mode==='sink'||s.mode==='bite'){for(let i=0;i<2;i++){const rr=(t*12+i*11)%22;g.globalAlpha=1-rr/25;g.strokeStyle='#d8f6d3';g.beginPath();g.ellipse(s.hx,221,rr+2,rr*.22+1,0,0,Math.PI*2);g.stroke()}g.globalAlpha=1}
  if(lastSeq!==s.seq){lastSeq=s.seq;if(['splash','catch','bite'].includes(s.event))for(let i=0;i<15;i++)particles.push({x:s.hx,y:220,vx:Math.sin(i*2)*1.7,vy:-1-i%4*.7,life:1})}
  for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.1;p.life-=.026;if(p.life<=0){particles.splice(i,1);continue}g.globalAlpha=p.life;rect(g,p.x,p.y,2,2,'#dcfaff')}g.globalAlpha=1
 }
 return {draw}
}
