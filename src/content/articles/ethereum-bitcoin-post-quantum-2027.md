---
title: 'Ethereum discute si se blinda en 2027, 2028 o 2029 y Bitcoin todavía no tiene fecha para lo cuántico'
description: 'Los desarrolladores de Ethereum cerraron noviembre con tres años objetivo distintos para su transición post-cuántica —2027, 2028 y 2029—, mientras las dos propuestas numeradas de Bitcoin (BIP-360 y BIP-361) siguen en borrador y sin parámetros de activación. Glassnode calcula que 7,12 millones de BTC, el 35,4 % de la oferta, están expuestos por claves públicas visibles.'
pubDate: 2026-12-17T07:10:00Z
category: cripto
image: /images/ethereum-bitcoin-post-quantum-2027.jpg
imageAlt: 'Ilustración editorial moderna: dos cadenas de bloques en forma de columnas planas una frente a otra; sobre una se cierne una cerradura gigante de coral y sobre la otra un reloj de arena ámbar, con una retícula azul de ordenador cuántico al fondo sobre papel cálido, sin texto.'
payaso: '¡Tranquilos! En Ethereum llevan un mes discutiendo si el apocalipsis llega en 2027, 2028 o 2029, y en Bitcoin han decidido que sea cuando el público lo pida. Yo ya tengo reservada la silla para el fin del mundo: la entrada incluye palomitas, y la firma post-cuántica se cobra aparte.'
sources:
  - title: 'PostQuantum · Ethereum Argues Over 2027, 2028 or 2029 While Bitcoin Has No Post-Quantum Date'
    url: 'https://postquantum.com/security-pqc/ethereum-bitcoin-post-quantum-deadlines/'
  - title: 'ethereum.org · Preparing Ethereum for quantum computers'
    url: 'https://ethereum.org/roadmap/security/quantum-resistance/'
  - title: 'The Defiant · Ethereum Foundation Backs 2027 Post-Quantum Security Goal'
    url: 'https://thedefiant.io/news/blockchains/ethereum-foundation-backs-2027-post-quantum-security-goal'
draft: false
---

Las criptomonedas tienen un problema que no se arregla con una gráfica en verde: sus firmas criptográficas se diseñaron para resistir a los ordenadores actuales, no a un futuro ordenador cuántico. Mientras ese aparato no exista, la industria hace lo que mejor se le da: negociar el calendario. Ethereum cerró noviembre con tres años objetivo distintos para su transición post-cuántica —2027, 2028 y 2029—, según el recuento publicado el 1 de diciembre por PostQuantum. Bitcoin no tiene fecha: sus dos propuestas numeradas, BIP-360 y BIP-361, siguen en borrador y ninguna incluye parámetros de activación.

El contraste tiene guasa. La red que presume de gobernanza abierta discute si apagar el fuego en 2027 o en 2029; la que presume de inmutabilidad todavía no ha elegido ni el esquema de firma. En el Gran Circo de la Economía, el número se titula «cambiar la cerradura antes de que exista la llave».

## Tres años objetivo y ninguna fecha aprobada

El 7 de septiembre, el cluster de protocolo de la Ethereum Foundation fijó diciembre de 2029 como plazo para una capa base resistente a ataques cuánticos, con revisión externa en enero de 2027. El 3 de noviembre, en Devcon 8 en Mumbai, Justin Drake habló de completar «la transición post-cuántica y post-IA completa» en diciembre de 2028 y dio 24 meses para publicar las tres actualizaciones posteriores a Glamsterdam.

Potuz escribió el 9 de noviembre que había camino viable para un fork post-cuántico en 2027 y dejó una frase que resume el ambiente: «Las blockchains descentralizadas no deberían decidir su rumbo a partir de rumores». El 11 de noviembre, Ethlabs —creado en junio por cinco antiguos investigadores de la Fundación— presentó pqai27, con 2027 como año para ser «post-cuánticos y, plausiblemente, post-IA». El 15 de noviembre, Mike Neuder respondió que la prisa por ser post-cuántico es prematura, pero la prisa por ser post-IA es «una necesidad absoluta», y propuso comprometerse con 2028 sin fijar el esquema de firma. Tres fechas y cero calendario aprobado.

## El precio de las firmas gordas

