// MSA V3.3 etapa 2: registro local serializado, con recursos compartidos.
import {readFile,writeFile,mkdir,rename,rm,stat,readdir} from 'node:fs/promises'
import {createHash,randomUUID} from 'node:crypto'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {deflateSync} from 'node:zlib'
import {leerPadoru,codigoPadoru,rasterCanvas} from './renderizar.mjs'
import {renderIdentidadPadoru, VERSION_HUELLA} from '../../../lib/padoru/identidad.js'
const raizDefault=fileURLToPath(new URL('../../../database/padoru/usuarios/',import.meta.url));
const BE=(n,l=4)=>{const b=Buffer.alloc(l);l===4?b.writeUInt32BE(n):b.writeUInt16BE(n);return b;};
const crcTable=Uint32Array.from({length:256},(_,i)=>{let n=i;for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function chunk(t,b){const d=Buffer.concat([Buffer.from(t),b]);let n=0xffffffff;for(const v of d)n=crcTable[(n^v)&255]^(n>>>8);return Buffer.concat([BE(b.length),d,BE((n^0xffffffff)>>>0)]);}
// Raw RGBA, same dimensions and encoding in every frame. APNG 160 ms per frame.
export function apngRGBA(frames,size){if(![3,4,5].includes(frames.length)||!Number.isInteger(size)||size<1||size>1024)throw Error('APNG inválido');const ih=Buffer.concat([BE(size),BE(size),Buffer.from([8,6,0,0,0])]);let seq=0;const chunks=[Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('acTL',Buffer.concat([BE(frames.length),BE(0)]))];for(let i=0;i<frames.length;i++){const f=Buffer.from(frames[i]);if(f.length!==size*size*4)throw Error('RGBA inválido');const stride=size*4,scan=Buffer.alloc((stride+1)*size);for(let y=0;y<size;y++){// filter Sub for better compression
 const off=y*(stride+1);scan[off]=1;for(let x=0;x<stride;x++)scan[off+1+x]=(f[y*stride+x]-(x>=4?f[y*stride+x-4]:0))&255;
 }const z=deflateSync(scan,{level:6});chunks.push(chunk('fcTL',Buffer.concat([BE(seq++),BE(size),BE(size),BE(0),BE(0),BE(160,2),BE(1000,2),Buffer.from([0,0])])));chunks.push(i?chunk('fdAT',Buffer.concat([BE(seq++),z])):chunk('IDAT',z));}chunks.push(chunk('IEND',Buffer.alloc(0)));return Buffer.concat(chunks);}
const existe=async p=>{try{await stat(p);return true;}catch(e){if(e.code==='ENOENT')return false;throw e;}};
// Caller must provide the stable identity resolved by Alexia, not an arbitrary chat mention.
function idSeguro(id){if(typeof id!=='string'||!/^\d+@lid$/.test(id))throw Error('Identidad inválida');return id;}
let cola=Promise.resolve();
function serial(fn){const p=cola.then(fn,fn);cola=p.catch(()=>{});return p;}
const LID=/^\d+@lid$/
const huellaValida=h=>typeof h==='string'&&h.startsWith(VERSION_HUELLA+':')&&/^[a-f0-9]{64}$/.test(h.split(':')[1])&&h.split(':').length===2
export class ErrorRegistroPadoru extends Error {
 constructor(codigo){super(codigo);this.name='ErrorRegistroPadoru';this.codigo=codigo;}
}
async function recuperar(raiz,id){
 const dst=join(raiz,id),bak=join(raiz,'.'+id+'.anterior');
 if(await existe(bak)){if(await existe(dst))await rm(bak,{recursive:true,force:true});else await rename(bak,dst);}
 return {dst,bak};
}
async function leerRegistro(dst,id){
 const r=JSON.parse(await readFile(join(dst,'diseno.json'),'utf8'));
 if(r.version!==2||r.usuario!==id||!huellaValida(r.huella)||!r.config||!r.archivos?.['base.png'])throw Error('Registro Padoru incompatible');
 // Valida el estado sin almacenar una segunda copia codificada.
 r.config=leerPadoru(codigoPadoru(r.config));
 return r;
}
async function recuperarTodos(raiz){
 for(const n of await readdir(raiz)){
  const bak=/^\.(\d+@lid)\.anterior$/.exec(n);
  if(bak)await recuperar(raiz,bak[1]);
  else if(/^\.\d+@lid\.tmp-[a-f0-9-]+$/.test(n))await rm(join(raiz,n),{recursive:true,force:true});
 }
}
export async function guardarPadoru(id,code,{raiz=raizDefault,raster=rasterCanvas,autorizar}={}){
 id=idSeguro(id);raiz=resolve(raiz);
 if(typeof autorizar!=='function')throw Error('Falta autorización del inventario');
 return serial(async()=>{
  await mkdir(raiz,{recursive:true,mode:0o700});await recuperarTodos(raiz);
  const {dst,bak}=await recuperar(raiz,id),estado=leerPadoru(code);
  if(await autorizar({id,estado})!==true)throw new ErrorRegistroPadoru('MASCOTA');
  const {huella,png}=await renderIdentidadPadoru(estado,{raster});
  if(!Buffer.isBuffer(png)||!png.length||!huellaValida(huella))throw Error('Render inválido');
  let anterior=null;
  // Fuente de verdad: los diseños vigentes. Sin índice persistente duplicado.
  for(const n of await readdir(raiz)){
   if(!LID.test(n))continue;
   const r=await leerRegistro(join(raiz,n),n);
   if(n===id)anterior=r;
   else if(r.huella===huella)throw new ErrorRegistroPadoru('DUPLICADO');
  }
  const tmp=join(raiz,'.'+id+'.tmp-'+randomUUID()),fecha=new Date().toISOString();
  const registro={version:2,usuario:id,creado:anterior?.creado??fecha,actualizado:fecha,huella,config:estado,archivos:{'base.png':{bytes:png.length,sha256:createHash('sha256').update(png).digest('hex')}}};
  await mkdir(tmp,{mode:0o700});
  try{
   await writeFile(join(tmp,'base.png'),png,{mode:0o600});
   await writeFile(join(tmp,'diseno.json'),JSON.stringify(registro,null,2),{mode:0o600});
   // Revalidar justo antes de publicar; la posesión no se consume.
   if(await autorizar({id,estado})!==true)throw new ErrorRegistroPadoru('MASCOTA');
   if(await existe(dst))await rename(dst,bak);
   try{await rename(tmp,dst);}catch(e){if(await existe(bak)&&!await existe(dst))await rename(bak,dst);throw e;}
   // Si la limpieza falla, el diseño nuevo ya es el vigente; recuperarTodos la repetirá.
   await rm(bak,{recursive:true,force:true}).catch(()=>{});
   return registro;
  }finally{await rm(tmp,{recursive:true,force:true});}
 });
}
export async function consultarPadoru(id,{raiz=raizDefault,incluirBase=false}={}){
 id=idSeguro(id);raiz=resolve(raiz);
 return serial(async()=>{
  await mkdir(raiz,{recursive:true,mode:0o700});const {dst}=await recuperar(raiz,id);
  if(!await existe(dst))return null;
  const registro=await leerRegistro(dst,id);
  if(incluirBase){
   const base=await readFile(join(dst,'base.png'));
   const info=registro.archivos['base.png'];
   if(base.length!==info.bytes||createHash('sha256').update(base).digest('hex')!==info.sha256)throw Error('Base Padoru dañada');
   registro.base=base;
  }
  return registro;
 });
}
