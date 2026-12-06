# Unidad 1 · Semana 3

## Laboratorio · Bootstrap 5

[Ver la página del curso](https://12focus21.github.io/programacion-aplicada-ii/unidad-01/semana-03/lab/curso.html) · [Ver la demo con CDN](https://12focus21.github.io/programacion-aplicada-ii/unidad-01/semana-03/lab/index.html)

- [`curso.html`](lab/curso.html) carga Bootstrap 5.3.9 desde archivos locales. Se puede abrir sin conexión; los horarios y cupos son ejemplos estáticos.
- [`index.html`](lab/index.html) muestra la carga del CSS de Bootstrap mediante jsDelivr. Necesita conexión para aplicar los estilos y usa `integrity` para comprobar el archivo descargado.

### Cómo estudiarlo

1. Cambia el ancho de la ventana: `col-md-6` y `col-lg-4` pasan de una a dos o tres tarjetas por fila, y `h-100` iguala su altura dentro de la fila.
2. Reduce el ancho de la ventana para ver cómo `table-responsive` permite desplazar la tabla sin ensanchar toda la página. Las etiquetas de los cupos tienen texto además de color.
3. Abre «Ver información del curso» y cierra el modal con `Esc`. `data-bs-target` apunta al ID del modal y `aria-labelledby` lo relaciona con su título.

La distribución local de [Bootstrap 5.3.9](https://github.com/twbs/bootstrap/releases/tag/v5.3.9) conserva sus archivos CSS y JavaScript, con sus mapas y avisos de licencia.

[Volver al índice](../../README.md)
