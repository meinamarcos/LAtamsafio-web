# LatamSafio Web

Página de descarga premium para LatamSafio, lista para desplegar en Railway.

## Ejecutar localmente
1. Instalar Node.js 18 o superior.
2. En esta carpeta ejecutar `npm install`.
3. Ejecutar `npm start`.
4. Abrir `http://localhost:3000`.

## Publicar en Railway
1. Subir este proyecto a un repositorio de GitHub.
2. En Railway elegir **New Project → Deploy from GitHub Repo**.
3. Seleccionar el repositorio. Railway detecta Node.js y ejecuta `npm start`.
4. En Settings → Networking, generar un dominio público.

## Activar la descarga del instalador
Opción A: copiar el instalador a `public/downloads/` y renombrarlo exactamente:
`LatamSafio-Setup.exe`

Opción B (recomendada para archivos grandes): subir el EXE a Cloudflare R2 y crear en Railway la variable:
`DOWNLOAD_URL=https://TU-ENLACE-PUBLICO/LatamSafio-Setup.exe`

La ruta `/download` redirige al enlace de `DOWNLOAD_URL` cuando esa variable existe; de lo contrario, sirve el archivo local.

## Personalización
- Textos: `public/index.html`
- Diseño: `public/styles.css`
- Menú y año: `public/script.js`

Antes de publicar, reemplazar textos o datos del evento que todavía no estén definidos. No se incluye ningún instalador: debe agregarse el EXE legítimo del proyecto.


## Identidad visual y comunidad
- Las imágenes del hero están en `public/assets/` y se alternan automáticamente cada 45 segundos.
- El logo oficial se usa en el encabezado y como favicon.
- El acceso al Discord oficial apunta a https://discord.gg/Yd3psHFXE2.
- Colores principales: rojo, naranja y amarillo.
