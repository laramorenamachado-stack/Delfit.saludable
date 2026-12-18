# Ajuste 1: fotos completas, tarjetas interactivas e ingredientes

Modifica la app actual. Mantén sin cambios el hero, la paleta, las tipografías, las diez secciones y su orden, las reglas de contenido y la lógica del armado del pedido. Aplica solo estos cambios.

1. Fotos completas. Ninguna foto de producto se recorta. Cada foto se ve entera con su proporción original: la imagen ocupa el ancho de la tarjeta con alto automático, object-fit contain y bordes redondeados. El espacio de una foto pendiente usa proporción 3 a 4 con la etiqueta [COMPLETAR] foto del producto. Al tocar una foto, se abre ampliada sobre el resto de la página, con un botón de cierre de 44 px, cierre con la tecla Escape y al tocar fuera, y el foco vuelve a la foto.
2. Productos más interactivos y premium.
    - En celular, los productos van en un carrusel horizontal con scroll-snap. Cada tarjeta ocupa cerca del 85 % del ancho para que asome la siguiente, y hay puntos indicadores. En pantalla grande, una grilla de hasta tres columnas.
    - Cada tarjeta tiene un selector de cantidad con menos y más, de 44 px como mínimo, que comparte el mismo estado que el armado del pedido.
    - Cuando hay al menos un producto elegido, aparece una barra fija abajo con la cantidad de productos, el total y el botón "Ver mi pedido", que baja a la sección del pedido. La barra se oculta cuando esa sección está a la vista. Es un acceso contextual y no cuenta entre los tres botones principales.
    - Movimiento sutil: las secciones y las tarjetas aparecen con un fundido y un leve desplazamiento al entrar en pantalla, el total se anima al cambiar y los botones tienen estados claros de presión y de foco. Todo se desactiva con prefers-reduced-motion. Hazlo con CSS y IntersectionObserver, sin librerías de animación.
    - Aspecto premium: más aire entre los elementos, sombras suaves, bordes finos y jerarquía clara. No agregues colores nuevos.
3. Ingredientes y composición en un panel de ver más. Cada tarjeta tiene un botón "Ver ingredientes y composición", con aria-expanded y aria-controls. Al tocarlo se despliega con una animación de altura un panel con dos pestañas, Ingredientes e Información nutricional. Las pestañas siguen el patrón accesible con role tablist, tab y tabpanel y navegación con las flechas. El panel arranca cerrado.
    - Pestaña Ingredientes: la lista en el orden del rotulado. Cada ingrediente lleva su nombre y una descripción de una línea que dice qué es y qué función cumple en la receta. Las descripciones no mencionan beneficios de salud ni efectos en el cuerpo. Debajo va el recuadro de alérgenos.
    - Pestaña Información nutricional: una tabla con la porción, la cantidad por porción y el % VD, con la nota al pie copiada tal cual. La tabla muestra solo los valores del rotulado. No los uses para afirmaciones como alto en proteínas y no resaltes ninguna fila.
4. Los datos de cada producto viven en la constante PRODUCTOS, en los campos porcion, ingredientes (con nombre y descripcion), alergenos y nutricion. La interfaz los lee desde ahí. Así completo cada producto en un solo lugar.
5. Productos 2 a 5. Usan el mismo panel con la misma estructura. En los waffles, la porción es un waffle ([COMPLETAR peso]). Ingredientes con descripción, alérgenos y tabla nutricional van como [COMPLETAR], con las filas de la tabla visibles y vacías. No uses los datos de la barra en otro producto.
6. No cambies nada más. Al terminar, resume en tres líneas lo que cambiaste.

## Datos del producto 1

Barritas proteicas sabor maní y chocolate. Los valores están copiados del rotulado. Porción: 54 g (1 unidad).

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

Nota al pie del rotulado: (*) % Valores Diarios con base en una dieta de 2000 kcal u 8400 kJ. Sus valores diarios pueden ser mayores o menores dependiendo de sus necesidades energéticas.

Ingredientes en el orden del rotulado, cada uno con su descripción:

1. Proteína en polvo: ingrediente en polvo que se mezcla con el resto de la masa. [COMPLETAR tipo y origen]
2. Claras de huevo: parte transparente del huevo. Une la masa y le da estructura.
3. Maní: fruto seco. Da sabor y textura.
4. Harina de avena: avena molida fina. Da cuerpo a la masa.
5. Avena: cereal en copos. Da textura y sabor.
6. Chocolate semiamargo: chocolate de sabor intenso y menos dulce que el chocolate con leche.
7. Semillas de lino: semillas pequeñas de sabor suave. Dan textura.
8. Stevia: edulcorante de origen vegetal. Da dulzor.
9. Esencia de vainilla: extracto aromático. Da perfume y sabor a vainilla.

Alérgenos: contiene huevo y maní, según los ingredientes del rotulado. [COMPLETAR validar el resto de los alérgenos, incluidos la proteína en polvo y el chocolate]
