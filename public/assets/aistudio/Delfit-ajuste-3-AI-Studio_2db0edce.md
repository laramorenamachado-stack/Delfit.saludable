# Ajuste 3: tarjetas con botones en formato Nutlu, 3 productos por fila en computadora, texto del hero y colores del hero invertidos

Modifica la app actual. Aplica solo estos cambios. Mantén la tipografía, la paleta, el logo, la animación del título, el armado del pedido, el mensaje de WhatsApp, la hoja de "Ver más" con el rotulado y todo lo que no se menciona acá.

## 1. Eliminar una sección completa

Elimina la sección que empieza con el título "Cuando buscás algo para comer entre horas, querés saber qué elegís". Borra todo su contenido:

- El título y el recuadro [COMPLETAR] que tiene debajo.
- Las tres tarjetas "Tu dolor real al elegir snacks", "En tus propias palabras" y "Qué te impulsa a comprar y qué te frena".
- La línea divisoria y el enlace "Mirá los cinco productos →".

Quita también cualquier entrada del menú o enlace interno que apunte a esa sección. El resto de la página sigue en el mismo orden.

## 2. Tarjetas de producto en formato Nutlu

Cambia solo la forma de la tarjeta y de los botones. Los colores y las tipografías siguen siendo los actuales.

Tarjeta:

- Bordes muy redondeados (28 px), sombra suave y fondo claro (Crema lima).
- La foto va arriba, entera y sin recorte (object-fit contain), centrada sobre un recuadro redondeado en color Menta, con proporción cuadrada.
- Debajo de la foto, con un margen interno de 20 a 24 px, van el título en negrita grande y el precio en negrita más grande todavía, en Verde bosque.
- No hay nada más en la tarjeta. Sin selector de cantidad, sin precio por mayor, sin descripciones.

Botón Pedir:

- Es el único botón de acción de la tarjeta.
- Forma de píldora (bordes completamente redondeados), ocupa todo el ancho de la tarjeta, 56 px de alto en celular y 52 px en computadora, texto en negrita, sin ícono.
- Fondo Verde bosque y texto Crema lima.
- Al tocarlo suma 1 unidad de ese producto al pedido. El texto cambia a "Agregado" durante 1,5 segundos y vuelve a "Pedir". La barra fija "Ver mi pedido" actualiza la cantidad y el total. Anuncia el cambio con una región aria-live polite.
- aria-label con el nombre del producto, por ejemplo "Pedir Barritas proteicas sabor maní y chocolate".
- Con prefers-reduced-motion cambia el texto sin animación.

Como la tarjeta ya no tiene selector de cantidad, el resumen del pedido (la hoja que abre "Ver mi pedido" y la sección Armar mi pedido) muestra cada producto con su selector de cantidad con menos y más, y la opción de quitarlo. Si ya lo tiene, déjalo como está. Todos los controles miden al menos 44 px.

Botón Ver más:

- Va en la esquina inferior derecha de la tarjeta, debajo del botón Pedir y alineado a la derecha.
- Botón de contorno, con borde de 2 px en Verde bosque, texto Verde bosque, forma de píldora, al menos 44 px de alto, con una flecha pequeña hacia abajo.
- Abre la hoja con el rotulado (INFORMACIÓN NUTRICIONAL e INGREDIENTES) que ya existe. Esa hoja no cambia. aria-haspopup dialog.

## 3. Cuántos productos se ven a la vez

- Celular (menos de 768 px): un producto por pantalla. Mantén el comportamiento actual: cada producto ocupa la pantalla completa y se desliza hacia abajo con el indicador de posición y la ayuda "Desliza". La tarjeta se ajusta al alto disponible con 16 px de margen, y la foto se achica para que el título, el precio y los dos botones entren sin cortarse, incluso en una pantalla de 640 px de alto.
- Tablet (de 768 a 1023 px): dos tarjetas por fila.
- Computadora (1024 px o más): tres tarjetas por fila, con 24 a 32 px entre ellas, dentro de un contenedor centrado de hasta 1200 px. Los 5 productos quedan en dos filas, 3 arriba y 2 abajo, y la fila de 2 va centrada. En computadora y tablet cada tarjeta tiene su altura natural. Sin scroll-snap, sin pantalla completa, sin indicador de posición y sin la ayuda "Desliza".
- Título de la sección arriba, alineado a la izquierda como en la referencia, con una línea corta de acento debajo en color Lima.

## 4. Texto del hero

Reemplaza la frase de apoyo del hero, la que empieza con "Barritas proteicas sabor maní y chocolate", por exactamente este texto y borra todo lo que sigue después:

Barritas proteicas sabor maní y chocolate, waffles de vainilla, de avena y banana y salados

## 5. Colores del primer bloque invertidos

Solo en la primera sección (el hero), intercambia estos dos colores:

- El fondo del hero pasa a ser el color que hoy tiene el título DEL, FIT y SALUDABLE (Verde bosque #1F3F0A).
- El título DEL, FIT y SALUDABLE pasa a tener el color que hoy es el fondo del hero. Usa exactamente ese tono claro, sin cambiarlo.

Para mantener la lectura sobre el fondo oscuro:

- La frase de apoyo del hero va en el mismo color claro del título.
- Los botones del hero conservan su forma. El principal queda en Lima con texto Verde bosque. Si hay un botón secundario, va con borde y texto del color claro del título.
- Si el logo pierde contraste con el fondo nuevo, agrégale un borde de 2 px del color claro del título.
- Todos los pares de texto y fondo cumplen 4,5 a 1 de contraste.
- La animación del título sigue igual.

No cambies los colores de ninguna otra sección.

## 6. Cierre

No cambies nada más. Al terminar, resume en tres líneas lo que cambiaste.
