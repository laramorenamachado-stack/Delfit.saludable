# Ajuste 2: sin información legal, productos a pantalla completa, rotulado en "Ver más", título animado y paleta nueva

Modifica la app actual. Mantén sin cambios el armado del pedido, el mensaje de WhatsApp, el selector de cantidad, la barra fija con el total, el contenido de las secciones y las reglas de texto (sin afirmaciones de salud ni nutricionales en los textos que escribes tú). Aplica solo estos cambios.

## 1. Quitar la información legal

Elimina de la página toda información y todo marcador legal:

- La sección Pie legal.
- Los enlaces a política de privacidad, términos de venta y aviso legal.
- Los datos del responsable y los datos de habilitación o registro.
- El aviso de que el contenido es informativo y no reemplaza una consulta.
- La línea bajo el botón de WhatsApp que explica que el formulario solo arma el mensaje.
- La política de cambios y devoluciones.
- Todos los marcadores [COMPLETAR validar contra el rotulado].

El pie queda simple: el logo, un enlace a Instagram con [COMPLETAR] y un enlace a WhatsApp. Las preguntas frecuentes no tratan temas legales, de cambios ni de devoluciones. Hablan solo de los productos y de cómo pedir, con [COMPLETAR] donde falte mi respuesta.

## 2. Tarjetas simples

En cada producto se ve solo esto:

- La foto entera, sin recorte.
- El título.
- El precio.
- El selector de cantidad con menos y más.
- El botón "Ver más".

Quita de la tarjeta la presentación, la conservación, el vencimiento, las descripciones, los alérgenos y las etiquetas [COMPLETAR] que no sean la del precio o la de una foto pendiente. Todo lo demás va dentro de "Ver más".

## 3. "Ver más" muestra el rotulado, con el texto original

El botón "Ver más" abre una hoja que sube desde abajo en celular y una ventana centrada en pantalla grande. Tiene role dialog, aria-modal, el nombre del producto como título, un botón de cierre de 44 px, cierre con Escape y al tocar fuera, foco atrapado dentro y foco devuelto al botón al cerrar.

El contenido es el rotulado del producto, copiado tal cual, sin ninguna palabra de más. No hay pestañas, descripciones de ingredientes, recuadro de alérgenos ni aclaraciones. El orden es primero INFORMACIÓN NUTRICIONAL y después INGREDIENTES, como en la etiqueta. Los datos viven en la constante PRODUCTOS. Si un dato es null, no se muestra. En los productos 2 a 5, INFORMACIÓN NUTRICIONAL e INGREDIENTES muestran [COMPLETAR]. No uses los datos de la barra en otro producto.

Datos del producto 1, Barritas proteicas sabor maní y chocolate:

Porción: 54 g (1 unidad)

| Información nutricional | Cantidad por porción | % VD (*) |
| --- | --- | --- |
| Valor energético | 193 kcal (806 kJ) | 10 % |
| Carbohidratos | 11,5 g | 4 % |
| Azúcares totales | 4,1 g | – |
| Azúcares añadidos | 2,3 g | – |
| Proteínas | 20,3 g | 27 % |
| Grasas totales | 7,1 g | 13 % |
| Grasas saturadas | 2,6 g | 12 % |
| Grasas trans | 0 g | – |
| Fibra alimentaria | 1,8 g | 7 % |
| Sodio | 53 mg | 2 % |

(*) % Valores Diarios con base en una dieta de 2000 kcal y 8400 kJ. Sus valores diarios pueden ser mayores o menores dependiendo de sus necesidades energéticas.

INGREDIENTES

Proteína en polvo, claras de huevo, maní, harina de avena, avena, chocolate semiamargo, semillas de lino, stevia y esencia de vainilla.

No resaltes ninguna fila de la tabla.

## 4. Cada producto ocupa la pantalla completa y se desliza hacia abajo

Reemplaza el carrusel horizontal por pantallas verticales.

- Cada producto es una pantalla de alto 100svh en celular, que se desplaza hacia abajo. Usa scroll-snap-align start en cada producto y scroll-snap-type y proximity en la página, para que el resto de las secciones se desplacen con normalidad.
- La foto ocupa el espacio disponible sin recortarse (object-fit contain), con el título, el precio, el selector y el botón "Ver más" debajo. Todo entra en una pantalla de celular sin cortarse.
- Un pequeño indicador fijo a un costado muestra la posición, por ejemplo 1 de 5.
- En el primer producto aparece la ayuda "Desliza" con una flecha. Desaparece cuando la persona empieza a desplazarse.
- El título de la sección va en una franja corta antes del primer producto. El segundo botón "Armar mi pedido" va debajo del último producto.
- En pantalla grande, cada producto sigue ocupando el alto de la pantalla, con la foto a un lado y los datos al otro.
- Elimina el carrusel horizontal, los puntos indicadores y la foto ampliable.

## 5. Título del hero dinámico

Anima las tres líneas del hero, DEL, FIT y SALUDABLE, con este movimiento:

- Al cargar, DEL entra desde fuera del margen izquierdo, FIT desde fuera del margen derecho y SALUDABLE desde el izquierdo. Cada línea frena en su posición original, con un pequeño retraso entre una y otra.
- Después, en bucle, cada línea se desliza hacia su lado hasta salir en parte del margen de la pantalla y vuelve a su posición original. DEL va a la izquierda, FIT a la derecha y SALUDABLE a la izquierda. El ciclo dura cerca de 8 segundos, con una pausa de 3 segundos con todo centrado, y las líneas se mueven una tras otra.
- Movimiento suave, con easing de entrada y salida.
- Usa CSS puro con transform y evita que aparezca scroll horizontal (overflow-x clip en el hero).
- Con prefers-reduced-motion el título queda quieto en su posición original.
- Mantén el aria-label del h1 con el texto "Delfit Saludable".

## 6. Paleta nueva

Reemplaza toda la paleta anterior por esta. Elimina el oliva, el crema, el dorado, la terracota y el verde de WhatsApp.

| Nombre | Hex | Uso |
| --- | --- | --- |
| Verde bosque | #1F3F0A | Texto principal, títulos, paneles oscuros y el botón Enviar por WhatsApp |
| Crema lima | #E6FAC8 | Fondo de las pantallas de producto y de las tarjetas. Texto sobre verde bosque |
| Menta | #BDEBB1 | Fondos secundarios y acentos suaves |
| Lima | #9BC860 | Botón Armar mi pedido y detalles. Texto en verde bosque |
| Base | #F4FBE4 | Fondo general de la página |
| Musgo | #4F7A2B | Texto secundario y líneas sobre fondos claros |
| Error | #9B1C1C | Mensajes de error de los campos |

- Alterna fondos entre Base, Crema lima y Verde bosque. Sobre Verde bosque el texto va en Crema lima. La sección del pedido va como un panel oscuro con una tarjeta clara adentro.
- El botón Enviar por WhatsApp va en Verde bosque con texto Crema lima y el ícono de WhatsApp.
- El título del hero va en Verde bosque.
- Mantén el logo como está.
- Todos los pares de texto y fondo cumplen 4,5 a 1 de contraste.
- Copia de la referencia solo estos colores. No copies su nombre, textos, imágenes, logo ni composición.

## 7. Cierre

No cambies nada más. Al terminar, resume en tres líneas lo que cambiaste.
