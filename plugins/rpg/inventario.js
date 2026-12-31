var v=Object.defineProperty;var r=(o,t)=>v(o,"name",{value:t,configurable:true});import{icalcularNivel as f}from"../../lib/waifus.js";import{cb as g,cf as $}from"../../lib/formato.js";import w from"../../lib/cita.js";import c from"../../lib/json/witems.json"with{type:"json"};import{agruparInventario as h}from"../../lib/rpg/inventario-vista.js";global.witems??=c;function j(o){return`╭━ ${o.emoji} *${o.texto}*
`+o.items.map(t=>`${g}${t.emoji} ${t.nombre}: ${t.cantidad}`).join("\n")+$}r(j,"mostrarSeccion");export default{name:"inventario",aliases:["inv"],category:"rpg",description:"Consulta tus objetos y rango de inventario.",permissions:["group"],ownerPrivate:true,userData:false,cooldown:0,async execute({m:o,conn:t,user:m,react:n,usedPrefix:i="#"}){const e=m||{};if(typeof n==="function")Promise.resolve().then(()=>n("📦")).catch(()=>{});const p=String(e.name||o.pushName||"Aventurero");const u=await f(e.rang||0);const a=h(e,c);const d=a.secciones.map(j).join("\n\n");const l=a.perdidos?`
> ${a.perdidos} slime(s) han completado su vida. Confirma el estado con ${i}slimes.`:"";const s=`📦 *INVENTARIO DE ${p.toUpperCase()}*
🏅 *Rango:* ${u}

`+d+`

> ${i}slimes · Colección de criaturas`+l+(a.aviso?"\n> "+a.aviso:"");try{await t.sendMessage(o.chat,{text:s},{quoted:await w(t,"Inventario")})}catch{await t.sendMessage(o.chat,{text:s},{quoted:o.raw||o})}}};
