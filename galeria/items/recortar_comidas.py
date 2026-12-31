from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage
from pathlib import Path
import sys

# Coordenadas calibradas para la lamina recoloreada de 1160 x 1355.
CLAVES = '''whelado wgranizado wcono wbatido wsandwich wbento
whuevofrito wpanqueques wwaffles wpasta westofado wcaldo
wchocolatecaliente wfondue wempanadilla wtaco wburrito wdona
wpan wcroissant wbaguette wpretzel wcupcake wtarta
wpudin wbagel ayambakar anakkuda ayamb banteng
bawal batu babihutan ayam anakkyubi anjinglastclaim
wcomidapoke wsopa'''.split()
XS = [(24,194),(218,387),(407,576),(594,763),(781,949),(969,1137)]
YS = [(18,198),(220,384),(406,570),(588,743),(767,916),(941,1094),(1118,1284)]

def recortar(origen, destino):
    hoja = Image.open(origen).convert('RGBA')
    if hoja.size != (1160,1355):
        raise ValueError('Usa la lamina recoloreada original de 1160 x 1355, sin redimensionar.')
    destino = Path(destino)
    destino.mkdir(parents=True, exist_ok=True)
    for i, clave in enumerate(CLAVES):
        x0,x1 = XS[i%6]; y0,y1 = YS[i//6]
        cajas = {
            'wbento': (978,25,1130,187),
            'wpasta': (594,228,753,374),
            'westofado': (781,229,947,374),
            'wempanadilla': (410,414,569,559),
            'wcaldo': (973,228,1135,378)
        }
        x0,y0,x1,y1 = cajas.get(clave,(x0,y0,x1,y1))
        a = np.array(hoja.crop((x0,y0,x1,y1)))
        rgb = a[:,:,:3].astype(int)
        # Detectar silueta por contraste, descartar marcos perifericos.
        fuerte = ((rgb.max(2)-rgb.min(2)>44) | (rgb.min(2)<155)) & (a[:,:,3]>45)
        etiquetas,n=ndimage.label(fuerte, structure=np.ones((3,3)))
        counts=np.bincount(etiquetas.ravel()); counts[0]=0
        h,w=fuerte.shape
        # Seleccionar componente central mas grande; los marcos tocan bordes.
        candidatos=[]
        for j in range(1,n+1):
            yy,xx=np.where(etiquetas==j)
            if len(xx)<10: continue
            central=((xx>w*.10)&(xx<w*.90)&(yy>h*.10)&(yy<h*.90)).sum()
            candidatos.append((central,j))
        _,principal=max(candidatos)
        mascara=etiquetas==principal
        if clave=='wcomidapoke':
            for central,j in candidatos:
                if central>35: mascara |= etiquetas==j
        if clave=='westofado':
            mascara[:,-6:]=False
            labs,n=ndimage.label(mascara)
            counts=np.bincount(labs.ravel()); counts[0]=0
            mascara=labs==counts.argmax()
        if clave=='wcaldo':
            forma=Image.new('L',(w,h))
            ImageDraw.Draw(forma).polygon([(2,49),(9,39),(22,29),(40,22),(59,19),(92,17),(117,21),(137,31),(151,41),(157,51),(158,75),(153,95),(143,111),(130,124),(119,130),(115,140),(104,144),(58,144),(48,139),(44,130),(28,120),(16,106),(8,88),(3,70)],fill=255)
            mascara=np.asarray(forma)>0
        mascara=ndimage.binary_fill_holes(mascara)
        if clave in ('wpretzel','wbagel','wdona'):
            neutro=(rgb.max(2)-rgb.min(2)<25)&(rgb.min(2)>190)&mascara
            labs,n=ndimage.label(neutro)
            for j in range(1,n+1):
                yy,xx=np.where(labs==j)
                if len(xx)>22 and abs(xx.mean()-w/2)<w*.30 and abs(yy.mean()-h/2)<h*.30:
                    mascara &= labs!=j
        a[:,:,3]=np.where(mascara,255,0).astype('uint8')
        a[~mascara,:3]=0
        sprite=Image.fromarray(a)
        caja=sprite.getbbox()
        if not caja: raise ValueError('Sprite vacio: '+clave)
        sprite=sprite.crop(caja)
        sprite.thumbnail((151,151),Image.Resampling.NEAREST)
        salida=Image.new('RGBA',(165,165))
        salida.alpha_composite(sprite,((165-sprite.width)//2,(165-sprite.height)//2))
        ruta=destino/(clave+'.png')
        if ruta.exists(): raise FileExistsError(str(ruta))
        salida.save(ruta)
        print('OK:',ruta.name)

if __name__=='__main__':
    if len(sys.argv)!=3: raise SystemExit('Uso: python recortar_comidas.py lamina.png carpeta_salida')
    recortar(sys.argv[1],sys.argv[2])
