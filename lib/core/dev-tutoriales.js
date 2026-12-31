var d=Object.defineProperty;var s=(n,o)=>d(n,"name",{value:o,configurable:true});import{spawnSync as m}from"node:child_process";import p from"node:path";const u={crear:`*📖 CREAR ARCHIVOS*

Envía el código como mensaje o documento.

Responde con:
#dev crear plugins/basic/ejemplo.js

*¿Cómo funciona?*
Crea un archivo nuevo, comprueba su sintaxis y evita sobrescribir uno existente.

Después utiliza #reload.`,editar:`*📖 EDITAR CÓDIGO*

Envía un mensaje así:

--- ANTERIOR ---
const DURACION = 5 * 60 * 1000

--- NUEVO ---
const DURACION = 1 * 60 * 1000

Responde con:
#dev editar plugins/basic/topo.js

*¿Cómo funciona?*
Busca el bloque anterior y lo sustituye por el nuevo.

Puedes cambiar una línea o una función completa.

El bloque anterior debe coincidir exactamente y existir una sola vez.

También puedes utilizar el formato JSON con anterior y nuevo.

Se valida el archivo resultante antes de guardarlo.`,reemplazar:`*📖 REEMPLAZAR ARCHIVOS*

1. Solicita el archivo:
#dev archivo plugins/basic/topo.js

2. Edita el documento.
3. Envíalo a WhatsApp.
4. Responde al documento con:
#dev reemplazar plugins/basic/topo.js

*¿Cómo funciona?*
Sustituye todo el contenido del archivo, comprueba su sintaxis y conserva un respaldo.

Después utiliza #reload.`,consultar:`*📖 CONSULTAR ARCHIVOS*

Ver código:
#dev ver plugins/basic/topo.js

Recibir documento:
#dev archivo plugins/basic/topo.js

Buscar:
#dev buscar topo

Listar carpeta:
#dev listar plugins/basic

*¿Cómo funciona?*
Estas operaciones consultan archivos sin modificar su contenido.`,eliminar:`*📖 ELIMINAR ARCHIVOS*

#dev eliminar plugins/basic/topo.js

Alexia solicitará una confirmación.

*¿Cómo funciona?*
Guarda un respaldo antes de eliminar el archivo.

Retirar un comando del menú no es lo mismo que eliminar su archivo.`,restaurar:`*📖 RESTAURAR ARCHIVOS*

#dev restaurar plugins/basic/topo.js

*¿Cómo funciona?*
Recupera el respaldo disponible del archivo.

Después utiliza #reload para aplicar los cambios.`,menu:`*📖 ADMINISTRAR MENÚ*

Consultar categorías:
#dev menu categorias

Agregar:
#dev menu agregar topo|basicos|ඞ|Detectar al impostor

Editar:
#dev menu editar topo|ඞ|Encuentra al impostor

Retirar:
#dev menu quitar topo

*¿Cómo funciona?*
Modifica el catálogo del menú sin eliminar el plugin.

Requiere DEV MSA V2.`,validar:`*📖 VALIDAR CÓDIGO*

Envía el código completo como mensaje o documento.

Responde con:
#dev validar ejemplo.js

Para JSON:
#dev validar ejemplo.json

*¿Cómo funciona?*
Comprueba la sintaxis sin crear ni modificar archivos.

Un código válido puede contener errores de ejecución que esta prueba no detecta.`,funcionamiento:`*📖 ¿CÓMO FUNCIONA DEV MSA?*

1. Recibe tu código.
2. Comprueba la operación solicitada.
3. Valida el contenido resultante.
4. Respalda el archivo anterior.
5. Guarda el cambio.

La recarga se realiza con #reload.

Si existe un error de sintaxis, el cambio debe rechazarse.

La validación no garantiza que todas las funciones, importaciones o dependencias existan.

El acceso está reservado al root.`};export async function obtenerContenido(n,o=""){if(o.trim())return o;const e=n.quoted;if(!e)throw Error("Responde a un código o documento.");if(e.mtype==="documentMessage"){const r=await e.download();if(!r)throw Error("No pude descargar el documento.");if(r.length>2*1024*1024)throw Error("El archivo supera los 2 MB.");return Buffer.from(r).toString("utf8")}if(!e.text)throw Error("El mensaje no contiene código.");return e.text}s(obtenerContenido,"obtenerContenido");export function quitarCercas(n){const o=n.trim();const e=o.match(/^```[^\n]*\n([\s\S]*?)\n```$/);return e?e[1]:n}s(quitarCercas,"quitarCercas");export function interpretarEdicion(n){n=quitarCercas(n).replace(/\r\n/g,"\n");const o=n.match(/^\s*--- ANTERIOR ---[ \t]*\n([\s\S]*?)\n--- NUEVO ---[ \t]*(?:\n([\s\S]*))?$/);if(o){const r=o[1].replace(/\n$/,"");const a=(o[2]||"").replace(/\n$/,"");if(!r.trim())throw Error("El bloque anterior está vacío.");return{anterior:r,nuevo:a}}let e;try{e=JSON.parse(n)}catch{throw Error("Formato incorrecto. Usa #dev tutorial editar")}if(typeof e.anterior!=="string"||!e.anterior.length||typeof e.nuevo!=="string"){throw Error("Debes indicar anterior y nuevo.")}return e}s(interpretarEdicion,"interpretarEdicion");export function validarContenido(n,o){const e=p.extname(n).toLowerCase();if(Buffer.byteLength(o)>2*1024*1024)throw Error("El código supera los 2 MB.");if(e===".json"){JSON.parse(o);return true}if(![".js",".mjs",".cjs"].includes(e))throw Error("Utiliza .js, .mjs, .cjs o .json");const r=e===".cjs"?"commonjs":"module";const a=m(process.execPath,["--input-type="+r,"--check"],{input:o,encoding:"utf8",timeout:1e4});if(a.error)throw a.error;if(a.status!==0)throw Error(a.stderr||"No se pudo validar el código.");return true}s(validarContenido,"validarContenido");export async function mostrarTutorial(n,o){const{reply:e}=n;if(u[o])return e(u[o]);const r=[["Crear archivos","crear"],["Editar código","editar"],["Reemplazar archivos","reemplazar"],["Consultar archivos","consultar"],["Eliminar archivos","eliminar"],["Restaurar respaldos","restaurar"],["Administrar menú","menu"],["Validar código","validar"],["Cómo funciona DEV","funcionamiento"]];const a=n.usedPrefix||"#";try{const{panel:i}=await import("./dev-menu.js");return await i(n,"📖 TUTORIALES MSA","Selecciona lo que quieres aprender.",r.map(([c,t])=>[c,"dev tutorial "+t]))}catch{return e("*📖 TUTORIALES MSA*\n\n"+r.map(([i,c])=>i+"\n> "+a+"dev tutorial "+c).join("\n\n"))}}s(mostrarTutorial,"mostrarTutorial");export async function ejecutarDevV21(n,o){if(!n.isRoot)return;const e=String(n.text||"").trim();const r=e.match(/^(\S+)(?:\s+(\S+))?(?:\s+([\s\S]*))?$/);const a=r?.[1]?.toLowerCase();const i=r?.[2]||"";const c=r?.[3]||"";try{if(a==="tutorial"||a==="tutoriales"){return mostrarTutorial(n,i)}if(a==="validar"){if(!i)return mostrarTutorial(n,"validar");const t=quitarCercas(await obtenerContenido(n.m,c));validarContenido(i,t);return n.reply("*✓ SINTAXIS CORRECTA*\n\n📄 "+i+"\nNo se modificó ningún archivo.\n\n_La ejecución no ha sido comprobada._")}if(a==="editar"&&i){const t=await obtenerContenido(n.m,c);const l=interpretarEdicion(t);return await o({...n,text:"editar "+i+" "+JSON.stringify(l)})}return await o(n)}catch(t){return n.reply("*⚠️ OPERACIÓN RECHAZADA*\n\n"+String(t.message).slice(0,3500))}}s(ejecutarDevV21,"ejecutarDevV21");
