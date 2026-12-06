# AGENTS.md — Economía Chanante

Periódico satírico de economía en español. Astro SSG, un solo idioma (ES). Hermano satírico de HubPunk: datos reales, humor de circo.

## Mandos

- `npm run build` → convierte PNG de `public/images/` a JPG (q82) y genera el sitio estático en `dist/`.
- `npm run dev` → servidor local en `http://localhost:4321`.
- No hay tests; la verificación es visual (navegador) + `astro build` sin errores.

## Mapa

- `src/ui.ts` — textos de interfaz, categorías, nombre del sitio y de El Payaso.
- `src/content.config.ts` — esquemas zod de `articles` (con campo obligatorio `payaso`) y `daily`.
- `src/content/articles/*.md` — noticias. Reglas en `EDITORIAL.md`.
- `src/content/daily/*.json` — bloque diario (cita, efemérides, tira). Reglas en `DAILY.md`.
- `src/lib/daily.ts` — `comicSrc()` añade `?v=` hash de contenido para romper la caché de imágenes de Cloudflare.
- `src/components/PayasoComment.astro` — bloque «El Payaso opina» al final de cada artículo.
- `src/pages/vinetas.astro` — histórico de tiras.
- `public/brand/el-payaso.png` — **referencia bloqueada del personaje**, obligatoria en toda viñeta nueva.
- `scripts/prepare-images.mjs` — PNG→JPG con pngjs + jpeg-js (sharp no funciona en esta máquina).

## Reglas duras

1. Español únicamente. Nada de rutas `[lang]` ni textos EN.
2. Sátira ≠ consejo financiero: el bloque de El Payaso lleva siempre la nota «Sátira · no es consejo financiero».
3. Datos y citas verificados en la misma ejecución; dos fuentes mínimo por artículo.
4. Toda viñeta nueva usa `public/brand/el-payaso.png` como referencia y se verifica con Read antes de publicarse.
5. **Nunca push.** El usuario autoriza cada lote con «sube».
6. Secretos solo en la UI del servicio o en el Terminal del usuario. Placeholder `__GITHUB_TOKEN__` → parar y preguntar.
7. Commits con autor `Economía Chanante <HubPunkMedia@gmail.com>`.