#!/data/data/com.termux/files/usr/bin/bash

cd "$(dirname "$0")" || exit 1
umask 077

python - "$@" <<'PY'
import re
import os
import sys

sys.stdin = open('/dev/tty', 'r')
from pathlib import Path
from getpass import getpass

ruta = Path('.env')

if not ruta.is_file():
    raise SystemExit('No se encuentra el archivo .env')

contenido = ruta.read_text()

def guardar(clave, valor):
    global contenido
    patron = rf'(?m)^{re.escape(clave)}=.*$'
    linea = clave + '=' + valor

    if re.search(patron, contenido):
        contenido = re.sub(
            patron, lambda _: linea, contenido
        )
    else:
        contenido = contenido.rstrip() + '\n' + linea + '\n'

def numero(titulo):
    while True:
        valor = input(titulo + ': ').strip()
        valor = re.sub(r'[\s+\-()]', '', valor)

        if re.fullmatch(r'[1-9][0-9]{7,14}', valor):
            return valor

        print('Número inválido. Ejemplo: 51912345678')

print()
print('════════════════════════════')
print('       ALEXIA MSA')
print('    Configuración inicial')
print('════════════════════════════')
print()
print('Incluye el código de tu país.')
print('Ejemplo Perú: 51912345678')
print()

guardar('ALEXIA_ROOTS', numero('Número del propietario'))
guardar('ALEXIA_PHONE', numero('Número del bot'))

print()
print('════ API KEYS OPCIONALES ════')
print('Presiona Enter para omitir o conservar.')
print('Las claves no se mostrarán al escribir.')
print()

apis = {
    'STELLAR_API_KEY': 'Stellar',
    'SPIKEY_API_KEY': 'Spikey',
    'OCR_SPACE_API_KEY': 'OCR Space',
    'GROQ_API_KEY': 'Groq',
    'GEMINI_API_KEY': 'Gemini',
    'OPENROUTER_API_KEY': 'OpenRouter'
}

if '--avanzado' not in sys.argv:
    apis = {
        'STELLAR_API_KEY': 'Stellar'
    }

for clave, nombre in apis.items():
    while True:
        valor = getpass(nombre + ': ').strip()
        if not valor:
            break
        if re.fullmatch(r'[A-Za-z0-9_.+/=-]+', valor):
            guardar(clave, valor)
            break
        print('Formato de clave inválido.')

temporal = ruta.with_name('.env.tmp')
temporal.write_text(contenido.rstrip() + '\n')
os.chmod(temporal, 0o600)
os.replace(temporal, ruta)

print()
print('✓ Configuración guardada')
print('✓ Identidad de Alexia intacta')
print('✓ Credenciales protegidas')
print()
print('Para iniciar: npm start')
PY
