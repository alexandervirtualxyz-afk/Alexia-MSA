// Same original note sequence and bass harmony; tempo changes smoothly while fighting.
export function fishingAudio(){
 let ac,master,timer,enabled=true,i=0,next=0,tempo=.68,target=.68
 const notes=[62,69,74,76,69,64,67,74,71,67,64,69,62,66,69,74],bass=[50,47,53,48]
 function tone(n,d=.6,v=.028,type='sine',at=null){if(!ac||!enabled||document.hidden)return;const o=ac.createOscillator(),a=ac.createGain(),t=Math.max(ac.currentTime,at??ac.currentTime);o.type=type;o.frequency.value=440*2**((n-69)/12);a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(v,t+.035);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(master);o.start(t);o.stop(t+d+.01)}
 function schedule(){if(!enabled||!ac||document.hidden)return;const n=ac.currentTime;if(next<n-.1)next=n+.045;while(next<n+.17){tempo+=(target-tempo)*.28;tone(notes[i%16],tempo*1.9,.032,'sine',next);if(i%4===0)tone(bass[Math.floor(i/4)%4],tempo*3.5,.045,'triangle',next);i++;next+=tempo}}
 async function start(){if(!enabled)return;try{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=.7;master.connect(ac.destination)}await ac.resume();if(!timer){next=ac.currentTime+.045;timer=setInterval(schedule,60);schedule()}}catch{}}
 function toggle(){enabled=!enabled;if(enabled)void start();else if(timer){clearInterval(timer);timer=null}return enabled}
 function intensity(fighting){target=fighting?.42:.68}
 function fx(kind){if(!ac)return;const n=ac.currentTime;if(kind==='bite'){tone(83,.2,.09);tone(88,.22,.06,'sine',n+.12)}else if(kind==='catch'){[72,76,79,84].forEach((v,i)=>tone(v,.55,.06,'triangle',n+i*.08))}else if(kind==='miss'){tone(52,.35,.045,'triangle');tone(45,.45,.035,'sine',n+.13)}else if(['splash','cast','strike'].includes(kind)){tone(65,.14,.04,'triangle');tone(49,.3,.05,'sine',n+.055)}}
 window.addEventListener('pagehide',()=>{clearInterval(timer);timer=null;void ac?.suspend()})
 return {start,toggle,fx,intensity}
}
