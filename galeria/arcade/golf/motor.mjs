export const W=360,H=520,R=5
export const limit=c=>c.par+4
export function contains(x,y,a){return x>=a[0]&&x<=a[0]+a[2]&&y>=a[1]&&y<=a[1]+a[3]}
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export function newBall(c){return {x:c.tee[0],y:c.tee[1],vx:0,vy:0,strokes:0,origin:[...c.tee],moving:false,result:null,collected:[]}}
export function hit(b,dx,dy){if(b.moving||b.result)return false;const d=Math.hypot(dx,dy);if(d<5)return false;const v=Math.min(d,100)*.115;b.vx=dx/d*v;b.vy=dy/d*v;b.origin=[b.x,b.y];b.moving=true;b.strokes++;return true}
export function step(b,c){
 if(!b.moving||b.result)return null
 // fixed 120 Hz substeps; maximum travel per step < wall thickness.
 const px=b.x,py=b.y; b.x+=b.vx*.5;b.y+=b.vy*.5
 if(b.x<15+R||b.x>W-15-R){b.x=clamp(b.x,15+R,W-15-R);b.vx*=-.74}
 if(b.y<15+R||b.y>H-15-R){b.y=clamp(b.y,15+R,H-15-R);b.vy*=-.74}
 for(const [x,y,w,h] of c.walls){
  if(b.x+R>x&&b.x-R<x+w&&b.y+R>y&&b.y-R<y+h){
   if(px+R<=x||px-R>=x+w){b.x=px;b.vx*=-.76}
   else if(py+R<=y||py-R>=y+h){b.y=py;b.vy*=-.76}
   else {b.x=px;b.y=py;b.vx*=-.65;b.vy*=-.65}
  }
 }
 for(const [x,y] of c.trees){const dx=b.x-x,dy=b.y-y,d=Math.hypot(dx,dy),r=17+R;if(d<r&&d>0){const nx=dx/d,ny=dy/d;b.x=x+nx*r;b.y=y+ny*r;const dot=b.vx*nx+b.vy*ny;if(dot<0){b.vx-=1.7*dot*nx;b.vy-=1.7*dot*ny}}}
 if(c.water.some(a=>contains(b.x,b.y,a))){b.x=b.origin[0];b.y=b.origin[1];b.strokes=Math.min(limit(c),b.strokes+1);b.vx=b.vy=0;b.moving=false;if(b.strokes>=limit(c))b.result='limit';return b.result||'water'}
 for(const [i,p] of (c.stars||[]).entries())if(!b.collected.includes(i)&&Math.hypot(b.x-p[0],b.y-p[1])<13)b.collected=[...b.collected,i]
 const speed=Math.hypot(b.vx,b.vy);
 if(Math.hypot(b.x-c.cup[0],b.y-c.cup[1])<10&&speed<5.5){[b.x,b.y]=c.cup;b.vx=b.vy=0;b.moving=false;b.result='hole';return 'hole'}
 const friction=c.sand.some(a=>contains(b.x,b.y,a)) ? .972 : .9935;b.vx*=friction;b.vy*=friction
 if(Math.hypot(b.vx,b.vy)<.105){b.vx=b.vy=0;b.moving=false;if(b.strokes>=limit(c))b.result='limit';return b.result||'stop'}
 return null
}
export function classify(rows){const strokes=rows.reduce((s,r)=>s+r.strokes,0),points=rows.reduce((s,r)=>s+(r.done?Math.max(1,100+(r.par-r.strokes)*20)+10*Math.min(2,Math.max(0,r.stars||0)):0),0);const holes=rows.filter(r=>r.done).length
 const stars=rows.reduce((s,r)=>s+(r.done?Math.min(2,r.stars||0):0),0)
 const tier=points>=1200?'perfecto':points>=1000?'oro':points>=780?'plata':points>=500?'cobre':'consuelo'
 return {strokes,points,holes,stars,tier}}
