#!/usr/bin/env bash
set -Eeuo pipefail

cd "$(dirname "$0")"
umask 077

export MAKEFLAGS="-j1"
unset npm_config_jobs

trap 'printf "\n✗ Instalación interrumpida. Puedes volver a ejecutar bash instalar.sh\n" >&2' ERR

titulo() {
    printf '\n\033[1;36m══ %s ══\033[0m\n\n' "$1"
}

correcto() {
    printf '\033[1;32m✓ %s\033[0m\n' "$1"
}

clear

printf '\033[1;36m'
echo '══════════════════════════════'
echo '         ALEXIA MSA'
echo '      アレクシア ・ M S A'
echo '      Instalador oficial'
echo '══════════════════════════════'
printf '\033[0m'

titulo "1/6 · Entorno"

if ! command -v pkg >/dev/null 2>&1; then
    echo "Esta versión del instalador requiere Termux."
    exit 1
fi

if ! command -v node >/dev/null 2>&1; then
    pkg install -y nodejs
fi

node -e '
if (Number(process.versions.node.split(".")[0]) < 24) {
    console.error("Alexia requiere Node.js 24 o superior.")
    process.exit(1)
}
'

correcto "Node.js $(node -v)"
correcto "NPM $(npm -v)"
correcto "Arquitectura $(uname -m)"

titulo "2/6 · Dependencias del sistema"

paquetes=(
    git python clang make pkg-config
    libcairo pango libpng libjpeg-turbo
    giflib librsvg libvips
    ffmpeg imagemagick poppler
    python-yt-dlp zip unzip util-linux
)

faltantes=()

for paquete in "${paquetes[@]}"; do
    estado="$(dpkg-query -W -f='${Status}' "$paquete" 2>/dev/null || true)"

    if [[ "$estado" != "install ok installed" ]]; then
        faltantes+=("$paquete")
    fi
done

if (( ${#faltantes[@]} > 0 )); then
    pkg install -y "${faltantes[@]}"
else
    correcto "Bibliotecas del sistema instaladas"
fi

titulo "3/6 · Dependencias de Alexia"

if [[ ! -d node_modules ]]; then
    npm ci
else
    correcto "Dependencias existentes conservadas"
fi

titulo "4/6 · Motores gráficos"

export SHARP_FORCE_GLOBAL_LIBVIPS=1

probar_sharp() {
    node -e '
    require("sharp")({
        create: {
            width: 16,
            height: 16,
            channels: 3,
            background: "red"
        }
    }).png().toBuffer().then(b => {
        if (!b.length) process.exit(1)
    }).catch(() => process.exit(1))
    ' >/dev/null 2>&1
}

if ! probar_sharp; then
    echo "Preparando Sharp para Android..."

    if [[ ! -f node_modules/node-gyp/package.json ]]; then
        echo "Falta node-gyp en las dependencias."
        exit 1
    fi

    npm --prefix node_modules/sharp run build
fi

probar_sharp
correcto "Sharp funcionando"

node -e '
const c = require("canvas").createCanvas(16,16)
if (!c.toBuffer().length) process.exit(1)
'

correcto "Canvas funcionando"

titulo "5/6 · Motores adicionales"

npm run setup

correcto "Dependencias verificadas"

titulo "6/6 · Configuración"

if [[ ! -f .env ]]; then
    if [[ ! -f .env.example ]]; then
        echo "No se encuentra .env.example"
        exit 1
    fi

    cp .env.example .env
fi

chmod 600 .env

if ! node --env-file=.env -e '
const owner = process.env.ALEXIA_ROOTS || ""
const phone = process.env.ALEXIA_PHONE || ""
process.exit(
    /^[1-9][0-9]{7,14}$/.test(owner) &&
    /^[1-9][0-9]{7,14}$/.test(phone) ? 0 : 1
)
'; then
    bash configurar.sh
else
    correcto "Configuración existente conservada"
fi

printf '\n\033[1;32m'
echo '══════════════════════════════'
echo '     INSTALACIÓN COMPLETA'
echo '══════════════════════════════'
printf '\033[0m'

echo
echo "[1] Iniciar Alexia"
echo "[2] Vincular mediante código"
echo "[3] Vincular mediante QR"
echo "[4] Configuración avanzada"
echo "[0] Salir"
echo

read -r -p "Selecciona una opción: " opcion

case "$opcion" in
    1) exec npm start ;;
    2) exec npm run code ;;
    3) exec npm run qr ;;
    4) exec bash configurar.sh --avanzado ;;
    0) echo "Hasta pronto ♡" ;;
    *) echo "Puedes iniciar Alexia con npm start" ;;
esac
