// Standard MIDI File parser: format 0/1, PPQN, tempo map, channel programs, velocity, pan, volume and sustain.
function parseMidi(input, title='MIDI local') {
 const u=input instanceof Uint8Array?input:new Uint8Array(input); if(u.length>2_000_000)throw Error('MIDI superior a 2 MB');
 const dv=new DataView(u.buffer,u.byteOffset,u.byteLength);let p=0;const need=(n,end=u.length)=>{if(p+n>end)throw Error('MIDI incompleto')};
 const b=(end)=>{need(1,end);return u[p++]}; const word=()=>{need(2);const n=dv.getUint16(p);p+=2;return n};const long=()=>{need(4);const n=dv.getUint32(p);p+=4;return n};const tag=()=>{need(4);return String.fromCharCode(...u.slice(p,p+=4))};
 const vlq=end=>{let n=0;for(let i=0;i<4;i++){let x=b(end);n=n*128+(x&127);if(!(x&128))return n}throw Error('VLQ inválido')};
 if(tag()!=='MThd')throw Error('No es un MIDI estándar');const h=long();if(h<6||h>u.length-p)throw Error('Cabecera MIDI inválida');const start=p,format=word(),tracks=word(),division=word();p=start+h;
 if(format>1||!tracks||tracks>128||!division||(division&0x8000))throw Error('Solo MIDI 0/1 con división PPQN');
 const raw=[],tempos=[{tick:0,us:500000}],trackNames=[];let serial=0,maxTick=0;
 for(let tr=0;tr<tracks;tr++){if(tag()!=='MTrk')throw Error('Pista MIDI inválida');const size=long(),end=p+size;need(size);let tick=0,running=0;
  while(p<end){tick+=vlq(end);maxTick=Math.max(maxTick,tick);let status=b(end),first=null;if(status<128){if(!running)throw Error('Running status inválido');first=status;status=running}else if(status<240)running=status;else running=0;
   if(status===255){const type=b(end),len=vlq(end);need(len,end);if(type===81&&len===3){const us=u[p]*65536+u[p+1]*256+u[p+2];if(us)tempos.push({tick,us})}if(type===3&&len){trackNames.push(new TextDecoder().decode(u.slice(p,p+Math.min(len,100))))}p+=len;if(type===47)break;continue}
   if(status===240||status===247){const len=vlq(end);need(len,end);p+=len;continue}if(status>=240)throw Error('Evento MIDI no compatible');
   const kind=status&240,ch=status&15,a=first??b(end),v=(kind===192||kind===208)?0:b(end);if(a>127||v>127)throw Error('Datos MIDI inválidos');if(raw.length>=150000)throw Error('Demasiados eventos');raw.push({tick,kind,ch,a,v,serial:serial++});
  }p=end;
 }
 tempos.sort((a,b)=>a.tick-b.tick);const tm=[];for(const t of tempos){if(tm.length&&tm.at(-1).tick===t.tick)tm[tm.length-1]=t;else tm.push(t)}let sec=0;for(let i=0;i<tm.length;i++){if(i)sec+=(tm[i].tick-tm[i-1].tick)*tm[i-1].us/division/1e6;tm[i].sec=sec}
 const time=t=>{let lo=0,hi=tm.length-1;while(lo<hi){const m=Math.ceil((lo+hi)/2);if(tm[m].tick<=t)lo=m;else hi=m-1}const q=tm[lo];return q.sec+(t-q.tick)*q.us/division/1e6};
 const state=Array.from({length:16},()=>({program:0,vol:100,expr:127,pan:64,pedal:false,notes:new Map(),held:[]}));const notes=[];
 function timbre(p){if(p<8)return ['piano','piano','keys','keys','keys','keys','piano','pluck'][p];if(p<16)return 'bell';if(p<24)return 'keys';if(p<32)return p<26?'acoustic':p<29?'guitar':'power';if(p<40)return p<36?'pickbass':'bass';if(p<48)return p===45?'pluck':'strings';if(p<56)return 'strings';if(p<64)return 'brass';if(p<72)return 'brass';if(p<80)return 'flute';if(p<88)return 'lead';if(p<96)return 'pad';if(p<104)return 'spark';return 'pluck'}
 function drum(n){if(n===35||n===36)return 'kick';if([37,38,39,40].includes(n))return 'snare';if([49,51,52,55,57,59].includes(n))return 'crash';if([42,44,46].includes(n))return 'hat';return 'tick'}
 const round=x=>Math.round(x*10000)/10000;
 function finish(n,t){const st=time(n.tick),end=time(Math.max(t,n.tick+1));if(st>3600)return;notes.push([round(st),n.type,n.pitch,round(Math.max(.025,end-st)),round(n.vel),round(n.pan)])}
 function off(s,n,t){const q=s.notes.get(n);if(!q?.length)return;const a=q.shift();if(!q.length)s.notes.delete(n);if(s.pedal)s.held.push(a);else finish(a,t)}
 function release(s,t){for(const n of s.held)finish(n,t);s.held=[]}
 raw.sort((a,b)=>a.tick-b.tick||a.serial-b.serial);
 for(const e of raw){const s=state[e.ch];if(e.kind===192)s.program=e.a;else if(e.kind===176){if(e.a===7)s.vol=e.v;if(e.a===11)s.expr=e.v;if(e.a===10)s.pan=e.v;if(e.a===64){s.pedal=e.v>=64;if(!s.pedal)release(s,e.tick)}if(e.a===120||e.a===123){for(const n of s.notes.values())for(const a of n)finish(a,e.tick);s.notes.clear();release(s,e.tick)}}else if(e.kind===144&&e.v){const n={tick:e.tick,type:e.ch===9?drum(e.a):timbre(s.program),pitch:e.a,vel:Math.max(.015,e.v/127*s.vol/127*s.expr/127),pan:(s.pan-64)/64};const q=s.notes.get(e.a)||[];q.push(n);s.notes.set(e.a,q)}else if(e.kind===128||e.kind===144)off(s,e.a,e.tick)}
 for(const s of state){for(const ns of s.notes.values())for(const n of ns)finish(n,maxTick);release(s,maxTick)}
 if(!notes.length)throw Error('El MIDI no contiene notas reproducibles');if(notes.length>50000)throw Error('Máximo 50.000 notas por pista');notes.sort((a,b)=>a[0]-b[0]);const duration=Math.max(time(maxTick),...notes.map(e=>e[0]+e[3]));if(duration>3600)throw Error('Duración superior a una hora');
 return {title:String(title).slice(0,160),tracks,bpm:Math.round(60000000/tm[0].us),tempoChanges:tm.length,duration:round(duration),events:notes,trackNames};
}
export { parseMidi };
