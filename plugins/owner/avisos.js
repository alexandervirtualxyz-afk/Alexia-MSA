import{frecuenciaAvisos as t,consultarAvisos as u}from"../../lib/rpg/avisos.js";import{firmaMSA as m}from"../../lib/formato.js";export default{name:"avisos",category:"owner",hidden:true,permissions:["group","root"],userData:false,presence:false,cooldown:0,async execute(e){if(!e.isRoot||!e.m.isGroup)return;const o=String(e.text||"").trim(),n=e.usedPrefix||"#";if(o&&!/^(?:[1-9]|1\d|2[0-4])$/.test(o))return e.reply(`Ejemplo: ${n}avisos 2 (1–24)`);if(o)await t(e.db,e.m.chat,Number(o));const r=u(e.db,e.m.chat),a=24/r.frecuencia;const s=Math.floor(a),i=Math.round((a-s)*60);return e.reply(`📜 ${r.frecuencia} avisos al día · cada ${s} h${i?" "+i+" min":""}
${r.activado?"🟢 Activados":"🔴 Desactivados"}

${m}`)}};
