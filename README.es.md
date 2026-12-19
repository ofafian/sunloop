<p align="center"><img src="docs/img/icono.png" width="140" alt="Sunloop"></p>
<p align="center"><a href="README.md">English</a> · <a href="README.fr.md">Français</a> · <b>Español</b></p>

<h1 align="center">Sunloop</h1>
<p align="center"><b>Looper, secuenciador y arpegiador MIDI multidispositivo</b><br>
Graba con tu teclado, toca con tus pads y haz sonar tus cajas de ritmos y sintetizadores, todo en un bucle.</p>

<p align="center">
<a href="https://github.com/ofafian/sunloop/releases/download/v1.2.0/Sunloop.Setup.1.2.0.exe"><b>⬇ Descargar: Windows (instalador)</b></a> ·
<a href="https://github.com/ofafian/sunloop/releases/download/v1.2.0/Sunloop.1.2.0.exe">Windows (portátil)</a> ·
<a href="https://github.com/ofafian/sunloop/releases/download/v1.2.0/Sunloop-1.2.0-universal.dmg"><b>⬇ Mac (.dmg)</b></a> ·
<a href="https://github.com/ofafian/sunloop/releases/latest">Todas las versiones</a>
</p>

![Sunloop](docs/img/es/01-estudio.png)

## Qué es

Sunloop es una aplicación de escritorio (Windows y Mac) para crear música en bucle con aparatos MIDI:

- **8 pistas**, cada una con su propia **entrada y salida** (dispositivo y canal MIDI). Puedes grabar desde varios aparatos a la vez, cada uno en su pista.
- **Pistas de notas** (sintetizadores, teclados) y **pistas de pasos** (cajas de ritmos y samplers como la Behringer RD-8 o la Novation Circuit Rhythm).
- **Grabación normal u overdub** por pista, con cuantización al grabar o después.
- **Arpegiador** con los patrones clásicos de los sintetizadores de los 80.
- **Bucle libre**: grabas sin decidir cuántos compases y, cuando quieras, pulsas «Fin de bucle» para fijar la longitud sin parar nada.
- **Notas polifónicas** y **controladores (CC)** grabados y guardados.
- **Controladores de pads**: varios a la vez — midiplus SmartPAD, Novation Launchpad (Mini/X/Pro MK3), Akai APC mini (MK1/MK2), pads del MPK mini y cualquier pad genérico 8×8, con un color por pista.
- Todo se guarda automáticamente en tu ordenador.

## Instalar

