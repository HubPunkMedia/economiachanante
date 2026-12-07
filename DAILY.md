# DAILY.md — Bloque diario de Economía Chanante

Cada ejecución diaria crea **un** archivo `src/content/daily/YYYY-MM-DD.json` (fecha del día en Madrid). Español únicamente. Si el JSON de esa fecha ya existe, la ejecución termina sin cambios ni commit.

## Esquema exacto

```json
{
  "date": "2026-12-07",
  "comic": {
    "es": [
      "/images/comic-YYYY-MM-DD-1.jpg",
      "/images/comic-YYYY-MM-DD-2.jpg",
      "/images/comic-YYYY-MM-DD-3.jpg"
    ],
    "altEs": "Descripción de las tres viñetas para lectores de pantalla."
  }
}
```

La portada ya no muestra frase del día ni efemérides: no las generes. La viñeta vive al final de la portada, en discreto; el histórico completo está en /vinetas/.

## La tira de El Payaso: «lo que NUNCA hay que hacer en economía»

Formato fijo de anticonsejo: El Payaso recomienda con total entusiasmo exactamente lo contrario de la prudencia financiera. El remate lo pone el sentido común (El Domador) o el propio absurdo.

- **Escenario fijo: el Gran Circo de la Economía**, representado en estilo plano moderno (pista, gradas, carpas y focos como formas geométricas limpias). Puede aparecer El Domador (presentador: frac rojo, chistera negra, bigote fino, bastón de mando) como contrapunto sensato.
- **Referencia obligatoria en TODAS las viñetas:** `public/brand/el-payaso.png`. Diseño bloqueado, **payaso urbano**: cara blanca, nariz roja redonda, rombos azules sobre los ojos, mejillas rojas, sonrisa socarrona, mechones naranjas rizados a los lados bajo un gorro beanie negro con banda azul, chaqueta bomber mostaza sobre camiseta blanca, pajarita roja de lunares blancos, vaqueros oscuros y zapatillas azules. Estilo ilustración editorial moderna (formas planas, colores vivos), **ni vintage ni tinta de cartel antiguo**.
- **3 viñetas**, PNG **1280x1024** en `public/images/comic-YYYY-MM-DD-N.png` (el build los pasa a `.jpg`; el JSON apunta al `.jpg`).
- **Bocadillos de 6 palabras o menos, en MAYÚSCULAS** (la caja mixta produjo erratas: «Puro» por «Pero»). Texto exacto entre comillas en el prompt. Si hace falta un cartel, que sea GRANDE, en mayúsculas y de 2–4 palabras.
- **Verificar cada viñeta con Read**: personaje idéntico a la referencia, texto sin erratas, composición legible. Si hay errata o el personaje deriva, regenerar esa viñeta con la referencia y el texto corregido. Nunca publicar una viñeta sin leerla.
- `altEs` describe las tres viñetas en orden, incluido el texto de los bocadillos.
- El cache-bust (`?v=` hash del archivo) lo añade `comicSrc()` en el build; no escribir versiones a mano.

## Cola de ideas

`COMIC_IDEAS.md` guarda la cola de anticonsejos. Cada ejecución toma **la primera idea sin usar**, la marca `✅ YYYY-MM-DD` y la desarrolla en 3 viñetas. Si la cola se agota, añadir 5 ideas nuevas al final antes de consumir.

## Cierre de la ejecución

- Autor de commit: `Economía Chanante <HubPunkMedia@gmail.com>`.
- **Sesión local (chat):** commits locales; el push lo autoriza el usuario diciendo «sube». Hasta entonces, nada sale del equipo.
- **Automatización cloud (viñeta):** mensaje de commit `comic: YYYY-MM-DD`. Tras pasar el build: `git pull --rebase origin main` (reintentar una vez si falla) y `git push origin main` con el PAT pegado en la UI de Automations. Solo se añaden el JSON del día, sus 3 PNG y sus 3 JPG, y la marca ✅ en `COMIC_IDEAS.md` (más 5 ideas nuevas al final si la cola se agotó).
- Si aparece el placeholder `__GITHUB_TOKEN__` en cualquier script o URL: **parar** y pedir al usuario que pegue el token real en la UI del servicio correspondiente. Nunca escribir secretos en el repo ni en el chat.