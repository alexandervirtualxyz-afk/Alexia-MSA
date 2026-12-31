import { readFile,writeFile } from 'node:fs/promises'
const root=new URL('./',import.meta.url)
const read=x=>readFile(new URL(x,root),'utf8')
const [plantilla,data,motor,editor,midi,indices,codec]=await Promise.all(['plantilla.html','data/catalogo.json','js/motor.js','js/editor.js','audio/secuencia-v23.js','data/indices.json','js/codec.mjs'].map(read))
// El catálogo de trabajo conserva todas las referencias a PNG/SVG y máscaras.
// La versión embebida solo necesita metadatos de ejecución; se evita duplicar rutas.
const recursos=new Set(['archivo','fuente','mascaras','origenRaster','miniatura','etiquetas','estilo','serie','canales','anclaPrincipal','apertura','volumen','id','tipo'])
const dict=[' stroke-linejoin="round" stroke-linecap="round"',' stroke="#332936"',' stroke="none"',' stroke-width="0"',' opacity="1"',' fill="none"','<path d="','<ellipse cx="',' stroke-width="4.6"',' stroke-width="4.8"',' stroke-width="3"',' stroke-width="2"',' stroke-width="4"',' fill="@',' opacity="0.','<g transform="translate(','<g transform="',' stroke-width="2.5"'];
function compact(k,v){if(recursos.has(k))return undefined;if(typeof v==='string'&&(k==='arte'||k==='arteMiniatura')){if(v.includes('~'))throw Error('Token reservado');for(let i=0;i<dict.length;i++)v=v.split(dict[i]).join('~'+i.toString(36));}return v;}
const json=JSON.stringify({...JSON.parse(data),indicesPDR4:JSON.parse(indices)},compact).replace(/<(?=\/?script|!--)/gi,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
// LZ byte stream: literal runs (1..128 bytes) or backrefs (3..130 bytes, 16-bit distance).
// Synchronous decoder, no external API, dependency or network.
function pack(input){
 const out=[],last=new Map();let i=0,literals=[];
 const flush=()=>{if(literals.length){out.push(literals.length-1,...literals);literals=[];}};
 const key=k=>input.readUInt32LE(k);
 const put=k=>{if(k+4<=input.length)last.set(key(k),k);};
 while(i<input.length){let n=0,d=0;if(i+4<=input.length){const prev=last.get(key(i));if(prev!==undefined&&i-prev<=65535){d=i-prev;while(n<130&&i+n<input.length&&input[prev+n]===input[i+n])n++;}}
  if(n>=5){flush();out.push(128+n-3,d&255,d>>8);for(let j=0;j<n;j++)put(i+j);i+=n;}
  else{literals.push(input[i]);put(i++);if(literals.length===128)flush();}
 }flush();return Buffer.from(out).toString('base64');
}
const packed=pack(Buffer.from(json,'utf8'));
const runtime=`const CATALOGO=(()=>{const s=atob(${JSON.stringify(packed)}),b=new Uint8Array(${Buffer.byteLength(json)});let i=0,j=0;while(i<s.length){const t=s.charCodeAt(i++);if(t<128){for(let n=t+1;n--; )b[j++]=s.charCodeAt(i++);}else{const d=s.charCodeAt(i++)+256*s.charCodeAt(i++);if(!d||d>j)throw Error('Catálogo inválido');for(let n=t-128+3;n--; ){b[j]=b[j-d];j++;}}}if(j!==b.length)throw Error('Catálogo truncado');const utf=typeof TextDecoder==='function'?new TextDecoder().decode(b):decodeURIComponent(Array.from(b,x=>'%'+x.toString(16).padStart(2,'0')).join(''));const c=JSON.parse(utf),d=${JSON.stringify(dict)};function restore(o){for(const k in o){const v=o[k];if(typeof v==='string'&&(k==='arte'||k==='arteMiniatura'))o[k]=v.replace(/~([0-9a-z])/g,(_,n)=>d[parseInt(n,36)]);else if(v&&typeof v==='object')restore(v);}}restore(c);return c;})();`;
const html=plantilla.replace('/*__CATALOGO__*/',()=>runtime).replace('/*__MOTOR__*/',()=>motor).replace('/*__CODEC__*/',()=>codec.replace('export function','function')+'\nconst PDR4=crearCodec(CATALOGO.indicesPDR4,CATALOGO,MSA);').replace('/*__EDITOR__*/',()=>editor.replace('/*__MIDI__*/',()=>midi))
console.log('preflight',Buffer.byteLength(html));if(Buffer.byteLength(html)>320000)throw Error('HTML supera el presupuesto local de 320 KB')
await writeFile(new URL('taller.html',root),html)
console.log('Padoru MSA:',Buffer.byteLength(html),'bytes')
