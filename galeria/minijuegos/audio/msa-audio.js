/* Alexia Bot OFC · MSA Audio V1 · melodías originales, sin MP3 ni dependencias.
   Script clásico: window.MSAAudio.crear() después de incrustarlo en el HTML. */
(function (global) {
  'use strict';
  const songs = {
    inicio: { bpm:112, lead:'C5 E5 G5 E5 D5 F5 A5 F5 E5 G5 C6 B5 A5 G5 E5 R', bass:'C3 R C3 R D3 R D3 R E3 R E3 R F3 R G3 R' },
    atrapa: { bpm:142, lead:'G5 E5 C5 E5 G5 A5 G5 R F5 D5 B4 D5 F5 G5 F5 R E5 G5 C6 G5 A5 G5 E5 R D5 F5 A5 F5 G5 E5 C5 R', bass:'C3 R G3 R C3 R G3 R G3 R D3 R G3 R D3 R C3 R E3 R A2 R E3 R D3 R A3 R G2 R C3 R' },
    expreso: { bpm:158, lead:'E5 E5 G5 E5 A5 G5 E5 R D5 D5 F5 D5 G5 F5 D5 R C5 E5 G5 C6 B5 G5 E5 R F5 A5 G5 F5 E5 D5 C5 R', bass:'C3 G3 C3 G3 A2 E3 A2 E3 G2 D3 G2 D3 B2 D3 G2 D3 C3 G3 C3 G3 A2 E3 A2 E3 F2 C3 F2 C3 G2 D3 C3 R' },
    dispara: { bpm:126, lead:'E5 G5 A5 G5 E5 D5 C5 R D5 F5 G5 F5 D5 C5 B4 R C5 E5 G5 A5 C6 A5 G5 E5 F5 A5 G5 E5 D5 B4 C5 R', bass:'C3 R G3 R C3 R G3 R D3 R A3 R G2 R D3 R A2 R E3 R F2 R C3 R F2 R A2 R G2 R C3 R' },
    caida: { bpm:148, lead:'C6 B5 G5 E5 A5 G5 E5 C5 B5 A5 F5 D5 G5 F5 D5 B4 A5 G5 E5 C5 G5 E5 C5 A4 F5 E5 D5 C5 B4 D5 C5 R', bass:'C3 R E3 R A2 R E3 R G2 R D3 R G2 R B2 R A2 R E3 R C3 R G3 R F2 R C3 R G2 R C3 R' },
    victoria: { bpm:132, lead:'C5 E5 G5 C6 R G5 A5 C6 C6 R R R', bass:'C3 R E3 R G3 R G3 R C3 R R R' },
    derrota: { bpm:100, lead:'E5 D5 C5 B4 A4 R R R', bass:'A2 R E3 R A2 R R R' }
  };
  const fx = {
    dispara_timon:[[460,0,.035,'triangle']],
    dispara_tiro:[[520,0,.045,'square'],[840,.04,.055,'triangle']],
    dispara_rebote:[[780,0,.04],[510,.035,.055]],
    dispara_union:[[410,0,.05],[630,.04,.07]],
    dispara_combo:[[660,0,.06],[830,.055,.07],[1040,.12,.1]],
    dispara_pop:[[980,0,.045],[720,.04,.07],[440,.10,.08]],
    dispara_caida:[[1040,0,.045],[780,.05,.055],[520,.10,.09]],
    dispara_techo:[[220,0,.08,'triangle'],[165,.075,.12,'triangle']],

    // Voces originales tipo criatura: pequeños gorjeos suaves y ascendentes.
    slime_azul:[[510,0,.05],[720,.045,.075],[610,.11,.075]],
    slime_rosa:[[690,0,.05],[990,.045,.07],[820,.105,.08]],
    slime_verde:[[420,0,.055],[610,.05,.07],[500,.11,.075]],
    slime_feliz:[[660,0,.055],[880,.05,.07],[1180,.11,.105]],
    slime_equivocado:[[650,0,.065],[480,.055,.08],[350,.13,.10]],
    expreso_salto:[[430,0,.05],[680,.045,.07],[910,.105,.09]],
    expreso_agacha:[[690,0,.045],[420,.04,.085]],
    expreso_ataque:[[270,0,.035,'triangle'],[850,.035,.055],[470,.09,.07]],
    expreso_ay:[[880,0,.07],[620,.065,.09],[390,.15,.12]],
    expreso_sombra:[[240,0,.07],[380,.06,.08],[285,.14,.09]],
    expreso_sombra_derrota:[[510,0,.045],[310,.045,.08],[180,.12,.08]],
    expreso_ala:[[900,0,.045],[1260,.045,.05],[970,.10,.07]],
    red:[[320,0,.035,'triangle'],[480,.03,.055,'triangle']],
    boton:[[660,0,.06,'square']], iniciar:[[392,0,.08],[523,.08,.09],[784,.17,.14]],
    recoger:[[784,0,.07],[1047,.07,.09]], capturar:[[523,0,.07],[784,.07,.07],[1047,.14,.13]],
    saltar:[[330,0,.07],[494,.07,.08]], caer:[[494,0,.06],[247,.06,.1]],
    disparar:[[720,0,.035,'sawtooth'],[330,.035,.06,'square']], ataque:[[190,0,.06,'sawtooth'],[95,.06,.09,'triangle']],
    dano:[[196,0,.11,'sawtooth'],[147,.10,.12,'triangle']], combo:[[659,0,.06],[784,.06,.06],[988,.12,.11]],
    explosion:[[140,0,.1,'sawtooth'],[85,.07,.13,'triangle']], error:[[220,0,.12],[165,.12,.1]],
    cuenta:[[440,0,.09]], meta:[[523,0,.08],[659,.08,.08],[784,.16,.12],[1047,.28,.22]],
    canjear:[[784,0,.08],[988,.08,.08],[1319,.16,.2]]
  };
  const notes={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  function hz(n){if(n==='R')return 0;const m=/^([A-G])(#?)(\d)$/.exec(n);if(!m)throw Error('Nota inválida: '+n);return 440*2**(((+m[3]+1)*12+notes[m[1]]+(m[2]?1:0)-69)/12);}
  function crear(opts={}) {
    let ctx=null, master=null, volumen=.25, mute=false, timer=null, state=null, disposed=false;
    const active=new Set(), musical=new Set();
    const supported=Boolean(opts.AudioContext||global.AudioContext||global.webkitAudioContext);
    function setVolumen(v){volumen=Math.max(0,Math.min(1,Number(v)||0));if(master)master.gain.value=mute?0:volumen;}
    function silenciar(v=true){mute=Boolean(v);setVolumen(volumen);return mute;}
    async function activar(){if(disposed||!supported)return false;try{if(!ctx){const AC=opts.AudioContext||global.AudioContext||global.webkitAudioContext;ctx=new AC();master=ctx.createGain();master.gain.value=mute?0:volumen;master.connect(ctx.destination);}if(ctx.state!=='running')await ctx.resume();return ctx.state==='running';}catch{return false;}}
    function tone(freq,t,d,type,level,isMusic){if(!ctx||!freq||disposed)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);active.add(o);if(isMusic)musical.add(o);o.onended=()=>{active.delete(o);musical.delete(o);try{o.disconnect();g.disconnect();}catch{}};o.start(t);o.stop(t+d+.01);}
    function detener(){if(timer!==null)clearInterval(timer);timer=null;state=null;for(const o of musical){try{o.stop();}catch{}}musical.clear();}
    function tick(){if(!state||!ctx||ctx.state!=='running')return;const s=state;if(s.next<ctx.currentTime-.15)s.next=ctx.currentTime+.03;while(s.next<ctx.currentTime+.16){if(s.i>=s.lead.length){if(!s.loop){clearInterval(timer);timer=null;state=null;return;}s.i=0;}const f=hz(s.lead[s.i]),b=hz(s.bass[s.i%s.bass.length]);tone(f,s.next,s.step*.87,'square',.11,true);tone(b,s.next,s.step*.9,'triangle',.16,true);s.i++;s.next+=s.step;}}
    function tocar(nombre,{loop=true}={}){if(!Object.hasOwn(songs,nombre)||!ctx||ctx.state!=='running'||disposed)return false;detener();const s=songs[nombre];state={lead:s.lead.split(' '),bass:s.bass.split(' '),step:30/s.bpm,i:0,next:ctx.currentTime+.03,loop};timer=setInterval(tick,50);tick();return true;}
    function efecto(nombre){if(!Object.hasOwn(fx,nombre)||!ctx||ctx.state!=='running'||disposed)return false;const t=ctx.currentTime+.01;for(const [f,offset,d,shape] of fx[nombre])tone(f,t+offset,d,shape||'triangle',nombre.startsWith('slime_') ? .12 : .19,false);return true;}
    async function cerrar(){detener();disposed=true;for(const o of active){try{o.stop();}catch{}}active.clear();if(ctx){try{await ctx.close();}catch{}ctx=null;master=null;}}
    setVolumen(opts.volumen??.25);
    return {supported,activar,tocar,efecto,detener,silenciar,setVolumen,cerrar};
  }
  global.MSAAudio=Object.freeze({crear,canciones:Object.freeze(Object.keys(songs)),efectos:Object.freeze(Object.keys(fx))});
})(typeof window!=='undefined'?window:globalThis);
