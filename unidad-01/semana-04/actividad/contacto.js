const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const producto = document.getElementById('producto');
const mensaje = document.getElementById('mensaje');
const boton = document.getElementById('simular');
const ventana = document.getElementById('modalRegistro');
const vistaCorreo = document.getElementById('vistaCorreo');
const vistaMensaje = document.getElementById('vistaMensaje');
const vistaConsulta = document.getElementById('vistaConsulta');

// Los enlaces del catálogo pueden dejar seleccionado un producto del listado.
const elegido = new URLSearchParams(window.location.search).get('producto');
if (Array.from(producto.options).some(opcion => opcion.value === elegido)) {
    producto.value = elegido;
}

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    // textContent muestra los datos como texto. No se envían ni se guardan.
    const accesorio = producto.selectedOptions[0].textContent;
    vistaCorreo.textContent = correo.value;
    vistaMensaje.textContent = `Hola, ${nombre.value.trim()}. Gracias por tu interés en ${accesorio}.`;
    const consulta = mensaje.value.trim();
    vistaConsulta.hidden = !consulta;
    vistaConsulta.textContent = consulta ? `Tu consulta: ${consulta}` : '';
    bootstrap.Modal.getOrCreateInstance(ventana).show();
});

ventana.addEventListener('hidden.bs.modal', function () {
    vistaCorreo.textContent = '';
    vistaMensaje.textContent = '';
    vistaConsulta.textContent = '';
    boton.focus();
});

boton.disabled = false;
