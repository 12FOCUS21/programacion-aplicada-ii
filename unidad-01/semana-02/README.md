# Unidad 1 · Semana 2

## Ejemplo del profesor · HTML y selectores CSS

[Ver en la web](https://12focus21.github.io/programacion-aplicada-ii/unidad-01/semana-02/profesor/) · [Código HTML](profesor/index.html) · [CSS comentado](profesor/style.css)

Las páginas `index.html`, `historia.html` y `registro.html` comparten `style.css`.

### Cómo estudiarlo

1. Localiza un selector en el CSS y busca los elementos con los que coincide en el HTML.
2. Cambia una propiedad, guarda el archivo y observa el resultado en el navegador.
3. Compara `h2` con `h2, h3, h4`: para `h2`, el color de la segunda regla gana por aparecer después con igual especificidad.
4. Compara `h1` con `.titulo`: la clase tiene mayor especificidad. Pero `h1:hover` tiene especificidad `(0,1,1)`, superior a `(0,1,0)` de `.titulo`: al pasar el puntero, el título cambia a rojo.
5. Distingue `main > h1` (hijo directo) de `p + img` (imagen que es el siguiente elemento hermano de un párrafo).

### Adaptaciones de esta copia

- Comentarios explicativos de cada propiedad CSS.
- Fondo rojo degradado compartido por las tres páginas, en lugar del fondo sólido original.
- Metaetiqueta de viewport para dispositivos móviles.
- Formularios solo demostrativos: no envían datos ni ejecutan PHP en GitHub Pages.

[Volver al índice](../../README.md)
