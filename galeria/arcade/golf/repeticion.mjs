// Two bytes per shot. Identical quantization in browser and bot.
export function quantize(dx,dy){
 if(!Number.isFinite(dx)||!Number.isFinite(dy))return null
 const d=Math.hypot(dx,dy)
 if(d<5)return null
 const k=Math.min(1,100/d),x=Math.round(dx*k),y=Math.round(dy*k)
 if(Math.hypot(x,y)<5)return null
 return [x,y]
}
export function packShots(shots){
 const arr=[]
 for(const [x,y] of shots)arr.push(x+100,y+100)
 return Uint8Array.from(arr)
}