Descarga la última versión desde la página de **[Releases](https://github.com/ofafian/sunloop/releases/latest)** (no hace falta cuenta de GitHub):

| Sistema | Archivo | Cómo instalarlo |
|---|---|---|
| **Windows** | `Sunloop Setup … .exe` (instalador) o `Sunloop … .exe` (portátil, no necesita instalación) | Doble clic. Si aparece el aviso azul de SmartScreen, pulsa **Más información → Ejecutar de todas formas**. |
| **Mac** | `Sunloop … .dmg` | Ábrelo y arrastra Sunloop a Aplicaciones. La primera vez: clic derecho sobre la app → **Abrir** (la app aún no está firmada por Apple). |

Conecta tus aparatos MIDI **antes** de abrir Sunloop. Los permisos de MIDI ya vienen concedidos.

La aplicación arranca en **inglés**; cambia a Français o Español en el menú **⋯ → Idioma**.

## Primeros pasos

### 1. Conecta tus aparatos
Pulsa **MIDI** (arriba a la derecha) para ver las entradas y salidas detectadas. Si quieres que una caja de ritmos o un sampler vaya a tempo, activa **Enviar reloj + Start/Stop** en su salida y pon el aparato en sincronía MIDI externa.

![Dispositivos MIDI](docs/img/es/08-midi.png)

### 2. Elige entrada y salida de cada pista
Selecciona una pista y abre **Entrada y salida**. Con **Aprender**, toca una nota en tu teclado y Sunloop asigna su dispositivo y canal. Con **Prueba** envías una nota a la salida para comprobar que suena.

![Entrada y salida](docs/img/es/05-entrada-salida.png)

### 3. Graba
Pulsa el círculo rojo de una pista y toca. Se graba de forma continua y el bucle sigue sonando.

- **Reemplazar / Superponer** (abajo a la derecha): la grabación borra lo que había o se añade encima. La etiqueta **REC** u **OVR** de cada pista te recuerda el modo.
- **Bucle libre**: empieza a grabar sin elegir compases. Cuando termines una vuelta, pulsa **Fin de bucle** (o la tecla **E**) y el compás actual pasa a ser el último, sin parar la grabación ni la reproducción.
- **Compases fijos**: elige 1, 2, 4 u 8 compases en el menú de longitud, o ajústalos con −, +, ×2.
- **Cuantización**: en **Grabación** eliges la rejilla (1/4, 1/8, 1/16, tresillos, 1/32) o la dejas libre y cuantizas después desde el editor.

### 4. Edita las notas
Cada pista de notas tiene un piano roll para dibujar, mover y borrar notas, con zoom y edición de velocidad y CC.

![Notas](docs/img/es/02-notas.png)

Con **Pantalla completa** (o doble clic en la pista) se abre el editor a toda pantalla:

![Editor a pantalla completa](docs/img/es/06-editor-completo.png)

### 5. Cajas de ritmos y samplers
Las pistas de **pasos** funcionan como una caja de ritmos de 16 o 32 pasos con varios carriles. Elige el mapa de tu aparato (RD-8, TR-808/909, Circuit Rhythm…) y dibuja los pasos, o toca tus pads y se graban solos.

![Pasos](docs/img/es/03-pasos.png)

### 6. Arpegiador
En la pestaña **Arpegiador** de una pista de notas hay estilos inspirados en sintetizadores de los 80 (Juno-60, Jupiter-8, SH-101…) y varios patrones (subir, bajar, sube-baja, aleatorio, orden tocado…), con velocidad, octavas, duración y swing ajustables. Con el arpegiador activo (etiqueta **ARP** en la pista), lo que tocas se arpegia y eso es lo que se graba. Para grabar acordes tal cual, déjalo apagado.

![Arpegiador](docs/img/es/04-arpegiador.png)

## Dos vistas y cinco estilos

Cambia entre **Estudio** (rueda del bucle y editor a la derecha) y **Líneas** (todas las pistas como línea de tiempo) con los botones de arriba o con la tecla **V**.

![Vista Líneas](docs/img/es/07-lineas.png)

Hay cinco estilos visuales (Clásico, Neón, Hielo, Ámbar y Carbono). Cámbialos en el menú **⋯** o con la tecla **T**.

![Estilos](docs/img/es/09-temas.png)

## Usar pads como controlador

Sunloop reconoce estos controladores por su nombre —puedes conectar varios a la vez— y enciende cada pad con el **color de su pista**:

| Pad | Notas |
|---|---|
| **midiplus SmartPAD** | Botones 1–8 de la derecha (canal 16) para elegir pista. |
| **Novation Launchpad** (Mini / X / Pro MK3) | Sunloop lo pone solo en modo programador. Columna derecha = elegir pista. Los MK1/MK2 antiguos no están soportados. |
| **Akai APC mini** (MK1 / MK2) | Botones de escena = elegir pista. Los LEDs del MK1 son solo verde/rojo/amarillo, así que los colores se aproximan. |
| **Akai MPK mini** (8 pads) | Sus pads tocan la pista elegida; el teclado y las ruedas siguen funcionando. |
| **Novation Launchpad MK2** | Déjalo en la disposición Session. Columna derecha = elegir pista. |
| **Novation Launchpad / S / Mini** (MK1, MK2) | Botones de la derecha = elegir pista. Los LEDs son solo rojo/verde/ámbar, así que los colores se aproximan. |
| **Ableton Push 1 / 2** | 64 pads como rejilla, sin LEDs ni botones de pista (elige la pista en pantalla). Usa el puerto «Live». |
| **Akai MPD218 / MPD226 · LPD8 · Arturia BeatStep · MiniLab · Korg nanoPAD2** | Solo pads: tocan la pista elegida; teclas, ruedas y potenciómetros siguen funcionando. Si tus pads envían otras notas, calibra pulsando el primer pad. |
| **Genérico 8×8 / 16 pads** | Añádelo a mano en **MIDI → Controladores de pads** y calíbralo. |

El reparto de abajo es el mismo en todos los controladores de rejilla.

![Mapa del SmartPAD](docs/img/es/10-smartpad.png)

- **Botones 1–8 de la derecha** (canal 16): eligen la pista.
- **Fila 1:** REC de cada pista (parpadea al grabar).
- **Fila 2:** Play/Stop, Fin de bucle, OVR, Deshacer, Mute, Solo, Metrónomo y Vaciar (mantén pulsado).
- **Fila 3:** Mute por pista.
- **Fila 4:** posición dentro del compás.
- **Filas 5–8:** 32 pads para tocar la pista elegida. En una pista de pasos, cada pad es un carril de la caja de ritmos; si la pista está en REC, se graba.

En **MIDI → Controladores de pads** puedes añadir o quitar pads, calibrarlos, cambiar el canal de los LEDs y los valores de color, y probar los LEDs.

## Atajos de teclado

| Tecla | Acción |
|---|---|
| **Espacio** | Play / Stop |
| **E** | Fin de bucle (modo libre) |
| **V** | Cambiar de vista |
| **T** | Cambiar de estilo |

## Preguntas frecuentes

**No aparece mi aparato MIDI.** Conéctalo antes de abrir Sunloop y revisa **MIDI**. Si usas un cable o interfaz, comprueba que el sistema lo ve.

**Al tocar un acorde solo graba una secuencia.** Tienes el arpegiador activado en esa pista (etiqueta **ARP**). Apágalo en la pestaña Arpegiador.

**El SmartPAD no responde o los colores no coinciden.** Abre **MIDI → Controladores de pads**, pulsa **Calibrar pads** y toca las tres esquinas que se piden. Ajusta los valores de color si hace falta.

**¿Dónde se guarda mi trabajo?** En tu ordenador, dentro de la propia aplicación, de forma automática. Puedes exportar e importar proyectos desde el menú **⋯**.

**¿Hay audio?** No, Sunloop trabaja solo con MIDI.

## Compilar desde el código

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm start            # abrir Sunloop
npm run dist:win     # instalador de Windows (en Windows)
npm run dist:mac     # .dmg de Mac (en un Mac)
```

Las versiones de Windows y Mac las genera automáticamente GitHub Actions al publicar una etiqueta `v*`.
