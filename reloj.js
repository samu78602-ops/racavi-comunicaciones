// Localiza el elemento donde se mostrará la fecha y la hora.
const relojRacavi = document.getElementById('fecha-hora');

if (relojRacavi) {
  // Formato en español y zona horaria fija de Colombia (UTC-5).
  const formatoRacavi = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  // Lee el reloj del dispositivo y actualiza el texto del pie de página.
  function actualizarReloj() {
    const ahora = new Date();
    relojRacavi.textContent = formatoRacavi.format(ahora);
    relojRacavi.dateTime = ahora.toISOString();
  }

  actualizarReloj(); // Muestra la hora inmediatamente.
  setInterval(actualizarReloj, 1000); // Actualiza cada segundo.
}
