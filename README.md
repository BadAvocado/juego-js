# Pueblo Verde

Juego pixel de pueblo, en HTML, CSS y JavaScript.

Pasea por Pueblo Verde y entra en las casas.

## Cómo jugar

- **Flechas / WASD**: moverte.
- **Z (botón A)**: mirar carteles y muebles.
- **X (botón B)**: cerrar textos.
- **Enter** o el botón **Menú**: abrir el menú.
  Dentro del menú, elige con las flechas y confirma con **Z**.

Para entrar en una casa, camina hasta su puerta.
Para salir, pisa la alfombra de la puerta.

El menú es el clásico: POKÉMON, BAG, SAVE y OPTION.

## Cómo abrirlo

Abre `index.html` en el navegador.
No necesita servidor ni internet (salvo la fuente VT323,
que si no carga se sustituye por una monoespaciada).

También se puede publicar con GitHub Pages:
ajustes del repo → Pages → rama `main`, carpeta raíz.

## Archivos

- `index.html`: estructura de la interfaz y carga de recursos.
- `css/style.css`: diseño, menús, controles táctiles y adaptación a pantallas.
- `js/core.js`: constantes, canvas, carga de imágenes y utilidades.
- `js/world.js`: mapas, edificios, interiores y estado inicial.
- `js/input.js`: teclado, cruceta y botones táctiles.
- `js/ui.js`: menú, diálogos, interacciones y avisos.
- `js/movement.js`: movimiento, colisiones y cambios de mapa.
- `js/scenery.js`: dibujo del terreno, edificios y mobiliario.
- `js/player.js`: sprites y animación de caminar.
- `js/render.js`: cámara, orden de dibujo y renderizado de escenas.
- `js/main.js`: arranque, bucle del juego y panel de ayuda.

Los scripts clásicos se cargan con `defer` en ese orden para conservar
la compatibilidad con la apertura directa de `index.html` desde el disco.
No se requieren módulos ES, compiladores, dependencias ni servidor.

Para editar el juego, trabaja en el archivo correspondiente; las rutas de
`assets/` son relativas al HTML.
- `assets/player-walk.png`: atlas transparente del personaje, 72 × 112 px. Cada celda mide 24 × 28 px, con tres columnas (reposo, paso A y paso B) y cuatro filas (abajo, arriba, derecha e izquierda). El motor lo dibuja a escala 2× con píxeles nítidos.
- `assets/centro.png`, `assets/casa-morada.png`,
  `assets/casa-azul.png`, `assets/tu-casa.png`,
  `assets/casa-verde.png`: edificios del pueblo.
- `assets/tree.png`, `assets/flower.png`: árbol y flores.
- `assets/portrait.png`: retrato del personaje
  (estaba en la versión anterior, sin usar en el juego).

El personaje se basa en los sprites aprobados por Layla, adaptados a pixel art y con fotogramas de marcha propios.
