# Sunloop · aplicación de escritorio (Windows y Mac)

Sunloop es la página `index.html` dentro de una ventana propia (Electron). El MIDI funciona sin pedir permisos.
Para cambiar algo de Sunloop, sustituye `index.html` por la versión nueva y vuelve a compilar.

## Probarla sin instalar nada más que Node.js
    npm install
    npm start

## Compilar en tu ordenador (cada sistema compila su versión)
En **Windows** (genera el instalador y una versión portátil en `dist/`):

    npm install
    npm run dist:win

En **Mac** (genera el `.dmg` para Intel y Apple Silicon en `dist/`):

    npm install
    npm run dist:mac

Necesitas Node.js 20 o superior (https://nodejs.org).

## Compilar las dos a la vez con GitHub (opcional)
1. Sube esta carpeta a un repositorio de GitHub.
2. En la pestaña Actions elige «Compilar Sunloop» y pulsa Run workflow.
3. Al terminar, descarga los instaladores desde «Artifacts».

## Avisos de seguridad la primera vez
Sin firma de desarrollador, Windows muestra «SmartScreen» (Más información, Ejecutar de todas formas) y el Mac
«desarrollador no identificado» (clic derecho sobre la app, Abrir).

## Icono
`build/icon.svg` es el original; `icon.png`, `icon.ico` e `icon.icns` están generados a partir de él.
