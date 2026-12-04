# Invitación de cumpleaños Minecraft

Proyecto estático en HTML, CSS y JavaScript. Al abrirlo, muestra una página a la vez y avanza con los botones, como una invitación digital:

1. Portada con datos, cuenta regresiva y accesos a cada apartado.
2. Confirmación con nombre, cantidad de personas, sí/no y mensaje para WhatsApp.
3. Fotos de la fiesta con selección local y área para el código QR.
4. Seis ideas de regalos con enlaces a Liverpool.
5. Cierre animado «¡Te esperamos!» con los personajes PNG.

## Apariencia

- `assets/backgrounds/fondo1.jfif`: paisaje nevado con aurora en la portada.
- `assets/backgrounds/fondo2.jfif`: pueblo navideño en confirmación, fotos y regalos.
- `assets/backgrounds/fondo3.jfif`: fondo del muñeco de nieve, usado en el cierre.
- `assets/characters/`: PNG sin fondo para animar los personajes sobre las escenas.

La portada conserva la composición de tres columnas del formato original: especificaciones a la izquierda, invitación al centro y botones de navegación a la derecha. En las páginas interiores hay botones para avanzar, regresar y volver a la portada.

Los paneles son claros y semitransparentes para dejar ver los fondos. Los colores más fuertes se reservan para títulos, botones y detalles clave. La disposición se ajusta para tabletas y celulares.

El HTML tiene comentarios al inicio de cada página. El CSS está dividido con títulos para la base, portada, botones, formularios, galería, regalos, cierre, animaciones y ajustes para tabletas y celulares.

## Datos y enlaces

Edita `settings.js` para ajustar el nombre, edad, fecha, horario, lugar, WhatsApp, URL pública y los seis productos/enlaces de Liverpool. Usa solo el WhatsApp de un adulto responsable, con código de país y solo dígitos. No publiques un número personal de un menor. El proyecto muestra solo la ciudad; comparte la ubicación exacta en privado con las personas invitadas.

### Imágenes de los juguetes

Copia cada imagen dentro de `assets/toys/`. Usa nombres sencillos como `lego.png`, `espada.png`, `creeper.png`, `steve.png`, `carrito.png` y `bloques.png`. En `settings.js`, cambia el `imagen: ''` del juguete por su ruta; por ejemplo: `imagen: 'assets/toys/lego.png'`. Al guardar, la tarjeta mostrará la foto y conservará el icono si todavía no encuentra la imagen.

## Abrir y publicar

- Para verla en tu computadora, abre `index.html` en un navegador.
- Para compartirla por Internet, publica la carpeta completa en un alojamiento de sitios estáticos. Añade después su dirección HTTPS en `urlPublica` dentro de `settings.js` para mostrar el QR.
- Al confirmar, se abre WhatsApp con un mensaje preparado; la persona invitada todavía debe pulsar **Enviar**.

## Fotos

Esta versión permite elegir imágenes y verlas en la página abierta en ese mismo dispositivo. Una invitación estática de HTML, CSS y JavaScript no puede guardar ni compartir los archivos entre celulares. Para tener una galería común se necesitaría conectar un servicio de almacenamiento o agregar un servidor.

Los datos de fecha, horario, lugar general, edad, juegos y comida se conservaron del borrador anterior; revísalos antes de compartir la invitación.


