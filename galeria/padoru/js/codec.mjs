// PDR4: formato compartido navegador/Node. CRC32 detecta errores, no autentica.
export function crearCodec(indices, catalogo, motor) {
 const slots=Object.keys(indices.slots), colores=indices.colores, filtros=['todos','masculino','femenino'];
 const N=159, CERO='0'.repeat(32), esquema=indices.esquema;
 if(esquema!==1||slots.length!==24||colores.length!==37||new Set(colores).size!==37||slots.some(k=>!catalogo.categorias[k])||colores.some(k=>!Object.hasOwn(catalogo.colores,k)))throw Error('Esquema PDR4 incompatible');
 for(const k of slots){const ids=indices.slots[k];if(ids[0]!==null||ids.length>256||new Set(ids).size!==ids.length||ids.slice(1).some(id=>!catalogo.categorias[k].includes(id))||catalogo.categorias[k].some(id=>!ids.includes(id)))throw Error('Índices incompatibles: '+k);}
 const tabla=Uint32Array.from({length:256},(_,i)=>{for(let j=0;j<8;j++)i=i&1?0xedb88320^(i>>>1):i>>>1;return i>>>0;});
 function crc(b){let n=0xffffffff;for(let i=0;i<N-4;i++)n=tabla[(n^b[i])&255]^(n>>>8);return (n^0xffffffff)>>>0;}
 function b64(b){return btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
 function tokenValido(t,prueba){if(typeof t!=='string'||!/^[a-f0-9]{32}$/.test(t)||(!prueba&&t===CERO))throw Error('Token inválido o de prueba');return t;}
 function codificar(estado,token,{prueba=false}={}){
  const s=motor.validar(estado),t=tokenValido(token,prueba),b=new Uint8Array(N),v=new DataView(b.buffer);b[0]=4;v.setUint16(1,esquema);let p=3;
  for(let i=0;i<32;i+=2)b[p++]=parseInt(t.slice(i,i+2),16);
  for(const k of slots){const id=indices.slots[k].indexOf(s.piezas[k]);if(id<0)throw Error('Pieza sin índice: '+k);b[p++]=id;}
  for(const k of colores){const h=s.colores[k];for(let i=1;i<7;i+=2)b[p++]=parseInt(h.slice(i,i+2),16);}
  b[p++]=filtros.indexOf(s.filtro||'todos');v.setUint32(p,crc(b));return 'PDR4.'+b64(b);
 }
 function decodificar(codigo,{prueba=false}={}){
  if(typeof codigo!=='string'||codigo.length!==217||!/^PDR4\.[A-Za-z0-9_-]{212}$/.test(codigo))throw Error('Longitud o formato PDR4 inválido');
  const b=Uint8Array.from(atob(codigo.slice(5).replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0)),v=new DataView(b.buffer);
  if(b.length!==N||b64(b)!==codigo.slice(5)||b[0]!==4||v.getUint16(1)!==esquema||v.getUint32(N-4)!==crc(b))throw Error('Versión, esquema o checksum inválido');
  let p=3;const token=tokenValido(Array.from(b.slice(p,p+16),x=>x.toString(16).padStart(2,'0')).join(''),prueba);p+=16;
  const s=motor.inicial();for(const k of slots){const n=b[p++];if(n>=indices.slots[k].length)throw Error('Índice inválido: '+k);s.piezas[k]=indices.slots[k][n];}
  for(const k of colores)s.colores[k]='#'+Array.from(b.slice(p,p+=3),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
  const filtro=filtros[b[p++]];if(!filtro)throw Error('Filtro inválido');if(filtro!=='todos')s.filtro=filtro;
  return {estado:motor.validar(s),token,esquema,prueba:token===CERO};
 }
 return Object.freeze({codificar,decodificar,tokenPrueba:CERO});
}
