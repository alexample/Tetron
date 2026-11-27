# NEÓN ARCADE

Juegos arcade vectoriales en 3D con estética de neón:

- **TETRON** (`tetron.html`): tetris a la carrera, modo arcade y modo clásico.
- **GALACTRON** (`galactron.html`): enjambre de naves en formación que se lanzan en picado.

La portada (`index.html`) enlaza los juegos. Música y efectos con botones independientes y tabla de récords online compartida.

Web: https://alexample.github.io/Tetron/

## Subir o actualizar

1. Sube todos los archivos a la raíz del repositorio (Add file → Upload files → Commit changes).
2. Settings → Pages → Deploy from a branch → `main` y `/ (root)` → Save (solo la primera vez).
3. En cada actualización, cambia `VERSION` en `sw.js` (`tetron-v3`, `tetron-v4`…) para que los
   móviles con el juego instalado descarguen la versión nueva.

## Récords online (Supabase, gratis)

1. Crea una cuenta en https://supabase.com y un proyecto nuevo (New project).
2. Abre **SQL Editor**, pega el contenido de `supabase.sql` y pulsa **Run**.
3. En **Project Settings → API** copia la *Project URL* y la clave pública
   (*publishable* o *anon*). Nunca la *secret* ni la *service_role*.
4. Pégalas en `config.js` y súbelo al repositorio.

Sin `config.js` rellenado, el juego funciona igual y guarda los récords solo en cada móvil.
