var f=Object.defineProperty;var s=(a,e)=>f(a,"name",{value:e,configurable:true});import{obtenerZonas as p}from"../../lib/rpg/farmeo.js";const c={imagen:true,zonasPorPagina:6};export function obtenerPaginaZonas(a=1){const e=p();const o=Math.max(1,Math.ceil(e.length/c.zonasPorPagina));if(!Number.isSafeInteger(a)||a<1||a>o){return{valido:false,totalPaginas:o}}const n=(a-1)*c.zonasPorPagina;return{valido:true,pagina:a,totalPaginas:o,zonas:e.slice(n,n+c.zonasPorPagina)}}s(obtenerPaginaZonas,"obtenerPaginaZonas");function d(a,e){const o=e+a.zonas[0].comando;let n=`*COMIENZA TU AVENTURA*

*${o}* - Información de la zona.
*${o} nombre* - Explorar con tu Wafle.
*${o} #ID* - Explorar por ID.

> ${o} drops - Recursos disponibles.
> ${o} equipo - Wafles compatibles.`;if(a.totalPaginas>1){n+=`

Página ${a.pagina}/${a.totalPaginas}`;if(a.pagina>1){n+=`
> ${e}zonas ${a.pagina-1} - Anterior`}if(a.pagina<a.totalPaginas){n+=`
> ${e}zonas ${a.pagina+1} - Siguiente`}}return n}s(d,"crearGuia");function P(a,e){let o="*MUNDO DE EXPLORACIÓN*\n\n";for(const n of a.zonas){o+=`${n.icono} *${n.titulo}*
${n.descripcion}
Tipos: ${n.tipos.join(" / ")}
`;if(n.herramienta){o+=`Requiere: ${n.herramienta}
`}o+=`> ${e}${n.comando}

`}return o.trim()}s(P,"menuTexto");export default{name:"zonas",aliases:[],category:"rpg",description:"Consultar las zonas de exploracion",usage:"zonas [pagina]",permissions:["group"],ownerPrivate:true,userData:false,cooldown:0,async execute(a){const{db:e,conn:o,m:n}=a;if(!n.isGroup&&a.isOwner!==true)return;if(n.isGroup&&!e.data.chats?.[n.chat]?.isWafle){return}const r=a.usedPrefix||".";const t=String(a.text??a.args?.join(" ")??"").trim();if(t&&!/^\d+$/.test(t)){return n.reply(`Uso: ${r}zonas [pagina]`)}const l=t?Number(t):1;const i=obtenerPaginaZonas(l);if(!i.valido){return n.reply(`Página inválida. Disponibles: 1-${i.totalPaginas}.`)}if(!i.zonas.length){return n.reply("No hay zonas disponibles.")}const g=d(i,r);if(c.imagen&&o){try{const{renderZonas:u}=await import("../../lib/canvas/zonas.js");const m=await u(i.zonas,r,i.pagina,i.totalPaginas);await o.sendMessage(n.chat,{image:m,caption:g},{quoted:n.raw||n});return}catch(u){console.error("[ZONAS] Canvas:",u.message)}}return n.reply(P(i,r)+"\n\n"+g)}};