Las firmas post-cuánticas ocupan mucho más que los 64 bytes de una Schnorr de Bitcoin. Según Coinbase, las SHRINCS van de 548 a 4.619 bytes; un borrador de noviembre usa ML-DSA-65, con firma de 3.309 bytes y clave pública de 1.952. En Ethereum, Potuz estimó atestaciones de 1,2 a 2 kB cada una —unas 30.000 a los tres segundos de cada slot— y una prueba agregada de 300 kB o más, con entre dos y tres segundos de un slot de 12 para la recursión final.

A eso se suma la gestión de claves: reutilizar el contador de una firma SHRINCS permite falsificar firmas, y un validador de Ethereum que firma dos veces con la misma clave en la misma época puede comprometerla.

## Bitcoin: dos borradores y ningún reloj

BIP-360 propone un soft fork que añade una salida Pay-to-Merkle-Root, parecida a Taproot pero sin gasto por ruta de clave. Protege frente a claves expuestas mucho tiempo, no frente a claves reveladas mientras una transacción espera confirmación, y no añade firmas post-cuánticas. Recibió número el 18 de diciembre de 2024, se fusionó en el repositorio en febrero de 2026 y no contiene despliegue ni parámetros de activación. BIP-361 propone fases: unos tres años después de activarse, las monedas solo podrían moverse a scripts post-cuánticos; dos años más tarde, ECDSA y Schnorr solo se aceptarían mediante protocolos de rescate. Es informativa, el esquema de firma figura como «por determinar» y no existe rescate conocido para las salidas antiguas pay-to-public-key, para las que se respalda la propuesta Hourglass.

El 1 de diciembre, Fireblocks publicó PQB, un formato abierto para bloquear bitcoin en una salida resistente a ataques cuánticos. PQB usa la técnica Binohash de Robin Linus y el esquema Quantum-Safe Bitcoin de Avihu Levy, cuesta unos 3 dólares de trabajo de GPU por gasto frente a los 59 del mejor esquema anterior y, por ahora, solo entra en bloques vía mineros que aceptan transacciones no estándar, como Slipstream de MARA. Se lanzó sin auditoría independiente.

## La cifra que no discute con nadie: 35,4 %

Glassnode contó 7,12 millones de BTC, el 35,4 % de la oferta emitida, detrás de claves públicas ya visibles en la cadena a 10 de noviembre. Un 25,8 % estaba expuesto por reutilización de direcciones —unos 5,2 millones de BTC— y un 11,6 % en exchanges —unos 2,3 millones—. ChainQuery llegó a 7.223.596 BTC, el 35,9 %, el 29 de noviembre. La Fundación Ethereum calcula su exposición inactiva en torno al 0,1 % del ETH frente a cerca del 5 % del bitcoin en formatos antiguos.

¿Cuánto falta para que importe? Los investigadores de Google Quantum AI estimaron en marzo que una máquina superconductora podría romper una clave de secp256k1 en 18–23 minutos, o unos 9 si está cebada, con 1.200–1.450 cúbits lógicos y menos de 500.000 físicos con tasa de error de 10⁻³. En Bitcoin habría alrededor de un 41 % de probabilidad de derivar la clave antes de que se confirme un bloque; en los slots de 12 segundos de Ethereum, ninguna posibilidad práctica. La Fundación sitúa las hojas de ruta de ingeniería de un ordenador cuántico relevante a principios o mediados de la década de 2030, después de sus fechas.

## El circo de los plazos

El susto tiene también pata de inteligencia artificial. El 23 de noviembre, la Fundación publicó PQAI #0, donde Kev Wedderburn calificó la IA de «riesgo más urgente» que los ordenadores cuánticos. La fecha de 2027 de Ethlabs nació antes de las pruebas matemáticas de Anthropic del 30 de noviembre, que el CIRG describió como de alcance «galáctico» y sin mejora práctica. Mientras tanto, Glamsterdam se activó en la red de pruebas Hoodi el 15 de diciembre, sin fecha para la red principal. El calendario se negocia en las llamadas de desarrolladores, no en la física.

Para el poseedor, la moraleja es sencilla: quien controle sus claves puede mover monedas a direcciones nuevas cuyas claves nunca hayan aparecido en la cadena, sin esperar ningún fork. Quien venda hoy una cartera «cuántico-segura», mientras las propuestas siguen sin fecha, vende el humo de la función del año que viene. Ethereum discute 2027, 2028 o 2029; Bitcoin contesta que no hay fecha; y el público, como siempre en el Gran Circo de la Economía, descubre que el fin del mundo también tiene taquilla. El cartel ya está impreso; la fecha de estreno, en revisión.
