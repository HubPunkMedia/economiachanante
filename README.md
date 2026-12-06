# Economía Chanante

Periódico satírico de economía en español: datos reales y verificados, comentados con ironía por **El Payaso** desde el Gran Circo de la Economía. Cada noticia lleva su bloque «El Payaso opina» y cada día una tira de tres viñetas donde El Payaso recomienda, con total entusiasmo, lo que NUNCA hay que hacer en economía.

- Sitio: https://economiachanante.com
- Stack: Astro (SSG) + Cloudflare Pages. Un solo idioma: español.
- Contenido: `src/content/articles/` (noticias) y `src/content/daily/` (cita, efemérides y tira del día).
- Estándares editoriales: `EDITORIAL.md`, `DAILY.md`, cola de tiras en `COMIC_IDEAS.md`.

## Desarrollo

```bash
npm install
npm run dev    # http://localhost:4321
npm run build  # PNG→JPG + sitio estático en dist/
```

Sátira: nada de lo publicado aquí es consejo financiero.