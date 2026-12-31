<div align="center">

<img src="docs/identidad/portada.jpg" alt="Alexia MSA — アレクシア — 2018–2026. Alexia bajo un cielo nocturno entre flores de sakura." width="100%">

<h1>Alexia MSA</h1>

**El legado de Alexa. Una nueva generación. Un regalo para la comunidad.**

*Desde 2018, una pequeña historia que sigue creciendo.*

[**Instalar Alexia**](#instalación) · [**Descubrir el Reino**](#el-mundo-de-alexia) · [**Primeros comandos**](#primeros-pasos) · [**Preguntas frecuentes**](#preguntas-frecuentes)

`1.0.0` · `WhatsApp` · `Node.js 24+` · `Termux`

</div>

---

## Dos generaciones, una misma historia

<img src="docs/identidad/legado.jpg" alt="Ilustración original de Alexa entregándole a Alexia una pequeña estrella, símbolo del legado de MSA." width="100%">

En 2018 comenzó la aventura de **Alexa MSA**, un bot que fue creciendo en privado junto a sus comunidades. Lo que empezó como un pequeño proyecto acabó reuniendo historias, personajes, juegos, ideas y recuerdos de muchas personas.

Hoy presentamos **Alexia MSA**, su sucesora. No es un reemplazo de esos recuerdos: es una forma de conservarlos, reinventarlos y compartir lo que se construyó durante todos estos años.

> **Alexa:** «Cuida bien de todos ellos, ¿sí?»
>
> **Alexia:** «¡Yap! De eso me encargo yo~. ¿Empezamos otra aventura?»

Esta publicación es un regalo de MSA para quienes nos acompañaron desde el principio y para quienes descubren este mundo por primera vez. No es una venta, ni una suscripción, ni un servicio de asistencia técnica.

<div align="center">

### ✦ Pasaporte de aventura ✦

| Identidad | Alexia MSA · アレクシア |
|:---|:---|
| Legado | Alexa MSA, desde 2018 |
| Edición | 1.0.0 · Diciembre de 2026 |
| Universo | Reino de Wafles, MSA Farm y Kokiri |
| Comandos | 588 en la revisión de lanzamiento, incluidos alias |
| Plataforma probada | Android con Termux · WhatsApp multidispositivo |
| Autoría | Alex y la comunidad MSA |

</div>

## El mundo de Alexia

<img src="docs/identidad/mundos.jpg" alt="Mapa conceptual ilustrado en pixel art: reino, granja, juegos y observatorio de Alexia." width="100%">

Alexia no se limita a responder comandos: tiene un universo de progreso propio y distintas formas de acompañar a tu grupo.

| Mundo | Qué puedes hacer | Por dónde comenzar |
|:--|:--|:--|
| 🍯 **Reino de Wafles** | Conseguir personajes, cuidarlos, mejorar su nivel, equiparlos, explorar y comerciar. | `#tutorial` · `#wafle` |
| 🌱 **MSA Farm** | Cultivar, criar slimes y animales, mejorar la casa y conseguir materiales. | `#granja` · `#marnie` |
| 🎣 **Kokiri y Arcade** | Pesca, captura de slimes y desafíos interactivos. | `#pescar` · `#capturar` · `#html` |
| 🎮 **Minijuegos** | Adivinanzas, matemáticas, banderas, anime, música, cartas y desafíos competitivos. | `#minijuegos` |
| 💬 **Alexia inteligente** | Orientación personalizada para tu progreso, recetas, objetos y aventuras; conversación natural. | `Alexia, ¿cómo empiezo?` |
| 🎨 **Multimedia** | Stickers, OCR, conversión de documentos, edición de imágenes, emojis y otras herramientas creativas. | `#menu` · `#s` |
| 👥 **Comunidad** | Moderación, bienvenidas, temas, herramientas de administración y MiniAlexias. | `#menu` · `#minialexia` |

El catálogo de lanzamiento conserva los identificadores de **2.999 personajes**, incluidos personajes originales de MSA. No incluye todos los retratos para mantener un tamaño más razonable: cuando existen coincidencias verificadas, Alexia puede recuperar y conservar retratos bajo demanda. Las actividades que requieren una imagen disponen de sus propias comprobaciones. Puedes ampliar tu catálogo desde el bot usando las herramientas autorizadas.

## Instalación

### Lo que necesitas

- Un dispositivo Android con una instalación de **[Termux](https://github.com/termux/termux-app)** actualizada y acceso a internet.
- Una cuenta de WhatsApp que puedas vincular. Es recomendable usar una cuenta secundaria propia.
- Node.js **24 o superior**, Git, espacio libre de varios GB y RAM suficiente. El proyecto incluye recursos visuales y motores que pueden tardar en instalarse.
- No necesitas copiar una base de datos previa, sesiones ni claves de MSA. Tu instalación comienza con sus propios datos.

### 1 · Descarga e instala

Abre Termux y ejecuta:

```bash
pkg update -y && pkg install git nodejs -y
git clone https://github.com/alexandervirtualxyz-afk/Alexia-MSA.git
cd Alexia-MSA
bash instalar.sh
```

El instalador oficial se encarga de revisar el entorno, instalar las herramientas del sistema, preparar las dependencias de Node.js y los motores gráficos, verificar los motores adicionales y abrir el asistente de configuración.

> La primera instalación puede tardar: Sharp y Canvas pueden necesitar compilarse según tu dispositivo. No interrumpas Termux mientras trabaja ni borres los archivos de dependencias a mitad del proceso. No necesitas repetir la instalación cada vez que quieras iniciar Alexia.

### 2 · Configura tu identidad de propietario

El asistente solicita tu número de propietario y el número de la cuenta que vincularás, con los ejemplos correspondientes. Escríbelos con código de país y solo dígitos: por ejemplo, `51912345678` para Perú (ejemplo ilustrativo).

La identidad y apariencia de Alexia se conservan. Tu configuración y tus API keys se guardan localmente en `.env`, nunca en el repositorio.

Stellar es opcional. Si no tienes clave, pulsa Enter; podrás configurarla más adelante.

<details>
<summary><b>Ver el menú del instalador</b></summary>

```text
[1] Iniciar Alexia
[2] Vincular mediante código
[3] Vincular mediante QR
[4] Configurar números y API Keys
[0] Salir
```

La primera vez elige 2 o 3. Luego podrás volver a iniciar Alexia con la opción 1 o con `npm start`.

</details>

### 3 · Vincula WhatsApp

**Con código de vinculación:**

```bash
cd ~/Alexia-MSA
npm run code
```

Desde WhatsApp abre **Dispositivos vinculados → Vincular dispositivo** y selecciona la opción de vinculación con número de teléfono. Introduce el código mostrado en Termux en el dispositivo que corresponda.

**Con QR (alternativa):**

```bash
cd ~/Alexia-MSA
npm run qr
```

Escanea el QR desde **Dispositivos vinculados** de la cuenta que deseas conectar. No lo publiques ni lo envíes a terceros.

Cuando la consola indique que WhatsApp está conectado, envía `#ping` al bot para verificar la respuesta. Durante la vinculación puede aparecer un reinicio de conexión solicitado por WhatsApp; si luego conecta, no es necesariamente un fallo.

### 4 · Vuelve a iniciar cuando quieras

```bash
cd ~/Alexia-MSA
npm start
```

Para detenerlo utiliza `Ctrl+C` y deja que cierre la base de datos. Mantén Termux activo mientras quieras que Alexia esté en línea. Una vez vinculada, conserva su carpeta de sesiones y no repitas la vinculación salvo que la sesión realmente haya caducado o quieras usar otra cuenta.

## Primeros pasos

<div align="center">

**«¡Yap! Primero vamos a preparar tu perfil~»**

</div>

Desde WhatsApp escribe estos comandos (usamos `#` como ejemplo de prefijo):

| Comando | Para qué sirve |
|:--|:--|
| `#menu` | Abre el menú interactivo con las categorías y los comandos disponibles para ti. |
| `#ping` | Comprueba que Alexia está conectada. |
| `#reg Aventurero` | Crea tu perfil con el nombre que elijas. |
| `#perfil` | Consulta tu perfil personal. |
| `#bono` | Consulta o reclama el bono cuando esté disponible. |
| `#tutorial` | Aprende a empezar en el Reino de Wafles, dentro de un grupo. |
| `#guiaweb` | Abre la guía del Reino con explicaciones de sus sistemas. |

No es necesario memorizar cientos de comandos. Explora el menú y lee las indicaciones que devuelve cada comando. Los privilegios, registros y funciones activadas en cada grupo determinan qué puedes utilizar.

<details>
<summary><b>🍯 Reino de Wafles · colección, cuidado, economía y progreso</b></summary>

| Comando | Qué hace |
|:--|:--|
| `#wafle` | Inicia el flujo para conseguir un personaje disponible. |
| `#miswafles` · `#wperfil nombre` | Consulta tu colección y la ficha de un personaje. |
| `#inventario` · `#mochila` | Revisa objetos y recursos. |
| `#tienda` · `#paquete` | Explora las compras y paquetes disponibles. |
| `#crafteo` · `#descripcion` | Consulta el taller y la utilidad de materiales. |
| `#cocina` · `#cocinar` | Descubre recetas y prepara alimentos. |
| `#alimentar` · `#cura` · `#wcentro` | Cuidados, recuperación y centro de atención. |
| `#hablar nombre` · `#convivencia` | Interactúa con personajes y vínculos. |
| `#progreso nombre` · `#levelup` · `#ranks` | Consulta el progreso y las mejoras. |
| `#zonas` · `#equipar` | Explora y prepara tus herramientas. |

Algunos comandos necesitan argumentos, un Wafle concreto, pertenecer a un grupo o tener el Reino habilitado. Consulta su ayuda interactiva antes de realizar acciones que gasten recursos.

</details>

<details>
<summary><b>🌱 MSA Farm · tu pequeña granja</b></summary>

| Comando | Qué hace |
|:--|:--|
| `#granja` · `#casa` | Abre la granja y consulta la vivienda. |
| `#marnie` · `#parcelas` | Rancho, suministros y espacios de cultivo. |
| `#sembrar` · `#regar` · `#cosechar` | Ciclo de cultivo. |
| `#plantar` · `#talar` · `#recoger` | Árboles y producción. |
| `#slimes` · `#colocar` · `#retirar` | Gestiona criaturas y parcelas. |
| `#huevos` · `#leche` · `#miel` · `#esencia` | Recoge la producción disponible. |
| `#pescar` | Visita el Muelle Kokiri. |

</details>

<details>
<summary><b>🎮 Juegos, pasatiempos y Arcade</b></summary>

- `#adivina`: reconoce el personaje que aparece en la imagen pixelada.
- `#op`: identifica animes por su música disponible.
- `#bandera`, `#mates`, `#ahorcado`, `#anagrama`, `#acros`: pon a prueba tu ingenio.
- `#gato`, `#duelo`, `#simon`, `#vasos`, `#21`: otros desafíos y juegos con reglas propias.
- `#capturar`: participa en la captura de slimes. El modo `#capturar pobre` permite usar la alternativa que ofrece el propio comando.
- `#html`: consulta el Arcade; la disponibilidad y el formato dependen de la configuración, la compatibilidad de WhatsApp y los recursos publicados.

El menú indica las modalidades disponibles. Usa las recompensas de juego como progreso virtual, nunca como dinero real.

</details>

<details>
<summary><b>🎨 Stickers, imágenes, audio y utilidades</b></summary>

| Ejemplo | Qué hace |
|:--|:--|
| `#s` · `#s2` respondiendo a una imagen o video | Crea stickers. |
| `#toimg` · `#tovid` · `#toaudio` | Convierte medios compatibles. |
| `#emoji` · `#ttp` · `#attp` | Crea contenido gráfico o stickers. |
| `#ocr` · `#topdf` · `#toqr` | Texto, documentos y QR. |
| `#traducir` · `#letra` · `#shazam` | Traducción, letras y reconocimiento musical. |
| `#yts` · `#spotify` · `#anime` | Búsqueda de contenido. |

Varias herramientas requieren responder a un archivo, proporcionar un enlace o disponer de una API. Utiliza únicamente archivos y contenido para los que tengas autorización.

</details>

<details>
<summary><b>👑 Configuración de grupos y administración</b></summary>

Alexia distingue los permisos del propietario, administradores y miembros. Un usuario no obtiene acceso de propietario por utilizar una función administrativa ni al vincular una MiniAlexia.

- `#on` / `#off`: administra funciones compatibles del grupo.
- `#eventosgrupo` y `#filtrosgrupo`: revisa opciones de eventos y filtros.
- `#setwell` / `#setbye`: configuración de mensajes de bienvenida y despedida.
- `#tema`: personalización visual.
- `#backup`: panel de respaldos de la instalación para propietarios autorizados.

Algunas acciones de moderación también requieren que la cuenta del bot tenga permisos de administrador de WhatsApp. Respeta las decisiones y la privacidad de cada grupo.

</details>

## Una compañera que aprende

Puedes dirigirte a Alexia por su nombre sin escribir todos los comandos de memoria. Por ejemplo:

- «Alexia, ¿qué puedo fabricar?»
- «Alexia, ¿cómo cuido a mis Wafles?»
- «Alexia, ¿qué me falta para mejorar mi granja?»

El asistente combina consultas locales del Reino, información de comandos y orientación sobre tu progreso. Las acciones sensibles exigen validaciones y, cuando corresponde, confirmación. Las respuestas conversacionales que dependen de servicios externos requieren proveedores configurados. Los datos que Alexia consulta localmente no necesitan enviarse a un proveedor para responder.

**ALE2** es el sistema de aprendizaje local y moderado por grupo. El propietario puede administrarlo con `#ale2`; las aportaciones globales requieren revisión. No publiques conversaciones, datos de otros usuarios ni material privado como repertorio compartido.


## MiniAlexia

¿Quieres llevar Alexia a más grupos sin crear otra instalación completa?

1. Envíale `#minialexia` a Alexia principal.
2. En privado, utiliza `#minialexia crear`.
3. Vincula la cuenta que controlas con el QR que recibas.
4. Usa `#listminis` para consultar tus conexiones y administra los grupos desde el panel.

Cada MiniAlexia tiene una sesión independiente, comparte el progreso de la misma instalación y **no recibe permisos de root u owner** por ser un subbot. Si coinciden en un grupo, el sistema prioriza la principal y coordina qué conexión debe atenderlo.

Hay un máximo de cinco conexiones MiniAlexia en la edición de lanzamiento, sujeto al límite configurado y al rendimiento del teléfono. No abras conexiones innecesarias: consumen memoria y red.

## API Keys

No se distribuyen las claves privadas de MSA. La instalación funciona sin introducir todas las claves, aunque ciertas funciones externas estarán limitadas.

Para añadir o actualizar claves después de instalar:

```bash
cd ~/Alexia-MSA
bash configurar.sh --avanzado
```

| Servicio | Para qué se utiliza | Cómo obtener una clave |
|:--|:--|:--|
| Stellar | Servicios multimedia y herramientas externas compatibles. | Solicítala al proveedor Stellar de tu confianza; el endpoint configurado es `api.stellarwa.xyz`. |
| Groq | Conversación y asistencia por IA. | [Consola Groq](https://console.groq.com/keys) |
| Gemini | Conversación y asistencia por IA. | [Guía de API keys de Google AI](https://ai.google.dev/gemini-api/docs/api-key) |
| OpenRouter | Proveedor de modelos conversacionales. | [Configuración de OpenRouter](https://openrouter.ai/docs/quickstart) |
| OCR Space | Reconocimiento óptico de texto. | [Registro de OCR Space](https://ocr.space/ocrapi) |
| Spikey | Integraciones adicionales, si están disponibles. | Consulta directamente a su proveedor autorizado. |

Cada servicio aplica sus propias condiciones de uso, límites y posibles costes. No introduzcas claves ajenas sin autorización. Puedes dejar los campos opcionales vacíos durante una instalación nueva; **no es necesario introducir valores inventados**.

## Amplía tu colección

El catálogo que recibes es un punto de partida: puedes añadir personajes, enriquecer fichas y ampliar los recursos de tu propia instalación.

Los propietarios y colaboradores autorizados disponen de los paneles `#bw`, `#aw` y herramientas relacionadas para buscar, revisar y agregar personajes sin editar directamente archivos de datos. Para el repertorio musical, `#bop` y `#aop` ofrecen herramientas de búsqueda y alta de recursos autorizados. Sigue las indicaciones de los paneles; usa solo imágenes y audios cuya utilización esté permitida.

La identidad original de Alexa Bot forma parte del legado de MSA. Su personaje y retrato vienen incluidos localmente.

## Preguntas frecuentes

<details>
<summary><b>La instalación está tardando mucho. ¿Se ha colgado?</b></summary>

Los motores gráficos pueden requerir compilación en Android. Si Termux muestra líneas de compilación, espera; en dispositivos antiguos puede demorar. Si termina con error, revisa la primera causa indicada y ejecuta el diagnóstico:

```bash
cd ~/Alexia-MSA
npm run doctor
```

El diagnóstico revisa dependencias sin modificarlas. No ejecutes varios instaladores en paralelo.

</details>

<details>
<summary><b>¿Qué hago si quiero cambiar mis números o claves?</b></summary>

Ejecuta `bash configurar.sh` desde la carpeta del bot. Para servicios adicionales utiliza `bash configurar.sh --avanzado`. Cambiar el número de vinculación no transfiere automáticamente una sesión existente. Si vas a reemplazar la cuenta vinculada, cierra Alexia y desvincula voluntariamente el dispositivo desde WhatsApp antes de volver a vincular.

</details>

<details>
<summary><b>Alexia dice que está conectada, pero un comando no responde.</b></summary>

Prueba `#ping` y `#menu`. Verifica el prefijo, que el grupo tenga habilitada la función correspondiente y que hayas completado el registro si se requiere. Las funciones de administración pueden necesitar permisos adicionales. Revisa la consola de Termux sin compartir números, QR, tokens ni datos privados.

</details>

<details>
<summary><b>¿Por qué un botón dice «Actualizar WhatsApp»?</b></summary>

Ciertos tipos de mensajes interactivos dependen de la versión y compatibilidad de WhatsApp. Si el botón no se muestra correctamente, utiliza el comando equivalente escrito a mano o consulta el menú. Que se muestre ese aviso no significa necesariamente que haya fallado toda la conexión.

</details>

<details>
<summary><b>¿Por qué un personaje no tiene retrato inmediatamente?</b></summary>

Muchos retratos se obtienen bajo demanda en los casos con coincidencias verificadas. La conexión o el proveedor remoto pueden no estar disponibles; algunos personajes no tienen aún una coincidencia confirmada. El catálogo se puede ampliar y corregir desde los comandos de administración autorizados.

</details>

<details>
<summary><b>¿Puedo publicar mi sesión o compartir mi .env?</b></summary>

No. Los archivos de sesión permiten acceder a una cuenta vinculada, y las API keys son credenciales personales. Mantén fuera de Git `.env`, `sessions/`, `database/` y los recursos de usuarios. Guarda las copias de tu base de datos en un lugar privado. Si expones una clave, revócala y genera otra.

</details>

<details>
<summary><b>¿Alexia depende de WhatsApp o de otros servicios?</b></summary>

Alexia usa Baileys para conectarse a WhatsApp y algunas herramientas dependen de servicios de terceros. No es un producto oficial ni está afiliado a WhatsApp/Meta. Cambios de plataforma, dependencias, límites o proveedores externos pueden afectar funciones después de esta publicación. Algunas actividades también dependen de recursos web o de la compatibilidad del cliente.

</details>

## Condiciones de este regalo

**Gratis no significa sin autoría.** Alexia MSA se comparte para el disfrute personal y comunitario, sin fines comerciales.

- No vendas, comercialices ni presentes el bot, su código o identidad como creación propia.
- Conserva los créditos de MSA, Alex y quienes aportaron al proyecto.
- Configura tu instalación y amplía el catálogo mediante sus herramientas permitidas. Consulta las condiciones antes de redistribuir, modificar o reutilizar el código y los recursos originales.
- Las licencias y los derechos de recursos y dependencias de terceros se respetan por separado.
- Utiliza Alexia con cuentas propias o autorizadas y respeta las reglas de las plataformas, la privacidad y los derechos de otras personas.

Consulta [LICENSE.md](LICENSE.md) para las condiciones completas de la distribución. El proyecto se entrega tal cual: **no se promete mantenimiento, soporte técnico, correcciones ni nuevas versiones**. Si algo deja de funcionar, corresponde a cada administrador resolverlo por su cuenta. MSA no asume responsabilidad por el uso indebido del bot.

## Créditos

A **Alex**, a todas las personas de **MSA**, a quienes pasaron por **Toman** y **D-Anime**, y a quienes compartieron alguna idea, sugirieron un comando, reportaron errores, jugaron o simplemente estuvieron allí.

Cada detalle pequeño también formó parte de esta historia.

Gracias por acompañar a Alexa desde 2018 y por darle la bienvenida a Alexia. Ojalá el tiempo que pasamos construyendo este mundo termine convirtiéndose en nuevas historias para ustedes.

<div align="center">

<img src="docs/identidad/despedida.gif" alt="Alexia y dos pequeños slimes despidiéndose bajo las estrellas" width="270">

**«¡Nos vemos en la próxima aventura! ♡»**

─ アレハンドロ - 𝗠𝗦𝗔 ♡ ─

**2018 — 2026 · MSA**

</div>
