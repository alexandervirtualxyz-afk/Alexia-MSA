var p=Object.defineProperty;var l=(e,n)=>p(e,"name",{value:n,configurable:true});import{aventurasFarmeo as c}from"../../lib/datos-reino.js";import{prepararAmuleto as g}from"../../lib/rpg/amuletos.js";import{cantidadDisponible as d}from"../../lib/rpg/inventario.js";import{obtenerItem as S}from"../../lib/rpg/catalogo-items.js";const f=["1","2","3"];const y=["auto",...f,"off"];export function obtenerPanelAmuletos(e){const n=String(e.amuletoModo??"auto");const o=f.map(t=>{const a=c.amuletos[t];const s=S(a.item);return{id:t,...a,emoji:s?.emoji||"✨",cantidad:d(e,a.item)}});let i=null;try{const t=g(e,n);if(t.consumido){i=String(t.id)}}catch(t){if(t.codigo!=="SIN_AMULETO"){throw t}}let r;if(n==="auto"){r=i?"Modo automático":"Automático - Sin amuletos"}else if(n==="off"){r="Consumo desactivado"}else{r="Selección manual"}return{modo:n,tituloModo:r,siguiente:i,amuletos:o}}l(obtenerPanelAmuletos,"obtenerPanelAmuletos");function $(e){let n=`*AMULETOS*

Modo: ${e.tituloModo}

`;for(const o of e.amuletos){n+=`${o.emoji} *${o.id}. ${o.nombre}*
Disponibles: ${o.cantidad}
Espera: ${o.cooldown/1e3}s | Salud: -${o.salud} HP
`;if(e.modo===o.id){n+=o.cantidad>0?"Seleccionado\n":"Seleccionado - Agotado\n"}else if(e.siguiente===o.id){n+="Siguiente amuleto\n"}n+="\n"}return n.trim()}l($,"formatoTexto");async function A(e,n){const{conn:o,m:i}=e;const r=e.usedPrefix||".";const t=obtenerPanelAmuletos(n);const a=`> ${r}amuleto 1 | 2 | 3
> ${r}amuleto auto | off`;if(o){try{const{renderAmuletos:s}=await import("../../lib/canvas/amuletos.js");const u=await s(t);await o.sendMessage(i.chat,{image:u,caption:a},{quoted:i.raw||i});return}catch(s){console.error("[AMULETOS] Canvas:",s.message)}}return i.reply($(t)+"\n\n"+a)}l(A,"mostrarPanel");export default{name:"amuleto",aliases:["amuletos"],category:"rpg",description:"Consultar y seleccionar amuletos",usage:"amuleto [1|2|3|auto|off]",permissions:["group"],ownerPrivate:true,userData:false,cooldown:0,async execute(e){const{db:n,m:o,userId:i}=e;if(!o.isGroup&&e.isOwner!==true)return;if(o.isGroup&&!n.data.chats?.[o.chat]?.isWafle){return}if(typeof i!=="string"||!/^\d+@lid$/.test(i)){return o.reply("Identidad no verificada.")}const r=n.data.users?.[i];if(!r||typeof r!=="object"||Array.isArray(r)){return o.reply("Perfil RPG no encontrado.")}const t=String(e.text??e.args?.join(" ")??"").trim().toLowerCase();const a=e.usedPrefix||".";if(!t){try{return await A(e,r)}catch(u){console.error("[AMULETOS]",u.message);return o.reply(`No se pudo consultar los amuletos.
> ${a}amuleto auto`)}}if(!y.includes(t)){return o.reply(`*AMULETOS*

> ${a}amuleto 1
> ${a}amuleto 2
> ${a}amuleto 3
> ${a}amuleto auto
> ${a}amuleto off`)}let s;if(t==="auto"){s="*✨ MODO AUTOMÁTICO*\n\nSe utilizaran los amuletos disponibles."}else if(t==="off"){s="*AMULETOS DESACTIVADOS*\n\nLas exploraciones no consumiran amuletos."}else{const u=c.amuletos[t];let m;try{m=d(r,u.item)}catch{return o.reply("Datos de inventario invalidos.")}if(m===0){return o.reply(`No tienes ${u.nombre} disponible.`)}s=`*✨ AMULETO SELECCIONADO*

*${u.nombre}*
Disponibles: ${m}`}r.amuletoModo=t;return o.reply(s)}};
