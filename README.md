# TETRON

Tetris vectorial en 3D estilo Tron. Dos modos:

- **Arcade**: tu pieza corre sola hacia muros con un hueco; túneles, cavidades, niebla, pilares.
- **Clásico**: tetris de verdad a la carrera, con viento, drones, tormentas, basura y apagones.

## Jugar

Abre la web publicada en GitHub Pages y, en el móvil, usa **Añadir a pantalla de inicio**.
Funciona sin conexión después de la primera visita.

## Publicar en GitHub Pages

1. Sube todos los archivos de esta carpeta a la raíz de un repositorio.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. La web queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Actualizar

Sustituye `index.html` y cambia `VERSION` en `sw.js` (por ejemplo `tetron-v2`) para que los
móviles que ya lo tienen instalado descarguen la versión nueva.
