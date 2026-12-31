#!/usr/bin/env python3
"""Traductor local, reanudable. Ejecutar en Python/Linux compatible con CTranslate2."""
import argparse, json, os, pathlib, urllib.request
from collections import OrderedDict

parser=argparse.ArgumentParser()
base=pathlib.Path.home()/'.cache/msa'
parser.add_argument('--entrada',type=pathlib.Path,default=base/'fragmentos-personalidades.jsonl')
parser.add_argument('--salida',type=pathlib.Path,default=base/'traducciones-personalidades.jsonl')
parser.add_argument('--modelo',type=pathlib.Path,default=base/'modelo-en-es')
parser.add_argument('--limite',type=int,default=0,help='0: todos los fragmentos')
parser.add_argument('--hilos',type=int,default=min(8,os.cpu_count() or 2))
parser.add_argument('--beam',type=int,default=2,choices=[1,2,4])
args=parser.parse_args()
if args.limite<0 or args.hilos<1:parser.error('Límite/hilos inválidos')
try:
 import ctranslate2
 import sentencepiece
except ImportError:
 raise SystemExit('Se necesita ctranslate2 y sentencepiece en un entorno Python compatible. No son dependencias del bot.')
if not args.entrada.is_file():raise SystemExit('Primero exporta los fragmentos con construir-personalidades.mjs --exportar.')
rev='452971fec59e5a4093f8630e55022909dc5beceb'
repo='https://huggingface.co/CristianRojaas/opus-mt-en-es-ct2-int8/resolve/'+rev+'/'
archivos=['config.json','model.bin','shared_vocabulary.json','source.spm','target.spm']
args.modelo.mkdir(parents=True,exist_ok=True)
for nombre in archivos:
 p=args.modelo/nombre
 if p.is_file() and p.stat().st_size:continue
 tmp=p.with_suffix(p.suffix+'.tmp')
 print('Descargando modelo:',nombre,flush=True)
 try:
  with urllib.request.urlopen(repo+nombre,timeout=180) as resp,tmp.open('wb') as f:
   while True:
    b=resp.read(1024*1024)
    if not b:break
    f.write(b)
  tmp.replace(p)
 finally:
  tmp.unlink(missing_ok=True)
s=sentencepiece.SentencePieceProcessor(model_file=str(args.modelo/'source.spm'))
t=sentencepiece.SentencePieceProcessor(model_file=str(args.modelo/'target.spm'))
inter=min(2,args.hilos)
tr=ctranslate2.Translator(str(args.modelo),device='cpu',compute_type='int8',inter_threads=inter,intra_threads=max(1,args.hilos//inter))
args.salida.parent.mkdir(parents=True,exist_ok=True)
hechos=set()
if args.salida.is_file():
 with args.salida.open(encoding='utf8') as f:
  for line in f:
   if not line.strip():continue
   try:a=json.loads(line)
   except json.JSONDecodeError:
    if not line.endswith('\n'):break
    raise
   if isinstance(a.get('es'),str) and a['es'].strip():hechos.add(a['en'])
 # Recover from a process that died during its last line write.
 with args.salida.open('rb+') as f:
  f.seek(0,2);n=f.tell()
  if n:
   f.seek(-1,2)
   if f.read(1)!=b'\n':
    pos=n
    while pos:
     k=max(0,pos-65536);f.seek(k);b=f.read(pos-k);j=b.rfind(b'\n')
     if j>=0:f.truncate(k+j+1);break
     pos=k
    else:f.truncate(0)
with args.entrada.open(encoding='utf8') as f:
 pendientes=list(OrderedDict.fromkeys(a['en'] for l in f if l.strip() for a in [json.loads(l)] if a.get('en') and a['en'] not in hechos))
if args.limite:pendientes=pendientes[:args.limite]
pendientes.sort(key=len)
print('Traducciones conservadas:',len(hechos),'| Trabajo de esta ejecución:',len(pendientes),flush=True)
fallidos=0
with args.salida.open('a',encoding='utf8') as f:
 for i in range(0,len(pendientes),128):
  bloque=pendientes[i:i+128]
  entradas=[s.encode(en,out_type=str)+['</s>'] for en in bloque]
  resultados=tr.translate_batch(entradas,beam_size=args.beam,max_batch_size=24,max_decoding_length=300,repetition_penalty=1.03,no_repeat_ngram_size=5)
  for en,r in zip(bloque,resultados):
   es=t.decode(r.hypotheses[0]).strip()
   if not es or '<unk>' in es or len(r.hypotheses[0])>=299 or len(es)>3*len(en):
    fallidos+=1;continue
   f.write(json.dumps({'en':en,'es':es},ensure_ascii=False)+'\n')
  f.flush();os.fsync(f.fileno())
  print('Avance:',min(i+128,len(pendientes)),'/',len(pendientes),'| Por revisar:',fallidos,flush=True)
print('Fin. Importa la traducción con construir-personalidades.mjs --importar',flush=True)
