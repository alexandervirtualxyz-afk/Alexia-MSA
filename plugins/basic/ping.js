export default{name:"ping",aliases:["p","speed","velocidad"],category:"basic",description:"Comprueba la velocidad de respuesta de Alexia.",userData:false,async execute({m:t,reply:i,commandStartedAt:n}){const a=t.messageTimestamp??t.raw?.messageTimestamp;const e=Number(typeof a?.toNumber==="function"?a.toNumber():a);const s=e>=1e17?e/1e6:e>=1e14?e/1e3:e>=1e11?e:e*1e3;const o=Date.now()-s;const r=Number.isFinite(s)&&s>0&&o>=0&&o<=864e5;const c=Number.isFinite(n)?n:performance.now();const m=r?`${(o/1e3).toFixed(2)} s`:`${(Math.max(0,performance.now()-c)/1e3).toFixed(3)} s (procesamiento)`;await i(`*🌸 ¡Aquí estoy!*
✦ Respuesta: ${m}
✦ Estado: En línea

_¿Me extrañabas gordo de mierda?_`)}};
