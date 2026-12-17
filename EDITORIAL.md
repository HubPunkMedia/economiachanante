# EDITORIAL.md — Economía Chanante

Periódico satírico de economía en **español únicamente**. Sátira con retranca: los datos son reales y verificados; el humor lo pone El Payaso. Nunca es consejo financiero.

## Regla de oro por ejecución (automatización diaria)

1. **Un (1) artículo nuevo por ejecución**, en español. Nada de versiones EN.
2. Cuerpo de **950–1100 palabras** (sin contar frontmatter, fuentes ni el comentario de El Payaso).
3. **Dos (2) fuentes reales mínimo**, verificadas con WebFetch o búsqueda en la misma ejecución. Prohibido inventar URLs, cifras, citas o declaraciones. Si un dato no se puede verificar, no se escribe.
4. Cifras con coma decimal española y punto de millar (4,1 % · 19.394,10). Fechas en formato español.
5. Tono: titular con retranca pero dato exacto; entradilla clara; subtítulos `##` con gancho; cierre con guiño satírico sobrio. El rigor es el chiste: cuanto más serio el dato, mejor funciona la ironía de El Payaso.
6. Las categorías vigentes son las de `CATEGORIES` en `src/ui.ts`; no uses ninguna que no esté ahí.
7. **Ideas propuestas:** lee `NEWS_IDEAS.md` en la raíz del repo. Si hay líneas `- [ ]` en «Pendientes», usa la PRIMERA como tema de esta ejecución solo si sigue siendo un desarrollo reciente y verificable; si ya no lo es, sáltala y pasa a la siguiente. En el mismo commit muévela a «Usadas» como `- [x] <YYYY-MM-DD> — <tema>`. Si no hay pendientes, elige tema como siempre. No borres ni reordenes el resto.

## Archivo y frontmatter (exacto)

Ruta: `src/content/articles/<slug>.md` — slug en kebab-case, descriptivo, sin fecha si el tema ya la lleva (`ipc-noviembre-2026`, `euribor-noviembre-2026`, `ibex-2026-balance`).

```yaml
---
title: 'Titular con retranca y dato exacto'
description: 'Entradilla de 1–2 frases con el dato duro.'
pubDate: 2026-12-07T06:10:00Z
category: macro
image: /images/<slug>.jpg
imageAlt: 'Descripción de la imagen para lectores de pantalla.'
payaso: 'Comentario irónico de El Payaso, 1–3 frases, en personaje.'
sources:
  - title: 'Nombre del medio o institución'
    url: 'https://…'
  - title: 'Segunda fuente'
    url: 'https://…'
draft: false
---
```

- `category`: una de `macro`, `mercados`, `empresas`, `dinero`, `politica`, `cripto`.
- `pubDate`: ISO UTC. Escalonar horas si hay varios artículos el mismo día (06:10, 06:40, 07:10…).
- `updatedDate`: opcional, solo si se corrige o amplía un artículo existente.
- **`payaso` es obligatorio.** Voz de El Payaso: ironía circense, 1–3 frases, remate absurdo. Nunca recomienda comprar/vender nada en serio; nunca da consejo financiero real. Ejemplo de registro: «¡Celebremos! Los precios suben más despacio… hacia arriba. Yo ya he reservado el globo de la alegría: se paga aparte, claro.»
- El comentario se renderiza solo, al final del cuerpo, en el bloque «El Payaso opina» con la nota «Sátira · no es consejo financiero». No lo repitas dentro del cuerpo.

## Imagen de portada del artículo

- Generar PNG **1536x1024** en `public/images/<slug>.png`; el build (`scripts/prepare-images.mjs`) lo convierte a `<slug>.jpg` (q82). El frontmatter apunta al `.jpg`.
- Estilo: **ilustración editorial moderna** (formas planas limpias, paleta viva: papel cálido, coral #d62828, ámbar #f2a71b, azul #1d6fb8, tinta #221c15), metáfora visual del tema económico. **Ni vintage ni circense.** El Payaso es opcional; si aparece, es el payaso urbano de `public/brand/el-payaso.png`. **Sin texto ni letras** en la imagen.
- Verificar la imagen con Read antes de darla por buena.

## Bloque diario

La viñeta diaria de El Payaso la produce OTRA automatización según `DAILY.md` (solo la tira de 3 viñetas; ya no hay cita ni efemérides). El redactor no crea ni modifica JSON diarios, ni `DAILY.md`, ni `COMIC_IDEAS.md`.

## Git y publicación

- Autor de commit: `Economía Chanante <HubPunkMedia@gmail.com>`.
- **Sesión local (chat):** commits locales; el push lo autoriza el usuario diciendo «sube». Hasta entonces, nada sale del equipo.
- **Automatización cloud (redactor):** mensaje de commit `content: <slug>`. Tras pasar el build: `git pull --rebase origin main` (reintentar una vez si falla) y `git push origin main` con el PAT pegado en la UI de Automations. Solo se añaden el artículo nuevo y su imagen.
- Si aparece el placeholder `__GITHUB_TOKEN__` en cualquier script o URL: **parar** y pedir al usuario que pegue el token real en la UI del servicio correspondiente. Nunca escribir secretos en el repo ni en el chat.