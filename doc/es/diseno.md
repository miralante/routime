# Diseño — Routime

> Cómo son las pantallas de Routime y por qué. Los principios están en [`spec.md`](spec.md); para quién se diseña
> y las 13 reglas de interfaz, en [`accesibilidad.md`](accesibilidad.md); qué hace la app, en
> [`producto.md`](producto.md).
>
> 🌐 **Other language:** [English](../en/design.md)

<!-- suite:design:begin -->
## C. Diseño común de la suite

Este bloque es el mismo en todas las apps y está bloqueado: se cambia en
`apptonomia/doc/templates/doc/es/diseno.md` y se replica.

### C.1 Cada pantalla

1. **Una acción principal por pantalla.** Un solo botón destaca; los demás son secundarios.
2. **El botón dice lo que hace.** "Ver en la vida real", no "Siguiente". La pantalla a la que lleva cumple
   lo que promete.
3. **Las mismas piezas, en el mismo orden**: cabecera, instrucción, cuerpo, barra de botones y pie. Cada
   pieza tiene una sola definición compartida; ninguna app la vuelve a escribir.
4. **Todo el contenido cabe.** Nada se corta ni hay desplazamiento lateral a 320, 375, 768 y 1280 px.
5. **La explicación va antes que la práctica**, arriba en el móvil. Una pantalla explica o pide hacer algo, y
   se nota cuál de las dos es.
6. **Nada aparece ni desaparece por sorpresa.** Sin carruseles que avancen solos ni ventanas que
   interrumpan.

### C.2 Cabecera, título y tarjeta

- La cabecera y el pie son componentes compartidos. La cabecera es compacta para dejar el sitio a la
  actividad: marca, título, estrellas y engranaje.
- El idioma, los ajustes de lectura y el borrado de datos están en el cajón del engranaje.
- El título de una página es el nombre de su tarjeta en el menú, y su icono es el de esa tarjeta. La
  persona ve lo mismo antes y después de pulsar.
- "Menú" y "Salir" llevan siempre un nivel hacia arriba.

### C.3 Color, letra y tamaño

- **Nunca un color literal si hay una variable.** Es lo que hace que funcionen los tres temas: claro (por
  defecto), oscuro y alto contraste. Si el fondo cambia con el tema, el texto de encima también sale de una
  variable.
- Cada app tiene su **color de acento**, declarado en su `brand.css`. El aspecto común sale de las variables
  `--suite-*`.
- Dos letras, servidas desde la propia app: **Atkinson Hyperlegible** para leer y **Nunito** para títulos.
  No se añade una tercera.
- La persona puede cambiar el tamaño del texto. Ninguna pantalla se rompe con el tamaño mayor.

### C.4 Movimiento, sonido y respuesta

- Una animación cada vez, lenta (300 ms o más), sin destellos. Se apaga con `prefers-reduced-motion`.
- Acierto, pista y error se distinguen por forma, icono y texto, además del color.
- El ánimo usa un color cálido, nunca un rojo agresivo.
- La celebración aparece dentro de la página, no la tapa, no tiene reloj y ofrece seguir o salir.

### C.5 Cómo se comprueba

Una pantalla que no se ha abierto en el navegador no está comprobada. Los controles del código no ven un
botón invisible.

1. Abrir la pantalla y recorrerla en los tres temas y a 320, 375, 768 y 1280 px.
2. `npm run lint` y `npm run test:ui`.
3. Desde `apptonomia/`, `npm run test:contrast`.

El detalle de las piezas compartidas está en `apptonomia/doc/es/bloques-compartidos.md`; el orden de cada
tipo de página, en `apptonomia/doc/es/estructura-de-pagina.md`; la navegación, en
`apptonomia/doc/es/flujo-navegacion.md`.
<!-- suite:design:end -->

## 1. Explicación y práctica en la misma pantalla

Cada pantalla explica o pide hacer algo, y se nota cuál de las dos es:

- **La explicación** se lee y se mira. No se responde ni se puntúa.
- **La práctica** se toca: arrastrar, colocar, ordenar o elegir. Cada intento recibe ✓ o ✗.

En escritorio van juntas: la explicación a la izquierda y la práctica a la derecha. En móvil se apilan, con la explicación
primero. La práctica nunca aparece antes que su explicación.

Se aplica en las 25 actividades que tienen pantalla de inicio o explicación. *En la calle* y *Círculo de confianza* usan
la opción `pairedStart` del motor compartido; el resto, `App.utils.pairStart`. Cuando el inicio es un menú, la instrucción
queda a la izquierda y las opciones se ocultan al jugar. En las de tarjetas y cuestionario, las tarjetas quedan a la
izquierda y la prueba a la derecha.

**Ancho de una actividad.** Una pantalla de actividad es una columna centrada de
760 px como máximo (cabecera, progreso, tarjeta y botones), con margen a los lados
en el ordenador. En el móvil usa todo el ancho. La tarjeta mide lo que mide su
contenido.

## 2. Tipografía y tema

El texto base es de 20 px. El tema claro es el de partida, y hay tema oscuro y de alto contraste en el cajón del engranaje.

## 3. Sin voz

La app no lee los textos en voz alta y no tiene botones 🔊. El audio solo aparece cuando el contenido de la actividad es
sonido, como las melodías de `piano-keys`, y se decide caso por caso.

## 4. Una habilidad pura no lleva decorado

En una actividad de habilidad pura ([`producto.md`](producto.md) §4), el piano, la cuadrícula o las piezas ya son el
contexto. No se añade una escena alrededor.
