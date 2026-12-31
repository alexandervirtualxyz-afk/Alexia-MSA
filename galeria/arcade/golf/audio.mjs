// MSA Golf: original mellow lounge score and synthetic sound effects, no audio downloads.
export function createGolfAudio(){
 let context=null,master,music,fx,noise,timer=null,enabled=true,beat=0,next=0,lastBounce=0
 const bpm=82, eighth=60/bpm/2
 const chords=[[60,64,67,71,74],[57,60,64,67,71],[62,65,69,72,76],[55,59,62,65,69],[64,67,71,74,78],[57,61,64,67,71],[62,65,69,72,76],[55,59,62,65,69]]
 const roots=[48,45,50,43,52,45,50,43]
 // An original sparse melodic phrase; -1 is a rest.
 const phrase=[76,-1,79,-1,74,-1,71,-1,72,-1,76,79,-1,76,-1,71,77,-1,76,-1,72,-1,69,-1,71,-1,74,-1,69,-1,67,-1,79,-1,78,-1,74,-1,71,-1,73,-1,76,-1,71,-1,69,-1,77,-1,76,-1,72,-1,69,-1,74,-1,71,-1,67,-1,69,-1]
 const hz=n=>440*Math.pow(2,(n-69)/12)
 function init(){
  if(context)return true
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!Audio)return false
  context=new Audio();master=context.createGain();master.gain.value=.60;master.connect(context.destination)
  music=context.createGain();music.gain.value=.63;music.connect(master)
  fx=context.createGain();fx.gain.value=.80;fx.connect(master)
  noise=context.createBuffer(1,context.sampleRate,context.sampleRate)
  const samples=noise.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  return true
 }
 function osc(freq,at,dur,vol,type='sine',target=music,to=null,attack=.012){
  if(!context||!target)return
  const o=context.createOscillator(),a=context.createGain();o.type=type;o.frequency.setValueAtTime(freq,at)
  if(to)o.frequency.exponentialRampToValueAtTime(Math.max(30,to),at+dur*.78)
  a.gain.setValueAtTime(.0001,at);a.gain.linearRampToValueAtTime(vol,at+Math.min(attack,dur*.25));a.gain.exponentialRampToValueAtTime(.0001,at+dur)
  o.connect(a);a.connect(target);o.start(at);o.stop(at+dur+.005)
 }
 function brushed(at,dur,vol,freq,q=0.8,target=music){
  const n=context.createBufferSource(),f=context.createBiquadFilter(),a=context.createGain()
  n.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=q
  a.gain.setValueAtTime(.0001,at);a.gain.linearRampToValueAtTime(vol,at+.005);a.gain.exponentialRampToValueAtTime(.0001,at+dur)
  n.connect(f);f.connect(a);a.connect(target);n.start(at,Math.random()*.3,Math.min(dur,.65));n.stop(at+dur)
 }
 function piano(m,at,vol,dur=.64){osc(hz(m),at,dur,vol,'sine');osc(hz(m)*2,at,.20,vol*.20,'sine')}
 function schedule(){
  if(!enabled||!context||context.state!=='running'||document.hidden)return
  const n=context.currentTime
  if(next<n-.1)next=n+.04
  while(next<n+.22){
   const bar=Math.floor(beat/8)%8,k=beat%8,t=next+(k%2 ? .035 : 0)
   if(k===0||k===4){for(const [i,note] of chords[bar].entries())piano(note,t+i*.012,k===0 ? .027 : .018,k===0?1.2:.85)}
   if(k===0||k===2||k===4||k===6){const bass=roots[bar]+(k===2?7:k===6?3:0);osc(hz(bass),t,.44,.080,'triangle');osc(hz(bass)*2,t,.13,.010,'sine')}
   brushed(t,.085,k%2 ? .023 : .012,k%2?6200:3800)
   if(k===2||k===6)brushed(t,.16,.030,1300,1.2)
   const note=phrase[beat%phrase.length];if(note>=0)piano(note,t+.04,.038,.76)
   if(k===0||k===4)osc(62,t,.12,.023,'sine',music,45,.008)
   beat=(beat+1)%64;next+=eighth
  }
 }
 function stopTimer(){if(timer!==null){clearInterval(timer);timer=null}}
 async function start(){
  if(!enabled)return false
  try{if(!init())return false;await context.resume();if(!enabled||document.hidden)return false
   master.gain.setTargetAtTime(.60,context.currentTime,.035)
   if(timer===null){next=context.currentTime+.05;timer=setInterval(schedule,90);schedule()}
   return true
  }catch{stopTimer();return false}
 }
 function setEnabled(value){enabled=Boolean(value);if(!enabled){stopTimer();if(context)master.gain.setTargetAtTime(.0001,context.currentTime,.03);return Promise.resolve(false)}return start()}
 function sfx(kind){
  if(!enabled||!context||context.state!=='running'||document.hidden)return
  const t=context.currentTime+.005
  if(kind==='hit'){brushed(t,.07,.20,2400,1.4,fx);osc(510,t,.08,.11,'triangle',fx,136,.004)}
  else if(kind==='bounce'){if(t-lastBounce<.085)return;lastBounce=t;brushed(t,.055,.095,1600,.65,fx);osc(245,t,.09,.09,'sine',fx,130,.004)}
  else if(kind==='water'){brushed(t,.38,.18,760,.8,fx);osc(380,t,.20,.065,'sine',fx,95,.01);osc(560,t+.09,.17,.04,'sine',fx,190)}
  else if(kind==='hole'){osc(810,t,.095,.06,'triangle',fx,270,.003);osc(420,t+.05,.16,.08,'sine',fx,110,.005)
   for(let i=0;i<22;i++){const at=t+.14+i*.045+Math.random()*.047;brushed(at,.065+Math.random()*.05,.06+Math.random()*.045,1350+Math.random()*1900,1.1,fx);if(i%3===0)brushed(at+.009,.045,.041,4800,.8,fx)}
   for(const [i,n] of [72,76,79].entries())osc(hz(n),t+.10+i*.125,.30,.055,'triangle',fx)}
  else if(kind==='fail'){// soft, cartoon stadium boo: filtered crowd-like vocal glides
   for(let i=0;i<6;i++){const at=t+i*.048,f=147+i*8+Math.random()*13;osc(f,at,.58,.035,'triangle',fx,f*.65,.08);osc(f*2.9,at,.48,.018,'sine',fx,f*1.8,.075)}
   brushed(t+.04,.55,.065,450,.7,fx)
  }else if(kind==='star'){osc(hz(84),t,.17,.055,'sine',fx);osc(hz(88),t+.075,.23,.045,'triangle',fx)}else if(kind==='tap')osc(510,t,.10,.035,'sine',fx)
 }
 function visibility(){if(document.hidden){stopTimer();if(context)master.gain.setTargetAtTime(.0001,context.currentTime,.04)}else if(enabled&&context)void start()}
 document.addEventListener('visibilitychange',visibility)
 window.addEventListener('pagehide',()=>{stopTimer();if(context)void context.suspend().catch(()=>{})})
 return {start,setEnabled,sfx,get enabled(){return enabled}}
}
