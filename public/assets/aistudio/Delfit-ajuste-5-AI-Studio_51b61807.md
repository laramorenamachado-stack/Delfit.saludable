# Ajuste 5: fotos 4:5 y todas las tarjetas del mismo tamaño

Modifica la app actual. Esto reemplaza lo que dice el ajuste anterior sobre la foto (el punto de la foto con alto automático y proporción original). Aplica solo este cambio y no toques nada más. El movimiento del título del ajuste anterior se mantiene.

## 1. Foto en proporción 4:5

- La foto va en la parte superior de la tarjeta, pegada al borde de arriba y a los dos costados, sin margen ni recuadro de color alrededor. Las esquinas de arriba quedan redondeadas igual que la tarjeta (28 px, overflow hidden).
- El contenedor de la foto tiene aspect-ratio 4 / 5 y ancho del 100 % de la tarjeta.
- La imagen llena todo el contenedor: width 100 %, height 100 %, object-fit cover, object-position center. No quedan franjas vacías de color a los lados ni arriba ni abajo.
- Es la misma proporción en celular, tablet y computadora, y para los 5 productos.
- El indicador "1 de 5" va sobre la esquina superior derecha de la foto, con fondo Verde bosque y texto claro.

## 2. Todas las tarjetas miden lo mismo

- Todas las tarjetas tienen el mismo ancho y el mismo alto, tanto en la misma fila como entre filas.
- Computadora: tres por fila. La segunda fila tiene 2 tarjetas centradas, con el mismo ancho exacto que las de la primera fila. Usa un contenedor flex con wrap y justify center, y cada tarjeta con un ancho de calc((100 % - 2 veces el espacio entre tarjetas) / 3).
- El título reserva siempre el espacio de 2 líneas (min-height de 2 líneas), aunque el nombre ocupe una sola. El precio, el botón Pedir y el botón Ver más quedan en la misma posición en todas las tarjetas.
- Tablet: dos por fila con la misma regla. Celular: una por pantalla, todas con el mismo alto de tarjeta.
- En celular, cada producto mantiene un alto mínimo de 100svh y la tarjeta va centrada verticalmente dentro de esa pantalla, con 16 px de margen a cada lado. Con la foto 4:5, la tarjeta entra completa en una pantalla de celular común. En pantallas de menos de 700 px de alto la página se desliza para ver los botones, sin achicar ni recortar la foto.

## 3. Cierre

Al terminar, resume en dos líneas lo que cambiaste.
