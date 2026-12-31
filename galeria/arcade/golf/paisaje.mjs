// Original palette themes, 360x520 world, exact same collision bounds as motor.mjs.
export const themes=[
 {edge:'#223e3c',rim:'#e0c391',trim:'#826c53',grass:'#78b780',stripe:'#89c582',tuft:'#539665',light:'#b5df90',deep:'#3e7458',tree:['#265747','#3f8d62','#68b179','#a3d589'],sand:['#e9cc96','#ba9763'],water:['#3c7897','#66b4be','#b1e8d7'],stone:['#8a8981','#d2c4a9'],flower:['#fff1c9','#f6b3cc','#c5bded'],flag:'#f6ab91',decor:'flowers'},
 {edge:'#2d4541',rim:'#efc7d0',trim:'#a27883',grass:'#70b99b',stripe:'#88c8a7',tuft:'#4d9c80',light:'#b6e2bd',deep:'#36765e',tree:['#6b4f65','#b46d89','#e49ab1','#ffe1d7'],sand:['#f1d5b5','#bc9880'],water:['#477f9e','#70bcc7','#d0ede2'],stone:['#8f899d','#e0cbd7'],flower:['#f8c0e0','#fff1d5','#fff7ee'],flag:'#f16f9e',decor:'petals'},
 {edge:'#4a493a',rim:'#d9ac65',trim:'#8a6840',grass:'#a4b966',stripe:'#b6c879',tuft:'#809e58',light:'#e0d88e',deep:'#677c43',tree:['#62613e','#9b854b','#cdb65c','#f5db83'],sand:['#f1d59b','#c6a06a'],water:['#825b36','#d59b4e','#ffe0a2'],stone:['#8d8070','#dcc098'],flower:['#fff1af','#f7aa70','#fbf5dc'],flag:'#f47763',decor:'flowers'},
 {edge:'#344554',rim:'#b9c2c5',trim:'#767782',grass:'#739f91',stripe:'#83b3a0',tuft:'#528779',light:'#b0d4b9',deep:'#416f66',tree:['#35515c','#53717a','#8aa4a0','#c0ccbd'],sand:['#c9bcaa','#a69a8e'],water:['#46667c','#77a9bb','#c8dedd'],stone:['#777d8e','#ccd0d1'],flower:['#c5d5f6','#f8d8be','#f7f1df'],flag:'#eebd73',decor:'stones'},
 {edge:'#574437',rim:'#edcf99',trim:'#ad7850',grass:'#b5b56c',stripe:'#c6c781',tuft:'#8f9756',light:'#e5d68c',deep:'#788044',tree:['#59603e','#89974e','#b7b76b','#e1d693'],sand:['#f8d59b','#d2a374'],water:['#467f9d','#7ac6c8','#d8f2e0'],stone:['#ad846c','#e4ba91'],flower:['#fff3c6','#e99a77','#e1b9f2'],flag:'#c96d64',decor:'sand'},
 {edge:'#234854',rim:'#a6ced0',trim:'#658e92',grass:'#68b19c',stripe:'#7cc2aa',tuft:'#499987',light:'#b5dbad',deep:'#337f6b',tree:['#225b59','#337c72','#62b89a','#abdbc1'],sand:['#e9d8a5','#baa282'],water:['#285d83','#449dc0','#c0eaf3'],stone:['#7e979d','#ced9cd'],flower:['#fff4bd','#c7ddf9','#f7b7da'],flag:'#ffae70',decor:'flowers'},
 {edge:'#493c4e',rim:'#c3a59c',trim:'#8c6a74',grass:'#91a274',stripe:'#aab786',tuft:'#708d62',light:'#d3d5a0',deep:'#536e55',tree:['#5e4a50','#996658','#cc8f65','#f1bd8b'],sand:['#d9c496','#b49b7a'],water:['#425d74','#7ba2ad','#c9dbd2'],stone:['#967c82','#dbc1bb'],flower:['#ffbdd4','#f7e0b4','#cfbae8'],flag:'#f9b1c1',decor:'mushrooms'},
 {edge:'#163e48',rim:'#b8d8ba',trim:'#527f75',grass:'#54ad83',stripe:'#69bd90',tuft:'#378f6d',light:'#a6db8e',deep:'#286b5a',tree:['#1d5b52','#287f62','#56b586','#99dcb1'],sand:['#e9d5aa','#b49d7b'],water:['#275e83','#43a3b0','#bef0dc'],stone:['#71918b','#c2d9bf'],flower:['#fff1ba','#b9ece7','#edbed8'],flag:'#f6da92',decor:'flowers'},
 {edge:'#513a55',rim:'#edcaa6',trim:'#986a80',grass:'#849a79',stripe:'#9aab85',tuft:'#627e68',light:'#c7d2ad',deep:'#52685e',tree:['#514961','#805c83','#bf859d','#e5b8bf'],sand:['#ecbe98','#bc8c75'],water:['#515a85','#9398c6','#e8d9e1'],stone:['#8e768a','#d7afb6'],flower:['#ffe6bd','#f6acc5','#d9c5f7'],flag:'#ffcc88',decor:'petals'},
 {edge:'#252943',rim:'#d8c2f0',trim:'#645b83',grass:'#668696',stripe:'#788fa6',tuft:'#496d82',light:'#c4cde0',deep:'#395268',tree:['#384260','#585d8c','#8885be','#c9c2ec'],sand:['#e4d0b1','#9e8d9d'],water:['#303e73','#545eaa','#a9c9f3'],stone:['#797ca0','#cec5df'],flower:['#fff1b6','#ecc8fa','#b0e0fc'],flag:'#ffda92',decor:'stars'}
]
const rect=(g,x,y,w,h,c)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(x,y,w,h)}
const ellipse=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()}
const disk=(g,x,y,r,c)=>ellipse(g,x,y,r,r,c)
function rounded(g,x,y,w,h,r,c){g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()}
function tree(g,x,y,t,i,time){
 ellipse(g,x+7,y+10,23,13,'#203b3c48');rect(g,x-4,y-3,8,23,'#78543d');rect(g,x-3,y+3,2,14,'#c18c63')
 // Canopy size stays visually close to the collision circle.
 const [dark,mid,lit,shine]=t.tree; x+=Math.sin(time/570+i*1.7)*1.7; y+=Math.sin(time/900+i)*.6
 disk(g,x,y-3,19,dark);disk(g,x-8,y-6,13,mid);disk(g,x+8,y-7,13,mid);disk(g,x-2,y-14,13,lit);disk(g,x+6,y-11,9,lit);disk(g,x-8,y-16,6,shine);disk(g,x+10,y-15,4,shine)
 for(let k=0;k<9;k++)rect(g,x-11+(k*7+i)%22,y-15+(k*9)%17,2,2,shine)
}
function flowers(g,x,y,t,i){
 const c=t.flower[i%3]
 if(t.decor==='petals'){rect(g,x,y,2,1,c);rect(g,x+2,y+1,1,2,c);return}
 if(t.decor==='mushrooms'){rect(g,x,y+1,2,4,'#eee6ca');ellipse(g,x+1,y,4,2,c);rect(g,x-1,y-1,1,1,'#fff4dd');return}
 if(t.decor==='stones'){ellipse(g,x+1,y+2,3,2,t.stone[0]);rect(g,x,y,2,1,t.stone[1]);return}
 rect(g,x,y,1,4,t.deep);rect(g,x-2,y-2,5,3,c);rect(g,x-1,y-3,3,5,c);rect(g,x,y-1,1,1,'#e5b952')
}
function inside(x,y,r,p=6){return x>=r[0]-p&&x<=r[0]+r[2]+p&&y>=r[1]-p&&y<=r[1]+r[3]+p}
export function paintTerrain(g,c,index){
 const t=themes[c.theme]||themes[0]
 rect(g,0,0,360,520,t.edge);rounded(g,4,4,352,512,10,t.trim);rounded(g,8,8,344,504,7,t.rim);rounded(g,13,13,334,494,5,t.deep);rect(g,15,15,330,490,t.grass)
 // Wide mown stripes with subtle alternating highlights.
 g.save();g.beginPath();g.rect(15,15,330,490);g.clip()
 if(c.variant%3===0){for(let y=15;y<505;y+=32)rect(g,15,y,330,16,t.stripe)}
 else if(c.variant%3===1){g.translate(180,260);g.rotate(c.variant%2?-.30:.34);for(let y=-400;y<400;y+=38)rect(g,-440,y,880,19,t.stripe)}
 else {for(let x=15;x<345;x+=43)for(let y=15;y<505;y+=43)if((Math.floor((x-15)/43)+Math.floor((y-15)/43))%2===0)rect(g,x,y,43,43,t.stripe)}
 g.restore()
 // Soft lawn patches, clearly decorative, without altering terrain or collision.
 g.save();g.globalAlpha=.16;for(let i=0;i<8;i++){const x=35+(i*73+c.variant*23)%290,y=40+(i*91+c.variant*37)%430;ellipse(g,x,y,20+(i%3)*8,11+(i%4)*4,t.light)}g.restore()
 const reserved=[...c.sand,...c.water,...c.walls]
 for(let i=0;i<330;i++){const x=20+(i*71+c.variant*39)%320,y=20+(i*113+c.variant*17)%480;if(reserved.some(r=>inside(x,y,r)))continue;if(Math.hypot(x-c.tee[0],y-c.tee[1])<30||Math.hypot(x-c.cup[0],y-c.cup[1])<38||c.trees.some(p=>Math.hypot(x-p[0],y-p[1])<25))continue
  if(i%13===0)flowers(g,x,y,t,i);else{rect(g,x,y,1,2,t.tuft);if(i%3===0)rect(g,x+2,y-1,2,1,t.light)}
 }
 // Patterned stone/wood edge, not an extra obstacle.
 for(let i=0;i<20;i++){const y=22+i*25;rounded(g,6,y,6,18,2,i%2?t.rim:t.trim);rounded(g,348,y,6,18,2,i%2?t.rim:t.trim)}
 for(const [x,y,w,h] of c.sand){rounded(g,x-3,y-3,w+6,h+6,4,t.sand[1]);rect(g,x,y,w,h,t.sand[0]);rect(g,x,y,w,2,'#fff2c580');rect(g,x,y+h-3,w,3,t.sand[1]);for(let i=0;i<39;i++){const xx=x+3+(i*37)%Math.max(1,w-6),yy=y+3+(i*19)%Math.max(1,h-6);rect(g,xx,yy,2,1,i%2?t.sand[1]:'#fff3ce')}}
 for(const [x,y,w,h] of c.water){rounded(g,x-2,y-2,w+4,h+4,3,t.deep);rect(g,x,y,w,h,t.water[0]);rect(g,x+2,y+2,w-4,h-4,t.water[1]);rect(g,x+4,y+4,w-8,2,t.water[2]);rect(g,x+3,y+h-5,w-6,3,t.water[0]);for(let i=0;i<Math.floor(w/19);i++){const xx=x+5+i*19;rect(g,xx,y+2,9,1,t.water[2]);if(i%2)rect(g,xx,y+h-3,6,1,t.water[2])}}
 for(const [x,y,w,h] of c.bridges||[]){rect(g,x,y,w,h,'#77593e');if(w>=h){for(let yy=y;yy<y+h;yy+=7){rect(g,x,yy,w,Math.min(6,y+h-yy),'#bd9466');rect(g,x,yy,w,1,'#efd0a1')}}else{for(let xx=x;xx<x+w;xx+=7){rect(g,xx,y,Math.min(6,x+w-xx),h,'#bd9466');rect(g,xx,y,1,h,'#efd0a1')}}}

 for(const [x,y,w,h] of c.walls){rounded(g,x+2,y+4,w,h,3,'#203b3c60');rect(g,x,y,w,h,t.stone[0]);rect(g,x,y,w,3,t.stone[1]);rect(g,x,y+h-3,w,3,t.trim);for(let i=0;i<w;i+=20){rect(g,x+i,y+3,2,h-5,t.trim);rect(g,x+i+4,y+5,Math.min(12,w-i-4),2,t.stone[1])}}

 const [cx,cy]=c.cup;ellipse(g,cx,cy,32,28,t.deep);ellipse(g,cx,cy,29,25,t.light);ellipse(g,cx,cy,21,19,t.stripe);disk(g,cx,cy,9,'#263b38');disk(g,cx+1,cy+1,6,'#102728')
 const [tx,ty]=c.tee;rect(g,tx-16,ty+9,32,3,t.light);rect(g,tx-21,ty+7,4,8,'#fff2d2');rect(g,tx+17,ty+7,4,8,'#fff2d2')
 // Thematic corner marker engraved into border, leaving play area untouched.
 rect(g,19,17,24,2,t.light);for(let i=0;i<Math.min(10,c.tier);i++)rect(g,19+i*3,20,2,2,t.rim)
}
export function paintMotion(g,c,index,time,collected=[]){
 const t=themes[c.theme]||themes[0]
 for(const [x,y,w,h] of c.water){for(let i=0;i<12;i++){const xx=x+5+(i*37+Math.floor(time/150))%Math.max(1,w-18),yy=y+6+i*(h-12)/12;rect(g,xx,yy,9+(i%4),1,t.water[2]);rect(g,xx+2,yy+2,3,1,t.water[0])}}
 // Gently swaying canopies and occasional petals; physical tree centers stay fixed.
 c.trees.forEach((p,i)=>tree(g,...p,t,i,time))
 for(let i=0;i<7;i++){const x=22+(i*59+Math.floor(time/80))%316,y=35+(i*91+c.variant*17)%440;if(Math.sin(time/740+i)>.6)rect(g,x,y,2,1,t.flower[i%3])}
 for(const [i,p] of (c.stars||[]).entries())if(!collected.includes(i)){
  const [x,y]=p,pulse=1+Math.sin(time/350+i)*.12
  ellipse(g,x,y+4,9,4,'#263b3848');disk(g,x,y,10*pulse,'#fff3aa50')
  g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=(k%2?4.2:9)*pulse;const xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r;if(k===0)g.moveTo(xx,yy);else g.lineTo(xx,yy)}g.closePath();g.fillStyle='#f9d36d';g.fill();g.strokeStyle='#a16b37';g.lineWidth=1.4;g.stroke();rect(g,x-2,y-4,2,2,'#fff8d0')
  if(Math.sin(time/230+i)>.5){rect(g,x+9,y-7,4,1,'#fff8d0');rect(g,x+10,y-8,1,3,'#fff8d0')}
 }
 const [cx,cy]=c.cup;rect(g,cx-1,cy-29,3,29,'#e8e2b6');g.fillStyle=t.flag;g.beginPath();g.moveTo(cx+2,cy-29);g.lineTo(cx+24,cy-21+Math.sin(time/170)*3);g.lineTo(cx+2,cy-14);g.fill()
}
