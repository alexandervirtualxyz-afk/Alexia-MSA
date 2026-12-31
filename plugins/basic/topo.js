const m=1*60*1e3;export default{name:"topo",aliases:["ratatopo","toti"],category:"basic",description:"Detecta al impostor del grupo.",permissions:["group"],userData:false,cooldown:0,async execute({m:s,conn:i,ensureChat:c,reply:a}){const t=c();const n=Date.now();if(!t.sTopo||n-(t.lasttoti||0)>=m){const r=await i.groupMetadata(s.chat);const o=r.participants.map(d=>d.id);if(!o.length)return a("No encontré participantes.");const l=Math.floor(Math.random()*o.length);t.sTopo=o[l];t.lasttoti=n}const e=t.sTopo;const p="@"+e.split("@")[0];await a(`.      　。　　　　•　    　ﾟ　　。
　　.　　　.　　　  　　.　　　　　。　　   。　.
　.　　      。　        ඞ   。　    .    •
•            ${p} es el Topo
                 1 Impostor detectado 。　.
　 　　。　　 　　　　ﾟ　　　.　      　　　.
,　　　　.                  .`,{mentions:[e]})}};
