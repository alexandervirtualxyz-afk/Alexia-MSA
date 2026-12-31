var k=Object.defineProperty;var u=(a,e)=>k(a,"name",{value:e,configurable:true});import{versionarArchivo as F,leerVersion as j}from"./respaldos.js";import{convertirRecurso as C}from"./dev-conversion.js";import d from"node:fs";import f from"node:path";import{randomUUID as E,createHash as I}from"node:crypto";const M=d.realpathSync(process.cwd());const w=25*1024*1024;const p=new Map;const x={".mp3":"audio/mpeg",".ogg":"audio/ogg",".opus":"audio/ogg",".wav":"audio/wav",".m4a":"audio/mp4",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".mp4":"video/mp4",".webm":"video/webm",".ttf":"font/ttf",".otf":"font/otf",".woff2":"font/woff2",".html":"text/html",".css":"text/css",".txt":"text/plain",".json":"application/json"};function g(a){const e=a.split("/");if(e[0]!=="galeria"||e.length<2||e.some(o=>!/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(o))){throw Error("Ruta de recurso inválida.")}const r=f.extname(a).toLowerCase();if(!x[r])throw Error("Formato no admitido.");let s=M;for(const o of e){s=f.join(s,o);try{if(d.lstatSync(s).isSymbolicLink())throw Error("Enlace simbólico no permitido.")}catch(l){if(l.code!=="ENOENT")throw l}}return s}u(g,"rutaSegura");function v(a){const e=g(a);const r=d.statSync(e);if(!r.isFile())throw Error("No es un archivo.");if(r.size>w)throw Error("El archivo supera los 25 MB.");return d.readFileSync(e)}u(v,"leer");function O(a,e){if(!e.length)throw Error("El archivo está vacío.");if(e.length>w)throw Error("El archivo supera los 25 MB.");const r=f.extname(a).toLowerCase();const s=e.subarray(0,16).toString("hex");const o=u((i,n)=>e.subarray(i,n).toString("ascii"),"ascii");const l=o(4,8)==="ftyp";let t=false;switch(r){case".png":t=s.startsWith("89504e470d0a1a0a");break;case".jpg":case".jpeg":t=s.startsWith("ffd8ff");break;case".gif":t=["GIF87a","GIF89a"].includes(o(0,6));break;case".webp":t=o(0,4)==="RIFF"&&o(8,12)==="WEBP";break;case".wav":t=o(0,4)==="RIFF"&&o(8,12)==="WAVE";break;case".ogg":case".opus":t=o(0,4)==="OggS";break;case".mp3":t=o(0,3)==="ID3"||e[0]===255&&(e[1]&224)===224&&(e[1]&6)!==0;break;case".mp4":case".m4a":t=l;break;case".webm":t=s.startsWith("1a45dfa3");break;case".ttf":t=s.startsWith("00010000");break;case".otf":t=o(0,4)==="OTTO";break;case".woff2":t=o(0,4)==="wOF2";break;case".html":case".css":case".txt":case".json":{const i=new TextDecoder("utf-8",{fatal:true}).decode(e);if(i.includes("\0"))throw Error("Contenido de texto inválido.");if(r===".json")JSON.parse(i);t=true;break}}if(!t){throw Error("El contenido no coincide con "+r+". Utiliza su extensión original.")}}u(O,"validar");function y(a,e,r=null){return F(a,e,r)}u(y,"respaldar");function b(a,e,r){const s=g(a);O(a,e);const o=d.existsSync(s);if(o&&!r)throw Error("Ya existe. Usa reemplazar.");if(!o&&r)throw Error("No existe. Usa crear.");if(o)y(a,v(a),e);d.mkdirSync(f.dirname(s),{recursive:true});const l=s+"."+E()+".tmp";try{d.writeFileSync(l,e,{flag:"wx"});if(r){d.renameSync(l,s)}else{d.copyFileSync(l,s,d.constants.COPYFILE_EXCL)}}finally{if(d.existsSync(l))d.unlinkSync(l)}}u(b,"guardar");async function z(a){const e=a.quoted||a;if(typeof e.download!=="function")throw Error("Responde a un archivo multimedia.");const r=await e.download();if(!r)throw Error("No pude descargar el archivo.");const s=Buffer.from(r);if(s.length>w)throw Error("Máximo permitido: 25 MB.");return s}u(z,"obtener");function S(a){return I("sha256").update(a).digest("hex")}u(S,"huella");const R=`*📖 RECURSOS MSA*

*Guardar audio*
Responde al audio:
#dev crear galeria/sonidos/victoria.mp3

Para una nota de voz:
#dev crear galeria/sonidos/voz.ogg

*Guardar imagen*
#dev crear galeria/imagenes/fondo.png

*Reemplazar*
#dev reemplazar galeria/sonidos/victoria.mp3

*Recibir archivo original*
#dev archivo galeria/sonidos/victoria.mp3

*Visualizar o escuchar*
#dev reproducir galeria/sonidos/victoria.mp3

*Eliminar*
#dev eliminar galeria/sonidos/victoria.mp3

*Restaurar*
#dev restaurar galeria/sonidos/victoria.mp3

*¿Cómo funciona?*
Alexia descarga los datos originales, comprueba su formato y guarda el recurso.

Los reemplazos y eliminaciones conservan un respaldo.

Convierte automáticamente según la extensión de destino.

Máximo: 25 MB por archivo.

No necesitas recargar si el recurso se lee directamente del disco.`;export async function ejecutarRecursos(a,e){if(!a.isRoot)return;const{m:r,conn:s,reply:o}=a;const l=String(a.text||"").trim();const[t,i=""]=l.split(/\s+/);try{if(l==="tutorial recursos"||l==="recursos"){return o(R)}for(const[n,c]of p){if(c.expira<Date.now())p.delete(n)}if(t==="confirmar"&&p.has(i)){const n=p.get(i);if(n.sender!==r.sender||n.chat!==r.chat){throw Error("Confirmación no autorizada.")}p.delete(i);if(n.ruta==="galeria/waifus/img/170.png")throw Error("El retrato de Alexa Bot es un recurso esencial.");const c=v(n.ruta);if(S(c)!==n.huella)throw Error("El archivo ha cambiado.");y(n.ruta,c);d.unlinkSync(g(n.ruta));return o("✓ Recurso eliminado y respaldado.")}if(!i.startsWith("galeria/"))return e(a);if(t==="crear"||t==="reemplazar"){g(i);const n=await z(r);const c=await C(i,n);const m=c.buffer;b(i,m,t==="reemplazar");return o("*✓ RECURSO GUARDADO*\n\n📄 "+i+"\n📦 "+(m.length/1024).toFixed(1)+" KB"+(c.conversion?"\n🔄 "+c.conversion:"\n✓ Formato original conservado"))}if(t==="archivo"||t==="reproducir"){const n=v(i);const c=f.extname(i).toLowerCase();const m=x[c];const A={document:n,mimetype:m,fileName:f.basename(i)};let h=A;if(t==="reproducir"){if(m.startsWith("audio/")){h={audio:n,mimetype:m,ptt:false}}else if([".png",".jpg",".jpeg"].includes(c)){h={image:n,mimetype:m}}else if(c===".mp4"){h={video:n,mimetype:m}}}return await s.sendMessage(r.chat,h,{quoted:r.raw||r})}if(t==="eliminar"){if(i==="galeria/waifus/img/170.png")throw Error("El retrato de Alexa Bot es un recurso esencial.");const n=v(i);const c="r"+E().slice(0,8);p.set(c,{ruta:i,sender:r.sender,chat:r.chat,huella:S(n),expira:Date.now()+6e4});return o("*⚠️ CONFIRMAR ELIMINACIÓN*\n\n"+i+"\n\n#dev confirmar "+c+"\n\n_Válido durante 60 segundos._")}if(t==="restaurar"){const n=g(i);const c=j(i);b(i,c,d.existsSync(n));return o("✓ Recurso restaurado.\n"+i)}return o(R)}catch(n){return o("*⚠️ OPERACIÓN RECHAZADA*\n\n"+String(n.message).slice(0,3e3))}}u(ejecutarRecursos,"ejecutarRecursos");
