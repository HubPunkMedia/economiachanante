# DAILY.md — Bloque diario de Economía Chanante

Cada ejecución diaria crea **un** archivo `src/content/daily/YYYY-MM-DD.json` (fecha del día en Madrid). Español únicamente.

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

- **Escenario fijo: el Gran Circo de la Economía.** Pista, gradas, carpas, focos. Puede aparecer El Domador (presentador: frac rojo, chistera negra, bigote fino, bastón de mando) como contrapunto sensato.
- **Referencia obligatoria en TODAS las viñetas:** `public/brand/el-payaso.png`. Diseño bloqueado: payaso de cara blanca, nariz roja redonda, bombín negro con cinta azul, mechones naranjas rizados a los lados, rombos azules sobre los ojos, mejillas rojas, sonrisa socarrona, chaqueta mostaza, pajarita roja de lunares blancos, botones azules. Estilo cartel de circo vintage, tinta y colores planos.
- **3 viñetas**, PNG **1280x1024** en `public/images/comic-YYYY-MM-DD-N.png` (el build los pasa a `.jpg`; el JSON apunta al `.jpg`).
- **Bocadillos de 6 palabras o menos, en MAYÚSCULAS** (la caja mixta produjo erratas: «Puro» por «Pero»). Texto exacto entre comillas en el prompt. Si hace falta un cartel, que sea GRANDE, en mayúsculas y de 2–4 palabras.
- **Verificar cada viñeta con Read**: personaje idéntico a la referencia, texto sin erratas, composición legible. Si hay errata o el personaje deriva, regenerar esa viñeta con la referencia y el texto corregido. Nunca publicar una viñeta sin leerla.
- `altEs` describe las tres viñetas en orden, incluido el texto de los bocadillos.
- El cache-bust (`?v=` hash del archivo) lo añade `comicSrc()` en el build; no escribir versiones a mano.

## Cola de ideas

`COMIC_IDEAS.md` guarda la cola de anticonsejos. Cada ejecución toma **la primera idea sin usar**, la marca `✅ YYYY-MM-DD` y la desarrolla en 3 viñetas. Si la cola se agota, añadir 5 ideas nuevas al final antes de consumir.

## Cierre de la ejecución

- Commit local con autor `Economía Chanante <HubPunkMedia@gmail.com>`.
- **Nunca push**: el usuario autoriza con «sube».
- Placeholder `__GITHUB_TOKEN__` → parar y pedir pegado en la UI del servicio. Secretos nunca en repo ni chat.