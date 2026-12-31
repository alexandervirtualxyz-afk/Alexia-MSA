// Puente reutilizable para futuros comandos de Alexia. No modifica la BD.
import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'
const [json,source]=await Promise.all(['../data/catalogo.json','motor.js'].map(x=>readFile(new URL(x,import.meta.url),'utf8')))
const engine=runInNewContext(source+'\nMSA',{CATALOGO:JSON.parse(json),atob,btoa})
export const leerPadoru=code=>engine.importar(code)
export const codigoPadoru=state=>engine.codigo(state)
export const svgPadoru=code=>engine.svg(typeof code==='string'?leerPadoru(code):engine.validar(code))
export const fotogramasPadoru=(code,n=5)=>engine.fotogramas(typeof code==='string'?leerPadoru(code):code,n)
export const datosAnimacion=Object.freeze({fotogramas:5,duracionMs:160,bucle:true,tamano:512})
// PNG a través de la dependencia canvas existente en Alexia, cargada solo al invocar.
export async function pngPadoru(code,{tamano=1024,fotogramas=1,canvas}={}){
 if(![512,1024].includes(tamano)||![1,3,4,5].includes(fotogramas))throw Error('Tamaño o fotogramas inválidos')
 canvas??=(await import('canvas')).default
 const svgs=fotogramas===1?[svgPadoru(code)]:fotogramasPadoru(code,fotogramas)
 const resultado=[]
 for(const svg of svgs){const im=await canvas.loadImage(Buffer.from(svg));const c=canvas.createCanvas(tamano,tamano);c.getContext('2d').drawImage(im,0,0,tamano,tamano);resultado.push(c.toBuffer('image/png'))}
 return resultado
}

// Raster compartido por almacenamiento e identidad visual.
export async function rasterCanvas(svg,size,{png=true}={}){const {default:c}=await import('canvas');const im=await c.loadImage(Buffer.from(svg));const cv=c.createCanvas(size,size);const ctx=cv.getContext('2d');ctx.drawImage(im,0,0,size,size);return { ...(png ? {png:cv.toBuffer('image/png')} : {}), rgba:Buffer.from(ctx.getImageData(0,0,size,size).data)};}
