var x=Object.defineProperty;var l=(r,o)=>x(r,"name",{value:o,configurable:true});import{ejecutarRecursos as R}from"../../lib/core/dev-recursos.js";import{ejecutarDevV21 as S}from"../../lib/core/dev-tutoriales.js";import{panelDev as b}from"../../lib/core/dev-menu.js";import{randomBytes as A}from"node:crypto";import E from"node:path";import{leer as g,guardar as D,editar as M,eliminar as q,restaurar as N,listar as y,buscar as B,huella as C,resolverRuta as v}from"../../lib/core/gestor-archivos.js";const u=new Map;let m=false;function w(r){const o=r.match(/^\s*```(?:javascript|js|json|mjs|cjs)?\s*\n([\s\S]*?)\n```\s*$/i);return o?o[1]:r}l(w,"limpiarCodigo");async function $(r,o){const c=r.quoted||r;if(o?.trim())return w(o);if(c.mtype==="documentMessage"){if(Number(c.msg?.fileLength||0)>2097152)throw Error("Documento demasiado grande.");const a=await c.download();if(!Buffer.isBuffer(a))throw Error("No pude descargar el documento.");if(a.length>2097152)throw Error("Máximo permitido: 2 MB.");return a.toString("utf8")}if(r.quoted?.text)return w(r.quoted.text);throw Error("Responde a un código o documento.")}l($,"obtenerCodigo");const i={name:"dev",aliases:["desarrollo"],category:"owner",description:"Gestor de desarrollo de Alexia.",permissions:["root"],hidden:true,userData:false,cooldown:0,presence:false,async execute({m:r,conn:o,text:c,reply:a,isRoot:j,usedPrefix:h="#"}){if(!j)return;const n=h+"dev";if(!c?.trim()){return a(`*🛠️ DESARROLLO MSA*

${n} crear <ruta>
${n} reemplazar <ruta>
${n} editar <ruta>
${n} ver <ruta>
${n} archivo <ruta>
${n} eliminar <ruta>
${n} restaurar <ruta>
${n} listar <carpeta>
${n} buscar <nombre>

_Responde al código o documento._`)}const d=c.trim().match(/^(\S+)(?:\s+(\S+))?(?:\s+([\s\S]*))?$/);if(!d)return;const f=d[1].toLowerCase();const t=d[2]||"";const p=d[3]||"";if(m)return a("Hay una operación en curso.");m=true;try{for(const[e,s]of u){if(Date.now()>s.expira)u.delete(e)}if(f==="confirmar"){const e=u.get(r.sender);if(!e||e.codigo!==t||e.chat!==r.chat||Date.now()>e.expira)throw Error("Confirmación inválida o vencida.");u.delete(r.sender);q(e.ruta,e.hash);return a("🗑️ Archivo eliminado.\n"+e.ruta+"\nRespaldo guardado.")}if(!t)throw Error("Indica una ruta o nombre.");switch(f){case"crear":case"reemplazar":{v(t,true);const e=await $(r,p);const s=D(t,e,f);return a(`📁 Archivo guardado

Ruta: ${t}
Tamaño: ${s.bytes} bytes
Sintaxis: correcta
Respaldo: ${s.respaldo?"Sí":"No"}

> ${h}reload para reiniciar.`)}case"editar":{const e=await $(r,p);const s=JSON.parse(e);M(t,s.anterior,s.nuevo);return a("✏️ Archivo actualizado.\n"+t+"\nSintaxis correcta. Respaldo guardado.")}case"ver":{const e=g(t);if(e.length>12e3)throw Error("Archivo largo. Usa archivo.");return a(`📄 ${t}

`+e)}case"archivo":{const e=g(t);return o.sendMessage(r.chat,{document:Buffer.from(e),mimetype:"application/octet-stream",fileName:E.basename(t)},{quoted:r.raw||r})}case"listar":{const e=y(t);return a(`📂 ${t}

`+(e.slice(0,100).join("\n")||"Carpeta vacía.")+(e.length>100?"\n\nMostrando 100 resultados.":""))}case"buscar":{const e=B(t);return a("🔎 Resultados\n\n"+(e.join("\n")||"No encontré archivos."))}case"eliminar":{v(t,true);const e=A(4).toString("hex");u.set(r.sender,{ruta:t,codigo:e,chat:r.chat,hash:C(t),expira:Date.now()+6e4});return a("⚠️ ¿Eliminar este archivo?\n\n"+t+`

${n} confirmar ${e}

_Válido durante 60 segundos._`)}case"restaurar":{N(t);return a("♻️ Respaldo restaurado.\n"+t)}default:return a(`Acción desconocida. Usa ${n}`)}}catch(e){return a("⚠️ "+e.message)}finally{m=false}}};const V=i.execute;i.execute=async function(r){if(!r.isRoot)return;try{return await b(r,V,String(r.text||"").trim())}catch(o){return r.reply("⚠️ "+o.message)}};const L=i.execute;i.execute=async function(r){return S(r,L)};const _=i.execute;i.execute=async function(r){return R(r,_)};export default i;
