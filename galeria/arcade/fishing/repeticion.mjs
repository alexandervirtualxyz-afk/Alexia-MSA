import {fresh,act,step,result,TICKS} from './motor.mjs'
// Compact events: delta ticks + action packed in two bytes; cast adds XY.
export function pack(events,end){
 let prev=0,bytes=[end>>8,end&255]
 for(const e of events){const [tick,type,x,y]=e,d=tick-prev;if(d<0||d>8191||type>7)throw Error('replay');const n=d*8+type;bytes.push(n>>8,n&255);if(type===0)bytes.push(x,y);prev=tick}
 return Uint8Array.from(bytes)
}
export function replay(seed,bytes){
 if(bytes.length<2||bytes.length>2400)return null
 const end=bytes[0]*256+bytes[1];if(end<100||end>TICKS)return null
 const s=fresh(seed);let i=2,tick=0,events=0,perTick=0
 while(i<bytes.length){
  if(i+2>bytes.length||++events>800)return null
  const n=bytes[i++]*256+bytes[i++],d=n>>3,type=n&7;tick+=d
  if(type>7||tick>=end||tick<s.tick)return null
  perTick=d===0?perTick+1:1;if(perTick>4)return null
  while(s.tick<tick&&!s.ended)step(s)
  if(s.tick!==tick||s.ended)return null
  let x=0,y=0;if(type===0){if(i+2>bytes.length)return null;x=bytes[i++];y=bytes[i++]}
  if(!act(s,type,x,y))return null
 }
 while(s.tick<end&&!s.ended)step(s)
 if(s.tick!==end||end<600&&!s.ended&&s.count<4)return null
 return {...result(s),ticks:end}
}
