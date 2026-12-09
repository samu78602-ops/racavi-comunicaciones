
// 1. CONFIGURACIÓN DEL NÚMERO DE CONTACTO OFICIAL
const NUMERO_WHATSAPP = '573113905250';
const NUMERO_VISIBLE = '+57 311 390 5250';

// 2. REFERENCIAS A LOS ELEMENTOS DE contacto.html (DOM)
// document.getElementById() busca en el HTML la etiqueta que tenga ese atributo "id".
const formulario = document.getElementById('formulario-whatsapp');
const botonEnviar = document.getElementById('boton-whatsapp');
const estadoMensaje = document.getElementById('estado-whatsapp');
const textoNumeroContacto = document.getElementById('numero-contacto');

// 3. FUNCIÓN PARA MOSTRAR MENSAJES DE ESTADO DEBAJO DEL BOTÓN
// Recibe dos parámetros: el texto a mostrar y si es una advertencia (true/false).
function mostrarEstado(texto, esAdvertencia = false) {
  // Si por algún motivo no existe el párrafo en el HTML, salimos sin generar error.
  if (!estadoMensaje) return;

  // Inserta el texto dentro de <p id="estado-whatsapp"> y le quita el atributo "hidden".
  estadoMensaje.textContent = texto;
  estadoMensaje.hidden = false;

  // Alterna la clase CSS "estado-advertencia" según sea un aviso normal o una alerta.
  estadoMensaje.classList.toggle('estado-advertencia', esAdvertencia);
}

// 4. INICIALIZACIÓN AL CARGAR LA PÁGINA
// Verificamos que el formulario y el botón existan antes de asignar eventos.
if (formulario && botonEnviar) {
  // Sincroniza el número visible en la lista de contacto de contacto.html.
  if (textoNumeroContacto) {
    textoNumeroContacto.textContent = NUMERO_VISIBLE;
  }

  // En contacto.html el botón arranca con "disabled" por seguridad si no hay JS;
  // aquí lo habilitamos porque JavaScript ya cargó correctamente.
  botonEnviar.disabled = false;

  // 5. EVENTO AL ENVIAR EL FORMULARIO ("submit")
  // Este bloque se ejecuta únicamente cuando el usuario llena los campos obligatorios
  // (required) y hace clic en el botón "Enviar por WhatsApp".
  formulario.addEventListener('submit', function (evento) {
    // Detiene el envío tradicional del navegador para evitar que la página se recargue.
    evento.preventDefault();

    // Validación de seguridad en caso de que el número esté vacío.
    if (!NUMERO_WHATSAPP) {
      mostrarEstado('No hay un número de WhatsApp configurado en este momento.', true);
      return;
    }

    // 6. CAPTURA Y LIMPIEZA DE LOS DATOS ESCRITOS POR EL VISITANTE
    // .value lee lo que escribió el usuario y .trim() quita espacios vacíos al inicio/final.
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const detalles = document.getElementById('mensaje').value.trim();

    // Para el <select id="servicio">, extraemos el texto visible de la opción elegida
    // (ejemplo: "Producción Audiovisual") en vez del atributo value ("produccion").
    const selectorServicio = document.getElementById('servicio');
    const servicioElegido = selectorServicio.options[selectorServicio.selectedIndex].text;

    // 7. CONSTRUCCIÓN DEL TEXTO DEL MENSAJE
    // Las comillas invertidas (` `) permiten escribir texto en varias líneas.
    // Los asteriscos (*texto*) hacen que WhatsApp muestre esas palabras en negrita.
    const mensajeArmado =
      `Hola RACAVI Comunicaciones, me gustaría cotizar un proyecto:\n\n` +
      `*Nombre:* ${nombre}\n` +
      `*Correo:* ${correo}\n` +
      `*Servicio:* ${servicioElegido}\n` +
      `*Detalles del proyecto:* ${detalles}`;

    // 8. CREACIÓN DEL ENLACE Y APERTURA DE WHATSAPP
    // encodeURIComponent() convierte espacios, tildes y saltos de línea en código válido para URL.
    const enlaceWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensajeArmado)}`;

    // Abre WhatsApp en una pestaña nueva sin cerrar la página de RACAVI.
    window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');

    // 9. CONFIRMACIÓN VISUAL Y LIMPIEZA DEL FORMULARIO
    mostrarEstado('Se abrió WhatsApp con tu solicitud lista. Confirma el envío dentro del chat.');
    formulario.reset(); // Borra los datos escritos para dejar el formulario limpio.
  });
}